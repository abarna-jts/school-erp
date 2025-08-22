import apiClient from "../../../api/apiClient";

export const fetchStudentData = async () => {
  const response = await apiClient.get("/student/me");
  return response.data.student[0];
};

export const fetchFeesData = async () => {
  const response = await apiClient.get("/student/fees");
  return response.data.fees || [];
};

export const fetchOrdersData = async () => {
  const response = await apiClient.get("/student/get_order");
  return response.data.data || [];
};

export const createPaymentOrder = async (studentId, feeId) => {
  return await apiClient.post(`/admin/create_order/${studentId}`, {
    params: { id: [feeId] }
  });
};

export const verifyPayment = async (paymentResponse) => {
  return await apiClient.post("/admin/verify-payment", paymentResponse);
};

export const downloadReceipt = async (feeId) => {
  return await apiClient.get(`/student/download-receipt/${feeId}`, {
    responseType: 'blob',
  });
};

export const studentLogout = async () => {
  return await apiClient.post("/student/logout");
};