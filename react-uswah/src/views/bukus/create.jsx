//import useState
import { useEffect, useState } from 'react';

//import useNavigate
import { useNavigate } from 'react-router-dom';

//import API
import api from '../../api';

export default function BukuCreate() {

     const [kategoris, setKategoris] = useState([]);

     const fetchDataKategoris = async () => {
        await api.get('/api/kategoris')
            .then(response => {
                setKategoris(response.data.data.data);
            })
    }

    //run hook useEffect
    useEffect(() => {
        fetchDataKategoris();
    }, []);

    //state
    const [image, setImage] = useState(null);
    const [kodeBuku, setKodeBuku] = useState('');
    const [judul, setJudul] = useState('');
    const [pengarang, setPengarang] = useState('');
    const [isbn, setIsbn] = useState('');
    const [penerbit, setPenerbit] = useState('');
    const [stok, setStok] = useState('');
    const [kategoriId, setKategoriId] = useState('');

    //error state
    const [errors, setErrors] = useState({});

    //useNavigate
    const navigate = useNavigate();

    //store buku
    const storeBuku = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('image', image);
        formData.append('kode_buku', kodeBuku);
        formData.append('judul', judul);
        formData.append('pengarang', pengarang);
        formData.append('isbn', isbn);
        formData.append('penerbit', penerbit);
        formData.append('stok', stok);
        formData.append('kategori_id', kategoriId);

        await api.post('/api/bukus', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })
            .then(() => {
                navigate('/bukus');
            })
            .catch(error => {
                if (error.response && error.response.data) {
                    setErrors(error.response.data);
                }
            });
    };

    return (
        <div className="container mt-5 mb-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div 
                        className="card border-0 rounded-4 shadow-lg p-4"
                        style={{
                            background: 'linear-gradient(180deg, #e0f7fa 0%, #b2ebf2 100%)',
                            border: '2px solid #81d4fa'
                        }}
                    >
                        <div className="card-body">
                            <h4 
                                className="fw-bold mb-4 text-center"
                                style={{ color: '#01579b' }}
                            >
                                🌊 Tambah Buku Baru 🐚
                            </h4>

                            <form onSubmit={storeBuku}>

                                {/* Image */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-primary">📘 Gambar Buku</label>
                                    <input
                                        type="file"
                                        className="form-control rounded-pill shadow-sm"
                                        onChange={(e) => setImage(e.target.files[0])}
                                        style={{
                                            backgroundColor: '#e1f5fe',
                                            border: '1.5px solid #81d4fa'
                                        }}
                                    />
                                    {errors.image && <div className="alert alert-danger mt-2 rounded-3 py-2">{errors.image[0]}</div>}
                                </div>

                                {/* Kode Buku */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-primary">🔖 Kode Buku</label>
                                    <input
                                        type="text"
                                        className="form-control rounded-pill shadow-sm"
                                        placeholder="Masukkan Kode Buku"
                                        onChange={(e) => setKodeBuku(e.target.value)}
                                        style={{
                                            backgroundColor: '#e1f5fe',
                                            border: '1.5px solid #81d4fa'
                                        }}
                                    />
                                    {errors.kode_buku && <div className="alert alert-danger mt-2 rounded-3 py-2">{errors.kode_buku[0]}</div>}
                                </div>

                                {/* Judul */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-primary">📖 Judul Buku</label>
                                    <input
                                        type="text"
                                        className="form-control rounded-pill shadow-sm"
                                        placeholder="Masukkan Judul Buku"
                                        onChange={(e) => setJudul(e.target.value)}
                                        style={{
                                            backgroundColor: '#e1f5fe',
                                            border: '1.5px solid #81d4fa'
                                        }}
                                    />
                                    {errors.judul && <div className="alert alert-danger mt-2 rounded-3 py-2">{errors.judul[0]}</div>}
                                </div>

                                {/* Pengarang */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-primary">✍️ Pengarang</label>
                                    <input
                                        type="text"
                                        className="form-control rounded-pill shadow-sm"
                                        placeholder="Masukkan Nama Pengarang"
                                        onChange={(e) => setPengarang(e.target.value)}
                                        style={{
                                            backgroundColor: '#e1f5fe',
                                            border: '1.5px solid #81d4fa'
                                        }}
                                    />
                                    {errors.pengarang && <div className="alert alert-danger mt-2 rounded-3 py-2">{errors.pengarang[0]}</div>}
                                </div>

                                {/* ISBN */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-primary">🔢 ISBN</label>
                                    <input
                                        type="text"
                                        className="form-control rounded-pill shadow-sm"
                                        placeholder="Masukkan ISBN Buku"
                                        onChange={(e) => setIsbn(e.target.value)}
                                        style={{
                                            backgroundColor: '#e1f5fe',
                                            border: '1.5px solid #81d4fa'
                                        }}
                                    />
                                    {errors.isbn && <div className="alert alert-danger mt-2 rounded-3 py-2">{errors.isbn[0]}</div>}
                                </div>

                                {/* Penerbit */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-primary">🏢 Penerbit</label>
                                    <input
                                        type="text"
                                        className="form-control rounded-pill shadow-sm"
                                        placeholder="Masukkan Nama Penerbit"
                                        onChange={(e) => setPenerbit(e.target.value)}
                                        style={{
                                            backgroundColor: '#e1f5fe',
                                            border: '1.5px solid #81d4fa'
                                        }}
                                    />
                                    {errors.penerbit && <div className="alert alert-danger mt-2 rounded-3 py-2">{errors.penerbit[0]}</div>}
                                </div>

                                {/* Stok */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-primary">📦 Stok</label>
                                    <input
                                        type="number"
                                        className="form-control rounded-pill shadow-sm"
                                        placeholder="Masukkan Jumlah Stok"
                                        onChange={(e) => setStok(e.target.value)}
                                        style={{
                                            backgroundColor: '#e1f5fe',
                                            border: '1.5px solid #81d4fa'
                                        }}
                                    />
                                    {errors.stok && <div className="alert alert-danger mt-2 rounded-3 py-2">{errors.stok[0]}</div>}
                                </div>

                                {/* Kategori */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-primary">🪸 Kategori Buku</label>
                                    <select
                                        name="kategori_id"
                                        className="form-select rounded-pill shadow-sm"
                                        value={kategoriId}
                                        onChange={(e) => setKategoriId(e.target.value)}
                                        style={{
                                            backgroundColor: '#e1f5fe',
                                            border: '1.5px solid #81d4fa'
                                        }}
                                    >
                                        <option value="">Pilih Kategori</option>
                                        {kategoris.map((kategori) => (
                                            <option key={kategori.id} value={kategori.id}>
                                                {kategori.nama}
                                            </option>
                                        ))}
                                    </select>

                                    {errors.kategori_id && (
                                        <div className="alert alert-danger mt-2 rounded-3 py-2">{errors.kategori_id[0]}</div>
                                    )}
                                </div>

                                {/* Tombol Simpan */}
                                <div className="text-center mt-4">
                                    <button
                                        type="submit"
                                        className="btn btn-lg px-5 rounded-pill text-white shadow"
                                        style={{
                                            background: 'linear-gradient(90deg, #0288d1 0%, #26c6da 100%)',
                                            border: 'none'
                                        }}
                                    >
                                        💾 Simpan Buku
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Animasi lembut */}
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .card {
                    animation: fadeIn 0.5s ease-in-out;
                }
            `}</style>
        </div>
    );
}
