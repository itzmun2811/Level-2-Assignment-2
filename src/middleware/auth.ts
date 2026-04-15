import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken"
import { config } from "../config/config";



export const auth =(...roles:string[])=>{
    return(req:Request,res:Response,next:NextFunction)=>{
        try {
            const token = req.headers.authorization?.split(' ')[1];
        if(!token){
          return  res.status(401).json({
                message:"Unauthorized Access"
            })
        }
        const secret=config.jwt_secret;
        const decoded = jwt.verify(token as string,secret as string) as JwtPayload ;
        console.log(decoded);
        req.user =decoded ;
       if(roles.length && !roles.includes(decoded.role)){
       return res.status(403).json({
            "success":false,
            "message":"Forbidden access"
        })
       }
        next();
        } catch (error) {
          return  res.status(401).json({
                'success':'false',
                'message':'invalid token'
            })
        }

    }
 

 
}