
import React, { useState } from 'react';
import './style.css';

export default function App() {
  const [mode, setMode] = useState('login');

  return (
    <main className="app">
      <nav className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon">U</span>
          <span>UKHUWAH<span className="brand-dot">.ID</span></span>
        </a>
        <span className="nav-label">RUANG KEBERSAMAAN</span>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">RUANG TUMBUH BERSAMA</span>
          <h1>Bertumbuh Bersama,<br />
            <span>Membangun Ukhuwah.</span>
          </h1>
          <p>
            Membangun lingkungan pertemanan yang positif,
            saling menghargai, peduli, dan bebas dari bullying.
          </p>
          <div className="hero-note">
            Belajar peduli. Tumbuh bersama. Saling menghargai.
          </div>
        </div>

        <div className="login-card">
          <span className="card-eyebrow">SELAMAT DATANG</span>
          <h2>{mode === 'login' ? 'Masuk ke Akun' : 'Buat Akun Baru'}</h2>
          <p className="card-description">
            {mode === 'login'
              ? 'Lanjutkan perjalanan belajar dan bertumbuh bersama.'
              : 'Bergabunglah dalam ruang kebersamaan UKHUWAH.ID.'}
          </p>

          {mode === 'register' && (
            <label>
              Nama lengkap
              <input type="text" placeholder="Masukkan nama lengkap" />
            </label>
          )}

          <label>
            Email
            <input type="email" placeholder="nama@email.com" />
          </label>

          <label>
            Password
            <input type="password" placeholder="Masukkan password" />
          </label>

          <button className="primary-button" type="button">
            {mode === 'login' ? 'Masuk' : 'Daftar Akun'}
          </button>

          <p className="switch-mode">
            {mode === 'login' ? 'Belum punya akun?' : 'Sudah punya akun?'}
            {' '}
            <button type="button" onClick={() =>
              setMode(mode === 'login' ? 'register' : 'login')
            }>
              {mode === 'login' ? 'Daftar sekarang' : 'Masuk'}
            </button>
          </p>
        </div>
      </section>

      <footer>
        © 2026 UKHUWAH.ID · Ruang Kebersamaan
      </footer>
    </main>
  );
}
