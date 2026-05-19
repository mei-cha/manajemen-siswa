'use client';

import React from "react";
import { FileSpreadsheet, FileText } from "lucide-react";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface ExportTableProps {
  data: any[];
}

export default function ExportTable({ data }: ExportTableProps) {

  // ✅ EXPORT EXCEL
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data Pelanggaran");
    XLSX.writeFile(workbook, "Laporan_Pelanggaran.xlsx");
  };

  // ✅ EXPORT PDF
  const exportToPDF = () => {
    const doc = new jsPDF();

    doc.text("Laporan Pelanggaran Siswa", 14, 15);

    const tableColumn = ["Nama", "NIS", "Kelas", "Pelanggaran", "Poin", "Tanggal"];

    const tableRows = data.map(item => [
      item.nama_siswa,
      item.nis,
      item.kelas,
      item.jenis_pelanggaran,
      item.poin,
      item.tanggal
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });

    doc.save("Laporan_Pelanggaran.pdf");
  };

  return (
    <div className="pelanggaran-export">
      <span className="pelanggaran-export-label">Export:</span>

      <button
        className="pelanggaran-btn-excel"
        onClick={exportToExcel}
      >
        <FileSpreadsheet size={16} />
        Excel
      </button>

      <button
        className="pelanggaran-btn-pdf"
        onClick={exportToPDF}
      >
        <FileText size={16} />
        PDF
      </button>
    </div>
  );
}