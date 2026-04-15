import { RequestHandler } from "express";
import { userService } from "./user.service";
import { JwtPayload } from "jsonwebtoken";


const getUsers:RequestHandler=async(req,res)=>{
    try {
   const result =await userService.getUsers();
   if(!result){
    return res.status(200).json({
  "success": true,
  "message": "No users found",
  "data": []

    })
   }
    res.status(200).json({
        "success":true,
        "message": "users retrieved successfully",
        "data":result.rows
    })
        
    } catch (error:any) {
        res.status(500).json({
            "success": false,
          "message":"users can not found",
            "error":error.message
        })
    }

}
const getSingleUser:RequestHandler=async(req,res)=>{
    try {
   const result =await userService.getSingleUser(req.params.userId as string,
    req.user as JwtPayload);
    if (!result){
        
      return res.status(404).json({
        "success": false,
        "message": "user not found",
      });
    
    }

   
   res.status(200).json({
       "success":true,
        "message": "user Retrieved successfully",
        "data":result
    })
        
    } catch (error:any) {
        res.status(500).json({
            "success": false,
          "message":"user can not found",
            "error":error.message
        })
    }

}
const updateUser:RequestHandler=async(req,res)=>{
    try {
   const result =await userService.updateUser(req.body,
    req.params.userId as string,req.user as JwtPayload
    );
    res.status(200).json({
        "success":true,
        "message": "user updated successfully",
        "data":result?.rows
    })
        
    } catch (error:any) {
        res.status(500).json({
            "success": false,
          "message":"user update failed",
            "error":error.message
        })
    }

}
const deleteUser:RequestHandler=async(req,res)=>{
    try {
   const result =await userService.deleteUser
   (req.params.userId as string);
    res.status(200).json({
        "success":true,
        "message": "User Deleted successfully",
       "data":result
    })
        
    } catch (error:any) {
        res.status(500).json({
            "success": false,
          "message":"deletion failed",
            "error":error.message
        })
    }

}
export const userController ={
 getUsers,getSingleUser,updateUser,deleteUser
}