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

  // Usamos una transacción de Prisma para garantizar que si el restaurante falla,
  // no se cree un usuario huérfano, y viceversa.
  const result = await prisma.$transaction(async (tx) => {
    // 1. Crear el usuario dentro de la transacción
    const user = await tx.user.create({
      data: {
        name: body.name,
        email: body.email,
        password: hashedPassword,
        role: body.role
      }
    });

    // 2. Si es un Restaurante, lo creamos asegurando el formato de los decimales
    if (body.role === "RESTAURANT" && body.restaurant) {
      const lat = parseFloat(body.restaurant.latitude);
      const lng = parseFloat(body.restaurant.longitude);

      if (isNaN(lat) || isNaN(lng)) {
        throw new Error("Latitude and Longitude must be valid decimal numbers");
      }

      await tx.restaurant.create({
        data: {
          ownerId: user.id,
          name: body.restaurant.name,
          description: body.restaurant.description || null,
          address: body.restaurant.address,
          latitude: lat,
          longitude: lng,
          logo: body.restaurant.logo || null,
          banner: body.restaurant.banner || null
        }
      });
    }

    // 3. Si es un Conductor (Driver)
    if (body.role === "DRIVER") {
      await tx.driver.create({
        data: {
          userId: user.id,
          vehicle: body.vehicle ?? null
        }
      });
    }

    return user;
  });

  return result;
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