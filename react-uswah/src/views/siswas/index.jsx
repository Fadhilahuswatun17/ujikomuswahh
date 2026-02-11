import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api";

export default function SiswaIndex() {
  const [siswas, setSiswas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const fetchSiswas = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Silakan login terlebih dahulu!");
        setLoading(false);
        return;
      }

      const response = await api.get("/api/siswas", {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Auto detect data structure pagination/non-pagination
      const result =
        response?.data?.data?.data ??  // if API uses paginate => data.data.data
        response?.data?.data ??        // if API returns data array directly => data.data
        response?.data ??              // if response is already the array
        [];

      setSiswas(result);
    } catch (error) {
      console.error("Gagal memuat data siswa:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSiswas();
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
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Silakan login terlebih dahulu!");
        return;
      }

      await api.delete(`/api/siswas/${selectedId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      handleCloseModal();
      fetchSiswas();
    } catch (error) {
      console.error("Gagal menghapus siswa:", error);
    }
  };

  if (loading) {
    return <p className="text-center mt-5">🌊 Sedang memuat data...</p>;
  }

  return (
    <div
      className="container mt-5"
      style={{
        background: "linear-gradient(180deg, #E0F7FA 0%, #EAF6FF 100%)",
        padding: "30px",
        borderRadius: "20px",
        boxShadow: "0 0 15px rgba(173, 216, 230, 0.5)",
      }}
    >
      <div className="row justify-content-center">
        <div className="col-md-12">
          <div
            className="card border-0 rounded shadow"
            style={{
              backgroundColor: "#FFFFFF",
              border: "2px solid #B3E5FC",
            }}
          >
            <div className="card-body">
              <div className="mb-3 d-flex justify-content-between align-items-center">
                <h4
                  className="fw-bold"
                  style={{
                    color: "#0288D1",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  🌟 Daftar Siswa 🐚
                </h4>
                <Link
                  to="/siswas/create"
                  className="btn btn-primary btn-sm shadow-sm"
                  style={{
                    backgroundColor: "#4FC3F7",
                    borderColor: "#81D4FA",
                    color: "#fff",
                    fontWeight: "bold",
                    borderRadius: "10px",
                  }}
                >
                  ➕ Tambah Siswa 🪸
                </Link>
              </div>

              <table
                className="table table-bordered table-striped align-middle"
                style={{
                  backgroundColor: "#F0F8FF",
                  borderColor: "#BBDEFB",
                }}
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
                    <th>Nama 🧜‍♀️</th>
                    <th>Kelas 🐠</th>
                    <th>NIS 🪸</th>
                    <th>No HP 🐚</th>
                    <th>Email 🌤</th>
                    <th>Tempat Lahir 🌺</th>
                    <th>Tanggal Lahir 🌞</th>
                    <th>Alamat 🪷</th>
                    <th width="150">Aksi ⚓</th>
                  </tr>
                </thead>
                <tbody>
                  {siswas.length > 0 ? (
                    siswas.map((siswa, index) => (
                      <tr
                        key={siswa.id}
                        style={{
                          backgroundColor:
                            index % 2 === 0 ? "#E1F5FE" : "#FFFFFF",
                          transition: "background-color 0.3s ease",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.backgroundColor = "#B3E5FC")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.backgroundColor =
                            index % 2 === 0 ? "#E1F5FE" : "#FFFFFF")
                        }
                      >
                        <td className="text-center">{index + 1}</td>
                        <td>{siswa.nama}</td>
                        <td>{siswa.kelas}</td>
                        <td>{siswa.nis}</td>
                        <td>{siswa.no_hp}</td>
                        <td>{siswa.email}</td>
                        <td>{siswa.tempat_lahir}</td>
                        <td>{siswa.tgl_lahir}</td>
                        <td>{siswa.alamat}</td>
                        <td className="text-center">
                          <Link
                            to={`/siswas/edit/${siswa.id}`}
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
                            onClick={() => handleOpenModal(siswa.id)}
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
                      <td colSpan="10" className="text-center">
                        🐬 Belum ada data siswa.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div
          className="modal fade show"
          style={{
            display: "block",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
          }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div
              className="modal-content rounded-3 shadow-lg border-0"
              style={{
                border: "2px solid #81D4FA",
              }}
            >
              <div
                className="modal-header"
                style={{
                  backgroundColor: "#4FC3F7",
                  color: "white",
                }}
              >
                <h5 className="modal-title">⚠️ Konfirmasi Hapus</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={handleCloseModal}
                ></button>
              </div>
              <div className="modal-body text-center">
                <p className="mb-0">🌊 Apakah kamu yakin ingin menghapus data ini?</p>
              </div>
              <div className="modal-footer justify-content-center">
                <button
                  className="btn"
                  onClick={handleCloseModal}
                  style={{
                    backgroundColor: "#B3E5FC",
                    color: "#01579B",
                    borderRadius: "10px",
                  }}
                >
                  ❌ Batal
                </button>
                <button
                  className="btn"
                  onClick={handleDelete}
                  style={{
                    backgroundColor: "#E57373",
                    color: "#fff",
                    borderRadius: "10px",
                  }}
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
