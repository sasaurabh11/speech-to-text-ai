import React, { useEffect, useState } from "react";
import axios from "axios";

export default function TranscriptList({ refreshTrigger, onNewTranscript }) {
  const [list, setList] = useState([]);
  const [newestTranscriptId, setNewestTranscriptId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchTranscripts = async () => {
    try {
      setIsLoading(true);
      // const res = await axios.get("http://localhost:4000/api/transcripts");
      const res = await axios.get("https://speech-to-text-ai-whzk.onrender.com/api/transcripts");
      const transcripts = res.data || [];
      setList(transcripts);
      
      if (transcripts.length > 0 && refreshTrigger) {
        const newest = transcripts[0]; 
        setNewestTranscriptId(newest._id);
        
        if (onNewTranscript) {
          onNewTranscript(newest);
        }
        
        setTimeout(() => {
          setNewestTranscriptId(null);
        }, 5000);
      }
    } catch (error) {
      console.error("Error fetching transcripts:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTranscripts();
  }, []);

  useEffect(() => {
    if (refreshTrigger) {
      fetchTranscripts();
    }
  }, [refreshTrigger]);

  return (
    <div className="bg-gray-800 rounded-2xl shadow-2xl p-6 h-fit sticky top-8 border border-gray-700/50 backdrop-blur-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-700/50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white text-lg">🗂️</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Recent Transcripts</h3>
            <p className="text-gray-400 text-sm">All your recordings</p>
          </div>
        </div>
        <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
          {list.length}
        </span>
      </div>

      {/* Content */}
      <div className="max-h-[600px] overflow-y-auto custom-scrollbar">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="animate-pulse bg-gray-700/50 rounded-xl p-4 border border-gray-600/30">
                <div className="h-4 bg-gray-600 rounded w-3/4 mb-3"></div>
                <div className="h-3 bg-gray-600 rounded w-full mb-2"></div>
                <div className="h-3 bg-gray-600 rounded w-5/6"></div>
              </div>
            ))}
          </div>
        ) : list.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-700/50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gray-600/30">
              <span className="text-2xl text-gray-500">🎤</span>
            </div>
            <p className="text-gray-400 font-medium mb-2">No transcripts yet</p>
            <p className="text-gray-500 text-sm">Start recording to create your first transcript!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {list.map((item) => (
              <div 
                key={item._id} 
                className={`p-5 rounded-xl border-2 transition-all duration-500 backdrop-blur-sm ${
                  newestTranscriptId === item._id 
                    ? 'border-purple-500 bg-gradient-to-r from-purple-600/20 to-blue-600/20 shadow-2xl transform scale-105' 
                    : 'border-gray-700 bg-gray-700/30 hover:border-gray-600 hover:bg-gray-700/50 shadow-lg'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="text-xs font-medium text-gray-400 flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-2 ${
                      newestTranscriptId === item._id ? 'bg-purple-400 animate-pulse' : 'bg-gray-500'
                    }`}></div>
                    {new Date(item.createdAt).toLocaleString()}
                  </div>
                  {newestTranscriptId === item._id && (
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse">
                      NEW
                    </span>
                  )}
                </div>
                <p className="text-gray-200 leading-relaxed font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}