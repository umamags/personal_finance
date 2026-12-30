import React, { useEffect, useMemo, useState } from 'react';
import { fetchSite } from './api.js';
import { CALCULATOR_COMPONENTS } from './components/Calculators.jsx';

function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash || '#/');
  useEffect(() => {
    const onChange = () => { setHash(window.location.hash || '#/'); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash.replace(/^#\//, '').split('/').filter(Boolean);
}

const go = (path) => { window.location.hash = `#/${path}`; };

function Checklist({ id, items }) {
  const key = `pf-checklist-${id}`;
  const [done, setDone] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
  });
  const toggle = (i) => {
    const next = { ...done, [i]: !done[i] };
    setDone(next);
    localStorage.setItem(key, JSON.stringify(next));
  };
  return (
    <ul className="checklist">
      {items.map((item, i) => (
        <li key={i}>
          <label>
            <input type="checkbox" checked={!!done[i]} onChange={() => toggle(i)} />
            <span className={done[i] ? 'done' : ''}>{item}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}

function Quiz({ questions }) {
  const [answers, setAnswers] = useState({});
  return (
    <div className="quiz">
      {questions.map((q, qi) => (
        <div key={qi} className="quiz-q">
          <p><strong>{qi + 1}. {q.q}</strong></p>
          {q.options.map((opt, oi) => {
            const chosen = answers[qi] === oi;
            const revealed = answers[qi] !== undefined;
            const cls = revealed && oi === q.answer ? 'correct' : chosen ? 'wrong' : '';
            return (
              <button key={oi} className={`quiz-opt ${cls}`} onClick={() => setAnswers({ ...answers, [qi]: oi })}>
                {opt}
              </button>
            );
          })}
          {answers[qi] !== undefined && <p className="quiz-why">{q.explain}</p>}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const route = useHashRoute();
  const [site, setSite] = useState(null);
  const [error, setError] = useState(null);
  const [country, setCountry] = useState(() => localStorage.getItem('pf-country') || 'us');
  const [largeType, setLargeType] = useState(() => localStorage.getItem('pf-large-type') === '1');
  const [query, setQuery] = useState('');

  useEffect(() => { fetchSite().then(setSite).catch((e) => setError(e.message)); }, []);
  useEffect(() => { localStorage.setItem('pf-country', country); }, [country]);
  useEffect(() => {
    localStorage.setItem('pf-large-type', largeType ? '1' : '0');
    document.documentElement.classList.toggle('large-type', largeType);
  }, [largeType]);

  const bySlug = (list, slug) => list?.find((x) => x.slug === slug);
  const countryData = site?.countries.find((c) => c.code === country);

  const searchResults = useMemo(() => {
    if (!site || query.trim().length < 2) return null;
    const q = query.toLowerCase();
    const hit = (x) => JSON.stringify(x).toLowerCase().includes(q);
    return {
      stages: site.stages.filter(hit),
      topics: site.topics.filter(hit),
      cases: site.cases.filter(hit),
    };
  }, [site, query]);

  let body = null;
  if (error) {
    body = (
      <div className="card">
        <h2>Can't reach the PHP API</h2>
        {import.meta.env.DEV ? (
          <>
            <p>{error}. Start it from the project folder:</p>
            <pre>php -S localhost:8000 -t backend/public backend/public/index.php</pre>
            <p>Then reload. The React dev server proxies <code>/api</code> to port 8000.</p>
          </>
        ) : (
          <p>{error}. Please try again later.</p>
        )}
      </div>
    );
  } else if (!site) {
    body = <p className="loading">Loading…</p>;
  } else if (searchResults) {
    body = (
      <section>
        <h2>Search: “{query}”</h2>
        {searchResults.stages.map((s) => <p key={s.slug}><a href={`#/stage/${s.slug}`}>{s.icon} {s.title} ({s.ages})</a></p>)}
        {searchResults.topics.map((t) => <p key={t.slug}><a href={`#/topic/${t.slug}`}>{t.icon} {t.title}</a></p>)}
        {searchResults.cases.map((c) => <p key={c.slug}><a href={`#/case/${c.slug}`}>📖 {c.title}</a></p>)}
        {searchResults.stages.length + searchResults.topics.length + searchResults.cases.length === 0 && <p>No matches.</p>}
      </section>
    );
  } else if (route.length === 0) {
    body = (
      <>
        <section className="hero">
          <h1>Money, by life stage</h1>
          <p>Personal finance organised around where you are in life — teens to above 75 —
            with separate <strong>US</strong> and <strong>India</strong> sections, calculators that show
            their assumptions, and worked life decisions. Education, not advice.</p>
        </section>
        <h2>Where are you in life?</h2>
        <div className="grid">
          {site.stages.map((s) => (
            <article key={s.slug} className="card clickable" onClick={() => go(`stage/${s.slug}`)}>
              <div className="card-icon">{s.icon}</div>
              <h3>{s.title} <span className="ages">{s.ages}</span></h3>
              <p>{s.tagline}</p>
            </article>
          ))}
        </div>
        <h2>Your country section</h2>
        <div className="grid two">
          {site.countries.map((c) => (
            <article key={c.code} className={`card clickable ${c.code === country ? 'selected' : ''}`}
              onClick={() => { setCountry(c.code); go(`country/${c.code}`); }}>
              <div className="card-icon">{c.flag}</div>
              <h3>{c.name} {c.code === country && <span className="badge">selected</span>}</h3>
              <p>{c.tagline}</p>
            </article>
          ))}
        </div>
        <h2>Browse by topic</h2>
        <div className="grid">
          {site.topics.map((t) => (
            <article key={t.slug} className="card clickable" onClick={() => go(`topic/${t.slug}`)}>
              <div className="card-icon">{t.icon}</div>
              <h3>{t.title} {t.status === 'full' && <span className="badge">full chapter</span>}</h3>
              <p>{t.summary}</p>
            </article>
          ))}
        </div>
        <h2>Calculators</h2>
        <div className="grid">
          {site.calculators.map((c) => (
            <article key={c.slug} className="card clickable" onClick={() => go(`calculator/${c.slug}`)}>
              <div className="card-icon">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.summary}</p>
            </article>
          ))}
        </div>
        <h2>Life decisions, worked through</h2>
        <div className="grid">
          {site.cases.map((c) => (
            <article key={c.slug} className="card clickable" onClick={() => go(`case/${c.slug}`)}>
              <h3>{c.title} {c.status === 'full' && <span className="badge">full case</span>}</h3>
              <p>{c.decision}</p>
            </article>
          ))}
        </div>
      </>
    );
  } else if (route[0] === 'stage') {
    const s = bySlug(site.stages, route[1]);
    body = !s ? <p>Stage not found.</p> : (
      <section>
        <p className="crumb"><a href="#/">Home</a> / Life stages</p>
        <h1>{s.icon} {s.title} <span className="ages">{s.ages}</span></h1>
        <p className="lede">{s.tagline}</p>
        <h2>The money questions of this stage</h2>
        <ul>{s.questions.map((q, i) => <li key={i}>{q}</li>)}</ul>
        <h2>Your guided path</h2>
        <ol className="path">
          {s.path.map((step) => {
            const t = bySlug(site.topics, step.topic);
            return (
              <li key={step.topic}>
                <a href={`#/topic/${step.topic}`}>{t ? `${t.icon} ${t.title}` : step.topic}</a>
                {t?.status === 'full' && <span className="badge">full chapter</span>}
                <p>{step.why}</p>
              </li>
            );
          })}
        </ol>
        <h2>Calculators for this stage</h2>
        <p>{s.calculators.map((slug) => {
          const c = bySlug(site.calculators, slug);
          return <a key={slug} className="chip" href={`#/calculator/${slug}`}>{c?.icon} {c?.title}</a>;
        })}</p>
        <h2>Cases at this stage</h2>
        {s.cases.map((slug) => {
          const c = bySlug(site.cases, slug);
          return c && <p key={slug}><a href={`#/case/${slug}`}>📖 {c.title}</a> — {c.decision}</p>;
        })}
        <h2>Pitfalls</h2>
        <ul>{s.pitfalls.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <h2>Checklist</h2>
        <Checklist id={s.slug} items={s.checklist} />
        <div className="callout"><strong>What “done” looks like:</strong> {s.doneLooksLike}</div>
        {countryData && (
          <div className="callout">
            <strong>{countryData.flag} {countryData.name} section:</strong> {countryData.tagline}{' '}
            <a href={`#/country/${countryData.code}`}>Read the {countryData.name} specifics →</a>
          </div>
        )}
      </section>
    );
  } else if (route[0] === 'topic') {
    const t = bySlug(site.topics, route[1]);
    const ch = t?.chapter;
    body = !t ? <p>Topic not found.</p> : (
      <section>
        <p className="crumb"><a href="#/">Home</a> / Topics</p>
        <h1>{t.icon} {t.title}</h1>
        <p className="lede">{t.summary}</p>
        {!ch && (
          <>
            <div className="callout">This chapter is outlined and queued in the build batches (see PLAN.md). The template chapter — <a href="#/topic/asset-vs-liability">Asset vs Liability</a> — shows the shape every chapter will take.</div>
            <h2>Outline</h2>
            <ul>{t.outline.map((o, i) => <li key={i}>{o}</li>)}</ul>
          </>
        )}
        {ch && (
          <>
            <h2>Big questions</h2>
            <ul>{ch.bigQuestions.map((q, i) => <li key={i}>{q}</li>)}</ul>
            <p>{ch.intro}</p>
            {ch.sections.map((sec, i) => (
              <div key={i}>
                <h2>{sec.heading}</h2>
                <p>{sec.body}</p>
                <ul>{sec.points.map((p, j) => <li key={j}>{p}</li>)}</ul>
              </div>
            ))}
            {ch.table && (
              <>
                <h2>{ch.table.caption}</h2>
                <div className="table-wrap"><table>
                  <thead><tr>{ch.table.headers.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
                  <tbody>{ch.table.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
                </table></div>
              </>
            )}
            <div className="callout"><strong>{ch.workedExample.title}.</strong> {ch.workedExample.body}</div>
            <h2>Myth vs fact</h2>
            {ch.mythVsFact.map((m, i) => <p key={i}><strong>Myth:</strong> {m.myth}<br /><strong>Fact:</strong> {m.fact}</p>)}
            <h2>Pitfalls</h2>
            <ul>{ch.pitfalls.map((p, i) => <li key={i}>{p}</li>)}</ul>
            <h2>At your stage</h2>
            {Object.entries(ch.stageNotes).map(([slug, note]) => {
              const s = bySlug(site.stages, slug);
              return <p key={slug}><strong>{s?.icon} {s?.title}:</strong> {note}</p>;
            })}
            {ch.countryNotes?.[country] && (
              <div className="callout"><strong>{countryData?.flag} {countryData?.name} note:</strong> {ch.countryNotes[country]}</div>
            )}
            <h2>Checklist</h2>
            <Checklist id={`topic-${t.slug}`} items={ch.checklist} />
            <h2>Check yourself</h2>
            <Quiz questions={ch.quiz} />
          </>
        )}
      </section>
    );
  } else if (route[0] === 'calculator') {
    const c = bySlug(site.calculators, route[1]);
    const Component = CALCULATOR_COMPONENTS[route[1]];
    body = !c || !Component ? <p>Calculator not found.</p> : (
      <section>
        <p className="crumb"><a href="#/">Home</a> / Calculators</p>
        <h1>{c.icon} {c.title}</h1>
        <p className="lede">{c.summary}</p>
        <p className="country-line">Showing the <strong>{countryData?.flag} {countryData?.name}</strong> section — currency and defaults. Switch country in the header to compare.</p>
        <Component country={country} />
        <p className="disclaimer">Illustrative arithmetic with stated assumptions — not financial advice and not a prediction.</p>
      </section>
    );
  } else if (route[0] === 'case') {
    const c = bySlug(site.cases, route[1]);
    const d = c?.detail;
    const stage = c && bySlug(site.stages, c.stage);
    body = !c ? <p>Case not found.</p> : (
      <section>
        <p className="crumb"><a href="#/">Home</a> / Cases{stage && <> / <a href={`#/stage/${stage.slug}`}>{stage.title}</a></>}</p>
        <h1>📖 {c.title}</h1>
        <p className="lede">{c.decision}</p>
        {!d && <div className="callout">This case is outlined and queued in the build batches. The template case — <a href="#/case/graduate-loan-vs-invest">Graduate With a Loan</a> — shows the shape, including separate US and India variants.</div>}
        {d && (
          <>
            <p>{d.person}</p>
            {d.variants
              .slice()
              .sort((a, b) => (a.country === country ? -1 : b.country === country ? 1 : 0))
              .map((variant) => (
                <div key={variant.country} className={`variant ${variant.country === country ? 'selected' : ''}`}>
                  <h2>{variant.label} {variant.country === country && <span className="badge">your section</span>}</h2>
                  <p>{variant.situation}</p>
                  {variant.options.map((opt, i) => (
                    <div key={i} className="option">
                      <h3>{opt.name}</h3>
                      <p>{opt.detail}</p>
                      <p><strong>Result:</strong> {opt.result}</p>
                    </div>
                  ))}
                  <p><strong>What would change the answer:</strong> {variant.sensitivity}</p>
                  <div className="callout"><strong>What they chose:</strong> {variant.choice}</div>
                </div>
              ))}
            <h2>The general lesson</h2>
            <p>{d.lesson}</p>
            <p><a className="chip" href={`#/calculator/${d.tryIt}`}>Try it with your numbers →</a></p>
          </>
        )}
        <p className="disclaimer">Fictional composite with round numbers, for education — not financial advice.</p>
      </section>
    );
  } else if (route[0] === 'country') {
    const c = site.countries.find((x) => x.code === route[1]);
    body = !c ? <p>Country section not found.</p> : (
      <section>
        <p className="crumb"><a href="#/">Home</a> / Country sections</p>
        <h1>{c.flag} {c.name}</h1>
        <p className="lede">{c.tagline}</p>
        {c.code !== country && (
          <div className="callout">You're viewing the {c.name} section while your selected country is {countryData?.name}.{' '}
            <button className="linklike" onClick={() => setCountry(c.code)}>Switch calculators and notes to {c.name}</button>
          </div>
        )}
        {c.sections.map((sec, i) => (
          <div key={i}>
            <h2>{sec.title}</h2>
            <p>{sec.body}</p>
            <ul>{sec.points.map((p, j) => <li key={j}>{p}</li>)}</ul>
          </div>
        ))}
        <h2>Watch out for</h2>
        <ul>{c.watchOuts.map((w, i) => <li key={i}>{w}</li>)}</ul>
      </section>
    );
  } else {
    body = <p>Page not found. <a href="#/">Go home</a></p>;
  }

  return (
    <div className="app">
      <header>
        <a className="brand" href="#/" onClick={() => setQuery('')}>💰 Money by Life Stage</a>
        <nav>
          <a href="#/">Stages</a>
          <a href="#/topic/asset-vs-liability">Topics</a>
          <a href="#/calculator/investment">Calculators</a>
          <a href="#/case/graduate-loan-vs-invest">Cases</a>
        </nav>
        <div className="country-switch" role="group" aria-label="Country section">
          {['us', 'india'].map((code) => (
            <button key={code} className={country === code ? 'active' : ''}
              onClick={() => setCountry(code)}>
              {code === 'us' ? '🇺🇸 US' : '🇮🇳 India'}
            </button>
          ))}
        </div>
        <button className="type-toggle" onClick={() => setLargeType(!largeType)}
          aria-pressed={largeType} title="Toggle large type">A{largeType ? '−' : '+'}</button>
        <input className="search" type="search" placeholder="Search topics, cases…"
          value={query} onChange={(e) => setQuery(e.target.value)} />
      </header>
      <main>{body}</main>
      <footer>
        <p>Education, not financial advice. Examples use round, illustrative numbers with stated
          assumptions; tax, pension and scheme rules change — check current US/India specifics
          before acting. No accounts, no live prices, nothing you type leaves your browser.</p>
      </footer>
    </div>
  );
}
