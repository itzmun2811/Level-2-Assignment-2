import cron from "node-cron";
import pool from "../config/db"


export const systemAutoReturnJob=()=>{
    cron.schedule("0 0 * * *",async()=>{
        console.log("auto return job is running");

        const today =new Date();
        const bookings= await pool.query(`SELECT * FROM bookings WHERE 
            rent_end_date<$1 AND status='active'`,[today]);
        for(const booking of bookings.rows ){

        await pool.query(`UPDATE bookings SET status ='returned' 
            WHERE id=$1 `,booking.id);
        await pool.query(`UPDATE vehicle SET availability_status ='available'
             WHERE id=$1
            `,[booking.vehicle_id])

        }
    console.log("Auto-return job completed");
    })
}