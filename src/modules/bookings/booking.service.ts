import { JwtPayload } from "jsonwebtoken";
import pool from "../../config/db";
import { auth } from "../../middleware/auth";
import { validate } from "node-cron";

const createBookings=async(payload:Record<string,any>,user:JwtPayload)=>{
const {vehicle_id,rent_start_date,
    rent_end_date
}=payload;

const customer_id =user.id
 
const vehicleAvailability=await pool.query(`SELECT * FROM vehicles
     WHERE id=$1`,[vehicle_id]);
     
if(vehicleAvailability.rowCount === 0)
{throw new Error ('vehicle not found,so can not be booked')};

const vehicle=vehicleAvailability.rows[0];
const vehicleStatus=await pool.query(`UPDATE vehicles 
    SET availability_status = 'booked' WHERE id=$1`,[vehicle_id])


  const bookingStatus ="active";
  const start = new Date(rent_start_date);
  const end = new Date(rent_end_date);
  const diffTime = end.getTime() - start.getTime();
  const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const dailyPrice = vehicle.daily_rent_price;
  const total_price = days * dailyPrice;


const result= await pool.query(`INSERT INTO bookings
(customer_id,vehicle_id,rent_start_date,rent_end_date,
total_price,status) VALUES($1,$2,$3,$4,$5,$6) RETURNING *`,
    [customer_id,
  vehicle_id,
  rent_start_date,
  rent_end_date,total_price,bookingStatus]) 

  const booking=result.rows[0]
    return {...booking,
      vehicle:{ "vehicle_name": vehicle.vehicle_name,
      "daily_rent_price": vehicle.daily_rent_price}};
}

const getBookings=async(user:JwtPayload)=>{

if (user.role==='admin'){
const result = await pool.query(`
  SELECT b.id,b.customer_id,b.vehicle_id,b.rent_start_date,b.rent_end_date,
  b.total_price,b.status,
  u.name,u.email,
  v.vehicle_name,
  v.registration_number

      FROM bookings b
      JOIN users u ON u.id = b.customer_id
      JOIN vehicles v ON v.id = b.vehicle_id
      ORDER BY b.id DESC
    `);

const bookings = result.rows.map((b) => ({
  id: b.id,
  customer_id: b.customer_id,
  vehicle_id: b.vehicle_id,
  rent_start_date: b.rent_start_date,
  rent_end_date: b.rent_end_date,
  total_price: b.total_price,
  status: b.status,

  customer: {
    name: b.name,
    email: b.email,
  },

  vehicle: {
    vehicle_name: b.vehicle_name,
    registration_number: b.registration_number,
  },
}));
return bookings

    
  }

  if(user.role==='customer'){
    const result= await pool.query(`
 SELECT b.id,b.customer_id,b.vehicle_id,b.rent_start_date,b.rent_end_date,
  b.total_price,b.status,
  v.vehicle_name,
  v.registration_number,
  v.type
  
  FROM bookings b
  JOIN vehicles v ON 
  v.id = b.vehicle_id
 WHERE b.customer_id = $1
  ORDER BY b.id DESC

      `,[user.id])
const bookings = result.rows.map((b) => ({
  id: b.id,
  customer_id: b.customer_id,
  vehicle_id: b.vehicle_id,
  rent_start_date: b.rent_start_date,
  rent_end_date: b.rent_end_date,
  total_price: b.total_price,
  status: b.status,
  vehicle: {
    vehicle_name: b.vehicle_name,
    registration_number: b.registration_number,
    type:b.type
  },
}));
return bookings

  }

    } 
   
  
const getBookingByID=async(id:string,user:JwtPayload)=>{

const result=await pool.query(`SELECT * FROM bookings
         WHERE id=$1`,[id]) 

  if(result.rowCount===0){
            return null;
         }
const booking=result.rows[0];
 if (user.role === "customer" && Number(booking.customer_id) !== Number(user.id)) 
  {
    throw new Error("You can only view your own booking");
  }

  return booking;

}  
const updateBookings=async(payload:Record<string,any>,id:string,
    user:JwtPayload)=>{ 
        
     const{status}=payload;
     const result= await pool.query(`SELECT * FROM bookings
         WHERE id=$1`,[id]) 

     if(result.rowCount===0){
            return null;
          }
    const booking=result.rows[0];
    const today =new Date();
    const bookingStartDate =new Date(booking.rent_start_date);
    
   if(user.role ==='customer' ){
    if(Number(booking.customer_id) !== Number(user.id))
      { throw new Error('You can only update own bookings')}
   if (today >= bookingStartDate) 
    {throw new Error("Cannot cancel after booking has started");}
   if (status !== "cancelled") {
      throw new Error("Customer can only cancel booking");
    }
   await pool.query(
        `UPDATE vehicles SET availability_status = 'available' WHERE id = $1`,
        [booking.vehicle_id]
      );}

  let vehicleData = null;
  if (user.role === "admin") {
    if (status === "returned") {
      const vehicleResult = await pool.query(
        `UPDATE vehicles 
         SET availability_status = 'available' 
         WHERE id = $1
         RETURNING availability_status`,
        [booking.vehicle_id]
      );

      vehicleData = vehicleResult.rows[0];
    }
  }


  const updatedResult=await pool.query(`update bookings SET status=$1
       WHERE id=$2  RETURNING *`,[
    status,id])

   return {
   message:
      status === "cancelled"
        ? "Booking cancelled successfully"
        : status === "returned"
        ? "Booking marked as returned. Vehicle is now available"
        : "Booking updated successfully",

    data: status === 'cancelled'? updatedResult.rows[0]:
    { ...updatedResult.rows[0],
      vehicle:
  { availability_status: vehicleData.availability_status }
    },}
     
  };









export const bookingService ={
    createBookings,getBookings,
    getBookingByID,updateBookings
}