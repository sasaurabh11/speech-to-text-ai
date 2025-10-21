import { useState, useRef } from "react";

export default function useWebSocketRecorder(wsUrl, onRecordingComplete) {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [partial, setPartial] = useState("");

  const mediaRecorderRef = useRef(null);
  const wsRef = useRef(null);

  async function startRecording() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => console.log("✅ WebSocket connected");
    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.type === "partial") setPartial(msg.text);
      if (msg.type === "final") {
        setTranscript((t) => t + " " + msg.text);
        setPartial("");
      }
    };

    const recorder = new MediaRecorder(stream, { mimeType: "audio/webm" });
    mediaRecorderRef.current = recorder;
    setIsRecording(true);

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0 && ws.readyState === 1) {
        e.data.arrayBuffer().then((buf) => {
          const base64Chunk = arrayBufferToBase64(buf);
          ws.send(JSON.stringify({ type: "chunk", data: base64Chunk }));
        });
      }
    };

    recorder.start(1000); 
  }

  function stopRecording() {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
    if (wsRef.current) {
      wsRef.current.send(JSON.stringify({ type: "final" }));
      wsRef.current.close();
    }
    setIsRecording(false);
    setTranscript("");
    setPartial("");
    
    if (onRecordingComplete) {
      onRecordingComplete();
    }
  }

  function arrayBufferToBase64(buffer) {
    let binary = "";
    const bytes = new Uint8Array(buffer);
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      const chunk = bytes.subarray(i, i + chunkSize);
      binary += String.fromCharCode.apply(null, chunk);
    }
    return btoa(binary);
  }

  return { isRecording, transcript, partial, startRecording, stopRecording };
}