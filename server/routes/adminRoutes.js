//routes\adminRoutes.js

import express from 'express';
import AdminAuthController from '../controllers/admin/authController.js';
import StandardsController from '../controllers/admin/standardsController.js'
import FeesController from '../controllers/admin/feesController.js'
import PaymentController from '../controllers/payment/PaymentController.js'
import StudentController from '../controllers/admin/studentController.js'
import DashboardController from '../controllers/admin/dashboardController.js';
import FeesReportController from '../controllers/admin/feeReportController.js';
import UploadController from '../controllers/admin/UploadController.js'
import getMulterUpload from '../utils/multer.js'
import { adminAuthMiddleware } from '../middleware/adminAuthMiddleware.js';
const router = express.Router();
const upload = getMulterUpload();

// Auth rout start ------------------------
router.post('/admin-login', AdminAuthController.Login);
router.post('/adminRegister', AdminAuthController.Register);

// Auth rout end --------------------------


// POST /api/admin/login
// standard route start ---------------------
router.post('/add_standard', StandardsController.add);
router.get('/standards', StandardsController.getAll);
router.put('/edit_standards/:id', StandardsController.editStandards);
router.delete('/delete_standard/:id', StandardsController.deleteStandards);
router.get('/fees/:standard_id', StandardsController.getFeesByStandard);
router.post('/get_standard', StandardsController.get_standard);
// router.post('/add_fees', StandardsController.addFees);
// standard route end ---------------------


// fees routes start -------------------------
router.get('/get_fees', FeesController.getAllFees);
router.post('/add_fees', FeesController.manageFees); 
router.put('/add_fees/:id', FeesController.manageFees);
router.delete('/add_fees/:id', FeesController.deleteFees);
// fees routes end -------------------------


//student page routes start ------------------
router.get('/student_list', StudentController.getAllStudents);
router.post('/student', StudentController.getStudentById);
router.post('/add_student', StudentController.manageStudents);
router.put('/edit_student/:id', StudentController.manageStudents);
router.get('/edit_student/:id', StudentController.idFinder);
router.delete('/delete_student/:id', StudentController.delete_student);
router.post('/excelluploder', upload.single("excelFile"), StudentController.importexcel);
//student page routes end --------------------


// Payment Route start --------------
// router.get('/create_order/:user_id', PaymentController.createOrder);
router.post('/create_order/:id', PaymentController.createOrder);
router.post('/verify-payment', PaymentController.verifyPayment);
router.post('/admin-dashbord-one', PaymentController.verifyPayment);
// Payment Route end ----------------


// Dashboard routs start-------------
router.get('/latest-payments', DashboardController.LatestPayments);
router.get('/counts', DashboardController.LatestCounts);
router.get('/monthlyPayment', DashboardController.monthlyPayment);
// Dashboard routs end----------------


//Fees page routes start---------------
router.get('/fee_report', FeesReportController.get);
router.get('/fee_report/export', FeesReportController.exportToExcel);
//Fees page routes end-----------------

// --------------- Student data upload excell routes ---------------
// Excel router start-------------------
router.get('/', UploadController.getAllUploads);
router.get('/:uploadId/details', UploadController.getUploadDetails);
router.delete('/:uploadId/rollback', UploadController.rollbackUpload);
router.put('/failed-rows/:id/edit', UploadController.editFailedRow);
// Excel router end---------------------

export default router;