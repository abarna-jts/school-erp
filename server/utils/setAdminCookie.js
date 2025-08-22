export const setAdminCookie = (res, token) => {
    res.cookie('admin_token', token, {
        httpOnly: true,
        secure: "production",
        sameSite: 'None',
        maxAge: 2 * 60 * 60 * 1000,
        path: '/',
    });
};