import { pool } from "../../config/db";
import bcrypt from "bcryptjs";
import { CreateUserPayload } from "../auth/auth.types";

// get all user service
const getAllUsers = async () => {
  const result = await pool.query(
    `SELECT id, name, role, email, phone FROM users`
  );
  return result.rows;
};

// get user service
const getUser = async (userId: number) => {
  const result = await pool.query(
    `SELECT id, name, role, email, phone FROM users WHERE id=$1`,
    [userId]
  );
  return result.rows[0];
};

// update user service
const updateUser = async (
  userId: number,
  payload: Partial<CreateUserPayload>
) => {
  const existingUserResult = await pool.query(
    `SELECT * FROM users WHERE id = $1`,
    [userId]
  );
  if (existingUserResult.rows.length === 0) {
    throw new Error("User not found");
  }
  const existingUser = existingUserResult.rows[0];
  const updatedUser = {
    name: payload.name || existingUser.name,
    role: payload.role || existingUser.role,
    email: payload.email || existingUser.email,
    phone: payload.phone || existingUser.phone,
  };
  const result = await pool.query(
    `UPDATE users SET name=$1, role=$2, email=$3, phone=$4 WHERE id=$5 RETURNING id, name, role, email, phone`,
    [
      updatedUser.name,
      updatedUser.role,
      updatedUser.email,
      updatedUser.phone,
      userId,
    ]
  );
  return result.rows[0];
};

// delete user service
const deleteUser = async (userId: number) => {
  const existingUserResult = await pool.query(
    `SELECT * FROM users WHERE id = $1`,
    [userId]
  );
  if (existingUserResult.rows.length === 0) {
    throw new Error("User not found");
  }
  await pool.query(`DELETE FROM users WHERE id = $1`, [userId]);
};

export const userServices = {
  getAllUsers,
  updateUser,
  getUser,
  deleteUser,
};
