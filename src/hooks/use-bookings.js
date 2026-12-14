
"use client";

import { useEffect, useState } from "react";
import { BOOKING_STATUS } from "@/lib/constants/booking-status";
import {
  getLocalData,
  setLocalData,
} from "@/lib/storage/local-storage";
import { STORAGE_KEYS } from "@/lib/storage/storage.keys";
import { createNotification } from "@/features/notifications/notification.model";

export function useBookings() {
  const [bookings, setBookings] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedBookings = getLocalData(
      STORAGE_KEYS.BOOKINGS,
      []
    );

    setBookings(savedBookings);
    setIsLoaded(true);
  }, []);

  function saveNotification(notification) {
    const currentNotifications = getLocalData(
      STORAGE_KEYS.NOTIFICATIONS,
      []
    );

    const saved = setLocalData(
      STORAGE_KEYS.NOTIFICATIONS,
      [...currentNotifications, notification]
    );

    if (saved && typeof window !== "undefined") {
      window.dispatchEvent(
        new Event("sheggar-notifications-updated")
      );
    }

    return saved;
  }

  function addBooking(newBooking) {
    const currentBookings = getLocalData(
      STORAGE_KEYS.BOOKINGS,
      []
    );

    const bookingWithHistory = {
      ...newBooking,
      statusHistory: [
        {
          status: newBooking.status,
          changedAt: newBooking.createdAt || new Date().toISOString(),
        },
      ],
    };

    const updatedBookings = [
      ...currentBookings,
      bookingWithHistory,
    ];

    const saved = setLocalData(
      STORAGE_KEYS.BOOKINGS,
      updatedBookings
    );

    if (!saved) return false;

    setBookings(updatedBookings);

    saveNotification(
      createNotification({
        booking: bookingWithHistory,
        recipientRole: "OWNER",
        title: "New booking request",
        message: `A renter requested ${bookingWithHistory.carName}.`,
      })
    );

    return true;
  }

  function updateBookingStatus(bookingId, newStatus) {
    const currentBookings = getLocalData(
      STORAGE_KEYS.BOOKINGS,
      []
    );

    let changedBooking = null;

    const updatedBookings = currentBookings.map((booking) => {
      if (booking.id !== bookingId) return booking;

      if (booking.status === newStatus) return booking;

      changedBooking = booking;

      return {
        ...booking,
        status: newStatus,
        statusHistory: [
          ...(booking.statusHistory || []),
          {
            status: newStatus,
            changedAt: new Date().toISOString(),
          },
        ],
      };
    });

    if (!changedBooking) return false;

    const saved = setLocalData(
      STORAGE_KEYS.BOOKINGS,
      updatedBookings
    );

    if (!saved) return false;

    setBookings(updatedBookings);

    const notificationDetails = {
      [BOOKING_STATUS.CONFIRMED]: {
        recipientRole: "RENTER",
        title: "Booking confirmed",
        message: `Your booking for ${changedBooking.carName} has been confirmed.`,
      },
      [BOOKING_STATUS.DECLINED]: {
        recipientRole: "RENTER",
        title: "Booking declined",
        message: `Your booking for ${changedBooking.carName} has been declined.`,
      },
      [BOOKING_STATUS.CANCELLED]: {
        recipientRole: "OWNER",
        title: "Booking cancelled",
        message: `The booking for ${changedBooking.carName} has been cancelled.`,
      },
    };

    const details = notificationDetails[newStatus];

    if (details) {
      saveNotification(
        createNotification({
          booking: changedBooking,
          ...details,
        })
      );
    }

    return true;
  }

  return {
    bookings,
    addBooking,
    updateBookingStatus,
    isLoaded,
  };
}