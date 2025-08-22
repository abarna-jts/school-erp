import db from '../../config/db.js';
import { ValidationError } from '../../errors/ApiError.js';
class OrderModel {
    static async create(orderData) {
        const sql = `
      INSERT INTO orders 
      (order_id, amount, currency, receipt, status, students_id, fees_id, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
        try {
            const [result] = await db.query(sql, [
                orderData.id,
                orderData.amount / 100, // Store in rupees
                orderData.currency,
                orderData.receipt,
                'created',
                orderData.user_id,
                orderData.fees_id,
                JSON.stringify(orderData.notes || {})
            ]);
            return result;
        } catch (error) {
            console.error('My SQL Error:', error);
            throw new ValidationError('Failed to fetch fees');
        }
    }
    static async updatePaymentStatus(razorpay_order_id, razorpay_payment_id, razorpay_signature) {
      
        const sql = 'UPDATE orders SET status = ?, payment_id = ?, signature = ? WHERE order_id = ?';
        try {
            const result = await db.query(sql, ["success", razorpay_payment_id, razorpay_signature, razorpay_order_id]);
            if (result.affectedRows === 0) {
                throw new ValidationError('No order found with that ID');
            }
            return {
                order_id: razorpay_order_id,
                status: "success",
                updated: true
            };
        } catch (error) {
            console.error('MySQL Error:', error);
            throw new ValidationError('Failed to update payment status');
        }
    }
}

export default OrderModel;