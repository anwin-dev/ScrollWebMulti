// Static markup for the 3D scroll page (rendered on the server).
export default function ScrollMarkup() {
  return (
    <>
      <div className="bigtype" aria-hidden="true">
        <div className="bw" data-w="hero" style={{ opacity: '1' }}><span className="bw-in">RETAIL<br />DADDY</span></div>
        <div className="bw" data-w="tap">TAP.</div>
        <div className="bw" data-w="beep">BEEP.</div>
        <div className="bw" data-w="gst">GST.</div>
        <div className="bw" data-w="sent">SENT.</div>
        <div className="bw" data-w="scale">GROW.</div>
      </div>
      <canvas id="scene" aria-hidden="true"></canvas>

      <div className="labels" aria-hidden="true">
        <div className="hot"><i></i><div><b>Billing screen</b><span>GST invoices in a few taps</span></div></div>
        <div className="hot"><i></i><div><b>Barcode scanning</b><span>Item, price &amp; stock in one beep</span></div></div>
        <div className="hot"><i></i><div><b>Thermal printing</b><span>Bills, price tags &amp; barcode labels</span></div></div>
        <div className="hot"><i></i><div><b>Paperless mode</b><span>Bills on WhatsApp &amp; SMS</span></div></div>
        <div className="hot"><i></i><div><b>The brains</b><span>Inventory, reports, udhaar &amp; loyalty</span></div></div>
        <div className="size"><b>Kirana</b><span>One counter</span></div>
        <div className="size"><b>Supermarket</b><span>Many counters</span></div>
        <div className="size"><b>Chains</b><span>Every branch, one panel</span></div>
      </div>

      <div className="boot" aria-hidden="true"><span>Drafting your billing counter</span><b className="boot-n">000</b></div>

      <header className="nav">
        <a className="logo" href="#top"><span className="logo-mark">RD</span>Retail Daddy</a>
        <a className="btn btn-sm" href="#demo">Book a demo</a>
      </header>

      <nav className="rail" aria-label="Chapters">
        <a href="#top"><span>Intro</span><i></i></a>
        <a href="#c-tap"><span>Tap</span><i></i></a>
        <a href="#c-scan"><span>Scan</span><i></i></a>
        <a href="#c-print"><span>Print</span><i></i></a>
        <a href="#c-send"><span>Send</span><i></i></a>
        <a href="#c-inside"><span>Inside</span><i></i></a>
        <a href="#c-scale"><span>Scale</span><i></i></a>
      </nav>

      <main id="top">
        <div className="story">
          <section className="ch hero" style={{ height: '100vh' }}>
            <h1>
              <span className="ln"><span>Every bill.</span></span>
              <span className="ln"><span><em>Beautifully</em></span></span>
              <span className="ln"><span>handled.</span></span>
            </h1>
            <div className="hero-side">
              <p>GST billing, live inventory, barcode checkout and loyalty for Indian retail — from one kirana counter to a whole chain.</p>
              <div className="row"><a className="btn" href="#demo">Book a free demo</a><a className="btn btn-line" href="#c-tap">Take the tour</a></div>
            </div>
            <p className="hero-note">↓ Scroll to bill</p>
          </section>

          <section className="ch" id="c-tap" style={{ height: '150vh' }}>
            <div className="panel">
              <p className="kicker"><b>01</b> Tap</p>
              <h2>Bill in seconds.</h2>
              <p>Items, prices and GST rates fill themselves in, so the counter keeps moving — even in the evening rush.</p>
            </div>
          </section>

          <section className="ch" id="c-scan" style={{ height: '150vh' }}>
            <div className="panel">
              <p className="kicker"><b>02</b> Scan</p>
              <h2>One beep. Item, price, stock.</h2>
              <p>Scan a barcode and it's on the bill, with stock updated live. Print price tags and barcode labels in a few clicks.</p>
            </div>
          </section>

          <section className="ch" id="c-print" style={{ height: '200vh' }}>
            <div className="panel right">
              <p className="kicker"><b>03</b> Print</p>
              <h2>GST, calculated. Not guessed.</h2>
              <p>CGST, SGST and totals worked out on every bill — with sales, profit and GST reports ready for your accountant on filing day.</p>
            </div>
          </section>

          <section className="ch" id="c-send" style={{ height: '100vh' }}>
            <div className="panel">
              <p className="kicker"><b>04</b> Send</p>
              <h2>Paper optional.</h2>
              <p>Send the bill straight to your customer's phone on WhatsApp or SMS the moment it's created. Less paper, lower printing costs.</p>
            </div>
          </section>

          <section className="ch" id="c-inside" style={{ height: '250vh' }}>
            <div className="panel">
              <p className="kicker"><b>05</b> Inside</p>
              <h2>Take it apart.</h2>
              <p>Everything a shop runs on, in one system.</p>
              <small>Illustrative hardware · Retail Daddy is the software that runs it</small>
            </div>
          </section>

          <section className="ch" id="c-scale" style={{ height: '200vh' }}>
            <div className="panel center">
              <p className="kicker"><b>06</b> Scale</p>
              <h2>One counter. Or every branch.</h2>
              <p>Start with a single kirana counter and grow into a multi-branch chain — all run from one central admin panel.</p>
            </div>
          </section>
        </div>

        <section className="specs">
          <div className="specs-head">
            <div><p className="eyebrow">The spec sheet</p><h2>Over-engineered for your counter. In a good way.</h2></div>
            <p>Numbers that matter to a shop owner. No GPU required.</p>
          </div>
          <div className="grid">
            <div className="spec"><small>Time per bill</small><div className="val" data-final="SECONDS">SECONDS</div><p>Scan, tap, done. The queue barely notices.</p></div>
            <div className="spec"><small>Udhaar notebooks needed</small><div className="val o" data-final="0">0</div><p>Customer credit lives in the app now — with every balance up to date.</p></div>
            <div className="spec"><small>GST maths by hand</small><div className="val" data-final="NEVER">NEVER</div><p>Tax rates and item details fill in automatically.</p></div>
            <div className="spec"><small>Ways to get paid</small><div className="val o" data-final="3">3</div><p>UPI, card and cash — all on the same bill.</p></div>
            <div className="spec"><small>Loyalty cards in wallets</small><div className="val" data-final="DIGITAL">DIGITAL</div><p>Points add and redeem themselves on every purchase.</p></div>
            <div className="spec"><small>Built &amp; supported in</small><div className="val o" data-final="KERALA">KERALA</div><p>For shops across India, by people who answer the phone.</p></div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="mq">
            <span>GST Billing<b>✦</b>Inventory<b>✦</b>Barcode<b>✦</b>UPI<b>✦</b>Reports<b>✦</b>Udhaar<b>✦</b>Loyalty<b>✦</b></span>
            <span>GST Billing<b>✦</b>Inventory<b>✦</b>Barcode<b>✦</b>UPI<b>✦</b>Reports<b>✦</b>Udhaar<b>✦</b>Loyalty<b>✦</b></span>
          </div>
        </div>

        <section className="cta" id="demo">
          <h2><span className="ln"><span>Your counter</span></span><span className="ln"><span>called.</span></span><span className="ln"><span>It wants this.</span></span></h2>
          <p>See Retail Daddy working with your own products. Book a free demo with our team.</p>
          <a className="magnet" href="https://retaildaddy.in/">Book a free demo →</a>
        </section>
      </main>

      <footer>
        <span>© 2026 Retail Daddy · Raintech Software Limited</span>
        <span>Built and supported in Kerala, for shops across India.</span>
      </footer>
    </>
  );
}
