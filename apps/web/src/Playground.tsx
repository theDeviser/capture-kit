import { Aperture } from "lucide-react";
import { Link } from "./router";

/** Second full-viewport surface for multi-page Journey capture tests. */
export function Playground() {
  return (
    <div className="playground">
      <header className="playground-bar">
        <Link href="/" className="brand brand-sm">
          <Aperture size={18} strokeWidth={2.25} />
          Capture Kit
        </Link>
        <nav className="playground-nav" aria-label="Playground">
          <Link href="/">Marketing</Link>
          <span className="playground-pill">Screen B · Checkout</span>
        </nav>
      </header>

      <main className="playground-stage" data-demo-surface="checkout">
        <p className="playground-kicker">Multi-page capture</p>
        <h1>Checkout</h1>
        <p className="playground-lede">
          Capture this entire screen into your journey, then return to the
          marketing page and capture that screen too. Use{" "}
          <strong>Add to journey</strong>, then{" "}
          <strong>Paste next</strong> → Figma ⌘V → repeat. The clipboard holds
          one Figma payload at a time.
        </p>

        <div className="checkout-grid">
          <section className="checkout-panel" aria-labelledby="order-title">
            <h2 id="order-title">Order summary</h2>
            <ul className="checkout-lines">
              <li>
                <span>Pro seat × 3</span>
                <strong>$147</strong>
              </li>
              <li>
                <span>Design QA add-on</span>
                <strong>$29</strong>
              </li>
              <li className="checkout-total">
                <span>Due today</span>
                <strong>$176</strong>
              </li>
            </ul>
          </section>

          <section className="checkout-panel" aria-labelledby="pay-title">
            <h2 id="pay-title">Payment</h2>
            <label className="field">
              Cardholder
              <input defaultValue="Avery Chen" readOnly />
            </label>
            <label className="field">
              Card
              <input defaultValue="•••• •••• •••• 4242" readOnly />
            </label>
            <div className="field-row">
              <label className="field">
                Exp
                <input defaultValue="08 / 28" readOnly />
              </label>
              <label className="field">
                CVC
                <input defaultValue="•••" readOnly />
              </label>
            </div>
            <button type="button" className="btn btn-primary checkout-cta">
              Place order
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}
