export function createReview({
  booking,
  rating,
  comment,
}) {
  return {
    id: `REV-${Date.now()}`,
    bookingId: booking.id,
    carId: booking.carId,
    carName: booking.carName,
    renterName: booking.renter?.name || "",
    rating: Number(rating),
    comment: comment.trim(),
    createdAt: new Date().toISOString(),
  };
}