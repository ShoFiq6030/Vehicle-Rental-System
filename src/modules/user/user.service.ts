import { pool } from "../../config/db";
import bcrypt from "bcryptjs";

interface CreateUserPayload {
  name: string;
  role: string;
  email: string;
  password: string;
  phone: string;
}

const createUser = async (payload: CreateUserPayload) => {
  const { name, role, email, password, phone } = payload;

  const hashedPass = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `INSERT INTO users(name, role, email, password,phone) VALUES($1, $2, $3, $4,$5) RETURNING *`,
    [name, role, email, hashedPass, phone]
  );

  return result.rows[0];
};

export const userServices = {
  createUser,
};
