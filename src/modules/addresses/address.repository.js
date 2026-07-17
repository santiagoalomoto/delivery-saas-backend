import { prisma } from "../../config/db.js";

export const createAddressRepository =
  async (data) => {
    return prisma.address.create({
      data
    });
  };

export const getAddressesRepository =
  async (userId) => {
    return prisma.address.findMany({
      where: {
        userId
      }
    });
  };

export const deleteAddressRepository =
  async (id) => {
    return prisma.address.delete({
      where: {
        id
      }
    });
  };