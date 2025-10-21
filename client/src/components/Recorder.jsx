import React, { useState, useEffect } from "react";
import useWebSocketRecorder from "../hooks/useWebSocketRecorder.js";

export default function Recorder() {
  const { isRecording, transcript, startRecording, stopRecording, partial } =
    useWebSocketRecorder("ws://localhost:4000");

  return (
    <div className="recorder">
      <h2>🎤 Realtime Speech-to-Text (Hindi + English)</h2>
      <div className="controls">
        {!isRecording ? (
          <button onClick={startRecording}>Start Recording</button>
        ) : (
          <button className="stop" onClick={stopRecording}>
            Stop Recording
          </button>
        )}
      </div>

      <div className="output">
        <h4>Partial Transcript:</h4>
        <p className="partial">{partial}</p>

        <h4>Final Transcript:</h4>
        <p className="final">{transcript}</p>
      </div>
    </div>
  );
}
