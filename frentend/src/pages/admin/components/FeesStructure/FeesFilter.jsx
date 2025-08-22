import React from 'react';
import {
    Box, TextField, Button, MenuItem, Typography
} from '@mui/material';
import { School, Add } from '@mui/icons-material';

const FeesFilter = ({ 
    selectedStandard, 
    setSelectedStandard, 
    standards, 
    setOpenStandardDialog,
    setOpenFeeDialog
}) => {
    return (
        <>
            {/* Top Actions */}
            <Box sx={{ 
                display: 'flex', 
                flexDirection: { xs: 'column', sm: 'row' }, 
                alignItems: { xs: 'stretch', sm: 'center' },
                gap: 2, 
                mb: 3 
            }}>
                <TextField
                    select
                    label="Select Standard"
                    value={selectedStandard || ''}
                    onChange={(e) => setSelectedStandard(e.target.value)}
                    sx={{ width: { xs: '100%', sm: 250 } }}
                    InputProps={{
                        startAdornment: <School fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                    }}
                >
                    <MenuItem value="">All Standards</MenuItem>
                    {standards.map((std, i) => (
                        <MenuItem key={i} value={std.id}>{std.standard_name}</MenuItem>
                    ))}
                </TextField>

                <Box sx={{ 
                    display: 'flex', 
                    gap: 2,
                    flexDirection: { xs: 'column', sm: 'row' },
                    width: { xs: '100%', sm: 'auto' }
                }}>
                    <Button 
                        variant="contained" 
                        startIcon={<School />}
                        onClick={() => setOpenStandardDialog(true)}
                        sx={{ py: 1 }}
                    >
                        Add Standard
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Add />}
                        onClick={() => setOpenFeeDialog(true)}
                        sx={{ py: 1 }}
                    >
                        Add Fee Type
                    </Button>
                </Box>
            </Box>

            {/* Standard Info */}
            {/* {selectedStandard && (
                <Box sx={{ mb: 3, p: 1.5, bgcolor: 'primary.light', color: 'white', borderRadius: 1 }}>
                    <Typography variant="body2">
                        Selected Standard: <strong>{standards.find(std => std.id === selectedStandard)?.standard_name || 'None'}</strong>
                    </Typography>
                </Box>
            )} */}
        </>
    );
};

export default FeesFilter;