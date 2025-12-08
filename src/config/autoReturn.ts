import cron from "node-cron";
import { pool } from "./db";

// This runs every 5 minutes
 cron.schedule("*/5 * * * *", async () => {
  try {
    // Update bookings that ended but still active
    const result = await pool.query(`
      UPDATE bookings
      SET status = 'returned'
      WHERE status = 'active' AND rent_end_date < NOW()
      RETURNING id, vehicle_id
    `);

    // Update vehicles availability
    let booking;
    for (booking of result.rows) {
      await pool.query(
        `
        UPDATE vehicles
        SET availability_status = 'available'
        WHERE id = $1
      `,
        [booking.vehicle_id]
      );
    }

    if (result.rows.length > 0) {
      console.log(
        `${result.rows.length} bookings auto-marked as returned booking_id:${booking.id}`
      );
    }
  } catch (err) {
    console.error("Error running auto-return task:", err);
  }
});

