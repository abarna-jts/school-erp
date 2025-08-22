import React from "react";
import {
  Card, Table, TableBody, TableCell, TableHead,
  TableRow, TableContainer, Box, Typography
} from "@mui/material";
import { Receipt } from "@mui/icons-material";
import StatusChip from "./StatusChip";
import ActionButton from "./ActionButton";

const FeesTable = ({ fees, loadingRows, downloadLoading, handlePay, handleDownloadReceipt, theme }) => (
  <Card elevation={0} sx={{ borderRadius: 1, border: '1px solid #e0e0e0' }}>
    <Box sx={{ px: 3, py: 1.5, backgroundColor: theme.palette.primary.main, color: 'white', display: 'flex', alignItems: 'center' }}>
      <Receipt sx={{ mr: 1.5 }} />
      <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>Fee Details</Typography>
    </Box>
    
    <TableContainer>
      <Table size="small">
        <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
          <TableRow>
            {['S.No', 'Category', 'Amount', 'Status', 'Action'].map(header => (
              <TableCell 
                key={header} 
                align={
                  header === 'Amount' ? 'right' : 
                  header.includes('Status') || header.includes('Action') ? 'center' : 'left'
                } 
                sx={{ fontWeight: 600, fontSize: '0.75rem' }}
              >
                {header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {fees.map((fee, index) => (
            <TableRow key={fee.id} sx={{ '&:hover': { backgroundColor: '#f9f9f9' } }}>
              <TableCell sx={{ fontSize: '0.8rem' }}>{index + 1}</TableCell>
              <TableCell sx={{ fontSize: '0.8rem' }}>{fee.title}</TableCell>
              <TableCell align="right" sx={{ fontSize: '0.8rem', fontWeight: 500 }}>
                ₹{Number(fee.amount || 0).toLocaleString()}
              </TableCell>
              <TableCell align="center">
                {/* <StatusChip status={fee.razorpay_status} /> */}
                {fee.razorpay_status}
              </TableCell>
              <TableCell align="center">
                <ActionButton
                  fee={fee}
                  loading={loadingRows[fee.id] || downloadLoading === fee.id}
                  onPay={handlePay}
                  onDownload={handleDownloadReceipt}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  </Card>
);

export default React.memo(FeesTable);