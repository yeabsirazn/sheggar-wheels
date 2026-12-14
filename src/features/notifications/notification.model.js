export function createNotification({
  booking,
  recipientRole,
  title,
  message,
}) {
  return {
    id: `NOT-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    bookingId: booking.id,
    carName: booking.carName,
    recipientRole,
    title,
    message,
    isRead: false,
    createdAt: new Date().toISOString(),
  };
}