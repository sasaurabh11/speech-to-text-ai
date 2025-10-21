import fs from "fs";
import { spawn } from "child_process";
import ffmpegPath from "ffmpeg-static";

export async function convertWebmToMp3(inputPath, outputPath, opts = {}) {
  const sampleRate = opts.sampleRate || "16000";
  const channels = opts.channels || "1";

  return new Promise((resolve) => {
    // 🧩 Step 1: validate input file
    if (!fs.existsSync(inputPath)) {
      console.error("❌ Input file not found:", inputPath);
      return resolve({
        error: true,
        message: "Input file not found",
        input: inputPath,
      });
    }

    const stats = fs.statSync(inputPath);
    if (stats.size < 1024) {
      console.error("⚠️ Input file is empty or too small:", inputPath);
      try { fs.unlinkSync(inputPath); } catch {}
      return resolve({
        error: true,
        message: "Input file is empty or corrupted",
        input: inputPath,
      });
    }

    const args = [
      "-y",
      "-i", inputPath,
      "-ar", sampleRate,
      "-ac", channels,
      "-f", "mp3",
      outputPath,
    ];

    const ff = spawn(ffmpegPath, args);
    let stderr = "";

    ff.stderr.on("data", (chunk) => (stderr += chunk.toString()));

    ff.on("error", (err) => {
      console.error("❌ FFmpeg spawn error:", err.message);
      return resolve({ error: true, message: err.message });
    });

    ff.on("close", (code) => {
      if (code === 0 && fs.existsSync(outputPath)) {
        resolve({ success: true, input: inputPath, output: outputPath });
      } else {
        console.error("⚠️ FFmpeg failed with code", code);
        console.error(stderr);

        // cleanup partial mp3
        try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}

        resolve({
          error: true,
          code,
          stderr,
          message: "FFmpeg conversion failed",
        });
      }
    });
  });
}
