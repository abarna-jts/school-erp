import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Skeleton,
  Box,
  IconButton,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import PaginationControls from "../fee-report/PaginationControls";

const StudentTable = ({
  data,
  loading,
  pagination,
  handleEditStudent,
  handleDelete,
  handlePageChange,
  handleLimitChange,
}) => {
  // Number of columns
  const columnCount = 9;

  // Number of skeleton rows to display
  const skeletonRows = Array.from({ length: 5 });

  return (
    <>
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ borderRadius: 2, border: "1px solid #e2e8f0", mb: 3 }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>S/No</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>DOB</TableCell>
              <TableCell>Class</TableCell>
              <TableCell>Section</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Admission Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              skeletonRows.map((_, idx) => (
                <TableRow key={idx}>
                  {[...Array(columnCount)].map((__, i) => (
                    <TableCell key={i}>
                      <Skeleton variant="text" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columnCount} align="center" sx={{ py: 4 }}>
                  No students found
                </TableCell>
              </TableRow>
            ) : (
              data.map((student, index) => (
                <TableRow
                  key={student.student_id}
                  sx={{
                    "&:hover": { backgroundColor: "#f8fafc" },
                    transition: "background-color 0.2s",
                  }}
                >
                  <TableCell>
                    {(pagination.page - 1) * pagination.limit + index + 1}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 500 }}>
                    {student.first_name} {student.last_name}
                  </TableCell>
                  <TableCell>{student.date_of_birth}</TableCell>
                  <TableCell>
                    {student.standard_name || student.class}
                  </TableCell>
                  <TableCell>{student.section}</TableCell>
                  <TableCell>{student.email}</TableCell>
                  <TableCell>{student.phone_number}</TableCell>
                  <TableCell>{student.admission_date}</TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleEditStudent(student.student_id)}
                      >
                        <Edit fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDelete(student.student_id)}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <PaginationControls
        pagination={pagination}
        onPageChange={handlePageChange}
        onLimitChange={handleLimitChange}
      />
    </>
  );
};

export default StudentTable;
