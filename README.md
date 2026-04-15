#  Project - Vehicle Rental System API

## Live URL

 https://level-2-assignment-2-sage-eight.vercel.app

---

## Project Overview

The **Vehicle Rental System API** is a robust backend application designed to manage vehicle rentals efficiently. It provides a complete solution for handling vehicles, users, and bookings with secure authentication and role-based access control.

This system ensures a smooth rental workflow including booking creation, cancellation, and automated return handling.

---

## Features

### Authentication & Authorization

* User registration and login
* Password hashing using **bcrypt**
* JWT-based authentication
* Role-based access control (**Admin & Customer**)

---

### Vehicle Management

* Add, update, and delete vehicles (**Admin only**)
* View all vehicles (**Public access**)
* Track availability (**available / booked**)

---

### User Management

* Admin can view all users
* Users can update their own profiles
* Role-based update and deletion rules

---

### Booking System

* Create bookings with date validation
* Automatic total price calculation
* Cancel booking (before start date only)
* Admin can mark booking as returned
* Auto-return system using **cron job**

---

###  System Automation

* Automatically marks expired bookings as **returned**
* Updates vehicle availability to **available**

---

## Technology Stack

* **Node.js**
* **TypeScript**
* **Express.js**
* **PostgreSQL**
* **bcrypt**
* **jsonwebtoken (JWT)**
* **node-cron**

---

## Project Structure

```
src/
│
├── modules/
│   ├── auth/
│   ├── users/
│   ├── vehicles/
│   └── bookings/
│
├── config/
│   └── db.ts
│   └── config.ts
│
├── middlewares/
│   └── auth.ts
│
├── jobs/
│   └── autoReturn.ts
│
├── app.ts
└── server.ts
```

✔ Follows a **modular architecture**:

* Routes
* Controllers
* Services

---

## Setup & Installation

### 1️⃣ Clone Repository

```
git clone https://github.com/itzmun2811/Level-2-Assignment-2
cd Level-2-Assignment-2
```

---

### 2️⃣ Install Dependencies

```
npm install
```

---

### 3️⃣ Configure Environment Variables

Create a `.env` file:

```
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secret_key
```

---

### 4️⃣ Run the Server

```
npm run dev
```

Server will run on:

```
http://localhost:5000
```

---

## Authentication

Include JWT token in request headers:

```
Authorization: Bearer <your_token>
```

---

## 🌍 API Base URL

```
/api/v1
```

---

## API Endpoints

### Auth

* `POST /auth/signup`
* `POST /auth/signin`

---

### Vehicles

* `GET /vehicles` (Public)
* `GET /vehicles/:vehicleId` (Public)
* `POST /vehicles` (Admin)
* `PUT /vehicles/:vehicleId` (Admin)
* `DELETE /vehicles/:vehicleId` (Admin)

---

### Bookings -(Admin & Customer)

* `POST /bookings`
* `GET /bookings`
* `GET /bookings/:bookingId`
* `PUT /bookings/:bookingId`

---

### Users

* `GET /users` (Admin)
* `GET /users/:userId` (Admin & Customer)
* `PUT /users/:userId` (Admin & Customer)
* `DELETE /users/:userId` (Admin)

---

##  Business Rules

* Booking cannot be created if vehicle is unavailable
* End date must be after start date
* Customers can only modify their own data
* Users cannot delete entities with active bookings
* Customers can cancel bookings only before start date

---

## Auto Return System (Cron Job)

A background job runs daily at midnight to:

* Find expired bookings
* Update booking status → `returned`
* Update vehicle availability → `available`

---

## 📄 License

This project is for educational purposes.
