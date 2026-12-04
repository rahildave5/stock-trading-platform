import { useState } from "react";
import Hero from "./Hero.jsx";
import SupportResources from "./createTicket.jsx";
import { categories } from "./topics.js";
import "./support.css";

export default function Support() {
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const groups = categories.map(({ name, path, topics }) => ({
    name, path,
    topics: topics.filter(([label, slug]) => {
      const text = [name, path, label, slug].join(" ").toLowerCase().replaceAll("-", " ");
      return words.every(word => text.includes(word));
    }),
  })).filter(group => group.topics.length);
  const count = groups.reduce((sum, group) => sum + group.topics.length, 0);

  return (
    <main className="support-page">
      <Hero query={query} onQueryChange={setQuery} />
      <div className="support-layout">
        <section aria-labelledby="support-heading">
          <h2 id="support-heading">{words.length ? "Search results" : "Browse help topics"}</h2>
          <p role="status" className="support-count">{words.length > 0 && `${count} matching topic${count === 1 ? "" : "s"}`}</p>
          {groups.map(({ name, path, topics }) => (
            <details key={path + (words.length ? "-filtered" : "")} open={words.length > 0} className="support-group">
              <summary>{name}</summary>
              <ul>{topics.map(([label, slug]) => (
                <li key={slug}><a href={`https://support.zerodha.com/category/${path}/${slug}`}>{label}</a></li>
              ))}</ul>
            </details>
          ))}
          {words.length > 0 && <button type="button" className="support-clear" onClick={() => {
            setQuery("");
            document.getElementById("support-search").focus();
          }}>Clear search</button>}
        </section>
        <SupportResources />
      </div>
    </main>
  );
}
