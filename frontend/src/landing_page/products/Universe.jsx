import React from "react";
import fundHouse from "../../../../images/zerodhaFundhouse.png";
import streakLogo from "../../../../images/streakLogo.png";
import sensibullLogo from "../../../../images/sensibullLogo.svg";
import tijori from "../../../../images/tijori.svg";
import dittoLogo from "../../../../images/dittoLogo.png";
import smallcase from "../../../../images/smallcaseLogo.png";

function Universe() {
  return (
    <div className="container text-center pt-5">
      <h3 className="p-4" style={{ color: "#424242" }}>
        The Zerodha Universe
      </h3>
      <p>
        Extend your trading and investment experience even further with our
        partner platforms
      </p>
      <div className="row justify-content-center" style={{ marginTop: "59px" }}>
        <div className="col-6 col-md-3 mb-4">
          <img
            style={{ width: "68%" }}
            src={fundHouse}
            alt="Zerodha Fund House"
          />
          <p className="universe-text" style={{ marginTop: "19px" }}>
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
          <img
            style={{ width: "60%", marginTop: "46px" }}
            src={streakLogo}
            alt="Streak"
          />
          <p className="universe-text" style={{ marginTop: "16px" }}>
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>
        <div className="col-6 col-md-3 mb-4">
          <img
            style={{ width: "85%", paddingTop: "0px" }}
            src={sensibullLogo}
            alt="Sensibull"
          />
          <p className="universe-text" style={{ marginTop: "29px" }}>
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
          <img
            style={{ width: "60%", marginTop: "54px" }}
            src={smallcase}
            alt="Smallcase"
          />
          <p className="universe-text" style={{ marginTop: "23px" }}>
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>
        <div className="col-6 col-md-3 mb-4">
          <img style={{ width: "50%" }} src={tijori} alt="Tijori" />
          <p className="universe-text" style={{ marginTop: "16px" }}>
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
          <img
            style={{ width: "42%", marginTop: "54px" }}
            src={dittoLogo}
            alt="Ditto"
          />
          <p className="universe-text" style={{ marginTop: "23px" }}>
            Personalized advice on life and health insurance. No spam and no
            mis-selling.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Universe;
