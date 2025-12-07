import { Router } from "express";
import { authController } from "./auth.controller";

const router = Router();

// signup
router.post("/signup", authController.createUser);

// login
router.post("/signin", authController.loginUser);



export const authRoutes = router;
