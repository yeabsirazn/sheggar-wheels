import { BOOKING_STATUS } from "@/lib/constants/booking-status";

export function createBooking({
  car,
  renter,
  pickupDate,
  returnDate,
}) {
  const start = new Date(`${pickupDate}T00:00:00`);
  const end = new Date(`${returnDate}T00:00:00`);

  const duration = Math.ceil(
    (end - start) / (1000 * 60 * 60 * 24)
  );

  if (duration <= 0) {
    throw new Error("Return date must be after pickup date.");
  }

  return {
    id: `BK-${Date.now()}`,
    carId: car.id,
    carName: car.name,
    renter,
    pickupDate,
    returnDate,
    duration,
    dailyPrice: Number(car.price),
    totalPrice: duration * Number(car.price),
    status: BOOKING_STATUS.REQUESTED,
    createdAt: new Date().toISOString(),
  };
}