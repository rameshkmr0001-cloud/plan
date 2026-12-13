import { useMemo, useState } from 'react';
import ServiceComparison from './components/ServiceComparison';
import { samplePackages, alternatePackages } from './data';
import type { ServicePackage } from './data';

export default function App() {
  const [dataset, setDataset] = useState<'workspace' | 'appointments'>('workspace');
  const packages: ServicePackage[] = dataset === 'workspace' ? samplePackages : alternatePackages;
  const [selectedIds, setSelectedIds] = useState<string[]>(['growth', 'scale']);
  const [query, setQuery] = useState('');
  const [showLoading, setShowLoading] = useState(false);
  const [showError, setShowError] = useState(false);

  const visiblePackages = useMemo(() => packages.filter((p) =>
    p.name.toLowerCase().includes(query.trim().toLowerCase()) ||
    p.tagline.toLowerCase().includes(query.trim().toLowerCase())
  ), [packages, query]);

  function toggle(id: string) {
    setSelectedIds((current) => current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  }
  function changeDataset(value: 'workspace' | 'appointments') {
    setDataset(value);
    setSelectedIds(value === 'workspace' ? ['growth', 'scale'] : ['studio', 'enterprise']);
    setQuery('');
  }
  const chosenCount = packages.filter((p) => selectedIds.includes(p.id)).length;
  const validQuery = query.trim().length === 0 || query.trim().length >= 2;

  return <main className="page">
    <header className="topbar"><a className="brand" href="#" aria-label="PlanCompare home"><span className="brand-mark">P</span> PlanCompare</a><span className="demo-badge">DEMO · SYNTHETIC DATA</span></header>
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow">MAKE A CLEARER CHOICE</p><h1>Find the plan that<br/><em>fits your team.</em></h1>
        <p className="hero-text">Compare fictional service packages side by side. Explore features, review pricing, and choose what works for you.</p>
      </div>
      <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="floating-card"><span className="mini-label">BEST FIT</span><strong>Growth</strong><span className="mini-price">₹999 <small>/ mo</small></span><div className="fake-line"></div><div className="fake-line short"></div><span className="check-dot">✓</span></div></div>
    </section>

    <section className="plans-section">
      <div className="section-heading"><div><p className="eyebrow">PACKAGES</p><h2>Choose your services</h2><p className="section-sub">Select up to three plans to compare.</p></div>
        <label className="dataset-select">Sample dataset<select aria-label="Sample dataset" value={dataset} onChange={(e) => changeDataset(e.target.value as 'workspace' | 'appointments')}><option value="workspace">Team Workspace</option><option value="appointments">Appointment Suite</option></select></label>
      </div>
      <div className="toolbar"><label className="search-label" htmlFor="plan-search"><span aria-hidden="true">⌕</span><input id="plan-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search plans by name..." /></label>
        <span className="selection-count">{chosenCount}/3 selected</span>
      </div>
      {!validQuery && <p className="validation" role="alert">Search must be empty or contain at least 2 characters.</p>}
      {showError && <p className="error-banner" role="alert">Demo error state: packages could not be loaded. Use “Retry” to return to sample data.</p>}
      {showLoading && <div className="loading" role="status">Loading sample packages…</div>}
      {!showLoading && <div className="plan-grid">
        {visiblePackages.map((plan) => {
          const checked = selectedIds.includes(plan.id);
          const disabled = !checked && chosenCount >= 3;
          return <article className={`plan-card ${plan.highlight ? 'featured' : ''} ${checked ? 'selected' : ''}`} key={plan.id}>
            {plan.highlight && <span className="popular">POPULAR</span>}
            <div className="card-top"><span className="plan-symbol">{plan.name.slice(0,1)}</span><span className="plan-name">{plan.name}</span></div>
            <p className="tagline">{plan.tagline}</p>
            <div className="price">₹{plan.price.toLocaleString('en-IN')}<small>{plan.billing}</small></div>
            <div className="card-divider"></div><ul className="feature-preview">
              {Object.entries(plan.features).slice(0,4).map(([key, value]) => <li key={key}><span className={value === false ? 'feature-muted' : 'feature-check'}>{value === false ? '−' : '✓'}</span>{key === 'seats' ? 'Team capacity' : key === 'storage' ? 'Cloud storage' : key === 'support' ? 'Customer support' : key === 'analytics' ? 'Analytics' : key === 'customBranding' ? 'Custom branding' : 'Onboarding'}</li>)}
            </ul>
            <button className={`select-button ${checked ? 'selected-button' : ''}`} type="button" aria-pressed={checked} disabled={disabled} onClick={() => toggle(plan.id)}>{checked ? '✓ Selected' : disabled ? 'Limit reached' : '＋ Select plan'}</button>
          </article>;
        })}
      </div>}
      {!showLoading && visiblePackages.length === 0 && <div className="empty-results"><strong>No plans found</strong><p>Try a different search term or clear your search.</p><button type="button" onClick={() => setQuery('')}>Clear search</button></div>}
      <div className="demo-controls"><button type="button" onClick={() => {setShowLoading(true); setShowError(false); window.setTimeout(() => setShowLoading(false), 900);}}>Preview loading state</button><button type="button" onClick={() => setShowError((v) => !v)}>{showError ? 'Hide error state' : 'Preview error state'}</button><button type="button" onClick={() => {setSelectedIds([]); setQuery('');}}>Clear selections</button>{showError && <button type="button" onClick={() => {setShowError(false);setShowLoading(false);}}>Retry</button>}</div>
    </section>
    <ServiceComparison packages={packages} selectedIds={selectedIds} onToggle={toggle} />
    <footer><span className="brand small-brand"><span className="brand-mark">P</span> PlanCompare</span><p>Fictional product · Synthetic sample data · No real service integration</p><span>Built as a reusable frontend assessment prototype.</span></footer>
  </main>;
}