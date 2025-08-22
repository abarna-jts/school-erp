import Cookies from 'js-cookie';

// Determine the current environment and domain
const isDevelopment = process.env.NODE_ENV !== 'production';
const currentDomain = window.location.hostname;
const isLocalhost = ['localhost', '127.0.0.1'].includes(currentDomain);

// Enhanced cookie configuration that works across environments
const getCookieConfig = () => {
  // Base configuration that works in all environments
  const config = {
    path: '/',
    expires: undefined // Will be set in setAuthCookies
  };

  // For production environments (non-localhost)
  if (!isDevelopment && !isLocalhost) {
    // Handle production domain settings
    config.secure = window.location.protocol === 'https:';
    
    // Extract the base domain (e.g., from 'app.pahrultours.com' to 'pahrultours.com')
    const domainParts = currentDomain.split('.');
    if (domainParts.length > 1) {
      // Only set domain for non-localhost and valid domains
      // This allows cookies to work across subdomains
      const baseDomain = domainParts.length > 2 
        ? `.${domainParts[domainParts.length - 2]}.${domainParts[domainParts.length - 1]}`
        : `.${currentDomain}`;
      
      if (baseDomain !== '.localhost') {
        config.domain = baseDomain;
      }
    }
    
    // For cross-origin requests in production
    if (config.secure) {
      config.sameSite = 'None';
    }
  } else {
    // For development/localhost - more permissive settings
    config.sameSite = 'Lax';
  }

  return config;
};

// Function to directly use document.cookie as fallback
const setDocumentCookie = (name, value, days) => {
  let expires = '';
  if (days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    expires = `; expires=${date.toUTCString()}`;
  }
  
  const domain = !isLocalhost && !isDevelopment ? 
    `; domain=${currentDomain.includes('.') ? `.${currentDomain.split('.').slice(-2).join('.')}` : currentDomain}` : '';
  const secure = !isDevelopment && window.location.protocol === 'https:' ? '; secure' : '';
  const sameSite = !isDevelopment && window.location.protocol === 'https:' ? '; samesite=None' : '; samesite=Lax';
  const path = '; path=/';
  
  document.cookie = `${name}=${value}${expires}${domain}${path}${secure}${sameSite}`;
};

// Set authentication cookies with multiple fallback methods
export const setAuthCookies = (token, admissionNumber, rememberMe = false) => {
  const expires = rememberMe ? 7 : 1; // Days
  const config = { 
    ...getCookieConfig(),
    expires 
  };

  try {
    // Method 1: Try js-cookie first
    Cookies.set('token', token, config);
    Cookies.set('admissionNumber', admissionNumber, config);
    
    // Method 2: Fallback to document.cookie if js-cookie fails
    // This provides a second method that might work when js-cookie doesn't
    setDocumentCookie('token', token, expires);
    setDocumentCookie('admissionNumber', admissionNumber, expires);
    
    // Verify cookies were set using both methods
    const jsToken = Cookies.get('token');
    const jsAdmission = Cookies.get('admissionNumber');
    
    const docCookies = document.cookie.split(';').reduce((cookies, cookie) => {
      const [name, value] = cookie.trim().split('=');
      cookies[name] = value;
      return cookies;
    }, {});
    
    // Log cookie setting attempts in development
    if (isDevelopment) {
      console.log('Cookie configuration:', config);
      console.log('Cookies set successfully with js-cookie:', {
        token: !!jsToken,
        admissionNumber: !!jsAdmission
      });
      console.log('Document cookies available:', docCookies);
    }
    
    // Store in localStorage as last resort fallback
    // Note: This should only be used as a temporary solution
    try {
      localStorage.setItem('auth_token', token);
      localStorage.setItem('auth_admissionNumber', admissionNumber);
      localStorage.setItem('auth_expires', new Date(Date.now() + expires * 24 * 60 * 60 * 1000).toString());
    } catch (e) {
      console.warn('Could not set localStorage fallback:', e);
    }
    
  } catch (error) {
    console.error('Error setting cookies:', error);
    
    // Last resort fallback
    try {
      localStorage.setItem('auth_token', token);
      localStorage.setItem('auth_admissionNumber', admissionNumber);
      localStorage.setItem('auth_expires', new Date(Date.now() + expires * 24 * 60 * 60 * 1000).toString());
    } catch (e) {
      console.error('Complete failure to store auth data:', e);
    }
  }
};

