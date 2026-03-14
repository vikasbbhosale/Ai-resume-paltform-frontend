// PlanCard Component - Displays subscription plan card
import React from 'react';
import './PlanCard.css';

const PlanCard = ({ plan, price, features, isCurrent = false, onSelect }) => {
  return (
    <div className={`plan-card ${isCurrent ? 'current' : ''}`}>
      {isCurrent && <div className="plan-card-badge">Current Plan</div>}
      <div className="plan-card-header">
        <h3 className="plan-card-name">{plan}</h3>
        <div className="plan-card-price">
          <span className="plan-card-currency">₹</span>
          <span className="plan-card-amount">{price}</span>
          <span className="plan-card-period">/month</span>
        </div>
      </div>
      <ul className="plan-card-features">
        {features.map((feature, index) => (
          <li key={index} className="plan-card-feature">
            <span className="plan-card-check">✓</span>
            {feature}
          </li>
        ))}
      </ul>
      {!isCurrent && (
        <button onClick={onSelect} className="plan-card-button">
          Upgrade to {plan}
        </button>
      )}
      {isCurrent && (
        <button className="plan-card-button plan-card-button-current" disabled>
          Current Plan
        </button>
      )}
    </div>
  );
};

export default PlanCard;

