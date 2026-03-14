// Upgrade Page - Subscription plans and Razorpay payment
import React, { useState } from 'react';
import PlanCard from '../components/PlanCard';
import { paymentAPI } from '../services/api';
import './Upgrade.css';

const Upgrade = ({ user, setUser }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Load Razorpay script
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve();
      script.onerror = () => resolve();
      document.body.appendChild(script);
    });
  };

  // Handle plan selection
  const handleUpgrade = async (plan) => {
    if (user.subscription === 'PRO') {
      setError('You already have a PRO subscription');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Create order
      const orderResponse = await paymentAPI.createOrder(plan);

      // Load Razorpay
      await loadRazorpay();

      if (!window.Razorpay) {
        throw new Error('Razorpay SDK failed to load');
      }

      // Razorpay options
      const options = {
        key: orderResponse.keyId,
        amount: orderResponse.amount,
        currency: orderResponse.currency,
        name: 'AI Career Platform',
        description: `Upgrade to ${plan} Plan`,
        order_id: orderResponse.orderId,
        handler: async (response) => {
          try {
            // Verify payment
            const verifyResponse = await paymentAPI.verifyPayment(
              response.razorpay_order_id,
              response.razorpay_payment_id,
              response.razorpay_signature
            );

            setSuccess('Payment successful! Your subscription has been upgraded.');
            
            // Update user state
            setUser({
              ...user,
              subscription: 'PRO',
              subscriptionExpiry: verifyResponse.subscription.expiry
            });
          } catch (err) {
            setError(err.message || 'Payment verification failed');
          }
        },
        prefill: {
          name: user.name,
          email: user.email
        },
        theme: {
          color: '#667eea'
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
          }
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
      razorpay.on('payment.failed', (response) => {
        setError('Payment failed. Please try again.');
        setLoading(false);
      });
    } catch (err) {
      setError(err.message || 'Failed to initiate payment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const plans = [
    {
      plan: 'FREE',
      price: 0,
      features: [
        'Resume Analysis',
        'Basic Features',
        'Limited Access'
      ],
      isCurrent: user.subscription === 'FREE'
    },
    {
      plan: 'PRO',
      price: 999,
      features: [
        'Everything in FREE',
        'Career AI Roadmaps',
        'English Coach',
        'Advanced Resume Analysis',
        'Priority Support',
        'Unlimited Usage'
      ],
      isCurrent: user.subscription === 'PRO'
    }
  ];

  return (
    <div className="upgrade-page">
      <div className="container">
        <div className="upgrade-header">
          <h1>Choose Your Plan</h1>
          <p>Unlock all features with PRO subscription</p>
        </div>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        <div className="upgrade-plans">
          {plans.map((planData) => (
            <PlanCard
              key={planData.plan}
              plan={planData.plan}
              price={planData.price}
              features={planData.features}
              isCurrent={planData.isCurrent}
              onSelect={() => handleUpgrade(planData.plan)}
            />
          ))}
        </div>

        <div className="upgrade-info">
          <h3>Why Upgrade to PRO?</h3>
          <ul className="upgrade-benefits">
            <li>✓ AI-powered career roadmaps tailored to your goals</li>
            <li>✓ Advanced English coaching with detailed feedback</li>
            <li>✓ Enhanced resume analysis with actionable insights</li>
            <li>✓ Unlimited access to all features</li>
            <li>✓ Priority customer support</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Upgrade;

