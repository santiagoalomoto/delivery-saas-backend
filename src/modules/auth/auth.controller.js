import {
  registerService,
  loginService
} from "./auth.service.js";

import { env } from "../../config/env.js";

export const registerController = async (req, res, next) => {
  try {
    const user = await registerService(req.body);

    res.status(201).json({
      success: true,
      user
    });
  } catch (error) {
    next(error);
  }
};

export const loginController = async (req, res, next) => {
  try {
    const data = await loginService(req.body);

    res.cookie("refreshToken", data.refreshToken, {
      httpOnly: true,
      secure: env.nodeEnv === "production",
      sameSite: "none"
      , path: "/"
    });

    res.cookie("accessToken", data.accessToken, {
      httpOnly: false,
      secure: env.nodeEnv === "production",
      sameSite: "none"
      , path: "/"
    });

    res.json({
      success: true,
      accessToken: data.accessToken,
      user: data.user
    });
  } catch (error) {
    next(error);
  }
};

export const profileController = async (req, res) => {
  res.json({
    success: true,
    user: req.user
  });
};