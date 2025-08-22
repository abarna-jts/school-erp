import React, { useState, useCallback } from "react";
import {
  Box,
  TextField,
  MenuItem,
  Button,
  InputAdornment,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { PersonAdd, UploadFile, FilterList, Search, Add } from "@mui/icons-material";
import { useDropzone } from "react-dropzone";
import ExcelImportDialog from "./ExcelImportDialog";

const SearchAndFilter = ({
  searchTerm,
  setSearchTerm,
  selectedStandard,
  setSelectedStandard,
  standards,
  handleAddStudentClick,
  handleExcelUpload,
}) => {
  const [inputValue, setInputValue] = useState("");
  const [openExcelModal, setOpenExcelModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleSearchClick = () => {
    setSearchTerm(inputValue);
  };

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setSelectedFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [],
      "application/vnd.ms-excel": [],
    },
    multiple: false,
  });

  const handleUploadClick = () => {
    if (selectedFile) {
      handleExcelUpload({ target: { files: [selectedFile] } });
      setOpenExcelModal(false);
    }
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
          gap: 2,
          mb: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            width: { xs: "100%", sm: "auto" },
          }}
        >
          <TextField
            label="Search students"
            size="small"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={handleSearchClick}>
                    <Search />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              width: { xs: "100%", sm: 240 },
              "& .MuiOutlinedInput-root": { borderRadius: "6px" },
            }}
          />

          <TextField
            select
            label="Filter by Standard"
            size="small"
            value={selectedStandard}
            onChange={(e) => setSelectedStandard(e.target.value)}
            InputProps={{
              startAdornment: (
                <FilterList
                  fontSize="small"
                  sx={{ mr: 1, color: "text.secondary" }}
                />
              ),
            }}
            sx={{
              width: { xs: "100%", sm: 200 },
              "& .MuiOutlinedInput-root": { 
                borderRadius: "6px",
                borderColor: "green",
                "& fieldset": {
                  borderColor: "green",
                },
                "&:hover fieldset": {
                  borderColor: "darkgreen",
                },
              },
            }}
          >
            <MenuItem value="">All Standards</MenuItem>
            {standards.map((std) => (
              <MenuItem key={std.id} value={std.id}>
                {std.standard_name}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: 1,
            justifyContent: { xs: "flex-end", sm: "flex-end" },
            width: { xs: "100%", sm: "auto" },
          }}
        >
          <Button
            variant="contained"
            color="primary"
            startIcon={<PersonAdd />}
            onClick={handleAddStudentClick}
            sx={{ py: 1, px: 2, fontWeight: 500 }}
          >
            Add Student
          </Button>

          <Button
            variant="outlined"
            color="primary"
            startIcon={<UploadFile />}
            sx={{ py: 1, px: 2 }}
            onClick={() => setOpenExcelModal(true)}
          >
            Import Excel
          </Button>
        </Box>
      </Box>

      {/* Excel Upload Modal */}


      <Dialog open={openExcelModal} onClose={() => setOpenExcelModal(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box display="flex" alignItems="center">
            <span style={{ color: 'red', marginRight: '8px' }}>Import Student Data</span>
          </Box>
        </DialogTitle>
        <DialogContent>
          <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
            <ListItem>
              <ListItemText primary="Student Name" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Roll Number" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Standard" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Contact Information" />
            </ListItem>
          </List>

          <TextField
            fullWidth
            variant="outlined"
            placeholder="Add new item"
            InputProps={{
              style: { borderColor: 'green' },
              startAdornment: (
                <InputAdornment position="start">
                  <Add style={{ color: 'green' }} />
                </InputAdornment>
              ),
              sx: {
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "green",
                  },
                  "&:hover fieldset": {
                    borderColor: "darkgreen",
                  },
                },
              }
            }}
            sx={{ mt: 2 }}
          />

          <Box
            {...getRootProps()}
            sx={{
              border: "2px dashed #ccc",
              borderRadius: 2,
              p: 3,
              textAlign: "center",
              backgroundColor: isDragActive ? "#f0f0f0" : "transparent",
              cursor: "pointer",
              mt: 2,
            }}
          >
            <input {...getInputProps()} />
            {selectedFile ? (
              <Typography>{selectedFile.name}</Typography>
            ) : isDragActive ? (
              <Typography>Drop the file here ...</Typography>
            ) : (
              <Typography>Drag & drop Excel file here, or click to select file</Typography>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenExcelModal(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleUploadClick}
            disabled={!selectedFile}
          >
            Upload
          </Button>
        </DialogActions>
      </Dialog>
      <ExcelImportDialog open={openExcelModal} onClose={() => setOpenExcelModal(false)} handleExcelUpload={handleExcelUpload}  />
    </>
  );
};

export default SearchAndFilter;