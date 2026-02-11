import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// Gaya dasar untuk tema biru pastel/laut
const styles = {
  container: {
    maxWidth: "450px", // Sedikit lebih lebar
    margin: "30px auto", // Margin atas/bawah
    padding: "25px",
    borderRadius: "15px",
    backgroundColor: "#F0F8FF", // Biru muda/AliceBlue
    boxShadow: "0 4px 15px rgba(0, 50, 100, 0.2)", // Bayangan bertema laut
    fontFamily: "Arial, sans-serif",
    position: "relative", // Untuk elemen dekoratif
  },
  header: {
    textAlign: "center",
    color: "#4682B4", // Biru Steel
    marginBottom: "20px",
    borderBottom: "2px solid #ADD8E6", // Garis bawah biru muda
    paddingBottom: "10px",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    border: "1px solid #ADD8E6", // Border biru muda
    borderRadius: "8px",
    boxSizing: "border-box",
    backgroundColor: "#FFFFFF", // Latar belakang input putih
    color: "#4682B4",
  },
  button: {
    padding: "10px 20px",
    borderRadius: "20px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "background-color 0.3s",
    border: "none",
  },
  saveButton: {
    backgroundColor: "#87CEFA", // Biru Langit
    color: "white",
    marginRight: "10px",
  },
  skipButton: {
    backgroundColor: "#ADD8E6", // Biru Muda
    color: "#4682B4",
  },
  error: {
    color: "#FF6347", // Merah Tomato
    marginTop: "15px",
    textAlign: "center",
    backgroundColor: "#FFDAB9", // Persik Muda untuk latar error
    padding: "10px",
    borderRadius: "5px",
  },
  // Gaya untuk dekorasi
  decoration: {
    position: "absolute",
    fontSize: "25px",
    opacity: 0.6,
    userSelect: 'none', // Agar tidak bisa di-select
  }
};


export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ nama: "", kelas: "", alamat: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load user dari localStorage saat komponen mount
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) setUser(savedUser);
    setLoading(false);
  }, []);

  if (loading) return <p>Loading...</p>;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const token = localStorage.getItem("token");

      const res = await axios.put(
        "http://localhost:8000/api/profile",
        {
          nama: user.nama,
          kelas: user.kelas,
          alamat: user.alamat,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      // Update localStorage user
      localStorage.setItem("user", JSON.stringify(res.data.user));
      alert("Profil berhasil diperbarui!");
      navigate("/dashboard");
    } catch (err) {
      console.error(err.response);

      if (err.response?.status === 422) {
        // Validasi error dari backend
        const messages = Object.values(err.response.data.errors || {}).flat();
        setError(messages.join(", "));
      } else if (err.response?.status === 401) {
        setError("Token invalid atau sudah expired. Silakan login ulang.");
      } else {
        setError("Gagal menyimpan data.");
      }
    }
  };

  return (
    <div style={styles.container}>
      {/* Dekorasi Tema Laut */}
      <span style={{ ...styles.decoration, top: "10px", left: "10px" }} title="Kerang">🐚</span>
      <span style={{ ...styles.decoration, bottom: "15px", right: "20px" }} title="Bintang Laut">⭐</span>
      <span style={{ ...styles.decoration, top: "50px", right: "20px", fontSize: '30px', opacity: 0.4 }} title="Gelombang">🌊</span>
      
      <h2 style={styles.header}>🌊 Edit Profile (Opsional)</h2>
      
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Nama"
            value={user.nama}
            onChange={(e) => setUser({ ...user, nama: e.target.value })}
            style={styles.input} // Menggunakan gaya input baru
          />
        </div>
        <div>
          <input
            type="text"
            placeholder="Kelas"
            value={user.kelas}
            onChange={(e) => setUser({ ...user, kelas: e.target.value })}
            style={styles.input} // Menggunakan gaya input baru
          />
        </div>
        <div>
          <input
            type="text"
            placeholder="Alamat"
            value={user.alamat}
            onChange={(e) => setUser({ ...user, alamat: e.target.value })}
            style={styles.input} // Menggunakan gaya input baru
          />
        </div>

        {/* Menggunakan gaya tombol baru */}
        <button type="submit" style={{ ...styles.button, ...styles.saveButton }}>
          Simpan
        </button>

        {/* Tombol Skip */}
        <button 
          type="button" 
          onClick={() => navigate("/dashboard")} 
          style={{ ...styles.button, ...styles.skipButton }}
        >
          Skip
        </button>
      </form>

      {error && <p style={styles.error}>{error}</p>}
    </div>
  );
}