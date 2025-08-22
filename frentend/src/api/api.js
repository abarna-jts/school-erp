// api.js - A centralized place for API configuration
import { toast } from 'react-toastify'; // Optional, for error notifications

// Get the API base URL from environment variables or use a default
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Default fetch options to include with every request
const defaultOptions = {
  credentials: 'include', // Always include credentials (cookies)
  headers: {
    'Content-Type': 'application/json'
  }
};

// Helper function for making API requests
export const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  // Merge default options with any provided options
  const fetchOptions = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...(options.headers || {})
    }
  };
  
  try {
    // Add timeout functionality
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout
    
    const response = await fetch(url, {
      ...fetchOptions,
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    // Parse response based on content type
    let data;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      data = await response.text();
    }
    
    // Check if the response was successful
    if (!response.ok) {
      throw new Error(data.message || 'An error occurred');
    }
    
    return data;
  } catch (error) {
    // Handle different error types
    if (error.name === 'AbortError') {
      toast?.error('Request timed out. Please try again.');
      throw new Error('Request timed out');
    }
    
    // Log the error for debugging
    console.error(`API Error (${endpoint}):`, error);
    
    // Re-throw the error for the component to handle
    throw error;
  }
};

// Example usage for student login
export const loginStudent = (admissionNumber, dateOfBirth) => {
  return apiRequest('/student/login', {
    method: 'POST',
    body: JSON.stringify({
      admission_number: admissionNumber,
      date_of_birth: dateOfBirth
    })
  });
};

// Example of how to use this in a component:
/*
import { loginStudent } from './api';

const handleLogin = async () => {
  try {
    const data = await loginStudent(admission, password);
    // Handle successful login
    navigate('/student_fees_details');
  } catch (error) {
    // Handle login error
    setError(error.message);
  }
};
*/