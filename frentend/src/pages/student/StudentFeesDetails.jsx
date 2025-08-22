import React, { useState, useEffect, useCallback, useMemo } from "react";
import apiClient from "../../api/apiClient";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Chip,
  Container,
  Button,
  Card,
  CardContent,
  Divider,
  CircularProgress,
  Alert,
  Stack,
  IconButton,
  useTheme,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  ListItemIcon,
  ListItemText,
  Snackbar,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { isAuthenticated, clearAuthCookies } from "../../utils/checkAuth";
import {
  Download as DownloadIcon,
  Logout as LogoutIcon,
  Payment as PaymentIcon,
  School as SchoolIcon,
  Receipt as ReceiptIcon,
  Person as PersonIcon,
  ExpandMore as ExpandMoreIcon,
  Close as CloseIcon,
  AccountBalanceWallet as AccountBalanceWalletIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
} from "@mui/icons-material";

// Constants
const TEST_UPI_ID = "success@razorpay";
const RAZORPAY_TEST_KEY = "rzp_test_nCs3rAC3yOCE7e";
const SESSION_CHECK_INTERVAL = 30000;
const PAYMENT_STATUSES = {
  PAID: "captured",
  UNPAID: "pending",
};

// Custom hooks
const useRazorpay = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (window.Razorpay) {
      setIsLoaded(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => setIsLoaded(true);
    script.onerror = () => setError("Failed to load Razorpay SDK");
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return { isLoaded, error };
};

const useSessionCheck = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/");
      return;
    }

    const interval = setInterval(() => {
      if (!isAuthenticated()) {
        navigate("/");
      }
    }, SESSION_CHECK_INTERVAL);

    return () => clearInterval(interval);
  }, [navigate, location]);
};

// Utility functions
const formatCurrency = (amount) => `₹${Number(amount || 0).toLocaleString()}`;

const formatDate = (dateString) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString();
};

const downloadFile = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

// Components
const SummaryCard = ({ title, amount, color, icon: Icon }) => (
  <Card elevation={0} sx={{ height: "100%", borderRadius: 1, border: "1px solid #e0e0e0" }}>
    <Box sx={{ display: "flex", alignItems: "center" }}>
      <Box
        sx={{
          backgroundColor: color,
          p: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
        }}
      >
        <Icon sx={{ color: "white", fontSize: "1.8rem" }} />
      </Box>
      <CardContent sx={{ p: 2, flexGrow: 1 }}>
        <Typography
          variant="caption"
          color="textSecondary"
          sx={{ fontSize: "0.7rem", fontWeight: 500, display: "block", mb: 0.5 }}
        >
          {title}
        </Typography>
        <Typography variant="h6" sx={{ color, fontSize: "1.2rem", fontWeight: 600 }}>
          {formatCurrency(amount)}
        </Typography>
      </CardContent>
    </Box>
  </Card>
);

const ProfileDialog = ({ open, onClose, student, theme }) => (
  <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
    <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pb: 1 }}>
      <Typography variant="h6" sx={{ fontSize: "1.1rem", fontWeight: 600 }}>
        Student Profile
      </Typography>
      <IconButton size="small" onClick={onClose} aria-label="close">
        <CloseIcon fontSize="small" />
      </IconButton>
    </DialogTitle>
    <DialogContent>
      <Box sx={{ textAlign: "center", mb: 2, mt: 1 }}>
        <Avatar
          sx={{
            width: 70,
            height: 70,
            bgcolor: theme.palette.primary.main,
            fontSize: "1.8rem",
            mx: "auto",
          }}
        >
          {student?.first_name?.charAt(0)}
        </Avatar>
        <Typography variant="h6" sx={{ mt: 1, fontSize: "1.1rem", fontWeight: 600 }}>
          {student?.first_name}
        </Typography>
        <Chip
          label={`${student?.class} - ${student?.section}`}
          size="small"
          sx={{ mt: 0.5, fontSize: "0.7rem" }}
        />
      </Box>

      <Divider sx={{ my: 2 }} />

      <Grid container spacing={2}>
        {[
          { label: "ADMISSION NUMBER", value: student?.admission_number },
          { label: "ROLL NUMBER", value: student?.roll_number || "-" },
          { label: "EMAIL", value: student?.email || "-" },
          { label: "PHONE NUMBER", value: student?.phone_number || "-" },
        ].map(({ label, value }) => (
          <Grid item xs={6} key={label}>
            <Typography
              variant="caption"
              component="div"
              sx={{ fontSize: "0.7rem", color: "text.secondary", mb: 0.5 }}
            >
              {label}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: "0.85rem", fontWeight: 500 }}>
              {value}
            </Typography>
          </Grid>
        ))}
      </Grid>
    </DialogContent>
    <DialogActions sx={{ px: 3, pb: 2 }}>
      <Button onClick={onClose} variant="contained" fullWidth sx={{ textTransform: "none" }}>
        Close
      </Button>
    </DialogActions>
  </Dialog>
);

