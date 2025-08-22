// models/studentsModel.js
import db from '../../config/db.js';

class StudentModel {
  static async getAllStudents(limit, offset, name, id) {
    const dataQuery = `
      SELECT 
        students.student_id,
        students.first_name,
        students.gender,
        students.email,
        students.phone_number,
        students.state,
        students.section,
        DATE_FORMAT(students.date_of_birth, '%d/%m/%Y') AS date_of_birth,
        DATE_FORMAT(students.admission_date, '%d/%m/%Y') AS admission_date,
        standards.standard_name
      FROM students
      LEFT JOIN standards ON students.standard_id = standards.id
      WHERE 
        (? = '' OR students.first_name LIKE CONCAT('%', ?, '%'))
        AND (? = 0 OR students.standard_id = ?)
      LIMIT ? OFFSET ?;
    `;

    const countQuery = `
      SELECT COUNT(*) AS total 
      FROM students 
      WHERE 
        (? = '' OR first_name LIKE CONCAT('%', ?, '%'))
        AND (? = 0 OR standard_id = ?);
    `;

    try {
      const dataParams = [name, name, id, id, limit, offset];
      const countParams = [name, name, id, id];

      const [dataResult] = await db.query(dataQuery, dataParams);
      const [countResult] = await db.query(countQuery, countParams);

      return {
        rows: dataResult,
        count: countResult[0].total
      };
    } catch (err) {
      throw err;
    }
  }

  static async findStudentById(studentId) {
    const sql = 'SELECT * FROM students WHERE id = ?';
    try {
      const [results] = await db.query(sql, [studentId]);
      return results;
    } catch (err) {
      throw err;
    }
  }

  static async addStudent(studentData) {
    const sql = 'INSERT INTO students SET ?';
    try {
      const [result] = await db.query(sql, [studentData]);
      return result;
    } catch (err) {
      throw err;
    }
  }

  static async insertStudent(student) {
    const sql = `
      INSERT INTO students (
        first_name, last_name, gender, date_of_birth, blood_group,
        nationality, phone_number, email, address, city, state, postal_code,
        admission_number, admission_date, class, section, roll_number, academic_year,
        father_name, mother_name, parent_occupation, standard_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      student.first_name,
      student.last_name,
      student.gender,
      student.date_of_birth,
      student.blood_group,
      student.nationality,
      student.phone_number,
      student.email,
      student.address,
      student.city,
      student.state,
      student.postal_code,
      student.admission_number,
      student.admission_date,
      student.class,
      student.section,
      student.roll_number,
      student.academic_year,
      student.father_name,
      student.mother_name,
      student.parent_occupation,
      student.standard_id || null
    ];

    try {
      const [result] = await db.query(sql, values);
      return result;
    } catch (err) {
      throw err;
    }
  }

  static async update(id, student) {
    const values = [
      student.first_name,
      student.last_name,
      student.gender,
      student.date_of_birth,
      student.blood_group,
      student.nationality,
      student.phone_number,
      student.email,
      student.address,
      student.city,
      student.state,
      student.postal_code,
      student.admission_number,
      student.admission_date,
      student.class,
      student.section,
      student.roll_number,
      student.academic_year,
      student.father_name,
      student.mother_name,
      student.parent_occupation,
      student.standard_id || null,
      id
    ];

    const sql = `
      UPDATE students SET
        first_name = ?,
        last_name = ?,
        gender = ?,
        date_of_birth = ?,
        blood_group = ?,
        nationality = ?,
        phone_number = ?,
        email = ?,
        address = ?,
        city = ?,
        state = ?,
        postal_code = ?,
        admission_number = ?,
        admission_date = ?,
        class = ?,
        section = ?,
        roll_number = ?,
        academic_year = ?,
        father_name = ?,
        mother_name = ?,
        parent_occupation = ?,
        standard_id = ?
      WHERE student_id = ?
    `;

    try {
      const [result] = await db.query(sql, values);
      return result;
    } catch (err) {
      throw err;
    }
  }

  static async updateStudent(studentId, studentData) {
    const [student] = await this.finder(studentId);
    if (student) {
        console.log(typeof(Number(studentId)));
        
      return await this.update(Number(studentId), studentData);
    }
    return null;
  }

  static async finder(id) {
    const sql = 'SELECT * FROM students WHERE student_id = ?';
    try {
      const [result] = await db.query(sql, [id]);
      return result;
    } catch (err) {
      throw err;
    }
  }

  static async delete(id) {
    const sql = 'DELETE FROM students WHERE student_id = ?';
    try {
      const [result] = await db.query(sql, [id]);
      return result;
    } catch (err) {
      throw err;
    }
  }
}

export default StudentModel;
