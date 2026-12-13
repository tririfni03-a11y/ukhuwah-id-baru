import React, { useEffect, useState } from 'react';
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

  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [activeMenu, setActiveMenu] = useState('Beranda');
  const [selectedWeek, setSelectedWeek] = useState(1);

  useEffect(() => {
    let mounted = true;

    const loadProfile = async (user) => {
      if (!user) {
        if (mounted) setProfile(null);
        return;
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('full_name, nim, angkatan, institution, study_program, role')
        .eq('id', user.id)
        .maybeSingle();

      if (mounted) {
        if (error) {
          console.error('Gagal mengambil profil:', error.message);
        }

        setProfile(data || {
          full_name: user.user_metadata?.full_name || user.email,
          nim: user.user_metadata?.nim || '',
          angkatan: user.user_metadata?.angkatan || '',
          institution: user.user_metadata?.institution || '',
          study_program: user.user_metadata?.study_program || '',
          role: 'participant'
        });
      }
    };

    const initializeSession = async () => {
      const { data } = await supabase.auth.getSession();

      if (!mounted) return;

      const currentSession = data.session;
      setSession(currentSession);

      await loadProfile(currentSession?.user || null);

      if (mounted) setProfileLoading(false);
    };

    initializeSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        if (!mounted) return;

        setSession(nextSession);

        if (!nextSession) {
          setProfile(null);
          setProfileLoading(false);
        } else {
          setProfileLoading(true);

          Promise.resolve()
            .then(() => loadProfile(nextSession.user))
            .finally(() => {
              if (mounted) setProfileLoading(false);
            });
        }
      }
    );

    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setAuthMessage(error.message || 'Gagal keluar dari akun.');
      return;
    }

    setActiveMenu('Beranda');
    setShowLogin(false);
  };

  const weeks = [
    'Pengenalan',
    'Apa Itu Bullying?',
    'Mengapa Terjadi Bullying?',
    'Mengapa Menjadi Pembully?',
    'Apa Bahaya Bullying?',
    'Cara Mencegah Bullying!',
    'Ayo Bangkit dari Bullying!',
    'Evaluasi, Refleksi, dan Sertifikat'
  ];

  const handleAuth = async () => {
    setAuthMessage('');

    if (!email || !password) {
      setAuthMessage('Email dan password wajib diisi.');
      return;
    }

    setLoading(true);

    try {
      if (mode === 'register') {
        if (
          !fullName ||
          !nim ||
          !angkatan ||
          !institution ||
          !studyProgram
        ) {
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
        setShowLogin(false);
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

  if (profileLoading) {
    return (
      <div className="app">
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#176044',
          fontWeight: 700
        }}>
          Memuat UKHUWAH.ID...
        </div>
      </div>
    );
  }

  if (session) {
    const participantName =
      profile?.full_name ||
      session.user?.user_metadata?.full_name ||
      session.user?.email ||
      'Peserta';

    return (
      <main style={{
        minHeight: '100vh',
        background: '#f7f8f5',
        color: '#203c31',
        fontFamily: 'inherit'
      }}>
        <header style={{
          background: '#123f30',
          color: '#fff',
          padding: '18px 5%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12
        }}>
          <div>
            <h2 style={{ margin: 0 }}>UKHUWAH.ID</h2>
            <small>Ruang Kebersamaan</small>
          </div>

          <button
            onClick={handleLogout}
            style={{
              border: '1px solid #d6c18c',
              background: 'transparent',
              color: '#fff',
              padding: '10px 18px',
              borderRadius: 9,
              cursor: 'pointer'
            }}
          >
            Keluar
          </button>
        </header>

        <div style={{
          display: 'flex',
          minHeight: 'calc(100vh - 75px)'
        }}>
          <aside style={{
            width: 235,
            flexShrink: 0,
            background: '#fff',
            padding: 20,
            borderRight: '1px solid #e4e9e3'
          }}>
            <p style={{
              color: '#789681',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1
            }}>
              MENU PESERTA
            </p>

            {[
              'Beranda',
              'Pembelajaran',
              'Perpustakaan Materi',
              'Pengumpulan Tugas',
              'Kuis',
              'Refleksi Diri',
              'Progres',
              'Profil'
            ].map((menu) => (
              <button
                key={menu}
                onClick={() => setActiveMenu(menu)}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  padding: '12px 14px',
                  marginBottom: 7,
                  border: 'none',
                  borderRadius: 9,
                  cursor: 'pointer',
                  background: activeMenu === menu ? '#e6eee7' : 'transparent',
                  color: activeMenu === menu ? '#176044' : '#40564a',
                  fontWeight: activeMenu === menu ? 800 : 500
                }}
              >
                {menu}
              </button>
            ))}
          </aside>

          <section style={{
            flex: 1,
            padding: '32px 5%',
            minWidth: 0
          }}>
            {activeMenu === 'Beranda' && (
              <>
                <p style={{
                  color: '#789681',
                  fontWeight: 700
                }}>
                  RUANG KEBERSAMAAN
                </p>

                <h1 style={{
                  color: '#176044',
                  fontSize: 'clamp(25px, 4vw, 38px)',
                  marginBottom: 8
                }}>
                  Selamat Datang, {participantName}!
                </h1>

                <p>
                  Mari bertumbuh bersama dan membangun lingkungan
                  pertemanan yang positif.
                </p>

                <div style={{
                  marginTop: 28,
                  padding: 24,
                  background: '#fff',
                  borderRadius: 16,
                  border: '1px solid #e4e9e3'
                }}>
                  <h3 style={{ color: '#176044', marginTop: 0 }}>
                    Perjalanan Pembelajaran UKHUWAH.ID
                  </h3>
                  <p>
                    Ikuti pembelajaran selama delapan minggu untuk
                    memahami, mencegah, dan bangkit dari bullying.
                  </p>

                  <button
                    onClick={() => setActiveMenu('Pembelajaran')}
                    style={{
                      background: '#176044',
                      color: '#fff',
                      border: 'none',
                      borderRadius: 9,
                      padding: '12px 20px',
                      cursor: 'pointer',
                      fontWeight: 700
                    }}
                  >
                    Mulai Pembelajaran
                  </button>
                </div>
              </>
            )}

            {activeMenu === 'Pembelajaran' && (
              <>
                <h1 style={{ color: '#176044' }}>Pembelajaran</h1>
                <p>Materi pembelajaran UKHUWAH.ID selama delapan minggu.</p>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: 16,
                  marginTop: 24
                }}>
                  {weeks.map((week, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedWeek(index + 1);
                        setActiveMenu('Detail Minggu');
                      }}
                      style={{
                        textAlign: 'left',
                        padding: 20,
                        border: '1px solid #dce6dc',
                        borderRadius: 14,
                        background: '#fff',
                        cursor: 'pointer',
                        color: '#203c31'
                      }}
                    >
                      <strong style={{ color: '#789681' }}>
                        MINGGU {index + 1}
                      </strong>
                      <h3 style={{ marginBottom: 0 }}>
                        {week}
                      </h3>
                    </button>
                  ))}
                </div>
              </>
            )}

            {activeMenu === 'Detail Minggu' && (
              <>
                <button
                  onClick={() => setActiveMenu('Pembelajaran')}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    color: '#176044',
                    cursor: 'pointer',
                    fontWeight: 700
                  }}
                >
                  ← Kembali ke Pembelajaran
                </button>

                <h1 style={{ color: '#176044' }}>
                  Minggu {selectedWeek}
                </h1>

                <h2>{weeks[selectedWeek - 1]}</h2>

                <p>
                  Materi, tugas, dan kuis untuk minggu ini akan
                  ditampilkan di bagian pembelajaran.
                </p>
              </>
            )}

            {activeMenu === 'Perpustakaan Materi' && (
              <>
                <h1 style={{ color: '#176044' }}>Perpustakaan Materi</h1>
                <p>Kumpulan materi pembelajaran UKHUWAH.ID.</p>
              </>
            )}

            {activeMenu === 'Pengumpulan Tugas' && (
              <>
                <h1 style={{ color: '#176044' }}>Pengumpulan Tugas</h1>
                <p>Bagian pengumpulan tugas peserta.</p>
              </>
            )}

            {activeMenu === 'Kuis' && (
              <>
                <h1 style={{ color: '#176044' }}>Kuis</h1>
                <p>Bagian kuis pembelajaran mingguan.</p>
              </>
            )}

            {activeMenu === 'Refleksi Diri' && (
              <>
                <h1 style={{ color: '#176044' }}>Refleksi Diri</h1>
                <p>Bagian refleksi perjalanan pembelajaran.</p>
              </>
            )}

            {activeMenu === 'Progres' && (
              <>
                <h1 style={{ color: '#176044' }}>Progres Pembelajaran</h1>
                <p>Perkembangan pembelajaran peserta akan ditampilkan di sini.</p>
              </>
            )}

            {activeMenu === 'Profil' && (
              <>
                <h1 style={{ color: '#176044' }}>Profil Peserta</h1>

                <div style={{
                  background: '#fff',
                  padding: 22,
                  borderRadius: 14,
                  border: '1px solid #e4e9e3',
                  maxWidth: 550
                }}>
                  <p><strong>Nama:</strong> {participantName}</p>
                  <p><strong>NIM:</strong> {profile?.nim || '-'}</p>
                  <p><strong>Angkatan:</strong> {profile?.angkatan || '-'}</p>
                  <p><strong>Institusi:</strong> {profile?.institution || '-'}</p>
                  <p><strong>Program Studi:</strong> {profile?.study_program || '-'}</p>
                  <p><strong>Email:</strong> {session.user?.email || '-'}</p>
                </div>
              </>
            )}
          </section>
        </div>
      </main>
    );
  }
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
