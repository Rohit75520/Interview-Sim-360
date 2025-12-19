import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UploadPage from './components/UploadPage';
import SessionPage from './components/SessionPage';
import ReportCardPage from './components/ReportCardPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<UploadPage />} />
          <Route path="/session" element={<SessionPage />} />
          <Route path="/report" element={<ReportCardPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
