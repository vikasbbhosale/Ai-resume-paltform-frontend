// ResumeFeedback Component - Displays resume analysis feedback
import React from 'react';
import './ResumeFeedback.css';

const ResumeFeedback = ({ report }) => {
  if (!report) return null;

  // Determine score color
  const getScoreColor = (score) => {
    if (score >= 80) return '#28a745';
    if (score >= 60) return '#ffc107';
    return '#dc3545';
  };

  return (
    <div className="resume-feedback">
      <div className="resume-feedback-header">
        <h3>Resume Analysis Report</h3>
        <div 
          className="resume-feedback-score"
          style={{ color: getScoreColor(report.atsScore) }}
        >
          ATS Score: {report.atsScore}/100
        </div>
      </div>

      <div className="resume-feedback-content">
        <div className="resume-feedback-section">
          <h4>Feedback</h4>
          <p>{report.feedback}</p>
        </div>

        {report.strengths && report.strengths.length > 0 && (
          <div className="resume-feedback-section">
            <h4>Strengths</h4>
            <ul className="resume-feedback-list">
              {report.strengths.map((strength, index) => (
                <li key={index}>{strength}</li>
              ))}
            </ul>
          </div>
        )}

        {report.improvements && report.improvements.length > 0 && (
          <div className="resume-feedback-section">
            <h4>Areas for Improvement</h4>
            <ul className="resume-feedback-list">
              {report.improvements.map((improvement, index) => (
                <li key={index}>{improvement}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeFeedback;

