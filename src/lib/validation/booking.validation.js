
import { BOOKING_STATUS } from "@/lib/constants/booking-status";

export function validateBooking({
  car,
  pickupDate,
  returnDate,
  existingBookings = [],
}) {
  const errors = {};

  if (!car || car.id == null || car.price == null) {
    errors.car = "Please select a valid car.";
  }

  if (!pickupDate) {
    errors.pickupDate = "Please select a pickup date.";
  }

  if (!returnDate) {
    errors.returnDate = "Please select a return date.";
  }

  if (pickupDate && returnDate) {
    const start = new Date(`${pickupDate}T00:00:00`);
    const end = new Date(`${returnDate}T00:00:00`);

    if (Number.isNaN(start.getTime())) {
      errors.pickupDate = "Invalid pickup date.";
    }

    if (Number.isNaN(end.getTime())) {
      errors.returnDate = "Invalid return date.";
    }

    if (
      !Number.isNaN(start.getTime()) &&
      !Number.isNaN(end.getTime())
    ) {
      if (start < new Date(new Date().toDateString())) {
        errors.pickupDate = "Pickup date cannot be in the past.";
      }

      if (end <= start) {
        errors.returnDate =
          "Return date must be after pickup date.";
      }

      // Check availability only when the dates are valid.
      if (
        car &&
        car.id != null &&
        end > start &&
        start >= new Date(new Date().toDateString())
      ) {
        const hasConflict = existingBookings.some((booking) => {
          const sameCar =
            String(booking.carId) === String(car.id);

          const isConfirmed =
            booking.status === BOOKING_STATUS.CONFIRMED;

          if (!sameCar || !isConfirmed) {
            return false;
          }

          const bookedStart = new Date(
            `${booking.pickupDate}T00:00:00`
          );

          const bookedEnd = new Date(
            `${booking.returnDate}T00:00:00`
          );

          if (
            Number.isNaN(bookedStart.getTime()) ||
            Number.isNaN(bookedEnd.getTime())
          ) {
            return false;
          }

          // Overlap detection.
          return start < bookedEnd && end > bookedStart;
        });

        if (hasConflict) {
          errors.availability =
            "This car is already confirmed for some or all of your selected dates. Please choose different dates.";
        }
      }
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
