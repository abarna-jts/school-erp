// SearchFilters.js
import React, { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  CircularProgress,
  Tooltip,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import { exportFeeReport } from "./exportUtils";

const SearchFilters = ({ filters, onSearch, isLoading }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [isExporting, setIsExporting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLocalFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(localFilters);
  };

  const handleExport = async () => {
    await exportFeeReport(localFilters, setIsExporting);
  };

  return (
    <Paper
      elevation={0}
      sx={{ p: 3, mb: 3, borderRadius: 2, border: "1px solid #e2e8f0" }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: "flex",
          gap: 2,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <TextField
          name="name"
          label="Student Name"
          size="small"
          value={localFilters.name}
          onChange={handleInputChange}
          sx={{ minWidth: "220px" }}
          InputProps={{
            startAdornment: <SearchIcon sx={{ color: "#94a3b8", mr: 1 }} />,
          }}
        />
        <TextField
          name="admission_no"
          label="Admission Number"
          size="small"
          value={localFilters.admission_no}
          onChange={handleInputChange}
          sx={{ minWidth: "220px" }}
          InputProps={{
            startAdornment: (
              <FilterListIcon sx={{ color: "#94a3b8", mr: 1 }} />
            ),
          }}
        />
        <Button
          type="submit"
          variant="contained"
          size="medium"
          disabled={isLoading}
          sx={{
            minWidth: "100px",
            bgcolor: "#2563eb",
            "&:hover": {
              bgcolor: "#1d4ed8",
            },
          }}
        >
          {isLoading ? <CircularProgress size={24} /> : "Search"}
        </Button>

        <Box sx={{ flexGrow: 1 }} />
        
        <Tooltip title="Export filtered results to Excel">
          <Button
            variant="outlined"
            size="medium"
            onClick={handleExport}
            startIcon={!isExporting && <DownloadIcon />}
            disabled={isExporting || isLoading}
            sx={{
              minWidth: "160px",
              color: "#2563eb",
              borderColor: "#2563eb",
              "&:hover": {
                borderColor: "#1d4ed8",
                bgcolor: "rgba(37, 99, 235, 0.04)",
              },
            }}
          >
            {isExporting ? (
              <CircularProgress size={20} />
            ) : (
              "Export to Excel"
            )}
          </Button>
        </Tooltip>
      </Box>
    </Paper>
  );
};

export default SearchFilters;