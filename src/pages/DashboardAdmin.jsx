
import { useNavigate } from "react-router-dom";
import {
  FileText,
  MessageSquareWarning,
  ChartNoAxesCombined,
  LogOut,
} from "lucide-react";
import authService from "../services/authService";
import "../styles/DashboardAdmin.css";

function DashboardAdmin() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authService.logout();
      navigate("/login");
    } catch (error) {
      alert(error.message || "Gagal keluar dari akun.");
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div>
          <span>PORTAL ADMIN</span>
          <h1>Dashboard Admin PPID</h1>
          <p>Panel pengelolaan layanan informasi publik SAPA.</p>
        </div>

        <button onClick={handleLogout}>
          <LogOut size={17} /> Keluar
        </button>
      </div>

      <div className="admin-welcome">
        <h2>Selamat Datang, Admin PPID!</h2>
        <p>
          Kelola permohonan informasi, pengajuan keberatan,
          dan monitoring pelayanan melalui SAPA.
        </p>
      </div>

      <h2 className="admin-section-title">Menu Pengelolaan</h2>

      <div className="admin-menu-grid">
        <div className="admin-menu-card">
          <FileText />
          <h3>Permohonan Informasi</h3>
          <p>Pengelolaan dan pemeriksaan permohonan masyarakat.</p>
        </div>

        <div className="admin-menu-card">
          <MessageSquareWarning />
          <h3>Pengajuan Keberatan</h3>
          <p>Pengelolaan pengajuan keberatan masyarakat.</p>
        </div>

        <div className="admin-menu-card">
          <ChartNoAxesCombined />
          <h3>Monitoring Layanan</h3>
          <p>Pemantauan dan rekapitulasi pelayanan PPID.</p>
        </div>
      </div>
    </div>
  );
}

export default DashboardAdmin;
