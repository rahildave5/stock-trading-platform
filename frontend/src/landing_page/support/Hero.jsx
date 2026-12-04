import education from "../../../../images/education.svg";

export default function Hero({ query, onQueryChange }) {
  return (
    <header className="support-intro">
      <div>
        <h1>Support portal</h1>
        <p>Find help with your account, funds and trading platforms.</p>
        <search>
          <label htmlFor="support-search">Search help topics</label>
          <input id="support-search" type="search" placeholder="Try “withdraw money”"
            value={query} onChange={event => onQueryChange(event.target.value)} />
        </search>
      </div>
      <img src={education} alt="" />
    </header>
  );
}
