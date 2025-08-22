// PaginationControls.js
import React from "react";
import { Box, Pagination, TextField } from "@mui/material";


const PaginationControls = ({ pagination, onPageChange, onLimitChange }) => {
  const { page, limit, totalPages } = pagination;

  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 2 }}>
      <Box>
        <TextField
          select
          label="Rows per page"
          value={limit}
          onChange={(e) => onLimitChange(parseInt(e.target.value, 10))}
          size="small"
          SelectProps={{ native: true }}
          sx={{ width: "150px", mr: 2 }}
        >
          {[5, 10, 20, 50, 100].map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </TextField>
      </Box>
      
      <Pagination
        count={totalPages}
        page={page}
        onChange={(_, value) => onPageChange(value)}
        color="primary"
        size="medium"
        showFirstButton
        showLastButton
        sx={{
          "& .MuiPaginationItem-root": {
            fontWeight: 500,
            color: "#64748b",
          },
          "& .Mui-selected": {
            bgcolor: "#2563eb !important",
            color: "#ffffff !important",
          },
        }}
      />
    </Box>
  );
};

export default PaginationControls;