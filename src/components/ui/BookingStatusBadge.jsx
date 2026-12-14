import { BOOKING_STATUS } from "@/lib/constants/booking-status";

const STATUS_STYLES = {
  [BOOKING_STATUS.REQUESTED]: "bg-amber-100 text-amber-800",
  [BOOKING_STATUS.CONFIRMED]: "bg-green-100 text-green-800",
  [BOOKING_STATUS.DECLINED]: "bg-red-100 text-red-800",
  [BOOKING_STATUS.CANCELLED]: "bg-gray-200 text-gray-700",
};

export default function BookingStatusBadge({ status }) {
  return (
    <span
      className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ${
        STATUS_STYLES[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {status || "Unknown"}
    </span>
  );
}
