export type AvailabilityStatus = "available" | "booked";

export type VehicleType = "car" | "bike" | "van" | "SUV";

export interface VehiclePayload {
  vehicle_name: string;
  type: VehicleType;
  registration_number: string;
  daily_rent_price: number;
  availability_status: AvailabilityStatus;
}
