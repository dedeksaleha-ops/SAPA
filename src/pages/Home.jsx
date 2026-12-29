
import { Link } from "react-router-dom";
import {
  ArrowRight,
  FileText,
  MessageSquareWarning,
  BriefcaseBusiness,
  Search,
  ShieldCheck,
  Clock,
  ChartNoAxesCombined,
} from "lucide-react";
import "../styles/Home.css";

export default function Home() {
  const services = [
    {
      icon: FileText,
      title: "Permohonan Informasi",
      description:
        "Ajukan permintaan informasi publik secara online dengan mudah.",
      link: "/permohonan",
    },
    {
      icon: MessageSquareWarning,
      title: "Pengajuan Keberatan",
      description:
        "Sampaikan keberatan atas pelayanan informasi publik.",
      link: "/keberatan",
    },
    {
      icon: Search,
      title: "Lacak Permohonan",
      description:
        "Pantau perkembangan dan status permohonan informasi Anda.",
      link: "/lacak",
    },
    {
      icon: BriefcaseBusiness,
      title: "Informasi Magang",
      description:
        "Temukan informasi dan kesempatan program magang.",
      link: "/magang",
    },
  ];

  const advantages = [
    {
      icon: ShieldCheck,
      title: "Pelayanan Transparan",
      description: "Informasi pelayanan dapat diakses secara terbuka.",
    },
    {
      icon: Clock,
      title: "Lebih Praktis",
      description: "Pengajuan layanan dapat dilakukan secara online.",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Mudah Dipantau",
      description: "Pantau status pengajuan melalui satu platform.",
    },
  ];

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            SISTEM PELAYANAN DIGITAL
          </span>

          <h1>
            Satu Akses,
            <br />
            <span>Beragam Layanan.</span>
          </h1>

          <p>
            Selamat datang di SAPA, Sistem Akses Pelayanan dan
            Administrasi. Akses layanan informasi publik dan
            informasi pemagangan dengan lebih mudah, cepat,
            dan transparan.
          </p>

          <div className="hero-actions">
            <Link to="/informasi-publik" className="btn-primary">
              Jelajahi Informasi <ArrowRight size={18} />
            </Link>

            <Link to="/login" className="btn-secondary">
              Ajukan Permohonan
            </Link>
          </div>

          <div className="hero-note">
            <ShieldCheck size={17} />
            <span>Pelayanan informasi publik yang transparan dan terpercaya</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-card-icon">
              <FileText size={34} />
            </div>
            <h3>Pelayanan Informasi Publik</h3>
            <p>
              Akses informasi dan layanan PPID dalam satu platform.
            </p>
            <div className="hero-card-line" />
            <div className="hero-card-footer">
              <span>LAYANAN DIGITAL SAPA</span>
              <ArrowRight size={18} />
            </div>
          </div>

          <div className="hero-decoration decoration-one" />
          <div className="hero-decoration decoration-two" />
        </div>
      </section>

      <section className="services-section">
        <div className="section-heading">
          <span className="section-label">LAYANAN SAPA</span>
          <h2>Apa yang Anda butuhkan?</h2>
          <p>
            Pilih layanan yang sesuai dengan kebutuhan Anda.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                to={service.link}
                className="service-card"
                key={service.title}
              >
                <div className="service-icon">
                  <Icon size={25} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-link">
                  Selengkapnya <ArrowRight size={16} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="advantages-section">
        <div className="section-heading">
          <span className="section-label">KEMUDAHAN LAYANAN</span>
          <h2>Pelayanan lebih mudah dalam satu akses</h2>
        </div>

        <div className="advantages-grid">
          {advantages.map((item) => {
            const Icon = item.icon;

            return (
              <div className="advantage-item" key={item.title}>
                <div className="advantage-icon">
                  <Icon size={24} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
