import {
  createAddressRepository,
  getAddressesRepository,
  deleteAddressRepository
} from "./address.repository.js";

export const createAddressService = async (body, user) => {
  return createAddressRepository({
    userId: user.id,
    label: body.label,
    address: body.address,
    latitude: Number(body.latitude),   // Aseguramos conversión limpia a flotante
    longitude: Number(body.longitude)  // Aseguramos conversión limpia a flotante
  });
};

export const getAddressesService = async (user) => {
  return getAddressesRepository(user.id);
};

export const deleteAddressService = async (id) => {
  return deleteAddressRepository(id);
};