// Get authentication cookies with fallbacks
export const getAuthCookies = () => {
  try {
    // Try js-cookie first
    let token = Cookies.get('token');
    let admissionNumber = Cookies.get('admissionNumber');
    
    // If cookies aren't found, try checking document.cookie directly
    if (!token || !admissionNumber) {
      const cookies = document.cookie.split(';').reduce((acc, cookie) => {
        const [name, value] = cookie.trim().split('=');
        acc[name] = value;
        return acc;
      }, {});
      
      token = token || cookies['token'];
      admissionNumber = admissionNumber || cookies['admissionNumber'];
    }
    
    // If still not found, check localStorage as last resort
    if (!token || !admissionNumber) {
      const localToken = localStorage.getItem('auth_token');
      const localAdmission = localStorage.getItem('auth_admissionNumber');
      const expiresStr = localStorage.getItem('auth_expires');
      
      // Only use localStorage if not expired
      if (localToken && localAdmission && expiresStr) {
        const expires = new Date(expiresStr);
        if (expires > new Date()) {
          token = localToken;
          admissionNumber = localAdmission;
        } else {
          // Clear expired localStorage items
          localStorage.removeItem('auth_token');
          localStorage.removeItem('auth_admissionNumber');
          localStorage.removeItem('auth_expires');
        }
      }
    }
    
    return { token, admissionNumber };
  } catch (error) {
    console.error('Error getting auth data:', error);
    
    // Last resort: try localStorage directly
    try {
      const localToken = localStorage.getItem('auth_token');
      const localAdmission = localStorage.getItem('auth_admissionNumber');
      const expiresStr = localStorage.getItem('auth_expires');
      
      if (localToken && localAdmission && expiresStr) {
        const expires = new Date(expiresStr);
        if (expires > new Date()) {
          return { token: localToken, admissionNumber: localAdmission };
        }
      }
    } catch (e) {
      console.error('Failed to retrieve from localStorage:', e);
    }
    
    return { token: null, admissionNumber: null };
  }
};

// Check authentication with robust checks
export const isAuthenticated = () => {
  const { token, admissionNumber } = getAuthCookies();
  
  // Comprehensive check for valid authentication data
  return Boolean(token && typeof token === 'string' && token.length > 0 &&
         admissionNumber && typeof admissionNumber === 'string' && admissionNumber.length > 0);
};

// Clear cookies with multiple strategies
export const clearAuthCookies = () => {
  try {
    const config = getCookieConfig();
    
    // Clear js-cookie with specific config
    Cookies.remove('token', config);
    Cookies.remove('admissionNumber', config);
    
    // Clear with minimal config
    Cookies.remove('token', { path: '/' });
    Cookies.remove('admissionNumber', { path: '/' });
    
    // Direct document.cookie approach
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; sameSite=Lax';
    document.cookie = 'admissionNumber=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; sameSite=Lax';
    
    if (!isDevelopment && !isLocalhost) {
      // Domain-specific clears for production
      const domain = currentDomain.includes('.') ? 
        `.${currentDomain.split('.').slice(-2).join('.')}` : currentDomain;
      
      document.cookie = `token=; path=/; domain=${domain}; expires=Thu, 01 Jan 1970 00:00:00 GMT; sameSite=None; secure`;
      document.cookie = `admissionNumber=; path=/; domain=${domain}; expires=Thu, 01 Jan 1970 00:00:00 GMT; sameSite=None; secure`;
    }
    
    // Clear localStorage backup
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_admissionNumber');
    localStorage.removeItem('auth_expires');
    
  } catch (error) {
    console.error('Error clearing auth data:', error);
    
    // Last resort: try localStorage clear
    try {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_admissionNumber');
      localStorage.removeItem('auth_expires');
    } catch (e) {
      console.error('Failed to clear localStorage:', e);
    }
  }
};

// Debug tool with enhanced information
export const debugCookies = () => {
  console.group('Auth Debug Information');
  console.log('Environment:', isDevelopment ? 'Development' : 'Production');
  console.log('Domain:', currentDomain);
  console.log('Is Localhost:', isLocalhost);
  console.log('Protocol:', window.location.protocol);
  console.log('Cookie Config:', getCookieConfig());
  
  console.log('Document Cookies:', document.cookie);
  console.log('JS-Cookie Values:', Cookies.get());
  
  console.log('Token (js-cookie):', Cookies.get('token'));
  console.log('Admission (js-cookie):', Cookies.get('admissionNumber'));
  
  // Parse document.cookie manually
  const documentCookies = document.cookie.split(';').reduce((cookies, cookie) => {
    const parts = cookie.trim().split('=');
    if (parts.length === 2) {
      cookies[parts[0]] = parts[1];
    }
    return cookies;
  }, {});
  
  console.log('Token (document.cookie):', documentCookies['token']);
  console.log('Admission (document.cookie):', documentCookies['admissionNumber']);
  
  // LocalStorage fallback
  console.log('Token (localStorage):', localStorage.getItem('auth_token'));
  console.log('Admission (localStorage):', localStorage.getItem('auth_admissionNumber'));
  console.log('Expires (localStorage):', localStorage.getItem('auth_expires'));
  
  console.log('Is Authenticated:', isAuthenticated());
  console.groupEnd();
};