// components/Sidebar.tsx
'use client';

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, BookOpen, Settings, LogOut, X } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const menuItems = [
    { label: "Dashboard", icon: Home, href: "/" },
    { label: "Data Siswa", icon: Users, href: "/students" },
    { label: "Data Kelas", icon: BookOpen, href: "/classes" },
    { label: "Pelanggaran", icon: Settings, href: "/violation" },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>SchoolApp</span>
        {/* Tombol close cuma muncul di mobile */}
        <button className="btn-icon btn-menu" onClick={onClose}><X size={20}/></button>
      </div>

      <nav style={{ flex: 1, padding: '16px 0' }}>
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href} 
              onClick={onClose}
              className={`nav-link ${isActive ? 'active' : ''}`}
            >
              <item.icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div style={{ padding: '20px', borderTop: '1px solid var(--border-color)' }}>
        <button className="nav-link text-danger" style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer' }}>
          <LogOut size={20} /> Logout
        </button>
      </div>
    </aside>
  );
}