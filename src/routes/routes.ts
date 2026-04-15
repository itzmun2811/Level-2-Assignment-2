import { Router } from "express";
import { userRouter } from "../modules/users/user.route";
import { authRoute } from "../modules/auth/auth.route";
import { vehicleRoute } from "../modules/vehicles/vehicles.routes";
import { bookingRoute } from "../modules/bookings/bookings.route";

export const routes=Router()

routes.use('/users',userRouter)
routes.use('/auth',authRoute)
routes.use('/vehicles',vehicleRoute)
routes.use('/bookings',bookingRoute)
