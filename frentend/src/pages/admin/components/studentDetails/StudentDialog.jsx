import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  Typography,
} from "@mui/material";
import { Close } from "@mui/icons-material";
import StudentForm from "./StudentForm";

const StudentDialog = ({
  openDialog,
  handleCloseDialog,
  currentStudent,
  formData,
  standards,
  handleInputChange,
  handleStandardChange,
  handleSubmit,
}) => {
  return (
    <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pb: 1,
        }}
      >
        <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
          {currentStudent ? "Edit Student" : "Add New Student"}
        </Typography>
        <IconButton onClick={handleCloseDialog} size="small">
          <Close />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <StudentForm
          formData={formData}
          standards={standards}
          currentStudent={currentStudent}
          handleInputChange={handleInputChange}
          handleStandardChange={handleStandardChange}
        />
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2, justifyContent: "center" }}>
        <Button onClick={handleCloseDialog} variant="outlined" sx={{ px: 4 }}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          color="primary"
          sx={{ px: 4, ml: 2 }}
        >
          {currentStudent ? "Update" : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default StudentDialog;