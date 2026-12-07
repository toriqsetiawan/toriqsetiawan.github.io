import { useEffect, useState } from "react";
import {
  EMAIL,
  LINKEDIN,
  earlierProjects,
  education,
  experience,
  projects,
  recommendations,
  skills,
  steps,
  ui,
  type Lang,
} from "./content";
import { detectLang, saveLang } from "./i18n";

function LangSwitch({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="lang" role="group" aria-label={ui.langLabel[lang]}>
      {(["en", "id"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          lang={l}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function Header({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false);
  const nav = [
    { href: "#karya", label: ui.navProjects[lang] },
    { href: "#pengalaman", label: ui.navExperience[lang] },
    { href: "#tentang", label: ui.navAbout[lang] },
  ];
  return (
    <header className="header">
      <div className="header-inner">
        <a href="#" className="logo">
          toriqbagus<span>.</span>
        </a>
        <nav className="nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="header-right">
          <LangSwitch lang={lang} setLang={setLang} />
          <a className="pill dark nav-cta" href="#kontak">
            {ui.navContact[lang]}
          </a>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu-hp"
            aria-label={open ? ui.menuClose[lang] : ui.menuOpen[lang]}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu-hp" className="mobile-nav" aria-label="Menu">
          {[...nav, { href: "#kontak", label: ui.navContact[lang] }].map((n) => (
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
  const [lang, setLangState] = useState<Lang>(detectLang);
  const setLang = (l: Lang) => {
    setLangState(l);
    saveLang(l);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = ui.metaTitle[lang];
    document.querySelector('meta[name="description"]')?.setAttribute("content", ui.metaDesc[lang]);
  }, [lang]);

  return (
    <>
      <a className="skip" href="#isi">
        {ui.skip[lang]}
      </a>
      <Header lang={lang} setLang={setLang} />

      <main id="isi">
        <section className="hero">
          <div className="hero-inner">
            <p className="chip">{ui.chip[lang]}</p>
            <h1>Toriq Bagus Setiawan</h1>
            <p className="lede">{ui.lede[lang]}</p>
            <div className="actions">
              <a className="pill light" href={`mailto:${EMAIL}`}>
                {ui.emailMe[lang]}
              </a>
              <a className="pill outline" href="#karya">
                {ui.seeWork[lang]}
              </a>
            </div>
            <dl className="stats">
              {ui.stats.map((s) => (
                <div key={s.value + s.label.en}>
                  <dt>{s.value}</dt>
                  <dd>{s.label[lang]}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="hero-shots" aria-hidden="true">
            <img src="/projects/cekprofit.webp" alt="" className="shot back" />
            <img src="/projects/tosant.webp" alt="" className="shot front" />
          </div>
        </section>

        <section id="karya" className="section">
          <div className="section-head">
            <h2>{ui.projTitle[lang]}</h2>
            <p>{ui.projSub[lang]}</p>
          </div>
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.name} className="card">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="card-media" tabIndex={-1}>
                  <img src={p.image} alt={p.name} loading="lazy" width={960} height={600} />
                </a>
                <div className="card-body">
                  <ul className="tags">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <h3>{p.name}</h3>
                  <p className="muted">{p.what[lang]}</p>
                  <a className="card-link" href={p.url} target="_blank" rel="noopener noreferrer">
                    {p.host}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <div className="earlier">
            <h3>{ui.earlierTitle[lang]}</h3>
            <ul>
              {earlierProjects.map((e) => (
                <li key={e.name.en}>
                  <span>{e.name[lang]}</span>
                  <span className="muted">{e.stack}</span>
                  <span className="muted">{e.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="pengalaman" className="section">
          <div className="section-head">
            <h2>{ui.expTitle[lang]}</h2>
            <p>{ui.expSub[lang]}</p>
          </div>
          <ol className="timeline">
            {experience.map((x) => (
              <li key={x.company + x.period.en}>
                <div className="when">
                  <span>{x.period[lang]}</span>
                  <span className="muted">{x.place[lang]}</span>
                </div>
                <div className="what">
                  <h3>{x.role[lang]}</h3>
                  <p className="company">
                    {x.url ? (
                      <a href={x.url} target="_blank" rel="noopener noreferrer">
                        {x.company}
                      </a>
                    ) : (
                      x.company
                    )}
                  </p>
                  <p className="muted">{x.note[lang]}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>{ui.recTitle[lang]}</h2>
            <p>{ui.recSub[lang]}</p>
          </div>
          <ul className="recs">
            {recommendations.map((r) => (
              <li key={r.name}>
                <blockquote lang="en">“{r.quote}”</blockquote>
                <p className="rec-name">{r.name}</p>
                <p className="muted rec-role" lang="en">
                  {r.role}
                </p>
              </li>
            ))}
          </ul>
          <a className="pill outline-dark rec-more" href={`${LINKEDIN}/details/recommendations/`} target="_blank" rel="noopener noreferrer">
            {ui.readAll[lang]}
          </a>
        </section>

        <section id="tentang" className="section about">
          <div>
            <h2>{ui.aboutTitle[lang]}</h2>
            <p className="big">{ui.about[lang]}</p>
            <p className="quote" lang="en">
              “Do the task, love the code, and make the code alive.”
            </p>
            <h3 className="sub">{ui.eduTitle[lang]}</h3>
            <ul className="edu">
              {education.map((e) => (
                <li key={e.org + e.year}>
                  <p className="edu-title">{e.title[lang]}</p>
                  <p className="muted">
                    {e.org}, {e.year}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="skills-box">
            <h3>{ui.skillsTitle[lang]}</h3>
            <ul className="skills">
              {skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>{ui.processTitle[lang]}</h2>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title.en}>
                <span className="step-no">{i + 1}</span>
                <h3>{s.title[lang]}</h3>
                <p>{s.body[lang]}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="kontak" className="section">
          <div className="contact">
            <h2>{ui.contactTitle[lang]}</h2>
            <p>{ui.contactSub[lang]}</p>
            <div className="contact-actions">
              <a className="pill light big-pill" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              <a className="pill outline big-pill" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Toriq Bagus Setiawan</span>
        <span>{ui.footerPlace[lang]}</span>
      </footer>
    </>
  );
}
