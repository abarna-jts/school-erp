import apiClient from '../api/apiClient'
export const dashboardService = {
  getStats: async () => {
    try {
      const response = await apiClient.get("admin/stats")
      return response.data;
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      throw error;
    }
  },

  getRevenueData: async () => {
    try {
      const response = await apiClient.get("admin/revenue")
      return response.data;
    } catch (error) {
      console.error('Error fetching revenue data:', error);
      throw error;
    }
  },

  getLatestPayments: async () => {
    try {
      const response = await apiClient.get("admin/latest-payments")
      return response.data;
    } catch (error) {
      console.error('Error fetching latest payments:', error);
      throw error;
    }
  },

  getPendingPayments: async () => {
    try {
      const response = await apiClient.get("admin/pending-payments")
      return response.data;
    } catch (error) {
      console.error('Error fetching pending payments:', error);
      throw error;
    }
  },

  getCourseEnrollment: async () => {
    try {
      const response = await apiClient.get("admin/course-enrollment")
      return response.data;
    } catch (error) {
      console.error('Error fetching course enrollment:', error);
      throw error;
    }
  }
}; 

