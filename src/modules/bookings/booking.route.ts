import { Router } from "express";
import { bookingControllers } from "./booking.controller";

const router = Router();

// create booking
router.post("/", bookingControllers.createBooking);
// Get All Bookings 
// router.get("/", bookingControllers.getAllBookings);

export const bookingRoutes = router;
