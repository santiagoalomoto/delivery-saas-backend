import {
  createCouponService,
  getCouponsService,
  validateCouponService
} from "./coupon.service.js";

export const createCouponController =
  async (req, res, next) => {
    try {
      const coupon =
        await createCouponService(
          req.body
        );

      res.status(201).json({
        success: true,
        coupon
      });
    } catch (error) {
      next(error);
    }
  };

export const getCouponsController =
  async (req, res, next) => {
    try {
      const coupons =
        await getCouponsService();

      res.json({
        success: true,
        coupons
      });
    } catch (error) {
      next(error);
    }
  };

export const validateCouponController =
  async (req, res, next) => {
    try {
      const coupon =
        await validateCouponService(
          req.params.code
        );

      res.json({
        success: true,
        coupon
      });
    } catch (error) {
      next(error);
    }
  };