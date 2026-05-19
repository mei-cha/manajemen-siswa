'use client';

import { Users, BookOpen, GraduationCap, AlertTriangle } from "lucide-react";

const iconMap: any = {
  users: Users,
  book: BookOpen,
  teacher: GraduationCap,
  warning: AlertTriangle,
};

interface Props {
  title: string;
  value: number;
  icon: string;
  description: string;
  iconColor: string;
  iconBgColor: string;
}

export default function StatCard({
  title,
  value,
  icon,
  description,
  iconColor,
  iconBgColor,
}: Props) {

  const Icon = iconMap[icon];

  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        
        <div>
          <p style={{ fontSize: 14 }}>{title}</p>
          <h2>{value}</h2>
          <p style={{ fontSize: 12 }}>{description}</p>
        </div>

        <div style={{
          background: iconBgColor,
          padding: 10,
          borderRadius: 8
        }}>
          {Icon && <Icon color={iconColor} />}
        </div>

      </div>
    </div>
  );
}