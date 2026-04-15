import { RequestHandler } from "express";
import { bookingService } from "./booking.service";
import { JwtPayload } from "jsonwebtoken";


const createBooks:RequestHandler=async(req,res)=>{
    try {
   const result =await bookingService.createBookings(req.body,req.user as JwtPayload);

    res.status(201).json({
       "success":true,
        "message": "booking created successfully",
        "data":result
    })
        
    } catch (error:any) {
        res.status(500).json({
        "success": false,
          "message":"booking creation failed",  
          "error":error.message
        })
    }

}
const getBooks:RequestHandler=async(req,res)=>{
    try {
    const user = req.user as JwtPayload
   const result =await bookingService.getBookings(user);
   if(!result){
    return res.status(200).json({
  "success": true,
  "message": "No booking found",
  "data": []

    })
   } 
   if(user.role === 'customer'){
 res.status(200).json({
        "success":true,
        "message": "Your bookings retrieved successfully",
        "data":result
    })
   }
   if(user.role === 'admin'){
 res.status(200).json({
        "success":true,
        "message": "All bookings retrieved successfully",
        "data":result
    })
   }
    
        
    } catch (error:any) {
        res.status(500).json({
            "success": false,
          "message":"bookings can not found",
            "error":error.message
        })
    }

}
const getSingleBook:RequestHandler=async(req,res)=>{
    try {
   const result =await bookingService.getBookingByID(req.params.bookingId as 
    string, req.user as JwtPayload);
    if (!result){
        
      return res.status(404).json({
       "success": false,
       "message": "booking not found",
      });
    
    }

   
   res.status(200).json({
        "success":true,
        "message":"booking Retrieved successfully",
       "data":result
    })
        
    } catch (error:any) {
        res.status(500).json({
            "success": false,
          "message":"booking not found",
            "error":error.message
        })
    }

}
const updateBookings:RequestHandler=async(req,res)=>{
    try {
  
    const result =await bookingService.updateBookings(req.body,
    req.params.bookingId as string,req.user as JwtPayload);
   
    res.status(200).json({
        "success":true,
        "message": result?.message,
        "data":result?.data
    })
        
    } catch (error:any) {
        res.status(500).json({
           "success": false,
          "message":"booking update failed",
        "error":error.message
        })
    }

}

export const bookingController ={
    createBooks,getBooks,
    getSingleBook,updateBookings
}
