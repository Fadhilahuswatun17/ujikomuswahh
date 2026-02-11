import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api";

export default function PeminjamanIndex() {
  const [peminjaman, setPeminjaman] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const fetchPeminjaman = async () => {
    try {
      const response = await api.get("/api/peminjamans");
      setPeminjaman(response.data.data.data);
      setLoading(false);
    } catch (error) {
      console.error("Gagal memuat data peminjaman:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPeminjaman();
  }, []);

  const handleOpenModal = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedId(null);
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/api/peminjamans/${selectedId}`);
      setShowModal(false);
      fetchPeminjaman();
    } catch (error) {
      console.error("Gagal menghapus data:", error);
    }
  };

  if (loading) {
    return <div className="text-center mt-5 text-sky-600">🌊 Memuat data...</div>;
  }

  return (
    <div
      className="min-vh-100 position-relative p-4"
      style={{
        background: "linear-gradient(to bottom, #dff6ff, #bde0fe, #a2d2ff)",
      }}
    >
      {/* 🌊 Elemen Dekorasi Laut */}
      <div className="position-absolute top-0 start-0 opacity-25 text-sky-400 fs-1 ms-3 mt-3">🐚</div>
      <div className="position-absolute top-0 end-0 opacity-25 text-sky-500 fs-1 me-3 mt-3">⭐</div>
      <div className="position-absolute bottom-0 start-0 opacity-25 text-sky-300 fs-1 ms-4 mb-3">🐠</div>
      <div className="position-absolute bottom-0 end-0 opacity-25 text-sky-200 fs-1 me-4 mb-3">🪸</div>
      <div className="position-absolute top-50 start-50 translate-middle opacity-10 text-sky-300 fs-1">🌊</div>

      {/* Kontainer utama */}
      <div className="container bg-white shadow-lg rounded-4 p-4 mt-3 border border-sky-200 position-relative">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold text-sky-700">📘 Data Peminjaman</h3>
          <Link
            to="/peminjamans/create"
            className="btn btn-info text-white shadow-sm rounded-pill px-4"
            style={{ backgroundColor: "#64b5f6" }}
          >
            + Tambah
          </Link>
        </div>

        <div className="table-responsive">
          <table className="table align-middle text-center border-0 shadow-sm rounded-3 overflow-hidden">
            <thead style={{ backgroundColor: "#a2d2ff", color: "#084c61" }}>
              <tr>
                <th>No</th>
                <th>Nama Siswa</th>
                <th>Judul Buku</th>
                <th>Tanggal Pinjam</th>
                <th>Tanggal Kembali</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {peminjaman.length > 0 ? (
                peminjaman.map((item, index) => (
                  <tr key={item.id} className="align-middle">
                    <td>{index + 1}</td>
                    <td>{item.siswa?.nama}</td>
                    <td>{item.buku?.judul}</td>
                    <td>{item.tgl_pinjam}</td>
                    <td>{item.tgl_kembali || "-"}</td>
                    <td>
                      <span
                        className={`badge px-3 py-2 ${
                          item.status === "dipinjam"
                            ? "bg-warning text-dark"
                            : item.status === "dikembalikan"
                            ? "bg-success"
                            : "bg-danger"
                        }`}
                        style={{ borderRadius: "20px" }}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <Link
                        to={`/peminjamans/edit/${item.id}`}
                        className="btn btn-sm btn-outline-info me-2 rounded-pill"
                      >
                        ✏️ Edit
                      </Link>
                      <button
                        onClick={() => handleOpenModal(item.id)}
                        className="btn btn-sm btn-outline-danger rounded-pill"
                      >
                        🗑️ Hapus
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center text-muted py-4">
                    Tidak ada data 📭
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 🌺 Modal Konfirmasi */}
      {showModal && (
        <div
          className="modal fade show"
          style={{
            display: "block",
            backgroundColor: "rgba(0, 0, 0, 0.4)",
          }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-4 border-0 shadow-lg">
              <div
                className="modal-header"
                style={{ backgroundColor: "#bde0fe" }}
              >
                <h5 className="modal-title text-sky-700 fw-bold">
                  ⚠️ Konfirmasi Hapus
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleCloseModal}
                ></button>
              </div>
              <div className="modal-body text-center">
                <p>Apakah kamu yakin ingin menghapus data ini?</p>
              </div>
              <div className="modal-footer justify-content-center">
                <button
                  className="btn btn-outline-secondary rounded-pill px-4"
                  onClick={handleCloseModal}
                >
                  Batal
                </button>
                <button
                  className="btn btn-danger rounded-pill px-4"
                  onClick={handleDelete}
                >
                  Hapus
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
