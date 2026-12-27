import { Fragment, useEffect, useState } from 'react'
import Head from 'next/head'

import { AR, cases as caseData, steps as stepData } from '@/components/portfolio/content'
import avatar from '@/images/avatar.jpg'
import siteMetadata from '@/data/siteMetadata'

const EMAIL = 'm.meguitif@esi-sba.dz'
const AREAS = ['All', 'Operations', 'HR', 'Manufacturing', 'Healthcare', 'Accounting']
const NEEDS = ['A custom module', 'An integration', 'A version migration', 'Support']

function chip(on, footer) {
  return on
    ? { bg: footer ? '#9FDCD2' : 'var(--accent)', fg: footer ? '#14171C' : 'var(--on)' }
    : { bg: 'transparent', fg: footer ? '#FFFFFF' : 'var(--accent)' }
}

export default function Home() {
  const [lang, setLang] = useState('en')
  const [dark, setDark] = useState(false)
  const [area, setArea] = useState('All')
  const [openId, setOpenId] = useState('fleet')
  const [step, setStep] = useState(0)
  const [need, setNeed] = useState(NEEDS[0])

  // The theme class is set before first paint by the script in _document.
  useEffect(() => {
    const root = document.documentElement
    const sync = () => setDark(root.classList.contains('dark'))
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(root, { attributes: true, attributeFilter: ['class'] })
    try {
      if (window.localStorage.lang === 'ar') setLang('ar')
    } catch {}
    return () => observer.disconnect()
  }, [])

  const ar = lang === 'ar'
  const t = (text) => (ar && AR[text]) || text

  const swap = () => {
    const next = ar ? 'en' : 'ar'
    setLang(next)
    try {
      window.localStorage.lang = next
    } catch {}
  }
  const flip = () => {
    document.documentElement.classList.toggle('dark', !dark)
    try {
      window.localStorage.isDarkMode = String(!dark)
    } catch {}
  }

  const dir = ar ? 'rtl' : 'ltr'
  const otherLang = ar ? 'English' : 'العربية'
  const themeLabel = t(dark ? 'Light mode' : 'Dark mode')
  const filters = AREAS.map((a) => ({ label: t(a), on: area === a, ...chip(area === a), pick: () => setArea(a) }))
  const cases = caseData
    .filter((c) => area === 'All' || c.area === area)
    .map((c) => ({
      id: c.id,
      title: t(c.title),
      tags: t(c.tags),
      summary: t(c.summary),
      problem: t(c.problem),
      features: c.features.map(t),
      label: t(c.label),
      result: t(c.result),
      open: openId === c.id,
      button: t(openId === c.id ? 'Close' : 'Details'),
      toggle: () => setOpenId(openId === c.id ? null : c.id),
    }))
  const steps = stepData.map(([label], i) => ({
    label: t(label),
    on: step === i,
    bg: step === i ? 'var(--card)' : 'transparent',
    line: step === i ? 'var(--accent)' : 'var(--line)',
    pick: () => setStep(i),
  }))
  const stepText = t(stepData[step][1])
  const needs = NEEDS.map((n) => ({ label: t(n), on: need === n, ...chip(need === n, true), pick: () => setNeed(n) }))
  const needText = t(need)
  const emailMe = t('Email me about')
  const mail = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Odoo: ' + needText)

  return (
    <>
      <Head>
        <title>{siteMetadata.title}</title>
        <meta name="description" content={siteMetadata.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap"
        />
      </Head>
      <div className="pf" dir={dir} lang={lang} style={{ fontFamily: "'IBM Plex Sans', 'IBM Plex Sans Arabic', system-ui, sans-serif", background: "var(--bg)", color: "var(--ink)", lineHeight: "1.55" }}>
<div style={{ maxWidth: "1120px", margin: "0 auto", padding: "0 24px" }}>

<header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "24px 0", borderBottom: "1px solid var(--line)" }}>
  <div style={{ fontWeight: "700", fontSize: "18px" }}>{t("Mhamed Meguitif")}</div>
  <nav style={{ display: "flex", flexWrap: "wrap", gap: "28px", fontSize: "15px" }}>
    <a href="#work" style={{ padding: "12px 0" }}>{t("Work")}</a>
    <a href="#process" style={{ padding: "12px 0" }}>{t("Process")}</a>
    <a href="#experience" style={{ padding: "12px 0" }}>{t("Experience")}</a>
    <a href="#contact" style={{ padding: "12px 0" }}>{t("Contact")}</a>
    <button type="button" onClick={swap} style={{ minHeight: "44px", padding: "0 16px", borderRadius: "22px", border: "1px solid var(--ink)", background: "transparent", color: "var(--ink)" }}>{otherLang}</button><button type="button" onClick={flip} aria-pressed={dark} style={{ minHeight: "44px", padding: "0 16px", borderRadius: "22px", border: "1px solid var(--ink)", background: "transparent", color: "var(--ink)" }}>{themeLabel}</button>
  </nav>
</header>

<section style={{ display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "center", padding: "72px 0 56px" }}>
  <div className="rise" style={{ flex: "999 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
    <div style={{ fontFamily: "'IBM Plex Mono', 'IBM Plex Sans Arabic', monospace", fontSize: "14px", color: "var(--muted)" }}>{t("Odoo developer at Fsolutions")}</div>
    <h1 style={{ margin: "0", fontSize: "clamp(36px, 5.4vw, 64px)", lineHeight: "1.08", letterSpacing: "-0.02em" }}>{t("I build the Odoo modules that standard Odoo doesn't ship.")}</h1>
    <p style={{ margin: "0", fontSize: "19px", color: "var(--muted)", maxWidth: "560px" }}>{t("Custom apps, integrations and version migrations for companies that have outgrown the default setup: accounting, HR, operations and manufacturing.")}</p>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
      <a href="#work" style={{ display: "inline-block", padding: "14px 24px", background: "var(--accent)", color: "var(--on)", borderRadius: "6px", textDecoration: "none", fontWeight: "600" }}>{t("See my work")}</a>
      <a href="#contact" style={{ display: "inline-block", padding: "13px 24px", border: "1px solid var(--ink)", color: "var(--ink)", borderRadius: "6px", textDecoration: "none", fontWeight: "600" }}>{t("Contact me")}</a>
    </div>
  </div>
  <div className="rise" style={{ flex: "1 1 300px", maxWidth: "380px", animationDelay: "150ms" }}>
    <img src={avatar.src} alt="Mhamed Meguitif in glasses and a grey checked suit" style={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "8px" }} />
  </div>
</section>

<section style={{ padding: "28px 0 32px", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
  <h2 style={{ margin: "0 0 16px", fontSize: "16px" }}>{t("Odoo versions I work with")}</h2>
  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(96px, 1fr))", gap: "4px", fontFamily: "'IBM Plex Mono', 'IBM Plex Sans Arabic', monospace", fontSize: "22px" }}>
    <div className="ver" style={{ padding: "14px 12px", background: "#E2E6E0", color: "#14171C", animationDelay: "0ms" }}>14</div>
    <div className="ver" style={{ padding: "14px 12px", background: "#D6E2DC", color: "#14171C", animationDelay: "90ms" }}>15</div>
    <div className="ver" style={{ padding: "14px 12px", background: "#C4DBD4", color: "#14171C", animationDelay: "180ms" }}>16</div>
    <div className="ver" style={{ padding: "14px 12px", background: "#AFD1C9", color: "#14171C", animationDelay: "270ms" }}>17</div>
    <div className="ver" style={{ padding: "14px 12px", background: "#98C6BD", color: "#14171C", animationDelay: "360ms" }}>18</div>
    <div className="ver" style={{ padding: "14px 12px", background: "#6DADA2", color: "#14171C", animationDelay: "450ms" }}>19</div>
    <div className="ver" style={{ padding: "14px 12px", background: "#0B5D56", color: "#FFFFFF", animationDelay: "540ms" }}>20</div>
  </div>
</section>

<section className="reveal" id="work" style={{ padding: "80px 0 24px" }}>
  <h2 style={{ margin: "0 0 8px", fontSize: "36px" }}>{t("Selected work")}</h2>
  <p style={{ margin: "0 0 24px", color: "var(--muted)" }}>{t("Filter by area, then open a case for the details. Client names and code stay private.")}</p>
  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "24px" }}>
    {filters.map((f, i) => (<Fragment key={f.id || i}>
      <button type="button" onClick={f.pick} aria-pressed={f.on} style={{ minHeight: "44px", padding: "0 18px", borderRadius: "22px", border: "1px solid var(--accent)", background: `${f.bg}`, color: `${f.fg}`, fontWeight: "500" }}>{f.label}</button>
    </Fragment>))}
  </div>
  {cases.map((c, i) => (<Fragment key={c.id || i}>
    <article className="reveal" style={{ borderTop: "1px solid var(--ink)", padding: "28px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 40px", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 280px" }}>
          <h3 style={{ margin: "0 0 6px", fontSize: "24px", lineHeight: "1.25" }}>{c.title}</h3>
          <div style={{ fontFamily: "'IBM Plex Mono', 'IBM Plex Sans Arabic', monospace", fontSize: "13px", color: "var(--muted)" }}>{c.tags}</div>
        </div>
        <p style={{ flex: "2 1 380px", margin: "0" }}>{c.summary}</p>
        <button type="button" onClick={c.toggle} aria-expanded={c.open} style={{ minHeight: "44px", minWidth: "130px", border: "1px solid var(--ink)", borderRadius: "6px", background: "transparent", color: "var(--ink)", fontWeight: "600" }}>{c.button}</button>
      </div>
      {c.open && (
        <div className="open" style={{ display: "flex", flexWrap: "wrap", gap: "24px 40px", marginTop: "24px", padding: "24px", background: "var(--card)", borderRadius: "8px" }}>
          <div style={{ flex: "1 1 240px" }}><h4 style={{ margin: "0 0 8px", fontSize: "14px", color: "var(--accent)" }}>{t("The problem")}</h4><p style={{ margin: "0" }}>{c.problem}</p></div>
          <div style={{ flex: "2 1 340px" }}><h4 style={{ margin: "0 0 8px", fontSize: "14px", color: "var(--accent)" }}>{t("What is in it")}</h4>
            <ul style={{ margin: "0", paddingInlineStart: "18px" }}>{c.features.map((x, i) => (<Fragment key={x.id || i}><li>{x}</li></Fragment>))}</ul>
          </div>
          <div style={{ flex: "1 1 200px" }}><h4 style={{ margin: "0 0 8px", fontSize: "14px", color: "var(--accent)" }}>{c.label}</h4><p style={{ margin: "0" }}>{c.result}</p></div>
        </div>
      )}
    </article>
  </Fragment>))}
</section>

<section className="reveal" id="process" style={{ padding: "56px 0 72px", borderTop: "1px solid var(--line)" }}>
  <h2 style={{ margin: "0 0 24px", fontSize: "36px" }}>{t("How I work")}</h2>
  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "4px" }}>
    {steps.map((s, i) => (<Fragment key={s.id || i}>
      <button type="button" onClick={s.pick} aria-pressed={s.on} style={{ minHeight: "56px", textAlign: "start", padding: "12px", border: "0", borderBottom: `4px solid ${s.line}`, background: `${s.bg}`, color: "var(--ink)", fontWeight: "600" }}>{s.label}</button>
    </Fragment>))}
  </div>
  <p style={{ margin: "20px 0 0", fontSize: "19px", maxWidth: "700px", minHeight: "60px" }}>{stepText}</p>
</section>

<section style={{ padding: "56px 0 72px", borderTop: "1px solid var(--line)" }}>
  <h2 style={{ margin: "0 0 24px", fontSize: "36px" }}>{t("Skills")}</h2>
  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "32px" }}>
    <div><h3 style={{ margin: "0 0 8px", fontSize: "18px" }}>{t("Odoo development")}</h3><p style={{ margin: "0", color: "var(--muted)" }}>{t("Python, ORM, XML views, XPath, OWL, JavaScript, QWeb reports.")}</p></div>
    <div><h3 style={{ margin: "0 0 8px", fontSize: "18px" }}>{t("Data and servers")}</h3><p style={{ margin: "0", color: "var(--muted)" }}>{t("PostgreSQL, Docker, Linux, Git and GitLab.")}</p></div>
    <div><h3 style={{ margin: "0 0 8px", fontSize: "18px" }}>{t("Background")}</h3><p style={{ margin: "0", color: "var(--muted)" }}>{t("Networking (CCNA, HCIA), web development with the MERN stack.")}</p></div>
    <div><h3 style={{ margin: "0 0 8px", fontSize: "18px" }}>{t("Debugging")}</h3><p style={{ margin: "0", color: "var(--muted)" }}>{t("I'm good at debugging: I trace a problem to its cause and fix it.")}</p></div>
  </div>
