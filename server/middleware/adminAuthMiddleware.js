import jwt from 'jsonwebtoken';

export const adminAuthMiddleware = (req, res, next) => {
    const token = req.cookies.admin_token;
    
    if(!token){
        return res.status(401).json({message: 'Unauthorized - Please login first'});
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch(err){
        console.error("Token error:", err);
        return res.status(403).json({
            message: "Invalid Token"
        })
    }
}