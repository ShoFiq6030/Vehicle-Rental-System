import { Router } from "express";
import { authController } from "./auth.controller";

const router = Router();

// login
router.post("/signin", authController.loginUser);

export const authRoutes = router;
