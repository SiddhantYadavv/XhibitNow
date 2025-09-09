import Razorpay from "razorpay";
import crypto from "crypto";


const createOrder = async (amount) => {
  const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
  const options = {
    amount,
    currency: 'INR',
    receipt: `order_receipt_${new Date().getTime()}`,
    payment_capture: 1,
  };

  try {
    const order = await razorpay.orders.create(options);
    return order;
  } catch (error) {
    throw new  Error(error.message || error.error.description);
  }
};

const verifyPaymentSignature = (order_id, payment_id, signature) => {
  const body = `${order_id}|${payment_id}`;
  const generatedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest('hex');

  return generatedSignature === signature;
};

export { createOrder, verifyPaymentSignature };