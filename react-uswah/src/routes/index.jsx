import { Routes, Route } from "react-router-dom";

// Homepage
import Home from '../views/home.jsx';

// Posts
import PostIndex from '../views/posts/index.jsx';
import PostCreate from '../views/posts/create.jsx';
import PostEdit from '../views/posts/edit.jsx';

// Siswas
import SiswaIndex from '../views/siswas/index.jsx';
import SiswaCreate from '../views/siswas/create.jsx';
import SiswaEdit from '../views/siswas/edit.jsx';

// Kategoris
import KategoriIndex from '../views/kategoris/index.jsx';
import KategoriCreate from '../views/kategoris/create.jsx';
import KategoriEdit from '../views/kategoris/edit.jsx';

// Users
import UserIndex from '../views/users/index.jsx';
import UserCreate from '../views/users/create.jsx';
import UserEdit from '../views/users/edit.jsx';

// Bukus
import BukuIndex from '../views/bukus/index.jsx';
import BukuCreate from '../views/bukus/create.jsx';
import BukuEdit from '../views/bukus/edit.jsx';
import BukuShow from '../views/bukus/show.jsx';

// Peminjamans
import PeminjamanIndex from '../views/peminjamans/index.jsx';
import PeminjamanCreate from '../views/peminjamans/create.jsx';
import PeminjamanEdit from '../views/peminjamans/edit.jsx';

// Laporan
import Laporan from "../pages/Laporan";

// Auth
import Register from '../views/auth/Register.jsx';
import Login from '../views/auth/Login.jsx';
import Dashboard from '../views/auth/Dashboard.jsx';
import Profil from "../pages/Profil.jsx";

function RoutesIndex() {
  return (
    <Routes>
      {/* Homepage */}
      <Route path="/" element={<Home />} />

      {/* Posts */}
      <Route path="/posts" element={<PostIndex />} />
      <Route path="/posts/create" element={<PostCreate />} />
      <Route path="/posts/edit/:id" element={<PostEdit />} />

      {/* Siswas */}
      <Route path="/siswas" element={<SiswaIndex />} />
      <Route path="/siswas/create" element={<SiswaCreate />} />
      <Route path="/siswas/edit/:id" element={<SiswaEdit />} />

      {/* Kategoris */}
      <Route path="/kategoris" element={<KategoriIndex />} />
      <Route path="/kategoris/create" element={<KategoriCreate />} />
      <Route path="/kategoris/edit/:id" element={<KategoriEdit />} />

      {/* Users */}
      <Route path="/users" element={<UserIndex />} />
      <Route path="/users/create" element={<UserCreate />} />
      <Route path="/users/edit/:id" element={<UserEdit />} />

      {/* Bukus */}
      <Route path="/bukus" element={<BukuIndex />} />
      <Route path="/bukus/create" element={<BukuCreate />} />
      <Route path="/bukus/edit/:id" element={<BukuEdit />} />
      <Route path="/bukus/show/:id" element={<BukuShow />} />

      {/* Peminjamans */}
      <Route path="/peminjamans" element={<PeminjamanIndex />} />
      <Route path="/peminjamans/create" element={<PeminjamanCreate />} />
      <Route path="/peminjamans/edit/:id" element={<PeminjamanEdit />} />

      {/* Laporan */}
      <Route path="/laporan" element={<Laporan />} />

      {/* Auth */}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profil" element={<Profil />} />
    </Routes>
  )
}

export default RoutesIndex;
