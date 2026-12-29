
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserRound, Mail, Phone, LockKeyhole, ArrowRight } from "lucide-react";
import authService from "../services/authService";
import "../styles/Register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nama: "",
    nik: "",
    email: "",
    no_hp: "",
    password: "",
    konfirmasiPassword: "",
  });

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

    if (!/^\d{16}$/.test(formData.nik)) {
      setError("NIK harus terdiri dari 16 angka.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password minimal 8 karakter.");
      return;
    }

    if (formData.password !== formData.konfirmasiPassword) {
      setError("Konfirmasi password tidak sesuai.");
      return;
    }

    try {
      setLoading(true);

      await authService.register({
        nama: formData.nama,
        nik: formData.nik,
        email: formData.email,
        no_hp: formData.no_hp,
        password: formData.password,
      });

      navigate("/login", {
        state: { message: "Pendaftaran berhasil. Silakan masuk." },
      });
    } catch (err) {
      setError(err.message || "Pendaftaran gagal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card register-card">
        <div className="auth-brand">
          <div className="auth-logo">SAPA</div>
          <span>Satu Akses, Beragam Layanan</span>
        </div>

        <div className="auth-heading">
          <div className="auth-icon">
            <UserRound />
          </div>
          <h1>Buat Akun Masyarakat</h1>
          <p>Daftarkan diri untuk menggunakan layanan SAPA.</p>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="nama">Nama Lengkap</label>
            <div className="auth-input-wrap">
              <UserRound size={18} />
              <input
                id="nama"
                name="nama"
                placeholder="Masukkan nama lengkap"
                value={formData.nama}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="nik">NIK</label>
            <div className="auth-input-wrap">
              <UserRound size={18} />
              <input
                id="nik"
                name="nik"
                inputMode="numeric"
                maxLength={16}
                placeholder="Masukkan 16 digit NIK"
                value={formData.nik}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    nik: e.target.value.replace(/\D/g, "").slice(0, 16),
                  })
                }
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="email">Email</label>
            <div className="auth-input-wrap">
              <Mail size={18} />
              <input
                id="email"
                name="email"
                type="email"
                placeholder="nama@email.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="no_hp">Nomor HP</label>
            <div className="auth-input-wrap">
              <Phone size={18} />
              <input
                id="no_hp"
                name="no_hp"
                type="tel"
                placeholder="Masukkan nomor HP"
                value={formData.no_hp}
                onChange={handleChange}
                autoComplete="tel"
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
                name="password"
                type="password"
                placeholder="Minimal 8 karakter"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="konfirmasiPassword">Konfirmasi Password</label>
            <div className="auth-input-wrap">
              <LockKeyhole size={18} />
              <input
                id="konfirmasiPassword"
                name="konfirmasiPassword"
                type="password"
                placeholder="Ulangi password"
                value={formData.konfirmasiPassword}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />
            </div>
          </div>

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? "Memproses..." : "Daftar Akun"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <p className="auth-switch">
          Sudah memiliki akun? <Link to="/login">Masuk di sini</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
