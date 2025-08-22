import React from 'react';
import { CircularProgress, Box } from '@mui/material';

const Preloader = () => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
    }}
  >
    <CircularProgress size={60} thickness={4} />
  </Box>
);

export default Preloader;
