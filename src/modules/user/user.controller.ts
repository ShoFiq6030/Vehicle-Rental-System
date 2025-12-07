import { Request, Response } from "express";
import { userServices } from "./user.service";
import { bookingControllers } from "../bookings/booking.controller";
import { bookingServices } from "../bookings/booking.service";
import { pool } from "../../config/db";

// get all user
const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await userServices.getAllUsers();
    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      length: result.length,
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

// get user by id controller
const getUser = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const userId = Number(req.params.userId);
    const reqUserId = Number(req.user.id);

    if (userId !== reqUserId && req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Forbidden: You can only access your own data",
      });
    }

    const result = await userServices.getUser(userId);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "User fetched successfully",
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

// update user controller
const updateUser = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userId = Number(req.params.userId);
    const reqUserId = Number(req.user.id);
    if (userId !== reqUserId && req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Forbidden: You can only update your own data",
      });
    }

    const existingUserResult = await userServices.getUser(userId);
    if (!existingUserResult) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const result = await userServices.updateUser(userId, req.body);
    res.status(200).json({
      success: true,
      message: "User updated successfully",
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

// delete user controller
const deleteUser = async (req: Request, res: Response) => {
  try {
    // const user = req.user;
    if (req?.user?.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Forbidden: Only admin can delete users",
      });
    }

    const userId = Number(req.params.userId);
    const existingUserResult = await userServices.getUser(userId);

    if (!existingUserResult) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    const getAllBookings = await pool.query(
      `SELECT * FROM bookings WHERE customer_id = $1`,
      [userId]
    );
    const result = getAllBookings.rows;
    // console.log(result);
    for (const booking of result) {
      if (booking.customer_id === userId && booking.status === "active") {
        res.status(400).json({
          success: false,
          message: "Cannot delete this user with existing active bookings",
        });
        return;
      }
    }

    await userServices.deleteUser(userId);
    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (err: any) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const userControllers = {
  getAllUsers,
  updateUser,
  getUser,
  deleteUser,
};
