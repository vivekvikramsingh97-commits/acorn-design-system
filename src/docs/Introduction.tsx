import { useState } from 'react';
import { Button } from '../components/Button/Button';
import { CountBadge } from '../components/CountBadge/CountBadge';
import { SegmentedControl } from '../components/SegmentedControl/SegmentedControl';
import { StatusTag } from '../components/StatusTag/StatusTag';
import { mailto, profile } from './profile';
import './docs.css';

// Artwork from the Figma cover, with the lower half centred under the cap.
const Acorn = () => (
  <svg viewBox="0 0 410 472" role="img" aria-label="Acorn">
    <path transform="translate(181 0)" fill="#007d3f" d="M0 99C0 60 18 24 47 4C51 1 55 0 59 0C71 0 80 9 80 20C80 27 77 33 71 38C52 54 43 76 43 99Z" />
    <path transform="translate(36 257)" fill="#6dd57e" d="M0 13C0 5 6 0 14 0C65 5 116 9 169 9C222 9 273 5 324 0C332 0 338 5 338 13C332 96 274 166 185 211C175 216 163 216 153 211C64 166 6 96 0 13Z" />
    <path transform="translate(0 77)" fill="#007d3f" d="M0 133C0 123 3 110 9 99C39 40 110 0 205 0C300 0 371 40 401 99C407 110 410 123 410 133C410 144 403 151 392 152C325 159 267 161 205 161C143 161 85 159 18 152C7 151 0 144 0 133Z" />
  </svg>
);

export function Introduction() {
  const [count, setCount] = useState(1);
  return (
    <div className="ad ad-page">
      <header className="ad-hero">
        <div className="ad-hero__text">
          {profile.company && <span className="ad-hero__by">{profile.company}</span>}
          <h1>Acorn <span>Design System</span></h1>
          <p>Reusable foundations, components, and patterns. Designed by {profile.name}.</p>
          <a className="ad-cta" href={mailto}>Get the full library</a>
        </div>
        <div className="ad-hero__art"><Acorn /></div>
      </header>

      <section className="ad-section">
        <div className="ad-head"><h2>Try it</h2><p>These are the real components, running on the Acorn tokens.</p></div>
        <div className="ad-live">
          <div>
            <SegmentedControl label="Account type" options={[{ value: 'banking', label: 'Banking' }, { value: 'savings', label: 'Savings' }]} />
            <div className="ad-row">
              <StatusTag>Active</StatusTag>
              <StatusTag tone="negative">Overdue</StatusTag>
              <StatusTag tone="info">Year 5</StatusTag>
              <CountBadge count={count} label="new notifications" />
            </div>
          </div>
          <div className="ad-row">
            <Button onClick={() => setCount((n) => n + 1)}>Next</Button>
            <Button treatment="lesson">Learn more</Button>
          </div>
        </div>
      </section>

      <section className="ad-split">
        <div><h3>One main action</h3><p>Each decision has one clear next step. Everything else stays quieter.</p></div>
        <div><h3>Words, not colour alone</h3><p>Paid, overdue and active always say so in text.</p></div>
        <div><h3>Made for small hands and screens</h3><p>On mobile, main actions fill the width so they are easy to tap.</p></div>
      </section>

      <section className="ad-section">
        <div className="ad-head">
          <h2>Free and full versions</h2>
          <p>The foundations and the components in this Storybook are the free part. The full library adds money, transfers, jobs, rewards and more.</p>
        </div>
        <p>
          To get it, write to <a href={mailto}>{profile.email}</a>.
          {profile.portfolioUrl && <> See more work at <a href={profile.portfolioUrl}>{profile.portfolioUrl}</a>.</>}
        </p>
      </section>
    </div>
  );
}
