import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css'; // Ensure App.css is imported for global styles

function ReportCardPage() {
  return (
    <div className="container">
      <h1 className="header-title">Interview Report</h1>
      <p className="subtitle">Here is how you performed.</p>

      {/* Technical Accuracy Card */}
      <div className="card">
        <span className="report-label">Technical Accuracy</span>
        <div className="report-value">
          Score: <span className="score-green">8/10</span>
        </div>
        <p>Your answers were mostly correct, but you missed...</p>
      </div>

      {/* Eye Contact Card */}
      <div className="card">
        <span className="report-label">Eye Contact Analysis</span>
        <div className="report-value">
          Focus: <span className="score-orange">40% (Needs Improvement)</span>
        </div>
        <p>Try to look at the camera more consistently.</p>
      </div>

      {/* Speaking Pace Card (re-adding from previous version for completeness) */}
      <div className="card">
        <span className="report-label">Speaking Pace:</span>
        <p className="report-value score-green">140 words/minute</p>
        <p>Good. Your pace was clear and easy to follow.</p>
      </div>

      <Link to="/">
        <button className="btn btn-primary" style={{marginTop: '20px'}}>Try Another Interview</button>
      </Link>
    </div>
  );
}

export default ReportCardPage;
