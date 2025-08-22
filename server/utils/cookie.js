export const setLoginCookies = (res, admissionNumber, token) => {
  const cookieOptions = {
    httpOnly: true, // ✅ Good - prevents client-side JS access
    secure: process.env.NODE_ENV === 'production', // ✅ Enable only in production
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', // ✅ Flexible based on environment
    maxAge: 2 * 60 * 60 * 1000, // 2 hours - ✅ Good
    domain: process.env.NODE_ENV === 'production' ? process.env.FN_URL : undefined, // ✅ Only set domain in production
    path: '/', // ✅ Good
  };
  
  res.cookie('admissionNumber', admissionNumber, cookieOptions);
  res.cookie('token', token, cookieOptions);
};

export const clearLoginCookies = (res) => {
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    path: '/',
    domain: process.env.NODE_ENV === 'production' ? process.env.FN_URL : undefined
  };

  res.clearCookie('admissionNumber', cookieOptions);
  res.clearCookie('token', cookieOptions);
};

export const verifyCookies = (req, res, next) => {
  const { admissionNumber, token } = req.cookies;

  if (!admissionNumber || !token) {
    return res.status(401).json({ message: 'Unauthorized - Missing cookies' });
  }

  // Add JWT verification here if needed
  try {
    // Example verification (if using JWT)
    // const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // req.user = { admissionNumber, ...decoded };
    
    req.user = { admissionNumber };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Unauthorized - Invalid token' });
  }
};