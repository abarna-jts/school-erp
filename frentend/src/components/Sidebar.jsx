// src/components/Sidebar.jsx
import React from 'react';
import { Box, Divider, List, ListItemButton, ListItemIcon, ListItemText, Button, Tooltip } from '@mui/material';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Dashboard, Payments, Person, ClassOutlined, ExitToApp } from '@mui/icons-material';
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary';
import AssessmentIcon from '@mui/icons-material/Assessment';

const navItems = [
  { label: 'Dashboard', icon: <Dashboard fontSize="small" />, path: '/admin/dashboard' },
  { label: 'Fees Structure', icon: <Payments fontSize="small" />, path: '/admin/fees_structure' },
  { label: 'Cources', icon: <LocalLibraryIcon fontSize="small" />, path: '/admin/courses' },
  { label: 'Student Details', icon: <Person fontSize="small" />, path: '/admin/student-details' },
  { label: 'Standard Details', icon: <ClassOutlined fontSize="small" />, path: '/admin/standard-details' },
  { label: 'Fee Report', icon: <AssessmentIcon fontSize="small" />, path: '/admin/fee-report' },
];

const Sidebar = ({ collapsed = false }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <Box
      sx={{
        backgroundColor: '#0f172a',
        color: '#fff',
        padding: collapsed ? 1 : 1.5,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      <Box>
        {!collapsed && (
          <Divider sx={{ borderColor: '#334155', mb: 1.5 }} />
        )}
        <List sx={{ p: 0 }}>
          {navItems.map((item) => (
            <Tooltip 
              key={item.label} 
              title={collapsed ? item.label : ""}
              placement="right"
              arrow
              disableHoverListener={!collapsed}
            >
              <ListItemButton
                component={Link}
                to={item.path}
                selected={location.pathname === item.path}
                sx={{
                  mb: 0.75,
                  borderRadius: 1,
                  p: collapsed ? 1 : 0.75,
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  backgroundColor: location.pathname === item.path ? '#1d4ed8' : 'transparent',
                  '&:hover': {
                    backgroundColor: '#1e3a8a',
                  },
                  minWidth: 0,
                }}
              >
                <ListItemIcon sx={{ 
                  color: '#fff', 
                  minWidth: collapsed ? 0 : 30,
                  mr: collapsed ? 0 : 1
                }}>
                  {item.icon}
                </ListItemIcon>
                {!collapsed && (
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{ sx: { fontWeight: 500, color: '#fff', fontSize: '0.8rem' } }}
                  />
                )}
              </ListItemButton>
            </Tooltip>
          ))}
        </List>
      </Box>

      <Box>
        <Tooltip 
          title={collapsed ? "Logout" : ""}
          placement="right"
          arrow
          disableHoverListener={!collapsed}
        >
          <Button
            variant="contained"
            color="error"
            fullWidth
            startIcon={!collapsed && <ExitToApp fontSize="small" />}
            onClick={handleLogout}
            size="small"
            sx={{
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: 1,
              py: 0.75,
              px: collapsed ? 1 : 2,
              fontSize: '0.8rem',
              backgroundColor: '#dc2626',
              minWidth: 0,
              '&:hover': {
                backgroundColor: '#b91c1c',
              },
              justifyContent: collapsed ? 'center' : 'flex-start',
            }}
          >
            {collapsed ? <ExitToApp fontSize="small" /> : "Logout"}
          </Button>
        </Tooltip>
      </Box>
    </Box>
  );
};

export default Sidebar;