const FeeTableRow = ({ fee, index, onPay, onDownloadReceipt, paymentLoading, downloadLoading }) => {
  const isPaid = fee.razorpay_status === PAYMENT_STATUSES.PAID;

  return (
    <TableRow
      sx={{
        "&:hover": { backgroundColor: "#f9f9f9" },
        borderBottom: "1px solid #f0f0f0",
      }}
    >
      <TableCell sx={{ fontSize: "0.8rem", py: 1.5 }}>{index + 1}</TableCell>
      <TableCell sx={{ fontSize: "0.8rem", py: 1.5 }}>{fee.title}</TableCell>
      <TableCell align="right" sx={{ fontSize: "0.8rem", fontWeight: 500, py: 1.5 }}>
        {formatCurrency(fee.amount)}
      </TableCell>
      <TableCell align="center" sx={{ py: 1.5 }}>
        <Chip
          label={isPaid ? "Paid" : "Unpaid"}
          size="small"
          sx={{
            fontSize: "0.7rem",
            fontWeight: 500,
            backgroundColor: isPaid ? "#e8f5e9" : "#ffebee",
            color: isPaid ? "#2e7d32" : "#c62828",
            height: "22px",
          }}
        />
        {isPaid && fee.created_at && (
          <Typography
            variant="caption"
            sx={{ display: "block", fontSize: "0.6rem", color: "text.secondary", mt: 0.5 }}
          >
            Paid on: {formatDate(fee.created_at)}
          </Typography>
        )}
      </TableCell>
      <TableCell align="center" sx={{ py: 1.5 }}>
        {isPaid ? (
          <Stack direction="row" spacing={1} justifyContent="center">
            <Button
              variant="outlined"
              color="success"
              size="small"
              startIcon={<DownloadIcon />}
              onClick={() => onDownloadReceipt(fee.id, fee.payment_id)}
              disabled={downloadLoading}
              sx={{ fontSize: "0.7rem", py: 0.5, textTransform: "none" }}
            >
              {downloadLoading ? "Downloading..." : "Receipt"}
            </Button>
          </Stack>
        ) : (
          <Button
            variant="contained"
            color="primary"
            size="small"
            startIcon={<PaymentIcon />}
            disabled={paymentLoading}
            onClick={() => onPay(fee.id)}
            sx={{ fontSize: "0.7rem", py: 0.5, textTransform: "none" }}
          >
            {paymentLoading ? "Processing..." : "Pay Now"}
          </Button>
        )}
      </TableCell>
    </TableRow>
  );
};

