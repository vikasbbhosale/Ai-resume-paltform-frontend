// EnglishFeedback Component - Displays English practice feedback
import React from 'react';
import './EnglishFeedback.css';

const EnglishFeedback = ({ practice }) => {
  if (!practice) return null;

  // Determine score color
  const getScoreColor = (score) => {
    if (score >= 80) return '#28a745';
    if (score >= 60) return '#ffc107';
    return '#dc3545';
  };

  return (
    <div className="english-feedback">
      <div className="english-feedback-header">
        <h3>Practice Feedback</h3>
        <div className="english-feedback-scores">
          <div 
            className="english-feedback-score"
            style={{ color: getScoreColor(practice.grammarScore) }}
          >
            Grammar: {practice.grammarScore}/100
          </div>
          {practice.confidenceScore !== undefined && (
            <div 
              className="english-feedback-score"
              style={{ color: getScoreColor(practice.confidenceScore) }}
            >
              Confidence: {practice.confidenceScore}/100
            </div>
          )}
        </div>
      </div>

      <div className="english-feedback-content">
        <div className="english-feedback-section">
          <h4>Your Input</h4>
          <p className="english-feedback-input">{practice.userInput}</p>
        </div>

        <div className="english-feedback-section">
          <h4>Detailed Feedback</h4>
          <div className="feedback-text" dangerouslySetInnerHTML={{ __html: practice.feedback.replace(/\n/g, '<br/>') }} />
        </div>

        {/* Parse feedback to show correct and wrong points */}
        {practice.feedback && (
          <>
            {practice.feedback.toLowerCase().includes('correct') && (
              <div className="english-feedback-section feedback-correct">
                <h4>✅ What You Did Right</h4>
                <div className="feedback-text" dangerouslySetInnerHTML={{ 
                  __html: practice.feedback
                    .split(/correct|right|good/i)
                    .filter((part, i) => i > 0)
                    .slice(0, 1)
                    .join('')
                    .split(/wrong|mistake|error/i)[0]
                    .replace(/\n/g, '<br/>') || 'Great job! Keep practicing.'
                }} />
              </div>
            )}
            
            {practice.feedback.toLowerCase().includes('wrong') || practice.feedback.toLowerCase().includes('mistake') ? (
              <div className="english-feedback-section feedback-wrong">
                <h4>❌ Areas to Improve</h4>
                <div className="feedback-text" dangerouslySetInnerHTML={{ 
                  __html: practice.feedback
                    .split(/wrong|mistake|error|improve/i)
                    .filter((part, i) => i > 0)
                    .slice(0, 1)
                    .join('')
                    .replace(/\n/g, '<br/>') || 'Focus on grammar and pronunciation.'
                }} />
              </div>
            ) : null}
          </>
        )}

        {practice.suggestions && practice.suggestions.length > 0 && (
          <div className="english-feedback-section feedback-suggestions">
            <h4>💡 Suggestions for Improvement</h4>
            <ul className="english-feedback-list">
              {practice.suggestions.map((suggestion, index) => (
                <li key={index}>{suggestion}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default EnglishFeedback;

