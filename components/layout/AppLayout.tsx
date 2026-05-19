'use client';

import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  // 🔥 DETEKSI HALAMAN AUTH
  const isAuthPage = pathname === "/login" || pathname === "/register";

  // 🔥 KALAU AUTH → LANGSUNG RENDER TANPA SIDEBAR
  if (isAuthPage) {
    return <>{children}</>;
  }

  return (
    <div className="app-container">

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 45 }}
          onClick={() => setIsSidebarOpen(false)}
          className="btn-menu"
        />
      )}

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="main-content">
        <Topbar onMenuClick={() => setIsSidebarOpen(true)} />
        <main style={{ padding: '24px' }}>
          {children}
        </main>
      </div>

    </div>
  );
}