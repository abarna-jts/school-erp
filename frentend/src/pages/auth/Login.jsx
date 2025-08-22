import React, { useState } from "react";
import apiClient from "../../api/apiClient";
import { setAuthCookies } from "../../utils/checkAuth";
import { useSnackbar } from '../../context/SnackbarContext';
import {
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  Avatar,
  CircularProgress,
  FormControlLabel,
  Checkbox,
  Link,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Grid,
  Container
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";
import * as mammoth from 'mammoth';

// Import the background image and logo
import logo from "../../assets/images/claret_school_log.png"; // Replace with your logo image path

const Login = () => {
  const [admission, setAdmission] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const [termsContent, setTermsContent] = useState("");
  const [termsLoading, setTermsLoading] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [privacyContent, setPrivacyContent] = useState("");
  const [privacyLoading, setPrivacyLoading] = useState(false);
  const navigate = useNavigate();
  const { showMessage } = useSnackbar();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await apiClient.post("/student/login", {
        admission_number: admission,
        date_of_birth: password
      });

      if (response.status === 200) {
        setAuthCookies(
          response.data.token,
          response.data.admission_number, 
          rememberMe
        );
        showMessage('Login successful!', 'success');
        navigate("/student_fees_details");
      } else {
        throw new Error(response.data?.message || "Invalid credentials");
      }
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleTermsClick = async () => {
    setTermsOpen(true);
    setTermsLoading(true);
    
    try {
      const response = await fetch('/assets/documents/terms-and-conditions.docx');
      const arrayBuffer = await response.arrayBuffer();
      
      const result = await mammoth.convertToHtml({ arrayBuffer });
      setTermsContent(result.value);
    } catch (error) {
      console.error('Error loading terms and conditions:', error);
      setTermsContent('<p>Error loading terms and conditions. Please contact support.</p>');
    } finally {
      setTermsLoading(false);
    }
  };

  const handleTermsClose = () => {
    setTermsOpen(false);
    setTermsContent("");
  };

  const handlePrivacyClick = async () => {
    setPrivacyOpen(true);
    setPrivacyLoading(true);
    
    try {
      const response = await fetch('/assets/documents/Privacy-Policy-Jorim.docx');
      const arrayBuffer = await response.arrayBuffer();
      
      const result = await mammoth.convertToHtml({ arrayBuffer });
      setPrivacyContent(result.value);
    } catch (error) {
      console.error('Error loading privacy policy:', error);
      setPrivacyContent('<p>Error loading privacy policy. Please contact support.</p>');
    } finally {
      setPrivacyLoading(false);
    }
  };

  const handlePrivacyClose = () => {
    setPrivacyOpen(false);
    setPrivacyContent("");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        fontFamily: 'Poppins',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4
      }}
    >
      <Container maxWidth="lg">
        <Paper 
          elevation={24} 
          sx={{ 
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            overflow: 'hidden',
            borderRadius: '20px',
            width: '100%',
            maxWidth: '1200px',
            minHeight: '600px',
            boxShadow: '0 25px 50px rgba(30, 62, 98, 0.3)',
          }}
        >
          {/* Left Side - School Info */}
          <Box
            sx={{
              flex: 1,
              background: 'linear-gradient(135deg, #1E3E62 0%, #0D47A1 100%)',
              color: 'white',
              p: 4,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* School Logo */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                mb: 4,
                animation: 'logoFloat 3s ease-in-out infinite',
                '@keyframes logoFloat': {
                  '0%, 100%': { transform: 'translateY(0px)' },
                  '50%': { transform: 'translateY(-10px)' },
                },
              }}
            >
              <Avatar 
                sx={{ 
                  bgcolor: "white", 
                  height: "180px",
                  width: '180px',
                  boxShadow: '0 20px 60px rgba(255, 255, 255, 0.3)',
                  border: '4px solid white',
                }}
              >
                <img src={logo} alt="School Logo" style={{ width: "160px", height: "160px" }} />
              </Avatar>
            </Box>

            {/* School Info */}
            <Box sx={{ textAlign: 'center', zIndex: 1 }}>
              <Typography 
                variant="h6" 
                sx={{
                  fontWeight: '600', 
                  fontFamily: 'Poppins',
                  color: 'rgba(255, 255, 255, 0.9)',
                  mb: 2,
                }}
              >
                🎓 Welcome to
              </Typography>
              
              <Typography 
                variant="h3" 
                sx={{
                  fontWeight: '800', 
                  fontFamily: 'Poppins',
                  color: 'white',
                  mb: 2,
                  lineHeight: 1.2,
                  fontSize: { xs: '2rem', sm: '2.5rem', md: '2.5rem' },
                }}
              >
                St. Claret Matric Hr. Sec. School
              </Typography>
              
              <Typography 
                variant="h5" 
                sx={{
                  fontWeight: '600', 
                  fontFamily: 'Poppins',
                  color: 'rgba(255, 255, 255, 0.9)',
                  mb: 3,
                }}
              >
                💳 Online Fee Payment System
              </Typography>

              <Typography 
                variant="body1" 
                sx={{
                  fontFamily: 'Poppins',
                  color: 'rgba(255, 255, 255, 0.8)',
                  fontSize: '1.1rem',
                  lineHeight: 1.6,
                  maxWidth: '500px',
                  mx: 'auto',
                }}
              >
                Secure and convenient way to pay your school fees online. 
                Access your fee details, payment history, and make payments 
                with just a few clicks.
              </Typography>
            </Box>

            {/* Decorative Elements */}
            <Box
              sx={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.05)',
                animation: 'rotate 15s linear infinite',
                '@keyframes rotate': {
                  '0%': { transform: 'rotate(0deg)' },
                  '100%': { transform: 'rotate(360deg)' },
                },
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                bottom: '-30px',
                left: '-30px',
                width: '150px',
                height: '150px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.05)',
                animation: 'rotate 10s linear infinite reverse',
              }}
            />
          </Box>

          {/* Right Side - Login Form */}
          <Box
            sx={{
              flex: 1,
              p: 4,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              backgroundColor: 'white',
            }}
          >
            <Typography 
              variant="h4" 
              align="center" 
              gutterBottom 
              sx={{ 
                mb: 4, 
                fontWeight: '700',
                fontFamily: 'Poppins',
                color: '#1E3E62',
              }}
            >
              Student Login
            </Typography>

            <form onSubmit={handleSubmit}>
              <TextField
                label="Admission Number"
                fullWidth
                margin="normal"
                value={admission}
                onChange={(e) => setAdmission(e.target.value)}
                required
                disabled={loading}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "#1E3E62",
                    },
                    "&:hover fieldset": {
                      borderColor: "#1E3E62",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#1E3E62",
                    },
                  },
                }}
              />
              <TextField
                label="Password"
                type="password"
                fullWidth
                margin="normal"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "#1E3E62",
                    },
                    "&:hover fieldset": {
                      borderColor: "#1E3E62",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#1E3E62",
                    },
                  },
                }}
              />
              
              <FormControlLabel
                control={
                  <Checkbox
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    color="primary"
                  />
                }
                label="Remember me"
                sx={{ mt: 1 }}
              />
              
              <Button 
                type="submit" 
                variant="contained" 
                fullWidth 
                sx={{ 
                  mt: 3, 
                  py: 1.5,
                  fontWeight: "800", 
                  background: "#1E3E62",
                  color: 'white',
                  borderRadius: '10px',
                  fontSize: '1.1rem',
                  fontFamily: 'Poppins',
                  '&:hover': {
                    background: '#0D47A1',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
                  },
                  transition: 'all 0.3s ease',
                }}
                disabled={loading}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Login"
                )}
              </Button>
              
              {error && (
                <Typography 
                  color="error" 
                  sx={{ 
                    mt: 2,
                    p: 1,
                    bgcolor: 'error.light',
                    borderRadius: 1,
                    textAlign: 'center'
                  }}
                >
                  {error}
                </Typography>
              )}

              {/* Terms & Conditions and Privacy Policy Links */}
              <Box sx={{ mt: 3, textAlign: 'center', display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
                <Link
                  component="button"
                  type="button"
                  onClick={handleTermsClick}
                  sx={{
                    color: '#1E3E62',
                    textDecoration: 'underline',
                    fontSize: '0.875rem',
                    fontFamily: 'Poppins',
                    '&:hover': {
                      color: '#0D47A1'
                    }
                  }}
                >
                  Terms & Conditions
                </Link>
                <Typography sx={{ color: '#1E3E62', fontSize: '0.875rem' }}>
                  |
                </Typography>
                <Link
                  component="button"
                  type="button"
                  onClick={handlePrivacyClick}
                  sx={{
                    color: '#1E3E62',
                    textDecoration: 'underline',
                    fontSize: '0.875rem',
                    fontFamily: 'Poppins',
                    '&:hover': {
                      color: '#0D47A1'
                    }
                  }}
                >
                  Privacy Policy
                </Link>
              </Box>
            </form>
          </Box>
        </Paper>
      </Container>

      {/* Terms & Conditions Modal */}
      <Dialog
        open={termsOpen}
        onClose={handleTermsClose}
        maxWidth="md"
        fullWidth
        sx={{
          '& .MuiDialog-paper': {
            maxHeight: '80vh',
          },
        }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" component="div">
            Terms & Conditions
          </Typography>
          <IconButton
            aria-label="close"
            onClick={handleTermsClose}
            sx={{
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {termsLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Box
              sx={{
                '& p': { mb: 2 },
                '& h1, & h2, & h3, & h4, & h5, & h6': { mb: 1, mt: 2 },
                '& ul, & ol': { pl: 2, mb: 2 },
                '& li': { mb: 0.5 }
              }}
              dangerouslySetInnerHTML={{ __html: termsContent }}
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleTermsClose} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Privacy Policy Modal */}
      <Dialog
        open={privacyOpen}
        onClose={handlePrivacyClose}
        maxWidth="md"
        fullWidth
        sx={{
          '& .MuiDialog-paper': {
            maxHeight: '80vh',
          },
        }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" component="div">
            Privacy Policy
          </Typography>
          <IconButton
            aria-label="close"
            onClick={handlePrivacyClose}
            sx={{
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {privacyLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Box
              sx={{
                '& p': { mb: 2 },
                '& h1, & h2, & h3, & h4, & h5, & h6': { mb: 1, mt: 2 },
                '& ul, & ol': { pl: 2, mb: 2 },
                '& li': { mb: 0.5 }
              }}
              dangerouslySetInnerHTML={{ __html: privacyContent }}
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handlePrivacyClose} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Login;