// src/components/Register.js
import React, { useState, useEffect } from "react";
import apiClient from "../../api/apiClient";
import {
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  CircularProgress,
  FormControlLabel,
  Checkbox,
  InputAdornment,
  IconButton,
  Divider,
  Container,
  Slide,
  Alert,
  Stack,
  useMediaQuery,
  useTheme
} from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import { useNavigate } from "react-router-dom";
import { alpha } from "@mui/material/styles";

const AdminRegister = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  // Use MUI's hook for responsive design
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  
  // Add meta viewport tag for proper mobile rendering
  useEffect(() => {
    let metaViewport = document.querySelector('meta[name="viewport"]');
    
    if (!metaViewport) {
      metaViewport = document.createElement('meta');
      metaViewport.name = "viewport";
      metaViewport.content = "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no";
      document.head.appendChild(metaViewport);
    } else {
      metaViewport.content = "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no";
    }
    
    return () => {
      // No need to remove the meta tag on unmount
    };
  }, []);

  const validateForm = () => {
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return false;
    }
    
    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return false;
    }
    
    if (!agreeToTerms) {
      setError("Please agree to the terms and conditions");
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);

    try {
      const response = await apiClient.post("/admin/adminRegister", {
        name: name,
        email: email,
        password: password
      });

      if (response.status === 201) {
        alert('Registration successful! Please log in.');
        navigate("/login");
      } else {
        throw new Error(response.data?.message || "Registration failed");
      }
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };
  
  const handleClickShowConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  return (
    <Container 
      maxWidth="lg"
      sx={{ 
        p: { xs: 1, sm: 2, md: 3 },
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Box
        sx={{
          width: '100%',
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: (theme) => `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)}, ${alpha(theme.palette.primary.dark, 0.2)})`,
          borderRadius: { xs: 0, sm: 2 },
          p: { xs: 0, sm: 2 }
        }}
      >
        <Paper 
          elevation={isMobile ? 2 : 6} 
          sx={{ 
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            width: "100%",
            maxWidth: 900,
            overflow: "hidden",
            borderRadius: { xs: isMobile ? 0 : 1, sm: 2 }
          }}
        >
          {/* Left Side - Brand Section */}
          <Box
            sx={{
              bgcolor: "primary.main",
              color: "white",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              p: { xs: 2.5, sm: 4, md: 5 },
              minWidth: { xs: "100%", md: "40%" },
              position: "relative",
              overflow: "hidden",
              minHeight: { xs: '180px', sm: '220px', md: 'auto' }
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                opacity: 0.1,
                background: "url('https://yourdomain.com/pattern.png')",
                backgroundSize: "cover",
                zIndex: 0
              }}
            />
            
            <Box 
              sx={{ 
                position: "relative", 
                zIndex: 1, 
                textAlign: "center",
                width: '100%'
              }}
            >
              <SchoolIcon sx={{ fontSize: { xs: 36, sm: 48, md: 60 }, mb: { xs: 1.5, sm: 2, md: 3 } }} />
              <Typography 
                variant={isMobile ? "h5" : "h4"} 
                component="h1" 
                fontWeight="bold" 
                gutterBottom
              >
                Create Account
              </Typography>
              <Divider sx={{ 
                my: { xs: 1, sm: 1.5, md: 2 }, 
                bgcolor: "rgba(255,255,255,0.3)", 
                width: "80%",
                mx: 'auto' 
              }} />
              <Typography 
                variant={isMobile ? "body2" : "body1"} 
                sx={{ mt: { xs: 1, sm: 1.5, md: 2 }, px: { xs: 1, sm: 2 } }}
              >
                Join our platform to access exclusive features and personalized content.
              </Typography>
            </Box>
          </Box>
          
          {/* Right Side - Registration Form */}
          <Box
            sx={{
              p: { xs: 2.5, sm: 3, md: 5 },
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              width: { xs: "100%", md: "60%" }
            }}
          >
            <Typography 
              variant={isMobile ? "h6" : "h5"} 
              fontWeight="medium" 
              mb={isMobile ? 0.5 : 1}
            >
              Sign Up
            </Typography>
            <Typography 
              variant={isMobile ? "caption" : "body2"} 
              color="text.secondary" 
              mb={isMobile ? 2 : 3}
            >
              Please fill in your information to create an account
            </Typography>

            {error && (
              <Slide direction="down" in={!!error}>
                <Alert 
                  severity="error" 
                  sx={{ mb: isMobile ? 2 : 3 }}
                  onClose={() => setError("")}
                >
                  {error}
                </Alert>
              </Slide>
            )}

            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <Stack spacing={isMobile ? 1.5 : 2}>
                <TextField
                  label="Full Name"
                  fullWidth
                  variant="outlined"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={loading}
                  size={isMobile ? "small" : "medium"}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonOutlineIcon color="action" fontSize={isMobile ? "small" : "medium"} />
                      </InputAdornment>
                    ),
                  }}
                />
                
                <TextField
                  label="Email Address"
                  fullWidth
                  variant="outlined"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                  size={isMobile ? "small" : "medium"}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <MailOutlineIcon color="action" fontSize={isMobile ? "small" : "medium"} />
                      </InputAdornment>
                    ),
                  }}
                />
                
                <TextField
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  fullWidth
                  variant="outlined"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                  size={isMobile ? "small" : "medium"}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlinedIcon color="action" fontSize={isMobile ? "small" : "medium"} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          edge="end"
                          size={isMobile ? "small" : "medium"}
                        >
                          {showPassword ? <VisibilityOff fontSize={isMobile ? "small" : "medium"} /> : 
                          <Visibility fontSize={isMobile ? "small" : "medium"} />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                
                <TextField
                  label="Confirm Password"
                  type={showConfirmPassword ? "text" : "password"}
                  fullWidth
                  variant="outlined"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  disabled={loading}
                  size={isMobile ? "small" : "medium"}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlinedIcon color="action" fontSize={isMobile ? "small" : "medium"} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle confirm password visibility"
                          onClick={handleClickShowConfirmPassword}
                          edge="end"
                          size={isMobile ? "small" : "medium"}
                        >
                          {showConfirmPassword ? <VisibilityOff fontSize={isMobile ? "small" : "medium"} /> : 
                          <Visibility fontSize={isMobile ? "small" : "medium"} />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={agreeToTerms}
                      onChange={(e) => setAgreeToTerms(e.target.checked)}
                      color="primary"
                      size={isMobile ? "small" : "medium"}
                    />
                  }
                  label={
                    <Typography variant={isMobile ? "body2" : "body1"}>
                      I agree to the{" "}
                      <Typography
                        component="span"
                        variant={isMobile ? "body2" : "body1"}
                        color="primary"
                        sx={{ 
                          cursor: "pointer",
                          textDecoration: "none",
                          fontWeight: "medium",
                          "&:hover": { textDecoration: "underline" }
                        }}
                      >
                        Terms & Conditions
                      </Typography>
                    </Typography>
                  }
                  sx={{ mt: 0.5 }}
                />
                
                <Button 
                  type="submit" 
                  variant="contained" 
                  fullWidth 
                  size={isMobile ? "medium" : "large"}
                  disabled={loading}
                  sx={{ 
                    py: { xs: 1, sm: 1.5 }, 
                    mt: { xs: 1, sm: 1.5 },
                    borderRadius: 1.5,
                    textTransform: "none",
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                    fontWeight: "medium",
                    boxShadow: (theme) => `0 4px 14px 0 ${alpha(theme.palette.primary.main, 0.4)}`
                  }}
                >
                  {loading ? (
                    <CircularProgress size={isMobile ? 20 : 24} color="inherit" />
                  ) : (
                    "Register"
                  )}
                </Button>
              </Stack>
            </form>
            
            <Box sx={{ mt: { xs: 2, sm: 3 }, textAlign: "center" }}>
              <Typography 
                variant={isMobile ? "caption" : "body2"} 
                color="text.secondary"
              >
                Already have an account?{" "}
                <Typography
                  component="span"
                  variant={isMobile ? "caption" : "body2"}
                  color="primary"
                  sx={{ 
                    cursor: "pointer",
                    textDecoration: "none",
                    fontWeight: "medium",
                    "&:hover": { textDecoration: "underline" }
                  }}
                  onClick={() => navigate("/login")}
                >
                  Sign In
                </Typography>
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default AdminRegister;