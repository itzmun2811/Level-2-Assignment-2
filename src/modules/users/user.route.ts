import { Router } from "express";
import { userController } from "./user.controller";
import { auth } from "../../middleware/auth";

export const userRouter= Router();

userRouter.get('/',auth('admin'),userController.getUsers)
userRouter.get('/:userId',auth('admin','customer'),userController.getSingleUser)
userRouter.put('/:userId',auth('admin','customer'),userController.updateUser)
userRouter.delete('/:userId',auth('admin'),userController.deleteUser)


