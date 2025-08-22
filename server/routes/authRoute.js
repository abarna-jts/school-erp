import express from 'express';
import { adminAuthMiddleware } from '../middleware/adminAuthMiddleware.js';
const router = express.Router();

router.get('/check-token', adminAuthMiddleware, (req, res) => {
    const role = req.user.id.role;
    
    res.json({ message: `Welcome ${role}  Dashboard!`,  });
});

export default router;