// Main component
const StudentFeesDetails = () => {
  // State management
  const [student, setStudent] = useState(null);
  const [fees, setFees] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);
  const [error, setError] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "info" });

  // Hooks
  const navigate = useNavigate();
  const theme = useTheme();
  const { isLoaded: razorpayLoaded, error: razorpayError } = useRazorpay();
  
  useSessionCheck();

  // Memoized calculations
  const { totalAmount, paidAmount, pendingAmount } = useMemo(() => {
    const total = fees.reduce((sum, fee) => sum + (Number(fee.amount) || 0), 0);
    const paid = fees
      .filter((fee) => fee.razorpay_status === PAYMENT_STATUSES.PAID)
      .reduce((sum, fee) => sum + (Number(fee.amount) || 0), 0);
    return {
      totalAmount: total,
      paidAmount: paid,
      pendingAmount: total - paid,
    };
  }, [fees]);

  // API calls
  const fetchAllData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [studentResponse, feesResponse, ordersResponse] = await Promise.all([
        apiClient.get("/student/me"),
        apiClient.get("/student/fees"),
        apiClient.get("/student/get_order"),
      ]);

      const studentData = studentResponse.data.student[0];
      const feesData = feesResponse.data.fees || [];
      const ordersData = ordersResponse.data.data || ordersResponse.data.orders || [];

      setStudent(studentData);
      setOrders(ordersData);

      const updatedFees = feesData.map((fee) => {
        const matchingOrder = ordersData.find((o) => o.fees_id === fee.id);
        const isPaid = matchingOrder && matchingOrder.razorpay_status === PAYMENT_STATUSES.PAID;

        return {
          ...fee,
          status: isPaid ? "1" : "0",
          order: matchingOrder || null,
          payment_id: matchingOrder?.payment_id || null,
          signature: matchingOrder?.signature || null,
          razorpay_status: matchingOrder?.razorpay_status || null,
          created_at: matchingOrder?.created_at || null,
        };
      });

      setFees(updatedFees);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError("Failed to load data. Please try again.");
      setSnackbar({
        open: true,
        message: "Failed to load data",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  // Menu handlers (defined first)
  const handleMenuOpen = useCallback((event) => {
    setAnchorEl(event.currentTarget);
  }, []);

  const handleMenuClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  // Logout handlers
  const handleLogoutClick = useCallback(() => {
    setLogoutDialogOpen(true);
    handleMenuClose();
  }, [handleMenuClose]);

  const handleLogoutConfirm = useCallback(async () => {
    setLogoutDialogOpen(false);
    try {
      await apiClient.post("/student/logout");
      clearAuthCookies();
      navigate("/");
    } catch (err) {
      console.error("Logout error:", err);
      setSnackbar({
        open: true,
        message: "Failed to logout",
        severity: "error",
      });
    }
  }, [navigate]);

  const handleLogoutCancel = useCallback(() => {
    setLogoutDialogOpen(false);
  }, []);

  // Profile handlers
  const handleOpenProfile = useCallback(() => {
    setProfileOpen(true);
    handleMenuClose();
  }, [handleMenuClose]);

  const handleCloseProfile = useCallback(() => {
    setProfileOpen(false);
  }, []);

  // Other handlers
  const handleDownloadReceipt = useCallback(async (feeId, paymentId) => {
    if (downloadLoading) return;

    try {
      setDownloadLoading(true);
      const response = await apiClient.get(`/student/download-receipt/${feeId}`, {
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const fileName = `receipt_${paymentId || feeId}.pdf`;
      downloadFile(blob, fileName);

      setSnackbar({
        open: true,
        message: "Receipt downloaded successfully",
        severity: "success",
      });
    } catch (err) {
      console.error("Receipt download error:", err);
      setSnackbar({
        open: true,
        message: "Failed to download receipt",
        severity: "error",
      });
    } finally {
      setDownloadLoading(false);
    }
  }, [downloadLoading]);

  const handlePayment = useCallback((response) => {
    if (!razorpayLoaded) {
      setError("Payment system not ready. Please try again.");
      return;
    }

    try {
      if (!response.data?.success || !response.data.data?.razorpayOrder) {
        throw new Error("Invalid payment response");
      }

      const { razorpayOrder } = response.data.data;

      const options = {
        key: RAZORPAY_TEST_KEY,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "St.Claret.Hr.Sec.School",
        description: "Fee Payment",
        order_id: razorpayOrder.id,
        handler: async (paymentResponse) => {
          try {
            const verification = await apiClient.post("/admin/verify-payment", paymentResponse);

            if (verification.data.success) {
              await fetchAllData();
              setSnackbar({
                open: true,
                message: "Payment successful!",
                severity: "success",
              });
            } else {
              throw new Error(verification.data.message || "Verification failed");
            }
          } catch (verificationError) {
            console.error("Verification error:", verificationError);
            setError(`Payment failed: ${verificationError.message}`);
          } finally {
            setPaymentLoading(false);
          }
        },
        prefill: {
          name: student?.first_name || "Student",
          email: student?.email || "student@example.com",
          contact: student?.phone_number || "9876543210",
          upi: TEST_UPI_ID,
        },
        notes: {
          mode: "test",
          student_id: student?.student_id,
        },
        theme: { color: theme.palette.primary.main },
        modal: {
          ondismiss: () => setPaymentLoading(false),
        },
      };

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", (response) => {
        setPaymentLoading(false);
        const errorMsg = `Use UPI ID: ${TEST_UPI_ID} in test mode`;
        setError(errorMsg);
      });

      rzp.open();
    } catch (error) {
      console.error("Payment processing error:", error);
      setError(error.message || "Payment failed");
      setPaymentLoading(false);
    }
  }, [razorpayLoaded, student, theme.palette.primary.main, fetchAllData]);

  const handlePay = useCallback(async (feeId) => {
    if (!student?.student_id || paymentLoading) return;

    setPaymentLoading(true);
    setError(null);

    try {
      const response = await apiClient.post(`/admin/create_order/${student.student_id}`, {
        params: { id: [feeId] },
      });
      handlePayment(response);
    } catch (err) {
      console.error("Payment error:", err);
      setError(err.message || "Payment failed");
      setPaymentLoading(false);
    }
  }, [student?.student_id, paymentLoading, handlePayment]);

  const handleCloseSnackbar = useCallback(() => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  }, []);

  // Effects
  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  useEffect(() => {
    if (razorpayError) {
      setError(razorpayError);
    }
  }, [razorpayError]);

  // Loading state
  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <CircularProgress size={40} />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        fontFamily: "'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          backgroundColor: theme.palette.primary.main,
          py: 1.5,
          px: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <SchoolIcon sx={{ color: "white", mr: 1.5 }} />
          <Typography
            variant="subtitle1"
            sx={{
              color: "white",
              fontWeight: 500,
              fontSize: "0.95rem",
              letterSpacing: "0.5px",
            }}
          >
            Student Portal
          </Typography>
        </Box>

        <Button
          sx={{
            color: "white",
            textTransform: "none",
            fontSize: "0.85rem",
            "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
          }}
          endIcon={<ExpandMoreIcon />}
          onClick={handleMenuOpen}
        >
          <Avatar
            sx={{
              width: 26,
              height: 26,
              fontSize: "0.8rem",
              bgcolor: "rgba(255,255,255,0.2)",
              mr: 1,
            }}
          >
            {student?.first_name?.charAt(0)}
          </Avatar>
          {student?.first_name}
        </Button>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          PaperProps={{
            elevation: 3,
            sx: { mt: 1, minWidth: 180, borderRadius: 1 },
          }}
        >
          <MenuItem onClick={handleOpenProfile} sx={{ py: 1.2 }}>
            <ListItemIcon>
              <PersonIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="My Profile" primaryTypographyProps={{ fontSize: "0.85rem" }} />
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleLogoutClick} sx={{ py: 1.2 }}>
            <ListItemIcon>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Logout" primaryTypographyProps={{ fontSize: "0.85rem" }} />
          </MenuItem>
        </Menu>
      </Box>

      {/* Profile Dialog */}
      <ProfileDialog open={profileOpen} onClose={handleCloseProfile} student={student} theme={theme} />

      {/* Logout Confirmation Dialog */}
      <Dialog
        open={logoutDialogOpen}
        onClose={handleLogoutCancel}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pb: 1 }}>
          <Typography variant="h6" sx={{ fontSize: "1.1rem", fontWeight: 600 }}>
            Confirm Logout
          </Typography>
          <IconButton size="small" onClick={handleLogoutCancel} aria-label="close">
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ mt: 1 }}>
            Are you sure you want to logout?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button 
            onClick={handleLogoutCancel} 
            variant="outlined" 
            sx={{ textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleLogoutConfirm} 
            variant="contained" 
            color="primary"
            sx={{ textTransform: "none" }}
          >
            Logout
          </Button>
        </DialogActions>
      </Dialog>

      <Container maxWidth="lg" sx={{ pt: 3, pb: 6 }}>
        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 2, fontSize: "0.8rem" }} onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        {/* Summary Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={4}>
            <SummaryCard
              title="TOTAL FEES"
              amount={totalAmount}
              color={theme.palette.primary.main}
              icon={AccountBalanceWalletIcon}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <SummaryCard
              title="PAID AMOUNT"
              amount={paidAmount}
              color="#43a047"
              icon={CheckCircleIcon}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <SummaryCard
              title="PENDING AMOUNT"
              amount={pendingAmount}
              color="#e53935"
              icon={ErrorIcon}
            />
          </Grid>
        </Grid>

        {/* Fee Details Table */}
        <Card elevation={0} sx={{ borderRadius: 1, border: "1px solid #e0e0e0", overflow: "hidden" }}>
          <Box
            sx={{
              px: 3,
              py: 1.5,
              backgroundColor: theme.palette.primary.main,
              color: "white",
              display: "flex",
              alignItems: "center",
            }}
          >
            <ReceiptIcon sx={{ mr: 1.5, fontSize: "1rem" }} />
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 500,
                fontSize: "0.85rem",
                letterSpacing: "0.3px",
              }}
            >
              Fee Details
            </Typography>
          </Box>

          <TableContainer sx={{ overflowX: "auto" }}>
            <Table size="small">
              <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
                <TableRow>
                  {["S.No", "Category", "Amount", "Status", "Action"].map((header, index) => (
                    <TableCell
                      key={header}
                      align={index === 2 ? "right" : index > 2 ? "center" : "left"}
                      sx={{
                        fontWeight: 600,
                        fontSize: "0.75rem",
                        color: "rgba(0, 0, 0, 0.7)",
                        py: 1.5,
                      }}
                    >
                      {header}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {fees.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                      <Typography variant="body2" sx={{ fontSize: "0.8rem", color: "text.secondary" }}>
                        No fee records found
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  fees.map((fee, index) => (
                    <FeeTableRow
                      key={fee.id}
                      fee={fee}
                      index={index}
                      onPay={handlePay}
                      onDownloadReceipt={handleDownloadReceipt}
                      paymentLoading={paymentLoading}
                      downloadLoading={downloadLoading}
                    />
                  ))
                )}

                {/* Total Row */}
                <TableRow sx={{ backgroundColor: "#fafafa", borderTop: "2px solid #e0e0e0" }}>
                  <TableCell colSpan={2} sx={{ fontWeight: 600, fontSize: "0.8rem", py: 1.5 }}>
                    Total
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      fontWeight: 600,
                      fontSize: "0.8rem",
                      py: 1.5,
                      color: theme.palette.primary.main,
                    }}
                  >
                    {formatCurrency(totalAmount)}
                  </TableCell>
                  <TableCell colSpan={2} />
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Card>

        {/* Footer */}
        <Box sx={{ mt: 4, textAlign: "center" }}>
          <Typography
            variant="caption"
            sx={{
              fontSize: "0.7rem",
              color: "text.secondary",
              display: "block",
            }}
          >
            For any payment issues, please contact the school administration.
          </Typography>
        </Box>
      </Container>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default StudentFeesDetails;