
import { Link } from "react-router-dom";
import { FileWarning, Upload, ArrowLeft } from "lucide-react";
import "../styles/Keberatan.css";

export default function Keberatan() {
  return (
    <main className="objection-page">
      <section className="objection-hero">
        <div>
          <span className="section-label">LAYANAN PPID SAPA</span>
          <h1>Pengajuan Keberatan</h1>
          <p>
            Sampaikan keberatan atas pelayanan informasi publik
            melalui SAPA secara mudah dan transparan.
          </p>

          <div className="objection-breadcrumb">
            <Link to="/">Beranda</Link>
            <span>/</span>
            <span>Pengajuan Keberatan</span>
          </div>
        </div>

        <div className="objection-hero-icon">
          <FileWarning size={76} strokeWidth={1.3} />
        </div>
      </section>

      <section className="objection-form-section">
        <div className="objection-heading">
          <span className="section-label">FORMULIR ONLINE</span>
          <h2>Formulir Pengajuan Keberatan</h2>
          <p>
            Lengkapi informasi berikut untuk mengajukan keberatan
            terhadap pelayanan informasi publik.
          </p>
        </div>

        <form className="objection-form">
          <div className="objection-info">
            <strong>Informasi Pemohon</strong>
            <p>
              Isi data diri dan informasi permohonan yang sebelumnya
              telah diajukan.
            </p>
          </div>

          <div className="objection-group">
            <label htmlFor="objection-name">Nama Lengkap</label>
            <input
              type="text"
              id="objection-name"
              placeholder="Masukkan nama lengkap"
              required
            />
          </div>

          <div className="objection-row">
            <div className="objection-group">
              <label htmlFor="objection-identity">Nomor Identitas (NIK)</label>
              <input
                type="text"
                id="objection-identity"
                placeholder="Masukkan NIK"
                required
              />
            </div>

            <div className="objection-group">
              <label htmlFor="objection-phone">Nomor Telepon</label>
              <input
                type="tel"
                id="objection-phone"
                placeholder="Masukkan nomor telepon"
                required
              />
            </div>
          </div>

          <div className="objection-group">
            <label htmlFor="objection-email">Alamat Email</label>
            <input
              type="email"
              id="objection-email"
              placeholder="nama@email.com"
              required
            />
          </div>

          <div className="objection-group">
            <label htmlFor="objection-address">Alamat Lengkap</label>
            <textarea
              id="objection-address"
              rows="3"
              placeholder="Masukkan alamat lengkap"
              required
            />
          </div>

          <div className="objection-info">
            <strong>Informasi Pengajuan Keberatan</strong>
            <p>
              Jelaskan permohonan informasi sebelumnya dan alasan
              pengajuan keberatan.
            </p>
          </div>

          <div className="objection-group">
            <label htmlFor="objection-number">
              Nomor Registrasi Permohonan Informasi
            </label>
            <input
              type="text"
              id="objection-number"
              placeholder="Masukkan nomor registrasi permohonan"
              required
            />
          </div>

          <div className="objection-group">
            <label htmlFor="objection-reason">Alasan Pengajuan Keberatan</label>
            <select id="objection-reason" required defaultValue="">
              <option value="" disabled>
                Pilih alasan keberatan
              </option>
              <option value="ditolak">
                Permohonan informasi ditolak
              </option>
              <option value="tidak-ditanggapi">
                Permohonan tidak ditanggapi
              </option>
              <option value="tidak-sesuai">
                Informasi yang diberikan tidak sesuai
              </option>
              <option value="terlambat">
                Penyampaian informasi melebihi batas waktu
              </option>
              <option value="biaya">
                Biaya yang dikenakan tidak wajar
              </option>
              <option value="lainnya">Alasan lainnya</option>
            </select>
          </div>

          <div className="objection-group">
            <label htmlFor="objection-description">
              Uraian Keberatan
            </label>
            <textarea
              id="objection-description"
              rows="4"
              placeholder="Jelaskan alasan dan uraian keberatan secara lengkap"
              required
            />
          </div>

          <div className="objection-group">
            <label htmlFor="objection-document">
              Dokumen Pendukung
            </label>
            <label className="objection-upload" htmlFor="objection-document">
              <Upload size={25} />
              <span>Pilih dokumen untuk diunggah</span>
              <small>PDF, JPG, atau PNG</small>
            </label>
            <input
              type="file"
              id="objection-document"
              accept=".pdf,.jpg,.jpeg,.png"
              className="objection-file-input"
            />
          </div>

          <div className="objection-notice">
            Pastikan informasi dan dokumen yang disampaikan sudah benar.
            Pengajuan keberatan akan diproses oleh petugas PPID.
          </div>

          <button type="submit" className="objection-submit">
            Kirim Pengajuan Keberatan
          </button>

          <Link to="/" className="objection-back">
            <ArrowLeft size={16} />
            Kembali ke Beranda
          </Link>
        </form>
      </section>
    </main>
  );
}
