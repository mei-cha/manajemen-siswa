export async function registerServiceWorker() {
      if ("serviceWorker" in navigator) {
        await navigator.serviceWorker.register("/sw.js");
    
        console.log("SW registered");
      }
    }
    
    export async function requestNotificationPermission() {
      const permission = await Notification.requestPermission();
    
      if (permission !== "granted") {
        alert("Notif tidak diizinkan");
      }
    }
    
    export async function showNotification(
      title: string,
      body: string
    ) {
      const registration = await navigator.serviceWorker.ready;
    
      registration.showNotification(title, {
        body,
        icon: "/logo-1.png",
      });
    }