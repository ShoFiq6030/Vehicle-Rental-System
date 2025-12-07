import { Router } from "express";
import { bookingControllers } from "./booking.controller";
import auth from "../../middleware/auth";

const router = Router();

// create booking
router.post("/", auth(), bookingControllers.createBooking);
// Get All Bookings
router.get("/", auth(), bookingControllers.getAllBookings);

export const bookingRoutes = router;
