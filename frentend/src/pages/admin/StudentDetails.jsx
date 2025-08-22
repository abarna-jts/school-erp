import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Box, Paper, Typography, ThemeProvider } from "@mui/material";
import apiClient from "../../api/apiClient";
import { useToast } from "../../context/ToastContext";
import { studentManagementTheme } from "../../components/theme";
import { saveAs } from "file-saver";
import StudentTable from "./components/studentDetails/StudentTable";
import SearchAndFilter from "./components/studentDetails/SearchAndFilter";
import StudentDialog from "./components/studentDetails/StudentDialog";

// Custom hook for standards data
const useStandards = () => {
  const [standards, setStandards] = useState([]);

  useEffect(() => {
    const fetchStandards = async () => {
      const result = await apiClient.get("admin/standards");
      if (result.status === 200) {
        setStandards(result.data.data);
      }
    };
    fetchStandards();
  }, []);

  return standards;
};

// Custom hook for student data and pagination
const useStudents = (initialPage = 1, initialLimit = 50) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStandard, setSelectedStandard] = useState("");
  const [pagination, setPagination] = useState({
    page: initialPage,
    limit: initialLimit,
    totalPages: 1,
    totalItems: 0,
  });

  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      const params = {
        page: pagination.page,
        limit: pagination.limit,
      };

      if (searchTerm) params.search = searchTerm;
      if (selectedStandard) params.standard_id = selectedStandard;

      const response = await apiClient.get("admin/student_list", { params });

      if (response.status === 200) {
        const { rows, pagination: responsePagination } = response.data.data;
        setStudents(rows);
        setPagination((prev) => ({
          ...prev,
          totalItems: responsePagination.totalItems,
          totalPages: Math.ceil(responsePagination.totalItems / prev.limit),
        }));
      }
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setLoading(false);
    }
  }, [pagination.page, pagination.limit, searchTerm, selectedStandard]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchStudents();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [fetchStudents]);

  return {
    students,
    loading,
    pagination,
    searchTerm,
    selectedStandard,
    setSearchTerm,
    setSelectedStandard,
    fetchStudents,
    handlePageChange: useCallback((newPage) => {
      setPagination(prev => ({ ...prev, page: newPage }));
    }, []),
    handleLimitChange: useCallback((newLimit) => {
      setPagination(prev => ({ ...prev, limit: newLimit, page: 1 }));
    }, []),
  };
};

// Custom hook for form management
const useStudentForm = (standards, fetchStudents, showToast) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    dob: "",
    bloodGroup: "",
    nationality: "",
    phoneNumber: "",
    email: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    admissionNumber: "",
    admissionDate: "",
    standard: "",
    standardId: "",
    section: "",
    rollNumber: "",
    academicYear: "",
    fatherName: "",
    motherName: "",
    parentOccupation: "",
  });

  const resetFormFields = useCallback(() => {
    setFormData({
      firstName: "",
      lastName: "",
      gender: "",
      dob: "",
      bloodGroup: "",
      nationality: "",
      phoneNumber: "",
      email: "",
      address: "",
      city: "",
      state: "",
      postalCode: "",
      admissionNumber: "",
      admissionDate: "",
      standard: "",
      standardId: "",
      section: "",
      rollNumber: "",
      academicYear: "",
      fatherName: "",
      motherName: "",
      parentOccupation: "",
    });
  }, []);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleStandardChange = useCallback((e) => {
    const selectedValue = e.target.value;
    const selectedStandard = standards.find(
      std => std.id === parseInt(selectedValue)
    );

    if (selectedStandard) {
      setFormData(prev => ({
        ...prev,
        standard: selectedStandard.standard_name,
        standardId: selectedStandard.id,
      }));
    }
  }, [standards]);

  const handleAddStudentClick = useCallback(() => {
    resetFormFields();
    setCurrentStudent(null);
    setOpenDialog(true);
  }, [resetFormFields]);

  const handleEditStudent = useCallback(async (id) => {
    try {
      const response = await apiClient.get(`admin/edit_student/${id}`);
      const student = response.data.data[0];

      if (student) {
        const formatDateForInput = (dateString) => {
          if (!dateString) return "";
          const date = new Date(dateString);
          return date.toISOString().split("T")[0];
        };

        setFormData({
          firstName: student.first_name || "",
          lastName: student.last_name || "",
          gender: student.gender || "",
          dob: formatDateForInput(student.date_of_birth),
          bloodGroup: student.blood_group || "",
          nationality: student.nationality || "",
          phoneNumber: student.phone_number || "",
          email: student.email || "",
          address: student.address || "",
          city: student.city || "",
          state: student.state || "",
          postalCode: student.postal_code || "",
          admissionNumber: student.admission_number || "",
          admissionDate: formatDateForInput(student.admission_date),
          standard: student.class || "",
          section: student.section || "",
          rollNumber: student.roll_number || "",
          academicYear: student.academic_year || "",
          fatherName: student.father_name || "",
          motherName: student.mother_name || "",
          parentOccupation: student.parent_occupation || "",
          standardId: student.standard_id || "",
        });

        setCurrentStudent(student);
        setOpenDialog(true);
      }
    } catch (error) {
      console.error("Error fetching student:", error);
      showToast("Failed to fetch student details", "error");
    }
  }, [showToast]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();

    const studentData = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      gender: formData.gender,
      date_of_birth: formData.dob,
      blood_group: formData.bloodGroup,
      nationality: formData.nationality,
      phone_number: formData.phoneNumber,
      email: formData.email,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      postal_code: formData.postalCode,
      admission_number: formData.admissionNumber,
      admission_date: formData.admissionDate,
      class: formData.standard,
      section: formData.section,
      roll_number: formData.rollNumber,
      academic_year: formData.academicYear,
      father_name: formData.fatherName,
      mother_name: formData.motherName,
      parent_occupation: formData.parentOccupation,
      standard_id: formData.standardId,
    };

    try {
      if (currentStudent) {
        const response = await apiClient.put(
          `admin/edit_student/${currentStudent.student_id}`,
          studentData
        );

        if (response.data.success) {
          showToast("Student updated successfully", "success");
          setOpenDialog(false);
          fetchStudents();
        } else {
          // showToast("Error: " + response.data.message, "error");
        }
      } else {
        const response = await apiClient.post("admin/add_student", studentData);

        if (response.data.success) {
          showToast("Student added successfully", "success");
          setOpenDialog(false);
          fetchStudents();
        } else {
          showToast("Error: " + response.data.message, "error");
        }
      }
    } catch (err) {
      console.error(err);
      showToast("Error saving student", "error");
    }
  }, [formData, currentStudent, fetchStudents, showToast]);

  const handleCloseDialog = useCallback(() => {
    setOpenDialog(false);
  }, []);

  return {
    openDialog,
    formData,
    currentStudent,
    handleInputChange,
    handleStandardChange,
    handleAddStudentClick,
    handleEditStudent,
    handleSubmit,
    handleCloseDialog,
  };
};

