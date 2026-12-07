import type { CSSProperties } from "react";
import { EMAIL, projects, skills, steps } from "./content";

const ROWS = 6;
const PER_ROW = 14;

// Dinding bata ala candi Majapahit di Trowulan: disusun dari bawah, baris demi baris.
function Wall() {
  const rows = Array.from({ length: ROWS }, (_, r) => {
    const fromBottom = ROWS - 1 - r;
    const bricks = Array.from({ length: PER_ROW }, (_, c) => {
      const order = fromBottom * PER_ROW + c;
      // Variasi warna bata yang tetap (tidak acak) supaya hasil build selalu sama.
      const tone = (r * 7 + c * 3) % 5;
      return (
        <span
          key={c}
          className={`brick tone-${tone}`}
          style={{ "--i": order } as CSSProperties}
        />
      );
    });
    return (
      <div key={r} className={`course ${r % 2 ? "offset" : ""}`}>
        {bricks}
      </div>
    );
  });
  return (
    <div className="wall" aria-hidden="true">
      {rows}
    </div>
  );
}

export function App() {
  return (
    <>
      <a className="skip" href="#isi">
        Lewati ke isi
      </a>

      <header className="top">
        <a href="#" className="mark">
          toriqbagus
        </a>
        <nav aria-label="Navigasi utama">
          <a href="#proyek">Proyek</a>
          <a href="#tentang">Tentang</a>
          <a href="#cara-kerja">Cara kerja</a>
          <a href="#kontak" className="nav-cta">
            Hubungi
          </a>
        </nav>
      </header>

      <main id="isi">
        <section className="hero">
          <div className="hero-text">
            <h1>
              <span>Toriq Bagus</span>
              <span className="indent">Setiawan</span>
            </h1>
            <p className="lede">
              Web developer di Mojokerto. Saya membangun website dan aplikasi bisnis yang
              benar-benar dipakai setiap hari, dari katalog produk sampai sistem stok gudang.
            </p>
            <div className="hero-actions">
              <a className="button" href={`mailto:${EMAIL}`}>
                Kirim email
              </a>
              <a className="button ghost" href="#proyek">
                Lihat proyek
              </a>
            </div>
          </div>
          <Wall />
        </section>

        <section id="proyek" className="block">
          <h2>Proyek yang sedang berjalan</h2>
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.what}</p>
                <p className="muted">{p.also}</p>
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="tentang" className="block about">
          <div>
            <h2>Tentang saya</h2>
            <p>
              Saya membantu bisnis mengubah pekerjaan manual menjadi sistem yang rapi. Kode
              yang sederhana, tapi berguna dan terawat.
            </p>
            <blockquote>Do the task, love the code, and make the code alive.</blockquote>
          </div>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="cara-kerja" className="block">
          <h2>Cara kerjanya</h2>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="kontak" className="contact">
          <h2>Punya rencana website atau aplikasi?</h2>
          <p>Ceritakan kebutuhannya lewat email, kita mulai dari situ.</p>
          <a className="email" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </section>
      </main>

      <footer className="foot">
        <span>© {new Date().getFullYear()} Toriq Bagus Setiawan</span>
        <span>Mojokerto, Jawa Timur</span>
      </footer>
    </>
  );
}
