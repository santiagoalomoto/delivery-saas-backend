import {
  createCouponRepository,
  getCouponsRepository,
  validateCouponRepository
} from "./coupon.repository.js";

export const createCouponService =
  async (body) => {
    return createCouponRepository(body);
  };

export const getCouponsService =
  async () => {
    return getCouponsRepository();
  };

export const validateCouponService =
  async (code) => {
    const coupon =
      await validateCouponRepository(
        code
      );

    if (!coupon) {
      throw new Error("Coupon invalid");
    }

    if (!coupon.active) {
      throw new Error("Coupon inactive");
    }

    return coupon;
  };