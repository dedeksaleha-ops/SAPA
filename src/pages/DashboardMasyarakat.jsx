
import { Link, useNavigate } from "react-router-dom";
import { FileText, MessageSquareWarning, UserRound, LogOut } from "lucide-react";
import authService from "../services/authService";
import "../styles/DashboardMasyarakat.css";

function DashboardMasyarakat() {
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
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <span className="dashboard-eyebrow">PORTAL MASYARAKAT</span>
          <h1>Dashboard Masyarakat</h1>
          <p>Selamat datang di layanan SAPA.</p>
        </div>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={17} /> Keluar
        </button>
      </div>

      <div className="dashboard-welcome">
        <div>
          <h2>Selamat Datang di SAPA!</h2>
          <p>
            Akses layanan informasi publik dan pantau pengajuanmu
            melalui satu tempat.
          </p>
        </div>
        <UserRound size={48} />
      </div>

      <h2 className="dashboard-section-title">Layanan SAPA</h2>

      <div className="dashboard-grid">
        <Link to="/permohonan" className="dashboard-menu">
          <div className="dashboard-menu-icon">
            <FileText />
          </div>
          <h3>Permohonan Informasi</h3>
          <p>Ajukan permintaan informasi publik secara online.</p>
        </Link>

        <Link to="/keberatan" className="dashboard-menu">
          <div className="dashboard-menu-icon">
            <MessageSquareWarning />
          </div>
          <h3>Pengajuan Keberatan</h3>
          <p>Ajukan keberatan atas pelayanan informasi publik.</p>
        </Link>

        <Link to="/informasi-publik" className="dashboard-menu">
          <div className="dashboard-menu-icon">
            <FileText />
          </div>
          <h3>Informasi Publik</h3>
          <p>Lihat informasi publik yang tersedia.</p>
        </Link>
      </div>
    </div>
  );
}

export default DashboardMasyarakat;
