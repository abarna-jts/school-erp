import db from '../../config/db.js';
// import { ValidationError } from '../../errors/ApiError.js';
class feesModel {

    static async addFees(id = null, title, amount, extraFees, standard_id) {
        let sql;
        let params;

        if (id) {
            sql = 'UPDATE fees SET title = ?, amount = ?, extra_Fees=? , standard_id = ? WHERE id = ?';
            params = [title, amount, extraFees, standard_id, id];
        } else {
            sql = 'INSERT INTO fees (title, amount, extra_Fees ,standard_id) VALUES (?, ?, ?, ?)';
            params = [title, amount, extraFees, standard_id];
        }
        try {
            const [result] = await db.query(sql, params);
            return {
                id: id || result.insertId,
                affectedRows: result.affectedRows
            };
        } catch (error) {
            console.error('MySQL Error:', error);
            throw error; // Rethrow to be caught by controller
        }
    }

    static async deleteFees(id) {
        const sql = 'DELETE FROM fees WHERE id =?';
        try {
            const [result] = await db.query(sql, [id]);
            return {
                id: id,
                affectedRows: result ? result.affectedRows : 0
            }
        }
        catch (err) {
            console.error('My SQL Error:', err);
            throw new ValidationError('Failed to delete fees.');
        }
    }

  static async getAllfees(page = 1, limit = 10, standard_id = '') {
    const offset = (page - 1) * limit;

    const sql = `
        SELECT 
            ROW_NUMBER() OVER (ORDER BY fees.id) AS num,
            fees.id,
            fees.title,
            fees.amount,
            fees.extra_Fees,
            fees.standard_id,
            standards.standard_name
        FROM fees
        LEFT JOIN standards ON fees.standard_id = standards.id
        WHERE (? = '' OR fees.standard_id = ?)
        LIMIT ? OFFSET ?;
    `;

    const countSql = `
        SELECT COUNT(*) AS total 
        FROM fees
        WHERE (? = '' OR standard_id = ?);
    `;

    try {
        const [[countRow]] = await db.query(countSql, [standard_id, standard_id]);
        const [data] = await db.query(sql, [standard_id, standard_id, limit, offset]);

        return {
            data,
            totalItems: countRow.total,
            totalPages: Math.ceil(countRow.total / limit),
            page: parseInt(page),
            limit: parseInt(limit)
        };
    } catch (err) {
        console.error('MySQL Error:', err);
        throw new ValidationError('Failed to fetch fees');
    }
}



}
export default feesModel;