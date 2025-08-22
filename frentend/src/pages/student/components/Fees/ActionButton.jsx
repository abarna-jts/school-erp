import React from "react";
import { Button, CircularProgress } from "@mui/material";
import { Download, Payment, SyncProblem } from "@mui/icons-material";

const ActionButton = React.memo(({ fee, loading, onPay, onDownload, onVerify }) => {
  const { razorpay_status: status, id, payment_id } = fee;
  const isPaid = status === "captured";
  const isPending = ["created", "authorized", "pending"].includes(status);
  const isFailed = status === "failed";
  const needsVerification = status === "fetch_error";
  
  if (needsVerification) {
    return (
      <Button
        variant="outlined"
        color="warning"
        size="small"
        startIcon={loading ? null : <SyncProblem sx={{ fontSize: '0.9rem' }} />}
        disabled={loading}
        onClick={() => onVerify(id)}
        sx={{ fontSize: '0.7rem', py: 0.5, textTransform: 'none', minWidth: 100 }}
      >
        {loading ? <CircularProgress size={16} /> : "Verify"}
      </Button>
    );
  }

  if (isPaid) {
    return (
      <Button
        variant="outlined"
        size="small"
        startIcon={loading ? null : <Download sx={{ fontSize: '0.9rem' }} />}
        disabled={loading}
        onClick={() => onDownload(id, payment_id)}
        sx={{ fontSize: '0.7rem', py: 0.5, textTransform: 'none', minWidth: 100 }}
      >
        {loading ? <CircularProgress size={16} /> : "Receipt"}
      </Button>
    );
  }
  
  if (isPending) {
    return (
      <Button variant="outlined" color="warning" size="small" disabled sx={{ fontSize: '0.7rem', py: 0.5, minWidth: 100 }}>
        Processing...
      </Button>
    );
  }
  
  return (
    <Button
      variant={isFailed ? "outlined" : "contained"}
      color={isFailed ? "error" : "primary"}
      size="small"
      startIcon={loading ? null : <Payment sx={{ fontSize: '0.9rem' }} />}
      disabled={loading}
      onClick={() => onPay(id)}
      sx={{ fontSize: '0.7rem', py: 0.5, textTransform: 'none', minWidth: 100 }}
    >
      {loading ? <CircularProgress size={16} /> : (isFailed ? "Retry" : "Pay Now")}
    </Button>
  );
});

export default ActionButton;