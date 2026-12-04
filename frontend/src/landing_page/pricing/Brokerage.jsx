
import { Link, useLocation } from "react-router-dom";

const capped = "0.03% or ₹20 per executed order, whichever is lower";
const flat = "₹20 per executed order";
const gst = "18% on brokerage, SEBI fees, and exchange charges";
const sebi = "₹10 per crore";

const delivery = ["Equity delivery", "₹0", "0.1% on buys and sells", "NSE 0.00307% / BSE 0.00375%", gst, sebi, "0.015% on buys"];
const intraday = ["Equity intraday", capped, "0.025% on sells", "NSE 0.00307% / BSE 0.00375%", gst, sebi, "0.003% on buys"];
const futures = ["Futures", capped, "0.05% on sells", "NSE 0.00183% / BSE 0%", gst, sebi, "0.002% on buys"];
const options = ["Options", flat, "0.15% of sell premium or of intrinsic value when a bought option is exercised", "NSE 0.03553% / BSE 0.0325% of premium", gst, sebi, "0.003% on buys"];

const segments = {
  equities: { label: "Equity", products: [delivery, intraday, futures, options] },
  fno: { label: "F&O", products: [futures, options] },
  currency: {
    label: "Currency",
    products: [
      ["Currency futures", capped, "None", "NSE 0.00035% / BSE 0.00045%", gst, sebi, "0.0001% on buys"],
      ["Currency options", flat, "None", "NSE 0.0311% / BSE 0.001%", gst, sebi, "0.0001% on buys"],
    ],
  },
  commodity: {
    label: "Commodity",
    products: [
      ["Commodity futures", capped, "0.01% on non-agricultural sells", "MCX 0.0021% / NSE 0.0001%", gst, "₹1 per crore for agricultural contracts, ₹10 per crore otherwise", "0.002% on buys"],
      ["Commodity options", flat, "0.05% on sells", "MCX 0.0418% / NSE 0.001%", gst, sebi, "0.003% on buys"],
    ],
  },
  "us-equity": {
    label: "US equity",
    products: [
      ["US equity", "0.10% on buys and sells ($0.01 minimum, $10 maximum)", "—", "SEC 0.00206% on sell value; FINRA $0.000195 per share sold (up to $9.79); IFSCA 0.005% on buys and sells", "18% on brokerage", "—", "—"],
    ],
  },
};

const feeNames = ["Brokerage", "STT / CTT", "Exchange charges", "GST", "SEBI fees", "Stamp duty"];

export default function Brokerage() {
  const { hash } = useLocation();
  const key = hash.startsWith("#tab-") ? hash.slice(5) : "";
  const segment = Object.hasOwn(segments, key) ? key : "equities";
  const { label, products } = segments[segment];
  return (
    <section className="price-trading" id="trading-charges" aria-labelledby="trading-heading">
      <div className="price-section-heading">
        <h2 id="trading-heading">Trading charges</h2>
        <nav aria-label="Market segments" className="price-segments">
          {Object.entries(segments).map(([key, group]) => (
            <Link
              key={key}
              to={`#tab-${key}`}
              aria-current={key === segment ? "page" : undefined}
            >
              {group.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="price-table-scroll" tabIndex={0} role="region" id={`tab-${segment}`} aria-label={`${label} charges table`}>
        <table className={`price-table ${products.length > 2 ? "price-table-wide" : ""}`}>
          <thead><tr><th scope="col">Charge</th>{products.map(([name]) => <th scope="col" key={name}>{name}</th>)}</tr></thead>
          <tbody>{feeNames.map((fee, index) => (
            <tr key={fee}>
              <th scope="row">{fee}</th>
              {products.map(([name, ...rates]) => <td key={name}>{rates[index]}</td>)}
            </tr>
          ))}</tbody>
        </table>
      </div>
      {segment === "us-equity" && <p>The FINRA trading activity fee is paused from 1 October through 31 December 2026.</p>}
      <a className="price-calculator" href="https://zerodha.com/brokerage-calculator/">Open the brokerage calculator</a>
    </section>
  );
}
