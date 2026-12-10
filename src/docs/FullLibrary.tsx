import goals from './assets/preview-goals.png';
import monthly from './assets/preview-monthly-overview.png';
import spending from './assets/preview-spending.png';
import streak from './assets/preview-streak.png';
import { mailto } from './profile';
import './docs.css';

// Images only. Code for paid components must never be added to this project:
// anything published here can be downloaded by visitors.
const groups = [
  ['Navigation and controls', 'Navigation rail and drawer, App header, Student identity, Icon buttons, Account options'],
  ['Dashboard', 'Money hero, Quick actions, Bills, Rankings, Lessons, Login streak, Jobs summary, Goals checklist'],
  ['Money and transfers', 'Account cards, Spending breakdown, Monthly overview, Transactions, Amount entry, Transfer steps, Savings'],
  ['Jobs and wellbeing', 'Job browser, Job details, Feeling selector, Text fields'],
  ['Rewards and feedback', 'Streak calendar, Badge details, Notifications, Chart tooltips, Month picker'],
  ['Marketplace and avatar', 'Product cards, Cart, Checkout, Avatar customiser'],
];

const Preview = ({ src, width, title, text }: { src: string; width: number; title: string; text: string }) => (
  <figure className="ad-preview">
    <div className="ad-preview__frame"><img src={src} width={width} alt={`Preview of the ${title} component`} /></div>
    <figcaption><h3>{title}</h3><p>{text}</p></figcaption>
  </figure>
);

export function FullLibrary() {
  return (
    <div className="ad ad-page">
      <div className="ad-head">
        <h1>Full library</h1>
        <p>A look at the components in the full version. Write to me and I will send you the details and access.</p>
        <a className="ad-cta" style={{ marginTop: 12 }} href={mailto}>Get the full library</a>
      </div>
      <div className="ad-stack">
        <Preview src={monthly} width={965} title="Monthly overview" text="Money in and money out, week by week." />
        <div className="ad-pair">
          <Preview src={spending} width={394} title="Spending breakdown" text="Where the money goes, next to the weekly limit." />
          <div className="ad-stack">
            <Preview src={goals} width={379} title="Goals checklist" text="Small daily tasks with clear progress." />
            <Preview src={streak} width={370} title="Login streak" text="A gentle nudge to keep going." />
          </div>
        </div>
      </div>
      <section className="ad-section">
        <h2>What is included</h2>
        <div className="ad-list">{groups.map(([name, items]) => <div key={name}><h3>{name}</h3><p>{items}</p></div>)}</div>
      </section>
    </div>
  );
}
