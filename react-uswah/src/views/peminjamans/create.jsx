// import React hooks
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// import API
import api from "../../api";

export default function PeminjamanCreate() {
  // state data siswa dan buku
  const [siswas, setSiswas] = useState([]);
  const [bukus, setBukus] = useState([]);

  // state form
  const [siswaId, setSiswaId] = useState("");
  const [bukuId, setBukuId] = useState("");
  const [tglPinjam, setTglPinjam] = useState("");
  const [tglKembali, setTglKembali] = useState("");
  const [status, setStatus] = useState("dipinjam");

  // state error
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  // ambil data siswa dan buku dari API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resSiswa, resBuku] = await Promise.all([
          api.get("/api/siswas"),
          api.get("/api/bukus"),
        ]);

        setSiswas(resSiswa.data.data.data || resSiswa.data.data);
        setBukus(resBuku.data.data.data || resBuku.data.data);
      } catch (error) {
        console.error("Gagal memuat data:", error);
      }
    };

    fetchData();
  }, []);

  // fungsi bantu: format tanggal default
  const getToday = () => {
    const now = new Date();
    return now.toISOString().split("T")[0];
  };

  // simpan peminjaman
  const storePeminjaman = async (e) => {
    e.preventDefault();

    try {
      await api.post("/api/peminjamans", {
        siswa_id: siswaId,
        buku_id: bukuId,
        tgl_pinjam: tglPinjam,
        tgl_kembali: tglKembali,
        status: status,
      });

      alert("✅ Data peminjaman berhasil disimpan!");

      setSiswaId("");
      setBukuId("");
      setTglPinjam("");
      setTglKembali("");
      setStatus("dipinjam");

      navigate("/peminjamans");
    } catch (error) {
      console.error("API Error:", error.response);
      setErrors(error.response?.data?.errors || {});
    }
  };

  return (
    <div
      className="min-vh-100 d-flex justify-content-center align-items-center"
      style={{
        background: "linear-gradient(to bottom, #a8e6ff, #e0f7fa)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* dekorasi laut */}
      <img
        src="https://i.ibb.co/ThLZK3k/starfish.png"
        alt="bintang laut"
        style={{
          position: "absolute",
          bottom: "20px",
          left: "40px",
          width: "70px",
          opacity: 0.7,
        }}
      />
      <img
        src="https://i.ibb.co/7vB8VwM/shell.png"
        alt="kerang"
        style={{
          position: "absolute",
          top: "30px",
          right: "50px",
          width: "80px",
          opacity: 0.7,
        }}
      />
      <img
        src="https://i.ibb.co/pJ6GLQ2/wave.png"
        alt="ombak"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          opacity: 0.2,
        }}
      />

      <div
        className="card border-0 shadow-lg"
        style={{
          borderRadius: "20px",
          backgroundColor: "#ffffffcc",
          backdropFilter: "blur(6px)",
          width: "600px",
        }}
      >
        <div className="card-body p-4">
          <h4
            className="fw-bold mb-4 text-center"
            style={{ color: "#0077b6", textShadow: "1px 1px #bde0fe" }}
          >
            🌊 Tambah Peminjaman
          </h4>

          <form onSubmit={storePeminjaman}>
            {/* Nama Siswa */}
            <div className="mb-3">
              <label className="form-label fw-bold text-primary">
                Nama Siswa
              </label>
              <select
                className="form-select border-info"
                value={siswaId}
                onChange={(e) => setSiswaId(e.target.value)}
              >
                <option value="">Pilih Siswa</option>
                {siswas.map((siswa) => (
                  <option key={siswa.id} value={siswa.id}>
                    {siswa.nama}
                  </option>
                ))}
              </select>
              {errors.siswa_id && (
                <div className="alert alert-danger mt-2">
                  {errors.siswa_id[0]}
                </div>
              )}
            </div>

            {/* Judul Buku */}
            <div className="mb-3">
              <label className="form-label fw-bold text-primary">
                Judul Buku
              </label>
              <select
                className="form-select border-info"
                value={bukuId}
                onChange={(e) => setBukuId(e.target.value)}
              >
                <option value="">Pilih Buku</option>
                {bukus.map((buku) => (
                  <option key={buku.id} value={buku.id}>
                    {buku.judul}
                  </option>
                ))}
              </select>
              {errors.buku_id && (
                <div className="alert alert-danger mt-2">
                  {errors.buku_id[0]}
                </div>
              )}
            </div>

            {/* Tanggal Peminjaman */}
            <div className="mb-3">
              <label className="form-label fw-bold text-primary">
                Tanggal Peminjaman
              </label>
              <input
                type="date"
                className="form-control border-info"
                value={tglPinjam || getToday()}
                onChange={(e) => setTglPinjam(e.target.value)}
                placeholder="yyyy-mm-dd"
              />
              {errors.tgl_pinjam && (
                <div className="alert alert-danger mt-2">
                  {errors.tgl_pinjam[0]}
                </div>
              )}
            </div>

            {/* Tanggal Kembali */}
            <div className="mb-3">
              <label className="form-label fw-bold text-primary">
                Tanggal Kembali
              </label>
              <input
                type="date"
                className="form-control border-info"
                value={tglKembali}
                onChange={(e) => setTglKembali(e.target.value)}
                placeholder="yyyy-mm-dd"
              />
              {errors.tgl_kembali && (
                <div className="alert alert-danger mt-2">
                  {errors.tgl_kembali[0]}
                </div>
              )}
            </div>

            {/* Status */}
            <div className="mb-3">
              <label className="form-label fw-bold text-primary">Status</label>
              <select
                className="form-select border-info"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="dipinjam">Dipinjam</option>
                <option value="dikembalikan">Dikembalikan</option>
                <option value="terlambat">Terlambat</option>
              </select>
              {errors.status && (
                <div className="alert alert-danger mt-2">
                  {errors.status[0]}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-md w-100 text-white shadow"
              style={{
                backgroundColor: "#48cae4",
                borderRadius: "10px",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#0077b6")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#48cae4")}
            >
              Simpan 🌴
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
