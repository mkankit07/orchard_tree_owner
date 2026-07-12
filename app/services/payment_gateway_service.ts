import crypto from 'node:crypto';
import CommonHelper from '#helpers/common';

export type CreateOrderPayload = {
  amount: number;
  currency: string;
  receipt: string;
  notes?: Record<string, unknown>;
};

export type RazorpayOrderResponse = {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
  status: 'created';
};

class PaymentGatewayService {
  public async createRazorpayOrder(payload: CreateOrderPayload): Promise<RazorpayOrderResponse> {
    return {
      id: `order_${CommonHelper.uniqueString(14)}`,
      amount: payload.amount,
      currency: payload.currency,
      receipt: payload.receipt,
      status: 'created',
    };
  }

  public verifyRazorpaySignature(payload: string, signature: string): boolean {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET || 'dev_secret';
    const digest = crypto.createHmac('sha256', secret).update(payload).digest('hex');
    return digest === signature;
  }
}

export default new PaymentGatewayService();
