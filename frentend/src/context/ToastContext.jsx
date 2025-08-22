// src/context/ToastContext.jsx
import React, { createContext, useContext, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Create Toast Context
const ToastContext = createContext();

export const useToast = () => {
  return useContext(ToastContext);
};

export const ToastProvider = ({ children }) => {
  const [toastMessage, setToastMessage] = useState('');

  // Function to show toast with custom colors
  const showToast = (message, type = 'default') => {
    switch (type) {
      case 'success':
        toast.success(message, {
          style: { background: '#07bc0cbf', color: '#fff' }, // Green success toast
        });
        break;
      case 'error':
        toast.error(message, {
          style: { background: '#F44336', color: '#fff' }, // Red error toast
        });
        break;
      case 'info':
        toast.info(message, {
          style: { background: '#2196F3', color: '#fff' }, // Blue info toast
        });
        break;
      case 'warning':
        toast.warn(message, {
          style: { background: '#FFC107', color: '#000' }, // Yellow warning toast
        });
        break;
      default:
        toast(message, {
          style: { background: '#333', color: '#fff' }, // Default dark theme
        });
        break;
    }
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* ToastContainer with theme settings */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        theme="colored" // Light, dark, or colored
      />
    </ToastContext.Provider>
  );
};