import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Webcam from 'react-webcam';
import '../App.css'; // Ensure App.css is imported for global styles

function SessionPage() {
  const [nervousnessLevel, setNervousnessLevel] = useState(30); // Initial value

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate fluctuation between 0 and 100
      const newLevel = Math.floor(Math.random() * 70) + 15; // Keep it somewhat reasonable
      setNervousnessLevel(newLevel);
    }, 1000); // Update every second

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, []); // Empty dependency array means this effect runs once on mount and cleans up on unmount

  return (
    <div className="session-container">
      <div className="session-panel session-panel-left">
        <h2 className="header-title">AI Interviewer</h2>
        <p>"Tell me about a time you faced a challenge."</p>
        <Link to="/report">
          <button className="btn btn-primary">End Interview (temp)</button>
        </Link>
      </div>
      <div className="session-panel session-panel-right">
        <h2 className="header-title">Your Camera</h2>
        <div className="webcam-feed">
          <Webcam 
            audio={false}
            mirrored={true}
            style={{ width: '100%', height: '100%' }}
          />
          <div style={{ position: 'absolute', top: '10px', left: '10px', color: 'white' }}>
            {/* Bounding box would be rendered here */}
          </div>
        </div>
        <div className="feedback-section">
          <h3>Nervousness Meter</h3>
          <progress value={nervousnessLevel} max="100"></progress>
          <p>{nervousnessLevel}% Nervous</p>
        </div>
      </div>
    </div>
  );
}

export default SessionPage;
