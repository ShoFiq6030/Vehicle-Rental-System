import { pool } from "../../config/db";
import { VehiclePayload } from "./vehicle.types";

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

// update vehicle by id service
const updateVehicleById = async (
  vehicleId: number,
  payload: Partial<VehiclePayload>
) => {
  const existingVehicleResult = await pool.query(
    `SELECT * FROM vehicles WHERE id = $1`,
    [vehicleId]
  );
  if (existingVehicleResult.rows.length === 0) {
    throw new Error("Vehicle not found");
  }
  const existingVehicle = existingVehicleResult.rows[0];

  const updatedVehicle = {
    vehicle_name: payload.vehicle_name || existingVehicle.vehicle_name,
    type: payload.type || existingVehicle.type,
    registration_number:
      payload.registration_number || existingVehicle.registration_number,
    daily_rent_price:
      payload.daily_rent_price || existingVehicle.daily_rent_price,
    availability_status:
      payload.availability_status || existingVehicle.availability_status,
  };
  const result = await pool.query(
    `UPDATE vehicles SET vehicle_name = $1, type = $2, registration_number = $3, daily_rent_price = $4, availability_status = $5 WHERE id = $6 RETURNING *`,
    [
      updatedVehicle.vehicle_name,
      updatedVehicle.type,
      updatedVehicle.registration_number,
      updatedVehicle.daily_rent_price,
      updatedVehicle.availability_status,
      vehicleId,
    ]
  );
  return result.rows[0];
};

// delete vehicle by id service
const deleteVehicleById = async (vehicleId: number) => {
  const existingVehicleResult = await pool.query(
    `SELECT * FROM vehicles WHERE id = $1`,
    [vehicleId]
  );
  if (existingVehicleResult.rows.length === 0) {
    throw new Error("Vehicle not found");
  }
  await pool.query(`DELETE FROM vehicles WHERE id = $1`, [vehicleId]);
  return;
};

export const vehicleServices = {
  createVehicle,
  getAllVehicles,
  getVehicleById,
  updateVehicleById,
  deleteVehicleById,
};
