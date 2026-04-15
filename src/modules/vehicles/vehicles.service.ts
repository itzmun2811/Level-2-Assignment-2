import pool from "../../config/db";

const createVehicles=async(payload:Record<string,any>)=>{
const {vehicle_name,type,registration_number,daily_rent_price,
    availability_status}=payload;
    const result= await pool.query(`INSERT INTO  vehicles
(vehicle_name,type,registration_number,daily_rent_price,
    availability_status) VALUES($1,$2,$3,$4,$5) RETURNING *`,
    [vehicle_name,type,registration_number,daily_rent_price,
    availability_status]) 
    return result;
}

const getVehicles=async()=>{
    const result=await pool.query(`SELECT * FROM vehicles `)
    return result;

}
const getVehiclesByID=async(id:string)=>{
    const result=await pool.query(`SELECT * FROM vehicles
         WHERE id=$1  `,[id])

         if(result.rowCount===0){
            return null;
         }
    return result.rows[0];

}
const updateByID=async(payload:Record<string,any>,id:string)=>{
 const {vehicle_name,type,registration_number,daily_rent_price,
    availability_status}=payload;
    const result=await pool.query(`update vehicles SET vehicle_name=$1,
        type=$2,registration_number=$3,daily_rent_price=$4,
    availability_status=$5
         WHERE id=$6  RETURNING *`,[vehicle_name,type,registration_number,daily_rent_price,
    availability_status,id])
    return result;

}

const deleteByID=async(id:string)=>{

  const isBookingExists =await pool.query(`SELECT * FROM bookings 
    WHERE vehicle_id=$1 AND status IN ('active')`,[id]);

    if(isBookingExists.rowCount && isBookingExists.rowCount > 0){
     throw new Error('booking activated ,can not be deleted')
    }
 const result=await pool.query(`DELETE FROM vehicles
         WHERE id=$1 RETURNING * `,[id])
    if(result.rowCount===0){
            return null;
         }
    return result.rows[0];
    

}




export const vehiclesService ={
    createVehicles,getVehicles,
    getVehiclesByID,updateByID,deleteByID
}