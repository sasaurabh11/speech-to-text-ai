import fs from "fs";
import path from "path";
import axios from "axios";
import FormData from "form-data";
import { convertWebmToMp3 } from "./utils/convert.js";

const CF_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
const CF_API_TOKEN = process.env.CLOUDFLARE_API_TOKEN;
const CF_WHISPER_PATH = process.env.CF_WHISPER_RUN_PATH || "@cf/openai/whisper";

if (!CF_ACCOUNT_ID || !CF_API_TOKEN) {
  console.warn("⚠️ CLOUDFLARE_ACCOUNT_ID or CLOUDFLARE_API_TOKEN not set");
}

export async function sendFileToCloudflare(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  let uploadPath = filePath;
  let tempConverted = null;

  try {
    if (ext === ".webm" || ext === ".ogg") {
      const out = filePath.replace(ext, ".mp3");
      const result = await convertWebmToMp3(filePath, out);
      if (result.error) {
        console.log("Skipping invalid audio:", result.message);
        throw new Error("Invalid audio file");
      }
      uploadPath = out;
      tempConverted = out;
    }

    const url = `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/ai/run/${CF_WHISPER_PATH}`;

    const form = new FormData();
    form.append("file", fs.createReadStream(uploadPath));

    const headers = {
      ...form.getHeaders(),
      Authorization: `Bearer ${CF_API_TOKEN}`,
    };

    const response = await axios.post(url, form, {
      headers,
      maxContentLength: Infinity,
      maxBodyLength: Infinity,
    });

    return response.data;
  } catch (error) {
    console.error(
      "Cloudflare Whisper error:",
      error?.response?.data || error.message
    );
    throw error;
  } finally {
    if (tempConverted) {
      try {
        fs.unlinkSync(tempConverted);
      } catch {}
    }
  }
}