</section>

<section className="reveal" id="experience" style={{ padding: "56px 0 72px", borderTop: "1px solid var(--line)" }}>
  <h2 style={{ margin: "0 0 24px", fontSize: "36px" }}>{t("Experience")}</h2>
  <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 48px" }}><div style={{ flex: "0 0 220px", fontFamily: "'IBM Plex Mono', 'IBM Plex Sans Arabic', monospace", fontSize: "14px", color: "var(--muted)" }}>{t("Mar 2025 – Present")}</div><div style={{ flex: "1 1 320px" }}><strong>{t("Odoo Developer, Fsolutions")}</strong><br />{t("Custom modules on Odoo 18 and 20.")}</div></div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 48px" }}><div style={{ flex: "0 0 220px", fontFamily: "'IBM Plex Mono', 'IBM Plex Sans Arabic', monospace", fontSize: "14px", color: "var(--muted)" }}>{t("Jan 2023 – Mar 2025")}</div><div style={{ flex: "1 1 320px" }}><strong>{t("Technical Odoo Developer, INSIDJAM ERP")}</strong><br />{t("Boumerdès, Algeria. Custom apps, deployment and client support.")}</div></div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 48px" }}><div style={{ flex: "0 0 220px", fontFamily: "'IBM Plex Mono', 'IBM Plex Sans Arabic', monospace", fontSize: "14px", color: "var(--muted)" }}>{t("Sep – Dec 2022")}</div><div style={{ flex: "1 1 320px" }}><strong>{t("Technical Odoo Developer, SOGESI")}</strong><br />{t("Tlemcen, Algeria. New modules, customisation and Scrum master role.")}</div></div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 48px" }}><div style={{ flex: "0 0 220px", fontFamily: "'IBM Plex Mono', 'IBM Plex Sans Arabic', monospace", fontSize: "14px", color: "var(--muted)" }}>{t("2017 – 2022")}</div><div style={{ flex: "1 1 320px" }}><strong>{t("Master's and Computer Systems Engineer degrees")}</strong><br />{t("Higher School in Computer Science, Sidi Bel Abbès.")}</div></div>
  </div>
