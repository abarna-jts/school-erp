import express from 'express';
import StudentAuthController from '../controllers/student/authController.js';

const router = express.Router();

// POST /api/admin/login
router.post('/login', StudentAuthController.login);
router.post('/logout', StudentAuthController.logout);

//get user details
router.get('/me', StudentAuthController.getProfile);
router.get('/fees', StudentAuthController.getFees);
// router.get('/fees', StudentAuthController.getFees);

router.get('/get_order', StudentAuthController.getOrder);

export default router;
