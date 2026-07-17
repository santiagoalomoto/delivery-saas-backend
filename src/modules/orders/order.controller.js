import {
  createOrderService,
  getOrdersService,
  updateOrderStatusService
} from "./order.service.js";

export const createOrderController =
  async (req, res, next) => {
    try {
      const order =
        await createOrderService(
          req.body,
          req.user
        );

      res.status(201).json({
        success: true,
        order
      });
    } catch (error) {
      next(error);
    }
  };

export const getOrdersController =
  async (req, res, next) => {
    try {
      const orders =
        await getOrdersService(
          req.user
        );

      res.json({
        success: true,
        orders
      });
    } catch (error) {
      next(error);
    }
  };

export const updateOrderStatusController =
  async (req, res, next) => {
    try {
      const order =
        await updateOrderStatusService(
          req.params.id,
          req.body.status,
          req.user
        );

      res.json({
        success: true,
        order
      });
    } catch (error) {
      next(error);
    }
  };