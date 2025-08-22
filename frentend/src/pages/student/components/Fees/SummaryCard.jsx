import React from "react";
import { Card, CardContent, Box, Typography } from "@mui/material";

const SummaryCard = React.memo(({ title, amount, color, icon: IconComponent }) => (
  <Card elevation={0} sx={{ borderRadius: 1, border: '1px solid #e0e0e0' }}>
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      <Box sx={{ backgroundColor: color, p: 2, display: 'flex', alignItems: 'center' }}>
        <IconComponent sx={{ color: 'white', fontSize: '1.8rem' }} />
      </Box>
      <CardContent sx={{ p: 2, flexGrow: 1 }}>
        <Typography variant="caption" color="textSecondary" sx={{ fontSize: '0.7rem', fontWeight: 500 }}>
          {title}
        </Typography>
        <Typography variant="h6" sx={{ color, fontSize: '1.2rem', fontWeight: 600 }}>
          ₹{amount.toLocaleString()}
        </Typography>
      </CardContent>
    </Box>
  </Card>
));

export default SummaryCard;