import { Link } from "react-router-dom";
import Hero from "./Hero.jsx";
import Blog from "./blog.jsx";
import Universe from "./Universe.jsx";
import kite from "../../../../images/kite.png";
import consoleImage from "../../../../images/console.png";
import coin from "../../../../images/coin.png";
import connect from "../../../../images/kiteconnect.png";
import varsity from "../../../../images/varsity.png";
import googlePlay from "../../../../images/googlePlayBadge.svg";
import appStore from "../../../../images/appstoreBadge.svg";
import "./products.css";

const products = [
  {
    name: "Kite", image: kite,
    description: "Track live prices, study charts and place orders from the web or your phone.",
    links: [["Try demo", "https://kite-demo.zerodha.com"], ["Learn more", "https://zerodha.com/products/kite"]],
    android: "com.zerodha.kite3", ios: "kite-zerodha/id1449453802",
  },
  {
    name: "Console", image: consoleImage,
    description: "Review your portfolio, trade history and account reports in a single dashboard.",
    links: [["Learn more", "https://zerodha.com/products/console"]],
  },
  {
    name: "Coin", image: coin,
    description: "Invest in direct mutual funds without commissions and hold your units in your demat account.",
    links: [["Explore Coin", "https://coin.zerodha.com"]],
    android: "com.zerodha.coin", ios: "coin-by-zerodha/id1392892554",
  },
  {
    name: "Kite Connect API", image: connect,
    description: "Use HTTP APIs to bring market data, orders and portfolio information into your own trading application.",
    links: [["Explore Kite Connect", "https://zerodha.com/products/api/"]],
  },
  {
    name: "Varsity mobile", image: varsity,
    description: "Learn how markets work with illustrated lessons you can read a few minutes at a time.",
    links: [],
    android: "com.zerodha.varsity", ios: "varsity-by-zerodha/id1474610753",
  },
];

export default function Products() {
  return (
    <main className="products-page">
      <Hero />
      {products.map(({ name, image, description, links, android, ios }) => (
        <section key={name} className="product-feature">
          <img className="product-preview" src={image} alt={name + " platform preview"} />
          <div>
            <h2>{name}</h2>
            <p>{description}</p>
            {links.length > 0 && (
              <div className="product-links">
                {links.map(([label, url]) => (
                  <a key={url} href={url} aria-label={label + " – " + name}>{label} →</a>
                ))}
              </div>
            )}
            {android && (
              <div className="product-stores">
                <a href={"https://play.google.com/store/apps/details?id=" + android}>
                  <img src={googlePlay} alt={name + " on Google Play"} />
                </a>
                <a href={"https://apps.apple.com/in/app/" + ios}>
                  <img src={appStore} alt={name + " on the App Store"} />
                </a>
              </div>
            )}
          </div>
        </section>
      ))}
      <Blog />
      <Universe />
      <Link className="products-signup" to="/signup">Sign up for free</Link>
    </main>
  );
}
