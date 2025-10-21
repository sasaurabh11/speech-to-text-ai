import React from "react";
import Recorder from "./components/Recorder.jsx";
import Navbar from "./components/Navbar.jsx";

export default function App() {
  return (
    <div className="app-container bg-gray-900 min-h-screen">
      <Navbar />
      <Recorder />
    </div>
  );
}