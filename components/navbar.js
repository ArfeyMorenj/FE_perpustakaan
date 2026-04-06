import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [showDropdownSiswa, setShowDropdownSiswa] = useState(false);
  const [showDropdownBuku, setShowDropdownBuku] = useState(false);

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark app-navbar fixed-top">
        <div className="container">
          <Link className="navbar-brand app-brand" href="/">
            <span className="app-brand-mark">P</span>
            <span>Perpustakaan</span>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarCollapse"
            aria-controls="navbarCollapse"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse app-navbar-collapse" id="navbarCollapse">
            <ul className="navbar-nav me-auto mb-3 mb-lg-0 app-nav-list">
              <li className="nav-item dropdown">
                <button
                  type="button"
                  className="btn app-nav-button dropdown-toggle"
                  onClick={() => setShowDropdownSiswa(!showDropdownSiswa)}
                >
                  Siswa
                </button>
                <ul className={`dropdown-menu ${showDropdownSiswa ? 'show' : ''}`}>
                  <li><Link className="dropdown-item" href="/siswa">CRUD Siswa</Link></li>
                  <li><Link className="dropdown-item" href="/datasiswa">Data Siswa</Link></li>
                </ul>
              </li>

              <li className="nav-item dropdown">
                <button
                  type="button"
                  className="btn app-nav-button dropdown-toggle"
                  onClick={() => setShowDropdownBuku(!showDropdownBuku)}
                >
                  Buku
                </button>
                <ul className={`dropdown-menu ${showDropdownBuku ? 'show' : ''}`}>
                  <li><Link className="dropdown-item" href="/buku">CRUD Buku</Link></li>
                  <li><Link className="dropdown-item" href="/peminjaman">Peminjaman Buku</Link></li>
                  <li><Link className="dropdown-item" href="/pengembalian">Pengembalian Buku</Link></li>
                </ul>
              </li>
            </ul>

            <form className="d-flex app-search" role="search">
              <input className="form-control app-search-input" type="search" placeholder="Search" aria-label="Search" />
              <button className="btn app-search-button" type="submit">Search</button>
            </form>
          </div>
        </div>
      </nav>
      <div className="app-navbar-spacer" />
    </header>
  );
}
