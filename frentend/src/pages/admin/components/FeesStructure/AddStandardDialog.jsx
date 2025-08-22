import React from 'react';
import {
    Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField
} from '@mui/material';
import { School, Add } from '@mui/icons-material';

const AddStandardDialog = ({ open, onClose, newStandard, setNewStandard, onAdd }) => {
    return (
        <Dialog 
            open={open} 
            onClose={onClose}
            PaperProps={{
                sx: { width: { xs: '90%', sm: 400 } }
            }}
        >
            <DialogTitle sx={{ 
                pb: 1,
                borderBottom: '1px solid',
                borderColor: 'divider',
                bgcolor: 'primary.light',
                color: 'white'
            }}>
                Add New Standard
            </DialogTitle>
            <DialogContent sx={{ pt: 3 }}>
                <TextField
                    label="Standard Name"
                    fullWidth
                    value={newStandard}
                    onChange={(e) => setNewStandard(e.target.value)}
                    InputProps={{
                        startAdornment: <School fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                    }}
                />
            </DialogContent>
            <DialogActions sx={{ p: 2, pt: 1 }}>
                <Button 
                    onClick={onClose}
                    sx={{ color: 'text.secondary' }}
                >
                    Cancel
                </Button>
                <Button 
                    onClick={onAdd} 
                    variant="contained"
                    startIcon={<Add />}
                >
                    Add
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default AddStandardDialog;