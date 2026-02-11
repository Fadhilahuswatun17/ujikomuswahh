import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';

export default function SiswaCreate() {
  const [nama, setNama] = useState('');
  const [nis, setNis] = useState('');
  const [kelas, setKelas] = useState('');
  const [noHp, setNoHp] = useState('');
  const [email, setEmail] = useState('');
  const [tempatLahir, setTempatLahir] = useState('');
  const [tglLahir, setTglLahir] = useState('');
  const [alamat, setAlamat] = useState('');

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const storeSiswa = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('nama', nama);
    formData.append('nis', nis);
    formData.append('kelas', kelas);
    formData.append('no_hp', noHp);
    formData.append('email', email);
    formData.append('tempat_lahir', tempatLahir);
    formData.append('tgl_lahir', tglLahir);
    formData.append('alamat', alamat);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Silakan login terlebih dahulu!');
        return;
      }

      await api.post('/api/siswas', formData, {
        headers: { 
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`
        },
      });
      navigate('/siswas');
    } catch (error) {
      if (error.response && error.response.data) {
        setErrors(error.response.data.errors || {});
      }
    }
  };

  return (
    <div
      className="container mt-5"
      style={{
        background: "linear-gradient(135deg, #A52A2A, #FFC0CB)",
        padding: "2rem",
        borderRadius: "1rem",
        minHeight: "80vh"
      }}
    >
      <div className="card border-0 rounded shadow" style={{ backgroundColor: "#FFE4E1" }}>
        <div className="card-body">
          <h4
            className="fw-bold mb-3"
            style={{ fontFamily: "'Comic Sans MS', cursive", color: "#B03060" }}
          >
            Tambah Data Siswa
          </h4>
          <form onSubmit={storeSiswa}>
            <div className="mb-3">
              <label className="form-label fw-bold" style={{ color: "#B03060", fontFamily: "'Comic Sans MS', cursive" }}>Nama</label>
              <input type="text" className="form-control" placeholder="Masukkan Nama Siswa" value={nama} onChange={e => setNama(e.target.value)} />
              {errors.nama && <div className="alert mt-2" style={{ backgroundColor: "#FFC0CB", color: "#B03060" }}>{errors.nama[0]}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold" style={{ color: "#B03060", fontFamily: "'Comic Sans MS', cursive" }}>NIS</label>
              <input type="text" className="form-control" placeholder="Masukkan NIS" value={nis} onChange={e => setNis(e.target.value)} />
              {errors.nis && <div className="alert mt-2" style={{ backgroundColor: "#FFC0CB", color: "#B03060" }}>{errors.nis[0]}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold" style={{ color: "#B03060", fontFamily: "'Comic Sans MS', cursive" }}>Kelas</label>
              <select className="form-select" value={kelas} onChange={e => setKelas(e.target.value)}>
                <option value="">Pilih Kelas</option>
                <option value="10">10</option>
                <option value="11">11</option>
                <option value="12">12</option>
              </select>
              {errors.kelas && <div className="alert mt-2" style={{ backgroundColor: "#FFC0CB", color: "#B03060" }}>{errors.kelas[0]}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold" style={{ color: "#B03060", fontFamily: "'Comic Sans MS', cursive" }}>No HP</label>
              <input type="text" className="form-control" placeholder="Masukkan Nomor HP" value={noHp} onChange={e => setNoHp(e.target.value)} />
              {errors.no_hp && <div className="alert mt-2" style={{ backgroundColor: "#FFC0CB", color: "#B03060" }}>{errors.no_hp[0]}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold" style={{ color: "#B03060", fontFamily: "'Comic Sans MS', cursive" }}>Email</label>
              <input type="email" className="form-control" placeholder="Masukkan Email" value={email} onChange={e => setEmail(e.target.value)} />
              {errors.email && <div className="alert mt-2" style={{ backgroundColor: "#FFC0CB", color: "#B03060" }}>{errors.email[0]}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold" style={{ color: "#B03060", fontFamily: "'Comic Sans MS', cursive" }}>Tempat Lahir</label>
              <input type="text" className="form-control" placeholder="Masukkan Tempat Lahir" value={tempatLahir} onChange={e => setTempatLahir(e.target.value)} />
              {errors.tempat_lahir && <div className="alert mt-2" style={{ backgroundColor: "#FFC0CB", color: "#B03060" }}>{errors.tempat_lahir[0]}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold" style={{ color: "#B03060", fontFamily: "'Comic Sans MS', cursive" }}>Tanggal Lahir</label>
              <input type="date" className="form-control" value={tglLahir} onChange={e => setTglLahir(e.target.value)} />
              {errors.tgl_lahir && <div className="alert mt-2" style={{ backgroundColor: "#FFC0CB", color: "#B03060" }}>{errors.tgl_lahir[0]}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold" style={{ color: "#B03060", fontFamily: "'Comic Sans MS', cursive" }}>Alamat</label>
              <textarea className="form-control" rows="3" placeholder="Masukkan Alamat Lengkap" value={alamat} onChange={e => setAlamat(e.target.value)}></textarea>
              {errors.alamat && <div className="alert mt-2" style={{ backgroundColor: "#FFC0CB", color: "#B03060" }}>{errors.alamat[0]}</div>}
            </div>

            <button type="submit" className="btn rounded shadow border-0" style={{ backgroundColor: "#B03060", color: "#fff", fontFamily: "'Comic Sans MS', cursive", fontWeight: "bold" }}>
              Simpan
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
