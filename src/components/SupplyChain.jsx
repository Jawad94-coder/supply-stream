import { Link } from 'react-router-dom';

export default function SupplyChainPage() {
  return (
    <>
      <h1 className="sr-only">Supply Chain Freight Coordination</h1>
      <section className="supplychain-hero">
        <div className="supplychain-hero-bg-wrapper">
          <div className="supplychain-hero-bg-image"></div>
        </div>
      </section>

      <div className="supplychain-banner">
        <div className="container">
          <div className="supplychain-banner-inner">
            <div className="supplychain-banner-item">
              <span className="supplychain-banner-dot" />
              <span>End-to-End Visibility</span>
            </div>
            <span className="supplychain-banner-sep">|</span>
            <div className="supplychain-banner-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8 2 4 4 4 8c0 5 8 12 8 12s8-7 8-12c0-4-4-6-8-6zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
              </svg>
              <span>Carrier Coordination</span>
            </div>
            <span className="supplychain-banner-sep">|</span>
            <div className="supplychain-banner-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
              </svg>
              <span>Dedicated Support</span>
            </div>
          </div>
        </div>
      </div>

      <section className="supplychain-overview">
        <div className="container">
          <div className="supplychain-section-label">OVERVIEW</div>
          <h2 className="supplychain-section-title">Freight Coordination for Your Supply Chain</h2>
          <p className="supplychain-section-desc">
            Supply Stream Corp is a freight broker. We plan and book the trucking side of your supply chain, matching each load with a vetted carrier and keeping you updated from pickup to delivery.
          </p>
          <p className="supplychain-callout">
            We handle the freight so you can focus on growing your business.
          </p>
          <div className="supplychain-grid">
            <div className="supplychain-card">
              <div className="supplychain-card-icon">SP</div>
              <h3 className="supplychain-card-title">Shipment Planning</h3>
              <p className="supplychain-card-text">
                We help you choose the right equipment, lane and timing for each shipment.
              </p>
            </div>
            <div className="supplychain-card">
              <div className="supplychain-card-icon">PR</div>
              <h3 className="supplychain-card-title">Carrier Sourcing</h3>
              <p className="supplychain-card-text">
                We find and vet carriers for your lanes at competitive rates.
              </p>
            </div>
            <div className="supplychain-card">
              <div className="supplychain-card-icon">IN</div>
              <h3 className="supplychain-card-title">Partner Warehousing</h3>
              <p className="supplychain-card-text">
                Storage and cross-docking through vetted partner warehouses when your freight needs it.
              </p>
            </div>
            <div className="supplychain-card">
              <div className="supplychain-card-icon">DI</div>
              <h3 className="supplychain-card-title">Distribution &amp; Fulfillment</h3>
              <p className="supplychain-card-text">
                Delivery coordination with the carriers we book, from pickup to proof of delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="supplychain-benefits">
        <div className="container">
          <div className="supplychain-section-label">WHY CHOOSE US</div>
          <h2 className="supplychain-section-title">Why Supply Stream Corp for Your Supply Chain?</h2>
          <div className="supplychain-grid supplychain-grid-3">
            <div className="supplychain-card">
              <h3 className="supplychain-card-title">Load Updates</h3>
              <p className="supplychain-card-text">
                We check in with carriers and send you status updates and documents for every load.
              </p>
            </div>
            <div className="supplychain-card">
              <h3 className="supplychain-card-title">Competitive Rates</h3>
              <p className="supplychain-card-text">
                We compare carrier options on each lane to keep your freight costs down.
              </p>
            </div>
            <div className="supplychain-card">
              <h3 className="supplychain-card-title">Scalable Operations</h3>
              <p className="supplychain-card-text">
                Flexible solutions that scale with your business, supporting growth
                and adapting to changing market conditions without disruption.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="supplychain-cta">
        <div className="container">
          <div className="supplychain-cta-inner">
            <span className="supplychain-cta-badge">GET STARTED</span>
            <h2 className="supplychain-cta-title">Simplify Your Freight</h2>
            <p className="supplychain-cta-text">
              Partner with Supply Stream Corp to build a more resilient, efficient,
              and cost-effective supply chain. Contact our team today for a
              comprehensive assessment.
            </p>
            <div className="supplychain-cta-actions">
              <Link to="/contact-us" className="supplychain-cta-btn supplychain-cta-btn-primary">
                Request a Consultation <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
