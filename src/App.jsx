
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700&display=swap');

:root {
  font-family: 'DM Sans', sans-serif;
  color: #263f33;
  background: #f6f8f5;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  --emerald: #176044;
  --deep: #123f30;
  --sage: #789681;
  --gold: #bd9b5e;
  --ivory: #f7f8f5;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}

button, input {
  font: inherit;
}

button {
  cursor: pointer;
}

.app {
  min-height: 100vh;
  background: var(--ivory);
}

/* HEADER */

.navbar {
  min-height: 82px;
  padding: 0 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255,255,255,.97);
  border-bottom: 1px solid #e7ece6;
  position: relative;
  z-index: 5;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--emerald);
  text-decoration: none;
  font-size: 21px;
  font-weight: 800;
  letter-spacing: 1px;
}

.brand-icon {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  color: #f7e9c8;
  background: linear-gradient(145deg, #207653, #10432f);
  border-radius: 14px;
  font-family: 'Playfair Display', serif;
  font-size: 26px;
  box-shadow: 0 5px 15px rgba(23,96,68,.18);
}

.brand-dot {
  color: var(--gold);
}

.nav-label {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2.2px;
  color: #718477;
}

/* HERO - FULL BACKGROUND PHOTO */

.hero {
  width: 100%;
  min-height: 650px;
  margin: 0;
  padding: 90px 8%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  background:
    linear-gradient(
      90deg,
      rgba(13, 54, 39, .82) 0%,
      rgba(24, 72, 52, .66) 48%,
      rgba(24, 72, 52, .30) 100%
    ),
    url("https://raw.githubusercontent.com/tririfni03-a11y/ukhuwah-id-baru/main/bullying-campus.jpg.jpeg")
    center 40% / cover no-repeat;
}

.hero-content {
  width: min(720px, 100%);
  padding: 20px 0;
  color: white;
}

.eyebrow,
.card-eyebrow {
  color: #c9ad75;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2.5px;
}

.hero h1 {
  margin: 25px 0 22px;
  color: #fff;
  font-family: 'Playfair Display', serif;
  font-size: clamp(38px, 5vw, 62px);
  line-height: 1.18;
  font-weight: 600;
}

.hero h1 span {
  color: #e5c98e;
}

.hero-content > p {
  max-width: 560px;
  color: rgba(255,255,255,.91);
  font-size: 16px;
  line-height: 1.9;
}

.hero-note {
  margin-top: 30px;
  padding: 13px 18px;
  border-left: 3px solid #d4b477;
  color: #fff4d9;
  font-size: 13px;
  font-weight: 600;
  background: rgba(255,255,255,.09);
  display: inline-block;
  backdrop-filter: blur(5px);
}

.hero-login-button {
  max-width: 230px;
  display: block;
  margin-top: 28px;
  background: linear-gradient(110deg, #bd9b5e, #d4b77e);
  color: #173d2c;
}

/* BUTTON */

.primary-button {
  width: 100%;
  min-height: 51px;
  margin-top: 8px;
  padding: 0 20px;
  border: 0;
  border-radius: 11px;
  background: linear-gradient(110deg, #176044, #4f8063);
  color: white;
  font-weight: 700;
  transition: .25s;
}

.primary-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 9px 22px rgba(23,96,68,.23);
}

/* COMIC SECTION */

.comic-section {
  padding: 90px 8% 75px;
  background:
    radial-gradient(circle at 90% 10%, #e5eee5 0, transparent 28%),
    #f7f8f5;
}

.comic-heading {
  max-width: 760px;
  margin: 0 auto 42px;
  text-align: center;
}

.comic-heading h2 {
  margin: 15px 0;
  color: var(--deep);
  font-family: 'Playfair Display', serif;
  font-size: clamp(30px, 4vw, 44px);
}

.comic-heading p {
  color: #718077;
  font-size: 15px;
  line-height: 1.8;
}

.comic-grid {
  max-width: 1200px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 25px;
}

.comic-panel {
  position: relative;
  overflow: hidden;
  background: white;
  border: 1px solid #e6ebe3;
  border-radius: 20px;
  box-shadow: 0 12px 35px rgba(35,70,48,.07);
  transition: .25s;
}

.comic-panel:hover {
  transform: translateY(-5px);
  box-shadow: 0 18px 38px rgba(35,70,48,.12);
}

.comic-number {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 2;
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  color: white;
  background: var(--emerald);
  border: 2px solid rgba(255,255,255,.8);
  border-radius: 12px;
  font-weight: 800;
  font-size: 12px;
}

.scene-one,
.scene-two,
.scene-three,
.scene-four {
  min-height: 220px;
  padding: 25px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(145deg, #dce9df, #edf1e9);
}

.scene-two {
  background: linear-gradient(145deg, #e9e5dc, #f3eee7);
}

.scene-three {
  background: linear-gradient(145deg, #d9e9e0, #eaf1eb);
}

.scene-four {
  background: linear-gradient(145deg, #dcebe0, #f2eddf);
}

.scene-label {
  align-self: flex-end;
  color: #45634f;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.7px;
}

.scene-characters {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 28px;
  font-size: 58px;
  padding: 10px;
}

.thought {
  color: #8a927f;
  font-size: 25px;
}

.comic-copy {
  padding: 24px 25px 27px;
}

.comic-copy h3 {
  margin: 0 0 10px;
  color: var(--deep);
  font-family: 'Playfair Display', serif;
  font-size: 22px;
}

.comic-copy p {
  margin: 0;
  color: #738078;
  font-size: 13px;
  line-height: 1.8;
}

/* COMIC MESSAGE */

.comic-message {
  max-width: 900px;
  margin: 55px auto 30px;
  padding: 40px;
  text-align: center;
  background: linear-gradient(135deg, #174f39, #285f48);
  border: 1px solid rgba(189,155,94,.4);
  border-radius: 22px;
  box-shadow: 0 16px 40px rgba(23,79,57,.13);
}

.comic-message h3 {
  margin: 15px 0;
  color: #fff;
  font-family: 'Playfair Display', serif;
  font-size: clamp(23px, 3vw, 32px);
}

.comic-message p {
  max-width: 650px;
  margin: auto;
  color: #e0ebe2;
  font-size: 14px;
  line-height: 1.9;
}

.comic-action {
  max-width: 260px;
  margin: 30px auto 0;
}

/* LOGIN POPUP */

.login-overlay {
  position: fixed;
  inset: 0;
  z-index: 20;
  padding: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
  background: rgba(11,35,25,.72);
  backdrop-filter: blur(7px);
}

.login-card {
  position: relative;
  width: min(460px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  padding: 42px;
  background: rgba(255,255,255,.98);
  border: 1px solid #e4e9df;
  border-radius: 24px;
  box-shadow: 0 24px 75px rgba(0,0,0,.24);
}

.login-close {
  position: absolute;
  top: 14px;
  right: 17px;
  width: 35px;
  height: 35px;
  border: 0;
  border-radius: 50%;
  background: #edf2ec;
  color: #315d4b;
  font-size: 25px;
}

.login-card h2 {
  margin: 15px 0 8px;
  color: #294d3c;
  font-family: 'Playfair Display', serif;
  font-size: 32px;
}

.card-description {
  margin-bottom: 25px;
  color: #829087;
  font-size: 13px;
  line-height: 1.7;
}

.login-card label {
  display: block;
  margin-bottom: 17px;
  color: #425c4b;
  font-size: 12px;
  font-weight: 700;
}

.login-card input {
  display: block;
  width: 100%;
  height: 49px;
  margin-top: 9px;
  padding: 0 14px;
  border: 1px solid #dfe6dc;
  border-radius: 10px;
  outline: none;
  background: #fbfcfa;
  color: #294d3c;
}

.login-card input:focus {
  border-color: #779b80;
  box-shadow: 0 0 0 3px rgba(119,155,128,.12);
}

.switch-mode {
  margin-top: 24px;
  text-align: center;
  color: #87938a;
  font-size: 12px;
}

.switch-mode button {
  padding: 0;
  border: 0;
  background: transparent;
  color: #a17d45;
  font-weight: 800;
}

/* FOOTER */

footer {
  padding: 25px;
  border-top: 1px solid #e3e9e0;
  color: #87938a;
  text-align: center;
  font-size: 12px;
  background: white;
}

/* RESPONSIVE */

@media (max-width: 800px) {
  .navbar {
    min-height: 72px;
    padding: 0 6%;
  }

  .brand {
    font-size: 17px;
  }

  .brand-icon {
    width: 39px;
    height: 39px;
  }

  .nav-label {
    font-size: 8px;
    letter-spacing: 1px;
  }

  .hero {
    min-height: 580px;
    padding: 65px 7%;
    background-position: 55% center;
  }

  .hero h1 {
    font-size: clamp(35px, 8vw, 48px);
  }

  .hero-content > p {
    font-size: 14px;
  }

  .comic-section {
    padding: 65px 6%;
  }

  .comic-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .scene-one,
  .scene-two,
  .scene-three,
  .scene-four {
    min-height: 200px;
  }

  .comic-message {
    padding: 30px 22px;
  }

  .login-card {
    padding: 35px 25px;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition: none !important;
  }
}
/* ===== NAVBAR HIJAU EMERALD ===== */
.navbar {
  background: linear-gradient(110deg, #123f30, #176044) !important;
  border-bottom: 1px solid rgba(189, 155, 94, 0.45);
}

.brand {
  color: #ffffff !important;
}

.brand-icon {
  background: linear-gradient(145deg, #bd9b5e, #dfc58e) !important;
  color: #123f30 !important;
}

.brand-dot {
  color: #dfc58e !important;
}

.nav-label {
  color: #e5d5ae !important;
}

/* ===== TULISAN HERO DI TENGAH ===== */
.hero {
  justify-content: center !important;
  text-align: center !important;
}

.hero-content {
  width: min(850px, 100%) !important;
  margin: 0 auto !important;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  text-align: center !important;
}

.hero-content > p {
  margin-left: auto !important;
  margin-right: auto !important;
}

.hero-note {
  border-left: 0 !important;
  border-bottom: 2px solid #d4b477;
}

.hero-login-button {
  margin-left: auto !important;
  margin-right: auto !important;
}

/* ===== KOMIK UTUH UKHUWAH.ID ===== */
.comic-image-wrapper {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid #e4e9df;
  border-radius: 20px;
  background: #ffffff;
  box-shadow: 0 16px 40px rgba(23, 63, 48, 0.12);
}

.comic-image {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}

@media (max-width: 768px) {
  .comic-image-wrapper {
    border-radius: 12px;
  }
}

/* ===== KONTEN PENGENALAN UKHUWAH.ID ===== */
.reflection-content {
  max-width: 1200px;
  margin: 45px auto 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.reflection-item {
  padding: 30px 26px;
  background: #ffffff;
  border: 1px solid #e3eae2;
  border-radius: 18px;
  box-shadow: 0 10px 28px rgba(23, 63, 48, 0.06);
}

.reflection-item > span {
  color: #bd9b5e;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 2px;
}

.reflection-item h3 {
  margin: 18px 0 12px;
  color: #123f30;
  font-family: 'Playfair Display', serif;
  font-size: 21px;
}

.reflection-item p {
  margin: 0;
  color: #718077;
  font-size: 13px;
  line-height: 1.9;
}

@media (max-width: 768px) {
  .reflection-content {
    grid-template-columns: 1fr;
  }
}

/* ===== EDITORIAL COMIC STORY ===== */
.story-grid {
  gap: 24px;
}

.story-panel {
  border-radius: 17px;
}

.story-scene {
  min-height: 205px;
  padding: 25px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  background: linear-gradient(145deg, #e1ebe2, #f1f4ed);
}

.panel-two .story-scene {
  background: linear-gradient(145deg, #eee8df, #f7f2e9);
}

.panel-three .story-scene {
  background: linear-gradient(145deg, #dcebe2, #edf4ed);
}

.panel-four .story-scene {
  background: linear-gradient(145deg, #e9ebdd, #f5f1e4);
}

.story-scene .scene-label {
  align-self: center;
  margin-bottom: 18px;
}

.story-symbol {
  color: #bd9b5e;
  font-family: 'Playfair Display', serif;
  font-size: 65px;
  line-height: 1;
  font-weight: 700;
}

.story-scene p {
  max-width: 260px;
  margin: 12px 0 0;
  color: #315642;
  font-family: 'Playfair Display', serif;
  font-size: 19px;
  font-weight: 600;
  line-height: 1.5;
}

.story-panel .comic-copy {
  min-height: 155px;
}

.story-panel .comic-copy h3 {
  font-size: 21px;
}

.story-panel .comic-copy p {
  line-height: 1.8;
}

@media (max-width: 768px) {
  .story-grid {
    grid-template-columns: 1fr;
  }

  .story-scene {
    min-height: 175px;
  }
}

/* ===== PERBAIKAN PANEL CERITA ===== */

.story-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  width: 100%;
}

.story-panel {
  min-width: 0;
  width: 100%;
  overflow: hidden;
}

.story-scene {
  width: 100%;
  min-width: 0;
  padding: 28px 20px;
  text-align: center;
  overflow-wrap: anywhere;
}

.story-scene .scene-label {
  max-width: 100%;
  text-align: center;
  overflow-wrap: anywhere;
}

.story-scene p {
  width: 100%;
  max-width: 260px;
  margin: 12px auto 0;
  text-align: center;
  line-height: 1.6;
  overflow-wrap: break-word;
  word-break: normal;
}

.story-symbol {
  line-height: 1.1;
}

.story-panel .comic-copy {
  width: 100%;
  min-width: 0;
  padding: 24px;
  overflow-wrap: break-word;
}

.story-panel .comic-copy h3 {
  line-height: 1.4;
  overflow-wrap: break-word;
}

.story-panel .comic-copy p {
  line-height: 1.8;
  overflow-wrap: break-word;
  word-break: normal;
}

@media (max-width: 768px) {
  .story-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* ===== PROFIL PENCIPTA UKHUWAH.ID ===== */
.creator-section {
  padding: 85px 8%;
  background: #eef3ed;
}

.creator-heading {
  max-width: 700px;
  margin: 0 auto 40px;
  text-align: center;
}

.creator-heading h2 {
  color: #123f30;
  font-family: 'Playfair Display', serif;
  font-size: clamp(30px, 4vw, 42px);
  margin: 15px 0;
}

.creator-heading p {
  color: #718077;
  line-height: 1.8;
}

.creator-card {
  max-width: 950px;
  margin: auto;
  padding: 38px;
  display: grid;
  grid-template-columns: 230px 1fr;
  align-items: center;
  gap: 38px;
  background: white;
  border: 1px solid #dfe8dc;
  border-radius: 22px;
  box-shadow: 0 15px 40px rgba(23, 63, 48, .08);
}

.creator-photo {
  min-height: 270px;
  display: grid;
  place-items: center;
  border-radius: 17px;
  background: linear-gradient(145deg, #174f39, #789681);
  border: 1px solid #bd9b5e;
}

.creator-photo span {
  color: #e5cf9d;
  font-family: 'Playfair Display', serif;
  font-size: 76px;
}

.creator-label {
  color: #bd9b5e;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2px;
}

.creator-info h3 {
  margin: 13px 0;
  color: #123f30;
  font-family: 'Playfair Display', serif;
  font-size: 30px;
}

.creator-line {
  width: 65px;
  height: 3px;
  margin: 18px 0;
  background: #bd9b5e;
}

.creator-info p {
  color: #718077;
  font-size: 14px;
  line-height: 1.9;
}

.creator-motto {
  margin-top: 22px;
  color: #456b53;
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: 15px;
}

@media (max-width: 768px) {
  .creator-section {
    padding: 65px 6%;
  }

  .creator-card {
    grid-template-columns: 1fr;
    padding: 25px;
    gap: 25px;
  }

  .creator-photo {
    min-height: 220px;
  }

  .creator-info h3 {
    font-size: 26px;
  }
}

/* ===== PROFIL PENCIPTA: DUA KOLOM ===== */

.creator-card {
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  padding: 35px;
  display: grid;
  grid-template-columns: minmax(200px, 0.8fr) minmax(0, 1.5fr);
  gap: 35px;
  align-items: center;
  overflow: hidden;
}

.creator-photo {
  width: 100%;
  min-width: 0;
  min-height: 280px;
  overflow: hidden;
}

.creator-info {
  width: 100%;
  min-width: 0;
  overflow-wrap: break-word;
}

.creator-info h3 {
  font-size: clamp(22px, 3vw, 30px);
  overflow-wrap: anywhere;
}

.creator-info p {
  width: 100%;
  max-width: 100%;
  line-height: 1.8;
  overflow-wrap: break-word;
  word-break: normal;
}

.creator-motto {
  max-width: 100%;
  line-height: 1.7;
  overflow-wrap: break-word;
}

@media (max-width: 700px) {
  .creator-card {
    grid-template-columns: minmax(0, 1fr);
    padding: 22px;
    gap: 24px;
  }

  .creator-photo {
    min-height: 210px;
  }
}
.creator-photo img {
  display: block;
  width: 100%;
  height: 280px;
  object-fit: cover;
  object-position: center;
  border-radius: 17px;
}

/* ===== KOLOM HARAPAN PENCIPTA ===== */

.creator-hope {
  width: 100%;
  max-width: 1000px;
  margin: 35px auto 0;
  padding: 38px 42px;
  border-radius: 22px;
  background: linear-gradient(135deg, #315D4B, #527A63);
  border: 1px solid rgba(197, 166, 106, 0.55);
  box-shadow: 0 15px 35px rgba(31, 65, 49, 0.12);
  color: #fff;
  text-align: center;
}

.creator-hope .creator-label {
  color: #E5D2A5;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

.creator-hope h3 {
  max-width: 700px;
  margin: 15px auto;
  color: #fff;
  font-family: 'Playfair Display', serif;
  font-size: clamp(23px, 3vw, 32px);
  line-height: 1.4;
}

.creator-hope p {
  max-width: 760px;
  margin: 0 auto;
  color: #EDF3ED;
  font-size: 14px;
  line-height: 1.9;
}

.creator-hope-quote {
  max-width: 720px;
  margin: 25px auto 0;
  padding: 18px 22px;
  border-top: 1px solid rgba(229, 210, 165, 0.5);
  color: #F0DDAF;
  font-family: 'Playfair Display', serif;
  font-size: 17px;
  font-style: italic;
  line-height: 1.7;
}

@media (max-width: 600px) {
  .creator-hope {
    padding: 28px 20px;
  }
}

/* ===== NILAI PROFIL PENCIPTA ===== */


/* ===== KARTU NILAI UKHUWAH.ID ===== */


/* ===== 4 KARTU NILAI UKHUWAH.ID ===== */

.creator-values {
  width: 100%;
  max-width: 1100px;
  margin: 30px auto 35px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.creator-value {
  min-width: 0;
  padding: 20px 10px;
  text-align: center;
  border-radius: 16px;
  border: 1px solid rgba(197, 166, 106, 0.6);
  background: linear-gradient(145deg, #315D4B, #648B72);
  box-shadow: 0 8px 18px rgba(31, 65, 49, 0.16);
  transition: transform 0.25s ease;
}

.creator-value:hover {
  transform: translateY(-4px);
}

.creator-value span {
  display: inline-flex;
  width: 38px;
  height: 38px;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #E5D2A5;
  color: #315D4B;
  font-size: 22px;
  margin-bottom: 8px;
}

.creator-value h4 {
  margin: 5px 0;
  color: #FFFFFF;
  font-size: 14px;
  font-weight: 800;
}

.creator-value p {
  margin: 0;
  color: #F0F4ED;
  font-size: 11px;
  line-height: 1.6;
}

@media (max-width: 600px) {
  .creator-values {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* ======================================
   UKHUWAH.ID - MODERN PARTICIPANT DASHBOARD
====================================== */

.participant-dashboard {
  min-height: 100vh;
  display: flex;
  background: #f5f6f0;
  color: #193d30;
  font-family: 'DM Sans', sans-serif;
}

.participant-sidebar {
  width: 250px;
  flex-shrink: 0;
  min-height: 100vh;
  padding: 28px 18px;
  display: flex;
  flex-direction: column;
  color: white;
  background: linear-gradient(160deg, #0d382b, #176044 75%, #245d43);
}

.participant-brand {
  padding: 0 10px 30px;
  border-bottom: 1px solid rgba(255,255,255,.14);
  margin-bottom: 24px;
}

.participant-brand h2 {
  margin: 0;
  font-family: 'Playfair Display', serif;
  font-size: 23px;
  color: #fff;
}

.participant-brand p {
  margin: 5px 0 0;
  color: #c6d8ca;
  font-size: 12px;
}

.participant-menu-label {
  padding: 0 10px;
  color: #b8cbbb;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
}

.participant-nav {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 13px 14px;
  margin: 4px 0;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: #f5f7f2;
  text-align: left;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
  transition: .2s ease;
}

.participant-nav:hover {
  background: rgba(255,255,255,.12);
}

.participant-nav.active {
  background: #f4dfb5;
  color: #164b37;
  font-weight: 800;
  box-shadow: 0 5px 15px rgba(0,0,0,.1);
}

.participant-sidebar-quote {
  margin-top: auto;
  padding: 22px 12px 8px;
  color: #f4dfb5;
  text-align: center;
  font-family: 'Playfair Display', serif;
  font-style: italic;
  line-height: 1.7;
}

.participant-main {
  min-width: 0;
  flex: 1;
}

.participant-topbar {
  min-height: 76px;
  padding: 14px 4%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  background: rgba(255,255,255,.94);
  border-bottom: 1px solid #e8eadf;
}

.participant-topbar-title {
  color: #176044;
  font-weight: 800;
}

.participant-topbar-subtitle {
  margin-top: 3px;
  color: #819084;
  font-size: 12px;
}

.participant-user {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #315443;
  font-size: 13px;
}

.participant-logout {
  padding: 10px 17px;
  border: 1px solid #bd9b5e;
  border-radius: 30px;
  background: #fffaf0;
  color: #805d23;
  font-weight: 800;
  cursor: pointer;
}

.participant-content {
  padding: 28px 4%;
}

.participant-hero {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  min-height: 280px;
  padding: 48px 52px;
  overflow: hidden;
  border: 1px solid rgba(207, 221, 201, 0.65);
  border-radius: 26px;
  background:
    linear-gradient(
      90deg,
      rgba(12, 48, 36, 0.82) 0%,
      rgba(12, 48, 36, 0.58) 55%,
      rgba(12, 48, 36, 0.18) 100%
    ),
    url("/beranda-ukhuwah.jpeg") center 45% / cover no-repeat;
  box-shadow: 0 12px 32px rgba(35, 75, 53, 0.09);
}

.participant-eyebrow {
  display: inline-block;
  padding: 7px 13px;
  border-radius: 30px;
  background: rgba(255,255,255,.7);
  color: #426c50;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
}

.participant-hero h1 {
  margin: 15px 0 10px;
  color: #123f30;
  font-family: 'Playfair Display', serif;
  font-size: clamp(28px, 3.5vw, 43px);
  line-height: 1.15;
}

.participant-hero p {
  max-width: 480px;
  color: #405c4b;
  line-height: 1.7;
}

.participant-primary-button {
  padding: 13px 22px;
  border: 0;
  border-radius: 30px;
  background: #176044;
  color: #fff;
  font-weight: 800;
  cursor: pointer;
  transition: .2s ease;
}

.participant-primary-button:hover {
  background: #0d382b;
  transform: translateY(-2px);
}

.participant-hero-art {
  display: none !important;
}

..participant-values {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-top: 24px;
}

.participant-value-card {
  position: relative;
  overflow: hidden;
  padding: 22px 20px;
  border: 1px solid rgba(180, 199, 177, 0.38);
  border-radius: 21px;
  background: linear-gradient(
    135deg,
    #f4f8f0 0%,
    #e4eee3 55%,
    #dce9df 100%
  ) !important;
  box-shadow: 0 8px 22px rgba(35, 75, 53, 0.07);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.participant-value-card:nth-child(2) {
  background: linear-gradient(135deg, #eff6f2, #dcece8, #d4e7e2) !important;
}

.participant-value-card:nth-child(3) {
  background: linear-gradient(135deg, #faf4e9, #f0e5d2, #eadcc5) !important;
}

.participant-value-card:nth-child(4) {
  background: linear-gradient(135deg, #f8f4e9, #eee8d6, #e8dfc9) !important;
}

.participant-value-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 13px 27px rgba(35, 75, 53, 0.12);
}

.participant-value-card h3 {
  margin: 12px 0 7px;
  color: #24543d;
  font-size: 16px;
  font-weight: 700;
}

.participant-value-card p {
  margin: 0;
  color: #586d5e;
  font-size: 12px;
  line-height: 1.65;
}

.participant-value-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 25px;
  background: rgba(255, 255, 255, 0.72);
  border-radius: 15px;
  margin-bottom: 14px;
  box-shadow: 0 4px 12px rgba(28, 67, 48, 0.08);
}
.participant-learning-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin: 28px 0 15px;
}

.participant-learning-heading h2 {
  margin: 0;
  color: #176044;
  font-family: 'Playfair Display', serif;
  font-size: 23px;
}

.participant-weeks {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 13px;
}

.participant-week-card {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 12px;
  border: 1px solid #e5e8df;
  border-radius: 18px;
  background: #fff;
  color: #203c31;
  text-align: left;
  cursor: pointer;
  box-shadow: 0 4px 13px rgba(25,65,47,.045);
  transition: .2s ease;
}

.participant-week-card:hover {
  transform: translateY(-3px);
  border-color: #b8cdb7;
  box-shadow: 0 9px 20px rgba(25,65,47,.09);
}

.participant-week-icon {
  width: 54px;
  height: 54px;
  min-width: 54px;
  display: grid;
  place-items: center;
  border-radius: 15px;
  background: linear-gradient(145deg, #e8f1e8, #f5eddf);
  font-size: 21px;
  font-weight: 600;
  color: #54745e;
  box-shadow: 0 3px 10px rgba(35, 75, 53, 0.07);
}

.participant-week-info {
  min-width: 0;
}

.participant-week-info small {
  color: #789681;
  font-size: 10px;
  font-weight: 800;
}

.participant-week-info h3 {
  margin: 5px 0 9px;
  color: #164b37;
  font-size: 14px;
  line-height: 1.35;
}

.participant-week-link {
  color: #9a7840;
  font-size: 11px;
  font-weight: 800;
}

.participant-message {
  position: relative;
  margin-top: 26px;
  padding: 26px 30px;
  border: 1px solid rgba(214, 194, 145, 0.35);
  border-radius: 22px;
  background:
    radial-gradient(
      circle at 95% 10%,
      rgba(205, 177, 119, 0.22),
      transparent 35%
    ),
    linear-gradient(115deg, #174b39, #28644c 65%, #3c7258);
  color: #edf4e9;
  line-height: 1.8;
  box-shadow: 0 10px 26px rgba(25, 65, 45, 0.13);
}

.participant-message strong {
  display: block;
  margin-bottom: 8px;
  color: #e8d4a5;
  font-size: 16px;
  font-weight: 700;
}

.participant-message p {
  margin: 0;
  color: #f1f5ed;
  font-size: 13px;
  line-height: 1.8;
}

.participant-section-card {
  padding: 25px;
  border: 1px solid #e5e8df;
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 5px 18px rgba(25,65,47,.05);
}

@media (max-width: 1100px) {
  .participant-values {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .participant-weeks {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .participant-dashboard {
    display: block;
  }

  .participant-sidebar {
    width: auto;
    min-height: auto;
    padding: 15px;
  }

  .participant-brand {
    padding-bottom: 12px;
    margin-bottom: 12px;
  }

  .participant-sidebar-quote,
  .participant-menu-label {
    display: none;
  }

  .participant-sidebar nav {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px;
  }

  .participant-nav {
    margin: 0;
    padding: 10px;
    font-size: 12px;
  }

  .participant-topbar {
    padding: 13px 16px;
    gap: 10px;
  }

  .participant-content {
    padding: 20px 14px;
  }

  .participant-hero {
    min-height: 240px;
    padding: 26px 22px;
    border-radius: 21px;
  }

  .participant-hero-copy {
    max-width: 100%;
  }

  .participant-hero h1 {
    font-size: clamp(26px, 7vw, 34px);
    line-height: 1.2;
  }

  .participant-hero-art {
    display: none !important;
  }

  .participant-values {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 11px;
    margin-top: 18px;
  }

  .participant-value-card {
    padding: 16px 13px;
    border-radius: 17px;
  }

  .participant-value-icon {
    width: 42px;
    height: 42px;
    font-size: 22px;
  }

  .participant-value-card h3 {
    font-size: 14px;
  }

  .participant-value-card p {
    font-size: 11px;
  }

  .participant-message {
    margin-top: 18px;
    padding: 21px;
    border-radius: 18px;
  }

  .participant-weeks {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .participant-week-card {
    padding: 15px;
    border-radius: 17px !important;
  }

  .participant-week-icon {
    width: 48px;
    height: 48px;
    min-width: 48px;
    font-size: 19px;
  }

  .participant-learning-heading {
    flex-wrap: wrap;
    gap: 10px;
  }
}
@media (max-width: 390px) {
  .participant-values {
    grid-template-columns: 1fr;
  }

  .participant-user {
    font-size: 11px;
  }
}

/* ==========================================
   UKHUWAH.ID — ELEGANT ISLAMIC DASHBOARD
   Emerald • Sage • Champagne Gold
========================================== */

.participant-dashboard {
  background: #f3f5ee !important;
  color: #173f32 !important;
  font-family: 'DM Sans', sans-serif;
}

/* SIDEBAR */
.participant-sidebar {
  background:
    radial-gradient(circle at 10% 10%, rgba(204, 174, 112, .16), transparent 28%),
    linear-gradient(165deg, #073d30 0%, #105744 55%, #174b3c 100%) !important;
  border-right: 1px solid rgba(224, 198, 143, .25);
  box-shadow: 8px 0 35px rgba(12, 55, 42, .09);
}

.participant-brand h2 {
  color: #fff8e9 !important;
  font-family: 'Playfair Display', serif;
  letter-spacing: .5px;
}

.participant-brand p {
  color: #d9dfc8 !important;
}

.participant-menu-label {
  color: #d9c18e !important;
  letter-spacing: 2px;
}

.participant-nav {
  border: 1px solid transparent !important;
  border-radius: 15px !important;
  transition: all .25s ease;
}

.participant-nav:hover {
  background: rgba(255,255,255,.10) !important;
  transform: translateX(4px);
}

.participant-nav.active {
  background: linear-gradient(110deg, #e8d4a7, #f6e9ca) !important;
  color: #174b39 !important;
  box-shadow: 0 8px 22px rgba(0,0,0,.12);
}

/* TOPBAR */
.participant-topbar {
  background: rgba(255,255,255,.94) !important;
  border-bottom: 1px solid #e7e8dc;
  backdrop-filter: blur(14px);
}

.participant-topbar-title {
  color: #124b38 !important;
  font-family: 'Playfair Display', serif;
  font-size: 24px !important;
}

.participant-topbar-subtitle {
  color: #829083 !important;
}

.participant-user {
  color: #315c49 !important;
}

.participant-logout {
  border: 1px solid #c9ad76 !important;
  border-radius: 13px !important;
  background: #fffdf7 !important;
  color: #17513d !important;
}

/* MAIN CONTENT */
.participant-content {
  background:
    radial-gradient(ellipse at 90% 5%, rgba(216, 199, 155, .13), transparent 35%),
    #f3f5ee !important;
}

/* HERO */
.participant-hero {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(190, 169, 119, .28);
  border-radius: 30px !important;
  background:
    radial-gradient(circle at 90% 15%, rgba(255,255,255,.65), transparent 25%),
    linear-gradient(115deg, #dceadd 0%, #edf0df 52%, #f4e9cf 100%) !important;
  box-shadow: 0 18px 45px rgba(31, 76, 54, .09);
}

.participant-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: .16;
  background-image:
    repeating-linear-gradient(45deg, transparent 0 28px, #a58a55 29px 30px, transparent 31px 56px);
  mask-image: linear-gradient(90deg, transparent 45%, black 100%);
}

.participant-hero-copy {
  position: relative;
  z-index: 1;
}

.participant-eyebrow {
  color: #9a7942 !important;
  letter-spacing: 2.5px;
  font-weight: 800;
}

.participant-hero h1 {
  color: #124534 !important;
  font-family: 'Playfair Display', serif !important;
  line-height: 1.18 !important;
  letter-spacing: -.8px;
}

.participant-hero p {
  color: #536e5d !important;
  line-height: 1.85;
}

.participant-primary-button {
  border: none !important;
  border-radius: 14px !important;
  background: linear-gradient(120deg, #0d6046, #18805c) !important;
  color: white !important;
  box-shadow: 0 9px 22px rgba(14, 92, 64, .20);
  transition: all .25s ease;
}

.participant-primary-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 13px 27px rgba(14, 92, 64, .25);
}

/* HERO ILLUSTRATION AREA */
.participant-hero-art {
  position: relative;
  z-index: 1;
  border: 1px solid rgba(197, 166, 106, .3);
  border-radius: 28px !important;
  background: rgba(255, 255, 255, .58) !important;
  box-shadow: 0 12px 35px rgba(64, 75, 49, .08);
}

/* FOUR VALUES */
.participant-values {
  gap: 18px !important;
}

.participant-value-card {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(40, 78, 55, .07);
  border-radius: 23px !important;
  box-shadow: 0 9px 25px rgba(35, 67, 47, .055);
  transition: transform .25s ease, box-shadow .25s ease;
}

.participant-value-card::after {
  content: "";
  position: absolute;
  width: 90px;
  height: 90px;
  right: -35px;
  bottom: -35px;
  border: 1px solid rgba(180, 148, 88, .23);
  border-radius: 50%;
}

.participant-value-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(35, 67, 47, .10);
}

.participant-value-icon {
  font-size: 32px !important;
  margin-bottom: 12px;
}

.participant-value-card h3 {
  color: #15543e !important;
  font-family: 'Playfair Display', serif;
}

.participant-value-card p {
  color: #647568 !important;
  line-height: 1.7;
}

/* LEARNING JOURNEY */
.participant-learning-heading h2 {
  color: #164b38 !important;
  font-family: 'Playfair Display', serif;
}

.participant-learning-heading small {
  color: #7b897c !important;
}

.participant-learning-heading > span {
  color: #9b7941 !important;
  background: #f4ead4;
  border: 1px solid #e5d5b3;
  border-radius: 30px;
  padding: 9px 15px;
}

.participant-weeks {
  gap: 17px !important;
}

.participant-week-card {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(185, 202, 181, 0.65) !important;
  border-radius: 20px !important;
  background: linear-gradient(
    125deg,
    #f5f8f0 0%,
    #e5efe5 48%,
    #f3ead9 100%
  ) !important;
  box-shadow: 0 7px 20px rgba(35, 75, 53, 0.07);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.participant-week-card:hover {
  transform: translateY(-4px);
  border-color: #bba574 !important;
  box-shadow: 0 13px 26px rgba(35, 75, 53, 0.13);
}

.participant-week-icon {
  width: 48px;
  height: 48px;
  min-width: 48px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: linear-gradient(145deg, #d5e5d7, #f1e5ce);
  color: #42664e;
  font-size: 19px;
  font-weight: 600;
  box-shadow: 0 3px 9px rgba(35, 75, 53, 0.08);
}

.participant-week-icon {
  border-radius: 16px !important;
  background: linear-gradient(145deg, #dcebdd, #f2e8d0) !important;
}

.participant-week-info small {
  color: #a1844f !important;
  letter-spacing: 1.5px;
  font-weight: 800;
}

.participant-week-info h3 {
  color: #174d39 !important;
  font-family: 'Playfair Display', serif;
}

.participant-week-link {
  color: #197052 !important;
  font-weight: 700;
}

/* MESSAGE */
.participant-message,
.participant-section-card {
  border: 1px solid #e4e5d8 !important;
  border-radius: 23px !important;
  background: linear-gradient(120deg, #e4eee2, #f8f0df) !important;
  box-shadow: 0 10px 25px rgba(35, 67, 47, .05);
}

.participant-message strong {
  color: #15543e !important;
}

.participant-message p,
.participant-section-card p {
  color: #607467 !important;
  line-height: 1.8;
}

.participant-section-card h1,
.participant-section-card h2 {
  color: #164b38 !important;
  font-family: 'Playfair Display', serif;
}

/* RESPONSIVE */
@media (max-width: 700px) {
  .participant-hero {
    border-radius: 22px !important;
  }

  .participant-hero h1 {
    font-size: 30px !important;
  }

  .participant-values {
    gap: 12px !important;
  }

  .participant-value-card,
  .participant-week-card {
    border-radius: 17px !important;
  }

  .participant-topbar-title {
    font-size: 20px !important;
  }
}

/* =====================================
   UKHUWAH.ID — DASHBOARD PREMIUM
   Emerald • Sage • Champagne Gold
===================================== */

/* LAYOUT */
.participant-dashboard {
  background: #f5f7f2 !important;
  gap: 0;
}

/* SIDEBAR */
.participant-sidebar {
  width: 265px !important;
  padding: 30px 20px !important;
  background:
    radial-gradient(circle at 15% 10%, rgba(222,190,120,.18), transparent 28%),
    linear-gradient(160deg, #063b2e, #075640 65%, #124a38) !important;
}

.participant-brand {
  text-align: center;
  padding-bottom: 28px !important;
}

.participant-brand h2 {
  font-size: 25px !important;
  letter-spacing: .5px;
}

.participant-brand p {
  font-size: 12px;
  letter-spacing: .5px;
}

.participant-nav {
  min-height: 48px;
  margin: 5px 0 !important;
  padding: 12px 15px !important;
  border-radius: 13px !important;
  font-size: 14px !important;
}

.participant-nav.active {
  background: linear-gradient(110deg, #e9d19a, #f8e9c5) !important;
  color: #124633 !important;
}

/* TOPBAR */
.participant-topbar {
  min-height: 82px !important;
  padding: 14px 28px !important;
  background: #fff !important;
  border-bottom: 1px solid #e7eadf;
}

.participant-topbar-title {
  font-size: 21px !important;
  font-weight: 800;
}

.participant-logout {
  padding: 11px 20px !important;
  border-radius: 30px !important;
}

/* KONTEN */
.participant-content {
  padding: 24px !important;
}

/* HERO BANNER */
.participant-hero {
  min-height: 300px !important;
  padding: 35px 42px !important;
  border-radius: 22px !important;
  background:
    linear-gradient(90deg,
      rgba(5, 53, 39, .88),
      rgba(9, 69, 49, .65) 52%,
      rgba(9, 69, 49, .12)
    ),
    url("https://raw.githubusercontent.com/tririfni03-a11y/ukhuwah-id-baru/main/bullying-campus.jpg.jpeg")
    center 40% / cover no-repeat !important;
  box-shadow: 0 12px 30px rgba(18, 63, 48, .12);
}

.participant-hero-copy {
  max-width: 600px !important;
}

.participant-eyebrow {
  background: #e8d5a7 !important;
  color: #174a37 !important;
  letter-spacing: 1.5px;
}

.participant-hero h1 {
  color: #fff !important;
  font-size: clamp(30px, 3.5vw, 44px) !important;
}

.participant-hero p {
  color: #f3f5ed !important;
  font-size: 14px;
}

.participant-primary-button {
  background: linear-gradient(110deg, #0c684b, #218365) !important;
  border: 1px solid rgba(255,255,255,.25) !important;
  border-radius: 30px !important;
}

/* NILAI UKHUWAH */
.participant-values {
  gap: 12px !important;
  margin-top: 16px !important;
}

.participant-value-card {
  min-height: 125px;
  padding: 19px !important;
  border-radius: 17px !important;
  border: 1px solid rgba(35, 75, 51, .08) !important;
  box-shadow: 0 5px 16px rgba(30, 65, 44, .06) !important;
}

.participant-value-icon {
  font-size: 32px !important;
}

.participant-value-card h3 {
  font-size: 15px !important;
  font-weight: 800;
}

.participant-value-card p {
  font-size: 11px !important;
  line-height: 1.6 !important;
}

/* JUDUL PERJALANAN */
.participant-learning-heading {
  margin: 28px 0 15px !important;
}

.participant-learning-heading h2 {
  font-size: 24px !important;
}

.participant-learning-heading > span {
  padding: 9px 16px !important;
  border-radius: 30px;
  background: #f4ead4;
  color: #795e2e;
  font-size: 11px;
  font-weight: 800;
}

/* KARTU MINGGU */
.participant-weeks {
  gap: 13px !important;
}

.participant-week-card {
  min-height: 112px;
  padding: 11px !important;
  border-radius: 17px !important;
  background: linear-gradient(145deg, #fff, #f5f7f0) !important;
  border: 1px solid #e5e9df !important;
  box-shadow: 0 5px 16px rgba(30, 65, 44, .06) !important;
}

.participant-week-icon {
  width: 82px !important;
  height: 82px !important;
  border-radius: 15px !important;
  font-size: 35px !important;
  background: linear-gradient(145deg, #e0eddf, #f5e9ce) !important;
}

.participant-week-info h3 {
  font-size: 13px !important;
  line-height: 1.4;
}

.participant-week-link {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 20px;
  background: #f5e5c2;
  color: #684c21 !important;
  font-size: 10px !important;
}

/* PESAN PENUTUP */
.participant-message {
  margin-top: 18px !important;
  padding: 24px !important;
  border-radius: 18px !important;
  background: linear-gradient(110deg, #0d503b, #39745a) !important;
  color: white !important;
  text-align: center;
}

.participant-message strong,
.participant-message p {
  color: #fff !important;
}

@media (max-width: 700px) {
  .participant-content {
    padding: 15px !important;
  }

  .participant-hero {
    min-height: 320px !important;
    padding: 25px !important;
    background-position: 55% center !important;
  }

  .participant-values {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  }
}

/* ===== BERANDA UKHUWAH.ID ===== */

/* Empat nilai utama sejajar */
.participant-values {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 13px;
  margin-top: 24px;
}

.participant-value-card {
  min-width: 0;
  padding: 17px 14px;
  border-radius: 17px;
  text-align: center;
}

.participant-value-icon {
  margin: 0 auto 10px;
}

/* Nilai-nilai ukhuwah */
.ukhuwah-values-section {
  margin-top: 34px;
  padding: 30px;
  border: 1px solid #dce7d9;
  border-radius: 24px;
  background: linear-gradient(135deg, #f5f8f1, #e8f0e7);
}

.ukhuwah-section-heading {
  max-width: 650px;
  margin-bottom: 23px;
}

.ukhuwah-section-heading h2,
.ukhuwah-material-content h2 {
  margin: 9px 0;
  color: #24543d;
  font-size: 25px;
}

.ukhuwah-section-heading p {
  color: #647568;
  font-size: 13px;
  line-height: 1.7;
}

.ukhuwah-values-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 15px;
}


.ukhuwah-value-card {
  position: relative;
  padding: 22px 17px;
  border: 1px solid rgba(188, 204, 180, .55);
  border-radius: 18px;
  background: linear-gradient(145deg, #e5efe2, #d3e4d4);
  box-shadow: 0 6px 18px rgba(35, 75, 53, .07);
  transition: .25s ease;
}

.ukhuwah-value-card:nth-child(2) {
  background: linear-gradient(145deg, #dcece8, #c8e0d9);
}

.ukhuwah-value-card:nth-child(3) {
  background: linear-gradient(145deg, #f5ead7, #ead8ba);
}

.ukhuwah-value-card:nth-child(4) {
  background: linear-gradient(145deg, #e8e8d5, #d9dfc1);
}

.ukhuwah-value-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 23px rgba(35, 75, 53, .12);
}

.ukhuwah-value-symbol {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  margin: 0 0 14px;
  border-radius: 14px;
  background: rgba(255, 255, 255, .7);
  color: #426c50;
  font-size: 24px;
}

.ukhuwah-value-card h3 {
  margin: 0 0 8px;
  color: #28543e;
  font-size: 16px;
}

.ukhuwah-value-card p {
  margin: 0;
  color: #586d5e;
  font-size: 12px;
  line-height: 1.7;
}


.ukhuwah-value-symbol {
  display: grid;
  place-items: center;
  width: 43px;
  height: 43px;
  margin: 13px 0;
  border-radius: 13px;
  background: #e4eee2;
  color: #426c50;
  font-size: 23px;
}

.ukhuwah-value-card h3 {
  margin: 0 0 8px;
  color: #28543e;
  font-size: 16px;
}

.ukhuwah-value-card p {
  margin: 0;
  color: #68786b;
  font-size: 12px;
  line-height: 1.7;
}

/* Materi ukhuwah */
.ukhuwah-material-section {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  overflow: hidden;
  margin-top: 25px;
  padding: 34px;
  border: 1px solid rgba(207, 190, 147, .4);
  border-radius: 24px;
  background: linear-gradient(115deg, #174b39, #28644c 68%, #54785a);
  box-shadow: 0 10px 25px rgba(25, 65, 45, .12);
}

.ukhuwah-material-content {
  position: relative;
  z-index: 1;
  max-width: 650px;
}

.ukhuwah-material-content h2 {
  color: #f3e8cf;
}

.ukhuwah-material-content p {
  color: #edf3e9;
  font-size: 13px;
  line-height: 1.8;
}

.ukhuwah-material-note {
  margin-top: 17px;
  padding: 12px 15px;
  border-left: 3px solid #d8bd83;
  background: rgba(255, 255, 255, .09);
  color: #f3e8cf;
  font-size: 12px;
  line-height: 1.7;
}

.ukhuwah-material-decoration {
  color: rgba(232, 212, 165, .25);
  font-size: 110px;
  flex-shrink: 0;
}

/* Tampilan layar kecil */
@media (max-width: 700px) {
  .participant-values {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ukhuwah-values-section {
    padding: 21px 15px;
  }

  .ukhuwah-values-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ukhuwah-material-section {
    padding: 24px 19px;
  }

  .ukhuwah-material-decoration {
    font-size: 55px;
  }
}

@media (max-width: 420px) {
  .ukhuwah-material-decoration {
    display: none;
  }
}
/* =================================
   DASHBOARD ADMIN UKHUWAH.ID
================================= */

.admin-dashboard {
  width: 100%;
  max-width: 1250px;
  margin: 0 auto;
  padding: 20px;
}

.admin-dashboard .participant-hero {
  min-height: 260px;
  padding: 45px;
  border-radius: 24px;
  background: linear-gradient(120deg, #244f3d, #648b72);
  box-shadow: 0 12px 30px rgba(30, 70, 50, 0.12);
  margin-bottom: 35px;
}

.admin-dashboard .participant-hero h1 {
  color: #ffffff;
  font-size: clamp(30px, 4vw, 43px);
  line-height: 1.25;
  margin: 15px 0;
}

.admin-dashboard .participant-hero p {
  color: #edf5ed;
  max-width: 600px;
  line-height: 1.8;
}

.admin-dashboard-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  margin-top: 25px;
}

.admin-dashboard-cards button {
  min-height: 175px;
  padding: 28px;
  border: 1px solid #e0e9df;
  border-radius: 20px;
  background: #ffffff;
  text-align: left;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(30, 70, 50, 0.07);
  transition: 0.25s ease;
}

.admin-dashboard-cards button:hover {
  transform: translateY(-5px);
  border-color: #a8c4a9;
  box-shadow: 0 12px 25px rgba(30, 70, 50, 0.13);
}

.admin-dashboard-cards button span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 15px;
  background: #e7f0e6;
  font-size: 25px;
  margin-bottom: 15px;
}

.admin-dashboard-cards button h3 {
  color: #244f3d;
  font-size: 19px;
  margin: 5px 0 10px;
}

.admin-dashboard-cards button p {
  color: #718076;
  line-height: 1.6;
  margin: 0;
}

@media (max-width: 700px) {
  .admin-dashboard {
    padding: 12px;
  }

  .admin-dashboard .participant-hero {
    padding: 28px 22px;
    min-height: 220px;
  }

  .admin-dashboard-cards {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .admin-dashboard-cards button {
    min-height: 145px;
    padding: 22px;
  }
}

/* PERPUSTAKAAN MATERI - KARTU PER MINGGU */
.material-week {
  background: #f0f5ef;
  border: 1px solid #d5e3d5;
  border-radius: 18px;
  padding: 20px;
  margin-top: 22px;
  box-shadow: 0 5px 18px rgba(31, 70, 48, 0.07);
}

.material-week h2 {
  color: #285b40;
  font-size: 20px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid #d5e3d5;
}

.material-item {
  background: #ffffff;
  border: 1px solid #e1e9df;
  border-radius: 13px;
  padding: 16px;
  margin-bottom: 13px;
}

.material-item h3 {
  color: #668b70;
  font-size: 14px;
  margin-bottom: 8px;
}

.material-item p {
  color: #405747;
  line-height: 1.6;
}

@media (min-width: 900px) {
  .participant-section-card:has(.material-week) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
  }

  .participant-section-card:has(.material-week) > h1,
  .participant-section-card:has(.material-week) > p {
    grid-column: 1 / -1;
  }

  .material-week {
    margin-top: 0;
  }
}
/* KARTU MATERI PESERTA */
.material-card {
  background: #ffffff;
  border: 1px solid #dce8dc;
  border-radius: 16px;
  padding: 22px;
  margin-top: 18px;
  box-shadow: 0 4px 14px rgba(40, 75, 50, 0.07);
  transition: 0.25s ease;
}

.material-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(40, 75, 50, 0.12);
}

.material-card h3 {
  color: #648b72;
  font-size: 14px;
  margin-bottom: 8px;
}

.material-card h2 {
  color: #294b38;
  font-size: 20px;
  margin-bottom: 10px;
}

.material-card p {
  color: #68796c;
  line-height: 1.6;
}
.material-card {
  display: flex;
  flex-direction: column;
  position: relative;
}

@media (min-width: 600px) {
  .material-card {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .material-card > div:first-child {
    flex: 1;
  }

  .material-card button {
    flex-shrink: 0;
  }
}

/* =================================
   UKHUWAH.ID - LEARNING DASHBOARD
================================= */

.learning-hero {
  position: relative;
  overflow: hidden;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 25px;
  padding: 48px 45px;
  min-height: 280px;
  border-radius: 25px;
  background:
    radial-gradient(circle at 85% 15%, rgba(210,185,119,.27), transparent 30%),
    linear-gradient(120deg, #163f32, #376b53 65%, #78977b);
  color: white;
  box-shadow: 0 15px 35px rgba(26, 65, 48, .16);
}

.learning-hero-content {
  position: relative;
  z-index: 2;
  max-width: 650px;
}

.learning-eyebrow,
.learning-section-label {
  display: inline-block;
  color: #e6ca8b;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
  margin-bottom: 15px;
}

.learning-hero h1 {
  color: #fff;
  font-family: 'Playfair Display', serif;
  font-size: clamp(30px, 4vw, 43px);
  line-height: 1.2;
  margin: 0 0 15px;
}

.learning-hero p {
  color: rgba(255,255,255,.86);
  font-size: 14px;
  line-height: 1.8;
  max-width: 540px;
  margin: 0;
}

.learning-hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

.learning-hero-tags span {
  padding: 9px 14px;
  border: 1px solid rgba(255,255,255,.25);
  background: rgba(255,255,255,.10);
  border-radius: 30px;
  color: white;
  font-size: 11px;
}

.learning-hero-decoration {
  position: relative;
  z-index: 1;
  min-width: 210px;
  text-align: center;
  color: #f0d9a1;
  padding: 25px;
  border: 1px solid rgba(240,217,161,.35);
  border-radius: 50%;
  width: 220px;
  height: 220px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: rgba(255,255,255,.07);
}

.learning-hero-decoration span {
  font-size: 12px;
  letter-spacing: 3px;
  font-weight: 700;
}

.learning-hero-decoration strong {
  font-size: 75px;
  line-height: 1.1;
  font-weight: 400;
}

.learning-hero-decoration small {
  font-size: 9px;
  color: white;
}

.learning-overview {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 15px;
  margin: 22px 0 35px;
}

.learning-overview > div {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 18px;
  background: #fff;
  border: 1px solid #e8eee5;
  border-radius: 17px;
  box-shadow: 0 5px 17px rgba(30,65,45,.05);
}

.learning-overview-icon {
  display: grid;
  place-items: center;
  width: 43px;
  height: 43px;
  border-radius: 13px;
  background: #edf3e9;
  font-size: 21px;
}

.learning-overview strong,
.learning-overview small {
  display: block;
}

.learning-overview strong {
  color: #244c39;
  font-size: 13px;
}

.learning-overview small {
  color: #87958a;
  font-size: 10px;
  margin-top: 5px;
}

.participant-learning-heading {
  margin: 10px 0 22px;
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 15px;
}

.learning-section-label {
  color: #a7894e;
  font-size: 10px;
  margin-bottom: 7px;
}

.participant-learning-heading h2 {
  color: #244b39;
  font-family: 'Playfair Display', serif;
  font-size: 25px;
  margin: 0 0 7px;
}

.participant-learning-heading small {
  color: #829087;
  font-size: 12px;
}

.learning-week-count {
  padding: 10px 16px;
  border-radius: 30px;
  background: #eaf0e6;
  color: #41684e;
  font-size: 11px;
  font-weight: 800;
  white-space: nowrap;
}

.learning-weeks-modern {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 19px;
}

.learning-weeks-modern .participant-week-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  text-align: left;
  min-height: 225px;
  padding: 23px;
  border: 1px solid transparent;
  border-radius: 21px;
  overflow: hidden;
  cursor: pointer;
  transition: transform .25s ease, box-shadow .25s ease;
}

.learning-weeks-modern .participant-week-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 14px 28px rgba(32,70,48,.13);
}

.learning-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.learning-week-number {
  font-family: 'Playfair Display', serif;
  font-size: 36px;
  font-weight: 700;
  opacity: .30;
}

.learning-weeks-modern .participant-week-icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 15px;
  font-size: 23px;
  background: rgba(255,255,255,.65);
}

.learning-weeks-modern .participant-week-info small {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.5px;
}

.learning-weeks-modern .participant-week-info h3 {
  font-family: 'Playfair Display', serif;
  font-size: 21px;
  line-height: 1.35;
  margin: 7px 0 10px;
}

.learning-card-status {
  font-size: 11px;
  font-weight: 600;
}

.learning-card-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 18px;
  font-size: 11px;
  font-weight: 700;
}

.learning-arrow {
  font-size: 19px;
}

/* Variasi warna setiap minggu */

.learning-card-sage {
  background: linear-gradient(135deg, #e6eee2, #f5f5e9);
  color: #365b43;
}

.learning-card-emerald {
  background: linear-gradient(135deg, #d5e9dc, #e9f2e9);
  color: #24543d;
}

.learning-card-gold {
  background: linear-gradient(135deg, #f3ead5, #faf4e7);
  color: #806535;
}

.learning-card-teal {
  background: linear-gradient(135deg, #d8ece9, #edf5ef);
  color: #28615b;
}

.learning-card-olive {
  background: linear-gradient(135deg, #e7ecd6, #f4f3e5);
  color: #58643b;
}

.learning-card-mint {
  background: linear-gradient(135deg, #d9eee5, #eff6ed);
  color: #32664e;
}

.learning-card-forest {
  background: linear-gradient(135deg, #d8e5db, #eaf0e5);
  color: #294e3b;
}

.learning-card-champagne {
  background: linear-gradient(135deg, #eee5d5, #f8f2e7);
  color: #826a46;
}

@media (max-width: 700px) {
  .learning-hero {
    padding: 30px 23px;
  }

  .learning-hero-decoration {
    display: none;
  }

  .learning-overview {
    grid-template-columns: 1fr;
  }

  .learning-weeks-modern {
    grid-template-columns: 1fr;
  }

  .participant-learning-heading {
    align-items: flex-start;
  }
}

/* POLISH KARTU PEMBELAJARAN */

.learning-weeks-modern .participant-week-card {
  min-height: 220px;
  padding: 25px;
  border: 1px solid rgba(255,255,255,.85);
  box-shadow:
    0 7px 20px rgba(35, 67, 47, .07),
    inset 0 1px 0 rgba(255,255,255,.8);
  position: relative;
}

.learning-weeks-modern .participant-week-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 25px;
  width: 55px;
  height: 4px;
  border-radius: 0 0 8px 8px;
  background: #c5a66a;
}

.learning-weeks-modern .participant-week-icon {
  width: 54px;
  height: 54px;
  border-radius: 18px;
  box-shadow: 0 5px 13px rgba(35, 67, 47, .08);
  font-size: 25px;
}

.learning-weeks-modern .participant-week-info h3 {
  font-size: 22px;
  letter-spacing: -.3px;
}

.learning-card-bottom {
  border-top: 1px solid rgba(80, 100, 75, .13);
  padding-top: 14px;
}

.learning-arrow {
  display: grid;
  place-items: center;
  width: 31px;
  height: 31px;
  border-radius: 50%;
  background: rgba(255,255,255,.65);
  transition: transform .2s ease;
}

.learning-weeks-modern .participant-week-card:hover .learning-arrow {
  transform: translate(3px, -3px);
}

/* =====================================
   UKHUWAH.ID - LUXURY LEARNING CARDS
===================================== */

.learning-weeks-modern .participant-week-card {
  min-height: 255px;
  padding: 28px;
  border: 1px solid rgba(255,255,255,.8);
  border-radius: 23px;
  box-shadow: 0 9px 25px rgba(30, 65, 45, .09);
  transition: all .3s ease;
}

.learning-weeks-modern .participant-week-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 17px 32px rgba(30, 65, 45, .16);
}

.learning-weeks-modern .participant-week-icon {
  width: 66px;
  height: 66px;
  border-radius: 21px;
  font-size: 31px;
  background: linear-gradient(
    145deg,
    rgba(255,255,255,.95),
    rgba(226,211,166,.55)
  );
  border: 1px solid rgba(255,255,255,.9);
  box-shadow: 0 7px 17px rgba(55, 77, 49, .12);
}

.learning-weeks-modern .participant-week-info small {
  font-size: 11px;
  letter-spacing: 2px;
  font-weight: 800;
  opacity: .8;
}

.learning-weeks-modern .participant-week-info h3 {
  font-family: 'Playfair Display', serif;
  font-size: 27px;
  line-height: 1.35;
  font-weight: 700;
  margin: 10px 0 13px;
}

.learning-card-status {
  font-size: 13px;
  font-weight: 600;
  opacity: .85;
}

.learning-card-bottom {
  font-size: 13px;
  font-weight: 800;
  padding-top: 17px;
  margin-top: 18px;
}

.learning-arrow {
  width: 36px;
  height: 36px;
  font-size: 21px;
  background: rgba(255,255,255,.75);
  color: #42664b;
}

/* Gradasi emerald dan soft gold */

.learning-card-sage {
  background: linear-gradient(125deg, #dceadd 0%, #e9edda 55%, #f3e8cf 100%);
  color: #31543c;
}

.learning-card-emerald {
  background: linear-gradient(125deg, #cfe5d8 0%, #dcebdc 55%, #f0e6ce 100%);
  color: #24543d;
}

.learning-card-gold {
  background: linear-gradient(125deg, #e5ead7 0%, #eee9d5 55%, #f4e5c7 100%);
  color: #725b35;
}

.learning-card-teal {
  background: linear-gradient(125deg, #d1e8df 0%, #e2ecdc 55%, #f1e7d0 100%);
  color: #2c5b50;
}

.learning-card-olive {
  background: linear-gradient(125deg, #e0ead5 0%, #e9ecd9 55%, #f2e6cc 100%);
  color: #53613b;
}

.learning-card-mint {
  background: linear-gradient(125deg, #d2e9dc 0%, #e3eddb 55%, #f2e8d1 100%);
  color: #32634b;
}

.learning-card-forest {
  background: linear-gradient(125deg, #d1e2d5 0%, #e0e9d8 55%, #efe5ce 100%);
  color: #294e3b;
}

.learning-card-champagne {
  background: linear-gradient(125deg, #e1e9d8 0%, #eee9d9 55%, #f2dfbc 100%);
  color: #735d3d;
}

/* =====================================
   KARTU MINGGU - HORIZONTAL LAYOUT
===================================== */

.learning-weeks-modern .participant-week-card {
  display: grid;
  grid-template-columns: 90px minmax(0, 1fr);
  grid-template-rows: 1fr auto;
  column-gap: 20px;
  align-items: center;
  min-height: 190px;
  padding: 25px;
  text-align: left;
}

/* Area ikon di sebelah kiri */
.learning-weeks-modern .learning-card-top {
  grid-column: 1;
  grid-row: 1 / 3;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
}

.learning-weeks-modern .participant-week-icon {
  width: 78px;
  height: 78px;
  border-radius: 25px;
  font-size: 36px;
  background: linear-gradient(
    145deg,
    #ffffff,
    #e9dfc5
  );
  box-shadow: 0 8px 20px rgba(48, 75, 48, .13);
}

/* Area tulisan di sebelah kanan */
.learning-weeks-modern .participant-week-info {
  grid-column: 2;
  grid-row: 1;
  min-width: 0;
}

.learning-weeks-modern .participant-week-info h3 {
  font-size: 25px;
  line-height: 1.3;
  margin: 8px 0 10px;
}

.learning-card-status {
  font-size: 12px;
}

/* Bagian bawah kartu */
.learning-weeks-modern .learning-card-bottom {
  grid-column: 2;
  grid-row: 2;
  margin-top: 12px;
  padding-top: 12px;
  width: 100%;
}

/* Tampilan layar kecil */
@media (max-width: 520px) {
  .learning-weeks-modern .participant-week-card {
    grid-template-columns: 68px minmax(0, 1fr);
    column-gap: 14px;
    padding: 19px;
    min-height: 175px;
  }

  .learning-weeks-modern .participant-week-icon {
    width: 62px;
    height: 62px;
    border-radius: 19px;
    font-size: 29px;
  }

  .learning-weeks-modern .participant-week-info h3 {
    font-size: 20px;
  }
}

/* TULISAN KARTU PEMBELAJARAN LEBIH BESAR */

.learning-weeks-modern .participant-week-card {
  min-height: 215px;
  padding: 28px;
}

.learning-weeks-modern .participant-week-info small {
  font-size: 13px;
  letter-spacing: 2px;
  font-weight: 800;
}

.learning-weeks-modern .participant-week-info h3 {
  font-size: 30px;
  line-height: 1.3;
  margin: 12px 0 13px;
  font-weight: 700;
}

.learning-weeks-modern .learning-card-status {
  font-size: 15px;
  line-height: 1.5;
}

.learning-weeks-modern .learning-card-bottom {
  font-size: 15px;
  padding-top: 15px;
}

.learning-weeks-modern .learning-arrow {
  width: 40px;
  height: 40px;
  font-size: 23px;
}

/* Penyesuaian layar kecil */
@media (max-width: 520px) {
  .learning-weeks-modern .participant-week-info h3 {
    font-size: 23px;
  }

  .learning-weeks-modern .participant-week-info small {
    font-size: 11px;
  }

  .learning-weeks-modern .learning-card-status,
  .learning-weeks-modern .learning-card-bottom {
    font-size: 12px;
  }
}

/* PROPORSI KARTU PEMBELAJARAN */

.learning-weeks-modern {
  gap: 15px;
}

.learning-weeks-modern .participant-week-card {
  min-height: 175px;
  padding: 20px 23px;
  border-radius: 19px;
  grid-template-columns: 75px minmax(0, 1fr);
  column-gap: 17px;
}

.learning-weeks-modern .participant-week-icon {
  width: 66px;
  height: 66px;
  border-radius: 20px;
  font-size: 30px;
}

.learning-weeks-modern .participant-week-info h3 {
  font-size: 26px;
  line-height: 1.25;
  margin: 7px 0 8px;
}

.learning-weeks-modern .participant-week-info small {
  font-size: 11px;
}

.learning-weeks-modern .learning-card-status {
  font-size: 13px;
}

.learning-weeks-modern .learning-card-bottom {
  margin-top: 8px;
  padding-top: 9px;
  font-size: 13px;
}

.learning-weeks-modern .learning-arrow {
  width: 32px;
  height: 32px;
  font-size: 19px;
}
/* Menyesuaikan lebar kartu minggu */
.learning-weeks-modern {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.learning-weeks-modern .participant-week-card {
  min-height: 155px;
  padding: 17px;
  grid-template-columns: 58px minmax(0, 1fr);
  column-gap: 12px;
}

.learning-weeks-modern .participant-week-icon {
  width: 54px;
  height: 54px;
  font-size: 26px;
}

.learning-weeks-modern .participant-week-info h3 {
  font-size: 21px;
}

@media (max-width: 900px) {
  .learning-weeks-modern {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .learning-weeks-modern {
    grid-template-columns: 1fr;
  }
}
/* Memusatkan dua kartu terakhir */
.learning-weeks-modern .participant-week-card:nth-last-child(2) {
  grid-column: 1 / 2;
  margin-left: auto;
}

.learning-weeks-modern .participant-week-card:last-child {
  grid-column: 2 / 3;
  margin-right: auto;
}
/* Membuat dua kartu terakhir simetris di tengah */
.learning-weeks-modern .participant-week-card:nth-child(7) {
  grid-column: 1 / 2;
  justify-self: end;
  width: calc(100% - 9px);
}

.learning-weeks-modern .participant-week-card:nth-child(8) {
  grid-column: 2 / 3;
  justify-self: start;
  width: calc(100% - 9px);
}
/* PALETTE CERIA UKHUWAH.ID */

.learning-weeks-modern .learning-card-sage {
  background: linear-gradient(135deg, #E5F3E7, #CFE8D5);
}

.learning-weeks-modern .learning-card-emerald {
  background: linear-gradient(135deg, #DDF1EF, #C5E4E1);
}

.learning-weeks-modern .learning-card-gold {
  background: linear-gradient(135deg, #FFF2D5, #F5E2B5);
}

.learning-weeks-modern .learning-card-teal {
  background: linear-gradient(135deg, #FCE8E2, #F3D5CC);
}

.learning-weeks-modern .learning-card-olive {
  background: linear-gradient(135deg, #EBE8FA, #DAD6F0);
}

.learning-weeks-modern .learning-card-mint {
  background: linear-gradient(135deg, #E8F3D9, #D2E8C0);
}

.learning-weeks-modern .learning-card-forest {
  background: linear-gradient(135deg, #E3EFFB, #CEDFF2);
}

.learning-weeks-modern .learning-card-champagne {
  background: linear-gradient(135deg, #F8E8F1, #EED5E5);
}
.learning-weeks-modern .learning-card-sage,
.learning-weeks-modern .learning-card-emerald {
  background: linear-gradient(135deg, #D9EFDE, #BFE3C8) !important;
}

.learning-weeks-modern .learning-card-gold,
.learning-weeks-modern .learning-card-teal {
  background: linear-gradient(135deg, #FFF0C8, #F3DFA5) !important;
}

.learning-weeks-modern .learning-card-olive,
.learning-weeks-modern .learning-card-mint {
  background: linear-gradient(135deg, #E4EED6, #C9DDB5) !important;
}

.learning-weeks-modern .learning-card-forest,
.learning-weeks-modern .learning-card-champagne {
  background: linear-gradient(135deg, #D5EADF, #A9D4C1) !important;
}
/* SUSUNAN KARTU: 2 KOLOM */
.learning-weeks-modern {
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  gap: 18px !important;
}

/* Semua kartu memiliki ukuran dan posisi yang sama */
.learning-weeks-modern .participant-week-card {
  width: 100% !important;
  grid-column: auto !important;
  justify-self: stretch !important;
}

/* Tampilan HP tetap 1 kolom */
@media (max-width: 560px) {
  .learning-weeks-modern {
    grid-template-columns: 1fr !important;
  }
}
.learning-weeks-modern .participant-week-card {
  position: relative;
  overflow: hidden;
}

.learning-card-decoration {
  position: absolute;
  right: 22px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 65px;
  opacity: 0.30;
  filter: grayscale(15%);
  pointer-events: none;
  z-index: 0;
}

.learning-weeks-modern .participant-week-card > *:not(.learning-card-decoration) {
  position: relative;
  z-index: 1;
}

/* ===== PENGUMPULAN TUGAS UKHUWAH.ID ===== */

.task-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.task-hero {
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 32px;
  border-radius: 24px;
  background: linear-gradient(120deg, #174D3B, #36785A);
  color: white;
  box-shadow: 0 12px 28px rgba(24, 76, 56, .15);
}

.task-hero-icon {
  width: 76px;
  height: 76px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 22px;
  background: rgba(255,255,255,.16);
  font-size: 38px;
}

.task-eyebrow {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
  color: #D9E9C9;
}

.task-hero h1 {
  margin: 8px 0;
  font-size: 30px;
  color: white;
}

.task-hero p {
  margin: 0;
  max-width: 650px;
  line-height: 1.7;
  color: #E2EEE5;
}

.task-form-card {
  padding: 30px;
  border: 1px solid #E3EBE2;
  border-radius: 23px;
  background: #FFFFFF;
  box-shadow: 0 9px 28px rgba(34, 72, 48, .07);
}

.task-form-heading {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;
  padding-bottom: 20px;
  border-bottom: 1px solid #E8EEE7;
}

.task-heading-icon {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border-radius: 15px;
  background: #E4F0E4;
  color: #387653;
  font-size: 25px;
}

.task-form-heading h2 {
  margin: 0 0 5px;
  color: #234B37;
  font-size: 21px;
}

.task-form-heading p {
  margin: 0;
  color: #78877B;
  font-size: 13px;
}

.task-field {
  margin-bottom: 24px;
}

.task-field label {
  display: block;
  margin-bottom: 10px;
  color: #315640;
  font-size: 14px;
  font-weight: 750;
}

.task-field select,
.task-field textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 14px 16px;
  border: 1px solid #DCE7DC;
  border-radius: 13px;
  background: #F9FBF8;
  color: #294A36;
  font: inherit;
  outline: none;
  transition: .2s ease;
}

.task-field select:focus,
.task-field textarea:focus {
  border-color: #6EAA80;
  box-shadow: 0 0 0 3px rgba(110,170,128,.13);
}

.task-field textarea {
  resize: vertical;
  line-height: 1.7;
}

.task-upload-area {
  padding: 22px;
  border: 1.5px dashed #A9C8AD;
  border-radius: 16px;
  background: #F4F9F2;
}

.task-upload-icon {
  font-size: 30px;
  margin-bottom: 8px;
}

.task-upload-text {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 15px;
  color: #315640;
}

.task-upload-text span {
  color: #7B8B7D;
  font-size: 12px;
}

.task-upload-area input[type="file"] {
  max-width: 100%;
  color: #42664C;
}

.task-file-selected {
  margin-top: 14px;
  padding: 11px 13px;
  border-radius: 10px;
  background: #E2F0E2;
  color: #285B3D;
  font-size: 13px;
  overflow-wrap: anywhere;
}

.task-submit-area {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  flex-wrap: wrap;
  padding-top: 20px;
  border-top: 1px solid #E8EEE7;
}

.task-submit-area p {
  max-width: 430px;
  margin: 0;
  color: #78877B;
  font-size: 12px;
  line-height: 1.6;
}

.task-submit-button {
  padding: 14px 25px;
  border: none;
  border-radius: 13px;
  background: linear-gradient(135deg, #286B49, #438B5C);
  color: white;
  font-size: 14px;
  font-weight: 750;
  cursor: pointer;
  transition: .2s ease;
}

.task-submit-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 7px 17px rgba(40,107,73,.2);
}

.task-submit-button:disabled {
  opacity: .6;
  cursor: not-allowed;
}

@media (max-width: 600px) {
  .task-hero {
    padding: 23px;
    align-items: flex-start;
  }

  .task-hero-icon {
    width: 54px;
    height: 54px;
    font-size: 27px;
  }

  .task-hero h1 {
    font-size: 23px;
  }

  .task-form-card {
    padding: 20px;
  }

  .task-submit-button {
    width: 100%;
  }
}

/* HALAMAN KUIS UKHUWAH.ID */
.quiz-page {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.quiz-hero {
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 32px;
  border-radius: 22px;
  background: linear-gradient(135deg, #285B43, #54866A);
  color: #ffffff;
  box-shadow: 0 8px 24px rgba(35, 83, 59, 0.15);
}

.quiz-hero-icon {
  width: 76px;
  height: 76px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.18);
  font-size: 38px;
}

.quiz-eyebrow {
  display: block;
  margin-bottom: 8px;
  color: #E8D9A9;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
}

.quiz-hero h1 {
  margin: 0 0 8px;
  color: #ffffff;
  font-size: 30px;
}

.quiz-hero p {
  margin: 0;
  color: #F0F5F0;
  line-height: 1.6;
}

.quiz-intro-card {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 26px;
  border: 1px solid #DCE9DE;
  border-radius: 20px;
  background: #F5F9F4;
}

.quiz-intro-symbol {
  font-size: 42px;
}

.quiz-intro-card h2 {
  margin: 0 0 8px;
  color: #285B43;
}

.quiz-intro-card p {
  margin: 0;
  color: #647568;
  line-height: 1.7;
}

@media (max-width: 560px) {
  .quiz-hero {
    padding: 22px;
    gap: 14px;
  }

  .quiz-hero h1 {
    font-size: 23px;
  }
}

/* HALAMAN PERPUSTAKAAN MATERI UKHUWAH.ID */
.material-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.material-hero {
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 32px;
  border-radius: 22px;
  background: linear-gradient(135deg, #285B43, #54866A);
  color: #ffffff;
  box-shadow: 0 8px 24px rgba(35, 83, 59, 0.15);
}

.material-hero-icon {
  width: 76px;
  height: 76px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.18);
  font-size: 38px;
}

.material-eyebrow {
  display: block;
  margin-bottom: 8px;
  color: #E8D9A9;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
}

.material-hero h1 {
  margin: 0 0 8px;
  color: #ffffff;
  font-size: 30px;
}

.material-hero p {
  margin: 0;
  color: #F0F5F0;
  line-height: 1.6;
}

.material-library-content {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.material-week {
  padding: 24px;
  border: 1px solid #DCE9DE;
  border-radius: 20px;
  background: #F8FAF6;
}

.material-week-heading {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #DCE9DE;
}

.material-week-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  background: #E3EFE4;
  font-size: 25px;
}

.material-week-heading h2 {
  margin: 0 0 5px;
  color: #285B43;
  font-size: 21px;
}

.material-week-heading p {
  margin: 0;
  color: #758477;
  font-size: 13px;
}

.material-list {
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.material-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 18px;
  border: 1px solid #E1EAE1;
  border-radius: 15px;
  background: #FFFFFF;
}

.material-category {
  display: inline-block;
  margin-bottom: 8px;
  padding: 5px 11px;
  border-radius: 20px;
  background: #E8F1E7;
  color: #37664B;
  font-size: 11px;
  font-weight: 800;
}

.material-item-info h3 {
  margin: 0 0 7px;
  color: #285B43;
  font-size: 16px;
}

.material-item-info p {
  margin: 0;
  color: #718075;
  font-size: 13px;
  line-height: 1.6;
}

.material-item-actions {
  display: flex;
  align-items: center;
  gap: 9px;
  flex-shrink: 0;
}

.material-open-button,
.material-delete-button {
  padding: 10px 16px;
  border: none;
  border-radius: 9px;
  cursor: pointer;
  font-weight: 700;
}

.material-open-button {
  background: #285B43;
  color: white;
}

.material-open-button:hover {
  background: #1E4935;
}

.material-delete-button {
  background: #B94B4B;
  color: white;
}

.material-empty {
  margin: 0;
  padding: 18px;
  border-radius: 12px;
  background: #FFFFFF;
  color: #7A887C;
  text-align: center;
}

@media (max-width: 560px) {
  .material-hero {
    padding: 22px;
    gap: 14px;
  }

  .material-hero h1 {
    font-size: 23px;
  }

  .material-item {
    align-items: flex-start;
    flex-direction: column;
  }

  .material-item-actions {
    width: 100%;
    flex-wrap: wrap;
  }
}

/* HALAMAN REFLEKSI DIRI UKHUWAH.ID */
.reflection-page {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.reflection-hero {
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 32px;
  border-radius: 22px;
  background: linear-gradient(135deg, #285B43, #54866A);
  color: #ffffff;
  box-shadow: 0 8px 24px rgba(35, 83, 59, 0.15);
}

.reflection-hero-icon {
  width: 76px;
  height: 76px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.18);
  font-size: 38px;
}

.reflection-eyebrow {
  display: block;
  margin-bottom: 8px;
  color: #E8D9A9;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
}

.reflection-hero h1 {
  margin: 0 0 8px;
  color: #ffffff;
  font-size: 30px;
}

.reflection-hero p {
  margin: 0;
  color: #F0F5F0;
  line-height: 1.6;
}

.reflection-form-card {
  padding: 28px;
  border: 1px solid #DCE9DE;
  border-radius: 20px;
  background: #F8FAF6;
}

.reflection-section-heading {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 25px;
  padding-bottom: 18px;
  border-bottom: 1px solid #DCE9DE;
}

.reflection-section-heading > span {
  font-size: 35px;
}

.reflection-section-heading h2 {
  margin: 0 0 6px;
  color: #285B43;
  font-size: 21px;
}

.reflection-section-heading p {
  margin: 0;
  color: #758477;
  line-height: 1.5;
  font-size: 13px;
}

.reflection-field {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 25px;
}

.reflection-field label,
.reflection-answer label {
  color: #285B43;
  font-weight: 800;
}

.reflection-field select {
  width: 100%;
  padding: 14px;
  border: 1px solid #D2E1D3;
  border-radius: 11px;
  background: #FFFFFF;
  color: #344D3B;
  font-size: 14px;
  outline: none;
}

.reflection-questions {
  margin-bottom: 25px;
}

.reflection-questions h3 {
  margin: 0 0 15px;
  color: #285B43;
  font-size: 18px;
}

.reflection-question {
  display: flex;
  align-items: flex-start;
  gap: 13px;
  margin-bottom: 12px;
  padding: 15px;
  border: 1px solid #E0EADF;
  border-radius: 13px;
  background: #FFFFFF;
}

.reflection-question span {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  background: #E3EFE4;
  color: #285B43;
  font-weight: 800;
}

.reflection-question p {
  margin: 3px 0 0;
  color: #526457;
  line-height: 1.6;
  font-size: 14px;
}

.reflection-answer {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.reflection-answer p {
  margin: 0;
  color: #758477;
  font-size: 13px;
  line-height: 1.6;
}

.reflection-answer textarea {
  width: 100%;
  box-sizing: border-box;
  min-height: 180px;
  padding: 16px;
  border: 1px solid #D2E1D3;
  border-radius: 13px;
  background: #FFFFFF;
  color: #344D3B;
  font-family: inherit;
  font-size: 14px;
  line-height: 1.7;
  resize: vertical;
  outline: none;
}

.reflection-answer textarea:focus,
.reflection-field select:focus {
  border-color: #54866A;
  box-shadow: 0 0 0 3px rgba(84, 134, 106, 0.12);
}

.reflection-submit-area {
  display: flex;
  justify-content: flex-end;
  margin-top: 22px;
}

.reflection-submit-button {
  padding: 13px 24px;
  border: none;
  border-radius: 11px;
  background: #285B43;
  color: #FFFFFF;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  transition: background 0.2s ease;
}

.reflection-submit-button:hover {
  background: #1E4935;
}

.reflection-submit-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 560px) {
  .reflection-hero {
    padding: 22px;
    gap: 14px;
  }

  .reflection-hero h1 {
    font-size: 23px;
  }

  .reflection-form-card {
    padding: 19px;
  }

  .reflection-submit-area {
    justify-content: stretch;
  }

  .reflection-submit-button {
    width: 100%;
  }
}

/* HALAMAN PROGRES UKHUWAH.ID */
.progress-page {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.progress-hero {
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 32px;
  border-radius: 22px;
  background: linear-gradient(135deg, #285B43, #54866A);
  color: #FFFFFF;
  box-shadow: 0 8px 24px rgba(35, 83, 59, 0.15);
}

.progress-hero-icon {
  width: 76px;
  height: 76px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.18);
  font-size: 38px;
}

.progress-eyebrow {
  display: block;
  margin-bottom: 8px;
  color: #E8D9A9;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
}

.progress-hero h1 {
  margin: 0 0 8px;
  color: #FFFFFF;
  font-size: 30px;
}

.progress-hero p {
  margin: 0;
  color: #F0F5F0;
  line-height: 1.6;
}

.progress-content {
  padding: 26px;
  border: 1px solid #DCE9DE;
  border-radius: 20px;
  background: #F8FAF6;
}

.progress-heading {
  margin-bottom: 22px;
  padding-bottom: 17px;
  border-bottom: 1px solid #DCE9DE;
}

.progress-heading h2 {
  margin: 0 0 7px;
  color: #285B43;
  font-size: 21px;
}

.progress-heading p {
  margin: 0;
  color: #758477;
  font-size: 13px;
  line-height: 1.6;
}

.progress-week-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
}

.progress-week-card {
  display: flex;
  align-items: center;
  gap: 15px;
  min-width: 0;
  padding: 19px;
  border: 1px solid #E1EAE1;
  border-radius: 16px;
  background: #FFFFFF;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.progress-week-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 7px 18px rgba(40, 91, 67, 0.08);
}

.progress-week-card.is-completed {
  border-color: #BBD9C0;
  background: linear-gradient(135deg, #F0F8EF, #FFFFFF);
}

.progress-week-number {
  width: 53px;
  height: 53px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 15px;
  background: #E8F0E5;
  color: #37664B;
  font-size: 19px;
  font-weight: 800;
}

.progress-week-card.is-completed .progress-week-number {
  background: #D7EBDD;
  color: #285B43;
}

.progress-week-info {
  min-width: 0;
}

.progress-week-label {
  display: block;
  margin-bottom: 5px;
  color: #879487;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.2px;
}

.progress-week-info h3 {
  margin: 0 0 10px;
  color: #285B43;
  font-size: 15px;
  line-height: 1.5;
}

.progress-status {
  display: inline-block;
  padding: 6px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 800;
}

.status-completed {
  background: #DDEFE0;
  color: #28623E;
}

.status-pending {
  background: #F5EEDC;
  color: #94733B;
}

.progress-loading {
  padding: 20px;
  color: #647568;
  text-align: center;
}

@media (max-width: 650px) {
  .progress-hero {
    padding: 22px;
    gap: 14px;
  }

  .progress-hero h1 {
    font-size: 23px;
  }

  .progress-content {
    padding: 18px;
  }

  .progress-week-list {
    grid-template-columns: 1fr;
  }
}



/* IKON TRANSPARAN DI SISI KANAN KARTU PROGRES */
.progress-week-card {
  position: relative;
  overflow: hidden;
}

.progress-week-card::after {
  content: '';
  position: absolute;
  right: 18px;
  top: 50%;
  transform: translateY(-50%);
  width: 85px;
  height: 85px;
  background-image: var(--week-symbol);
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  opacity: 0.16;
  pointer-events: none;
  z-index: 0;
}

.progress-week-card:nth-child(1) {
  --week-symbol: url("https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/menu_book/default/48px.svg");
}

.progress-week-card:nth-child(2) {
  --week-symbol: url("https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/search/default/48px.svg");
}

.progress-week-card:nth-child(3) {
  --week-symbol: url("https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/lightbulb/default/48px.svg");
}

.progress-week-card:nth-child(4) {
  --week-symbol: url("https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/psychology/default/48px.svg");
}

.progress-week-card:nth-child(5) {
  --week-symbol: url("https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/warning/default/48px.svg");
}

.progress-week-card:nth-child(6) {
  --week-symbol: url("https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/shield/default/48px.svg");
}

.progress-week-card:nth-child(7) {
  --week-symbol: url("https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/eco/default/48px.svg");
}

.progress-week-card:nth-child(8) {
  --week-symbol: url("https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/trophy/default/48px.svg");
}

.progress-week-number,
.progress-week-info {
  position: relative;
  z-index: 1;
}
/* HALAMAN PROFIL UKHUWAH.ID */
.profile-page {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.profile-hero {
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 32px;
  border-radius: 22px;
  background: linear-gradient(135deg, #285B43, #54866A);
  color: #fff;
  box-shadow: 0 8px 24px rgba(35, 83, 59, .15);
}

.profile-hero-icon {
  width: 76px;
  height: 76px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
  background: rgba(255, 255, 255, .18);
  font-size: 38px;
}

.profile-eyebrow {
  display: block;
  margin-bottom: 8px;
  color: #E8D9A9;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
}

.profile-hero h1 {
  margin: 0 0 8px;
  color: #fff;
  font-size: 30px;
}

.profile-hero p {
  margin: 0;
  color: #F0F5F0;
  line-height: 1.6;
}

.profile-card {
  padding: 28px;
  border: 1px solid #DCE9DE;
  border-radius: 20px;
  background: #F8FAF6;
}

.profile-card-heading {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 22px;
}

.profile-avatar {
  width: 62px;
  height: 62px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 18px;
  background: #E3EFE4;
  font-size: 32px;
}

.profile-card-heading h2 {
  margin: 0 0 5px;
  color: #285B43;
  font-size: 21px;
}

.profile-card-heading p {
  margin: 0;
  color: #758477;
  font-size: 13px;
}

.profile-divider {
  height: 1px;
  background: #DCE9DE;
  margin-bottom: 22px;
}

.profile-information {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
}

.profile-info-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 17px;
  border: 1px solid #E1EAE1;
  border-radius: 14px;
  background: #fff;
}

.profile-info-icon {
  width: 43px;
  height: 43px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: #E8F1E7;
  font-size: 21px;
}

.profile-info-item label {
  display: block;
  margin-bottom: 5px;
  color: #879487;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .5px;
}

.profile-info-item p {
  margin: 0;
  color: #285B43;
  font-size: 14px;
  font-weight: 700;
  overflow-wrap: anywhere;
}

@media (max-width: 650px) {
  .profile-hero {
    padding: 22px;
    gap: 14px;
  }

  .profile-hero h1 {
    font-size: 23px;
  }

  .profile-card {
    padding: 19px;
  }

  .profile-information {
    grid-template-columns: 1fr;
  }
}
/* IKON DEKORATIF BESAR PROFIL */
.profile-info-item {
  position: relative;
  overflow: hidden;
}

.profile-info-item::after {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 68px;
  line-height: 1;
  opacity: 0.16;
  pointer-events: none;
  z-index: 0;
}

.profile-info-item:nth-child(1)::after {
  content: '✨';
}

.profile-info-item:nth-child(2)::after {
  content: '📋';
}

.profile-info-item:nth-child(3)::after {
  content: '🌱';
}

.profile-info-item:nth-child(4)::after {
  content: '🏫';
}

.profile-info-item:nth-child(5)::after {
  content: '📖';
}

.profile-info-item:nth-child(6)::after {
  content: '💌';
}

.profile-info-item > * {
  position: relative;
  z-index: 1;
}
/* AREA PENGENALAN MINGGU 1 */
.week-one-detail {
  position: relative;
  overflow: hidden;
}

.week-one-detail::after {
  content: '📖';
  position: absolute;
  top: 48px;
  right: 75px;
  font-size: 150px;
  line-height: 1;
  opacity: 0.13;
  filter: grayscale(35%);
  pointer-events: none;
  z-index: 0;
}

.week-one-detail > * {
  position: relative;
  z-index: 1;
}

/* KARTU PENJELASAN */
.week-one-introduction {
  margin-top: 24px;
  padding: 36px;
  border: 1px solid #DCE8D9;
  border-radius: 22px;
  background: linear-gradient(145deg, #FFFFFF, #F1F6EF);
  box-shadow: 0 10px 30px rgba(40, 91, 67, 0.07);
  color: #52675A;
  line-height: 1.85;
}

/* JUDUL UTAMA */
.week-one-introduction h2 {
  margin: 0 0 18px;
  color: #20563E;
  font-size: 27px;
  font-weight: 800;
  line-height: 1.4;
}

/* SUBJUDUL SETIAP BAGIAN */
.week-one-introduction h3 {
  margin: 30px 0 12px;
  padding-left: 14px;
  border-left: 4px solid #C5A66A;
  color: #286348;
  font-size: 19px;
  font-weight: 800;
}

/* PARAGRAF */
.week-one-introduction p {
  margin: 0 0 16px;
  color: #5C7062;
  font-size: 15px;
  line-height: 1.9;
}

/* DAFTAR NILAI UKHUWAH */
.week-one-introduction ul {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 16px 0 22px;
  padding: 0;
  list-style: none;
}

.week-one-introduction li {
  padding: 15px 17px;
  border: 1px solid #E0EADF;
  border-radius: 13px;
  background: #FFFFFF;
  color: #52675A;
  font-size: 14px;
  line-height: 1.7;
}

.week-one-introduction li strong {
  color: #286348;
}

/* KALIMAT PENUTUP */
.week-one-introduction p:last-child {
  margin-top: 28px;
  margin-bottom: 0;
  padding: 20px 22px;
  border: 1px solid #E8DDBD;
  border-radius: 14px;
  background: linear-gradient(120deg, #F8F3E6, #F1F5E9);
  color: #285B43;
  font-weight: 700;
}

/* TAMPILAN LAYAR KECIL */
@media (max-width: 650px) {
  .week-one-detail::after {
  content: '📖';
  position: absolute;
  top: 35px;
  right: 55px;
  font-size: 195px;
  line-height: 1;
  opacity: 0.22;
  filter: none;
  transform: scaleX(1.25);
  transform-origin: center;
  pointer-events: none;
  z-index: 0;
}

  .week-one-introduction {
    padding: 22px;
  }

  .week-one-introduction h2 {
    font-size: 22px;
  }

  .week-one-introduction h3 {
    font-size: 17px;
  }

  .week-one-introduction ul {
    grid-template-columns: 1fr;
  }
}
/* JUDUL MINGGU DI SAMPING ILUSTRASI BUKU */
.week-detail-heading {
  position: relative;
  z-index: 1;
  min-height: 180px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 20px 0;
}

.week-detail-title {
  display: flex;
  align-items: center;
  gap: 20px;
  max-width: 60%;
}

.week-detail-icon {
  font-size: 48px;
  flex-shrink: 0;
}

.week-detail-title h1 {
  margin: 0 0 12px;
  color: #20563E;
  font-size: 38px;
}

.week-detail-title h2 {
  margin: 0;
  color: #356B4D;
  font-size: 25px;
}

@media (max-width: 650px) {
  .week-detail-title {
    max-width: 65%;
    gap: 10px;
  }

  .week-detail-title h1 {
    font-size: 26px;
  }

  .week-detail-title h2 {
    font-size: 19px;
  }

  .week-detail-icon {
    font-size: 34px;
  }
}

/* ===== FORM UPLOAD MATERI UKHUWAH.ID ===== */

.material-form {
  background: #ffffff;
  padding: 32px;
  border: 1px solid #e2ebe4;
  border-radius: 22px;
  max-width: 850px;
  margin: 28px auto;
  box-shadow: 0 12px 35px rgba(32, 75, 52, 0.08);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.material-form-heading {
  padding-bottom: 18px;
  border-bottom: 1px solid #e8eee9;
}

.material-form-eyebrow {
  color: #b18a42;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
}

.material-form-heading h2 {
  color: #174b35;
  font-size: 25px;
  margin: 8px 0;
}

.material-form-heading p {
  color: #718078;
  font-size: 13px;
  line-height: 1.7;
  margin: 0;
}

.material-form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.material-form-group {
  display: flex;
  flex-direction: column;
  gap: 9px;
  width: 100%;
}

.material-form-group label {
  color: #294b39;
  font-size: 13px;
  font-weight: 700;
}

.material-form-group label span {
  color: #89968d;
  font-weight: 400;
}

.material-form-group input,
.material-form-group select,
.material-form-group textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 13px 15px;
  border: 1px solid #dce7df;
  border-radius: 11px;
  background: #fbfdfb;
  color: #294b39;
  font-family: inherit;
  font-size: 14px;
  outline: none;
  transition: 0.2s ease;
}

.material-form-group input:focus,
.material-form-group select:focus,
.material-form-group textarea:focus {
  border-color: #39845e;
  box-shadow: 0 0 0 3px rgba(57, 132, 94, 0.10);
}

.material-form-group textarea {
  resize: vertical;
  min-height: 105px;
}

.material-upload-area {
  padding: 25px;
  border: 2px dashed #b9d3c0;
  border-radius: 15px;
  background: #f6faf6;
  text-align: center;
}

.material-upload-icon {
  display: block;
  color: #39845e;
  font-size: 34px;
  font-weight: 700;
  margin-bottom: 8px;
}

.material-upload-area strong {
  color: #24563b;
  font-size: 15px;
}

.material-upload-area p {
  color: #7b8a80;
  font-size: 12px;
  margin: 8px 0;
}

.material-upload-area input {
  margin-top: 12px;
  background: white;
}

.material-upload-area .material-selected-file {
  color: #267348;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.material-upload-button {
  border: none;
  border-radius: 12px;
  padding: 15px 22px;
  background: linear-gradient(135deg, #17613e, #32865a);
  color: white;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s ease;
}

.material-upload-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 7px 18px rgba(23, 97, 62, 0.2);
}

.material-upload-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

@media (max-width: 600px) {
  .material-form {
    padding: 20px;
  }

  .material-form-grid {
    grid-template-columns: 1fr;
  }
}

/* ===== DAFTAR TUGAS UKHUWAH.ID ===== */

.task-item {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  margin-bottom: 16px;
  background: #ffffff;
  border: 1px solid #e2ebe4;
  border-left: 5px solid #39845e;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(32, 75, 52, 0.06);
}

.task-item strong {
  color: #174b35;
  font-size: 17px;
  line-height: 1.5;
}

.task-item p {
  color: #687a6e;
  font-size: 13px;
  line-height: 1.8;
  margin: 0;
  overflow-wrap: anywhere;
}

.task-item p:last-child {
  align-self: flex-start;
  padding: 8px 13px;
  border-radius: 9px;
  background: #eff7f0;
  color: #287148;
  font-size: 12px;
  font-weight: 700;
}

/* ===== DAFTAR KUIS UKHUWAH.ID ===== */

.quiz-item {
  display: flex;
  flex-direction: column;
  padding: 22px 24px;
  margin-bottom: 14px;
  background: #ffffff;
  border: 1px solid #e2ebe4;
  border-left: 5px solid #b99a54;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(32, 75, 52, 0.06);
}

.quiz-item-info {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.quiz-item-info strong {
  color: #174b35;
  font-size: 16px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

/* ===== SERTIFIKAT UKHUWAH.ID ===== */
.certificate-admin-card {
  background: linear-gradient(135deg, #ffffff, #f0f6ef);
  border: 1px solid #dce9dc;
  border-radius: 22px;
  padding: 28px;
  box-shadow: 0 12px 35px rgba(31, 76, 53, 0.08);
  margin-bottom: 28px;
}

.certificate-admin-header {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  margin-bottom: 26px;
}

.certificate-icon {
  width: 58px;
  height: 58px;
  min-width: 58px;
  display: grid;
  place-items: center;
  background: #e1eee2;
  border-radius: 18px;
  font-size: 28px;
}

.certificate-eyebrow {
  color: #a17b35;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
}

.certificate-admin-header h2 {
  color: #174b35;
  font-family: 'Playfair Display', serif;
  font-size: 25px;
  margin: 6px 0;
}

.certificate-admin-header p {
  color: #65776a;
  line-height: 1.7;
  margin: 0;
}

.certificate-upload-area {
  background: #ffffff;
  border: 1px dashed #b7cdb9;
  border-radius: 18px;
  padding: 28px;
  text-align: center;
}

.certificate-file-icon {
  display: inline-grid;
  place-items: center;
  width: 58px;
  height: 66px;
  background: #edf4ed;
  border-radius: 12px;
  color: #1d6845;
  font-weight: 900;
  font-size: 17px;
  margin-bottom: 10px;
}

.certificate-upload-area h3 {
  color: #214d37;
  margin: 5px 0 8px;
}

.certificate-upload-area p {
  color: #718075;
  line-height: 1.6;
}

.certificate-upload-area input[type="file"] {
  display: block;
  max-width: 100%;
  margin: 20px auto;
  padding: 12px;
  background: #f5f8f4;
  border: 1px solid #dce8dc;
  border-radius: 10px;
}

.certificate-selected-file {
  color: #247347 !important;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.certificate-upload-area button {
  background: linear-gradient(135deg, #176342, #27865b);
  color: white;
  border: none;
  border-radius: 12px;
  padding: 14px 25px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s ease;
}

.certificate-upload-area button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 7px 18px rgba(23, 99, 66, 0.2);
}

.certificate-upload-area button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.certificate-upload-area small {
  display: block;
  color: #89968b;
  margin-top: 15px;
}

@media (max-width: 600px) {
  .certificate-admin-card {
    padding: 18px;
  }

  .certificate-admin-header {
    flex-direction: column;
  }

  .certificate-upload-area {
    padding: 20px 14px;
  }
}

/* ===== SERTIFIKAT UKHUWAH.ID ===== */

.certificate-page {
  padding-bottom: 45px;
}

.certificate-page .certificate-hero {
  min-height: 250px;
  border-radius: 0 0 28px 28px;
  overflow: hidden;
  background:
    linear-gradient(110deg, rgba(4, 65, 47, 0.94), rgba(13, 91, 67, 0.72)),
    url('/bullying-campus.jpg.jpeg') center/cover;
  display: flex;
  align-items: center;
  padding: 48px 55px;
  box-shadow: 0 14px 35px rgba(12, 68, 49, 0.13);
}

.certificate-page .participant-hero-copy {
  max-width: 650px;
  color: #fff;
}

.certificate-page .participant-eyebrow {
  color: #f3d99a;
  letter-spacing: 3px;
  font-size: 11px;
  font-weight: 800;
}

.certificate-page .participant-hero h1 {
  color: #fff;
  font-family: 'Playfair Display', serif;
  font-size: clamp(32px, 4vw, 48px);
  margin: 15px 0;
}

.certificate-page .participant-hero p {
  color: rgba(255, 255, 255, 0.9);
  font-size: 15px;
  line-height: 1.8;
}

.certificate-card {
  max-width: 760px;
  margin: 45px auto 20px;
  padding: 48px 35px;
  text-align: center;
  background: linear-gradient(145deg, #ffffff, #f7faf5);
  border: 1px solid #e5eadf;
  border-radius: 26px;
  box-shadow: 0 18px 50px rgba(25, 65, 47, 0.09);
}

.certificate-icon {
  width: 76px;
  height: 76px;
  margin: 0 auto 20px;
  display: grid;
  place-items: center;
  border-radius: 24px;
  background: #f8edcf;
  font-size: 36px;
}

.certificate-label {
  color: #b28a3d;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 3px;
}

.certificate-card h2 {
  color: #14533e;
  font-family: 'Playfair Display', serif;
  font-size: 29px;
  margin: 14px 0;
}

.certificate-card > p {
  max-width: 560px;
  margin: 0 auto;
  color: #68766d;
  font-size: 14px;
  line-height: 1.9;
}

.certificate-button {
  display: block;
  width: min(100%, 340px);
  margin: 30px auto 12px;
  padding: 15px 24px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(120deg, #075b42, #13815c);
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 9px 22px rgba(7, 91, 66, 0.2);
  transition: transform 0.2s, box-shadow 0.2s;
}

.certificate-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 13px 26px rgba(7, 91, 66, 0.27);
}

.certificate-button:disabled {
  opacity: 0.65;
  cursor: wait;
  transform: none;
}

.certificate-download {
  display: inline-block;
  margin-top: 12px;
  color: #126344;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
}

.certificate-download:hover {
  text-decoration: underline;
}

.certificate-note {
  margin-top: 35px;
  padding-top: 22px;
  border-top: 1px solid #e8ecdf;
  color: #8a7950;
  font-family: 'Playfair Display', serif;
  font-size: 15px;
  font-style: italic;
}

.certificate-note span {
  color: #c39b4b;
  margin-right: 7px;
}

@media (max-width: 700px) {
  .certificate-page .certificate-hero {
    min-height: 220px;
    padding: 30px 24px;
  }

  .certificate-card {
    margin: 28px 12px;
    padding: 35px 22px;
  }

  .certificate-card h2 {
    font-size: 24px;
  }
}

/* ===== EVALUASI DAN REFLEKSI MINGGU 8 ===== */

.reflection-page .reflection-answer {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 18px 0 26px;
  padding: 24px;
  background: #ffffff;
  border: 1px solid #dce9df;
  border-radius: 18px;
  box-shadow: 0 8px 24px rgba(32, 60, 49, 0.06);
}

.reflection-page .reflection-answer label {
  color: #245c43;
  font-size: 15px;
  font-weight: 700;
}

.reflection-page .reflection-answer textarea {
  display: block;
  width: 100%;
  min-height: 160px;
  padding: 16px;
  border: 1px solid #cbded0;
  border-radius: 12px;
  background: #f9fcf9;
  color: #203c31;
  font-family: inherit;
  font-size: 14px;
  line-height: 1.7;
  resize: vertical;
  box-sizing: border-box;
  outline: none;
}

.reflection-page .reflection-answer textarea:focus {
  border-color: #39845c;
  box-shadow: 0 0 0 3px rgba(57, 132, 92, 0.12);
}

.reflection-page .reflection-questions {
  margin-top: 26px;
  padding: 20px 22px;
  background: #edf5ee;
  border-left: 4px solid #39845c;
  border-radius: 14px;
}

.reflection-page .reflection-questions h3 {
  color: #245c43;
  margin: 0 0 10px;
}

.reflection-page .reflection-questions p {
  color: #536b5d;
  line-height: 1.7;
  margin: 0;
}

@media (max-width: 600px) {
  .reflection-page .reflection-answer {
    padding: 16px;
  }
}
/* FORM KUIS 4 PERTANYAAN */
.quiz-item {
  margin-bottom: 16px;
}

.material-form-group:has(h3) {
  background: #f1f7f2;
  border: 1px solid #dce9df;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 20px;
}

.material-form-group h3 {
  color: #176b4b;
  font-size: 18px;
  margin: 0 0 18px;
  padding-bottom: 12px;
  border-bottom: 1px solid #d5e5d9;
}

.material-form-group:has(h3) label {
  display: block;
  color: #315b46;
  font-weight: 700;
  margin: 14px 0 8px;
}

.material-form-group:has(h3) textarea,
.material-form-group:has(h3) input,
.material-form-group:has(h3) select {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #d5e2d8;
  border-radius: 10px;
  padding: 12px 14px;
  background: #fff;
  color: #294637;
  font: inherit;
  margin-bottom: 8px;
}

.material-form-group:has(h3) textarea:focus,
.material-form-group:has(h3) input:focus,
.material-form-group:has(h3) select:focus {
  outline: none;
  border-color: #32845e;
  box-shadow: 0 0 0 3px rgba(50, 132, 94, 0.12);
}
.quiz-question-area {
  grid-template-columns: 1fr !important;
}

.quiz-list,
.quiz-grid,
.weekly-quiz-grid {
  grid-template-columns: 1fr !important;
}

/* KOLOM INFORMASI KUIS */
.material-item.task-item {
  background: linear-gradient(135deg, #f0f7f1, #ffffff);
  border: 1px solid #d5e7d9;
  border-left: 5px solid #24845b;
  border-radius: 16px;
  padding: 20px;
  margin: 16px 0;
  box-shadow: 0 5px 18px rgba(35, 91, 65, 0.07);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.material-item.task-item strong {
  color: #205b40;
  font-size: 16px;
  font-weight: 700;
}

/* TOMBOL MULAI KUIS */
.material-item.task-item .task-submit-button {
  background: linear-gradient(135deg, #176b49, #31966a);
  color: #ffffff;
  border: none;
  border-radius: 10px;
  padding: 11px 22px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.25s ease;
  box-shadow: 0 4px 10px rgba(23, 107, 73, 0.18);
}

.material-item.task-item .task-submit-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 7px 15px rgba(23, 107, 73, 0.23);
}


/* KOLOM KHUSUS SOAL KUIS */
.quiz-question-area {
  background: linear-gradient(145deg, #ffffff, #f3f8f3);
  border: 1px solid #cfe2d3;
  border-radius: 20px;
  padding: 28px;
  margin: 24px 0;
  box-shadow: 0 8px 25px rgba(32, 91, 64, 0.09);
  position: relative;
}

/* JUDUL DAN KETERANGAN SOAL */
.quiz-section-heading {
  background: linear-gradient(120deg, #176b49, #398d68);
  border-radius: 14px;
  padding: 20px 24px;
  margin-bottom: 24px;
}

.quiz-section-heading h3 {
  color: #ffffff;
  font-size: 21px;
  font-weight: 800;
  margin: 0 0 7px;
}

.quiz-section-heading p {
  color: #e5f5e9;
  font-size: 13px;
  line-height: 1.6;
  margin: 0;
}

/* KARTU PERTANYAAN */
.quiz-question-area .form-group {
  background: #ffffff;
  border: 1px solid #dce9df;
  border-radius: 14px;
  padding: 22px;
  margin-bottom: 18px;
  box-shadow: 0 4px 12px rgba(32, 91, 64, 0.04);
}

/* TEKS PERTANYAAN */
.quiz-question-area .form-group > label:first-child {
  color: #205b40;
  font-size: 15px;
  font-weight: 700;
  line-height: 1.7;
  display: block;
  margin-bottom: 16px;
}

/* PILIHAN JAWABAN */
.quiz-question-area .form-group label {
  cursor: pointer;
  line-height: 1.7;
}

.quiz-question-area input[type="radio"] {
  accent-color: #24845b;
  margin-right: 9px;
}

/* RESPONSIVE */
@media (max-width: 600px) {
  .quiz-question-area {
    padding: 15px;
  }

  .quiz-section-heading {
    padding: 17px;
  }

  .quiz-section-heading h3 {
    font-size: 19px;
  }

  .quiz-question-area .form-group {
    padding: 16px;
  }
}
