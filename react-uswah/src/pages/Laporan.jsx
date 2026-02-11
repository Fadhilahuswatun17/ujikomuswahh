import { useState, useEffect } from "react";
import api from "../api/axios";

// Definisikan gaya untuk tema biru pastel laut yang kalem
const themeStyles = {
  mainContainer: {
    padding: "30px",
    backgroundColor: "#F0F8FF", // AliceBlue - Biru Pastel lembut
    minHeight: "100vh",
    position: "relative",
    color: "#4682B4", // Steel Blue untuk teks utama
  },
  header: {
    color: "#6495ED", // CornflowerBlue
    marginBottom: "25px",
    borderBottom: "2px solid #ADD8E6", // Light Blue
    paddingBottom: "10px",
  },
  input: {
    borderColor: "#ADD8E6", // Light Blue
    backgroundColor: "#FFFFFF",
    color: "#4682B4",
  },
  filterButton: {
    backgroundColor: "#ADD8E6", // Light Blue
    borderColor: "#ADD8E6",
    color: "#4682B4",
    fontWeight: "bold",
    transition: "background-color 0.2s",
  },
  exportPdfButton: {
    backgroundColor: "#FF6347", // Tomato/Coral
    borderColor: "#FF6347",
    color: "white",
    fontWeight: "bold",
    transition: "background-color 0.2s",
  },
  exportExcelButton: {
    backgroundColor: "#3CB371", // Medium Sea Green
    borderColor: "#3CB371",
    color: "white",
    fontWeight: "bold",
    transition: "background-color 0.2s",
  },
  table: {
    backgroundColor: "white",
    borderRadius: "8px",
    overflow: "hidden", // Agar border-radius diterapkan ke table-bordered
    boxShadow: "0 4px 10px rgba(100, 149, 237, 0.1)",
  },
  tableHeader: {
    backgroundColor: "#B0E0E6", // Powder Blue untuk header
    color: "#4682B4",
  },
  // Gaya untuk dekorasi
  decoration: {
    position: "absolute",
    fontSize: "30px",
    opacity: 0.4,
    userSelect: 'none',
    color: '#B0C4DE', // LightSteelBlue
  }
};


export default function Laporan() {
  const [laporan, setLaporan] = useState([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const fetchLaporan = async () => {
    try {
      const response = await api.get("/laporan", {
        params: { from, to },
      });

      setLaporan(response.data.data);
    } catch (error) {
      console.error("Gagal mengambil data laporan:", error);
    }
  };

  useEffect(() => {
    fetchLaporan();
  }, []);

  const exportPDF = () => {
    window.open(`http://127.0.0.1:8000/api/laporan/pdf?from=${from}&to=${to}`, "_blank");
  };

  const exportExcel = () => {
    window.open(`http://127.0.0.1:8000/api/laporan/excel?from=${from}&to=${to}`, "_blank");
  };

  const filterData = () => {
    fetchLaporan();
  };

  return (
    <div style={themeStyles.mainContainer}>
      {/* Dekorasi Tema Laut */}
      <span style={{ ...themeStyles.decoration, top: "10px", right: "20px" }}>⭐</span>
      <span style={{ ...themeStyles.decoration, bottom: "10px", left: "20px" }}>🐚</span>
      <span style={{ ...themeStyles.decoration, top: "50%", right: "10px", fontSize: "40px", opacity: 0.2 }}>🌊</span>

      <div className="container mt-5">
        <h2 style={themeStyles.header}>🌊 Laporan Peminjaman Buku</h2>

        {/* FILTER */}
        <div className="row mb-3">
          <div className="col">
            <label>Dari Tanggal</label>
            <input
              type="date"
              className="form-control"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              style={themeStyles.input}
            />
          </div>

          <div className="col">
            <label>Sampai Tanggal</label>
            <input
              type="date"
              className="form-control"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              style={themeStyles.input}
            />
          </div>

          <div className="col-auto d-flex align-items-end">
            <button 
                className="btn btn-primary" 
                onClick={filterData}
                style={themeStyles.filterButton}
            >
              Filter
            </button>
          </div>
        </div>

        {/* EXPORT */}
        <button 
            className="btn btn-danger me-2" 
            onClick={exportPDF}
            style={themeStyles.exportPdfButton}
        >
            Export PDF
        </button>
        <button 
            className="btn btn-success" 
            onClick={exportExcel}
            style={themeStyles.exportExcelButton}
        >
            Export Excel
        </button>

        {/* TABLE */}
        <table className="table mt-4 table-bordered" style={themeStyles.table}>
          <thead style={themeStyles.tableHeader}>
            <tr>
              <th>No</th>
              <th>Nama Siswa</th>
              <th>Judul Buku</th>
              <th>Tanggal Pinjam</th>
              <th>Tanggal Kembali</th>
            </tr>
          </thead>
          <tbody>
            {laporan.length > 0 ? (
              laporan.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.siswa?.nama}</td>
                  <td>{item.buku?.judul}</td>
 <td>{item.tgl_pinjam}</td>
 <td>{item.tgl_kembali}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  Tidak ada data
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}