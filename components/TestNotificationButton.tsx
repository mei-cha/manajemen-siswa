"use client";

import {
  requestNotificationPermission,
  showNotification,
} from "@/lib/notificationManager";

export default function TestNotificationButton() {
  return (
    <div>
      <button
        onClick={async () => {
          await requestNotificationPermission();
        }}
      >
        Aktifkan Notif
      </button>

      <button
        onClick={async () => {
          await showNotification(
            "Tes Notif",
            "Berhasil 🔥"
          );
        }}
      >
        Test Notif
      </button>
    </div>
  );
}