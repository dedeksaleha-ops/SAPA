
import { Link } from "react-router-dom";
import { ArrowLeft, FileText, Upload, Send } from "lucide-react";
import "../styles/DaftarMagang.css";

export default function DaftarMagang() {
  const fields = [
    "Bidang Pelatihan Kerja dan Penempatan Tenaga Kerja",
    "Bidang Hubungan Industrial dan Jaminan Sosial Tenaga Kerja",
    "Bidang Pengawasan Ketenagakerjaan",
    "Bidang Penyiapan Kawasan dan Pembangunan Pemukiman Transmigrasi",
    "Bidang Pengembangan Kawasan Transmigrasi",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Formulir masih berupa tampilan frontend. Pengajuan akan diaktifkan setelah backend tersedia.");
  };

  return (
    <main className="daftar-magang-page">
      <div className="daftar-magang-container">
        <Link to="/magang" className="daftar-magang-back">
          <ArrowLeft size={17} />
          Kembali ke Informasi Magang
        </Link>

        <div className="daftar-magang-heading">
          <span className="section-label">LAYANAN SAPA</span>
          <h1>Formulir Pengajuan Magang</h1>
          <p>
            Silakan lengkapi data diri dan dokumen untuk
            mengajukan permohonan magang di lingkungan
            Dinas Ketenagakerjaan dan Mobilitas Penduduk Aceh.
          </p>
        </div>

        <form
          className="daftar-magang-form"
          onSubmit={handleSubmit}
        >
          {/* Data Diri */}
          <section className="form-section">
            <div className="form-section-heading">
              <span>01</span>
              <div>
                <h2>Data Diri Pendaftar</h2>
                <p>Lengkapi informasi pribadi kamu.</p>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Nama Lengkap *</label>
                <input
                  type="text"
                  placeholder="Masukkan nama lengkap"
                  required
                />
              </div>

              <div className="form-group">
                <label>NIM / NIS *</label>
                <input
                  type="text"
                  placeholder="Masukkan NIM atau NIS"
                  required
                />
              </div>

              <div className="form-group">
                <label>Nomor WhatsApp *</label>
                <input
                  type="tel"
                  placeholder="Contoh: 08xxxxxxxxxx"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  placeholder="Masukkan alamat email"
                  required
                />
              </div>
            </div>
          </section>

          {/* Informasi Pendidikan */}
          <section className="form-section">
            <div className="form-section-heading">
              <span>02</span>
              <div>
                <h2>Informasi Pendidikan</h2>
                <p>Informasi asal perguruan tinggi atau sekolah.</p>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Asal Perguruan Tinggi / Sekolah *</label>
                <input
                  type="text"
                  placeholder="Masukkan nama instansi pendidikan"
                  required
                />
              </div>

              <div className="form-group">
                <label>Program Studi / Jurusan *</label>
                <input
                  type="text"
                  placeholder="Masukkan program studi atau jurusan"
                  required
                />
              </div>

              <div className="form-group">
                <label>Semester / Tingkat *</label>
                <input
                  type="text"
                  placeholder="Contoh: Semester 6"
                  required
                />
              </div>

              <div className="form-group">
                <label>Periode Magang *</label>
                <input
                  type="text"
                  placeholder="Contoh: Januari - Maret 2027"
                  required
                />
              </div>
            </div>
          </section>

          {/* Pilihan Bidang */}
          <section className="form-section">
            <div className="form-section-heading">
              <span>03</span>
              <div>
                <h2>Pilihan Bidang Magang</h2>
                <p>
                  Pilih bidang yang sesuai dengan minat dan
                  latar belakang pendidikan kamu.
                </p>
              </div>
            </div>

            <div className="form-group">
              <label>Bidang Pilihan Utama *</label>
              <select defaultValue="" required>
                <option value="" disabled>
                  Pilih bidang yang diminati
                </option>
                {fields.map((field) => (
                  <option key={field} value={field}>
                    {field}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group form-reason">
              <label>Alasan Memilih Bidang *</label>
              <textarea
                rows="4"
                placeholder="Jelaskan alasan dan minat kamu memilih bidang tersebut..."
                required
              />
            </div>

            <div className="form-info">
              <FileText size={19} />
              <p>
                Pilihan bidang merupakan preferensi pendaftar.
                Penempatan akhir akan disesuaikan dengan
                kebutuhan dan kebijakan pihak dinas.
              </p>
            </div>
          </section>

          {/* Upload Dokumen */}
          <section className="form-section">
            <div className="form-section-heading">
              <span>04</span>
              <div>
                <h2>Dokumen Persyaratan</h2>
                <p>Unggah dokumen pendukung pengajuan magang.</p>
              </div>
            </div>

            <div className="form-group">
              <label>Surat Pengantar / Permohonan Magang *</label>
              <label className="form-upload">
                <Upload size={24} />
                <span>Pilih file surat pengantar</span>
                <small>Dokumen utama · PDF</small>
                <input
                  type="file"
                  accept=".pdf"
                  required
                />
              </label>
            </div>

            <div className="form-group">
              <label>Kartu Tanda Mahasiswa / Kartu Pelajar</label>
              <label className="form-upload">
                <Upload size={24} />
                <span>Pilih file kartu identitas pelajar</span>
                <small>Dokumen pendukung · PDF, JPG, PNG</small>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                />
              </label>
            </div>

            <div className="form-info">
              <FileText size={19} />
              <p>
                Surat pengantar merupakan dokumen utama.
                KTM atau kartu pelajar disediakan sebagai
                dokumen pendukung dan belum ditetapkan
                sebagai persyaratan wajib.
              </p>
            </div>
          </section>

          {/* Pernyataan */}
          <div className="form-agreement">
            <label>
              <input type="checkbox" required />
              <span>
                Saya menyatakan bahwa informasi yang diberikan
                dalam formulir ini benar dan dapat dipertanggungjawabkan.
              </span>
            </label>
          </div>

          <div className="form-submit-area">
            <Link to="/magang" className="form-cancel-button">
              Batal
            </Link>

            <button type="submit" className="form-submit-button">
              Kirim Pengajuan <Send size={17} />
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
