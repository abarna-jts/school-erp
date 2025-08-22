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
  Avatar,
  Box,
  Chip,
  useMediaQuery,
  useTheme
} from '@mui/material';

const LatestPayments = ({ payments }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  console.log(payments);
  
  return (
    <Paper sx={{ 
      p: isMobile ? 1 : 3, 
      borderRadius: 2, 
      boxShadow: '0 2px 10px rgba(0,0,0,0.08)', 
      height: '100%' 
    }}>
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
        Latest Payments
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <TableContainer sx={{ maxHeight: isMobile ? 250 : 350 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ pl: isMobile ? 1 : 2 }}>Student</TableCell>
              <TableCell sx={{ display: isMobile ? 'none' : 'table-cell' }}>Date</TableCell>
              <TableCell align="right" sx={{ pr: isMobile ? 1 : 2 }}>Amount</TableCell>
              <TableCell align="right" sx={{ pr: isMobile ? 1 : 2, display: isMobile ? 'none' : 'table-cell' }}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {payments.map((payment) => (
              <TableRow key={payment.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                <TableCell sx={{ pl: isMobile ? 1 : 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar sx={{ 
                      width: isMobile ? 28 : 32, 
                      height: isMobile ? 28 : 32, 
                      mr: 1, 
                      fontSize: '0.8rem', 
                      bgcolor: payment.status === 'success' ? '#1976D2' : '#FB8C00' 
                    }}>
                      {payment.avatar}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" fontWeight="medium" noWrap sx={{ maxWidth: isMobile ? 100 : 120 }}>
                        {payment.student}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" noWrap sx={{ display: isMobile ? 'none' : 'block' }}>
                        {payment.course}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell sx={{ display: isMobile ? 'none' : 'table-cell' }}>
                  <Typography variant="body2">{payment.date}</Typography>
                </TableCell>
                <TableCell align="right" sx={{ pr: isMobile ? 1 : 2 }}>
                  <Typography variant="body2" fontWeight="medium">{payment.amount}</Typography>
                </TableCell>
                <TableCell align="right" sx={{ pr: isMobile ? 1 : 2, display: isMobile ? 'none' : 'table-cell' }}>
                  <Chip
                    label={payment.status === 'success' ? 'Paid' : 'Pending'}
                    size="small"
                    sx={{
                      bgcolor: payment.status === 'success' ? '#E8F5E9' : '#FFF3E0',
                      color: payment.status === 'success' ? '#2E7D32' : '#E65100',
                      fontWeight: 500,
                      fontSize: '0.7rem'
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

export default LatestPayments; 