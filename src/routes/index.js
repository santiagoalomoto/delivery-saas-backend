import { Router } from "express";

import authRoutes from "../modules/auth/auth.routes.js";
import restaurantRoutes from "../modules/restaurants/restaurant.routes.js";
import productRoutes from "../modules/products/product.routes.js";
import categoryRoutes from "../modules/categories/category.routes.js";
import orderRoutes from "../modules/orders/order.routes.js";
import driverRoutes from "../modules/drivers/driver.routes.js";
import paymentRoutes from "../modules/payments/payment.routes.js";
import couponRoutes from "../modules/coupons/coupon.routes.js";
import notificationRoutes from "../modules/notifications/notification.routes.js";
import reviewRoutes from "../modules/reviews/review.routes.js";
import favoriteRoutes from "../modules/favorites/favorite.routes.js";
import addressRoutes from "../modules/addresses/address.routes.js";
import adminRoutes from "../modules/admin/admin.routes.js";

const router = Router();

router.use("/auth", authRoutes);

router.use("/restaurants", restaurantRoutes);

router.use("/products", productRoutes);

router.use("/categories", categoryRoutes);

router.use("/orders", orderRoutes);

router.use("/drivers", driverRoutes);

router.use("/payments", paymentRoutes);

router.use("/coupons", couponRoutes);

router.use("/notifications", notificationRoutes);

router.use("/reviews", reviewRoutes);

router.use("/favorites", favoriteRoutes);

router.use("/addresses", addressRoutes);

router.use("/admin", adminRoutes);

export default router;