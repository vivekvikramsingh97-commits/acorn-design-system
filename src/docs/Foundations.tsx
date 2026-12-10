import tokens from '../../tokens/acorn.tokens.json';
import './docs.css';

const v = (name: string) => `var(--acorn-${name.replaceAll('/', '-')})`;
const primitives = tokens.primitives as Record<string, string>;

const roles: [string, string, string][] = [
  ['surface', 'Surfaces', 'Backgrounds for pages, cards and panels.'],
  ['text', 'Text', 'Labels, body text and text on strong colours.'],
  ['action', 'Actions', 'One green moves a task forward, another opens a lesson.'],
  ['nav', 'Navigation', 'The page you are on.'],
  ['status', 'Status', 'Paid, done, overdue and money out.'],
  ['border', 'Borders', 'Dividers and panel outlines.'],
  ['accent', 'Accents', 'Progress, rank and encouragement.'],
  ['link', 'Links', 'Text links about progress.'],
  ['overlay', 'Overlays', 'See-through white layers for coloured cards.'],
];
const isOnColour = (n: string) => n.startsWith('overlay/') || n.startsWith('text/on-color');

export function Colour() {
  return (
    <div className="ad ad-page">
      <div className="ad-head"><h1>Colour</h1><p>Every colour is named by the job it does. Pick the token that matches the job, not the one that looks close.</p></div>
      {roles.map(([role, title, text]) => (
        <section className="ad-section" key={role}>
          <div className="ad-head"><h2>{title}</h2><p>{text}</p></div>
          <div className="ad-swatches">
            {Object.entries(tokens.color).filter(([n]) => n.startsWith(`${role}/`)).map(([n, c]) => (
              <div className="ad-swatch" key={n}>
                <i className={isOnColour(n) ? 'on-colour' : undefined} style={{ backgroundImage: `linear-gradient(${v(n)}, ${v(n)})` }} />
                <b>{n}</b><span>{c.use}</span><code>{primitives[c.value] ?? c.value}</code>
              </div>
            ))}
          </div>
        </section>
      ))}
      <section className="ad-section">
        <div className="ad-head"><h2>Gradients</h2><p>For large panels such as the main balance.</p></div>
        <div className="ad-swatches">
          {Object.keys(tokens.gradient).map((k) => (
            <div className="ad-swatch" key={k}><i style={{ background: v(`gradient/${k}`) }} /><b>gradient/{k}</b></div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function Typography() {
  return (
    <div className="ad ad-page">
      <div className="ad-head"><h1>Typography</h1><p>Inter throughout. Big, bold numbers come first, because money and points are what students look for.</p></div>
      <div className="ad-rows">
        {tokens.textStyles.map((row) => {
          const [name, weight, size] = row as [string, string, number];
          const sample = size >= 24 ? '2,847 points' : size >= 15 ? 'Your money, growing.' : 'Supporting labels and everyday details';
          return (
            <div className="ad-line" key={name}>
              <b>{name}</b>
              <span style={{ fontSize: size, fontWeight: v(`weight/${weight}`), lineHeight: 'normal' }}>{sample}</span>
              <code>{size}px {weight}</code>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SpacingRadius() {
  const sorted = (o: Record<string, number>) => Object.entries(o).sort((a, b) => a[1] - b[1]);
  return (
    <div className="ad ad-page">
      <div className="ad-head"><h1>Spacing and radius</h1><p>Small steps for tight controls, larger steps for cards and pages.</p></div>
      <section className="ad-section">
        <h2>Spacing</h2>
        <div className="ad-rows">{sorted(tokens.spacing).map(([k, n]) => (
          <div className="ad-line" key={k}><b>space/{k}</b><div className="ad-bar" style={{ width: n }} /><code>{n}px</code></div>
        ))}</div>
      </section>
      <section className="ad-section">
        <div className="ad-head"><h2>Radius</h2><p>8px and 12px are the most common. Pills use the full radius.</p></div>
        <div className="ad-tiles">{sorted(tokens.radius).map(([k, n]) => (
          <div className="ad-tile" key={k}>
            <i style={{ borderRadius: n, background: v('nav/selected-bg'), border: `1px solid ${v('accent/green')}` }} />
            <b>radius/{k}</b><code>{k === 'full' ? 'Fully round' : `${n}px`}</code>
          </div>
        ))}</div>
      </section>
    </div>
  );
}

export function Depth() {
  return (
    <div className="ad ad-page">
      <div className="ad-head"><h1>Depth</h1><p>Most cards are flat. Shadows are for things that float, such as badges, panels and dialogs.</p></div>
      <div className="ad-tiles">{Object.keys(tokens.depth).map((k) => (
        <div className="ad-tile" key={k}>
          <i style={{ borderRadius: 12, boxShadow: v(`depth/${k}`), background: k === 'action-glow' ? v('action/transfer') : undefined }} /><b>depth/{k}</b>
        </div>
      ))}</div>
    </div>
  );
}
