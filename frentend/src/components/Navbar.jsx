// src/components/Navbar.jsx
import React, { useState } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Avatar, 
  IconButton, 
  Badge, 
  Menu, 
  MenuItem, 
  Divider,
  Box,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { 
  Notifications, 
  Mail, 
  Settings, 
  Person, 
  Logout, 
  KeyboardArrowDown,
  Menu as MenuIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ toggleSidebar, sidebarOpen }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const [notificationCount] = useState(3);
  const [messageCount] = useState(5);
  
  // Profile menu
  const [profileAnchor, setProfileAnchor] = useState(null);
  const openProfileMenu = Boolean(profileAnchor);
  
  // Notifications menu
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const openNotificationMenu = Boolean(notificationAnchor);
  
  // Messages menu
  const [messageAnchor, setMessageAnchor] = useState(null);
  const openMessageMenu = Boolean(messageAnchor);

  const handleProfileClick = (event) => {
    setProfileAnchor(event.currentTarget);
  };

  const handleProfileClose = () => {
    setProfileAnchor(null);
  };

  const handleNotificationClick = (event) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleNotificationClose = () => {
    setNotificationAnchor(null);
  };

  const handleMessageClick = (event) => {
    setMessageAnchor(event.currentTarget);
  };

  const handleMessageClose = () => {
    setMessageAnchor(null);
  };

  const handleLogout = () => {
    handleProfileClose();
    navigate('/');
  };

  return (
    <AppBar position="sticky" elevation={1} sx={{ backgroundColor: '#0f172a', borderBottom: '1px solid #334155' }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', minHeight: {xs: '56px', sm: '64px'} }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton 
            color="inherit" 
            edge="start" 
            onClick={toggleSidebar} 
            size="small"
            sx={{ mr: 1 }}
          >
            <MenuIcon fontSize="small" />
          </IconButton>
          {/* <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '0.95rem' }}>
            School ERP
          </Typography> */}
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {/* Notifications */}
          <IconButton 
            size="small" 
            color="inherit" 
            sx={{ mr: 1 }}
            onClick={handleNotificationClick}
          >
            <Badge badgeContent={notificationCount} color="error">
              <Notifications fontSize="small" />
            </Badge>
          </IconButton>
          <Menu
            anchorEl={notificationAnchor}
            open={openNotificationMenu}
            onClose={handleNotificationClose}
            PaperProps={{
              sx: { width: 320, maxHeight: 350, mt: 1.5 }
            }}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
            <Typography sx={{ p: 2, fontWeight: 500 }}>Notifications</Typography>
            <Divider />
            <MenuItem sx={{ py: 1.5 }}>
              <ListItemText 
                primary="New student registration" 
                secondary="John Doe has registered"
                primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
                secondaryTypographyProps={{ fontSize: '0.8rem' }}
              />
            </MenuItem>
            <MenuItem sx={{ py: 1.5 }}>
              <ListItemText 
                primary="Fee payment received" 
                secondary="$500 from Maria Garcia"
                primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
                secondaryTypographyProps={{ fontSize: '0.8rem' }}
              />
            </MenuItem>
            <MenuItem sx={{ py: 1.5 }}>
              <ListItemText 
                primary="System update" 
                secondary="New features available"
                primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
                secondaryTypographyProps={{ fontSize: '0.8rem' }}
              />
            </MenuItem>
            <Divider />
            <Box sx={{ textAlign: 'center', p: 1 }}>
              <Typography variant="body2" color="primary" sx={{ cursor: 'pointer', fontSize: '0.8rem' }}>
                View all notifications
              </Typography>
            </Box>
          </Menu>

          {/* Messages */}
          <IconButton 
            size="small" 
            color="inherit" 
            sx={{ mr: 2 }}
            onClick={handleMessageClick}
          >
            <Badge badgeContent={messageCount} color="primary">
              <Mail fontSize="small" />
            </Badge>
          </IconButton>
          <Menu
            anchorEl={messageAnchor}
            open={openMessageMenu}
            onClose={handleMessageClose}
            PaperProps={{
              sx: { width: 320, maxHeight: 350, mt: 1.5 }
            }}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
            <Typography sx={{ p: 2, fontWeight: 500 }}>Messages</Typography>
            <Divider />
            <MenuItem sx={{ py: 1.5 }}>
              <Avatar sx={{ mr: 2, width: 30, height: 30 }}>S</Avatar>
              <ListItemText 
                primary="Sarah Johnson" 
                secondary="When will the next meeting be scheduled?"
                primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
                secondaryTypographyProps={{ fontSize: '0.8rem' }}
              />
            </MenuItem>
            <MenuItem sx={{ py: 1.5 }}>
              <Avatar sx={{ mr: 2, width: 30, height: 30 }}>R</Avatar>
              <ListItemText 
                primary="Robert Chen" 
                secondary="Please review the latest budget report"
                primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
                secondaryTypographyProps={{ fontSize: '0.8rem' }}
              />
            </MenuItem>
            <Divider />
            <Box sx={{ textAlign: 'center', p: 1 }}>
              <Typography variant="body2" color="primary" sx={{ cursor: 'pointer', fontSize: '0.8rem' }}>
                View all messages
              </Typography>
            </Box>
          </Menu>

          {/* Profile with Menu */}
          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              cursor: 'pointer', 
              borderRadius: 1,
              '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' },
              p: 0.5
            }}
            onClick={handleProfileClick}
          >
            <Avatar sx={{ bgcolor: '#3b82f6', width: 32, height: 32, fontSize: '0.875rem' }}>A</Avatar>
            <KeyboardArrowDown fontSize="small" sx={{ ml: 0.5, color: 'white' }} />
          </Box>
          <Menu
            anchorEl={profileAnchor}
            open={openProfileMenu}
            onClose={handleProfileClose}
            PaperProps={{
              sx: { width: 220, mt: 1.5 }
            }}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
            <MenuItem sx={{ py: 1 }}>
              <ListItemIcon>
                <Person fontSize="small" />
              </ListItemIcon>
              <ListItemText 
                primary="My Profile"
                primaryTypographyProps={{ fontSize: '0.875rem' }}
              />
            </MenuItem>
            <MenuItem sx={{ py: 1 }}>
              <ListItemIcon>
                <Settings fontSize="small" />
              </ListItemIcon>
              <ListItemText 
                primary="Settings"
                primaryTypographyProps={{ fontSize: '0.875rem' }}
              />
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout} sx={{ py: 1 }}>
              <ListItemIcon>
                <Logout fontSize="small" />
              </ListItemIcon>
              <ListItemText 
                primary="Logout"
                primaryTypographyProps={{ fontSize: '0.875rem' }}
              />
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;