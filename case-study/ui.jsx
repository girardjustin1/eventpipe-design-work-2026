/* Blocks for the case-study pages (Start here, Case study).
 *
 * Storybook renders MDX with React even in a Vue project, so these are React
 * components. Styles are in case-study.css, all under .cs. These pages belong
 * to neither product, so neither product's theme is loaded on them. */
import React, { useEffect, useState } from 'react'
import { addons } from 'storybook/preview-api'
import './case-study.css'

/* ---- Links ---------------------------------------------------------------- */
/** The address of another page in this Storybook. `id` ends in --docs for a
 *  docs page; anything else is a story and opens on the canvas. */
export const sb = (id) => `?path=/${id.endsWith('--docs') ? 'docs' : 'story'}/${id}`

function go(event, href) {
  if (!href || !href.startsWith('?path=')) return
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return
  event.preventDefault()
  addons.getChannel().emit('navigateUrl', href)
}

export function Cta({ href, kind = 'link', children }) {
  const internal = href.startsWith('?path=')
  return (
    <a
      className={`cs-cta cs-cta--${kind}`}
      href={internal ? `./${href}` : href}
      target={internal ? '_top' : '_blank'}
      rel={internal ? undefined : 'noopener'}
      onClick={(e) => go(e, href)}
    >
      {children}
      {kind === 'link' && <span aria-hidden="true"> →</span>}
    </a>
  )
}
export const CtaRow = ({ children }) => <div className="cs-ctarow">{children}</div>

/* ---- Live counts from the Storybook index ------------------------------------ */
let indexPromise
const loadIndex = () => {
  indexPromise = indexPromise || fetch('./index.json').then((r) => r.json()).then((j) => Object.values(j.entries || {}))
  return indexPromise
}
const ROOTS = { presto: 'Presto Booking/', admin: 'EventPipe Admin/' }
const COUNTERS = {
  stories: (e) => e.filter((x) => x.type === 'story').length,
  prestoStories: (e) => e.filter((x) => x.type === 'story' && x.title.startsWith(ROOTS.presto)).length,
  adminStories: (e) => e.filter((x) => x.type === 'story' && x.title.startsWith(ROOTS.admin)).length,
  prestoComponents: (e) => new Set(e.filter((x) => x.type === 'story' && x.title.startsWith(`${ROOTS.presto}Design System/Components/`)).map((x) => x.title)).size,
  adminComponents: (e) => new Set(e.filter((x) => x.type === 'story' && x.title.startsWith(`${ROOTS.admin}Design System/Components/`)).map((x) => x.title)).size,
  edgeCases: (e) => e.filter((x) => x.type === 'story' && x.title.startsWith(`${ROOTS.presto}Edge Cases/`)).length,
}
COUNTERS.components = (e) => COUNTERS.prestoComponents(e) + COUNTERS.adminComponents(e)

/** A number read from this Storybook as the page loads, so it is never stale. */
export function Count({ of }) {
  const [n, setN] = useState(null)
  useEffect(() => { loadIndex().then((e) => setN(COUNTERS[of](e))).catch(() => setN(null)) }, [of])
  return <span className="cs-count">{n === null ? '…' : n.toLocaleString('en-US')}</span>
}

/* ---- Page shell ----------------------------------------------------------------- */
export const Page = ({ children }) => <div className="cs">{children}</div>

export function Hero({ eyebrow, title, lead, actions, credit, front, back }) {
  return (
    <header className="cs-hero">
      <div className="cs-hero__text">
        <div className="cs-eyebrow cs-eyebrow--light">{eyebrow}</div>
        <h1 className="cs-hero__title">{title}</h1>
        <p className="cs-hero__lead">{lead}</p>
        {actions}
        {credit && <p className="cs-hero__credit">{credit}</p>}
      </div>
      <div className="cs-hero__art" aria-hidden={!front?.alt}>
        {back && <Browser className="cs-hero__back" {...back} />}
        {front && <Browser className="cs-hero__front" {...front} />}
      </div>
    </header>
  )
}

export function PageHeader({ eyebrow, title, lead }) {
  return (
    <header className="cs-head">
      <div className="cs-eyebrow">{eyebrow}</div>
      <h1 className="cs-head__title">{title}</h1>
      {lead && <p className="cs-head__lead">{lead}</p>}
    </header>
  )
}

export function Section({ eyebrow, title, intro, children, tone }) {
  return (
    <section className={`cs-section${tone ? ` cs-section--${tone}` : ''}`}>
      {(eyebrow || title) && (
        <div className="cs-section__head">
          {eyebrow && <div className="cs-eyebrow">{eyebrow}</div>}
          {title && <h2 className="cs-h2">{title}</h2>}
          {intro && <p className="cs-intro">{intro}</p>}
        </div>
      )}
      {children}
    </section>
  )
}

/* ---- Screens ---------------------------------------------------------------------- */
/** A real screen from this library in a browser window. */
export function Browser({ src, alt = '', href, className = '', url }) {
  const frame = (
    <div className={`cs-browser ${className}`}>
      <div className="cs-browser__bar" aria-hidden="true">
        <i /><i /><i />
        {url && <span className="cs-browser__url">{url}</span>}
      </div>
      <img src={src} alt={alt} loading="lazy" />
    </div>
  )
  if (!href) return frame
  return <a className="cs-shotlink" href={`./${href}`} target="_top" onClick={(e) => go(e, href)}>{frame}</a>
}

