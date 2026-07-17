import {
  createPaymentService,
  getPaymentsService
} from "./payment.service.js";

export const createPaymentController =
  async (req, res, next) => {
    try {
      const payment =
        await createPaymentService(
          req.body
        );

      res.status(201).json({
        success: true,
        payment
      });
    } catch (error) {
      next(error);
    }
  };

export const getPaymentsController =
  async (req, res, next) => {
    try {
      const payments =
        await getPaymentsService();

      res.json({
        success: true,
        payments
      });
    } catch (error) {
      next(error);
    }
  };