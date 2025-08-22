import React from "react";
import {
  Typography,
  Card,
  CardContent,
  Box,
  Skeleton,
} from "@mui/material";
import {
  ArrowUpwardRounded,
  ArrowDownwardRounded,
} from "@mui/icons-material";

const StatCard = ({ icon, title, value, subtitle, trend, color, loading }) => {
  if (loading) {
    return (
      <Card
        sx={{
          height: "100%",
          borderRadius: 2,
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        }}
      >
        <CardContent>
          <Skeleton variant="rectangular" width="100%" height={118} />
        </CardContent>
      </Card>
    );
  }

  const trendIcon =
    trend > 0 ? (
      <ArrowUpwardRounded fontSize="small" sx={{ color: "#4CAF50" }} />
    ) : (
      <ArrowDownwardRounded fontSize="small" sx={{ color: "#F44336" }} />
    );
  const trendText = trend > 0 ? `+${trend}%` : `${trend}%`;
  const trendColor = trend > 0 ? "#4CAF50" : "#F44336";

  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 2,
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
      }}
    >
      <CardContent>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 2,
              width: 48,
              height: 48,
              backgroundColor: `${color}15`,
              color: color,
            }}
          >
            {icon}
          </Box>
          {trend !== undefined && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                bgcolor: `${trendColor}10`,
                px: 1,
                py: 0.5,
                borderRadius: 1,
              }}
            >
              {trendIcon}
              <Typography
                variant="caption"
                fontWeight="medium"
                sx={{ color: trendColor, ml: 0.5 }}
              >
                {trendText}
              </Typography>
            </Box>
          )}
        </Box>
        <Typography variant="h5" fontWeight="bold" sx={{ mb: 0.5 }}>
          {value}
        </Typography>
        <Typography variant="body2" color="text.secondary" fontWeight="medium">
          {title}
        </Typography>
        {subtitle && (
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mt: 1 }}
          >
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;