import React, { useEffect, useState } from "react";
import axios from "axios";

export default function TranscriptList() {
  const [list, setList] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get("http://localhost:4000/api/transcripts");
      setList(res.data.data || []);
    };
    fetchData();
  }, []);

  return (
    <div className="transcript-list">
      <h3>🗂 Recent Transcripts</h3>
      {list.map((item) => (
        <div key={item._id} className="transcript-item">
          <div><b>{new Date(item.createdAt).toLocaleString()}</b></div>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
