
"use client";

import { useEffect, useState } from "react";
import {
  getLocalData,
  setLocalData,
} from "@/lib/storage/local-storage";
import { STORAGE_KEYS } from "@/lib/storage/storage.keys";

const NOTIFICATION_EVENT = "sheggar-notifications-updated";

export function useNotifications(recipientRole = "RENTER") {
  const [notifications, setNotifications] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  function loadNotifications() {
    const allNotifications = getLocalData(
      STORAGE_KEYS.NOTIFICATIONS,
      []
    );

    const filtered = allNotifications.filter(
      (item) => item.recipientRole === recipientRole
    );

    setNotifications(filtered);
  }

  useEffect(() => {
    loadNotifications();
    setIsLoaded(true);

    function handleNotificationUpdate() {
      loadNotifications();
    }

    window.addEventListener(
      NOTIFICATION_EVENT,
      handleNotificationUpdate
    );

    window.addEventListener(
      "storage",
      handleNotificationUpdate
    );

    return () => {
      window.removeEventListener(
        NOTIFICATION_EVENT,
        handleNotificationUpdate
      );

      window.removeEventListener(
        "storage",
        handleNotificationUpdate
      );
    };
  }, [recipientRole]);

  function notifyUpdate() {
    window.dispatchEvent(new Event(NOTIFICATION_EVENT));
  }

  function markAsRead(notificationId) {
    const allNotifications = getLocalData(
      STORAGE_KEYS.NOTIFICATIONS,
      []
    );

    const updated = allNotifications.map((item) =>
      item.id === notificationId
        ? { ...item, isRead: true }
        : item
    );

    const saved = setLocalData(
      STORAGE_KEYS.NOTIFICATIONS,
      updated
    );

    if (saved) notifyUpdate();

    return saved;
  }

  function markAllAsRead() {
    const allNotifications = getLocalData(
      STORAGE_KEYS.NOTIFICATIONS,
      []
    );

    const updated = allNotifications.map((item) =>
      item.recipientRole === recipientRole
        ? { ...item, isRead: true }
        : item
    );

    const saved = setLocalData(
      STORAGE_KEYS.NOTIFICATIONS,
      updated
    );

    if (saved) notifyUpdate();

    return saved;
  }

  const unreadCount = notifications.filter(
    (item) => !item.isRead
  ).length;

  return {
    notifications,
    unreadCount,
    isLoaded,
    markAsRead,
    markAllAsRead,
    refreshNotifications: loadNotifications,
  };
}