</section>
</div>

<footer id="contact" style={{ background: "#14171C", color: "#FFFFFF" }}>
  <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "72px 24px", display: "flex", flexDirection: "column", gap: "20px" }}>
    <h2 style={{ margin: "0", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.15" }}>{t("Start your message here")}</h2>
    <p style={{ margin: "0", color: "#C9CDD3" }}>{t("Pick what you need. The button opens an email with the subject filled in.")}</p>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
      {needs.map((n, i) => (<Fragment key={n.id || i}>
        <button type="button" onClick={n.pick} aria-pressed={n.on} style={{ minHeight: "44px", padding: "0 18px", borderRadius: "22px", border: "1px solid #9FDCD2", background: `${n.bg}`, color: `${n.fg}` }}>{n.label}</button>
      </Fragment>))}
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", alignItems: "center" }}>
      <a href={mail} style={{ display: "inline-block", padding: "14px 24px", background: "#FFFFFF", color: "#14171C", borderRadius: "6px", fontWeight: "600", textDecoration: "none" }}>{emailMe}: {needText}</a>
      <a href="https://www.linkedin.com/in/m-hamed-meguitif-2068b6196/" style={{ color: "#9FDCD2", padding: "12px 0" }}>LinkedIn</a>
      <a href="https://github.com/mhamedmeguitif" style={{ color: "#9FDCD2", padding: "12px 0" }}>GitHub</a>
    </div>
  </div>
</footer>
</div>
    </>
  )
}

// This page brings its own header and footer.
Home.standalone = true
