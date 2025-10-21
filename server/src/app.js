import "dotenv/config.js";
import express from "express";
import http from "http";
import cors from "cors";
import { connectDB } from "./config/db.js";
import { createWSServer } from "./wsServer.js";
import { Transcript } from "./models/transcript.js";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

app.get("/", (req, res) => res.send("Backend Running"));

app.get("/api/transcripts", async (req, res) => {
  const data = await Transcript.find().sort({ createdAt: -1 }).limit(20);
  res.json(data);
});

const server = http.createServer(app);
createWSServer(server);

await connectDB(process.env.MONGODB_URI);
server.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
