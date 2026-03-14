// EnglishCoach Page - Practice English speaking and grammar
import React, { useState } from 'react';
import { englishAPI } from '../services/api';
import EnglishFeedback from '../components/EnglishFeedback';
import './EnglishCoach.css';

const EnglishCoach = ({ user }) => {
  const [formData, setFormData] = useState({
    practiceType: 'SPEAKING',
    userInput: ''
  });
  const [practice, setPractice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.userInput.trim()) {
      setError('Please enter some text to practice');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await englishAPI.practiceEnglish(
        formData.practiceType,
        formData.userInput
      );
      setPractice(response.practice);
      // Clear input after successful practice
      setFormData({
        ...formData,
        userInput: ''
      });
    } catch (err) {
      setError(err.message || 'Failed to analyze practice. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  // Check if user has PRO subscription
  // if (user.subscription !== 'PRO') {
  //   return (
  //     <div className="english-coach-page">
  //       <div className="container">
  //         <div className="english-coach-upgrade">
  //           <h2>PRO Subscription Required</h2>
  //           <p>English Coach is available for PRO users only. Upgrade to unlock this feature.</p>
  //           <a href="/upgrade" className="btn btn-primary">
  //             Upgrade to PRO
  //           </a>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  // CHANGED: Removed PRO subscription check - English Coach is now FREE for all users
  // Previously: Only PRO users could access this page
  // Now: All users can access English Coach feature

  return (
    <div className="english-coach-page">
      <div className="container">
        <div className="english-coach-header">
          <h1>English Coach</h1>
          <p>Practice English speaking and grammar with AI-powered feedback</p>
        </div>

        <div className="english-coach-form-card card">
          <h2>Practice English</h2>
          
          {error && (
            <div className="error">
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="english-coach-form">
            <div className="form-group">
              <label htmlFor="practiceType">Practice Type</label>
              <select
                id="practiceType"
                name="practiceType"
                className="input"
                value={formData.practiceType}
                onChange={handleChange}
              >
                <option value="SPEAKING">Speaking Practice</option>
                <option value="GRAMMAR">Grammar Check</option>
                <option value="CONVERSATION">Conversation</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="userInput">
                {formData.practiceType === 'SPEAKING' && 'Speak your thoughts'}
                {formData.practiceType === 'GRAMMAR' && 'Enter text to check grammar'}
                {formData.practiceType === 'CONVERSATION' && 'Enter your conversation'}
              </label>
              
              <textarea
                id="userInput"
                name="userInput"
                className="textarea"
                value={formData.userInput}
                onChange={handleChange}
                placeholder={
                  formData.practiceType === 'SPEAKING' 
                    ? "Type your text to practice speaking..." 
                    : "Type or paste your text here..."
                }
                rows="6"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading || !formData.userInput.trim()}
            >
              {loading ? 'Analyzing...' : 'Get Feedback'}
            </button>
          </form>
        </div>

        {practice && <EnglishFeedback practice={practice} />}
      </div>
    </div>
  );
};

export default EnglishCoach;

