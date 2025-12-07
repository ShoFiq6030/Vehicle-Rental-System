import express from "express";
import { userControllers } from "./user.controller";
import auth from "../../middleware/auth";

const router = express.Router();

router.get("/",auth("admin"), userControllers.getAllUsers);
router.get("/:userId",auth("admin"), userControllers.getUser);
router.put("/:userId",auth("admin"), userControllers.updateUser);

export const userRoutes = router;
