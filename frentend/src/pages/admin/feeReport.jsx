// FeeReport.js
import React, { useEffect, useState } from "react";
import { Box, CssBaseline, Typography, Paper, ThemeProvider } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import SearchFilters from "./components/fee-report/SearchFilters";
import FeeTable from "./components/fee-report/FeeTable";
import PaginationControls from "./components/fee-report/PaginationControls";
import apiClient from "../../api/apiClient";
import {useToast} from '../../context/ToastContext'
import { studentManagementTheme } from "../../components/theme";


const FeeReport = () => {
  const [data, setData] = useState([]);
  const [filters, setFilters] = useState({ name: "", admission_no: "" });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 50,
    totalPages: 1,
    totalItems: 0,
  });
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.get("/admin/fee_report", {
        params: {
          name: filters.name,
          admission_no: filters.admission_no,
          page: pagination.page,
          limit: pagination.limit,
        },
      });
      
      setData(res.data.data);
      setPagination(prev => ({
        ...prev,
        totalPages: res.data.meta?.totalPages || 1,
        totalItems: res.data.meta?.totalItems || 0,
      }));
    } catch (error) {
      console.error("Error fetching fee report:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [pagination.page, pagination.limit, filters]);

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
  };

  const handleLimitChange = (newLimit) => {
    setPagination(prev => ({ ...prev, limit: newLimit, page: 1 }));
  };

  const handleSearch = (newFilters) => {
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  return (
    <ThemeProvider theme={studentManagementTheme}>
      <CssBaseline />
      <Box sx={{ p: 3, maxWidth: "1250px", margin: "0 auto" }}>
        <Typography variant="h4" sx={{ fontWeight: 600, fontSize: "0.95rem" }}>
          Student Payment Details
        </Typography>

        <SearchFilters 
          filters={filters} 
          onSearch={handleSearch} 
          onExport={fetchData}
          isLoading={isLoading}
        />

        <FeeTable 
          data={data} 
          isLoading={isLoading} 
          currentPage={pagination.page}
          rowsPerPage={pagination.limit}
        />

        <PaginationControls
          pagination={pagination}
          onPageChange={handlePageChange}
          onLimitChange={handleLimitChange}
        />
      </Box>
    </ThemeProvider>
  );
};

export default FeeReport;