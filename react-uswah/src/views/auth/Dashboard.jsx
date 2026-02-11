import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function Dashboard() {
const navigate = useNavigate();
const token = localStorage.getItem("token");

const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [success, setSuccess] = useState("");

const [siswaId, setSiswaId] = useState(null);
const [bukus, setBukus] = useState([]);
const [peminjamans, setPeminjamans] = useState([]);

const normalize = (res) =>
res?.data?.data?.data || res?.data?.data || res?.data || [];

// ===================== CEK LOGIN =====================
useEffect(() => {
const userData = JSON.parse(localStorage.getItem("user") || "{}");

if (!userData?.role) {
  navigate("/login");
  return;
}

setUser(userData);
setLoading(false);


}, [navigate]);

// ===================== FETCH DATA BUKU =====================
const getBuku = useCallback(async () => {
try {
const res = await api.get("/api/bukus", {
headers: { Authorization: `Bearer ${token}` },
});
setBukus(normalize(res));
} catch (err) {
setError("Gagal mengambil data buku.");
}
}, [token]);

// ===================== FETCH DATA SISWA (HANYA SISWA) =====================
useEffect(() => {
if (!user || user.role === "admin") return;


const load = async () => {
  try {
    const res = await api.get(`/api/siswas/email/${user.email}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const siswaData = res.data.data;

    if (!siswaData?.id) {
      // SISWA YANG BELUM PUNYA PROFIL
      setSiswaId(null);
      setError("Silakan lengkapi profil terlebih dahulu.");
      return;
    }

    setSiswaId(siswaData.id);
    setError("");
  } catch {
    setError("Gagal mengambil data profil siswa.");
  }
};

load();


}, [user, token]);

// ===================== FETCH RIWAYAT PEMINJAMAN (SISWA) =====================
const getPeminjaman = useCallback(
async (id) => {
try {
const res = await api.get(`/api/peminjamans/siswa/${id}`, {
headers: { Authorization: `Bearer ${token}` },
});
setPeminjamans(normalize(res));
} catch {
setError("Gagal mengambil data peminjaman.");
}
},
[token]
);

useEffect(() => {
if (user && user.role === "siswa" && siswaId) {
getPeminjaman(siswaId);
}
}, [siswaId, user, getPeminjaman]);

// ===================== AMBIL DATA BUKU BUAT SEMUA USER =====================
useEffect(() => {
if (user) getBuku();
}, [user, getBuku]);

// ===================== PINJAM BUKU (SISWA SAJA) =====================
const handlePinjam = async (buku) => {
if (user.role === "admin") return;


if (!siswaId) {
  navigate("/profil");
  return;
}

const today = new Date().toISOString().split("T")[0];

try {
  await api.post(
    "/api/peminjamans",
    {
      siswa_id: siswaId,
      buku_id: buku.id,
      tgl_pinjam: today,
      status: "dipinjam",
    },
    { headers: { Authorization: `Bearer ${token}` } }
  );

  setSuccess("Buku berhasil dipinjam!");
  getBuku();
  getPeminjaman(siswaId);
} catch {
  setError("Gagal meminjam buku.");
}


};

// ===================== LOADING =====================
if (loading || !user) {
return <p style={{ padding: 40 }}>Memuat...</p>;
}

// ===================== DASHBOARD ADMIN =====================
if (user.role === "admin") {
return ( <div className="container mt-4"> <h2>Dashboard Admin</h2> <p>Semua fitur bisa langsung digunakan tanpa mengisi profil.</p>


    {error && <div className="alert alert-danger mt-3">{error}</div>}

    <h4 className="mt-4">Data Buku</h4>
    <ul>
      {bukus.map((b) => (
        <li key={b.id}>{b.judul}</li>
      ))}
    </ul>
  </div>
);


}

// ===================== DASHBOARD SISWA =====================
return ( <div className="container mt-4"> <h2>Dashboard Siswa</h2>


  {error && <div className="alert alert-danger mt-3">{error}</div>}
  {success && <div className="alert alert-success mt-3">{success}</div>}

  <h4 className="mt-4">Katalog Buku</h4>

  <div className="row">
    {bukus.map((b) => (
      <div className="col-md-4 mt-3" key={b.id}>
        <div className="card p-3">
          <h5>{b.judul}</h5>
          <p>Stok: {b.stok}</p>
          <button
            className="btn btn-primary"
            onClick={() => handlePinjam(b)}
            disabled={!siswaId || b.stok === 0}
          >
            Pinjam
          </button>
        </div>
      </div>
    ))}
  </div>

  <h4 className="mt-5">Riwayat Peminjaman</h4>
  <ul>
    {peminjamans.map((p) => (
      <li key={p.id}>{p.buku?.judul} - {p.status}</li>
    ))}
  </ul>
</div>


);
}
