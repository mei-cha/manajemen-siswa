'use client';

import AppLayout from "@/components/layout/AppLayout";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import {
  registerServiceWorker,
  requestNotificationPermission,
  showNotification,
} from "@/lib/notificationManager";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
  
        if (!user) {
          router.replace("/login");
          return;
        }
  
        await registerServiceWorker();
  
        const channel = supabase
          .channel("students-realtime")
  
          .on(
            "postgres_changes",
            {
              event: "INSERT",
              schema: "public",
              table: "students",
            },
  
            async (payload) => {
              await showNotification(
                "Siswa Baru",
                `${payload.new.name} ditambahkan`
              );
            }
          )
  
          .subscribe();
  
      } catch (err) {
        console.error(err);
        router.replace("/login");
      } finally {
        setCheckingAuth(false);
      }
    };
  
    checkUser();
  
    return () => {
      supabase.removeAllChannels();
    };
  }, []);

  if (checkingAuth) {
    return null;
  }

  return <AppLayout>{children}</AppLayout>;
}