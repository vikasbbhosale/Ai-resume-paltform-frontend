// TaskCard Component - Displays a task card on the dashboard
import React from 'react';
import { Link } from 'react-router-dom';
import './TaskCard.css';

const TaskCard = ({ title, description, icon, link, disabled = false }) => {
  const CardContent = () => (
    <div className={`task-card ${disabled ? 'disabled' : ''}`}>
      <div className="task-card-icon">{icon}</div>
      <h3 className="task-card-title">{title}</h3>
      <p className="task-card-description">{description}</p>
      {disabled && (
        <div className="task-card-badge">PRO Required</div>
      )}
    </div>
  );

  if (disabled) {
    return (
      <Link to="/upgrade" className="task-card-link">
        <CardContent />
      </Link>
    );
  }

  return (
    <Link to={link} className="task-card-link">
      <CardContent />
    </Link>
  );
};

export default TaskCard;

