import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import StatCard from "@/components/dashboard/StatCard";
import SiswaChart from "@/components/dashboard/SiswaChart";
import GenderRatioChart from "@/components/dashboard/GenderRatioChart";
import TrenPelanggaranChart from "@/components/dashboard/TrenPelanggaranChart";
import TipePelanggaranChart from "@/components/dashboard/TipePelanggaranChart";
import TingkatPelanggaranChart from "@/components/dashboard/TingkatPelanggaranChart";
import TopPelanggaranChart from "@/components/dashboard/TopPelanggaranChart";
import BirthYearDistribution from "@/components/dashboard/BirthYearDistribution";
import TestNotificationButton from "@/components/TestNotificationButton";

export default async function DashboardPage() {
  const supabase = await createClient();

      // CEK LOGIN
  const { data: { user } } = await supabase.auth.getUser();

  // FETCH GURU - perbaiki ini
  const { data: guruData, error: guruError } = await supabase
  .from("teachers")
  .select("id, nama, email");  // ← pake "nama" bukan "name"
  console.log("Guru Data:", guruData);
  console.log("Guru Error:", guruError);
  console.log("Guru Count:", guruData?.length);
      let studentsRaw: any[] = [];
      let pelanggaranRaw: any[] = [];
    
      try {
        const { data } = await supabase
          .from("students")
          .select(`birth_date, gender, classes (name)`);
    
        studentsRaw = data || [];
      } catch {}
      
      try {
        const { data } = await supabase
          .from("violations")
          .select(`
            points, level, type, date, status,
            students!violations_student_id_fkey (name)
          `);

        pelanggaranRaw = data || [];
      } catch {}

  /* ================= GENDER ================= */

  let laki = 0, perempuan = 0;

  studentsRaw.forEach((s: any) => {
    if (s.gender === "L") laki++;
    else if (s.gender === "P") perempuan++;
  });

  const genderData = [
    { name: "Laki-laki", value: laki },
    { name: "Perempuan", value: perempuan },
  ];

  /* ================= KELAS ================= */

  const { data: kelasData } = await supabase
  .from("classes")
  .select("id");

  const kelasMap: Record<string, { laki: number; perempuan: number }> = {};

  studentsRaw.forEach((s: any) => {
    const k = s?.classes?.name;
    if (!k) return;

    if (!kelasMap[k]) kelasMap[k] = { laki: 0, perempuan: 0 };

    if (s.gender === "L") kelasMap[k].laki++;
    if (s.gender === "P") kelasMap[k].perempuan++;
  });

  const siswaPerKelasData = Object.entries(kelasMap).map(([name, v]) => ({
    name,
    laki: v.laki,
    perempuan: v.perempuan,
  }));

  /* ================= BIRTH ================= */

  const birthMap: Record<number, number> = {};

  studentsRaw.forEach((s: any) => {
    if (!s.birth_date) return;
    const y = new Date(s.birth_date).getFullYear();
    birthMap[y] = (birthMap[y] || 0) + 1;
  });

  const birthYearData = Object.entries(birthMap).map(([year, count]) => ({
    year: Number(year),
    count,
  }));

  /* ================= TOP ================= */

  const topMap: Record<string, number> = {};

  pelanggaranRaw.forEach((p: any) => {
    const nama = p?.students?.name;
    if (!nama) return;
    topMap[nama] = (topMap[nama] || 0) + (Number(p.points) || 0);
  });

  const topPelanggaran = Object.entries(topMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  /* ================= TINGKAT ================= */

  type Level = "ringan" | "sedang" | "berat";

const tingkat: Record<Level, number> = {
  ringan: 0,
  sedang: 0,
  berat: 0,
};

pelanggaranRaw.forEach((p: any) => {
  const level = p.level as Level;

  if (level === "ringan" || level === "sedang" || level === "berat") {
    tingkat[level]++;
  }
});

  /* ================= TIPE ================= */

  const tipeMap: Record<string, number> = {};

  pelanggaranRaw.forEach((p: any) => {
    if (!p.type) return;
    tipeMap[p.type] = (tipeMap[p.type] || 0) + 1;
  });

  const tipeData = Object.entries(tipeMap).map(([name, count]) => ({ name, count }));

  /* ================= TREN ================= */

  const bulan = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Ags","Sep","Okt","Nov","Des"];
  const map: any = {};
  bulan.forEach(b => map[b] = { aktif: 0, selesai: 0 });

  pelanggaranRaw.forEach((p: any) => {
    if (!p.date) return;
    const m = bulan[new Date(p.date).getMonth()];
    if (p.status === "aktif") map[m].aktif++;
    if (p.status === "selesai") map[m].selesai++;
  });

  const trenData = bulan.map(b => ({
    month: b,
    aktif: map[b].aktif,
    selesai: map[b].selesai,
  }));

  /* ================= RENDER ================= */

  return (

    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
  
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "16px",
          }}
        >
        <StatCard title="Siswa Aktif" value={studentsRaw.length} icon="users" description="Total siswa" iconColor="#2563eb" iconBgColor="#eff6ff" />
        <StatCard title="Kelas"  value={kelasData?.length || 0}  icon="book"  description="Total kelas"  iconColor="#16a34a"   iconBgColor="#f0fdf4"  />
        <StatCard title="Guru Pengajar" value={guruData?.length || 0} icon="teacher" description="Guru aktif" iconColor="#ea580c" iconBgColor="#fff7ed" />
        <StatCard title="Pelanggaran" value={pelanggaranRaw.length} icon="warning" description="Total pelanggaran" iconColor="#dc2626" iconBgColor="#fef2f2" />
      </div>

      <div style={{ 
        display: "flex", 
        flexDirection: "column", 
        gap: "16px" 
      }}>
        <SiswaChart data={siswaPerKelasData} />
        <GenderRatioChart data={genderData} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <TrenPelanggaranChart data={trenData} />
        <TipePelanggaranChart data={tipeData} />

        <div style={{ display: "grid", gap: "16px" }}>
          <TingkatPelanggaranChart data={tingkat} />
          <TopPelanggaranChart data={topPelanggaran} />
          <BirthYearDistribution data={birthYearData} />
        </div>
      </div>

      <div>
      <TestNotificationButton />
      </div>

    </div>
  );
}