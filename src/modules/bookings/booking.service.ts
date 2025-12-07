import { pool } from "../../config/db";
import { BookingPayload } from "./booking.type";

// create booking service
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

// get all bookings (admin and user)  service
const getAllBookings = async (user: any) => {
  console.log(user);
  let result;
  if (user.role === "admin") {
    result = await pool.query(` SELECT 
    bookings.*,
    json_build_object(
      'name', users.name,
      'email', users.email
    ) AS customer,
    json_build_object(
      'vehicle_name', vehicles.vehicle_name,
      'registration_number', vehicles.registration_number
    ) AS vehicle
  FROM bookings
  JOIN users ON bookings.customer_id = users.id
  JOIN vehicles ON bookings.vehicle_id = vehicles.id
  ORDER BY bookings.created_at DESC;
`);
  } else {
    result = await pool.query(
      `SELECT 
    bookings.*,
    json_build_object(
      'vehicle_name', vehicles.vehicle_name,
      'registration_number', vehicles.registration_number,
      'type', vehicles.type
    ) AS vehicle
  FROM bookings
  JOIN users ON bookings.customer_id = users.id
  JOIN vehicles ON bookings.vehicle_id = vehicles.id
  WHERE bookings.customer_id = $1
  ORDER BY bookings.created_at DESC;
`,
      [user.id]
    );
  }
  return result.rows;
};

// update booking by id service
const updateBookingById = async (
  bookingId: number,
  userRole: string,
  payload: { status: string }
) => {
  const existingBookingResult = await pool.query(
    `SELECT * FROM bookings WHERE id = $1`,
    [bookingId]
  );
  if (existingBookingResult.rows.length === 0) {
    throw new Error("Booking not found");
  }

  // console.log(userRole);

  if (userRole === "admin") {
    const updatedBooking = await pool.query(
      `UPDATE bookings SET status = $1 WHERE id = $2 RETURNING *
      `,
      [payload.status, bookingId]
    );
    const updateVehicleStatus = await pool.query(
      `UPDATE vehicles SET availability_status = $1 WHERE id = $2 RETURNING availability_status
      `,
      ["available", existingBookingResult.rows[0].vehicle_id]
    );

    return {
      ...updatedBooking.rows[0],
      vehicle: {
        availability_status: updateVehicleStatus.rows[0].availability_status,
      },
    };
  } else {
    const updatedBooking = await pool.query(
      `UPDATE bookings SET status = $1 WHERE id = $2 RETURNING *`,
      [payload.status, bookingId]
    );
    const updateVehicleStatus = await pool.query(
      `UPDATE vehicles SET availability_status = $1 WHERE id = $2 RETURNING availability_status
      `,
      ["available", existingBookingResult.rows[0].vehicle_id]
    );
    // console.log(updateVehicleStatus);
    return updatedBooking.rows[0];
  }
};

export const bookingServices = {
  createBooking,
  getAllBookings,
  updateBookingById,
};
