import { razorpay } from '../config/razorpayConfig.js';
import { ValidationError } from '../errors/ApiError.js';

class RazorpayService {
  static async createOrder(amount, currency = 'INR', receipt, notes = {}) {
    const options = {
      amount: Math.round(amount * 100), // Convert to paise
      currency,
      receipt,
      notes,
      payment_capture: 1
    };
    
    try {
      return await razorpay.orders.create(options);
    } catch (error) {
      console.error('Razorpay order failed:', error);
      throw new ValidationError('Payment gateway error');
    }
  }
}

export default RazorpayService;