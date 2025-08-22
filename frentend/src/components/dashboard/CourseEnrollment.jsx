import React from 'react';
import {
  Paper,
  Typography,
  Divider,
  Grid,
  Box,
  LinearProgress,
  useMediaQuery,
  useTheme
} from '@mui/material';

const CourseEnrollment = ({ data }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Paper sx={{ 
      p: isMobile ? 1 : 3, 
      borderRadius: 2, 
      boxShadow: '0 2px 10px rgba(0,0,0,0.08)' 
    }}>
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
        Course Enrollment Summary
      </Typography>
      <Divider sx={{ mb: 3 }} />
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          {data.slice(0, Math.ceil(data.length / 2)).map((course) => (
            <Box key={course.id} sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" fontWeight="medium">{course.name}</Typography>
                <Typography variant="body2" fontWeight="medium">{course.students} Students</Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={(course.students / course.capacity) * 100} 
                sx={{ height: 8, borderRadius: 4, bgcolor: '#E3F2FD' }} 
              />
            </Box>
          ))}
        </Grid>
        <Grid item xs={12} sm={6}>
          {data.slice(Math.ceil(data.length / 2)).map((course) => (
            <Box key={course.id} sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" fontWeight="medium">{course.name}</Typography>
                <Typography variant="body2" fontWeight="medium">{course.students} Students</Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={(course.students / course.capacity) * 100} 
                sx={{ height: 8, borderRadius: 4, bgcolor: '#E3F2FD' }} 
              />
            </Box>
          ))}
        </Grid>
      </Grid>
    </Paper>
  );
};

export default CourseEnrollment; 