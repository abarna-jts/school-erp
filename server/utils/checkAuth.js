export const isAuthenticated = () => {
    const cookies = document.cookie;
    return cookies.includes('token=') && cookies.includes('admissionNumber=');
  };