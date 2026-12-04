import equity from "../../../../images/pricingEquity.svg";
import intraday from "../../../../images/intradayTrades.svg";

const highlights = [
  { image: equity, title: "Free equity delivery", detail: "Retail individual investors pay zero brokerage on delivery trades on NSE and BSE." },
  { image: intraday, title: "Intraday and F&O", detail: "Pay the lower of ₹20 or 0.03% per executed intraday or futures order. Options cost ₹20 per executed order." },
  { image: equity, title: "Free direct mutual funds", detail: "Invest in direct mutual funds with zero commission and no depository charges." },
];

export default function Hero() {
  return (
    <header className="price-overview">
      <h1>Charges</h1>
      <p className="price-subtitle">Brokerage, fees and taxes</p>
      <div className="price-highlights">
        {highlights.map(({ image, title, detail }) => (
          <section key={title}>
            <img src={image} alt="" width="216" height="160" />
            <h2>{title}</h2>
            <p>{detail}</p>
          </section>
        ))}
      </div>
    </header>
  );
}
