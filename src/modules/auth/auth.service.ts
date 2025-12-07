import { pool } from "../../config/db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../../config";
import { CreateUserPayload } from "./auth.types";

// signup service
const createUser = async (payload: CreateUserPayload) => {
  const { name, role, email, password, phone } = payload;

  const hashedPass = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `INSERT INTO users(name, role, email, password,phone) VALUES($1, $2, $3, $4,$5) RETURNING *`,
    [name, role, email, hashedPass, phone]
  );

  return result.rows[0];
};

// login service
const loginUser = async (email: string, password: string) => {
  // console.log({ email });
  const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [
    email,
  ]);

  console.log({ result });
  if (result.rows.length === 0) {
    return null;
  }
  const user = result.rows[0];

  const match = await bcrypt.compare(password, user.password);

  console.log({ match, user });
  if (!match) {
    return false;
  }

  const token = jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
    },
    config.jwtSecret as string,
    {
      expiresIn: "7d",
    }
  );
  console.log({ token });

  return { token, user };
};

export const authServices = {
  loginUser,
  createUser,
};
