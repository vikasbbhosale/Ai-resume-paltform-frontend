// CareerAI Page - Generate AI-powered career roadmaps
import React, { useState } from 'react';
import { careerAIAPI } from '../services/api';
import './CareerAI.css';

const CareerAI = ({ user }) => {
  const [formData, setFormData] = useState({
    careerGoal: '',
    currentLevel: 'Beginner'
  });
  const [roadmap, setRoadmap] = useState(null);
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
    
    if (!formData.careerGoal.trim()) {
      setError('Please enter your career goal');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await careerAIAPI.generateRoadmap(
        formData.careerGoal,
        formData.currentLevel
      );
      setRoadmap(response.roadmap);
    } catch (err) {
      setError(err.message || 'Failed to generate roadmap. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  // Check if user has PRO subscription
  // if (user.subscription !== 'PRO') {
  //   return (
  //     <div className="career-ai-page">
  //       <div className="container">
  //         <div className="career-ai-upgrade">
  //           <h2>PRO Subscription Required</h2>
  //           <p>Career AI is available for PRO users only. Upgrade to unlock this feature.</p>
  //           <a href="/upgrade" className="btn btn-primary">
  //             Upgrade to PRO
  //           </a>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  // CHANGED: Removed PRO subscription check - Career AI is now FREE for all users
  // Previously: Only PRO users could access this page
  // Now: All users can access Career AI feature

  return (
    <div className="career-ai-page">
      <div className="container">
        <div className="career-ai-header">
          <h1>Career AI</h1>
          <p>Get personalized career roadmaps powered by AI</p>
        </div>

        <div className="career-ai-form-card card">
          <h2>Tell us about your career goals</h2>
          
          {error && <div className="error">{error}</div>}

          <form onSubmit={handleSubmit} className="career-ai-form">
            <div className="form-group">
              <label htmlFor="careerGoal">Career Goal</label>
              <input
                type="text"
                id="careerGoal"
                name="careerGoal"
                className="input"
                value={formData.careerGoal}
                onChange={handleChange}
                placeholder="e.g., Software Engineer, Data Scientist, Product Manager"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="currentLevel">Current Level</label>
              <select
                id="currentLevel"
                name="currentLevel"
                className="input"
                value={formData.currentLevel}
                onChange={handleChange}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Generating Roadmap...' : 'Generate Roadmap'}
            </button>
          </form>
        </div>

        {roadmap && (
          <div className="career-ai-result card">
            <h2>Your Career Roadmap</h2>
            <div className="career-ai-roadmap">
              <div className="career-ai-goal">
                <h3>Goal: {roadmap.careerGoal}</h3>
                <p>Current Level: {roadmap.currentLevel}</p>
              </div>
              
              <div className="career-ai-content">
                <pre className="career-ai-text">{roadmap.roadmap}</pre>
              </div>

              {roadmap.milestones && roadmap.milestones.length > 0 && (
                <div className="career-ai-milestones">
                  <h3>Key Milestones</h3>
                  <div className="milestones-list">
                    {roadmap.milestones.map((milestone, index) => (
                      <div key={index} className="milestone-item">
                        <h4>{milestone.title}</h4>
                        <p>{milestone.description}</p>
                        <span className="milestone-timeline">{milestone.timeline}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareerAI;

