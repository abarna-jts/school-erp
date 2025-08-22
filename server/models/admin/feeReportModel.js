import db from '../../config/db.js';

class FeeReportModel {
   static async all_payment(name, admission_no, limit, offset) {
  const sql = `
    SELECT 
      s.first_name,
      s.section,
      DATE_FORMAT(s.date_of_birth, '%d/%m/%Y') AS date_of_birth,
      s.admission_number,
      f.amount,
      f.status,
      f.payment_id,
      DATE_FORMAT(f.created_at, '%d/%m/%Y') AS created_at,
      fe.title
    FROM 
      students s
    JOIN 
      orders f ON s.student_id = f.students_id
    JOIN 
      fees fe ON f.fees_id = fe.id  
    WHERE 
      (s.first_name LIKE CONCAT('%', ?, '%') OR ? = '')
      AND (s.admission_number LIKE CONCAT('%', ?, '%') OR ? = '')
    ORDER BY 
      f.created_at DESC
    LIMIT ? OFFSET ?`;

  const countSql = `
    SELECT COUNT(*) AS total
    FROM 
      students s
    JOIN 
      orders f ON s.student_id = f.students_id
    JOIN 
      fees fe ON f.fees_id = fe.id  
    WHERE 
      (s.first_name LIKE CONCAT('%', ?, '%') OR ? = '')
      AND (s.admission_number LIKE CONCAT('%', ?, '%') OR ? = '')`;

  try {
    const [data] = await db.query(sql, [name, name, admission_no, admission_no, limit, offset]);
    const [countResult] = await db.query(countSql, [name, name, admission_no, admission_no]);
    const totalRows = countResult[0].total;

    return { data, totalRows };
  } catch (err) {
    throw err;
  }
}
static async all_export(name, admission_no) {
        const sql = `SELECT 
                s.first_name,
                s.section,
                DATE_FORMAT(s.date_of_birth, '%d/%m/%Y') AS date_of_birth,
                s.admission_number,
                f.amount,
                f.status,
                f.payment_id,
                DATE_FORMAT(f.created_at, '%d/%m/%Y') AS created_at,
                fe.title
            FROM 
                students s
            JOIN 
                orders f ON s.student_id = f.students_id
            JOIN 
                fees fe ON f.fees_id = fe.id  
            WHERE 
                (s.first_name LIKE CONCAT('%', ?, '%') OR ? = '')
                AND (s.admission_number LIKE CONCAT('%', ?, '%') OR ? = '')
            ORDER BY 
                f.created_at DESC;`
            

        try {
            const [results] = await db.query(sql, [name, name, admission_no, admission_no]);
            return results;
        } catch (err) {
            throw err;
        }
    }

}

export default FeeReportModel;
