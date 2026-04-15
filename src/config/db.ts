import {Pool} from "pg";
import { config } from "./config";

const pool=new Pool({
 connectionString:config.connection_str
})

  export const initDB =async()=>{
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY ,
        name VARCHAR(50) NOT NULL, 
        email VARCHAR(100) NOT NULL UNIQUE CHECK
         (email = LOWER(email)),
        password TEXT NOT NULL ,
        phone VARCHAR(20) NOT NULL,
        role VARCHAR(50)  NOT NULL  CHECK (role IN('admin' , 'customer' )) )`)

    await pool.query(`
      CREATE TABLE IF NOT EXISTS vehicles(
      id SERIAL PRIMARY KEY ,
      vehicle_name VARCHAR(50) NOT NULL,
      type	VARCHAR(50) CHECK (type IN ('car', 'bike', 'van' , 'SUV')),
      registration_number	VARCHAR(100) UNIQUE NOT NULL,
      daily_rent_price INT	NOT NULL CHECK (daily_rent_price > 0),
      availability_status	TEXT CHECK (availability_status IN
      ('available' , 'booked'))
      )`)

      await pool.query(`
      CREATE TABLE IF NOT EXISTS bookings(
      id SERIAL PRIMARY KEY ,
      customer_id INT REFERENCES users(id) ON DELETE CASCADE,
      vehicle_id INT REFERENCES vehicles(id) ON DELETE CASCADE,
      rent_start_date	TIMESTAMP NOT NULL DEFAULT NOW(),
      rent_end_date TIMESTAMP NOT NULL CHECK(rent_end_date > rent_start_date),
      total_price INT	NOT NULL CHECK (total_price > 0),
      status	TEXT CHECK (status IN
      ('active' , 'cancelled','returned'))
      )`)
        

  }
 


export default pool;