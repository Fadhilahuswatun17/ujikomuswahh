import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api';

export default function SiswaEdit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [nama, setNama] = useState('');
  const [kelas, setKelas] = useState('');
  const [nis, setNis] = useState('');
  const [noHp, setNoHp] = useState('');
  const [email, setEmail] = useState('');
  const [tempatLahir, setTempatLahir] = useState('');
  const [tglLahir, setTglLahir] = useState('');
  const [alamat, setAlamat] = useState('');
  const [errors, setErrors] = useState({});

  const fetchSiswa = async () => {
    try {
      const response = await api.get(`/api/siswas/${id}`);
      const siswa = response.data.data;

      let formattedTanggal = '';
      if (siswa.tgl_lahir) {
        const tanggal = new Date(siswa.tgl_lahir);
        formattedTanggal = tanggal.toISOString().split('T')[0];
      }

      setNama(siswa.nama);
      setKelas(siswa.kelas);
      setNis(siswa.nis);
      setNoHp(siswa.no_hp);
      setEmail(siswa.email);
      setTempatLahir(siswa.tempat_lahir);
      setTglLahir(formattedTanggal);
      setAlamat(siswa.alamat);
    } catch (error) {
      console.error('Gagal memuat data siswa:', error.response || error);
    }
  };

  useEffect(() => {
    fetchSiswa();
  }, [id]);

  const updateSiswa = async (e) => {
    e.preventDefault();
    const formData = {
      nama,
      kelas,
      nis,
      no_hp: noHp,
      email,
      tempat_lahir: tempatLahir,
      tgl_lahir: tglLahir,
      alamat,
    };

    try {
      await api.put(`/api/siswas/${id}`, formData);
      navigate('/siswas');
    } catch (error) {
      console.error('Gagal update data siswa:', error.response || error);
      setErrors(error.response?.data || {});
    }
  };

  return (
    <div className="container mt-5">
      {/* ...form UI sama seperti sebelumnya... */}
      <form onSubmit={updateSiswa}>
        {/* input fields sama */}
      </form>

      {Object.keys(errors).length > 0 && (
        <div className="alert alert-danger mt-4">
          <ul className="mb-0">
            {Object.entries(errors).map(([key, value]) => (
              <li key={key}>{key}: {value}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
