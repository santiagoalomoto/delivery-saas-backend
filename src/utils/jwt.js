import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const generateAccessToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      role: user.role
    },
    env.jwtAccessSecret,
    {
      expiresIn: "15m"
    }
  );
};

export const generateRefreshToken = (user) => {
  return jwt.sign(
    {
      id: user.id
    },
    env.jwtRefreshSecret,
    {
      expiresIn: "7d"
    }
  );
};