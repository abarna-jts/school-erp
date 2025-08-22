import { ValidationError } from "../../errors/ApiError.js";
import db from '../../config/db.js';

class PaymentModels {
    static async finderUser(user_id, fees_id) {
        // Validate inputs first
        if (!fees_id || isNaN(parseInt(fees_id))) {
            throw new ValidationError('Valid fees ID is required');
        }

        const sql = `SELECT id, (amount + extra_fees) AS amount
            FROM fees
            WHERE id = ?`;
        
        try {
            // Note: db.query should be await db.query (assuming it's a promise)
            const [result] = await db.query(sql, [fees_id]);
            
            if (!result || result.length === 0) {
                throw new ValidationError('No fee record found');
            }
            
            return result[0]; // Return the first matching record
        } catch (error) {
            console.error('Database error:', error);
            
            // Don't expose raw DB errors to clients
            throw new ValidationError('Failed to retrieve fee information');
        }
    }
}

export default PaymentModels;