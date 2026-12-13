
import React, { useState } from 'react';
import './style.css';

export default function App() {
  const [mode, setMode] = useState('login');
  const [showLogin, setShowLogin] = useState(false);

  const openLogin = () => {
    setMode('login');
    setShowLogin(true);
  };

  const closeLogin = () => {
    setShowLogin(false);
  };

  return (
    <main className="app">
      <nav className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon">U</span>
          <span>
            UKHUWAH<span className="brand-dot">.ID</span>
          </span>
        </a>
        <span className="nav-label">RUANG KEBERSAMAAN</span>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">RUANG TUMBUH BERSAMA</span>

          <h1>
            Bertumbuh Bersama,<br />
            <span>Membangun Ukhuwah.</span>
          </h1>

          <p>
            Membangun lingkungan pertemanan yang positif,
            saling menghargai, peduli, dan bebas dari bullying.
          </p>

          <div className="hero-note">
            Belajar peduli. Tumbuh bersama. Saling menghargai.
          </div>

          <button
            className="primary-button hero-login-button"
            type="button"
            onClick={openLogin}
          >
            Masuk ke UKHUWAH.ID
          </button>
        </div>
      </section>

      
<section className="comic-section">
  <div className="comic-heading">
    <span className="eyebrow">CERITA DAN REFLEKSI</span>
    <h2>Satu Candaan, Banyak Luka.</h2>
    <p>
      Pernahkah kita menganggap sesuatu sebagai candaan,
      padahal justru menyakiti perasaan orang lain?
    </p>
  </div>

  <div className="comic-image-wrapper">
    <img
      src="/comic-bullying.jpeg"
      alt="Komik edukasi pencegahan bullying di kampus"
      className="comic-image"
    />
  </div>

  <div className="comic-message">
    <span className="eyebrow">PESAN UNTUK KITA</span>
    <h3>
      Jangan jadikan luka orang lain sebagai bahan candaan.
    </h3>
    <p>
      Mulai dari diri sendiri, mari membangun lingkungan
      yang peduli, saling menghargai, dan bebas dari bullying.
    </p>
  </div>

  <div className="comic-action">
    <button
      className="primary-button"
      type="button"
      onClick={openLogin}
    >
      Mulai Perjalanan Belajar
    </button>
  </div>
</section>

      {showLogin && (
        <div
          className="login-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLogin();
          }}
        >
          <div
            className="login-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
          >
            <button
              className="login-close"
              type="button"
              onClick={closeLogin}
              aria-label="Tutup"
            >
              ×
            </button>

            <span className="card-eyebrow">SELAMAT DATANG</span>

            <h2 id="login-title">
              {mode === 'login' ? 'Masuk ke Akun' : 'Buat Akun Baru'}
            </h2>

            <p className="card-description">
              {mode === 'login'
                ? 'Lanjutkan perjalanan belajar dan bertumbuh bersama.'
                : 'Bergabunglah dalam ruang kebersamaan UKHUWAH.ID.'}
            </p>

            {mode === 'register' && (
              <>
                <label>
                  Nama lengkap
                  <input
                    type="text"
                    placeholder="Masukkan nama lengkap"
                  />
                </label>

                <label>
                  Institusi
                  <input
                    type="text"
                    placeholder="Nama institusi"
                  />
                </label>

                <label>
                  Program studi
                  <input
                    type="text"
                    placeholder="Nama program studi"
                  />
                </label>
              </>
            )}

            <label>
              Email
              <input type="email" placeholder="nama@email.com" />
            </label>

            <label>
              Password
              <input
                type="password"
                placeholder="Masukkan password"
              />
            </label>

            <button className="primary-button" type="button">
              {mode === 'login' ? 'Masuk' : 'Daftar Akun'}
            </button>

            <p className="switch-mode">
              {mode === 'login'
                ? 'Belum punya akun?'
                : 'Sudah punya akun?'}
              {' '}
              <button
                type="button"
                onClick={() =>
                  setMode(mode === 'login' ? 'register' : 'login')
                }
              >
                {mode === 'login' ? 'Daftar sekarang' : 'Masuk'}
              </button>
            </p>
          </div>
        </div>
      )}

      <footer>
        © 2026 UKHUWAH.ID · Ruang Kebersamaan
      </footer>
    </main>
  );
}
