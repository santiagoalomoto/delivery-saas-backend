import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import compression from "compression";

import routes from "./routes/index.js";

import { errorMiddleware } from "./middlewares/error.middleware.js";

import { apiLimiter } from "./middlewares/rateLimit.middleware.js";

const app = express();

app.use(apiLimiter);

app.use(cors({
  origin: true,
  credentials: true
}));

app.use(helmet());

app.use(compression());

app.use(morgan("dev"));

app.use(express.json());

app.use(cookieParser());

app.use("/api", routes);

app.get("/", (req, res) => {
  res.json({
    message: "Delivery SaaS API Running"
  });
});

app.use(errorMiddleware);

export default app;