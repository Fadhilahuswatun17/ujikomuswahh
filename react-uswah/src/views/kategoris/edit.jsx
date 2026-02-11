//import useState
import { useState, useEffect } from 'react';

//import useNavigate dan useParams
import { useNavigate, useParams } from 'react-router-dom';

//import API
import api from '../../api';

export default function KategoriEdit() {

    //define state
    const [nama, setNama] = useState('');
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

    //destruct ID
    const { id } = useParams();

    //ambil detail kategori
    const fetchDetailKategori = async () => {
        try {
            const response = await api.get(`/api/kategoris/${id}`);
            setNama(response.data.data.nama);
        } catch (error) {
            console.error("Gagal memuat data kategori:", error);
        }
    };

    useEffect(() => {
        fetchDetailKategori();
    }, [id]);

    //update kategori
    const updateKategori = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('nama', nama);
        formData.append('_method', 'PUT');

        try {
            await api.post(`/api/kategoris/${id}`, formData);
            navigate('/kategoris');
        } catch (error) {
            setErrors(error.response?.data || {});
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div
                        className="card border-0 rounded-4 shadow-lg p-4"
                        style={{
                            background: 'linear-gradient(180deg, #e0f7fa 0%, #b2ebf2 100%)',
                            border: '2px solid #81d4fa',
                        }}
                    >
                        <div className="card-body">
                            <h4
                                className="text-center fw-bold mb-4"
                                style={{ color: '#01579b' }}
                            >
                                🐚 Edit Kategori Buku 🌊
                            </h4>

                            <form onSubmit={updateKategori}>
                                {/* Nama Kategori */}
                                <div className="mb-4">
                                    <label className="form-label fw-bold text-primary">
                                        🪸 Nama Kategori
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control shadow-sm rounded-pill"
                                        value={nama}
                                        onChange={(e) => setNama(e.target.value)}
                                        placeholder="Masukkan Nama Kategori"
                                        style={{
                                            backgroundColor: '#e1f5fe',
                                            border: '1.5px solid #81d4fa',
                                            color: '#01579b',
                                        }}
                                    />
                                    {errors.nama && (
                                        <div className="alert alert-danger mt-2 rounded-3 py-2">
                                            {errors.nama[0]}
                                        </div>
                                    )}
                                </div>

                                {/* Tombol */}
                                <div className="text-center mt-4">
                                    <button
                                        type="submit"
                                        className="btn btn-lg px-5 rounded-pill text-white shadow"
                                        style={{
                                            background: 'linear-gradient(90deg, #0288d1 0%, #26c6da 100%)',
                                            border: 'none',
                                        }}
                                    >
                                        💾 Simpan Perubahan
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => navigate('/kategoris')}
                                        className="btn btn-lg px-5 ms-3 rounded-pill text-white shadow"
                                        style={{
                                            background: 'linear-gradient(90deg, #80deea 0%, #4dd0e1 100%)',
                                            border: 'none',
                                            color: '#01579b',
                                        }}
                                    >
                                        ❌ Batal
                                    </button>
                                </div>
                            </form>

                            {/* Pesan error umum */}
                            {Object.keys(errors).length > 0 && !errors.nama && (
                                <div className="alert alert-danger mt-4 rounded-3">
                                    <ul className="mb-0">
                                        {Object.entries(errors).map(([key, value]) => (
                                            <li key={key}>{key}: {value}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
