import {
  createAddressService,
  getAddressesService,
  deleteAddressService
} from "./address.service.js";

export const createAddressController =
  async (req, res, next) => {
    try {
      const address =
        await createAddressService(
          req.body,
          req.user
        );

      res.status(201).json({
        success: true,
        address
      });
    } catch (error) {
      next(error);
    }
  };

export const getAddressesController =
  async (req, res, next) => {
    try {
      const addresses =
        await getAddressesService(
          req.user
        );

      res.json({
        success: true,
        addresses
      });
    } catch (error) {
      next(error);
    }
  };

export const deleteAddressController =
  async (req, res, next) => {
    try {
      await deleteAddressService(
        req.params.id
      );

      res.json({
        success: true,
        message:
          "Address deleted successfully"
      });
    } catch (error) {
      next(error);
    }
  };