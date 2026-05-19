export type Kelas = {
  id: string;
  nama_kelas: string;
};

export type Siswa = {
  id: string;

  // 🔥 UI FIELD (WAJIB)
  nama: string;
  nis: string;

  // 🔥 RELASI
  kelas_id: string | null;
  nama_kelas: string;

  // 🔥 OPTIONAL
  gender?: string;
  tanggal_lahir?: string;
};

export type Pelanggaran = {
  id: string;
  nama_siswa: string;
  nis: string;
  kelas: string;
  jenis_pelanggaran: string;
  tingkat: "ringan" | "sedang" | "berat";
  poin: number;
  tanggal: string;
  status: "Aktif" | "Selesai";
  lokasi?: string;
  deskripsi?: string;
  student_id?: string;
};