import React from "react";
import Recorder from "./components/Recorder.jsx";
import TranscriptList from "./components/TranscriptList.jsx";
import Navbar from "./components/Navbar.jsx";

export default function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Recorder />
      <TranscriptList />
    </div>
  );
}
