"use client";

import { useEffect } from "react";

export default function RegisterSW() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then(() => {
          console.log("SW berhasil didaftarkan");
        })
        .catch((err) => {
          console.log("SW gagal:", err);
        });
    }
  }, []);

  return null;
}