import React from "react";
import { Chip, Tooltip } from "@mui/material";
import { CONFIG } from "./../../constants/studentFees";

const StatusChip = React.memo(({ status }) => {
  const config = CONFIG.PAYMENT_STATUS[status] || CONFIG.PAYMENT_STATUS.default;
  const IconComponent = config.icon;
  
  return (
    <Tooltip title={config.label} arrow>
      <Chip
        icon={<IconComponent fontSize="small" />}
        label={config.label}
        size="small"
        sx={{
          fontSize: '0.7rem',
          fontWeight: 500,
          backgroundColor: config.bgColor,
          color: config.color,
          height: '24px',
          maxWidth: '120px'
        }}
      />
    </Tooltip>
  );
});

export default StatusChip;