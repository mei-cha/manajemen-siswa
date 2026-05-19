// app/layout.tsx
import './globals.css';
import RegisterSW from "@/components/RegisterSW";
import PWAInstallButton from "@/components/PWAInstallButton";

export const metadata = {
  title: "Manajemen Siswa",
  manifest: "/manifest.json",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        //<RegisterSW />
        <PWAInstallButton />
        {children}
      </body>
    </html>
  );
}