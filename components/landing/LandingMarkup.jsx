// Static markup for the landing page (rendered on the server).
export default function LandingMarkup() {
  return (
    <>
      <div className="bg" aria-hidden="true"></div>
      <canvas id="gl" aria-hidden="true"></canvas>
      <div className="grain" aria-hidden="true"></div>

      <header className="nav">
        <a className="logo" href="#top"><span className="logo-mark">RD</span>Retail Daddy</a>
        <nav>
          <a href="#features">How it works</a>
          <a href="#everything">Features</a>
          <a href="#billing">Billing</a>
          <a href="#stores">For your store</a>
        </nav>
        <a className="btn btn-small" href="#demo">Book a demo</a>
      </header>

      <div className="step-counter" aria-hidden="true"><b className="sc-current">01</b><span>/ 04</span><span className="sc-bar"><i></i></span></div>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="hero-inner">
            <p className="eyebrow">Retail billing software · Built in Kerala</p>
            <h1 className="hero-title">
              <span className="line"><span>Billing that</span></span>
              <span className="line"><span>runs your</span></span>
              <span className="line"><span className="grad">whole store.</span></span>
            </h1>
            <p className="hero-sub">GST invoices, live stock, barcode checkout, UPI payments and loyalty — one system for a single kirana counter or a multi-branch supermarket chain.</p>
            <div className="hero-cta">
              <a className="btn" href="#demo">Book a free demo</a>
              <a className="btn btn-ghost" href="#features">See how it works</a>
            </div>
          </div>
          <div className="scroll-hint" aria-hidden="true"><span>Scroll</span><i></i></div>
        </section>

        {/* PARTICLE STORY */}
        <section className="steps" id="features">
          <article className="step">
            <div className="step-body">
              <p className="step-num">01 — Scan</p>
              <h2>Beep. It's on the bill.</h2>
              <p className="lead">Connect a barcode scanner and the item, price and stock count appear instantly. Print price tags, barcode tags and product labels in a few clicks.</p>
              <div className="tags"><span className="tag">Barcode scanning</span><span className="tag">Price tags</span><span className="tag">Product labels</span></div>
            </div>
          </article>
          <article className="step">
            <div className="step-body">
              <p className="step-num">02 — Bill</p>
              <h2>A GST invoice in seconds.</h2>
              <p className="lead">Tax rates and item details fill in automatically, so nothing is calculated by hand. Send the bill straight to your customer's phone on WhatsApp or SMS.</p>
              <div className="tags"><span className="tag">Auto GST</span><span className="tag">WhatsApp bills</span><span className="tag">SMS bills</span></div>
            </div>
          </article>
          <article className="step">
            <div className="step-body">
              <p className="step-num">03 — Know</p>
              <h2>See what sells. And what sits.</h2>
              <p className="lead">Sales, profit and GST reports show your fastest movers, your dead stock, and your GST liability before filing day — exported ready for your accountant.</p>
              <div className="tags"><span className="tag">Sales</span><span className="tag">Profit</span><span className="tag">GST reports</span></div>
            </div>
          </article>
          <article className="step">
            <div className="step-body">
              <p className="step-num">04 — Keep</p>
              <h2>Customers who come back.</h2>
              <p className="lead">Track udhaar without a notebook, and run digital loyalty cards that add and redeem points automatically on every purchase.</p>
              <div className="tags"><span className="tag">Udhaar accounts</span><span className="tag">Loyalty points</span></div>
            </div>
          </article>
        </section>

        {/* HORIZONTAL FEATURES */}
        <section className="hscroll" id="everything">
          <div className="hs-head">
            <div><p className="eyebrow">Everything a counter needs</p><h2>One system.<br />Every tool.</h2></div>
            <p>Retail Daddy packs the daily tools a shop actually needs into one place — no separate notebooks, calculators or apps.</p>
          </div>
          <div className="hs-track">
            <article className="card" style={{ '--c': '#ff6b2c' }}>
              <span className="card-no">01</span>
              <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2h9l5 5v15H6z" /><path d="M14 2v6h6" /><path d="M9 13h7M9 17h5" /></svg></div>
              <h3>GST billing &amp; invoicing</h3>
              <p>Compliant GST invoices in a few taps. Tax rates and item details fill in automatically.</p>
            </article>
            <article className="card" style={{ '--c': '#36e2a0' }}>
              <span className="card-no">02</span>
              <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8l-9-5-9 5 9 5 9-5z" /><path d="M3 8v8l9 5 9-5V8" /><path d="M12 13v8" /></svg></div>
              <h3>Live inventory</h3>
              <p>Stock updates with every bill. Low-stock alerts tell you what to reorder before the shelf is empty.</p>
            </article>
            <article className="card" style={{ '--c': '#ffc24b' }}>
              <span className="card-no">03</span>
              <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 5v14M7 5v14M10 5v14M14 5v14M16.5 5v14M20 5v14" /></svg></div>
              <h3>Barcode &amp; labels</h3>
              <p>Scan to bill at checkout speed. Print price tags, barcode tags and product labels in a few clicks.</p>
            </article>
            <article className="card" style={{ '--c': '#7aa2ff' }}>
              <span className="card-no">04</span>
              <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="3" /><path d="M2 10h20M6 15h4" /></svg></div>
              <h3>UPI, card &amp; cash</h3>
              <p>Accept every way your customers pay, all recorded against the same bill.</p>
            </article>
            <article className="card" style={{ '--c': '#c58bff' }}>
              <span className="card-no">05</span>
              <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18" /><path d="M7 15l4-4 3 3 6-6" /></svg></div>
              <h3>Sales, profit &amp; GST reports</h3>
              <p>Know your fastest movers and your GST liability. Exports ready for your accountant.</p>
            </article>
            <article className="card" style={{ '--c': '#ff6b8a' }}>
              <span className="card-no">06</span>
              <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" /></svg></div>
              <h3>Udhaar &amp; loyalty</h3>
              <p>Customer credit without a notebook. Digital loyalty cards that add and redeem points automatically.</p>
            </article>
            <article className="card" style={{ '--c': '#22c172' }}>
              <span className="card-no">07</span>
              <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.3-4.3A9 9 0 1 1 21 12z" /><path d="M9 11.5l2 2 4-4" /></svg></div>
              <h3>WhatsApp &amp; SMS bills</h3>
              <p>Send the bill to your customer's phone the moment it's created. Less paper, lower printing costs.</p>
            </article>
            <article className="card" style={{ '--c': '#ffc24b' }}>
              <span className="card-no">08</span>
              <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21V9l9-6 9 6v12" /><path d="M9 21v-6h6v6" /></svg></div>
              <h3>Multi-branch control</h3>
              <p>One central admin panel for every branch, so you see the whole business from one place.</p>
            </article>
          </div>
          <div className="hs-progress"><i></i></div>
        </section>

        {/* LIVE RECEIPT */}
        <section className="billing" id="billing">
          <div className="billing-inner">
            <div className="billing-copy">
              <p className="eyebrow">Watch a bill happen</p>
              <h2>Five items.<br />One tap. Done.</h2>
              <ol className="b-points">
                <li>Scan items — names and prices fill themselves</li>
                <li>GST is calculated automatically</li>
                <li>Customer pays by UPI, card or cash</li>
                <li>The bill lands on their WhatsApp</li>
              </ol>
            </div>
            <div className="receipt-wrap">
              <div className="receipt">
                <div className="r-head"><strong>YOUR STORE NAME</strong><small>Sample bill · for illustration</small></div>
                <div className="r-meta"><span>Bill #A-1042</span><span>10 Dec 2026 · 6:42 pm</span></div>
                <ul className="r-items">
                  <li data-amount="640"><span>Basmati Rice 5kg <em>×1</em></span><span>640.00</span></li>
                  <li data-amount="310"><span>Sunflower Oil 1L <em>×2</em></span><span>310.00</span></li>
                  <li data-amount="165"><span>Toor Dal 1kg <em>×1</em></span><span>165.00</span></li>
                  <li data-amount="260"><span>Tea Powder 500g <em>×1</em></span><span>260.00</span></li>
                  <li data-amount="96"><span>Sugar 1kg <em>×2</em></span><span>96.00</span></li>
                </ul>
                <div className="r-row"><span>Subtotal</span><span className="r-sub">₹0.00</span></div>
                <div className="r-row r-tax"><span>CGST 2.5%</span><span className="r-cgst">₹0.00</span></div>
                <div className="r-row r-tax"><span>SGST 2.5%</span><span className="r-sgst">₹0.00</span></div>
                <div className="r-row r-tax"><span>Round off</span><span className="r-round">0.00</span></div>
                <div className="r-row r-total"><span>TOTAL</span><span className="r-grand">₹0</span></div>
                <div className="r-paid">PAID · UPI</div>
              </div>
              <div className="wa-chip"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>Bill sent on WhatsApp</div>
            </div>
          </div>
        </section>

        {/* MANIFESTO */}
        <section className="manifesto">
          <p className="mf-text">No more <em>notebook udhaar.</em> No more working out GST by hand. No more guessing what's left on the shelf. Retail Daddy keeps the counter <em>fast,</em> the stock <em>honest</em> and the customers <em>coming back.</em></p>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="mq-track">
            <span>GST Billing<b>✦</b>Inventory<b>✦</b>Barcode<b>✦</b>UPI<b>✦</b>Reports<b>✦</b>Udhaar<b>✦</b>Loyalty<b>✦</b>Multi-branch<b>✦</b></span>
            <span>GST Billing<b>✦</b>Inventory<b>✦</b>Barcode<b>✦</b>UPI<b>✦</b>Reports<b>✦</b>Udhaar<b>✦</b>Loyalty<b>✦</b>Multi-branch<b>✦</b></span>
          </div>
        </div>

        {/* STACKING CARDS */}
        <section className="stores" id="stores">
          <div className="stores-head">
            <p className="eyebrow">Built for your counter</p>
            <h2>From one counter to every branch.</h2>
          </div>
          <div className="stack">
            <article className="s-card" style={{ '--i': '0', '--bgc': '#ff6b2c', '--fg': '#160a03' }}>
              <div><span className="s-no">01 · Kirana &amp; general stores</span><h3>Fast at the busiest hour.</h3><p>Bill in seconds, track udhaar without a notebook, and get alerts before daily essentials run out.</p></div>
              <ul><li>Quick GST billing</li><li>Udhaar tracking</li><li>Low-stock alerts</li></ul>
              <span className="s-big" aria-hidden="true">01</span>
            </article>
            <article className="s-card" style={{ '--i': '1', '--bgc': '#f5f2eb', '--fg': '#111216' }}>
              <div><span className="s-no">02 · Supermarkets</span><h3>Checkout that keeps moving.</h3><p>Barcode checkout, price and barcode label printing, and loyalty cards that bring regulars back.</p></div>
              <ul><li>Barcode checkout</li><li>Price &amp; barcode labels</li><li>Digital loyalty cards</li></ul>
              <span className="s-big" aria-hidden="true">02</span>
            </article>
            <article className="s-card dark" style={{ '--i': '2', '--bgc': '#14161c', '--fg': '#f5f2eb' }}>
              <div><span className="s-no">03 · Multi-branch chains</span><h3>Every branch. One view.</h3><p>Run all your stores from a central admin panel, with sales and GST reports for the whole business.</p></div>
              <ul><li>Central admin panel</li><li>Branch-wise reports</li><li>Reports ready for GST filing</li></ul>
              <span className="s-big" aria-hidden="true">03</span>
            </article>
          </div>
        </section>

        {/* CTA */}
        <section className="cta" id="demo">
          <div className="cta-circle"></div>
          <div className="cta-content">
            <h2 className="cta-title">Run your whole store<br />with Retail Daddy.</h2>
            <p>See it working with your own products. Book a free demo with our team.</p>
            <a className="btn btn-dark" href="https://retaildaddy.in/">Book a free demo →</a>
          </div>
        </section>
      </main>

      <footer>
        <span>© 2026 Retail Daddy · Raintech Software Limited</span>
        <span>Built and supported in Kerala, for shops across India.</span>
      </footer>





      {/* ========== Scroll choreography (GSAP + Lenis) ========== */}


      {/* ========== WebGL particles (Three.js) ========== */}
    </>
  );
}
