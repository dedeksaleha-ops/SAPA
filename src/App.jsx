
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import InformasiPublik from "./pages/InformasiPublik";
import Permohonan from "./pages/Permohonan";
import Keberatan from "./pages/Keberatan";
import Magang from "./pages/Magang";
import DaftarMagang from "./pages/DaftarMagang";

import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardMasyarakat from "./pages/DashboardMasyarakat";
import DashboardAdmin from "./pages/DashboardAdmin";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Halaman Publik */}
        <Route path="/" element={<Home />} />
        <Route path="/informasi-publik" element={<InformasiPublik />} />
        <Route path="/permohonan" element={<Permohonan />} />
        <Route path="/keberatan" element={<Keberatan />} />
        <Route path="/magang" element={<Magang />} />
        <Route path="/daftar-magang" element={<DaftarMagang />} />

        {/* Autentikasi */}
        <Route path="/login" element={<Login />} />
        <Route path="/masuk" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard Masyarakat */}
        <Route
          path="/dashboard-masyarakat"
          element={
            <ProtectedRoute allowedRole="masyarakat">
              <DashboardMasyarakat />
            </ProtectedRoute>
          }
        />

        {/* Dashboard Admin */}
        <Route
          path="/dashboard-admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <DashboardAdmin />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
