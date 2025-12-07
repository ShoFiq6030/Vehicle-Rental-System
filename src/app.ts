import express, { NextFunction, Request, Response } from "express";
import initDB from "./config/db";
import { userRoutes } from "./modules/user/user.route";
import { authRoutes } from "./modules/auth/auth.routes";
import cors from "cors";
import { vehicleRoutes } from "./modules/vehicles/vehicle.route";
import { bookingRoutes } from "./modules/bookings/booking.route";

const app = express();

// parser
app.use(express.json());

app.use(cors());

// initializing DB
initDB();

//test route
app.get("/api/v1", (req: Request, res: Response) => {
  res.send("Hello From Vehicle Rental System's API!");
});
//all routes
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/vehicles", vehicleRoutes);
app.use("/api/v1/bookings", bookingRoutes);

// 404 Not Found Route (MUST be here)
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

export default app;
