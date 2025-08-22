import db from '../../config/db.js';

class StandardModel {
    /**
     * Add a new standard to the database (returns a Promise)
     * @param {string} name
     * @returns {Promise<object>}
     */
    static async add(name) {
        const sql = 'INSERT INTO standards (standard_name) VALUES (?)';
        
        try {
            // Use a promise with `db.query` and wrap it in a `await` 
            const [result] = await db.query(sql, [name]);
            return result;
        } catch (err) {
            throw new Error('Error inserting standard');
        }
    }

    static async get_standard(name) {
        const sql = `SELECT * FROM fees WHERE standard_id = ${name}`;
        try {
            const [results] = await db.query(sql); // ✅ Use await with destructuring
            return results;
        } catch (err) {
            throw err;
        }
    }


    // static async getAll() {
    //     const sql = 'SELECT * FROM standards ORDER BY standard_name';
    //     return new Promise((resolve, reject) => {
    //         db.query(sql, (err, results) => {
    //             if (err) return reject(err);
    //             resolve(results);
    //         });
    //     });
    // }

    static async getAll() {
        const sql = 'SELECT * FROM standards';
        try {
            const [results] = await db.query(sql); // ✅ Use await with destructuring
            return results;
        } catch (err) {
            throw err;
        }
    }

    static async editStandards(id, standard_name) {
        console.log(standard_name);
        
        const sql = `UPDATE standards SET standard_name = ? WHERE id = ?`;
        try {
            const [result] = await db.query(sql, [standard_name, id]);
            return result;
        } catch (err) {
            throw err;
        }
    }
    static async deleteStandardById(id) {
        const sql = `DELETE FROM standards WHERE id = ?`;
        try {
            const [result] = await db.query(sql, [parseInt(id)]);
            return result;
        } catch (error) {
            throw error;
        }
    }

    static async getFeesByStandard(standard_id) {
        const sql = `SELECT * FROM fees WHERE standard_id = ${standard_id}`;
        try {
            const [results] = await db.query(sql);
            return results;
        } catch (err) {
            throw err;
        }
    }

    static async findByName(name) {
        const sql = 'SELECT * FROM standards WHERE standard_name = ? LIMIT 1';
        return new Promise((resolve, reject) => {
            db.query(sql, [name], (err, results) => {
                if (err) return reject(err);
                resolve(results[0] || null);
            });
        });
    }
    static async addFees(title, amount, standard_id, callback) {
        const sql = 'INSERT INTO fees (title, amount, standard_id) VALUES (?, ?, ?)';
        db.query(sql, [title, amount, standard_id], callback);
    }
}

export default StandardModel;
