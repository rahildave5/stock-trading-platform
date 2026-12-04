import fundHouse from "../../../../images/zerodhaFundhouse.png";
import sensibull from "../../../../images/sensibullLogo.svg";
import tijori from "../../../../images/tijori.svg";
import streak from "../../../../images/streakLogo.png";
import smallcase from "../../../../images/smallcaseLogo.png";
import ditto from "../../../../images/dittoLogo.png";

const partners = [
  ["Zerodha Fund House", fundHouse, "https://www.zerodhafundhouse.com/", "Index funds for long-term investing."],
  ["Sensibull", sensibull, "https://sensibull.com/", "Build options strategies and analyse open interest."],
  ["Tijori", tijori, "https://www.tijorifinance.com/", "Research companies, sectors and supply chains."],
  ["Streak", streak, "https://streak.tech/", "Create and backtest trading strategies without coding."],
  ["smallcase", smallcase, "https://smallcase.zerodha.com/", "Invest in baskets of stocks and ETFs built around a theme."],
  ["Ditto", ditto, "https://joinditto.in/", "Get guidance on life and health insurance."],
];

export default function Universe() {
  return (
    <section className="products-universe">
      <h2>The Zerodha Universe</h2>
      <p>Explore the partner platforms that work with your Zerodha account.</p>
      <ul>
        {partners.map(([name, logo, url, description]) => (
          <li key={name}>
            <a href={url}><img src={logo} alt={name} loading="lazy" /></a>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
