"use client";

import { useEffect, useState } from "react";

export default function PWAInstallButton() {
  const [installPrompt, setInstallPrompt] = useState<any>(null);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();

      console.log("Install prompt siap");

      setInstallPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;

    installPrompt.prompt();

    const result = await installPrompt.userChoice;

    console.log(result.outcome);

    setInstallPrompt(null);
  };

  if (!installPrompt) return null;

  return (
    <button onClick={handleInstall}>
      Install App
    </button>
  );
}