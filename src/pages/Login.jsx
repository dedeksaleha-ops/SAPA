
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { LockKeyhole, Mail, ArrowRight, ShieldCheck } from "lucide-react";
import authService from "../services/authService";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const isAdminPortal = searchParams.get("portal") === "admin";

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Email dan password wajib diisi.");
      return;
    }

    try {
      setLoading(true);

      const result = await authService.login(
        formData.email,
        formData.password,
        isAdminPortal ? "admin" : "public"
      );

      const user = result.user;

      if (!user) {
        throw new Error("Data pengguna tidak ditemukan dari server.");
      }

      const role = user.role?.toLowerCase();

      if (role === "admin" || role === "admin_ppid") {
        navigate("/dashboard-admin");
      } else if (role === "masyarakat" || role === "user") {
        if (isAdminPortal) {
          await authService.logout();
          throw new Error("Akun ini bukan akun Admin PPID.");
        }

        navigate("/dashboard-masyarakat");
      } else {
        throw new Error("Hak akses akun tidak dikenali.");
      }
    } catch (err) {
      setError(err.message || "Login gagal. Silakan coba kembali.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo">SAPA</div>
          <span>Satu Akses, Beragam Layanan</span>
        </div>

        <div className="auth-heading">
          <div className="auth-icon">
            {isAdminPortal ? <ShieldCheck /> : <LockKeyhole />}
          </div>

          <h1>{isAdminPortal ? "Portal Admin PPID" : "Selamat Datang"}</h1>

          <p>
            {isAdminPortal
              ? "Masuk menggunakan akun administrator SAPA."
              : "Masuk ke akun SAPA untuk mengakses layanan."}
          </p>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="email">Email</label>
            <div className="auth-input-wrap">
              <Mail size={18} />
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Masukkan email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <div className="auth-input-wrap">
              <LockKeyhole size={18} />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Masukkan password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Sembunyikan" : "Lihat"}
              </button>
            </div>
          </div>

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? "Memproses..." : "Masuk"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        {!isAdminPortal && (
          <p className="auth-switch">
            Belum memiliki akun? <Link to="/register">Daftar sekarang</Link>
          </p>
        )}

        <div className="auth-footer">
          {isAdminPortal ? (
            <Link to="/login">Kembali ke Login Masyarakat</Link>
          ) : (
            <Link to="/login?portal=admin">Portal Admin PPID</Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
