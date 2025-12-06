import { Pool } from "pg";
import config from ".";

// DB
export const pool = new Pool({
  connectionString: `${config.db_connection_str}`,
});

// Initialize DB
const initDB = async () => {
  try {
    // Test connection
    await pool.query("SELECT NOW()");
    console.log("✅ Database connected successfully");

    // Users Table
    await pool.query(`
    CREATE TABLE IF NOT EXISTS users(
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      password TEXT NOT NULL,
      phone VARCHAR(20) NOT NULL,
      role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'customer')),
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);

    // Vehicles Table
    await pool.query(`
    CREATE TABLE IF NOT EXISTS vehicles(
      id SERIAL PRIMARY KEY,
      vehicle_name VARCHAR(100) NOT NULL,
      type VARCHAR(20) NOT NULL CHECK (type IN ('car', 'bike', 'van', 'suv')),
      registration_number VARCHAR(50) UNIQUE NOT NULL,
      daily_rent_price NUMERIC(10, 2) NOT NULL CHECK (daily_rent_price > 0),
      availability_status VARCHAR(20) NOT NULL CHECK (availability_status IN ('available', 'booked')),
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);

    // Bookings Table
    await pool.query(`
    CREATE TABLE IF NOT EXISTS bookings(
      id SERIAL PRIMARY KEY,
      customer_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      vehicle_id INT NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
      rent_start_date DATE NOT NULL,
      rent_end_date DATE NOT NULL,
      total_price NUMERIC(10, 2) NOT NULL CHECK (total_price > 0),
      status VARCHAR(20) NOT NULL CHECK (status IN ('active', 'cancelled', 'returned')),
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW(),
      CHECK (rent_end_date > rent_start_date)
    );
  `);
    //     await pool.query(`
    //     INSERT INTO vehicles (vehicle_name, type, registration_number, daily_rent_price, availability_status)
    // VALUES
    // ('Toyota Corolla', 'car', 'REG-1001', 2500.00, 'available'),
    // ('Honda Activa', 'bike', 'REG-2002', 700.00, 'available'),
    // ('Nissan Caravan', 'van', 'REG-3003', 3500.00, 'available'),
    // ('Hyundai Tucson', 'suv', 'REG-4004', 4500.00, 'available'),
    // ('Yamaha FZ V3', 'bike', 'REG-5005', 900.00, 'available');
    // `);
  } catch (error) {
    console.error("Failed to connect to DB:", error);
    process.exit(1); // ❌ Stop the server
  }
};

export default initDB;
