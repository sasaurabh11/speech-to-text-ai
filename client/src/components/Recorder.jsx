import React, { useState, useEffect } from "react";
import useWebSocketRecorder from "../hooks/useWebSocketRecorder.js";
import TranscriptList from "./TranscriptList.jsx";

export default function Recorder() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [latestTranscript, setLatestTranscript] = useState(null);

  const { isRecording, transcript, startRecording, stopRecording, partial } =
    useWebSocketRecorder("wss://speech-to-text-ai-whzk.onrender.com", handleRecordingComplete);
    // useWebSocketRecorder("ws://localhost:4000", handleRecordingComplete);

  function handleRecordingComplete() {
    setRefreshTrigger(prev => prev + 1);
  }

  function handleNewTranscript(transcript) {
    setLatestTranscript(transcript);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Recorder */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 mb-8 border border-gray-700/50 backdrop-blur-sm">
              {/* Header */}
              <div className="text-center mb-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl mb-4 shadow-lg">
                  <span className="text-2xl">🎤</span>
                </div>
                <h2 className="text-3xl font-bold text-white mb-3">
                  Real-time Speech Recognition
                </h2>
                <p className="text-gray-400 text-lg">Supports Hindi & English with AI-powered accuracy</p>
              </div>

              {/* Recording Controls */}
              <div className="flex justify-center mb-10">
                {!isRecording ? (
                  <button
                    onClick={startRecording}
                    className="group relative bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-5 px-12 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-4 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    <div className="w-4 h-4 bg-white rounded-full animate-pulse shadow-lg"></div>
                    <span className="text-lg relative z-10">Start Recording</span>
                    <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                  </button>
                ) : (
                  <button
                    onClick={stopRecording}
                    className="group relative bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white font-bold py-5 px-12 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-4 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    <div className="w-4 h-4 bg-white rounded shadow-lg"></div>
                    <span className="text-lg relative z-10">Stop Recording</span>
                    <div className="absolute -inset-1 bg-gradient-to-r from-red-400 to-pink-500 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                  </button>
                )}
              </div>

              {/* Recording Status */}
              <div className="text-center mb-10">
                <div className={`inline-flex items-center px-6 py-3 rounded-2xl backdrop-blur-sm border ${
                  isRecording 
                    ? 'bg-red-500/10 text-red-400 border-red-500/30' 
                    : 'bg-gray-700/50 text-gray-400 border-gray-600/30'
                } transition-all duration-300`}>
                  <div className={`w-3 h-3 rounded-full mr-3 shadow-lg ${
                    isRecording ? 'bg-red-500 animate-pulse' : 'bg-gray-500'
                  }`}></div>
                  <span className="font-semibold">
                    {isRecording ? 'Recording Audio...' : 'Ready to Record'}
                  </span>
                </div>
              </div>

              {/* Transcript Output */}
              <div className="space-y-8">
                {/* Live Transcript */}
                <div className="bg-gray-900/80 rounded-2xl p-6 border border-gray-700/50 backdrop-blur-sm">
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-3 animate-pulse shadow-lg"></div>
                    Live Transcript
                    <span className="ml-2 text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">Real-time</span>
                  </h4>
                  <div className="min-h-24 p-5 bg-gray-800/50 rounded-xl border border-gray-700/30">
                    <p className="text-gray-200 text-lg leading-relaxed font-medium">
                      {partial || (
                        <span className="text-gray-500 italic">
                          Speak now... Your words will appear here as you talk
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Final Transcript */}
                <div className="bg-gray-900/80 rounded-2xl p-6 border border-gray-700/50 backdrop-blur-sm">
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-3 shadow-lg"></div>
                    Final Transcript
                    <span className="ml-2 text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">Processed</span>
                  </h4>
                  <div className="min-h-24 p-5 bg-gray-800/50 rounded-xl border border-gray-700/30">
                    <p className="text-gray-200 text-lg leading-relaxed font-medium">
                      {transcript || (
                        <span className="text-gray-500 italic">
                          Completed transcripts will appear here after processing...
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Latest Transcript Card */}
            {latestTranscript && (
              <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-2xl shadow-2xl p-6 text-white border border-purple-500/30 backdrop-blur-sm transform transition-all duration-500 hover:scale-[1.02] hover:border-purple-500/50">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <span className="text-yellow-400 mr-3 text-2xl">✨</span>
                  New Transcription Available
                </h3>
                <div className="bg-white/10 rounded-xl p-5 border border-white/10">
                  <div className="text-sm text-purple-300 mb-3 flex items-center">
                    <span className="w-2 h-2 bg-purple-400 rounded-full mr-2 animate-pulse"></span>
                    {new Date(latestTranscript.createdAt).toLocaleString()}
                  </div>
                  <p className="text-lg leading-relaxed text-white font-medium">{latestTranscript.text}</p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Transcript List */}
          <div className="lg:col-span-1">
            <TranscriptList 
              refreshTrigger={refreshTrigger}
              onNewTranscript={handleNewTranscript}
            />
          </div>
        </div>
      </div>
    </div>
  );
}