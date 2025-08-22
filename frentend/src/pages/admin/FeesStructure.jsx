import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Box,
  CssBaseline,
  Typography,
  Paper,
  ThemeProvider,
  TextField,
  Button,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Skeleton,
} from "@mui/material";
import {
  School,
  Add,
  Edit,
  DeleteOutline,
  CurrencyRupee,
} from "@mui/icons-material";
import apiClient from "../../api/apiClient";
import { studentManagementTheme } from "../../components/theme";
import PaginationControls from "./components/fee-report/PaginationControls";
import { useToast } from "../../context/ToastContext";

const FeesStructure = () => {
  const [fees, setFees] = useState([]);
  const [selectedStandard, setSelectedStandard] = useState("");
  const [editSelectedStandard, setEditSelectedStandard] = useState("");
  const [standards, setStandards] = useState([]);
  const [openFeeDialog, setOpenFeeDialog] = useState(false);
  const [feeType, setFeeType] = useState("");
  const [feeAmount, setFeeAmount] = useState("");
  const [extraFees, setExtraFees] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const [editFeeId, setEditFeeId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [standardsLoaded, setStandardsLoaded] = useState(false);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalPages: 1,
    totalItems: 0,
  });
  const { showToast } = useToast();

  // Memoize skeleton rows to prevent re-creation on every render
  const skeletonRows = useMemo(() => {
    return Array.from({ length: 5 }).map((_, index) => (
      <TableRow key={index}>
        <TableCell><Skeleton variant="text" width={40} /></TableCell>
        <TableCell><Skeleton variant="text" width={120} /></TableCell>
        <TableCell><Skeleton variant="text" width={80} /></TableCell>
        <TableCell><Skeleton variant="text" width={80} /></TableCell>
        <TableCell><Skeleton variant="text" width={100} /></TableCell>
        <TableCell align="center">
          <Box sx={{ display: "flex", justifyContent: "center", gap: 1 }}>
            <Skeleton variant="circular" width={32} height={32} />
            <Skeleton variant="circular" width={32} height={32} />
          </Box>
        </TableCell>
      </TableRow>
    ));
  }, []);

  // Fetch standards only once on mount
  useEffect(() => {
    const fetchStandards = async () => {
      try {
        const response = await apiClient.get("admin/standards");
        if (response.status === 200) {
          setStandards(response.data.data);
          // Don't automatically set the first standard to prevent unwanted API call
          // Let user manually select or keep empty for "All Standards"
          setStandardsLoaded(true);
        }
      } catch (error) {
        console.error("Error fetching standards:", error);
        setStandardsLoaded(true);
      }
    };
    fetchStandards();
  }, []);

  // Memoize fetchFees function to prevent unnecessary re-renders
  const fetchFees = useCallback(async (
    standard = selectedStandard,
    page = pagination.page,
    limit = pagination.limit
  ) => {
    try {
      setLoading(true);
      const params = {
        page,
        limit,
        ...(standard && { standard_id: standard }),
      };
      const response = await apiClient.get("admin/get_fees", { params });

      if (response.data.success) {
        setFees(response.data.data);
        setPagination((prev) => ({
          ...prev,
          totalPages: response.data.pagination.totalPages,
          totalItems: response.data.pagination.totalItems,
        }));
      }
    } catch (error) {
      console.error("Error fetching fees:", error);
    } finally {
      setLoading(false);
    }
  }, [selectedStandard, pagination.page, pagination.limit]);

  // Only fetch fees when standards are loaded and when dependencies actually change
  useEffect(() => {
    if (standardsLoaded) {
      fetchFees();
    }
  }, [standardsLoaded, selectedStandard, pagination.page, pagination.limit]);

  // Memoize event handlers to prevent child re-renders
  const handlePageChange = useCallback((newPage) => {
    setPagination((prev) => ({ ...prev, page: newPage }));
  }, []);

  const handleLimitChange = useCallback((newLimit) => {
    setPagination((prev) => ({ ...prev, limit: newLimit, page: 1 }));
  }, []);

  const handleSaveFee = useCallback(async () => {
    if (!feeType || !feeAmount || !editSelectedStandard) {
      showToast("All fields are required", "info");
      return;
    }

    try {
      const payload = {
        title: feeType,
        amount: feeAmount,
        extraFees,
        standard_id: editSelectedStandard,
      };

      const endpoint = isEditMode
        ? `admin/add_fees/${editFeeId}`
        : "admin/add_fees";
      const method = isEditMode ? "put" : "post";

      const response = await apiClient[method](endpoint, payload);

      if (response.data.success) {
        showToast(
          `Fee ${isEditMode ? "updated" : "added"} successfully`,
          "success"
        );
        handleDialogClose();
        fetchFees();
      }
    } catch (err) {
      console.error(err);
      showToast(`Error ${isEditMode ? "updating" : "adding"} fee`, "error");
    }
  }, [feeType, feeAmount, extraFees, editSelectedStandard, isEditMode, editFeeId, showToast, fetchFees]);

  const handleDelete = useCallback(async (id) => {
    if (!window.confirm("Are you sure you want to delete this fee?")) return;

    try {
      const response = await apiClient.delete(`admin/add_fees/${id}`);
      if (response.data.success) {
        showToast("Fee deleted successfully", "success");
        fetchFees();
      }
    } catch (error) {
      console.error("Error deleting fee:", error);
      showToast("Error deleting fee", "error");
    }
  }, [showToast, fetchFees]);

  const handleEditFee = useCallback((fee) => {
    setFeeType(fee.title);
    setFeeAmount(fee.amount.toString());
    setExtraFees(fee.extra_Fees || "");
    setEditSelectedStandard(fee.standard_id);
    setEditFeeId(fee.id);
    setIsEditMode(true);
    setOpenFeeDialog(true);
  }, []);

  const handleDialogClose = useCallback(() => {
    setOpenFeeDialog(false);
    setFeeType("");
    setFeeAmount("");
    setExtraFees("");
    setEditFeeId(null);
    setIsEditMode(false);
  }, []);

  const handleStandardChange = useCallback((e) => {
    setSelectedStandard(e.target.value);
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const handleAddFeeClick = useCallback(() => {
    setEditSelectedStandard(selectedStandard);
    setOpenFeeDialog(true);
  }, [selectedStandard]);

  // Memoize filter section
  const filterSection = useMemo(() => (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        alignItems: { xs: "stretch", sm: "center" },
        gap: 2,
        mb: 3,
      }}
    >
      <TextField
        select
        label="Select Standard"
        value={selectedStandard}
        onChange={handleStandardChange}
        sx={{ width: { xs: "100%", sm: 250 } }}
        InputProps={{
          startAdornment: (
            <School
              fontSize="small"
              sx={{ mr: 1, color: "text.secondary" }}
            />
          ),
        }}
      >
        <MenuItem key="all" value="">
          All Standards
        </MenuItem>
        {standards.map((std) => (
          <MenuItem key={std.id} value={std.id}>
            {std.standard_name}
          </MenuItem>
        ))}
      </TextField>

      <Button
        variant="outlined"
        startIcon={<Add />}
        onClick={handleAddFeeClick}
        sx={{ py: 1, ml: "auto" }}
      >
        Add Fee Type
      </Button>
    </Box>
  ), [selectedStandard, standards, handleStandardChange, handleAddFeeClick]);

  // Memoize table content
  const tableContent = useMemo(() => {
    if (loading) {
      return skeletonRows;
    }
    
    if (fees.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
            <Typography
              variant="body1"
              sx={{ fontWeight: 500, color: "text.secondary" }}
            >
              No fees found
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", mt: 1 }}
            >
              Add fees by clicking the "Add Fee Type" button
            </Typography>
          </TableCell>
        </TableRow>
      );
    }

    return fees.map((fee) => (
      <TableRow key={fee.id}>
        <TableCell>{fee.num}</TableCell>
        <TableCell sx={{ fontWeight: 500 }}>{fee.title}</TableCell>
        <TableCell>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <CurrencyRupee fontSize="small" color="primary" />
            {fee.amount}
          </Box>
        </TableCell>
        <TableCell sx={{ fontWeight: 500 }}>
          {fee.extra_Fees}
        </TableCell>
        <TableCell>{fee.standard_name || "N/A"}</TableCell>
        <TableCell align="center">
          <Tooltip title="Edit Fee">
            <IconButton
              color="primary"
              size="small"
              onClick={() => handleEditFee(fee)}
              sx={{ mr: 1 }}
            >
              <Edit fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete Fee">
            <IconButton
              color="error"
              size="small"
              onClick={() => handleDelete(fee.id)}
            >
              <DeleteOutline fontSize="small" />
            </IconButton>
          </Tooltip>
        </TableCell>
      </TableRow>
    ));
  }, [loading, fees, skeletonRows, handleEditFee, handleDelete]);

  return (
    <ThemeProvider theme={studentManagementTheme}>
      <CssBaseline />
      <Box sx={{ p: 3 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Fees Structure
        </Typography>
        
        {filterSection}
        
        <Paper sx={{ overflow: "hidden" }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Fee Type</TableCell>
                  <TableCell>Amount (₹)</TableCell>
                  <TableCell>Extra Fee (₹)</TableCell>
                  <TableCell>Standard</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tableContent}
              </TableBody>
            </Table>
          </TableContainer>
          {!loading && fees.length > 0 && (
            <PaginationControls
              pagination={pagination}
              onPageChange={handlePageChange}
              onLimitChange={handleLimitChange}
            />
          )}
        </Paper>

        <Dialog
          open={openFeeDialog}
          onClose={handleDialogClose}
          fullWidth
          maxWidth="sm"
        >
          <DialogTitle>{isEditMode ? "Edit Fee" : "Add New Fee"}</DialogTitle>
          <DialogContent
            dividers
            sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}
          >
            <TextField
              select
              label="Standard"
              value={editSelectedStandard}
              onChange={(e) => setEditSelectedStandard(e.target.value)}
            >
              {standards.map((std) => (
                <MenuItem key={std.id} value={std.id}>
                  {std.standard_name}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Fee Type"
              value={feeType}
              onChange={(e) => setFeeType(e.target.value)}
            />
            <TextField
              label="Amount (₹)"
              type="number"
              value={feeAmount}
              onChange={(e) => setFeeAmount(e.target.value)}
            />
            <TextField
              label="Extra Fees"
              value={extraFees}
              onChange={(e) => setExtraFees(e.target.value)}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleDialogClose}>Cancel</Button>
            <Button variant="contained" onClick={handleSaveFee}>
              {isEditMode ? "Update Fee" : "Add Fee"}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
};

export default FeesStructure;