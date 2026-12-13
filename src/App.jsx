import React, { useState } from 'react';
import { supabase } from './supabase';
import './style.css';
export default function App() {
  
const [mode, setMode] = useState('login');
const [showLogin, setShowLogin] = useState(false);

const [fullName, setFullName] = useState('');
const [nim, setNim] = useState('');
const [angkatan, setAngkatan] = useState('');
const [institution, setInstitution] = useState('');
const [studyProgram, setStudyProgram] = useState('');
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [authMessage, setAuthMessage] = useState('');
const [loading, setLoading] = useState(false);

const handleAuth = async () => {
  setAuthMessage('');

  if (!email || !password) {
    setAuthMessage('Email dan password wajib diisi.');
    return;
  }

  setLoading(true);

  try {
    if (mode === 'register') {
      if (!fullName || !nim || !angkatan || !institution || !studyProgram) {
        setAuthMessage('Semua data pendaftaran wajib diisi.');
        setLoading(false);
        return;
      }

      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            nim,
            angkatan,
            institution,
            study_program: studyProgram
          }
        }
      });

      if (error) throw error;

      setAuthMessage(
        'Pendaftaran berhasil. Silakan periksa email untuk konfirmasi akun jika diminta.'
      );
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      setAuthMessage('Login berhasil!');
      window.location.reload();
    }
  } catch (error) {
    setAuthMessage(error.message || 'Terjadi kesalahan.');
  } finally {
    setLoading(false);
  }
};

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
    <h2>Sebuah Cerita, Sebuah Kesadaran.</h2>
    <p>
      Karena setiap perkataan memiliki arti,
      dan setiap orang berhak diperlakukan dengan baik.
    </p>
  </div>

  <div className="comic-grid story-grid">
    <article className="comic-panel story-panel panel-one">
      <div className="comic-number">01</div>
      <div className="story-scene">
        <span className="scene-label">SEBUAH CELAAN</span>
        <span className="story-symbol">“ ”</span>
        <p>“Ah, dia memang berbeda dari kita.”</p>
      </div>
      <div className="comic-copy">
        <h3>Candaan yang Melukai</h3>
        <p>
          Sesuatu yang dianggap lucu oleh sebagian orang
          belum tentu menyenangkan bagi orang lain.
        </p>
      </div>
    </article>

    <article className="comic-panel story-panel panel-two">
      <div className="comic-number">02</div>
      <div className="story-scene">
        <span className="scene-label">LUKA YANG TAK TERLIHAT</span>
        <span className="story-symbol">...</span>
        <p>“Aku hanya ingin dihargai.”</p>
      </div>
      <div className="comic-copy">
        <h3>Perasaan yang Terabaikan</h3>
        <p>
          Perundungan dapat membuat seseorang merasa
          tidak nyaman, tersisih, dan kehilangan rasa aman.
        </p>
      </div>
    </article>

    <article className="comic-panel story-panel panel-three">
      <div className="comic-number">03</div>
      <div className="story-scene">
        <span className="scene-label">SEBUAH KEPEDULIAN</span>
        <span className="story-symbol">♡</span>
        <p>“Kamu tidak harus menghadapi ini sendiri.”</p>
      </div>
      <div className="comic-copy">
        <h3>Hadir untuk Sesama</h3>
        <p>
          Mendengarkan tanpa menghakimi dan memberi
          dukungan dapat menjadi awal sebuah perubahan.
        </p>
      </div>
    </article>

    <article className="comic-panel story-panel panel-four">
      <div className="comic-number">04</div>
      <div className="story-scene">
        <span className="scene-label">BERSAMA LEBIH BAIK</span>
        <span className="story-symbol">✦</span>
        <p>“Mari saling menghargai dan menguatkan.”</p>
      </div>
      <div className="comic-copy">
        <h3>Membangun Ukhuwah</h3>
        <p>
          Lingkungan kampus yang positif tumbuh dari
          kepedulian dan sikap saling menghormati.
        </p>
      </div>
    </article>
  </div>

  <div className="comic-message">
    <span className="eyebrow">PESAN UNTUK KITA</span>
    <h3>
      Ukhuwah bukan tentang siapa yang paling kuat,
      tetapi bagaimana kita saling menguatkan.
    </h3>
    <p>
      Mari wujudkan lingkungan kampus yang ramah,
      peduli, dan bebas dari bullying.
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
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />
    </label>

    <label>
      NIM
      <input
        type="text"
        placeholder="Masukkan NIM"
        value={nim}
        onChange={(e) => setNim(e.target.value)}
      />
    </label>

    <label>
      Angkatan
      <input
        type="text"
        placeholder="Contoh: 2024"
        value={angkatan}
        onChange={(e) => setAngkatan(e.target.value)}
      />
    </label>

    <label>
      Institusi
      <input
        type="text"
        placeholder="Nama institusi"
        value={institution}
        onChange={(e) => setInstitution(e.target.value)}
      />
    </label>

    <label>
      Program studi
      <input
        type="text"
        placeholder="Nama program studi"
        value={studyProgram}
        onChange={(e) => setStudyProgram(e.target.value)}
      />
    </label>
  </>
)}

