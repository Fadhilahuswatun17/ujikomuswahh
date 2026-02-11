//import useState
import { useState } from 'react';

//import useNavigate
import { useNavigate } from 'react-router-dom';

//import API
import api from '../../api';

export default function UserCreate() {

    //define state
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    //state validation
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

    //method store user
    const storeUser = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('password', password);
        formData.append('role', role);

        try {
            await api.post('/api/users', formData);
            navigate('/users');
        } catch (error) {
            if (error.response && error.response.data) {
                setErrors(error.response.data);
            }
        }
    };

    return (
        <div
            className="container mt-5 position-relative"
            style={{
                background: 'linear-gradient(180deg, #e0f7fa 0%, #b2ebf2 100%)',
                borderRadius: '25px',
                padding: '40px 25px',
                boxShadow: '0 6px 20px rgba(0, 0, 0, 0.1)',
                overflow: 'hidden'
            }}
        >
            {/* Dekorasi elemen laut */}
            <div
                className="position-absolute"
                style={{ top: '20px', left: '30px', opacity: '0.3', fontSize: '2rem' }}
            >
                🐚
            </div>
            <div
                className="position-absolute"
                style={{ bottom: '30px', right: '40px', opacity: '0.3', fontSize: '2rem' }}
            >
                🪸
            </div>
            <div
                className="position-absolute"
                style={{ bottom: '10px', left: '20%', opacity: '0.25', fontSize: '1.5rem' }}
            >
                💦💧🫧
            </div>

            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div
                        className="card border-0 rounded-4 shadow-lg"
                        style={{
                            background: 'rgba(255, 255, 255, 0.9)',
                            border: '2px solid #81d4fa',
                            backdropFilter: 'blur(6px)',
                        }}
                    >
                        <div className="card-body p-5">
                            <h3
                                className="text-center fw-bold mb-4"
                                style={{ color: '#01579b', textShadow: '0 1px 2px rgba(0,0,0,0.1)' }}
                            >
                                🐠 Tambah Pengguna Baru 🌊
                            </h3>

                            <form onSubmit={storeUser}>

                                {/* Name */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-primary">Nama</label>
                                    <input
                                        type="text"
                                        className="form-control shadow-sm rounded-pill"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Masukkan nama pengguna"
                                        style={{
                                            backgroundColor: '#e1f5fe',
                                            border: '1.5px solid #81d4fa',
                                            color: '#01579b',
                                        }}
                                    />
                                    {errors.name && (
                                        <div className="alert alert-danger mt-2 rounded-3 py-2">
                                            {errors.name[0]}
                                        </div>
                                    )}
                                </div>

                                {/* Email */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-primary">Email</label>
                                    <input
                                        type="email"
                                        className="form-control shadow-sm rounded-pill"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Masukkan email pengguna"
                                        style={{
                                            backgroundColor: '#e1f5fe',
                                            border: '1.5px solid #81d4fa',
                                            color: '#01579b',
                                        }}
                                    />
                                    {errors.email && (
                                        <div className="alert alert-danger mt-2 rounded-3 py-2">
                                            {errors.email[0]}
                                        </div>
                                    )}
                                </div>

                                {/* Password */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-primary">Password</label>
                                    <div style={{ position: 'relative' }}>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            className="form-control shadow-sm rounded-pill"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Masukkan password"
                                            style={{
                                                backgroundColor: '#e1f5fe',
                                                border: '1.5px solid #81d4fa',
                                                color: '#01579b',
                                            }}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            style={{
                                                position: 'absolute',
                                                right: '15px',
                                                top: '50%',
                                                transform: 'translateY(-50%)',
                                                border: 'none',
                                                background: 'none',
                                                cursor: 'pointer',
                                                fontSize: '1.2rem',
                                            }}
                                        >
                                            {showPassword ? '🙈' : '👁️'}
                                        </button>
                                    </div>
                                </div>

                                {/* Role */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-primary">Role</label>
                                    <select
                                        className="form-select shadow-sm rounded-pill"
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                        style={{
                                            backgroundColor: '#e1f5fe',
                                            border: '1.5px solid #81d4fa',
                                            color: '#01579b',
                                        }}
                                    >
                                        <option value="">-- Pilih Role --</option>
                                        <option value="admin">Admin</option>
                                        <option value="siswa">Siswa</option>
                                    </select>
                                    {errors.role && (
                                        <div className="alert alert-danger mt-2 rounded-3 py-2">
                                            {errors.role[0]}
                                        </div>
                                    )}
                                </div>

                                {/* Tombol simpan */}
                                <div className="text-center mt-4">
                                    <button
                                        type="submit"
                                        className="btn btn-lg px-5 rounded-pill text-white shadow"
                                        style={{
                                            background: 'linear-gradient(90deg, #0288d1 0%, #26c6da 100%)',
                                            border: 'none',
                                        }}
                                    >
                                        💾 Simpan
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
