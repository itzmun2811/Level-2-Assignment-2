import { RequestHandler } from "express";
import { authService } from "./auth.service";


const createUser:RequestHandler=async(req,res)=>{
try {
   const result = await authService.createUser(req.body);
   res.status(201).json({
  "success": true,
  "message": "User registered successfully",
  "data": result.rows[0]
})
    } catch (err:any) {
        res.status(500).json({
            "success":false,
            "message":"internal error",
            "error":err.message
        })
    }


}

const loginUser:RequestHandler=async(req,res)=>{
    try {
        const result =await authService.loginUser(req.body);
        res.status(200).json({
  "success": true,
  "message": "Login successful",
  "data": result
   
})
    } catch (error:any) {
        res.status(501).json({
            "success":false,
            "message":"internal error",
            "error":error.message
        })
    }

}
export const authController ={
    createUser,
    loginUser
}