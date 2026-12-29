
import { Link } from "react-router-dom";
import {
  Search,
  FileText,
  BookOpen,
  ClipboardList,
  BarChart3,
  ArrowRight,
  Info,
} from "lucide-react";
import { useState } from "react";
import "../styles/InformasiPublik.css";

export default function InformasiPublik() {
  const [search, setSearch] = useState("");

  const categories = [
    {
      icon: Info,
      title: "Informasi Berkala",
      description:
        "Informasi yang wajib disediakan dan diumumkan secara berkala.",
    },
    {
      icon: FileText,
      title: "Informasi Serta Merta",
      description:
        "Informasi yang perlu disampaikan segera kepada masyarakat.",
    },
    {
      icon: BookOpen,
      title: "Informasi Setiap Saat",
      description:
        "Informasi yang tersedia dan dapat diakses masyarakat setiap saat.",
    },
    {
      icon: ClipboardList,
      title: "Informasi Dikecualikan",
      description:
        "Informasi yang aksesnya dibatasi sesuai ketentuan peraturan.",
    },
  ];

  const filteredCategories = categories.filter((category) =>
    category.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="public-page">
      <section className="public-hero">
        <div className="public-hero-content">
          <span className="section-label">LAYANAN PPID SAPA</span>
          <h1>Informasi Publik</h1>
          <p>
            Temukan informasi publik mengenai pelayanan,
            administrasi, dan kegiatan Dinas melalui satu
            akses yang mudah dan transparan.
          </p>

          <div className="public-breadcrumb">
            <Link to="/">Beranda</Link>
            <span>/</span>
            <span>Informasi Publik</span>
          </div>
        </div>

        <div className="public-hero-icon">
          <FileText size={76} strokeWidth={1.3} />
        </div>
      </section>

      <section className="public-content">
        <div className="public-heading">
          <div>
            <span className="section-label">PUSAT INFORMASI</span>
            <h2>Jelajahi Informasi Publik</h2>
            <p>
              Pilih kategori informasi atau gunakan pencarian
              untuk menemukan informasi yang dibutuhkan.
            </p>
          </div>

          <div className="public-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Cari kategori informasi..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="public-category-grid">
          {filteredCategories.map((category) => {
            const Icon = category.icon;

            return (
              <div className="public-category-card" key={category.title}>
                <div className="public-category-icon">
                  <Icon size={25} />
                </div>

                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
            );
          })}
        </div>

        {filteredCategories.length === 0 && (
          <div className="public-empty">
            <Search size={30} />
            <h3>Kategori tidak ditemukan</h3>
            <p>Coba gunakan kata kunci lainnya.</p>
          </div>
        )}
      </section>

      <section className="public-request">
        <div className="request-icon">
          <BarChart3 size={28} />
        </div>

        <div className="request-content">
          <h2>Belum menemukan informasi yang dicari?</h2>
          <p>
            Anda dapat mengajukan permohonan informasi publik
            melalui layanan SAPA.
          </p>
        </div>

        <Link to="/permohonan" className="request-button">
          Ajukan Permohonan <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}
