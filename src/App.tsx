import { useState } from "react";
import { EMAIL, projects, skills, steps } from "./content";

const nav = [
  { href: "#proyek", label: "Proyek" },
  { href: "#tentang", label: "Tentang" },
  { href: "#cara-kerja", label: "Cara kerja" },
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="header-inner">
        <a href="#" className="logo">
          toriqbagus<span>.</span>
        </a>
        <nav className="nav" aria-label="Navigasi utama">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="pill dark nav-cta" href="#kontak">
          Hubungi
        </a>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="menu-hp"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
      {open && (
        <nav id="menu-hp" className="mobile-nav" aria-label="Menu">
          {[...nav, { href: "#kontak", label: "Hubungi" }].map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export function App() {
  return (
    <>
      <a className="skip" href="#isi">
        Lewati ke isi
      </a>
      <Header />

      <main id="isi">
        <section className="hero">
          <div className="hero-inner">
            <p className="chip">Web developer di Mojokerto</p>
            <h1>Toriq Bagus Setiawan</h1>
            <p className="lede">
              Saya membangun website dan aplikasi bisnis yang benar-benar dipakai setiap hari, dari
              katalog produk sampai sistem stok gudang.
            </p>
            <div className="actions">
              <a className="pill light" href={`mailto:${EMAIL}`}>
                Kirim email
              </a>
              <a className="pill outline" href="#proyek">
                Lihat proyek
              </a>
            </div>
          </div>
          <div className="hero-shots" aria-hidden="true">
            <img src={projects[1].image} alt="" className="shot back" />
            <img src={projects[0].image} alt="" className="shot front" />
          </div>
        </section>

        <section id="proyek" className="section">
          <div className="section-head">
            <h2>Proyek yang sedang berjalan</h2>
            <p>Dua produk yang saya bangun dan rawat sendiri, dari kode sampai servernya.</p>
          </div>
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.name} className="card">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="card-media">
                  <img
                    src={p.image}
                    alt={`Tampilan ${p.name}`}
                    loading="lazy"
                    width={960}
                    height={600}
                  />
                </a>
                <div className="card-body">
                  <ul className="tags" aria-label="Jenis proyek">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <h3>{p.name}</h3>
                  <p>{p.what}</p>
                  <p className="muted">{p.also}</p>
                  <a className="pill outline-dark" href={p.url} target="_blank" rel="noopener noreferrer">
                    {p.label}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="tentang" className="section about">
          <div>
            <h2>Tentang saya</h2>
            <p className="big">
              Saya membantu bisnis mengubah pekerjaan manual menjadi sistem yang rapi. Kode yang
              sederhana, tapi berguna dan terawat.
            </p>
            <p className="quote">“Do the task, love the code, and make the code alive.”</p>
          </div>
          <div className="skills-box">
            <h3>Yang saya pakai sehari-hari</h3>
            <ul className="skills">
              {skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="cara-kerja" className="section">
          <div className="section-head">
            <h2>Cara kerjanya</h2>
            <p>Empat langkah dari obrolan pertama sampai website dipakai.</p>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="step-no">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="kontak" className="section">
          <div className="contact">
            <h2>Punya rencana website atau aplikasi?</h2>
            <p>Ceritakan kebutuhannya lewat email, kita mulai dari situ.</p>
            <a className="pill light big-pill" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Toriq Bagus Setiawan</span>
        <span>Mojokerto, Jawa Timur</span>
      </footer>
    </>
  );
}
