import { generateToken } from '../../utils/generateToken.js';
import db from '../../config/db.js';
import AdminModel from '../../models/student/AuthModel.js'; // Assuming you have this model
import { setLoginCookies } from '../../utils/cookie.js';
import { clearLoginCookies } from '../../utils/cookie.js';

class AdminController {
  static async login(req, res) {
    const { admission_number, date_of_birth } = req.body;

    if (!admission_number || !date_of_birth) {
      return res.status(400).json({ message: 'Please enter both admission number and date of birth' });
    }
    try {
      const admin = await AdminModel.finder(admission_number, date_of_birth);
      if (!admin) {
        return res.status(401).json({ message: 'Invalid admission number or date of birth' });
      }
      const token = generateToken(admin.student_id);
      const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // Token expiry time (7 days)
      await db.query(
        'INSERT INTO tokens (user_id, token, expires_at) VALUES (?, ?, ?)',
        [admin.student_id, token, expiresAt]
      );

      // cookies  
      setLoginCookies(res, admin.admission_number, token);

      res.status(200).json({
        id: admin.student_id,
        name: admin.name,
        admission_number: admin.admission_number,
        token,
      });

    } catch (error) {
      console.error('Login Error:', error);
      res.status(500).json({ message: 'Server Error', error: error.message });
    }
  }
  static logout(req, res) {
    clearLoginCookies(res); // Clear cookies on logout
    res.status(200).json({ message: 'Logged out successfully' });
  }

  // Get profile details
  static async getProfile(req, res) {
    try {
      const admission_number = req.cookies.admissionNumber;

      if (!admission_number) {
        return res.status(401).json({ message: 'Not logged in' });
      }

      const student = await AdminModel.getStudentByAdmission(admission_number);

      if (!student) {
        return res.status(404).json({ message: 'Student not found' });
      }

      res.status(200).json({
        success: true,
        student
      });
    } catch (error) {
      console.error('Profile Fetch Error:', error);
      res.status(500).json({ message: 'Server Error' });
    }
  }

  // Get only fees details
  static async getFees(req, res) {
    try {
      
      const admission_numbers = req.cookies.admissionNumber;
      if (!admission_numbers) {
        return res.status(401).json({ message: 'Not logged in' });
      }

      const fees = await AdminModel.getFeesForStudent(admission_numbers);

      if (!fees || fees.length === 0) {
        return res.status(200).json({ message: 'Fees not found' });
      }

      res.status(200).json({
        success: true,
        fees
      });
    } catch (error) {
      console.error('Fees Fetch Error:', error);
      res.status(500).json({ message: 'Server Error' });
    }
  }
    static async getOrder(req, res) {
    const admission_numbers = req.cookies.admissionNumber;
      try{
        const order = await AdminModel.getOrder(admission_numbers);
        if(!order || order.length === 0){
          return res.status(200).json({message: "Order not found", id: admission_numbers});
        }
        return res.status(200).json({
          success: true,
          message: "Order data get success fully",
          data: order
      });

      }catch(err){
        console.error("Order Fetch Error", err);
      res.status(500).json({ message: 'Server Error' });
      }
  }
  
}


export default AdminController;
