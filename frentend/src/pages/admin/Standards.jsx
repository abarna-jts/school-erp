import React, { useState, useEffect } from 'react';
import {
    Box, CssBaseline, Button, Paper, Table, TableBody,
    TableCell, TableContainer, TableHead, TableRow,
    Dialog, DialogTitle, DialogContent, DialogActions, TextField, IconButton
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import apiClient from '../../api/apiClient';

const Standards = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [standards, setStandards] = useState([]);
    const [selectedStandard, setSelectedStandard] = useState('');
    const [openStandardDialog, setOpenStandardDialog] = useState(false);
    const [openEditStandardDialog, setOpenEditStandardDialog] = useState(false);
    const [editStandardName, setEditStandardName] = useState('');
    const [newStandard, setNewStandard] = useState('');
    const [isEditMode, setIsEditMode] = useState(false);

    useEffect(() => {
        const fetchStandards = async () => {
            try {
                const res = await apiClient.get('/admin/standards');
                if (res.status === 200) {
                    setStandards(res.data.data);
                } else {
                    console.error('Failed to fetch standards:', res.data.message);
                }
            } catch (error) {
                console.error('Error fetching standards:', error);
            }
        };
        fetchStandards();
    }, []);

    const handleAddStandard = async () => {
        if (newStandard.trim() !== '') {
            try {
                const response = await apiClient.post('/admin/add_standard', {
                    standard_name: newStandard
                });

                const data = response.data;
                setStandards([...standards, {
                    id: data.data.id,
                    standard_name: data.data.name
                }]);
                handleDialogClose();
            } catch (error) {
                console.error('Error adding standard:', error.response?.data?.message || error.message);
            }
        }
    };

    const handleEditStandard = async () => {
        if (editStandardName.trim() !== '') {
            try {
                await apiClient.put(`/admin/edit_standards/${selectedStandard}`, {
                    standard_name: editStandardName
                });

                setStandards(standards.map((standard) =>
                    standard.id === selectedStandard
                        ? { ...standard, standard_name: editStandardName }
                        : standard
                ));
                setEditStandardName('');
                setOpenEditStandardDialog(false);
                setIsEditMode(false);
            } catch (error) {
                console.error('Error updating standard:', error.response?.data?.message || error.message);
            }
        }
    };

    const handleDeleteStandard = async (id) => {
        const confirmed = window.confirm('Are you sure you want to delete this standard?');
        if (!confirmed) return;

        try {
            const response = await apiClient.delete(`/admin/delete_standard/${id}`);
            const data = response.data;

            if (data.success) {
                alert('Standard deleted successfully');
                setStandards(standards.filter(standard => standard.id !== id));
            } else {
                alert('Failed to delete standard');
            }
        } catch (error) {
            console.error('Error deleting standard:', error.response?.data?.message || error.message);
            alert('Error deleting standard');
        }
    };

    const handleDialogClose = () => {
        setOpenStandardDialog(false);
        setNewStandard('');
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#f8fafc' }}>
            <CssBaseline />
            <Box sx={{ flexGrow: 1, p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                    <Button variant="contained" onClick={() => setOpenStandardDialog(true)}>
                        Add Standard
                    </Button>
                </Box>

                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#e2e8f0' }}>
                                <TableCell>ID</TableCell>
                                <TableCell>Standard Name</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {standards.map((standard) => (
                                <TableRow key={standard.id}>
                                    <TableCell>{standard.id}</TableCell>
                                    <TableCell>{standard.standard_name}</TableCell>
                                    <TableCell>
                                        <IconButton
                                            color="primary"
                                            onClick={() => {
                                                setSelectedStandard(standard.id);
                                                setEditStandardName(standard.standard_name);
                                                setIsEditMode(true);
                                                setOpenEditStandardDialog(true);
                                            }}
                                        >
                                            <Edit />
                                        </IconButton>
                                        <IconButton
                                            color="error"
                                            onClick={() => handleDeleteStandard(standard.id)}
                                        >
                                            <Delete />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

            <Dialog open={openStandardDialog} onClose={() => setOpenStandardDialog(false)}>
                <DialogTitle>Add New Standard</DialogTitle>
                <DialogContent>
                    <TextField
                        label="Standard Name"
                        fullWidth
                        margin="dense"
                        value={newStandard}
                        onChange={(e) => setNewStandard(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenStandardDialog(false)}>Cancel</Button>
                    <Button onClick={handleAddStandard} variant="contained">Add</Button>
                </DialogActions>
            </Dialog>

            <Dialog open={openEditStandardDialog} onClose={() => setOpenEditStandardDialog(false)}>
                <DialogTitle>Edit Standard</DialogTitle>
                <DialogContent>
                    <TextField
                        label="Standard Name"
                        fullWidth
                        margin="dense"
                        value={editStandardName}
                        onChange={(e) => setEditStandardName(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenEditStandardDialog(false)}>Cancel</Button>
                    <Button onClick={handleEditStandard} variant="contained">Save</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Standards;
