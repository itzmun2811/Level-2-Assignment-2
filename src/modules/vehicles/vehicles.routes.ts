import { Router } from "express";
import { vehicleController } from "./vehicles.controller";
import { auth } from "../../middleware/auth";

export const vehicleRoute=Router();
vehicleRoute.post('/',auth('admin'),vehicleController.createVehicles)
vehicleRoute.get('/',vehicleController.getVehicles)
vehicleRoute.get('/:vehicleId',vehicleController.getSingleVehicle)
vehicleRoute.put('/:vehicleId',auth('admin'),vehicleController.updateVehicle)
vehicleRoute.delete('/:vehicleId',auth('admin'),vehicleController.deleteVehicle)