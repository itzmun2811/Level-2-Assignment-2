import { JwtPayload } from "jsonwebtoken";
import pool from "../../config/db";

const getUsers=async()=>{
    const result=await pool.query(`SELECT * FROM users `)
    return result;

}
const getSingleUser=async(id:string,user:JwtPayload)=>{

if (user.role === "customer" && Number(user.id) !== Number(id)) {
    throw new Error("You can see only your details");
  }
    

 const result=await pool.query(`SELECT * FROM users
         WHERE id=$1  `,[id])

         if(result.rowCount===0){
            return null;
         }
    return result.rows[0];

    

   
   

}
const updateUser=async(payload:Record<string,any>,id:string,user:JwtPayload)=>{
 const {name,email,
    phone,role}=payload;

const existingUser = await pool.query(
    `SELECT * FROM users WHERE id = $1`,
    [id]
  );

  if (existingUser.rowCount === 0) {
    throw new Error("User not found");
  }
  

   if (user.role === "customer" ) {
  
    if (Number(user.id) !== Number(id)) {
      throw new Error("You can only update your own profile");
    }

    if (role && role !== existingUser.rows[0].role) {
    throw new Error("You are not allowed to change role");
  } 
 
  }

const result=await pool.query(`update users SET name=$1,
        email=$2,
    phone=$3,role=$4
         WHERE id=$5  RETURNING *`,[name,email,phone,role
    ,id])
    return result;

}

const deleteUser=async(id:string)=>{

const isBookingExists=await pool.query(`SELECT * FROM bookings 
    WHERE customer_id=$1 AND status IN ('active')`,[id]);

  if(isBookingExists.rowCount && isBookingExists.rowCount > 0){
  throw new Error('booking activated ,can not be deleted')
}
    const result=await pool.query(`DELETE FROM users
         WHERE id=$1 RETURNING * `,[id])
if(result.rowCount===0){
            return null;
         }
    return result.rows[0];}




export const userService ={
getUsers,getSingleUser,updateUser,deleteUser
}