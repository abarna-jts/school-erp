import React from 'react';
import {
  Paper,
  Typography,
  Divider,
  TableContainer,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Box,
  Chip,
  useMediaQuery,
  useTheme
} from '@mui/material';

const PendingPayments = ({ payments }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Paper sx={{ 
      p: isMobile ? 1 : 3, 
      borderRadius: 2, 
      boxShadow: '0 2px 10px rgba(0,0,0,0.08)' 
    }}>
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
        Pending Payments
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <TableContainer sx={{ maxHeight: isMobile ? 250 : 300 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ pl: isMobile ? 1 : 2 }}>Student</TableCell>
              <TableCell sx={{ display: isMobile ? 'none' : 'table-cell' }}>Due Date</TableCell>
              <TableCell align="right" sx={{ pr: isMobile ? 1 : 2 }}>Amount</TableCell>
              <TableCell align="right" sx={{ pr: isMobile ? 1 : 2 }}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {payments.map((payment) => (
              <TableRow key={payment.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                <TableCell sx={{ pl: isMobile ? 1 : 2 }}>
                  <Typography variant="body2" fontWeight="medium">{payment.student}</Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: isMobile ? 'none' : 'block' }}>
                    {payment.course}
                  </Typography>
                </TableCell>
                <TableCell sx={{ display: isMobile ? 'none' : 'table-cell' }}>{payment.dueDate}</TableCell>
                <TableCell align="right" sx={{ pr: isMobile ? 1 : 2 }}>{payment.amount}</TableCell>
                <TableCell align="right" sx={{ pr: isMobile ? 1 : 2 }}>
                  <Chip
                    label={
                      isMobile ? 
                        (payment.daysOverdue > 0 ? `${payment.daysOverdue}d` : 'Up') 
                        : 
                        (payment.daysOverdue > 0 ? `${payment.daysOverdue} days overdue` : 'Upcoming')
                    }
                    size="small"
                    sx={{
                      bgcolor: payment.daysOverdue > 0 ? '#FFEBEE' : '#E8F5E9',
                      color: payment.daysOverdue > 0 ? '#C62828' : '#2E7D32',
                      fontWeight: 500,
                      fontSize: isMobile ? '0.6rem' : '0.7rem'
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default PendingPayments; 