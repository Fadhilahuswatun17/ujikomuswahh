// KategoriIndex.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api";

export default function KategoriIndex() {
  const [kategoris, setKategoris] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  // ambil token dari localStorage
  const token = localStorage.getItem("token");

  // Ambil data kategori
  const fetchDataKategoris = async () => {
    try {
      const response = await api.get("/api/kategoris", {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });
      // sesuaikan struktur data API: data.data.data jika pake paginate
      setKategoris(response.data.data.data || response.data.data || []);
    } catch (error) {
      console.error("Gagal memuat data kategori:", error);
    }
  };

  // Jalankan saat komponen dimuat
  useEffect(() => {
    fetchDataKategoris();
  }, []);

  // Tampilkan pop-up konfirmasi hapus
  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowConfirm(true);
  };

  // Hapus data kategori
  const confirmDelete = async () => {
    try {
      await api.delete(`/api/kategoris/${selectedId}`, {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });
      setKategoris(kategoris.filter((kategori) => kategori.id !== selectedId));
    } catch (error) {
      console.error("Gagal menghapus kategori:", error);
    } finally {
      setShowConfirm(false);
      setSelectedId(null);
    }
  };

  return (
    <div
      className="container mt-5 mb-5"
      style={{
        background: "linear-gradient(180deg, #E0F7FA 0%, #EAF6FF 100%)",
        padding: "30px",
        borderRadius: "20px",
        boxShadow: "0 0 15px rgba(173, 216, 230, 0.5)",
      }}
    >
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3
          className="fw-bold"
          style={{ color: "#0288D1", display: "flex", alignItems: "center", gap: "8px" }}
        >
          🐚 Daftar Kategori Buku 🌊
        </h3>
        <Link
          to="/kategoris/create"
          className="btn btn-primary btn-sm shadow-sm"
          style={{
            backgroundColor: "#4FC3F7",
            borderColor: "#81D4FA",
            color: "#fff",
            fontWeight: "bold",
            borderRadius: "10px",
            padding: "8px 15px",
          }}
        >
          ➕ Tambah Kategori 🪸
        </Link>
      </div>

      {/* Table */}
      <div className="card border-0 rounded shadow">
        <div
          className="card-body"
          style={{
            backgroundColor: "#FFFFFF",
            border: "2px solid #B3E5FC",
            borderRadius: "15px",
          }}
        >
          <table
            className="table table-bordered table-striped align-middle text-center"
            style={{ backgroundColor: "#F0F8FF", borderColor: "#BBDEFB" }}
          >
            <thead
              style={{
                backgroundColor: "#4FC3F7",
                color: "white",
                textAlign: "center",
                fontSize: "15px",
                letterSpacing: "0.5px",
              }}
            >
              <tr>
                <th width="50">🌊</th>
                <th>Nama Kategori 🪷</th>
                <th width="200">Aksi ⚓</th>
              </tr>
            </thead>
            <tbody>
              {kategoris.length > 0 ? (
                kategoris.map((kategori, index) => (
                  <tr
                    key={kategori.id}
                    style={{
                      backgroundColor: index % 2 === 0 ? "#E1F5FE" : "#FFFFFF",
                      transition: "background-color 0.3s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#B3E5FC")}
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = index % 2 === 0 ? "#E1F5FE" : "#FFFFFF")
                    }
                  >
                    <td>{index + 1}</td>
                    <td>{kategori.nama}</td>
                    <td>
                      <Link
                        to={`/kategoris/edit/${kategori.id}`}
                        className="btn btn-sm me-2"
                        style={{
                          backgroundColor: "#81D4FA",
                          border: "none",
                          color: "#fff",
                          fontWeight: "bold",
                          borderRadius: "8px",
                        }}
                      >
                        ✏️ Edit
                      </Link>
                      <button
                        onClick={() => handleDeleteClick(kategori.id)}
                        className="btn btn-sm"
                        style={{
                          backgroundColor: "#E57373",
                          border: "none",
                          color: "#fff",
                          fontWeight: "bold",
                          borderRadius: "8px",
                        }}
                      >
                        🗑️ Hapus
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-center">
                    🐬 Belum ada data kategori.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pop-up Konfirmasi */}
      {showConfirm && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0, 0, 0, 0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-3 shadow-lg border-0" style={{ border: "2px solid #81D4FA" }}>
              <div className="modal-header" style={{ backgroundColor: "#4FC3F7", color: "white" }}>
                <h5 className="modal-title">⚠️ Konfirmasi Hapus</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowConfirm(false)}></button>
              </div>
              <div className="modal-body text-center">
                <p className="mb-0">🌊 Apakah kamu yakin ingin menghapus kategori ini?</p>
              </div>
              <div className="modal-footer justify-content-center">
                <button
                  className="btn"
                  onClick={() => setShowConfirm(false)}
                  style={{ backgroundColor: "#B3E5FC", color: "#01579B", borderRadius: "10px", fontWeight: "bold" }}
                >
                  ❌ Batal
                </button>
                <button
                  className="btn"
                  onClick={confirmDelete}
                  style={{ backgroundColor: "#E57373", color: "#fff", borderRadius: "10px", fontWeight: "bold" }}
                >
                  🗑️ Hapus
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
