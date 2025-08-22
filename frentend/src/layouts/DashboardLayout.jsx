// src/layouts/DashboardLayout.jsx
import React, { useEffect, useState } from "react";
import { Box, CssBaseline, IconButton, Typography, Drawer } from "@mui/material";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Menu as MenuIcon, ChevronLeft } from "@mui/icons-material";
import apiClient from "../api/apiClient";
import { useToast } from "../context/ToastContext";

const drawerWidth = 220; // Match the width from Sidebar component

const DashboardLayout = ({children}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isAuth, setIsAuth] = useState(null);
    const { showToast } = useToast();
    const navigate = useNavigate();
  

  const handleToggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };
  useEffect(()=>{
   const auth = apiClient.get('auth/check-token')
   .then(()=> setIsAuth(true))
   .catch(()=> {
    showToast('Please Login First', 'info')
    navigate('/admin-login')
   })
  })

  return (
    <Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <CssBaseline />
      
      {/* Mobile drawer for smaller screens */}
      <Drawer
        variant="temporary"
        open={sidebarOpen}
        onClose={handleToggleSidebar}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { 
            width: drawerWidth, 
            boxSizing: 'border-box',
            height: '100vh',
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', p: 1 }}>
          <IconButton onClick={handleToggleSidebar} size="small">
            <ChevronLeft fontSize="small" />
          </IconButton>
        </Box>
        <SchoolLogo />
        <Sidebar />
      </Drawer>
      
      {/* Permanent drawer for larger screens */}
      <Drawer
        variant="permanent"
        open={sidebarOpen}
        sx={{
          display: { xs: 'none', sm: 'block' },
          width: sidebarOpen ? drawerWidth : 64,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: sidebarOpen ? drawerWidth : 64,
            boxSizing: 'border-box',
            overflowX: 'hidden',
            transition: 'width 225ms cubic-bezier(0.4, 0, 0.6, 1) 0ms',
            backgroundColor: '#0f172a',
            height: '100vh',
            position: 'relative',
          },
        }}
      >
        <SchoolLogo collapsed={!sidebarOpen} />
        <Sidebar collapsed={!sidebarOpen} />
      </Drawer>
      
      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          bgcolor: "#f8fafc", 
          height: '100vh',
          width: { xs: '100%', sm: `calc(100% - ${sidebarOpen ? drawerWidth : 64}px)` },
          transition: 'width 225ms cubic-bezier(0.4, 0, 0.6, 1) 0ms',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <Navbar toggleSidebar={handleToggleSidebar} sidebarOpen={sidebarOpen} />
        <Box 
          sx={{ 
            // p: { xs: 2, md: 3 },
            flex: 1,
            overflowY: 'auto',
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

// School Logo Component remains the same...

// School Logo Component
const SchoolLogo = ({ collapsed = false }) => {
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: collapsed ? 'center' : 'flex-start',
        padding: collapsed ? '12px 0' : '12px 16px',
        // borderBottom: '1px solid #334155',
      }}
    >
      <Box 
        component="img"
        src="https://jorim.net/testdomain/st_claret/img/logo.png" // Replace with your logo path
        alt="School Logo"
        sx={{ 
          height: 50,
          width: 'auto',
          maxWidth: collapsed ? 40 : 140,
          
        }}
        onError={(e) => {
          // Fallback if image doesn't load
          e.target.style.display = 'none';
          e.target.nextSibling.style.display = 'block';
        }}
      />
      {!collapsed && (
        <Typography 
          sx={{ 
            ml: 1.5, 
            fontWeight: 600, 
            fontSize: '0.9rem',
            display: 'none', // This will show if the image fails to load
          }}
        >
          Claret
        </Typography>
      )}
    </Box>
  );
};

export default DashboardLayout;