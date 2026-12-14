export function calculateRentalDays(pickupDate, returnDate) {
  if (!pickupDate || !returnDate) {
    return 0;
  }

  const start = new Date(`${pickupDate}T00:00:00`);
  const end = new Date(`${returnDate}T00:00:00`);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    end <= start
  ) {
    return 0;
  }

  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  return Math.round(
    (end - start) / millisecondsPerDay
  );
}

export function calculateRentalPrice(dailyPrice, rentalDays) {
  if (dailyPrice <= 0 || rentalDays <= 0) {
    return 0;
  }

  return Number(dailyPrice) * rentalDays;
}