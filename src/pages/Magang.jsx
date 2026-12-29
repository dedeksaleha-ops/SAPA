
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  GraduationCap,
  FileText,
  CalendarDays,
  ClipboardList,
  ArrowRight,
  CheckCircle2,
  Building2,
} from "lucide-react";
import "../styles/Magang.css";

export default function Magang() {
  const benefits = [
    {
      icon: GraduationCap,
      title: "Pengalaman Kerja",
      description:
        "Mengenal secara langsung lingkungan kerja di Dinas Ketenagakerjaan dan Mobilitas Penduduk Aceh.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Pengembangan Diri",
      description:
        "Mengembangkan kemampuan dan keterampilan melalui pengalaman selama mengikuti kegiatan magang.",
    },
    {
      icon: ClipboardList,
      title: "Pembelajaran Praktis",
      description:
        "Menerapkan pengetahuan yang diperoleh selama pendidikan ke dalam lingkungan kerja pemerintahan.",
    },
  ];

  const requirements = [
    "Surat pengantar atau permohonan magang dari perguruan tinggi/sekolah.",
    "Kartu Tanda Mahasiswa atau Kartu Pelajar.",
  ];

  return (
    <main className="internship-page">
      {/* Hero */}
      <section className="internship-hero">
        <div className="internship-hero-content">
          <span className="section-label">
            PROGRAM MAGANG INSTANSI
          </span>

          <h1>
            Program Magang di Lingkungan Dinas Ketenagakerjaan dan
            Mobilitas Penduduk Aceh
          </h1>

          <p>
            Dapatkan pengalaman kerja, perluas wawasan, dan
            kembangkan keterampilan melalui kesempatan magang
            di lingkungan Dinas Ketenagakerjaan dan Mobilitas
            Penduduk Aceh.
          </p>

          <div className="internship-hero-buttons">
            <a href="#persyaratan" className="internship-primary-btn">
              Lihat Persyaratan <ArrowRight size={17} />
            </a>

            <a href="#informasi" className="internship-outline-btn">
              Pelajari Program
            </a>
          </div>
        </div>

        <div className="internship-hero-icon">
          <Building2 size={100} strokeWidth={1.2} />
        </div>
      </section>

      {/* Intro */}
      <section className="internship-intro" id="informasi">
        <div className="internship-intro-icon">
          <BriefcaseBusiness size={30} />
        </div>

        <div>
          <span className="section-label">
            TENTANG PROGRAM
          </span>

          <h2>
            Kesempatan Belajar di Lingkungan Instansi Pemerintahan
          </h2>

          <p>
            Halaman ini menyediakan informasi mengenai program
            pemagangan di lingkungan Dinas Ketenagakerjaan dan
            Mobilitas Penduduk Aceh. Melalui program ini, pelajar
            dan mahasiswa dapat memperoleh kesempatan untuk
            mengenal lingkungan kerja pemerintahan, memahami
            pelaksanaan tugas kedinasan, serta mengembangkan
            keterampilan sesuai bidang penempatan.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="internship-benefits">
        <div className="internship-section-heading">
          <span className="section-label">
            MANFAAT PROGRAM
          </span>

          <h2>Apa yang Bisa Kamu Dapatkan?</h2>

          <p>
            Pengalaman dan pembelajaran selama mengikuti
            kegiatan magang di lingkungan dinas.
          </p>
        </div>

        <div className="internship-benefit-grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                className="internship-benefit-card"
                key={benefit.title}
              >
                <div className="internship-benefit-icon">
                  <Icon size={27} />
                </div>

                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Requirements */}
      <section
        className="internship-requirements"
        id="persyaratan"
      >
        <div className="internship-section-heading">
          <span className="section-label">
            PERSYARATAN MAGANG
          </span>

          <h2>Persiapkan Dokumenmu</h2>

          <p>
            Dokumen awal yang dapat dipersiapkan untuk
            pengajuan program pemagangan.
          </p>
        </div>

        <div className="internship-requirement-box">
          <div className="internship-requirement-title">
            <FileText size={25} />
            <h3>Dokumen Persyaratan</h3>
          </div>

          <div className="internship-requirement-list">
            {requirements.map((requirement, index) => (
              <div
                className="internship-requirement-item"
                key={index}
              >
                <CheckCircle2 size={19} />
                <span>{requirement}</span>
              </div>
            ))}
          </div>

          <p className="internship-disclaimer">
            Informasi persyaratan ini masih berupa rancangan awal
            dan akan disesuaikan dengan ketentuan resmi Dinas
            Ketenagakerjaan dan Mobilitas Penduduk Aceh.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="internship-steps">
        <div className="internship-section-heading">
          <span className="section-label">
            ALUR PENDAFTARAN
          </span>

          <h2>Bagaimana Cara Mendaftar?</h2>

          <p>
            Gambaran tahapan pengajuan program magang melalui SAPA.
          </p>
        </div>

        <div className="internship-step-grid">
          <div className="internship-step">
            <span>01</span>
            <h3>Pelajari Informasi</h3>
            <p>
              Baca informasi program dan persyaratan magang.
            </p>
          </div>

          <div className="internship-step">
            <span>02</span>
            <h3>Lengkapi Dokumen</h3>
            <p>
              Siapkan dokumen yang diperlukan untuk pengajuan.
            </p>
          </div>

          <div className="internship-step">
            <span>03</span>
            <h3>Ajukan Pendaftaran</h3>
            <p>
              Sampaikan permohonan magang melalui layanan SAPA.
            </p>
          </div>

          <div className="internship-step">
            <span>04</span>
            <h3>Tunggu Informasi</h3>
            <p>
              Tunggu informasi lebih lanjut dari petugas dinas.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="internship-cta">
        <div>
          <CalendarDays size={30} />

          <h2>Tertarik Mengikuti Program Magang?</h2>

          <p>
            Kenali programnya dan persiapkan dokumen pengajuanmu
            melalui SAPA.
          </p>
        </div>

        <Link
          to="/daftar-magang"
          className="internship-cta-button"
        >
          Ajukan Magang <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}
