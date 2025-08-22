import RazorpayService from './RazorpayService.js';
import OrderModel from '../models/payment/OrderModel.js';

class PaymentService {
    static async createPaymentOrder(user_id, fees_id, amount) {
        // Generate unique receipt ID
        const receipt = `rcpt_${Date.now()}`;

        // Create Razorpay order
        const order = await RazorpayService.createOrder(
            amount,
            'INR',
            receipt,
            { user_id, fees_id } // Store as notes
        );

        // Save to database
        await OrderModel.create({
            ...order,
            user_id,
            fees_id
        });

        return {
            razorpay_order_id: order.id,
            amount: order.amount,
            currency: order.currency,
            receipt
        };
    }
}

export default PaymentService;