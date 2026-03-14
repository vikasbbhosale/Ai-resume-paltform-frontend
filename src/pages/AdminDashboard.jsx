// AdminDashboard Page - Admin-only dashboard with user management
import React, { useState, useEffect } from 'react';
import StatsCard from '../components/StatsCard';
import UserTable from '../components/UserTable';
import { adminAPI } from '../services/api';
import './AdminDashboard.css';

const AdminDashboard = ({ user }) => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalResumes: 0,
    totalEnglishPractices: 0,
    totalRoadmaps: 0,
    proUsers: 0,
    blockedUsers: 0
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch dashboard data
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsData, usersData] = await Promise.all([
        adminAPI.getDashboardStats(),
        adminAPI.getAllUsers()
      ]);

      setStats(statsData);
      setUsers(usersData);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  // Handle toggle user block
  const handleToggleBlock = async (userId, action) => {
    try {
      await adminAPI.toggleUserBlock(userId, action);
      setSuccess(`User ${action === 'block' ? 'blocked' : 'unblocked'} successfully`);
      
      // Refresh users list
      const usersData = await adminAPI.getAllUsers();
      setUsers(usersData);
      
      // Refresh stats
      const statsData = await adminAPI.getDashboardStats();
      setStats(statsData);
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to update user status');
      setTimeout(() => setError(''), 3000);
    }
  };

  // Handle delete user
  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return;
    }

    try {
      await adminAPI.deleteUser(userId);
      setSuccess('User deleted successfully');
      
      // Refresh users list
      const usersData = await adminAPI.getAllUsers();
      setUsers(usersData);
      
      // Refresh stats
      const statsData = await adminAPI.getDashboardStats();
      setStats(statsData);
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to delete user');
      setTimeout(() => setError(''), 3000);
    }
  };

  if (loading) {
    return (
      <div className="admin-dashboard-page">
        <div className="container">
          <div className="loading">Loading dashboard...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-page">
      <div className="container">
        <div className="admin-dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Welcome, {user.name}</p>
        </div>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        {/* Stats Cards */}
        <div className="admin-dashboard-stats">
          <StatsCard
            title="Total Users"
            value={stats.totalUsers}
            icon="👥"
            color="#667eea"
          />
          <StatsCard
            title="Total Resumes"
            value={stats.totalResumes}
            icon="📄"
            color="#28a745"
          />
          <StatsCard
            title="English Practices"
            value={stats.totalEnglishPractices}
            icon="🗣️"
            color="#ffc107"
          />
          <StatsCard
            title="Career Roadmaps"
            value={stats.totalRoadmaps}
            icon="🎯"
            color="#17a2b8"
          />
          <StatsCard
            title="PRO Users"
            value={stats.proUsers}
            icon="⭐"
            color="#764ba2"
          />
          <StatsCard
            title="Blocked Users"
            value={stats.blockedUsers}
            icon="🚫"
            color="#dc3545"
          />
        </div>

        {/* User Management */}
        <div className="admin-dashboard-section">
          <h2 className="admin-dashboard-section-title">User Management</h2>
          <UserTable
            users={users}
            onToggleBlock={handleToggleBlock}
            onDelete={handleDeleteUser}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

