import { Request, Response } from "express";
import { vehicleServices } from "./vehicle.service";

// create vehicle controller

const createVehicle = async (req: Request, res: Response) => {
  try {
    const result = await vehicleServices.createVehicle(req.body);

    res.status(201).json({
      success: true,
      message: "Vehicle Created Successfully",
      data: result,
    });
  } catch (err: any) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// get all vehicle controller
const getAllVehicles = async (req: Request, res: Response) => {
  try {
    const result = await vehicleServices.getAllVehicles();

    res.status(200).json({
      success: true,
      message: "Vehicles fetched Successfully",
      data: result,
    });
  } catch (err: any) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// get vehicle by id controller
const getVehicleById = async (req: Request, res: Response) => {
  try {
    const vehicleId = Number(req.params.id);
    const result = await vehicleServices.getVehicleById(vehicleId);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Vehicle fetched Successfully",
      data: result,
    });
  } catch (err: any) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// update vehicle by id controller
const updateVehicleById = async (req: Request, res: Response) => {
  try {
    const vehicleId = Number(req.params.id);
    const existingVehicle = await vehicleServices.getVehicleById(vehicleId);
    if (!existingVehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }
    const result = await vehicleServices.updateVehicleById(vehicleId, req.body);
    res.status(200).json({
      success: true,
      message: "Vehicle updated Successfully",
      data: result,
    });

  }catch (err: any) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }}

// delete vehicle by id controller 
const deleteVehicleById = async (req: Request, res: Response) => {
  try {
    const vehicleId = Number(req.params.id);
    const existingVehicle = await vehicleServices.getVehicleById(vehicleId);
    if (!existingVehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }
    await vehicleServices.deleteVehicleById(vehicleId);
    res.status(200).json({
      success: true,
      message: "Vehicle deleted Successfully",
    });
  } catch (err: any) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}
export const vehicleControllers = {
  createVehicle,
  getAllVehicles,
  getVehicleById,
  updateVehicleById,
  deleteVehicleById
};
