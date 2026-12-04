import Hero from "./Hero.jsx";
import Brokerage from "./Brokerage.jsx";
import "./pricingPage.css";

const accountFees = [
  ["Individual", "Free"],
  ["Minor", "Free"],
  ["NRI", "₹500"],
  ["HUF", "Free online / ₹500 offline"],
  ["Partnership, LLP, or company", "₹500 (offline)"],
];

const maintenanceFees = [
  ["Up to ₹4 lakh", "Free"],
  ["Over ₹4 lakh through ₹10 lakh", "₹100 per year + GST"],
  ["Over ₹10 lakh", "₹300 per year + GST"],
];

function FeeTable({ columns, rows }) {
  return (
    <table className="price-table">
      <thead><tr>{columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
      <tbody>{rows.map(([label, value]) => (
        <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>
      ))}</tbody>
    </table>
  );
}

function Pricing() {
  return (
    <main className="pricing-page">
      <Hero />
      <Brokerage />
      <div className="price-account-grid">
        <section aria-labelledby="account-fees">
          <h2 id="account-fees">Account opening</h2>
          <FeeTable columns={["Account type", "Opening fee"]} rows={accountFees} />
        </section>
        <section aria-labelledby="maintenance-fees">
          <h2 id="maintenance-fees">Demat maintenance</h2>
          <FeeTable columns={["BSDA holdings", "Annual fee"]} rows={maintenanceFees} />
          <p>Maintenance is free for the first year for new resident individual accounts. Non-BSDA accounts cost ₹300 per year plus GST, billed quarterly.</p>
        </section>
      </div>
      <section className="price-notes" aria-labelledby="fee-notes">
        <h2 id="fee-notes">Other fees</h2>
        <details><summary>Depository participant (DP) charges</summary><p>When you sell shares, a ₹15.34 charge including GST generally applies per scrip, regardless of quantity.</p></details>
        <details><summary>Call & trade and auto square-off</summary><p>Dealer-assisted orders and auto square-off orders carry an additional ₹50 per order.</p></details>
        <details><summary>Payment gateway fees</summary><p>Payment gateway transfers cost ₹9 plus GST. UPI transfers are free.</p></details>
        <p>Rates are based on the published <a href="https://zerodha.com/charges/">Zerodha fee schedule</a>, which lists exceptions, concessions, and additional charges.</p>
      </section>
    </main>
  );
}

export default Pricing;
