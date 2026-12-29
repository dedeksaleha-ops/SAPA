
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import "../styles/Navbar.css";
import sapaLogo from "../assets/sapa-logo.webp";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const services = [
    { label: "Informasi Publik", path: "/informasi-publik" },
    { label: "Permohonan Informasi", path: "/permohonan" },
    { label: "Pengajuan Keberatan", path: "/keberatan" },
    { label: "Informasi Magang", path: "/magang" },
  ];

  const closeMenus = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand" onClick={closeMenus}>
        <img src={sapaLogo} alt="Logo SAPA" className="brand-logo" />
        <div>
          <h2>SAPA</h2>
          <span>Satu Akses, Beragam Layanan</span>
        </div>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <div className={`navbar-menu ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={closeMenus}>
          Beranda
        </Link>

        <div
          className="navbar-dropdown"
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => setDropdownOpen(false)}
        >
          <button
            className="dropdown-toggle"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            aria-expanded={dropdownOpen}
          >
            Jenis Layanan
            <ChevronDown
              size={16}
              className={dropdownOpen ? "chevron-rotate" : ""}
            />
          </button>

          <div className={`dropdown-menu ${dropdownOpen ? "show" : ""}`}>
            {services.map((service) => (
              <Link
                key={service.path}
                to={service.path}
                onClick={closeMenus}
              >
                {service.label}
              </Link>
            ))}
          </div>
        </div>

        <Link
          to="/login"
          className="navbar-login"
          onClick={closeMenus}
        >
          Masuk
        </Link>
      </div>
    </nav>
  );
}
