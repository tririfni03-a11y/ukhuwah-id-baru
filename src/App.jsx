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
       const { data, error } = await supabase.auth.signInWithPassword({
  email,
  password
});

if (error) throw error;

setSession(data.session);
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

    const values = [
      { icon: '🤝', title: 'Peduli', desc: 'Kepedulian membuat kita lebih kuat.', color: '#edf3e8' },
      { icon: '🛡️', title: 'Menghargai', desc: 'Perbedaan bukan alasan untuk merendahkan.', color: '#e9f1f1' },
      { icon: '🫶', title: 'Melindungi', desc: 'Bersama menciptakan lingkungan aman.', color: '#f5eae5' },
      { icon: '💚', title: 'Menghormati', desc: 'Rasa hormat membangun kedamaian.', color: '#f8f0df' }
    ];

    const weekIcons = ['📣', '🚫', '💭', '🗣️', '⚠️', '🛡️', '🌱', '🏅'];

    const menuItems = [
      { name: 'Beranda', icon: '⌂' },
      { name: 'Pembelajaran', icon: '▤' },
      { name: 'Perpustakaan Materi', icon: '▣' },
      { name: 'Pengumpulan Tugas', icon: '➤' },
      { name: 'Kuis', icon: '✓' },
      { name: 'Refleksi Diri', icon: '♡' },
      { name: 'Progres', icon: '▥' },
      { name: 'Profil', icon: '●' }
    ];

    const cardStyle = {
      background: '#fff',
      border: '1px solid #e6e9df',
      borderRadius: 18,
      padding: 20,
      boxShadow: '0 5px 18px rgba(25, 65, 47, 0.05)'
    };

    const headingStyle = {
      color: '#176044',
      fontWeight: 800
    };

    return (
      <main style={{
        minHeight: '100vh',
        background: '#f4f6ef',
        color: '#203c31',
        fontFamily: 'inherit'
      }}>
        <div style={{
          display: 'flex',
          minHeight: '100vh'
        }}>
          <aside style={{
            width: 245,
            flexShrink: 0,
            background: 'linear-gradient(180deg, #123f30, #176044)',
            color: '#fff',
            padding: '28px 18px',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{ padding: '0 10px 28px' }}>
              <h2 style={{ margin: 0, fontSize: 23 }}>🌿 UKHUWAH.ID</h2>
              <small style={{ color: '#d6dfd2' }}>Ruang Kebersamaan</small>
            </div>

            <p style={{
              color: '#b8cbbb',
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: 1.5,
              paddingLeft: 10
            }}>
              MENU PESERTA
            </p>

            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveMenu(item.name)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 13,
                  width: '100%',
                  textAlign: 'left',
                  padding: '13px 14px',
                  marginBottom: 6,
                  border: 'none',
                  borderRadius: 12,
                  cursor: 'pointer',
                  background: activeMenu === item.name ? '#f3dfb5' : 'transparent',
                  color: activeMenu === item.name ? '#164c38' : '#f4f5ef',
                  fontWeight: activeMenu === item.name ? 800 : 500,
                  fontSize: 14
                }}
              >
                <span style={{ fontSize: 21, width: 25 }}>{item.icon}</span>
                {item.name}
              </button>
            ))}

            <div style={{
              marginTop: 'auto',
              padding: 16,
              color: '#f4dfb5',
              textAlign: 'center',
              fontFamily: 'Georgia, serif',
              fontStyle: 'italic',
              lineHeight: 1.6
            }}>
              Bersama kita ciptakan lingkungan kampus yang saling menghargai.
            </div>
          </aside>

          <div style={{ flex: 1, minWidth: 0 }}>
            <header style={{
              background: '#fff',
              padding: '16px 4%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap',
              borderBottom: '1px solid #e8eadf'
            }}>
              <div>
                <strong style={{ color: '#176044' }}>Ruang Kebersamaan</strong>
                <div style={{ fontSize: 12, color: '#829185' }}>
                  Belajar peduli, tumbuh bersama.
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 13, color: '#315443' }}>
                  Halo, {participantName}
                </span>
                <button
                  onClick={handleLogout}
                  style={{
                    background: '#fff',
                    color: '#176044',
                    border: '1px solid #bd9b5e',
                    borderRadius: 10,
                    padding: '10px 16px',
                    cursor: 'pointer',
                    fontWeight: 700
                  }}
                >
                  Keluar
                </button>
              </div>
            </header>

            <section style={{ padding: '28px 4%' }}>
              {activeMenu === 'Beranda' && (
                <>
                  <div style={{
                    background: 'linear-gradient(110deg, #dcebdc, #f8efd9)',
                    borderRadius: 22,
                    padding: '30px 28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 20,
                    flexWrap: 'wrap',
                    overflow: 'hidden'
                  }}>
                    <div style={{ flex: '1 1 280px' }}>
                      <span style={{
                        color: '#64856b',
                        fontSize: 12,
                        fontWeight: 800,
                        letterSpacing: 1.5
                      }}>
                        KAMPANYE ANTI-BULLYING
                      </span>
                      <h1 style={{
                        color: '#123f30',
                        fontSize: 'clamp(27px, 4vw, 42px)',
                        lineHeight: 1.15,
                        margin: '12px 0'
                      }}>
                        Bersama Melawan Bullying, Membangun Ukhuwah.
                      </h1>
                      <p style={{ color: '#405c4b', lineHeight: 1.7 }}>
                        Karena kita semua berharga dan berhak merasa aman.
                        Mari membangun pertemanan yang positif.
                      </p>
                      <button
                        onClick={() => setActiveMenu('Pembelajaran')}
                        style={{
                          background: '#176044',
                          color: '#fff',
                          border: 'none',
                          borderRadius: 30,
                          padding: '13px 22px',
                          cursor: 'pointer',
                          fontWeight: 800
                        }}
                      >
                        Mulai Pembelajaran →
                      </button>
                    </div>

                    <div style={{
                      flex: '0 1 300px',
                      minHeight: 190,
                      borderRadius: 20,
                      background: 'rgba(255,255,255,0.55)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 65,
                      gap: 5
                    }}>
                      <span>👨🏻‍🎓</span>
                      <span>👩🏻‍🎓</span>
                      <span>🧕🏻</span>
                    </div>
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                    gap: 14,
                    marginTop: 22
                  }}>
                    {values.map((value) => (
                      <div key={value.title} style={{
                        ...cardStyle,
                        background: value.color
                      }}>
                        <div style={{ fontSize: 30 }}>{value.icon}</div>
                        <h3 style={{ ...headingStyle, margin: '10px 0 5px' }}>
                          {value.title}
                        </h3>
                        <p style={{
                          fontSize: 13,
                          lineHeight: 1.5,
                          margin: 0,
                          color: '#53675a'
                        }}>
                          {value.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: 30 }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 10
                    }}>
                      <h2 style={headingStyle}>🌱 Perjalanan Pembelajaran</h2>
                      <span style={{ fontSize: 13, color: '#829185' }}>
                        8 Minggu Pembelajaran
                      </span>
                    </div>

                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(205px, 1fr))',
                      gap: 14,
                      marginTop: 14
                    }}>
                      {weeks.map((week, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setSelectedWeek(index + 1);
                            setActiveMenu('Detail Minggu');
                          }}
                          style={{
                            ...cardStyle,
                            textAlign: 'left',
                            cursor: 'pointer',
                            color: '#203c31',
                            transition: 'transform .2s'
                          }}
                        >
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 13
                          }}>
                            <div style={{
                              width: 58,
                              height: 58,
                              borderRadius: 15,
                              background: index % 2 === 0 ? '#e9f0df' : '#f7eddb',
                              display: 'grid',
                              placeItems: 'center',
                              fontSize: 30,
                              flexShrink: 0
                            }}>
                              {weekIcons[index]}
                            </div>
                            <div>
                              <small style={{
                                color: '#789681',
                                fontWeight: 800
                              }}>
                                MINGGU {index + 1}
                              </small>
                              <h3 style={{
                                margin: '5px 0 0',
                                fontSize: 15,
                                color: '#176044'
                              }}>
                                {week}
                              </h3>
                            </div>
                          </div>
                          <div style={{
                            marginTop: 16,
                            color: '#9a7840',
                            fontSize: 12,
                            fontWeight: 800
                          }}>
                            Lihat Pembelajaran →
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{
                    marginTop: 24,
                    padding: 22,
                    borderRadius: 18,
                    background: 'linear-gradient(100deg, #e4eddd, #f4ead5)',
                    color: '#315443',
                    lineHeight: 1.7
                  }}>
                    <strong>💚 Pesan untuk kita semua</strong>
                    <p style={{ marginBottom: 0 }}>
                      Tidak harus menjadi orang paling kuat untuk melindungi
                      seseorang. Cukup berani peduli dan tidak membiarkan
                      perundungan terjadi.
                    </p>
                  </div>
                </>
              )}

              {activeMenu === 'Pembelajaran' && (
                <>
                  <h1 style={headingStyle}>Perjalanan Pembelajaran</h1>
                  <p>Jelajahi delapan minggu pembelajaran UKHUWAH.ID.</p>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                    gap: 16
                  }}>
                    {weeks.map((week, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setSelectedWeek(index + 1);
                          setActiveMenu('Detail Minggu');
                        }}
                        style={{ ...cardStyle, textAlign: 'left', cursor: 'pointer' }}
                      >
                        <div style={{ fontSize: 35 }}>{weekIcons[index]}</div>
                        <small style={{ color: '#789681', fontWeight: 800 }}>
                          MINGGU {index + 1}
                        </small>
                        <h3 style={headingStyle}>{week}</h3>
                        <span style={{ color: '#9a7840', fontWeight: 700 }}>
                          Buka Minggu →
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {activeMenu === 'Detail Minggu' && (
                <div style={cardStyle}>
                  <button
                    onClick={() => setActiveMenu('Pembelajaran')}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: '#176044',
                      cursor: 'pointer',
                      fontWeight: 800
                    }}
                  >
                    ← Kembali ke Pembelajaran
                  </button>
                  <div style={{ fontSize: 48, marginTop: 20 }}>
                    {weekIcons[selectedWeek - 1]}
                  </div>
                  <h1 style={headingStyle}>Minggu {selectedWeek}</h1>
                  <h2>{weeks[selectedWeek - 1]}</h2>
                  <p>
                    Materi, tugas, dan kuis minggu ini akan tersedia
                    setelah materi diunggah oleh admin.
                  </p>
                </div>
              )}

              {activeMenu === 'Perpustakaan Materi' && (
                <div style={cardStyle}>
                  <h1 style={headingStyle}>📚 Perpustakaan Materi</h1>
                  <p>Kumpulan materi pembelajaran UKHUWAH.ID.</p>
                </div>
              )}

              {activeMenu === 'Pengumpulan Tugas' && (
                <div style={cardStyle}>
                  <h1 style={headingStyle}>📝 Pengumpulan Tugas</h1>
                  <p>Tempat mengumpulkan tugas pembelajaran mingguan.</p>
                </div>
              )}

              {activeMenu === 'Kuis' && (
                <div style={cardStyle}>
                  <h1 style={headingStyle}>✏️ Kuis Pembelajaran</h1>
                  <p>Uji pemahamanmu setelah menyelesaikan tugas mingguan.</p>
                </div>
              )}

              {activeMenu === 'Refleksi Diri' && (
                <div style={cardStyle}>
                  <h1 style={headingStyle}>💭 Refleksi Diri</h1>
                  <p>Ruang untuk merenungkan pengalaman dan pembelajaranmu.</p>
                </div>
              )}

              {activeMenu === 'Progres' && (
                <div style={cardStyle}>
                  <h1 style={headingStyle}>📊 Progres Pembelajaran</h1>
                  <p>
                    Informasi progres akan ditampilkan setelah fitur
                    pencatatan progres terhubung ke database.
                  </p>
                </div>
              )}

              {activeMenu === 'Profil' && (
                <div style={{ ...cardStyle, maxWidth: 600 }}>
                  <h1 style={headingStyle}>👤 Profil Peserta</h1>
                  <p><strong>Nama:</strong> {participantName}</p>
                  <p><strong>NIM:</strong> {profile?.nim || '-'}</p>
                  <p><strong>Angkatan:</strong> {profile?.angkatan || '-'}</p>
                  <p><strong>Institusi:</strong> {profile?.institution || '-'}</p>
                  <p><strong>Program Studi:</strong> {profile?.study_program || '-'}</p>
                  <p><strong>Email:</strong> {session.user?.email || '-'}</p>
                </div>
              )}
            </section>
          </div>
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
