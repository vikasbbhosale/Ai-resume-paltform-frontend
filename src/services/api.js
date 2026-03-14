// API Service - Handles all API calls to the backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function to get auth token from localStorage
const getToken = () => {
  return localStorage.getItem('token');
};

// Helper function to get headers with auth token
const getHeaders = () => {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };
};

// Helper function to handle API responses
const handleResponse = async (response) => {
  // Check if response has content before trying to parse JSON
  const contentType = response.headers.get('content-type');
  let data;
  
  if (contentType && contentType.includes('application/json')) {
    try {
      data = await response.json();
    } catch (e) {
      // If JSON parsing fails, create a generic error
      throw new Error('Invalid response from server');
    }
  } else {
    // If response is not JSON, create a text-based error
    const text = await response.text();
    throw new Error(text || 'Server returned an invalid response');
  }
  
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
};

// Helper function to handle network errors
const handleNetworkError = (error) => {
  // Check if it's a network error (fetch failed)
  if (error instanceof TypeError && error.message.includes('fetch')) {
    throw new Error('Network error. Please check your internet connection and ensure the backend server is running.');
  }
  // Check for connection refused or other network issues
  if (error.message.includes('Failed to fetch') || 
      error.message.includes('NetworkError') ||
      error.message.includes('Network request failed')) {
    throw new Error('Network error. Please check your internet connection and ensure the backend server is running on http://localhost:5000');
  }
  // Re-throw other errors as-is
  throw error;
};

// Wrapper function for fetch that handles both network and HTTP errors
const apiCall = async (url, options = {}) => {
  try {
    const response = await fetch(url, options);
    return await handleResponse(response);
  } catch (error) {
    handleNetworkError(error);
  }
};

// Authentication APIs
export const authAPI = {
  // Register new user
  register: async (name, email, password) => {
    return apiCall(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
  },

  // Login user (works for both USER and ADMIN)
  login: async (email, password) => {
    return apiCall(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
  },

  // Get user profile
  getProfile: async () => {
    return apiCall(`${API_BASE_URL}/auth/profile`, {
      headers: getHeaders()
    });
  },

  // Google login
  googleLogin: async (googleToken) => {
    return apiCall(`${API_BASE_URL}/auth/google-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: googleToken })
    });
  }
};

// Career AI APIs
export const careerAIAPI = {
  // Generate career roadmap
  generateRoadmap: async (careerGoal, currentLevel) => {
    return apiCall(`${API_BASE_URL}/career-ai/generate`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ careerGoal, currentLevel })
    });
  },

  // Get user's roadmaps
  getRoadmaps: async () => {
    return apiCall(`${API_BASE_URL}/career-ai/roadmaps`, {
      headers: getHeaders()
    });
  }
};

// Resume APIs
export const resumeAPI = {
  // Analyze resume
  analyzeResume: async (file) => {
    const formData = new FormData();
    formData.append('resume', file);
    
    try {
      const response = await fetch(`${API_BASE_URL}/resume/analyze`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${getToken()}`
        },
        body: formData
      });
      return await handleResponse(response);
    } catch (error) {
      handleNetworkError(error);
    }
  },

  // Get resume reports
  getReports: async () => {
    return apiCall(`${API_BASE_URL}/resume/reports`, {
      headers: getHeaders()
    });
  }
};

// English Coach APIs
export const englishAPI = {
  // Practice English
  practiceEnglish: async (practiceType, userInput) => {
    return apiCall(`${API_BASE_URL}/english/practice`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ practiceType, userInput })
    });
  },

  // Get practice history
  getPracticeHistory: async () => {
    return apiCall(`${API_BASE_URL}/english/history`, {
      headers: getHeaders()
    });
  }
};

// Payment APIs
export const paymentAPI = {
  // Create Razorpay order
  createOrder: async (plan) => {
    return apiCall(`${API_BASE_URL}/payment/create-order`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ plan })
    });
  },

  // Verify payment
  verifyPayment: async (razorpay_order_id, razorpay_payment_id, razorpay_signature) => {
    return apiCall(`${API_BASE_URL}/payment/verify`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature
      })
    });
  }
};

// Admin APIs
export const adminAPI = {
  // Get dashboard stats
  getDashboardStats: async () => {
    return apiCall(`${API_BASE_URL}/admin/stats`, {
      headers: getHeaders()
    });
  },

  // Get all users
  getAllUsers: async () => {
    return apiCall(`${API_BASE_URL}/admin/users`, {
      headers: getHeaders()
    });
  },

  // Toggle user block status
  toggleUserBlock: async (userId, action) => {
    return apiCall(`${API_BASE_URL}/admin/users/${userId}/block`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ action })
    });
  },

  // Delete user
  deleteUser: async (userId) => {
    return apiCall(`${API_BASE_URL}/admin/users/${userId}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
  }
};

