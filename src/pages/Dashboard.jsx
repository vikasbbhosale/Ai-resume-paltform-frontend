// Dashboard Page - User dashboard with task cards and stats
import React, { useState, useEffect } from 'react';
import TaskCard from '../components/TaskCard';
import StatsCard from '../components/StatsCard';
import { resumeAPI, englishAPI, careerAIAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({
    resumes: 0,
    practices: 0,
    roadmaps: 0
  });
  const [loading, setLoading] = useState(true);

  // Fetch user statistics
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [resumes, practices, roadmaps] = await Promise.all([
          resumeAPI.getReports().catch(() => ({ reports: [] })),
          englishAPI.getPracticeHistory().catch(() => ({ practices: [] })),
          careerAIAPI.getRoadmaps().catch(() => ({ roadmaps: [] }))
        ]);

        setStats({
          resumes: resumes.reports?.length || resumes.length || 0,
          practices: practices.practices?.length || practices.length || 0,
          roadmaps: roadmaps.roadmaps?.length || roadmaps.length || 0
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);


  // const isPro = user.subscription === 'PRO';
  
  // CHANGED: Removed PRO subscription checks - All features are now FREE
  // Previously: Career AI and English Coach required PRO subscription
  // Now: All features (Career AI, Resume Analyzer, English Coach) are FREE for all users

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <h1>Welcome back, {user.name}!</h1>
          <p>Your AI-powered career development platform</p>
        </div>

        {/* Stats Cards */}
        <div className="dashboard-stats">
          <StatsCard
            title="Resume Analyses"
            value={stats.resumes}
            icon="📄"
            color="#667eea"
          />
          <StatsCard
            title="English Practices"
            value={stats.practices}
            icon="🗣️"
            color="#28a745"
          />
          <StatsCard
            title="Career Roadmaps"
            value={stats.roadmaps}
            icon="🎯"
            color="#ffc107"
          />
        </div>

        {/* Task Cards - All features are now FREE */}
        <div className="dashboard-section">
          <h2 className="dashboard-section-title">Get Started</h2>
          <div className="dashboard-tasks">
            <TaskCard
              title="Career AI"
              description="Get personalized career roadmaps powered by AI"
              icon="🚀"
              link="/career-ai"
              /*disabled={!isPro}*/
              disabled={false}
            />
            <TaskCard
              title="Resume Analyzer"
              description="Analyze your resume and improve ATS score"
              icon="📝"
              link="/resume"
              disabled={false}
            />
            <TaskCard
              title="English Coach"
              description="Practice English speaking and grammar"
              icon="💬"
              link="/english"
              /*disabled={!isPro}*/
              disabled={false}
            />
          </div>
        </div>


        {/* {!isPro && (
          <div className="dashboard-upgrade">
            <div className="dashboard-upgrade-content">
              <h3>Unlock All Features</h3>
              <p>Upgrade to PRO to access Career AI, English Coach, and more advanced features</p>
              <a href="/upgrade" className="btn btn-primary">
                Upgrade Now
              </a>
            </div>
          </div>
        )} */}

        {/* CHANGED: Removed upgrade banner - All features are now FREE */}
        {/* Previously: Upgrade banner was shown for FREE users */}
        {/* Now: No upgrade banner needed as all features are free */}
      </div>
    </div>
  );
};

export default Dashboard;

