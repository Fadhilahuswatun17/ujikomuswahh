import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api";

export default function BukuIndex() {
  const [bukus, setBukus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const fetchBukus = async () => {
    try {
      const response = await api.get("/api/bukus");
      setBukus(response.data.data.data);
    } catch (error) {
      console.error("Gagal memuat data buku:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBukus();
  }, []);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await api.delete(`/api/bukus/${selectedId}`);
      setBukus(bukus.filter((buku) => buku.id !== selectedId));
    } catch (error) {
      console.error("Gagal menghapus buku:", error);
    } finally {
      setShowConfirm(false);
      setSelectedId(null);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center text-primary">
        <h5>⛵ Memuat data buku...</h5>
      </div>
    );
  }

  return (
    <div
      className="container mt-5 p-4 rounded-4 shadow-sm"
      style={{
        background: "linear-gradient(135deg, #dff6ff, #bde0fe, #a2d2ff)",
        minHeight: "100vh",
        transition: "background 0.3s ease",
      }}
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3
          className="fw-bold"
          style={{
            color: "#004e89",
            textShadow: "0 1px 2px rgba(0,0,0,0.1)",
          }}
        >
          📘 Daftar Buku
        </h3>
        <Link
          to="/bukus/create"
          className="btn shadow-sm"
          style={{
            backgroundColor: "#56cfe1",
            border: "none",
            color: "white",
            fontWeight: "600",
            borderRadius: "30px",
            padding: "10px 20px",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#4ea8de")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#56cfe1")}
        >
          + Tambah Buku
        </Link>
      </div>

      {bukus.length === 0 ? (
        <div className="text-center text-muted">
          🌊 Belum ada data buku. Tambahkan buku baru yuk!
        </div>
      ) : (
        <div className="row">
          {bukus.map((buku) => (
            <div key={buku.id} className="col-md-4 mb-4">
              <div
                className="card border-0 h-100 shadow-lg rounded-4"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  backdropFilter: "blur(5px)",
                  border: "1px solid rgba(173, 216, 230, 0.3)",
                  transition: "transform 0.2s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 16px rgba(0, 123, 255, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 3px 10px rgba(0, 0, 0, 0.1)";
                }}
              >
                {buku.image ? (
                  <img
                    src={buku.image}
                    className="card-img-top rounded-top-4"
                    alt={buku.judul}
                    style={{
                      height: "180px",
                      objectFit: "cover",
                      borderBottom: "3px solid #bde0fe",
                    }}
                  />
                ) : (
                  <div
                    className="d-flex justify-content-center align-items-center rounded-top-4"
                    style={{
                      height: "180px",
                      background:
                        "linear-gradient(135deg, #cce5ff, #e3f2fd, #bde0fe)",
                      color: "#5a5a5a",
                      fontSize: "0.9rem",
                    }}
                  >
                    🌤 Tidak ada gambar
                  </div>
                )}

                <div className="card-body">
                  <h6
                    className="fw-bold"
                    style={{ color: "#0077b6", marginBottom: "6px" }}
                  >
                    {buku.judul}
                  </h6>
                  <p className="mb-1">
                    <strong>Kode:</strong> {buku.kode_buku}
                  </p>
                  <p className="mb-1">
                    <strong>Pengarang:</strong> {buku.pengarang}
                  </p>
                  <p className="mb-1">
                    <strong>ISBN:</strong> {buku.isbn}
                  </p>
                  <p className="mb-1">
                    <strong>Kategori:</strong>{" "}
                    {buku?.kategori?.nama ?? (
                      <span className="text-muted">-</span>
                    )}
                  </p>
                  <p className="text-muted small mb-2">
                    <strong>Stok:</strong> {buku.stok}
                  </p>
                </div>

                <div className="card-footer bg-white border-0 d-flex justify-content-between px-3 pb-3">
                  <Link
                    to={`/bukus/edit/${buku.id}`}
                    className="btn btn-sm text-white"
                    style={{
                      backgroundColor: "#48bfe3",
                      borderRadius: "20px",
                      fontWeight: "600",
                    }}
                  >
                    Edit
                  </Link>
                  <Link
                    to={`/bukus/show/${buku.id}`}
                    className="btn btn-sm text-white"
                    style={{
                      backgroundColor: "#64dfdf",
                      borderRadius: "20px",
                      fontWeight: "600",
                    }}
                  >
                    Lihat
                  </Link>
                  <button
                    onClick={() => handleDeleteClick(buku.id)}
                    className="btn btn-sm text-white"
                    style={{
                      backgroundColor: "#ff758f",
                      borderRadius: "20px",
                      fontWeight: "600",
                    }}
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showConfirm && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.4)",
            backdropFilter: "blur(4px)",
            zIndex: 1050,
            animation: "fadeIn 0.3s ease-in-out",
          }}
        >
          <div
            className="rounded-4 shadow p-4 text-center"
            style={{
              width: "90%",
              maxWidth: "400px",
              background:
                "linear-gradient(135deg, #e0f7fa, #bde0fe, #caf0f8)",
              color: "#004e89",
              animation: "slideDown 0.3s ease",
            }}
          >
            <h5 className="fw-bold mb-3">⚠️ Konfirmasi Hapus</h5>
            <p className="text-muted mb-4">
              Apakah kamu yakin ingin menghapus buku ini?
            </p>
            <div className="d-flex justify-content-center gap-3">
              <button
                className="btn px-4 text-white"
                style={{ backgroundColor: "#64dfdf", borderRadius: "20px" }}
                onClick={() => setShowConfirm(false)}
              >
                Batal
              </button>
              <button
                className="btn px-4 text-white"
                style={{ backgroundColor: "#ff758f", borderRadius: "20px" }}
                onClick={confirmDelete}
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideDown {
          from { transform: translateY(-10px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
