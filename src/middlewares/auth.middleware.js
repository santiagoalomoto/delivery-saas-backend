import jwt from "jsonwebtoken";

import { env } from "../config/env.js";

import { prisma } from "../config/db.js";

export const authMiddleware = async (
  req,
  res,
  next
) => {
  try {
    const authHeader = req.headers.authorization;
    const tokenFromHeader = authHeader?.split(" ")[1] || req.headers["x-access-token"];
    const token = tokenFromHeader || req.cookies?.accessToken;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized"
      });
    }

    const decoded = jwt.verify(
      token,
      env.jwtAccessSecret
    );

    const user = await prisma.user.findUnique({
      where: {
        id: decoded.id
      }
    });

    if (!user) {
      return res.status(401).json({
        message: "User not found"
      });
    }

    req.user = user;
    

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid token"
    });
  }
  
};

