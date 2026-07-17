import {
  createUser,
  findUserByEmail
} from "./auth.repository.js";

import {
  hashPassword,
  comparePassword
} from "../../utils/hash.js";

import {
  generateAccessToken,
  generateRefreshToken
} from "../../utils/jwt.js";

import { prisma } from "../../config/db.js";

export const registerService = async (body) => {
  const existingUser = await findUserByEmail(body.email);

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await hashPassword(body.password);

  const user = await createUser({
    name: body.name,
    email: body.email,
    password: hashedPassword,
    role: body.role
  });

  if (body.role === "RESTAURANT" && body.restaurant) {
    await prisma.restaurant.create({
      data: {
        ownerId: user.id,
        name: body.restaurant.name,
        description: body.restaurant.description,
        address: body.restaurant.address,
        latitude: body.restaurant.latitude,
        longitude: body.restaurant.longitude,
        logo: body.restaurant.logo,
        banner: body.restaurant.banner
      }
    });
  }

  if (body.role === "DRIVER") {
    await prisma.driver.create({
      data: {
        userId: user.id,
        vehicle: body.vehicle ?? null
      }
    });
  }

  return user;
};

export const loginService = async (body) => {
  const user = await findUserByEmail(body.email);

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isPasswordValid = await comparePassword(
    body.password,
    user.password
  );

  if (!isPasswordValid) {
    throw new Error("Invalid credentials");
  }

  const accessToken = generateAccessToken(user);

  const refreshToken = generateRefreshToken(user);

  return {
    user,
    accessToken,
    refreshToken
  };
};