import { Router } from "express";
import { vehicleControllers } from "./vehicle.controller";
import auth from "./../../middleware/auth";

const router = Router();

router.post("/", auth("admin"), vehicleControllers.createVehicle);
router.get("/", vehicleControllers.getAllVehicles);
router.get("/:id", vehicleControllers.getVehicleById);
router.put("/:id", auth("admin"), vehicleControllers.updateVehicleById);
router.delete("/:id", auth("admin"), vehicleControllers.deleteVehicleById);

export const vehicleRoutes = router;
