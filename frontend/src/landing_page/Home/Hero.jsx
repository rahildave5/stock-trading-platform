import { Link } from "react-router-dom";
import homeHeroImage from "../../../../images/homeHero.png";

function Hero() {
  return (
    <section className="hero" style={{ paddingBottom: "120px" }}>
      <div className="container ">
        <div className="row text-center">
          <img
            className="mb-4"
            style={{ marginLeft: "175px", paddingTop: "60px" }}
            src={homeHeroImage}
            alt="Hero Image"
          />
          <h1 className="mt-4">Invest in everything</h1>
          <p>
            Online platform to invest in stocks, derivatives, mutual funds,
            ETFs, bonds, and more.
          </p>
          <Link to="/signup"
            className="mt-4 btn btn-primary fs-5"
            style={{ padding: "10px 30px", width: "21%", margin: "0 auto" }}
          >
            Create demo profile
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
