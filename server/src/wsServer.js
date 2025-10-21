import fs from "fs";
import path from "path";
import WebSocket, { WebSocketServer } from "ws";
import { v4 as uuidv4 } from "uuid";
import { sendFileToCloudflare } from "./cloudflareClient.js";
import { Transcript } from "./models/transcript.js";

const sessions = {};

export function createWSServer(server) {
  const wss = new WebSocketServer({ server });

  wss.on("connection", (ws) => {
    const sessionId = uuidv4();
    ws.sessionId = sessionId;
    sessions[sessionId] = { chunks: [] };

    ws.send(JSON.stringify({ type: "session", sessionId }));

    ws.on("message", async (message) => {
      try {
        const parsed = JSON.parse(message);

        if (parsed.type === "chunk") {
          const buf = Buffer.from(parsed.data, "base64");
          sessions[sessionId].chunks.push(buf);

          if (sessions[sessionId].chunks.length >= 3) {
            await flushChunksAndTranscribe(sessionId, ws, false);
          }
        } else if (parsed.type === "final") {
          await flushChunksAndTranscribe(sessionId, ws, true);
        }
      } catch (err) {
        console.error("Invalid WS message:", err.message);
      }
    });

    ws.on("close", async () => {
      try {
        if (sessions[sessionId]?.chunks.length) {
          await flushChunksAndTranscribe(sessionId, ws, true);
        }
      } catch (err) {
        console.error("Flush on close error:", err.message);
      }
      delete sessions[sessionId];
    });
  });
}

async function flushChunksAndTranscribe(sessionId, ws, isFinal) {
  const s = sessions[sessionId];
  if (!s || !s.chunks.length) return;

  const tmpDir = path.join(process.cwd(), "uploads");
  if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir);

  const filename = `session-${sessionId}-${Date.now()}.webm`;
  const filepath = path.join(tmpDir, filename);

  fs.writeFileSync(filepath, Buffer.concat(s.chunks));
  s.chunks = [];

  ws.send(JSON.stringify({ type: "processing", file: filename }));

  try {
    const cfResp = await sendFileToCloudflare(filepath);

    let text =
      cfResp?.result?.output?.text ||
      cfResp?.result?.text ||
      cfResp?.output?.text ||
      cfResp?.text ||
      JSON.stringify(cfResp).slice(0, 5000);

    await Transcript.create({
      sessionId,
      text,
      metadata: { isFinal, raw: cfResp },
    });

    ws.send(JSON.stringify({ type: isFinal ? "final" : "partial", text }));
  } catch (err) {
    ws.send(JSON.stringify({ type: "error", message: err.message }));
  } finally {
    try {
      fs.unlinkSync(filepath);
    } catch {}
  }
}
