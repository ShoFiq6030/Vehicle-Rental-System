import { Request, Response } from "express";
import { bookingServices } from "./booking.service";
import { vehicleServices } from "../vehicles/vehicle.service";

const createBooking = async (req: Request, res: Response) => {
  try {
    const result = await bookingServices.createBooking(req.body);
    if (!result) {
      return res.status(400).json({
        success: false,
        message: "Booking could not be created",
        });
    }
    await vehicleServices.updateVehicleById(req.body.vehicle_id, {
      availability_status: "booked",
    });
    res.status(201).json({
      success: true,
      message: "Booking Created Successfully",
      data: result,
    });

    console.log(result);
  } catch (err: any) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const bookingControllers = {
  createBooking,
};
