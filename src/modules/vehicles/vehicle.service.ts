import { pool } from "../../config/db";

type availability_status = "available" | "booked";
type car_type = "car" | "bike" | "van" | "suv";

interface VehiclePayload {
  vehicle_name: string;
  type: car_type;
  registration_number: string;
  daily_rent_price: number;
  availability_status: availability_status;
}

// create vehicle service
const createVehicle = async (payload: VehiclePayload) => {
  const {
    vehicle_name,
    type,
    registration_number,
    daily_rent_price,
    availability_status,
  } = payload;

  if (!vehicle_name || !type || !registration_number || !daily_rent_price) {
    throw new Error("All fields are required");
  }

  const result = await pool.query(
    `INSERT INTO vehicles(vehicle_name, type, registration_number, daily_rent_price,availability_status) VALUES($1, $2, $3, $4,$5) RETURNING *`,
    [
      vehicle_name,
      type,
      registration_number,
      daily_rent_price,
      availability_status,
    ]
  );
  return result.rows[0];
};

// get all vehicle service
const getAllVehicles = async () => {
  const result = await pool.query(`SELECT * FROM vehicles`);
  return result.rows;
};

// get vehicle by id service
const getVehicleById = async (vehicleId: number) => {
  const result = await pool.query(`SELECT * FROM vehicles WHERE id = $1`, [
    vehicleId,
  ]);
  return result.rows[0];
};

export const vehicleServices = {
  createVehicle,
  getAllVehicles,
  getVehicleById,
};