/** A real screen from this library on a phone. */
export function Phone({ src, alt = '', href }) {
  const frame = <div className="cs-phone"><img src={src} alt={alt} loading="lazy" /></div>
  if (!href) return frame
  return <a className="cs-shotlink" href={`./${href}`} target="_top" onClick={(e) => go(e, href)}>{frame}</a>
}

/** Screens side by side, each with a label and a line of explanation. */
export function ShotRow({ shots, columns, strip }) {
  return (
    <div className={`cs-shots${strip ? ' cs-shots--strip' : ''}`} style={{ '--cs-cols': columns || shots.length }}>
      {shots.map((s) => (
        <figure className={`cs-shot cs-shot--${s.phone ? 'phone' : 'browser'}`} key={s.src}>
          {s.phone ? <Phone {...s} /> : <Browser {...s} />}
          <figcaption>
            <b>{s.label}</b>
            {s.note && <span>{s.note}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

/** Text beside one screen. */
export function Split({ eyebrow, title, children, shot, flip }) {
  return (
    <section className={`cs-split${flip ? ' cs-split--flip' : ''}`}>
      <div className="cs-split__text">
        {eyebrow && <div className="cs-eyebrow">{eyebrow}</div>}
        <h2 className="cs-h2">{title}</h2>
        <div className="cs-prose">{children}</div>
      </div>
      <div className="cs-split__art">{shot.phone ? <Phone {...shot} /> : <Browser {...shot} />}</div>
    </section>
  )
}

/* ---- Content blocks ------------------------------------------------------------------- */
export function Columns({ items, columns = 3 }) {
  return (
    <div className="cs-cols" style={{ '--cs-cols': columns }}>
      {items.map((it) => (
        <div className="cs-card" key={it.title}>
          {it.label && <div className="cs-card__label">{it.label}</div>}
          <h3 className="cs-card__title">{it.title}</h3>
          <div className="cs-card__body">{it.body}</div>
        </div>
      ))}
    </div>
  )
}

/** The two products, side by side, each in its own colour. */
export function Products({ presto, admin }) {
  const card = (p, key, name, role) => (
    <div className={`cs-product cs-product--${key}`}>
      <div className="cs-product__tag"><span className="cs-product__dot" />{role}</div>
      <h3 className="cs-product__name">{name}</h3>
      <p className="cs-product__lead">{p.lead}</p>
      <ul className="cs-product__facts">{p.facts.map((f, i) => <li key={i}>{f}</li>)}</ul>
      {p.shot && <Browser {...p.shot} />}
      <div className="cs-product__cta">{p.cta}</div>
    </div>
  )
  return (
    <div className="cs-products">
      {card(presto, 'presto', 'Presto', 'For the guest')}
      {card(admin, 'admin', 'EventPipe Admin', 'For the housing team')}
    </div>
  )
}

export function Stats({ stats, caption }) {
  return (
    <div className="cs-stats-wrap">
      <dl className="cs-stats">
        {stats.map((s) => (
          <div className="cs-stat" key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
            {s.note && <p>{s.note}</p>}
          </div>
        ))}
      </dl>
      {caption && <p className="cs-caption">{caption}</p>}
    </div>
  )
}

export function Steps({ steps }) {
  return (
    <ol className="cs-steps">
      {steps.map((s, i) => (
        <li key={s.title}>
          <span className="cs-steps__n">{i + 1}</span>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  )
}

export function DefList({ items }) {
  return (
    <dl className="cs-defs">
      {items.map((it) => (
        <div key={it.term}>
          <dt>{it.term}{it.meta && <span>{it.meta}</span>}</dt>
          <dd>{it.detail}</dd>
        </div>
      ))}
    </dl>
  )
}

/** A comparison table: what the two products share and where they differ. */
export function Compare({ head, rows }) {
  return (
    <div className="cs-tablewrap">
      <table className="cs-table">
        <thead><tr>{head.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** One design decision: the question, what was weighed, what was chosen. */
export function Decision({ n, product, title, question, options, chosen, why, children, links }) {
  return (
    <article className="cs-decision">
      <header>
        <span className="cs-decision__n">{n}</span>
        <div>
          <div className="cs-eyebrow">{product}</div>
          <h2 className="cs-h2">{title}</h2>
        </div>
      </header>
      <div className="cs-decision__grid">
        <div>
          <h3 className="cs-label">The question</h3>
          <p>{question}</p>
          {options && (<><h3 className="cs-label">What was weighed</h3><ul>{options.map((o, i) => <li key={i}>{o}</li>)}</ul></>)}
        </div>
        <div className="cs-decision__chosen">
          <h3 className="cs-label">What was chosen</h3>
          <p><b>{chosen}</b></p>
          <p>{why}</p>
        </div>
      </div>
      {children}
      {links && <CtaRow>{links}</CtaRow>}
    </article>
  )
}

export function Note({ title, children }) {
  return (
    <aside className="cs-note">
      <h3>{title}</h3>
      <div>{children}</div>
    </aside>
  )
}

export function Quote({ children }) {
  return <blockquote className="cs-quote"><p>{children}</p></blockquote>
}

export function NextUp({ href, label, title }) {
  return (
    <a className="cs-next" href={`./${href}`} target="_top" onClick={(e) => go(e, href)}>
      <span>{label}</span>
      <b>{title} <span aria-hidden="true">→</span></b>
    </a>
  )
}
