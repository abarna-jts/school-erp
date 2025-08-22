import React, { useState, useCallback } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  CircularProgress,
  Paper,
  Divider,
  Chip,
} from "@mui/material";
import {
  Close as CloseIcon,
  CloudUpload as CloudUploadIcon,
  Description as DescriptionIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  Download as DownloadIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";

const ExcelImportDialog = ({ open, onClose, handleExcelUpload }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null); // null, 'validating', 'error', 'success'
  const [errors, setErrors] = useState([]);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer?.files || e.target.files;

    if (files && files.length > 0) {
      const file = files[0];

      // Check if file is an Excel file
      if (
        file.type ===
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
        file.type === "application/vnd.ms-excel"
      ) {
        setSelectedFile(file);
        validateFile(file);
      } else {
        setErrors(["Please upload an Excel file (.xls or .xlsx)"]);
        setUploadStatus("error");
      }
    }
  }, []);

  const validateFile = (file) => {
    setUploadStatus("validating");

    // Simulate validation with timeout
    setTimeout(() => {
      // In a real app, we would parse the Excel file here
      // and check for required columns, data format, etc.
      const hasError = false; // For demo purposes

      if (hasError) {
        setErrors(["Missing required columns", "Some data is invalid"]);
        setUploadStatus("error");
      } else {
        setUploadStatus("success");
        setErrors([]);
      }
    }, 1000);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleUpload = () => {
    if (selectedFile && uploadStatus === "success") {
      handleExcelUpload({ target: { files: [selectedFile] } });
      onClose();
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setUploadStatus(null);
    setErrors([]);
  };

  const getDropZoneStyles = () => {
    let styles = {
      border: "2px dashed",
      borderRadius: 1,
      p: 6,
      textAlign: "center",
      cursor: "pointer",
      transition: "all 0.3s ease",
    };

    if (isDragging) {
      styles.borderColor = "primary.main";
      styles.backgroundColor = "primary.lighter";
    } else if (uploadStatus === "success") {
      styles.borderColor = "success.main";
      styles.backgroundColor = "success.lighter";
    } else if (uploadStatus === "error") {
      styles.borderColor = "error.main";
      styles.backgroundColor = "error.lighter";
    } else {
      styles.borderColor = "divider";
      styles["&:hover"] = {
        borderColor: "primary.main",
        backgroundColor: "primary.lighter",
      };
    }

    return styles;
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center">
            <DescriptionIcon color="primary" sx={{ mr: 1 }} />
            <Typography variant="h6">Import Student Data</Typography>
          </Box>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent>
        {/* Instructions */}
        <Paper
          variant="outlined"
          sx={{
            p: 2,
            mb: 3,
            bgcolor: "primary.lighter",
            borderColor: "primary.light",
          }}
        >
          <Box display="flex" alignItems="flex-start" mb={1}>
            <InfoIcon color="primary" sx={{ mr: 1, mt: 0.5 }} />
            <Typography
              variant="body2"
              fontWeight="medium"
              color="primary.dark"
            >
              Your Excel file should include the following columns:
            </Typography>
          </Box>
          <List dense sx={{ py: 0 }}>
            <ListItem sx={{ py: 0.5 }}>
              <ListItemIcon sx={{ minWidth: 24 }}>
                <Typography color="primary.main">•</Typography>
              </ListItemIcon>
              <ListItemText
                primary="Student Name (required)"
                primaryTypographyProps={{
                  variant: "body2",
                  color: "primary.main",
                }}
              />
            </ListItem>
            <ListItem sx={{ py: 0.5 }}>
              <ListItemIcon sx={{ minWidth: 24 }}>
                <Typography color="primary.main">•</Typography>
              </ListItemIcon>
              <ListItemText
                primary="Roll Number (required)"
                primaryTypographyProps={{
                  variant: "body2",
                  color: "primary.main",
                }}
              />
            </ListItem>
            <ListItem sx={{ py: 0.5 }}>
              <ListItemIcon sx={{ minWidth: 24 }}>
                <Typography color="primary.main">•</Typography>
              </ListItemIcon>
              <ListItemText
                primary="Standard (required)"
                primaryTypographyProps={{
                  variant: "body2",
                  color: "primary.main",
                }}
              />
            </ListItem>
            <ListItem sx={{ py: 0.5 }}>
              <ListItemIcon sx={{ minWidth: 24 }}>
                <Typography color="primary.main">•</Typography>
              </ListItemIcon>
              <ListItemText
                primary="Contact Information"
                primaryTypographyProps={{
                  variant: "body2",
                  color: "primary.main",
                }}
              />
            </ListItem>
          </List>
          <Box mt={2}>
            <Button
              variant="outlined"
              size="small"
              startIcon={<DownloadIcon />}
              sx={{
                color: "primary.main",
                borderColor: "primary.light",
                bgcolor: "background.paper",
              }}
            >
              Download template
            </Button>
          </Box>
        </Paper>

        {/* Upload Area */}
        <Paper
          variant="outlined"
          sx={getDropZoneStyles()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={onDrop}
          onClick={() => document.getElementById("file-upload").click()}
        >
          <input
            id="file-upload"
            type="file"
            style={{ display: "none" }}
            accept=".xls,.xlsx"
            onChange={onDrop}
          />

          {!selectedFile ? (
            <Box sx={{ "& > * + *": { mt: 2 } }}>
              <Box sx={{ display: "flex", justifyContent: "center" }}>
                <Box
                  sx={{
                    bgcolor: "primary.lightest",
                    p: 2,
                    borderRadius: "50%",
                  }}
                >
                  <CloudUploadIcon color="primary" sx={{ fontSize: 32 }} />
                </Box>
              </Box>
              <Typography fontWeight="medium">
                Drag and drop your Excel file here
              </Typography>
              <Typography variant="body2" color="text.secondary">
                or click to browse files
              </Typography>
              <Chip
                label=".xls, .xlsx formats only"
                size="small"
                sx={{ bgcolor: "action.selected" }}
              />
            </Box>
          ) : (
            <Box sx={{ "& > * + *": { mt: 3 } }}>
              {uploadStatus === "validating" && (
                <Box display="flex" flexDirection="column" alignItems="center">
                  <Box sx={{ animation: "pulse 1.5s infinite" }}>
                    <Box
                      sx={{
                        bgcolor: "primary.lightest",
                        p: 2,
                        borderRadius: "50%",
                      }}
                    >
                      <DescriptionIcon color="primary" sx={{ fontSize: 32 }} />
                    </Box>
                  </Box>
                  <Typography mt={2} fontWeight="medium">
                    Validating file...
                  </Typography>
                </Box>
              )}

              {uploadStatus === "success" && (
                <Box display="flex" flexDirection="column" alignItems="center">
                  <Box
                    sx={{
                      bgcolor: "success.lightest",
                      p: 2,
                      borderRadius: "50%",
                    }}
                  >
                    <CheckCircleIcon color="success" sx={{ fontSize: 32 }} />
                  </Box>
                  <Typography mt={2} fontWeight="medium">
                    {selectedFile.name}
                  </Typography>
                  <Typography variant="body2" color="success.main">
                    File is valid and ready to import
                  </Typography>
                </Box>
              )}

              {uploadStatus === "error" && (
                <Box display="flex" flexDirection="column" alignItems="center">
                  <Box
                    sx={{
                      bgcolor: "error.lightest",
                      p: 2,
                      borderRadius: "50%",
                    }}
                  >
                    <WarningIcon color="error" sx={{ fontSize: 32 }} />
                  </Box>
                  <Typography mt={2} fontWeight="medium">
                    {selectedFile.name}
                  </Typography>
                  <Typography variant="body2" color="error.main">
                    There are issues with your file
                  </Typography>

                  {errors.length > 0 && (
                    <List
                      dense
                      sx={{ mt: 2, width: "100%", maxWidth: 320, mx: "auto" }}
                    >
                      {errors.map((error, index) => (
                        <ListItem key={index} sx={{ py: 0.5 }}>
                          <ListItemIcon sx={{ minWidth: 24 }}>
                            <Typography color="error.main">•</Typography>
                          </ListItemIcon>
                          <ListItemText
                            primary={error}
                            primaryTypographyProps={{
                              variant: "body2",
                              color: "error.main",
                            }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  )}
                </Box>
              )}

              <Button
                onClick={handleRemoveFile}
                variant="outlined"
                size="small"
                startIcon={<DeleteIcon />}
                sx={{ color: "text.secondary", borderColor: "divider" }}
              >
                Remove file
              </Button>
            </Box>
          )}
        </Paper>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{ color: "text.primary", borderColor: "divider" }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleUpload}
          disabled={!selectedFile || uploadStatus !== "success"}
          variant="contained"
          color="primary"
        >
          Import Students
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ExcelImportDialog;
