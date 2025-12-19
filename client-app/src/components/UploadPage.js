import React from 'react';
import { Link } from 'react-router-dom';

function UploadPage() {
  return (
    <div className="container">
      <h1 className="header-title">Interview Sim 360</h1>
      <p className="subtitle">Master your soft skills with AI-powered feedback.</p>
      
      <div className="card" style={{textAlign: 'center', padding: '50px'}}>
          <h2>Upload Your Resume</h2>
          <p style={{marginBottom: '20px', color: '#666'}}>PDF format required</p>
          
          <input type="file" id="resumeUpload" accept=".pdf" style={{display: 'none'}} />
          <label htmlFor="resumeUpload" className="btn btn-outline">Choose File</label>
          <Link to="/session">
            <button className="btn btn-primary">Start Interview</button>
          </Link>
      </div>
    </div>
  );
}

export default UploadPage;
