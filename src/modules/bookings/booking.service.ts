import { pool } from "../../config/db";
import { BookingPayload } from "./booking.type";

const createBooking = async (payload: BookingPayload) => {
  const { customer_id, vehicle_id, rent_start_date, rent_end_date } = payload;
  let status = "active";

//   get vehicle details 
  const vehicleDetails = await pool.query(
    `SELECT * FROM vehicles WHERE id = $1 AND availability_status = $2`,
    [vehicle_id, "available"]
  );
  if (vehicleDetails.rows.length === 0) {
    throw new Error("Vehicle not available for booking");
  }
  const total_price =
    ((new Date(rent_end_date).getTime() - new Date(rent_start_date).getTime()) /
      (1000 * 3600 * 24)) *
    vehicleDetails.rows[0].daily_rent_price;
  //   console.log(total_price);

  const result = await pool.query(
    `INSERT INTO bookings (customer_id, vehicle_id, rent_start_date, rent_end_date,total_price,status) VALUES ($1, $2, $3, $4,$5,$6) RETURNING *`,
    [
      customer_id,
      vehicle_id,
      rent_start_date,
      rent_end_date,
      total_price,
      status,
    ]
  );

  return {
    ...result.rows[0],
    
    vehicle: {
      vehicle_name: vehicleDetails.rows[0].vehicle_name,
      daily_rent_price: vehicleDetails.rows[0].daily_rent_price,
    },
  };
};

export const bookingServices = {
  createBooking,
};
