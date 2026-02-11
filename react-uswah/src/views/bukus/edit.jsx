// import hooks
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

// import API
import api from '../../api';

export default function BukuEdit() {

  // state data buku
  const [image, setImage] = useState(null);
  const [kodeBuku, setKodeBuku] = useState('');
  const [judul, setJudul] = useState('');
  const [pengarang, setPengarang] = useState('');
  const [isbn, setIsbn] = useState('');
  const [penerbit, setPenerbit] = useState('');
  const [stok, setStok] = useState('');
  const [kategoriId, setKategoriId] = useState('');
  const [kategoris, setKategoris] = useState([]);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const { id } = useParams();

  const fetchKategoris = async () => {
    try {
      const response = await api.get('/api/kategoris');
      setKategoris(response.data.data.data || response.data.data);
    } catch (error) {
      console.error('Gagal memuat kategori:', error);
    }
  };

  const fetchBukuDetail = async () => {
    try {
      const response = await api.get(`/api/bukus/${id}`);
      const buku = response.data.data;
      setKodeBuku(buku.kode_buku);
      setJudul(buku.judul);
      setPengarang(buku.pengarang);
      setIsbn(buku.isbn || '');
      setPenerbit(buku.penerbit);
      setStok(buku.stok);
      setKategoriId(buku.kategori_id);
    } catch (error) {
      console.error('Gagal memuat detail buku:', error);
    }
  };

  useEffect(() => {
    fetchBukuDetail();
    fetchKategoris();
  }, []);

  const updateBuku = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    if (image) formData.append('image', image);
    formData.append('kode_buku', kodeBuku);
    formData.append('judul', judul);
    formData.append('pengarang', pengarang);
    formData.append('isbn', isbn);
    formData.append('penerbit', penerbit);
    formData.append('stok', stok);
    formData.append('kategori_id', kategoriId);
    formData.append('_method', 'PUT');

    try {
      await api.post(`/api/bukus/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate('/bukus');
    } catch (error) {
      if (error.response && error.response.data) {
        setErrors(error.response.data);
      }
    }
  };

  return (
    <div
      className="container mt-5 py-5 rounded-4 shadow-sm"
      style={{
        background: 'linear-gradient(135deg, #dff6ff, #bde0fe, #a2d2ff)',
        minHeight: '100vh',
      }}
    >
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div
            className="card border-0 rounded-4 shadow-lg"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(5px)',
              border: '1px solid rgba(173, 216, 230, 0.3)',
              boxShadow: '0 8px 20px rgba(0, 123, 255, 0.15)',
            }}
          >
            <div className="card-body p-5">
              <h4
                className="fw-bold mb-4 text-center"
                style={{
                  color: '#004e89',
                  textShadow: '0 1px 2px rgba(0,0,0,0.1)',
                }}
              >
                🌊 Edit Buku
              </h4>

              <form onSubmit={updateBuku}>

                {/* Image */}
                <div className="mb-3">
                  <label className="form-label fw-bold text-primary">Gambar Buku (Opsional)</label>
                  <input
                    type="file"
                    className="form-control rounded-3 border-info"
                    onChange={(e) => setImage(e.target.files[0])}
                    style={{ backgroundColor: '#e3f2fd' }}
                  />
                  {errors.image && <div className="alert alert-danger mt-2">{errors.image[0]}</div>}
                </div>

                {/* Kode Buku */}
                <div className="mb-3">
                  <label className="form-label fw-bold text-primary">Kode Buku</label>
                  <input
                    type="text"
                    className="form-control rounded-3 border-info"
                    value={kodeBuku}
                    onChange={(e) => setKodeBuku(e.target.value)}
                    style={{ backgroundColor: '#e3f2fd' }}
                  />
                  {errors.kode_buku && <div className="alert alert-danger mt-2">{errors.kode_buku[0]}</div>}
                </div>

                {/* Judul */}
                <div className="mb-3">
                  <label className="form-label fw-bold text-primary">Judul Buku</label>
                  <input
                    type="text"
                    className="form-control rounded-3 border-info"
                    value={judul}
                    onChange={(e) => setJudul(e.target.value)}
                    style={{ backgroundColor: '#e3f2fd' }}
                  />
                  {errors.judul && <div className="alert alert-danger mt-2">{errors.judul[0]}</div>}
                </div>

                {/* Pengarang */}
                <div className="mb-3">
                  <label className="form-label fw-bold text-primary">Pengarang</label>
                  <input
                    type="text"
                    className="form-control rounded-3 border-info"
                    value={pengarang}
                    onChange={(e) => setPengarang(e.target.value)}
                    style={{ backgroundColor: '#e3f2fd' }}
                  />
                  {errors.pengarang && <div className="alert alert-danger mt-2">{errors.pengarang[0]}</div>}
                </div>

                {/* ISBN */}
                <div className="mb-3">
                  <label className="form-label fw-bold text-primary">ISBN</label>
                  <input
                    type="text"
                    className="form-control rounded-3 border-info"
                    value={isbn}
                    onChange={(e) => setIsbn(e.target.value)}
                    style={{ backgroundColor: '#e3f2fd' }}
                  />
                  {errors.isbn && <div className="alert alert-danger mt-2">{errors.isbn[0]}</div>}
                </div>

                {/* Penerbit */}
                <div className="mb-3">
                  <label className="form-label fw-bold text-primary">Penerbit</label>
                  <input
                    type="text"
                    className="form-control rounded-3 border-info"
                    value={penerbit}
                    onChange={(e) => setPenerbit(e.target.value)}
                    style={{ backgroundColor: '#e3f2fd' }}
                  />
                  {errors.penerbit && <div className="alert alert-danger mt-2">{errors.penerbit[0]}</div>}
                </div>

                {/* Stok */}
                <div className="mb-3">
                  <label className="form-label fw-bold text-primary">Stok</label>
                  <input
                    type="number"
                    className="form-control rounded-3 border-info"
                    value={stok}
                    onChange={(e) => setStok(e.target.value)}
                    style={{ backgroundColor: '#e3f2fd' }}
                  />
                  {errors.stok && <div className="alert alert-danger mt-2">{errors.stok[0]}</div>}
                </div>

                {/* Kategori */}
                <div className="mb-4">
                  <label className="form-label fw-bold text-primary">Kategori Buku</label>
                  <select
                    className="form-select rounded-3 border-info"
                    value={kategoriId}
                    onChange={(e) => setKategoriId(e.target.value)}
                    style={{ backgroundColor: '#e3f2fd' }}
                  >
                    <option value="">🌤 Pilih Kategori</option>
                    {kategoris.map((kategori) => (
                      <option key={kategori.id} value={kategori.id}>
                        {kategori.nama || kategori.nama_kategori}
                      </option>
                    ))}
                  </select>
                  {errors.kategori_id && <div className="alert alert-danger mt-2">{errors.kategori_id[0]}</div>}
                </div>

                <button
                  type="submit"
                  className="btn btn-lg w-100 text-white shadow"
                  style={{
                    background: 'linear-gradient(135deg, #48bfe3, #64dfdf)',
                    border: 'none',
                    borderRadius: '30px',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseOver={(e) => e.target.style.background = 'linear-gradient(135deg, #4ea8de, #56cfe1)'}
                  onMouseOut={(e) => e.target.style.background = 'linear-gradient(135deg, #48bfe3, #64dfdf)'}
                >
                  💾 Update
                </button>

              </form>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        input:focus, select:focus {
          outline: none !important;
          border-color: #48bfe3 !important;
          box-shadow: 0 0 5px rgba(72, 191, 227, 0.5);
          transition: 0.3s ease;
        }
      `}</style>
    </div>
  );
}
