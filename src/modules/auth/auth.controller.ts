import { Request, Response } from "express";
import { authServices } from "./auth.service";


// login controller 
const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const result = await authServices.loginUser(email, password);
    // console.log(result.rows[0]);
    if (result === null) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }
    if (result === false) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }
    res.status(200).json({
      success: true,
      message: "login successful",
      data: result,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// signup controller 
const createUser = async (req: Request, res: Response) => {
  try {
    const result = await authServices.createUser(req.body);
    // console.log(result);
    res.status(201).json({
      success: false,
      message: "Data Inserted Successfully",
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

export const authController = {
  loginUser,
  createUser,
};
