
import { Link } from "react-router-dom";
import { FileText, Upload, ArrowLeft } from "lucide-react";
import "../styles/Permohonan.css";

export default function Permohonan() {
  return (
    <main className="request-page">
      <section className="request-hero">
        <div>
          <span className="section-label">LAYANAN PPID SAPA</span>
          <h1>Permohonan Informasi</h1>
          <p>
            Sampaikan permohonan informasi publik kepada
            PPID melalui layanan SAPA dengan mudah dan transparan.
          </p>
          <div className="request-breadcrumb">
            <Link to="/">Beranda</Link>
            <span>/</span>
            <span>Permohonan Informasi</span>
          </div>
        </div>

        <div className="request-hero-icon">
          <FileText size={76} strokeWidth={1.3} />
        </div>
      </section>

      <section className="request-form-section">
        <div className="request-form-heading">
          <span className="section-label">FORMULIR ONLINE</span>
          <h2>Formulir Permohonan Informasi</h2>
          <p>
            Lengkapi data berikut untuk mengajukan permohonan informasi publik.
          </p>
        </div>

        <form className="request-form">
          <div className="form-group">
            <label htmlFor="name">Nama Lengkap</label>
            <input
              type="text"
              id="name"
              placeholder="Masukkan nama lengkap"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="identity">Nomor Identitas (NIK)</label>
              <input
                type="text"
                id="identity"
                placeholder="Masukkan NIK"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Nomor Telepon</label>
              <input
                type="tel"
                id="phone"
                placeholder="Masukkan nomor telepon"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Alamat Email</label>
            <input
              type="email"
              id="email"
              placeholder="nama@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Alamat Lengkap</label>
            <textarea
              id="address"
              rows="3"
              placeholder="Masukkan alamat lengkap"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="information">
              Informasi yang Dibutuhkan
            </label>
            <textarea
              id="information"
              rows="4"
              placeholder="Jelaskan informasi publik yang ingin diminta"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="purpose">Tujuan Penggunaan Informasi</label>
            <textarea
              id="purpose"
              rows="3"
              placeholder="Jelaskan tujuan penggunaan informasi"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="document">Dokumen Pendukung</label>
            <label className="upload-box" htmlFor="document">
              <Upload size={25} />
              <span>Pilih dokumen untuk diunggah</span>
              <small>PDF, JPG, atau PNG</small>
            </label>
            <input
              type="file"
              id="document"
              accept=".pdf,.jpg,.jpeg,.png"
              className="file-input"
            />
          </div>

          <div className="form-notice">
            Pastikan data yang diisi sudah benar sebelum mengirimkan permohonan.
          </div>

          <button type="submit" className="request-submit">
            Kirim Permohonan
          </button>

          <Link to="/" className="request-back">
            <ArrowLeft size={16} /> Kembali ke Beranda
          </Link>
        </form>
      </section>
    </main>
  );
}
