import pool from "../../config/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { config } from "../../config/config";


const createUser =async(payload:Record<string,any>)=>{
  const {name,email,password,phone,role} =payload;
  if (password.length < 6) {
  throw new Error("Invalid password ,must have 6 character");
}
  const hashpass= await bcrypt.hash(password,10);

const result = await pool.query(`
    INSERT INTO users(name,email,password,phone,role)
     VALUES($1,$2,$3,$4,$5) RETURNING *`,[name,email,hashpass,phone,role])
     return result;

}


const loginUser=async(payload:Record<string,any>)=>{
    const {email,password}=payload;
    const result= await pool.query(`
    SELECT * FROM users WHERE  email=$1`,[email])
    if(result.rows.length === 0){
        return null;
    } 
   const user =result.rows[0];
   const matchpass=await bcrypt.compare(password,user.password)
   if(!matchpass){
     return false;
   }
   const secret =config.jwt_secret as string;
   const token = jwt.sign({id:user.id,name:user.name,
    email:user.email,role:user.role},
    secret,
    {expiresIn:"7d"})

return{token:token,user:user}

}




export const authService={ createUser,
    loginUser
}