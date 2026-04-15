import { RequestHandler } from "express";
import { vehiclesService } from "./vehicles.service";

const createVehicles:RequestHandler=async(req,res)=>{
    try {
   const result =await vehiclesService.createVehicles(req.body);

    res.status(201).json({
       " success":true,
        "message": "Vehicle created successfully",
        "data":result.rows
    })
        
    } catch (error:any) {
        res.status(500).json({
            "success": false,
          "message":"vehicle creation failed",
          "error":error.message
        })
    }

}
const getVehicles:RequestHandler=async(req,res)=>{
    try {
   const result =await vehiclesService.getVehicles();
   if(!result){
    return res.status(200).json({
  "success": true,
  "message": "No vehicles found",
  "data": []

    })
   }
    res.status(200).json({
        "success":true,
        "message": "Vehicles retrieved successfully",
        "data":result.rows
    })
        
    } catch (error:any) {
        res.status(500).json({
           "success": false,
          "message":"vehicles can not found",
          "error":error.message

        })
    }

}
const getSingleVehicle:RequestHandler=async(req,res)=>{
    try {
   const result =await vehiclesService.getVehiclesByID(req.params.vehicleId as string);
    if (!result){
        
      return res.status(404).json({
        "success": false,
        "message": "Vehicle not found"
        
      });
    
    }

   
   res.status(200).json({
        "success":true,
        "message": "Vehicle Retrieved successfully",
        "data":result
    })
        
    } catch (error:any) {
        res.status(500).json({
          "success": false,
          "message":"vehicle can not found",
          "error":error.message
        })
    }

}
const updateVehicle:RequestHandler=async(req,res)=>{
    try {
   const result =await vehiclesService.updateByID(req.body,
    req.params.vehicleId as string);
    res.status(200).json({
        "success":true,
        "message": "Vehicle updated successfully",
        "data":result.rows[0]
    })
        
    } catch (error:any) {
        res.status(500).json({
           "success": false,
          "message":"vehicle creation failed",
        "error":error.message
        })
    }

}
const deleteVehicle:RequestHandler=async(req,res)=>{
    try {
   const result =await vehiclesService.deleteByID
   (req.params.vehicleId as string);
    res.status(200).json({
        "success":true,
        "message": "Vehicle Deleted successfully",
       " data":result
    })
        
    } catch (error:any) {
        res.status(500).json({
            "success": false,
          "message":"vehicle deletion failed",
            "error":error.message
        })
    }

}
export const vehicleController ={
    createVehicles,getVehicles,
    getSingleVehicle,updateVehicle,deleteVehicle
}