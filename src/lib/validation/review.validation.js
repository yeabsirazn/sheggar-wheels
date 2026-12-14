import { BOOKING_STATUS } from "@/lib/constants/booking-status";

export function validateReview({
  booking,
  rating,
  comment,
  existingReviews = [],
}) {
  const errors = {};

  if (!booking) {
    errors.booking = "Booking not found.";
  } else if (booking.status !== BOOKING_STATUS.CONFIRMED) {
    errors.booking =
      "Only confirmed bookings can be reviewed.";
  }

  if (!Number.isInteger(Number(rating)) || Number(rating) < 1 || Number(rating) > 5) {
    errors.rating = "Please select a rating between 1 and 5.";
  }

  const trimmedComment = comment.trim();

  if (!trimmedComment) {
    errors.comment = "Please write a review.";
  } else if (trimmedComment.length < 10) {
    errors.comment = "Your review must contain at least 10 characters.";
  } else if (trimmedComment.length > 500) {
    errors.comment = "Your review cannot exceed 500 characters.";
  }

  if (
    booking &&
    existingReviews.some(
      (review) => String(review.bookingId) === String(booking.id)
    )
  ) {
    errors.duplicate = "You have already reviewed this booking.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}