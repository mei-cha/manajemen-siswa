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
  student_id: string;
  lokasi?: string;
  deskripsi?: string;
};