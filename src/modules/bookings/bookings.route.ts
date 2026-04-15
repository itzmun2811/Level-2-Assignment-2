import { Router } from "express";
import { bookingController } from "./booking.controller";
import { auth } from "../../middleware/auth";

export const bookingRoute =Router();
bookingRoute.post('/',auth('admin','customer'),bookingController.createBooks)
bookingRoute.get('/',auth('admin','customer'),bookingController.getBooks)
bookingRoute.get('/:bookingId',auth('admin','customer'),bookingController.getSingleBook)
bookingRoute.put('/:bookingId',auth('admin','customer'),bookingController.updateBookings)
