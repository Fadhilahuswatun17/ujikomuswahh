import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api";

export default function UserIndex() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const fetchData = async () => {
    try {
      const response = await api.get("/api/users");
      setUsers(response.data.data.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openModal = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedId(null);
  };

  const confirmDelete = async () => {
    try {
      await api.delete(`/api/users/${selectedId}`);
      setUsers(users.filter((u) => u.id !== selectedId));
      closeModal();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  if (loading) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  return (
    <div
      className="container mt-5 position-relative"
      style={{
        background: "linear-gradient(180deg, #e0f7fa 0%, #b2ebf2 100%)",
        borderRadius: "25px",
        padding: "40px 25px",
        boxShadow: "0 6px 20px rgba(0, 0, 0, 0.1)",
        overflow: "hidden",
      }}
    >
      {/* 🐚 Dekorasi Elemen Laut */}
      <div
        className="position-absolute"
        style={{ top: "15px", left: "30px", opacity: "0.25", fontSize: "2rem" }}
      >
        🐚
      </div>
      <div
        className="position-absolute"
        style={{ top: "50px", right: "50px", opacity: "0.3", fontSize: "2.2rem" }}
      >
        🌊
      </div>
      <div
        className="position-absolute"
        style={{ bottom: "20px", left: "40px", opacity: "0.25", fontSize: "1.8rem" }}
      >
        🪸💦
      </div>
      <div
        className="position-absolute"
        style={{ bottom: "25px", right: "60px", opacity: "0.2", fontSize: "1.8rem" }}
      >
        ⭐🐠
      </div>

      <div className="row">
        <div className="col-md-12">
          <div
            className="card border-0 rounded-4 shadow-lg"
            style={{
              background: "rgba(255, 255, 255, 0.9)",
              border: "2px solid #81d4fa",
              backdropFilter: "blur(6px)",
            }}
          >
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4
                  className="fw-bold"
                  style={{
                    color: "#01579b",
                    textShadow: "0 1px 2px rgba(0,0,0,0.1)",
                  }}
                >
                  🐬 Data Pengguna 🌊
                </h4>
                <Link
                  to="/users/create"
                  className="btn btn-sm shadow text-white rounded-pill"
                  style={{
                    background: "linear-gradient(90deg, #0288d1 0%, #26c6da 100%)",
                    border: "none",
                  }}
                >
                  ➕ Tambah User
                </Link>
              </div>

              <table
                className="table align-middle text-center shadow-sm"
                style={{
                  backgroundColor: "#e0f7fa",
                  borderRadius: "15px",
                  overflow: "hidden",
                }}
              >
                <thead
                  style={{
                    background: "linear-gradient(90deg, #4dd0e1 0%, #81d4fa 100%)",
                    color: "#01579b",
                  }}
                >
                  <tr>
                    <th>No</th>
                    <th>Nama</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length > 0 ? (
                    users.map((user, index) => (
                      <tr key={user.id}>
                        <td>{index + 1}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>
                          <span
                            className="badge"
                            style={{
                              backgroundColor:
                                user.role === "admin" ? "#0288d1" : "#4dd0e1",
                              color: "white",
                              borderRadius: "10px",
                              padding: "5px 12px",
                            }}
                          >
                            {user.role}
                          </span>
                        </td>
                        <td>
                          <Link
                            to={`/users/edit/${user.id}`}
                            className="btn btn-sm me-2 rounded-pill"
                            style={{
                              background: "#81d4fa",
                              color: "#01579b",
                              border: "none",
                            }}
                          >
                            ✏️ Edit
                          </Link>
                          <button
                            onClick={() => openModal(user.id)}
                            className="btn btn-sm text-white rounded-pill"
                            style={{
                              background: "#e57373",
                              border: "none",
                            }}
                          >
                            🗑️ Hapus
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-muted py-3">
                        Tidak ada data pengguna 🐚
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* 🌊 Modal Konfirmasi Hapus */}
      {showModal && (
        <div
          className="modal fade show"
          style={{
            display: "block",
            backgroundColor: "rgba(0,0,0,0.5)",
          }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div
              className="modal-content border-0 shadow-lg rounded-4"
              style={{
                background: "linear-gradient(180deg, #b2ebf2 0%, #e0f7fa 100%)",
                border: "2px solid #4dd0e1",
              }}
            >
              <div
                className="modal-header text-white"
                style={{
                  background: "linear-gradient(90deg, #0288d1 0%, #26c6da 100%)",
                }}
              >
                <h5 className="modal-title">🐚 Konfirmasi Hapus</h5>
                <button
                  className="btn-close btn-close-white"
                  onClick={closeModal}
                ></button>
              </div>
              <div className="modal-body text-center">
                <p className="mb-0 text-primary fw-semibold">
                  Apakah kamu yakin ingin menghapus pengguna ini? 🌊
                </p>
              </div>
              <div className="modal-footer justify-content-center">
                <button
                  className="btn text-white rounded-pill px-4"
                  onClick={closeModal}
                  style={{
                    background: "linear-gradient(90deg, #81d4fa 0%, #4dd0e1 100%)",
                    border: "none",
                  }}
                >
                  ❌ Batal
                </button>
                <button
                  className="btn text-white rounded-pill px-4"
                  onClick={confirmDelete}
                  style={{
                    background: "linear-gradient(90deg, #ef5350 0%, #e57373 100%)",
                    border: "none",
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
