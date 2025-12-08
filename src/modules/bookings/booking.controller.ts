import { Request, Response } from "express";
import { bookingServices } from "./booking.service";
import { vehicleServices } from "../vehicles/vehicle.service";
import { checkBookingsStatus } from "../../utils/checkBookingsStatus";

// create booking controller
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

// get all bookings (admin and user) controller
const getAllBookings = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    await checkBookingsStatus();
    const result = await bookingServices.getAllBookings(user);

    res.status(200).json({
      success: true,
      message: "Bookings fetched Successfully",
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

// update booking by id controller
const updateBookingById = async (req: Request, res: Response) => {
  try {
    const bookingId = Number(req.params.bookingId);
    const userRole = req!.user!.role;

    const result = await bookingServices.updateBookingById(
      bookingId,
      userRole,
      req.body
    );
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }
    if (req.body.status === "cancelled") {
      res.status(200).json({
        success: true,
        message: "Booking cancelled  Successfully",
        data: result,
      });
    } else {
      res.status(200).json({
        success: true,
        message: "Booking marked as returned. Vehicle is now available",
        data: result,
      });
    }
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
  getAllBookings,
  updateBookingById,
};
