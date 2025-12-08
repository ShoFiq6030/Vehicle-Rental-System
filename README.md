# 🚗 Vehicle Rental System -- Backend API

A complete backend API for managing vehicles, users, and bookings for a
rental service.\
Built with **Node.js**, **Express**, **PostgreSQL**, and **TypeScript**.

------------------------------------------------------------------------

## 🌍 **Live API URL**

👉 **https://vehicle-rental-system-pink.vercel.app/**

------------------------------------------------------------------------

## 📦 **GitHub Repository**

👉 **https://github.com/ShoFiq6030/Vehicle-Rental-System.git**

------------------------------------------------------------------------

## 📚 API Documentation

👉 **https://documenter.getpostman.com/view/26622927/2sB3dQu9C7**

------------------------------------------------------------------------

# 📘 Project Overview

This backend system provides secure authentication, vehicle management,
booking management, and an automated return system for expired rentals.

It supports both **Admin** and **Customer** roles.

------------------------------------------------------------------------

# ✨ Features

### 🔐 **Authentication & Users**

-   JWT-based authentication\
-   User registration & login\
-   Role-based access (admin, customer)

### 🚘 **Vehicle Management**

-   Add / Update / Delete Vehicles\
-   List available or all vehicles\
-   Daily rent price, availability status, types (car, bike, etc.)

### 📅 **Bookings System**

-   Create bookings\
-   View bookings (admin → all, customer → own)\
-   Auto-calculate total rent price\
-   Booking statuses: `active`, `returned`, `cancelled`

### ⏱️ **Auto-Return Logic**

Automatically updates: - Booking status → **returned**\
- Vehicle status → **available**

Supports: - node-cron scheduler\
- Vercel Cron API endpoint

### 🛡️ **Security**

-   Password hashing (bcryptjs)\
-   Protected routes\
-   Global error handler

------------------------------------------------------------------------

# 🛠️ Technology Stack

### **Backend**

-   Node.js\
-   Express\
-   TypeScript\
-   PostgreSQL\
-   JSON Web Token (JWT)\
-   bcryptjs\
-   node-cron

### **Deployment**

-   Vercel

------------------------------------------------------------------------

# 📂 Folder Structure

    src/
    │── config/
    │── middleware/
    │── modules/
    │   ├── user/
    │   ├── auth/
    │   ├── vehicles/
    │   └── bookings/
    │── types/
    │── server.ts
    │── app.ts

------------------------------------------------------------------------

# ⚙️ Installation & Setup

### 1️⃣ Clone the repository

``` sh
git clone https://github.com/ShoFiq6030/Vehicle-Rental-System.git
cd Vehicle-Rental-System
```

### 2️⃣ Install dependencies

``` sh
npm install
```

### 3️⃣ Create `.env`

    PORT=5000
    DATABASE_URL=postgresql://username:password@localhost:5432/vehicledb
    JWT_SECRET=your_secret

### 4️⃣ Run in development

``` sh
npm run dev
```

### 5️⃣ Build

``` sh
npm run build
```

### 6️⃣ Run production

``` sh
node dist/server.js
```


------------------------------------------------------------------------

# 🚀 Deployment (Vercel)

`vercel.json`:

``` json
{
  "version": 2,
  "builds": [
    { "src": "src/server.ts", "use": "@vercel/node" }
  ],
  "routes": [
    { "src": "/(.*)", "dest": "src/server.ts" }
  ]
}
```

