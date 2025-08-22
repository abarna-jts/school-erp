// utils/fetchRazorpayPayments.js
import pLimit from 'p-limit';
import Razorpay from 'razorpay';
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
}); // Adjust path to your Razorpay config

const limit = pLimit(2); // Set concurrency limit

export async function fetchRazorpayStatus(order) {
  if (order.payment_id && order.payment_id.startsWith('pay_')) {
    return limit(async () => {
      try {
        const payment = await razorpay.payments.fetch(order.payment_id);
        return {
          ...order,
          razorpay_status: payment.status,
          method: payment.method,
          amount: payment.amount / 100,
          email: payment.email,
          contact: payment.contact,
        };
      } catch (err) {
        console.error(`Razorpay fetch error (${order.payment_id}):`, err.message);
        return { ...order, razorpay_status: 'fetch_error' };
      }
    });
  } else {
    return { ...order, razorpay_status: 'invalid_id' };
  }
}
