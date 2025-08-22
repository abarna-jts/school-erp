// TermsAndConditions.jsx
import React from 'react';
import { Box, Typography } from '@mui/material';

const TermsAndConditions = () => {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>Terms & Conditions</Typography>
      <iframe
        src="/pdfs/terms-and-conditions.pdf"
        width="100%"
        height="800px"
        style={{ border: "1px solid #ccc" }}
        title="Terms and Conditions"
      />
    </Box>
  );
};

export default TermsAndConditions;