const StudentManagement = () => {
  const { showToast } = useToast();
  const standards = useStandards();
  
  const {
    students,
    loading,
    pagination,
    searchTerm,
    selectedStandard,
    setSearchTerm,
    setSelectedStandard,
    fetchStudents,
    handlePageChange,
    handleLimitChange,
  } = useStudents();

  const {
    openDialog,
    formData,
    currentStudent,
    handleInputChange,
    handleStandardChange,
    handleAddStudentClick,
    handleEditStudent,
    handleSubmit,
    handleCloseDialog,
  } = useStudentForm(standards, fetchStudents, showToast);

  const handleExcelUpload = useCallback(async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('excelFile', file);

    try {
      const response = await apiClient.post('admin/excelluploder', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        responseType: 'blob',
      });

      const blob = new Blob([response.data], { type: 'application/pdf' });
      saveAs(blob, 'import-report.pdf');
      showToast('PDF downloaded', 'success');
    } catch (err) {
      console.error('Upload failed:', err);
      showToast('Upload failed. Please check your file or try again.', 'error');
    }
  }, [showToast]);

  const handleDelete = useCallback(async (id) => {
    try {
      const result = await apiClient.delete(`admin/delete_student/${id}`);
      if (result.status === 200) {
        showToast('Data deleted successfully', 'success');
        fetchStudents();
      }
    } catch (err) {
      console.error(err);
      showToast('Error deleting student', 'error');
    }
  }, [fetchStudents, showToast]);

  // Memoize the table to prevent unnecessary re-renders
  const memoizedStudentTable = useMemo(() => (
    <StudentTable
      data={students}
      loading={loading}
      pagination={pagination}
      handleEditStudent={handleEditStudent}
      handleDelete={handleDelete}
      handlePageChange={handlePageChange}
      handleLimitChange={handleLimitChange}
    />
  ), [students, loading, pagination, handleEditStudent, handleDelete, handlePageChange, handleLimitChange]);

  // Memoize the dialog to prevent unnecessary re-renders
  const memoizedStudentDialog = useMemo(() => (
    <StudentDialog
      openDialog={openDialog}
      handleCloseDialog={handleCloseDialog}
      currentStudent={currentStudent}
      formData={formData}
      standards={standards}
      handleInputChange={handleInputChange}
      handleStandardChange={handleStandardChange}
      handleSubmit={handleSubmit}
    />
  ), [openDialog, handleCloseDialog, currentStudent, formData, standards, handleInputChange, handleStandardChange, handleSubmit]);

  return (
    <ThemeProvider theme={studentManagementTheme}>
      <Box sx={{ p: 3, maxWidth: "1250px", margin: "0 auto" }}>
        <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 3 }}>
          <Typography variant="h6" component="h5" sx={{ mb: 3, color: "primary.main" }}>
            Student Management
          </Typography>

          <SearchAndFilter
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedStandard={selectedStandard}
            setSelectedStandard={setSelectedStandard}
            standards={standards}
            handleAddStudentClick={handleAddStudentClick}
            handleExcelUpload={handleExcelUpload}
          />

          {selectedStandard && (
            <Box sx={{
              mb: 2,
              p: 1.5,
              bgcolor: "primary.light",
              color: "white",
              borderRadius: 1,
            }}>
              <Typography variant="body2">
                Showing students from:{" "}
                <strong>
                  {standards.find((std) => std.id === selectedStandard)
                    ?.standard_name || "All Standards"}
                </strong>
              </Typography>
            </Box>
          )}
        </Paper>

        <Paper sx={{ overflow: "hidden" }}>
          {memoizedStudentTable}
        </Paper>

        {memoizedStudentDialog}
      </Box>
    </ThemeProvider>
  );
};

export default StudentManagement;