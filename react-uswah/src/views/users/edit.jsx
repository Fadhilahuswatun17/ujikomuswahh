//import React hooks
import { useState, useEffect } from 'react';

//import useNavigate dan useParams
import { useNavigate, useParams } from 'react-router-dom';

//import API
import api from '../../api';

export default function UserEdit() {

    //ambil id dari URL
    const { id } = useParams();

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

    //ambil data user berdasarkan id
    const fetchUser = async () => {
  try {
    const response = await api.get(`/users/${id}`);
    setName(response.data.data.name);
    setEmail(response.data.data.email);
    setRole(response.data.data.role);
  } catch (error) {
    console.error('Error fetching user:', error);
  }
};


    //panggil fetchUser saat pertama kali halaman di-load
    useEffect(() => {
        fetchUser();
    }, []);

    //method update user
    const updateUser = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        // password boleh kosong kalau tidak diubah
        if (password) {
            formData.append('password', password);
        }
        formData.append('role', role);
        formData.append('_method', 'PUT'); // untuk Laravel RESTful update

        try {
        await api.post(`/users/${id}`, formData);
            navigate('/users');
        } catch (error) {
            if (error.response && error.response.data) {
                setErrors(error.response.data);
            }
        }
    };

    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-12">
                    <div className="card border-0 rounded shadow">
                        <div className="card-body">
                            <form onSubmit={updateUser}>

                                {/* Name */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Name</label>
                                    <input 
                                        type="text" 
                                        className="form-control" 
                                        value={name}
                                        onChange={(e) => setName(e.target.value)} 
                                        placeholder="Enter user name"
                                    />
                                    {
                                        errors.name && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.name[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                {/* Email */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Email</label>
                                    <input 
                                        type="email" 
                                        className="form-control" 
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)} 
                                        placeholder="Enter user email"
                                    />
                                    {
                                        errors.email && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.email[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                            <label className="form-label fw-bold">Password</label>
                          <div style={{ position: 'relative' }}>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="********"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute',
                                    right: '10px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    border: 'none',
                                    background: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                {showPassword ? '🙈' : '👁️'}
                            </button>
                        </div>
                    </div>

                                {/* Role */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Role</label>
                                    <select 
                                        className="form-select"
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                    >
                                        <option value="">-- Select Role --</option>
                                        <option value="admin">Admin</option>
                                        <option value="siswa">Siswa</option>
                                    </select>
                                    {
                                        errors.role && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.role[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <button type="submit" className="btn btn-md btn-primary rounded-sm shadow border-0">
                                    Update
                                </button>

                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
