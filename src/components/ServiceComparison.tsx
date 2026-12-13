import type { ServicePackage } from '../data';
import { featureLabels } from '../data';

export type ServiceComparisonProps = {
  packages: ServicePackage[];
  selectedIds: string[];
  onToggle: (id: string) => void;
  title?: string;
};

export default function ServiceComparison({ packages, selectedIds, title = 'Compare plans' }: ServiceComparisonProps) {  const selected = packages.filter((plan) => selectedIds.includes(plan.id));
  if (selected.length === 0) {
    return <section className="comparison empty" aria-live="polite">
      <div className="empty-icon" aria-hidden="true">⇄</div>
      <h2>{title}</h2>
      <p>Select at least one package above to begin comparing features.</p>
    </section>;
  }

  const keys = Object.keys(featureLabels);
  return <section className="comparison" aria-label="Selected service package comparison">
    <div className="comparison-heading">
      <div><p className="eyebrow">SIDE BY SIDE</p><h2>{title}</h2></div>
      <span className="selection-count" aria-live="polite">{selected.length} selected</span>
    </div>
    <div className="table-wrap">
      <table>
        <thead><tr><th scope="col">Features</th>{selected.map((plan) =>
          <th scope="col" key={plan.id}><span className="table-plan">{plan.name}</span><span className="table-price">₹{plan.price.toLocaleString('en-IN')}<small>{plan.billing}</small></span></th>
        )}</tr></thead>
        <tbody>
          <tr><th scope="row">Overview</th>{selected.map((p) => <td key={p.id}>{p.tagline}</td>)}</tr>
          {keys.map((key) => <tr key={key}><th scope="row">{featureLabels[key]}</th>{selected.map((p) => {
            const value = p.features[key];
            return <td key={p.id}>{typeof value === 'boolean' ? <span className={value ? 'yes' : 'no'} aria-label={value ? 'Included' : 'Not included'}>{value ? '✓ Included' : '— Not included'}</span> : value ?? <span className="muted">Not specified</span>}</td>;
          })}</tr>)}
        </tbody>
      </table>
    </div>
  </section>;
}