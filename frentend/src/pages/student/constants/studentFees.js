import { 
  HourglassEmpty, Pending, CheckCircle, Receipt, Error, SyncProblem 
} from "@mui/icons-material";

export const CONFIG = {
  // ... other config
  PAYMENT_STATUS: {
    created: { label: "Created", color: "#ff9800", bgColor: "#fff3e0", icon: HourglassEmpty },
    authorized: { label: "Authorized", color: "#2196f3", bgColor: "#e3f2fd", icon: Pending },
    captured: { label: "Paid", color: "#4caf50", bgColor: "#e8f5e9", icon: CheckCircle },
    refunded: { label: "Refunded", color: "#9c27b0", bgColor: "#f3e5f5", icon: Receipt },
    failed: { label: "Failed", color: "#f44336", bgColor: "#ffebee", icon: Error },
    pending: { label: "Pending", color: "#ff9800", bgColor: "#fff3e0", icon: Pending },
    fetch_error: { label: "Verification Needed", color: "#ff5722", bgColor: "#fbe9e7", icon: SyncProblem },
    default: { label: "Unpaid", color: "#9e9e9e", bgColor: "#f5f5f5", icon: Error }
  }
};