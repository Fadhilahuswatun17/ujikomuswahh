import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../api";

export default function BukuShow() {
  const { id } = useParams();
  const [buku, setBuku] = useState(null);

  useEffect(() => {
    const fetchBuku = async () => {
      try {
        const response = await api.get(`/api/bukus/${id}`);
        setBuku(response.data.data);
      } catch (error) {
        console.error("Gagal mengambil data buku", error);
      }
    };
    fetchBuku();
  }, [id]);

  if (!buku) return <p>Loading...</p>;

  return (
    <div
      className="container mt-5 position-relative"
      style={{
        background: "linear-gradient(180deg, #e0f7fa 0%, #b2ebf2 100%)",
        borderRadius: "20px",
        padding: "40px 20px",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
        overflow: "hidden",
      }}
    >
      {/* Dekorasi elemen laut */}
      <div
        className="position-absolute"
        style={{
          top: "20px",
          left: "30px",
          fontSize: "2rem",
          opacity: "0.3",
        }}
      >
        🐚
      </div>
      <div
        className="position-absolute"
        style={{
          bottom: "20px",
          right: "30px",
          fontSize: "2rem",
          opacity: "0.3",
        }}
      >
        🪸
      </div>
      <div
        className="position-absolute"
        style={{
          bottom: "50%",
          left: "10%",
          fontSize: "1.8rem",
          opacity: "0.2",
        }}
      >
        🌊
      </div>
      <div
        className="position-absolute"
        style={{
          top: "50%",
          right: "10%",
          fontSize: "1.8rem",
          opacity: "0.2",
        }}
      >
        ⭐
      </div>

      <h2
        className="text-center fw-bold mb-4"
        style={{
          color: "#01579b",
          textShadow: "0px 1px 2px rgba(0,0,0,0.1)",
        }}
      >
        🐠 Detail Buku 🐬
      </h2>

      <div
        className="card p-4 shadow-sm border-0 rounded-4 text-center mx-auto"
        style={{
          maxWidth: "520px",
          background: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(6px)",
          border: "2px solid #81d4fa",
          boxShadow: "0 4px 10px rgba(0, 150, 200, 0.2)",
        }}
      >
        {/* Gambar buku */}
        {buku.image && (
          <div className="mb-4">
            <img
              src={buku.image}
              alt={buku.judul}
              style={{
                width: "300px",
                height: "auto",
                borderRadius: "20px",
                objectFit: "cover",
                border: "3px solid #4dd0e1",
                boxShadow: "0 4px 10px rgba(0, 150, 200, 0.3)",
              }}
              className="mb-3"
            />
          </div>
        )}

        {/* Deskripsi di bawah gambar */}
        {buku.deskripsi && (
          <p
            className="text-muted mb-4 px-3"
            style={{
              fontStyle: "italic",
              textAlign: "center",
              lineHeight: "1.6",
              color: "#0277bd",
            }}
          >
            {buku.deskripsi}
          </p>
        )}

        {/* Detail buku */}
        <div
          className="text-start mx-auto p-3 rounded-4"
          style={{
            maxWidth: "350px",
            backgroundColor: "#e1f5fe",
            border: "1.5px solid #81d4fa",
          }}
        >
          <p><strong>Judul:</strong> {buku.judul}</p>
          <p><strong>Kode Buku:</strong> {buku.kode_buku}</p>
          <p><strong>Pengarang:</strong> {buku.pengarang}</p>
          <p><strong>ISBN:</strong> {buku.isbn}</p>
          <p><strong>Penerbit:</strong> {buku.penerbit}</p>
          <p><strong>Stok:</strong> {buku.stok}</p>
          <p><strong>Kategori:</strong> {buku.kategori?.nama_kategori}</p>
        </div>

        {/* Tombol kembali */}
        <div className="text-center mt-4">
          <Link
            to="/bukus"
            className="btn px-4 py-2 rounded-pill text-white shadow"
            style={{
              background: "linear-gradient(90deg, #0288d1 0%, #4dd0e1 100%)",
              border: "none",
              fontWeight: "bold",
            }}
          >
            ⛵ Kembali
          </Link>
        </div>
      </div>

      {/* gelembung dekorasi */}
      <div
        className="position-absolute"
        style={{
          bottom: "10px",
          left: "20%",
          fontSize: "1.5rem",
          opacity: "0.25",
        }}
      >
        💦💧🫧
      </div>
    </div>
  );
}
