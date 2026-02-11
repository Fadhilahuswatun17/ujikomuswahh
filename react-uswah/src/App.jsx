import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import AppRoutes from "./routes";
import axios from "axios";

// Definisikan gaya untuk tema biru pastel laut yang kalem
const themeStyles = {
  // Gaya Navbar/Sidebar
  navbar: {
    width: "250px",
    minHeight: "100vh",
    // Gradien Biru Pastel Kalem
    background: "linear-gradient(180deg, #ADD8E6, #F0F8FF)", // Light Blue ke AliceBlue
    padding: "20px",
    position: "fixed",
    top: 0,
    left: 0,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    boxShadow: "4px 0 10px rgba(100, 149, 237, 0.2)", // Bayangan biru lembut
  },
  header: {
    color: "#6495ED", // CornflowerBlue
    letterSpacing: "1px",
    borderBottom: "2px solid #ADD8E6", // Garis bawah lembut
    paddingBottom: "10px",
    marginBottom: "25px",
    position: "relative",
  },
  link: {
    color: "#4682B4", // Steel Blue untuk link
    textDecoration: "none",
    transition: "color 0.2s",
  },
  logoutButton: {
    backgroundColor: "#B0C4DE", // LightSteelBlue - Tombol yang kalem
    color: "white",
    borderRadius: "15px", // Lebih bulat
    padding: "10px",
    fontWeight: "600",
  },
  avatarBorder: {
    border: "3px solid #6495ED", // Border biru cerah pada avatar
  },
  // Gaya untuk dekorasi
  decoration: {
    position: "absolute",
    fontSize: "20px",
    opacity: 0.5,
    userSelect: 'none',
    color: '#B0C4DE', // LightSteelBlue
  }
};


export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const token = localStorage.getItem("token");

  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/";

  useEffect(() => {
    if (token) {
      axios
        .get("http://127.0.0.1:8000/api/user", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => setUser(res.data))
        .catch(() => setUser(null));
    }
  }, [token]);

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://127.0.0.1:8000/api/logout",
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      localStorage.removeItem("token");
      setUser(null);
      navigate("/");
    } catch {}
  };

  return (
    <div className="d-flex">
      {!hideNavbar && (
        <div
          style={themeStyles.navbar} // Menggunakan gaya Navbar/Sidebar tema laut
          className="shadow-sm"
        >
            {/* Dekorasi Tema Laut */}
            <span style={{ ...themeStyles.decoration, top: "10px", left: "10px" }}>🐚</span>
            <span style={{ ...themeStyles.decoration, bottom: "10px", right: "10px" }}>⭐</span>

          <div>
            <h3
              className="fw-bold mb-4 text-center"
              style={themeStyles.header} // Menggunakan gaya header tema laut
            >
             🌊 Fadhilah’s Library Lab
            </h3>

            <ul className="list-unstyled">

              <li className="mb-3">
                <Link
                  to="/dashboard"
                  className="fw-semibold"
                  style={themeStyles.link} // Menggunakan gaya link tema laut
                >
                  🏠 Dashboard
                </Link>
              </li>

              {/* Hanya tampil untuk USER biasa */}
              {!user?.role || user.role !== "admin" ? (
                <>
                  <li className="mb-3">
                    <Link
                      to="/profil"
                      className="fw-semibold"
                      style={themeStyles.link} // Menggunakan gaya link tema laut
                    >
                      👤 Profil
                    </Link>
                  </li>

                  <li className="mb-3">
                    <a
                      href="/riwayat"
                      className="fw-semibold"
                      style={{ ...themeStyles.link, cursor: "pointer" }} // Menggunakan gaya link tema laut
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .getElementById("riwayat")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      📄 Riwayat Peminjaman
                    </a>
                  </li>
                </>
              ) : null}

              {user && user.role === "admin" && (
                <>
                  <li className="mb-3">
                    <Link
                      to="/siswas"
                      className="fw-semibold"
                      style={themeStyles.link} // Menggunakan gaya link tema laut
                    >
                      👥 Kelola Siswa
                    </Link>
                  </li>

                  <li className="mb-3">
                    <Link
                      to="/bukus"
                      className="fw-semibold"
                      style={themeStyles.link} // Menggunakan gaya link tema laut
                    >
                      📚 Kelola Buku
                    </Link>
                  </li>

                  <li className="mb-3">
                    <Link
                      to="/kategoris"
                      className="fw-semibold"
                      style={themeStyles.link} // Menggunakan gaya link tema laut
                    >
                      🗂 Kelola Kategori
                    </Link>
                  </li>

                  <li className="mb-3">
                    <Link
                      to="/users"
                      className="fw-semibold"
                      style={themeStyles.link} // Menggunakan gaya link tema laut
                    >
                      👤 Kelola User
                    </Link>
                  </li>

                  <li className="mb-3">
                    <Link
                      to="/peminjamans"
                      className="fw-semibold"
                      style={themeStyles.link} // Menggunakan gaya link tema laut
                    >
                      Peminjamans
                    </Link>
                  </li>

                  <li className="mb-3">
                    <Link
                      to="/laporan"
                      className="fw-semibold"
                      style={themeStyles.link} // Menggunakan gaya link tema laut
                    >
                      📊 Laporan
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="text-center mb-3">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
              alt="avatar"
              style={{
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                marginBottom: "6px",
                ...themeStyles.avatarBorder // Menambah border pada avatar
              }}
            />

            <p className="fw-semibold" style={themeStyles.link}>
              {user ? user.name : "User"}
            </p>
            
            {/* Link Home dihapus karena tidak ada di kode awal, tetapi ada di kode sebelumnya. Saya kembalikan ke kode awal. */}
            
            <button
              onClick={handleLogout}
              className="btn w-100"
              style={themeStyles.logoutButton} // Menggunakan gaya tombol logout tema laut
            >
              Logout
            </button>
          </div>
        </div>
      )}

      <div style={{ marginLeft: hideNavbar ? 0 : "250px", width: "100%" }}>
        <AppRoutes />
      </div>
    </div>
  );
}