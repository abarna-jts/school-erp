import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Skeleton,
} from "@mui/material";

const getStatusColor = (status) => {
  switch ((status || "").toLowerCase()) {
    case "success":
      return "#059669";
    case "pending":
      return "#ca8a04";
    case "created":
      return "#dc2626";
    default:
      return "inherit";
  }
};

const FeeTable = ({ data, isLoading, currentPage, rowsPerPage }) => {
  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{ borderRadius: 2, border: "1px solid #e2e8f0", mb: 3 }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>S/No</TableCell>
            <TableCell>A/ No</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>DOB</TableCell>
            <TableCell>Section</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Fees Type</TableCell>
            <TableCell>Payment ID</TableCell>
            <TableCell>Payment Date</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {isLoading ? (
            [...Array(rowsPerPage)].map((_, rowIndex) => (
              <TableRow key={rowIndex}>
                {Array.from({ length: 10 }).map((_, cellIndex) => (
                  <TableCell key={cellIndex}>
                    <Skeleton variant="text" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={10} align="center" sx={{ py: 4 }}>
                No records found
              </TableCell>
            </TableRow>
          ) : (
            data.map((row, index) => (
              <TableRow
                key={row.payment_id || `${row.admission_number}-${index}`}
                sx={{
                  "&:hover": { backgroundColor: "#f8fafc" },
                  transition: "background-color 0.2s",
                }}
              >
                <TableCell>{(currentPage - 1) * rowsPerPage + index + 1}</TableCell>
                <TableCell>{row.admission_number}</TableCell>
                <TableCell sx={{ fontWeight: 500 }}>{row.first_name}</TableCell>
                <TableCell>{row.date_of_birth}</TableCell>
                <TableCell>{row.section}</TableCell>
                <TableCell>₹ {row.amount}</TableCell>
                <TableCell>{row.title}</TableCell>
                <TableCell
                  sx={{
                    fontFamily: "monospace",
                    color: "#475569",
                    fontSize: "0.875rem",
                  }}
                >
                  {row.payment_id}
                </TableCell>
                <TableCell>{row.created_at}</TableCell>
                <TableCell>
                  <Box
                    component="span"
                    sx={{
                      color: getStatusColor(row.status),
                      bgcolor: `${getStatusColor(row.status)}15`,
                      py: 0.5,
                      px: 1.5,
                      borderRadius: 1,
                      fontWeight: 500,
                      fontSize: "0.875rem",
                    }}
                  >
                    {row.status}
                  </Box>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default FeeTable;
