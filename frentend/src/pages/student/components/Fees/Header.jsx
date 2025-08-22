import React from "react";
import {
  Box, Typography, Button, Avatar, Menu, MenuItem,
  ListItemIcon, ListItemText
} from "@mui/material";
import { School, ExpandMore, Logout, Person } from "@mui/icons-material";

const Header = ({ student, theme, onLogout, onProfileOpen, anchorEl, setAnchorEl }) => (
  <Box sx={{ backgroundColor: theme.palette.primary.main, py: 1.5, px: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      <School sx={{ color: 'white', mr: 1.5 }} />
      <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 500 }}>
        Student Portal
      </Typography>
    </Box>
    
    <Button
      sx={{ color: 'white', textTransform: 'none' }}
      endIcon={<ExpandMore />}
      onClick={(e) => setAnchorEl(e.currentTarget)}
    >
      <Avatar sx={{ width: 26, height: 26, bgcolor: 'rgba(255,255,255,0.2)', mr: 1 }}>
        {student?.first_name?.charAt(0)}
      </Avatar>
      {student?.first_name}
    </Button>
    
    <Menu
      anchorEl={anchorEl}
      open={Boolean(anchorEl)}
      onClose={() => setAnchorEl(null)}
    >
      <MenuItem onClick={() => { onProfileOpen(); setAnchorEl(null); }}>
        <ListItemIcon><Person fontSize="small" /></ListItemIcon>
        <ListItemText primary="My Profile" />
      </MenuItem>
      <MenuItem onClick={onLogout}>
        <ListItemIcon><Logout fontSize="small" /></ListItemIcon>
        <ListItemText primary="Logout" />
      </MenuItem>
    </Menu>
  </Box>
);

export default React.memo(Header);