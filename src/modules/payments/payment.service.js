import {
  createPaymentRepository,
  getPaymentsRepository
} from "./payment.repository.js";

export const createPaymentService =
  async (body) => {
    return createPaymentRepository({
      orderId: body.orderId,
      amount: body.amount,
      provider: "SIMULATED",
      status: "PAID"
    });
  };

export const getPaymentsService =
  async () => {
    return getPaymentsRepository();
  };