import React from 'react';
import {
    Dialog, DialogTitle, DialogContent, DialogActions, Button, 
    TextField, Box, MenuItem
} from '@mui/material';
import { School, CurrencyRupee, Add, Edit } from '@mui/icons-material';

const AddFeeDialog = ({ 
    open, onClose, feeType, setFeeType, feeAmount, setFeeAmount, 
    extraFees, setExtraFees, selectedStandard, setSelectedStandard, 
    standards, isEditMode, onSave 
}) => {
    return (
        <Dialog 
            open={open} 
            onClose={onClose}
            PaperProps={{
                sx: { width: { xs: '90%', sm: 500 } }
            }}
        >
            <DialogTitle sx={{ 
                pb: 1,
                borderBottom: '1px solid',
                borderColor: 'divider',
                bgcolor: 'primary.light',
                color: 'white'
            }}>
                {isEditMode ? 'Update Fee Type' : 'Add Fee Type'}
            </DialogTitle>
            <DialogContent sx={{ pt: 3 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <TextField
                        label="Fee Type"
                        fullWidth
                        value={feeType}
                        onChange={(e) => setFeeType(e.target.value)}
                        InputProps={{
                            startAdornment: <School fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                        }}
                    />
                    <TextField
                        label="Amount"
                        type="number"
                        fullWidth
                        value={feeAmount}
                        onChange={(e) => setFeeAmount(e.target.value)}
                        InputProps={{
                            startAdornment: <CurrencyRupee fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                        }}
                    />
                    <TextField
                        label="Extra Fees (Optional)"
                        type="number"
                        fullWidth
                        value={extraFees || ''}
                        onChange={(e) => setExtraFees(e.target.value)}
                        InputProps={{
                            startAdornment: <CurrencyRupee fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                        }}
                    />
                    <TextField
                        select
                        label="Select Standard"
                        fullWidth
                        value={selectedStandard || ''}
                        onChange={(e) => setSelectedStandard(e.target.value)}
                        InputProps={{
                            startAdornment: <School fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                        }}
                    >
                        {standards.map((std, i) => (
                            <MenuItem key={i} value={std.id}>
                                {std.standard_name}
                            </MenuItem>
                        ))}
                    </TextField>
                </Box>
            </DialogContent>
            <DialogActions sx={{ p: 2, pt: 1 }}>
                <Button 
                    onClick={onClose}
                    sx={{ color: 'text.secondary' }}
                >
                    Cancel
                </Button>
                <Button 
                    onClick={onSave} 
                    variant="contained"
                    startIcon={isEditMode ? <Edit /> : <Add />}
                >
                    {isEditMode ? 'Update' : 'Add'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default AddFeeDialog;