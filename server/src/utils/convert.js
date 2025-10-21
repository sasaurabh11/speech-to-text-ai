import { spawn } from "child_process";
import ffmpegPath from "ffmpeg-static";

export function convertWebmToMp3(inputPath, outputPath, opts = {}) {
  return new Promise((resolve, reject) => {
    const sampleRate = opts.sampleRate || "16000";
    const channels = opts.channels || "1";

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
    ff.on("error", (err) => reject(err));
    ff.on("close", (code) => {
      if (code === 0) resolve({ input: inputPath, output: outputPath });
      else reject(new Error(`ffmpeg failed (code=${code}): ${stderr}`));
    });
  });
}
