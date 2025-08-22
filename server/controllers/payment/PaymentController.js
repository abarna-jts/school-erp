import crypto from 'crypto';
import PaymentService from '../../services/PaymentService.js';
import { ValidationError } from '../../errors/ApiError.js';
import PaymentModels from '../../models/student/paymentModel.js';
import RazorpayService from '../../services/RazorpayService.js';
import OrderModel from '../../models/payment/OrderModel.js';

class PaymentController {
    static async createOrder(req, res) {
        try {
            // 1. Validate and parse IDs (your existing code)
            const user_id = req.params.id ? parseInt(req.params.id) : null;
            const fees_id = req.body.params.id ? parseInt(req.body.params.id) : null;


            if (!user_id || isNaN(user_id)) throw new ValidationError("Valid user ID required");
            if (!fees_id || isNaN(fees_id)) throw new ValidationError("Valid fees ID required");

            // 2. Fetch payment details (your existing finderUser logic)
            const paymentDetails = await PaymentModels.finderUser(user_id, fees_id);
            if (!paymentDetails) throw new ValidationError("Payment record not found");

            // 3. Create Razorpay order with all needed data
            const receiptId = `rcpt_${user_id}_${Date.now()}`;
            const razorpayOrder = await RazorpayService.createOrder(
                paymentDetails.amount,
                'INR',
                receiptId,
                {
                    user_id,
                    fees_id,
                    payer_name: paymentDetails.user_name,
                    payer_phone: paymentDetails.user_phone
                }
            );

            // 4. Store complete order in database
            await OrderModel.create({
                ...razorpayOrder,
                user_id,
                fees_id,
                payer_name: paymentDetails.user_name,
                payer_phone: paymentDetails.user_phone,
                status: 'created'
            });

            // 5. Return combined response
            return res.status(200).json({
                success: true,
                message: 'Order created successfully',
                data: {
                    paymentDetails,
                    razorpayOrder
                }
            });

        } catch (error) {
            console.error('Payment Error:', error);
            const statusCode = error instanceof ValidationError ? 400 : 500;
            return res.status(statusCode).json({
                success: false,
                message: error.message || 'Payment processing failed',
                error: process.env.NODE_ENV === 'development' ? error.stack : undefined
            });
        }
    }

    static async verifyPayment(req, res) {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        try {
            const expectedSignature = crypto
                .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
                .update(razorpay_order_id + "|" + razorpay_payment_id)
                .digest('hex');

            if (expectedSignature !== razorpay_signature) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid payment signature"
                });
            }
            const result = await OrderModel.updatePaymentStatus(
                razorpay_order_id,
                razorpay_payment_id,
                razorpay_signature
            );
            return res.status(200).json({
                success: true,
                message: "Payment verified and updated successfully",
                data: result
            });

        } catch (error) {
            console.error('Verification Error:', error);
            return res.status(500).json({
                success: false,
                message: error.message || "Payment verification failed"
            });
        }
    }
}

export default PaymentController;