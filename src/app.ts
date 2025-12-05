import express, { Request, Response } from "express";

const app = express();

app.get("/", (req: Request, res: Response) => {
  res.send("Hello From Vehicle Rental System's API!");
});

export default app;
