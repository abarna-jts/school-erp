// exportUtils.js
import apiClient from "../../../../api/apiClient";
import { toast } from "react-toastify";

export const exportFeeReport = async (filters, setIsExporting) => {
  setIsExporting(true);
  try {
    const response = await apiClient.get("/admin/fee_report/export", {
      params: {
        name: filters.name,
        admission_no: filters.admission_no,
      },
      responseType: "blob", // Important for file downloads
    });

    // Check if we got a blob response
    if (!(response.data instanceof Blob)) {
      throw new Error("Invalid response format");
    }

    // Create download link
    const url = window.URL.createObjectURL(response.data);
    const link = document.createElement("a");
    link.href = url;
    
    // Get filename from headers or use default
    const contentDisposition = response.headers["content-disposition"];
    let filename = `fee-report-${new Date().toISOString().slice(0, 10)}.xlsx`;
    
    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="?(.+\.xlsx)"?/i);
      if (filenameMatch && filenameMatch[1]) {
        filename = filenameMatch[1];
      }
    }
    
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    setTimeout(() => {
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    }, 100);

    toast.success("Excel report downloaded successfully!");
  } catch (error) {
    console.error("Export error:", error);
    
    if (error.response) {
      if (error.response.status === 404) {
        toast.error("No data found matching your criteria");
      } else if (error.response.status === 400) {
        toast.error("Invalid request parameters");
      } else {
        toast.error("Failed to generate report");
      }
    } else {
      toast.error("Network error - please check your connection");
    }
  } finally {
    setIsExporting(false);
  }
};