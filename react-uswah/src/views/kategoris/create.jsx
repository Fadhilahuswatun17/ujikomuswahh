import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";

export default function KategoriCreate() {
  const [nama, setNama] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const storeKategori = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token"); // ambil token dari login
      const formData = new FormData();
      formData.append("nama", nama);

      await api.post("/api/kategoris", formData, {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      navigate("/kategoris");
    } catch (error) {
      if (error.response && error.response.data) {
        setErrors(error.response.data);
      }
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{
        background: "linear-gradient(135deg, #b3e5fc 0%, #81d4fa 50%, #4fc3f7 100%)",
        animation: "fadeInBg 0.6s ease-in-out",
      }}
    >
      <div
        className="card border-0 shadow-lg rounded-4 p-4"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(10px)",
          maxWidth: "480px",
          width: "100%",
          animation: "floatIn 0.6s ease-in-out",
        }}
      >
        <h3 className="fw-bold text-center mb-3" style={{ color: "#0277bd" }}>
          🌊 Tambah Kategori Buku
        </h3>
    
        <form onSubmit={storeKategori}>
          <div className="mb-4">
            <label className="form-label fw-semibold" style={{ color: "#01579b" }}>
              Nama Kategori
            </label>
            <input
              type="text"
              className={`form-control border-2 rounded-3 ${
                errors.nama ? "is-invalid" : ""
              }`}
              style={{
                borderColor: "#81d4fa",
                backgroundColor: "#e1f5fe",
                color: "#01579b",
              }}
              placeholder="Masukkan nama kategori"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />
            {errors.nama && (
              <div className="invalid-feedback">{errors.nama[0]}</div>
            )}
          </div>

          <div className="d-flex justify-content-between">
            <button
              type="button"
              onClick={() => navigate("/kategoris")}
              className="btn rounded-3 px-4 shadow-sm"
              style={{
                backgroundColor: "#b3e5fc",
                color: "#01579b",
                fontWeight: "500",
              }}
            >
              Kembali
            </button>
            <button
              type="submit"
              className="btn rounded-3 px-4 shadow-sm"
              style={{
                backgroundColor: "#0288d1",
                color: "white",
                fontWeight: "500",
              }}
            >
              Simpan
            </button>
          </div>
        </form>
      </div>

      <style>{`
        @keyframes fadeInBg {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes floatIn {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .card:hover {
          transform: translateY(-5px);
          transition: all 0.3s ease;
          box-shadow: 0 10px 25px rgba(2, 136, 209, 0.25);
        }
      `}</style>
    </div>
  );
}
