// apiClient.js
import axios from "axios";
import { getAuthCookies } from '../utils/checkAuth';

// Create an Axios instance with custom config
const apiClient = axios.create({
    // baseURL: "https://www.pahrultours.com/api", 
    baseURL: import.meta.env.VITE_API_BASE_URL || "https://www.pahrultours.com/api", // Always use HTTPS in production
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true
});

// Add response interceptor to handle errors globally
apiClient.interceptors.response.use(

    (response) => {
        const { token, admissionNumber } = getAuthCookies();
        console.log('token', token);
        
        if (token) {
            response.headers.Authorization = `Bearer ${token}`;
        }

        if (admissionNumber) {
            response.headers.admissionNumber = admissionNumber;
        }

        return response;
    },
    (error) => {
        // Any status codes outside 2xx will trigger this
        let errorMessage = "Request failed";

        if (error.response) {
            // Server responded with error status (4xx/5xx)
            errorMessage = error.response.data?.error ||
                error.response.statusText ||
                `Server error (${error.response.status})`;
        } else if (error.request) {
            // Request was made but no response received
            errorMessage = "Network error - please check your connection";
        } else {
            // Other errors
            errorMessage = error.message;
        }

        // You can also log errors here if needed
        console.error("API Error:", {
            error: error,
            request: error.config,
            response: error.response?.data
        });

        return Promise.reject(errorMessage);
    }
);

export default apiClient;