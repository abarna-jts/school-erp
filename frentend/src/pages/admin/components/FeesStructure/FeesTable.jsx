import React from 'react';
import {
    Paper, Table, TableBody, TableCell, TableContainer, TableHead, 
    TableRow, Typography, Box, IconButton, Tooltip
} from '@mui/material';
import { Edit, DeleteOutline, CurrencyRupee } from '@mui/icons-material';

const FeesTable = ({ fees, standards, loading, onEdit, onDelete }) => {
    return (
        <Paper sx={{ overflow: 'hidden' }}>
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Fee Type</TableCell>
                            <TableCell>Amount (₹)</TableCell>
                            <TableCell>Standard</TableCell>
                            <TableCell align="center">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                                    <Typography variant="body1" sx={{ fontWeight: 500, color: 'text.secondary' }}>
                                        Loading fees...
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : fees.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                                    <Typography variant="body1" sx={{ fontWeight: 500, color: 'text.secondary' }}>
                                        No fees found
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
                                        Add fees by clicking the "Add Fee Type" button
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            fees.map((fee, index) => {
                                const standard = standards.find(std => std.id === fee.standard_id);
                                return (
                                    <TableRow key={index}>
                                        <TableCell>{fee.id}</TableCell>
                                        <TableCell sx={{ fontWeight: 500 }}>{fee.title}</TableCell>
                                        <TableCell>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                <CurrencyRupee fontSize="small" color="primary" />
                                                {fee.amount}
                                            </Box>
                                        </TableCell>
                                        <TableCell>{standard ? standard.standard_name : 'N/A'}</TableCell>
                                        <TableCell align="center">
                                            <Tooltip title="Edit Fee">
                                                <IconButton
                                                    color="primary"
                                                    size="small"
                                                    onClick={() => onEdit(fee)}
                                                    sx={{ mr: 1 }}
                                                >
                                                    <Edit fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Delete Fee">
                                                <IconButton
                                                    color="error"
                                                    size="small"
                                                    onClick={() => onDelete(fee.id)}
                                                >
                                                    <DeleteOutline fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                        </TableCell>
                                    </TableRow>
                                );
                            })
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export default FeesTable;