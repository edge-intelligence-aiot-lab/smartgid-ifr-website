import { platform } from '../content';

const previews = [
  { key: 'dashboard', label: '01 / Farmer dashboard', title: 'Your goats, in one place', note: 'Replace this frame with a screenshot of the farmer dashboard.' },
  { key: 'listing', label: '02 / Marketplace listing', title: 'Explore available goats', note: 'Replace this frame with a screenshot of the live marketplace.' },
  { key: 'profile', label: '03 / Goat profile', title: 'Review the animal details', note: 'Replace this frame with a screenshot of an individual goat profile.' },
];

const flows = [
  { number: '01', title: 'Posting a goat', audience: 'FARMER', steps: ['Sign in and open the goat records area.', 'Select an existing goat or create an individual record.', 'Add current details and clear photos.', 'Review the information, then publish the listing.'] },
  { number: '02', title: 'Finding and buying', audience: 'BUYER', steps: ['Browse available goat listings.', 'Filter and compare by details such as breed, age, and size.', 'Open a profile and review its photos and information.', 'Contact the seller to ask questions and agree on the transaction.'] },
  { number: '03', title: 'Responding and selling', audience: 'FARMER + BUYER', steps: ['The farmer receives an inquiry or request for updated information.', 'The farmer checks the goat record and shares fresh details when needed.', 'Both parties confirm the animal and transaction details directly.', 'The farmer updates the listing status after the sale is completed.'] },
];

export default function Platform() {
  return (
    <section className="platform band" id="platform">
      <div className="platform__head">
        <div>
          <span className="platform__eyebrow">THE DIGITAL PLATFORM</span>
          <h2 className="platform__title">See how it<br /><em>works.</em></h2>
        </div>
        <p className="platform__intro">A closer look at the software experience behind Smart G-ID—from maintaining goat records to discovering listings and connecting with sellers.</p>
      </div>

      <div className="platform__previews">
        {previews.map((preview) => (
          <article className={`platform__preview platform__preview--${preview.key}`} key={preview.key}>
            <div className="platform__preview-top"><span>{preview.label}</span><span className="platform__status"><i /> SCREENSHOT SLOT</span></div>
            <div className="platform__screen" aria-label={preview.note}>
              <div className="platform__browser"><i /><i /><i /><span>smart-gid · platform preview</span></div>
              <div className="platform__screen-body">
                <div className="platform__screen-nav"><b>SMART G-ID</b><span>Dashboard</span><span>My goats</span><span>Marketplace</span></div>
                <div className="platform__screen-content">
                  <small>SMART G-ID / PREVIEW</small>
                  <strong>{preview.title}</strong>
                  <div className="platform__skeleton-grid"><i /><i /><i /></div>
                  <div className="platform__skeleton-lines"><i /><i /><i /></div>
                </div>
              </div>
              <div className="platform__replace"><b>Actual platform image goes here</b><span>{preview.note}</span></div>
              <img className="platform__actual-image" src={`/img/platform/${preview.key}.webp`} alt={`${preview.label} screenshot`} onError={(event) => { event.currentTarget.style.display = 'none'; }} />
            </div>
          </article>
        ))}
      </div>

      <div className="platform__flow-head">
        <span className="platform__eyebrow">ILLUSTRATIVE USER JOURNEY</span>
        <p>From the first listing to a direct farmer–buyer transaction.</p>
      </div>
      <div className="platform__flows">
        {flows.map((flow) => (
          <article className="platform__flow" key={flow.number}>
            <div className="platform__flow-meta"><span>{flow.number}</span><small>{flow.audience}</small></div>
            <h3>{flow.title}</h3>
            <ol>{flow.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><p>{step}</p></li>)}</ol>
          </article>
        ))}
      </div>
      <div className="platform__cta">
        <p>Explore the Smart G-ID platform</p>
        <span>The live platform link and verified screenshots will be added here when available.</span>
        <a href="#contact">Request platform information <b>↗</b></a>
      </div>
    </section>
  );
}
