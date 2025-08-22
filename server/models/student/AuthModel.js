
import db from '../../config/db.js'
import Razorpay from 'razorpay';
import { fetchRazorpayStatus } from '../../utils/fetchRazorpayPayments.js';


class AdminModel {
  static async finder(admission_number, date_of_birth) {
    const [rows] = await db.query(
      'SELECT * FROM students WHERE admission_number = ? AND date_of_birth = ?',
      [admission_number, date_of_birth]
    );
    return rows[0];
  }

  static async getStudentByAdmission(admission_number) {
    try {
      const [student] = await db.query(
        'SELECT * FROM students WHERE admission_number = ?',
        [admission_number]
      );
      return student;
    } catch (error) {
      console.error('Error fetching student by admission number:', error);
      throw new Error('Error fetching student data');
    }
  }

  // Get fees for the student by class (or student_id if you store fees per student)
  static async getFeesForStudent(admission_numbers) {
    try {
      const [studentResult] = await db.query(
        'SELECT * FROM students WHERE admission_number = ?',
        [admission_numbers]
      );

      const student = studentResult[0];

      if (!student) {
        throw new Error('Student not found');
      }

      // Join students -> standards -> fees
      const [fees] = await db.query(
        `SELECT
          f.id,
          f.title,
          (f.amount + f.extra_fees) AS amount,
          f.standard_id
        FROM students s
        JOIN standards st ON s.class = st.standard_name
        JOIN fees f ON st.id = f.standard_id
        WHERE s.admission_number = ?`,
        [admission_numbers]
      );

      return fees;
    } catch (error) {
      console.error('Error fetching fees for student:', error);
      throw new Error('Error fetching fees data');
    }
  }
  static async getOrder(admission_numbers) {
  try {
    if (!admission_numbers) {
      throw new Error('Admission number is required');
    }

    const student = await this.getStudentByAdmission(admission_numbers);
    if (!student || student.length === 0) {
      throw new Error('Student not found');
    }

    const student_id = student[0].student_id;

    const [orders] = await db.query(
      `SELECT 
        s.student_id,
        f.id AS fees_id,
        f.title,
        s.first_name,
        o.status,
        o.payment_id,
        o.signature,
        o.created_at
      FROM students s
      JOIN fees f ON s.standard_id = f.standard_id
      LEFT JOIN orders o ON o.students_id = s.student_id AND o.fees_id = f.id AND o.payment_id IS NOT NULL
      WHERE s.student_id = ?
      ORDER BY o.created_at DESC;`,
      [student_id]
    );

    if (!orders || orders.length === 0) {
      return [];
    }

    const enrichedOrders = await Promise.all(
      orders.map(order => fetchRazorpayStatus(order))
    );

    return enrichedOrders;

  } catch (err) {
    console.error("Order Model Error", err);
    throw new Error("Error fetching order data");
  }
}


}

export default AdminModel;
