import React from 'react';
import {
  Paper,
  Box,
  Typography,
  Chip,
  Divider,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { SchoolRounded } from '@mui/icons-material';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <Box sx={{ 
        bgcolor: '#fff', 
        p: 2, 
        border: '1px solid #f0f0f0', 
        borderRadius: 1, 
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)' 
      }}> 
        <Typography variant="subtitle2" fontWeight="bold">{`${label} 2025`}</Typography>
        <Typography variant="body2" sx={{ color: '#1976D2' }}>{`Revenue: ₹${payload[0].value.toLocaleString('en-IN')}`}</Typography> 
      </Box>
    );
  }
  return null;
};

const RevenueChart = ({ data }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Paper sx={{ 
      p: isMobile ? 1 : 3, 
      borderRadius: 2, 
      boxShadow: '0 2px 10px rgba(0,0,0,0.08)', 
      height: '100%' 
    }}>
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        mb: 3,
        flexDirection: isMobile ? 'column' : 'row',
        alignItems: isMobile ? 'flex-start' : 'center',
        gap: isMobile ? 1 : 0
      }}>
        <Typography variant="h6" fontWeight="bold">
          Revenue Trends
        </Typography>
        <Chip 
          icon={<SchoolRounded fontSize="small" />} 
          label="Academic Year 2025" 
          size="small" 
          sx={{ 
            fontWeight: 'medium', 
            bgcolor: '#E3F2FD', 
            color: '#1565C0',
            mt: isMobile ? 1 : 0
          }} 
        />
      </Box>
      <Divider sx={{ mb: 3 }} />
      <ResponsiveContainer width="100%" height={isMobile ? 250 : 350}>
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 10 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1976D2" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#1976D2" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" stroke="#9e9e9e" />
          <YAxis 
            stroke="#9e9e9e" 
            tickFormatter={(value) => `₹${(value/1000)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="amount" 
            name="Monthly Revenue" 
            stroke="#1976D2" 
            fillOpacity={1} 
            fill="url(#colorRevenue)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </Paper>
  );
};

export default RevenueChart; 