<label>
  Email
  <input
    type="email"
    placeholder="nama@email.com"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
</label>

<label>
  Password
  <input
    type="password"
    placeholder="Masukkan password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />
</label>

{authMessage && (
  <p className="auth-message">{authMessage}</p>
)}

<button
  className="primary-button"
  type="button"
  onClick={handleAuth}
  disabled={loading}
>
  {loading
    ? 'Memproses...'
    : mode === 'login'
      ? 'Masuk'
      : 'Daftar Akun'}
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


<section className="creator-section">
  <div className="creator-heading">
    <span className="eyebrow">DI BALIK UKHUWAH.ID</span>
    <h2>Mengenal Pencipta</h2>
    <p>
      Sebuah gagasan untuk membangun ruang pertemanan
      yang lebih positif dan penuh kepedulian.
    </p>
  </div>

  {/* FOTO DAN PROFIL PENCIPTA */}
  <div className="creator-card">

    <div className="creator-photo">
      <img
        src="/profil-pencipta.jpg.jpeg"
        alt="Foto Pencipta UKHUWAH.ID"
      />
    </div>

    <div className="creator-info">
      <span className="creator-label">
        PENCIPTA & PENGEMBANG
      </span>

      <h3>Tri Rifni Rosita</h3>

      <div className="creator-line"></div>

      <p>
        UKHUWAH.ID dikembangkan sebagai ruang
        pembelajaran untuk menumbuhkan kepedulian,
        membangun lingkungan pertemanan yang positif,
        serta meningkatkan kesadaran tentang pencegahan
        bullying di lingkungan kampus.
      </p>

      <div className="creator-motto">
        "Bertumbuh Bersama, Membangun Ukhuwah."
      </div>
    </div>

  </div>

  {/* TIGA NILAI UTAMA */}
  
<div className="creator-values">
  <div className="creator-value">
    <span>♡</span>
    <h4>Peduli</h4>
    <p>Peka terhadap perasaan dan keadaan sesama.</p>
  </div>

  <div className="creator-value">
    <span>✧</span>
    <h4>Menghargai</h4>
    <p>Menerima perbedaan dan menghargai pendapat orang lain.</p>
  </div>

  <div className="creator-value">
    <span>✦</span>
    <h4>Melindungi</h4>
    <p>Bersama mencegah bullying dan menjaga sesama.</p>
  </div>

  <div className="creator-value">
    <span>❖</span>
    <h4>Menghormati</h4>
    <p>Menjaga sikap dan memperlakukan setiap orang dengan baik.</p>
  </div>
</div>


  {/* KOLOM HARAPAN */}
  <div className="creator-hope">
    <span className="creator-label">SEBUAH HARAPAN</span>

    <h3>
      Bersama Membangun Lingkungan yang Lebih Peduli
    </h3>

    <p>
      UKHUWAH.ID hadir sebagai ruang pembelajaran untuk
      menumbuhkan kesadaran, kepedulian, dan sikap saling
      menghargai. Melalui materi, refleksi, dan kegiatan
      pembelajaran, diharapkan setiap peserta mampu menjadi
      bagian dari perubahan positif serta ikut menciptakan
      lingkungan kampus yang bebas dari bullying.
    </p>

    <div className="creator-hope-quote">
      “Perbedaan bukan alasan untuk merendahkan,
      melainkan kesempatan untuk saling memahami.”
    </div>
  </div>

</section>


      <footer>
        © 2026 UKHUWAH.ID · Ruang Kebersamaan
      </footer>
    </main>
  );
}
