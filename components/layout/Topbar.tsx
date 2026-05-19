'use client';

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, Bell, User, LogOut } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface TopbarProps {
  onMenuClick: () => void;
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const pathname = usePathname();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // 🔥 USER DATA
  const [userData, setUserData] = useState<any>(null);
  const [email, setEmail] = useState("");

  // 🔥 AMBIL USER
  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
  
      if (user) {
        setEmail(user.email || "");
  
        // 🔥 ambil nama langsung dari auth metadata
        setUserData({
          nama: user.user_metadata?.nama || "User"
        });
      }
    };
  
    getUser();
  }, []);
  // 🔥 LOGOUT
  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.clear()
    window.location.href = "/login";
  };

  // Mapping judul
  const title =
    pathname === "/" ? "Dashboard" :
    pathname === "/students" ? "Data Siswa" :
    pathname === "/classes" ? "Data kelas" :
    pathname === "/violation" ? "Pelanggaran" :
    "Sistem Akademik";

  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button className="btn-icon btn-menu" onClick={onMenuClick}>
          <Menu size={24} />
        </button>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{title}</h2>
      </div>

      <div className="topbar-right">

        <button className="btn-icon" style={{ position: 'relative' }}>
          <Bell size={20} />
          <span
            style={{
              position: 'absolute',
              top: 6,
              right: 6,
              background: '#ef4444',
              width: 8,
              height: 8,
              borderRadius: '50%'
            }}
          ></span>
        </button>

        {/* 🔥 USER DROPDOWN */}
        <div style={{ position: 'relative' }}>
          <button
            className="btn-icon"
            style={{ background: '#e5e7eb', borderRadius: '50%' }}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <User size={20} color="#374151" />
          </button>

          {isDropdownOpen && (
            <div className="dropdown">
              <div className="dropdown-header">
                <div style={{ fontWeight: 600 }}>
                  {userData?.nama || "User"}
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  {email}
                </div>
              </div>

              <div
                className="dropdown-item text-danger"
                onClick={handleLogout}
              >
                <LogOut size={16} /> Keluar
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}