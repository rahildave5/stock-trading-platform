import { useState } from "react";
import { Link } from "react-router-dom";
import illustration from "../../../../images/signup.png";
import "./signup.css";

const profileKey = "stock-trading-platform.demo.displayName";

function readName() {
  try {
    return localStorage.getItem(profileKey)?.trim() || "";
  } catch {
    return "";
  }
}

export default function Signup() {
  const [profile, setProfile] = useState(readName);
  const [draft, setDraft] = useState(profile);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");

  function saveProfile(event) {
    event.preventDefault();
    const name = draft.trim();
    if (!name) {
      setError("Enter a display name.");
      event.currentTarget.elements.displayName.focus();
      return;
    }
    try {
      localStorage.setItem(profileKey, name);
    } catch {
      setError("Your browser could not save the profile. Allow local storage and try again.");
      return;
    }
    setProfile(name);
    setDraft(name);
    setEditing(false);
    setError("");
  }

  return (
    <main className="signup-shell">
      <header className="signup-heading">
        <h1>{profile ? "Your demo profile" : "Create your demo profile"}</h1>
        <p>Explore the trading platforms and compare investment charges.</p>
      </header>
      <div className="signup-layout">
        <div className="signup-art"><img src={illustration} alt="" /></div>
        <section className="signup-panel" aria-label="Demo signup">
          {profile && !editing ? (
            <>
              <h2>Welcome, {profile}</h2>
              <p role="status">Your demo profile is saved in this browser.</p>
              <Link className="signup-primary" to="/products">Explore products</Link>
              <Link className="signup-secondary" to="/pricing">Compare pricing</Link>
              <button className="signup-edit" onClick={() => setEditing(true)}>Edit display name</button>
            </>
          ) : (
            <form onSubmit={saveProfile}>
              <h2>{editing ? "Edit your profile" : "Sign up for the demo"}</h2>
              <p>This independent project saves your display name on this device. You can use a nickname.</p>
              <label htmlFor="signup-name">Display name</label>
              <input id="signup-name" name="displayName" autoComplete="nickname" required
                maxLength={50} value={draft} aria-describedby={error ? "signup-error" : undefined}
                onChange={(event) => { setDraft(event.target.value); setError(""); }} />
              {error && <p role="alert" id="signup-error">{error}</p>}
              <button className="signup-primary" type="submit">{editing ? "Save changes" : "Create demo profile"}</button>
              {editing && <button type="button" className="signup-edit" onClick={() => {
                setDraft(profile);
                setEditing(false);
                setError("");
              }}>Cancel</button>}
            </form>
          )}
        </section>
      </div>
      <aside className="signup-official">
        <h2>Looking for a real trading account?</h2>
        <p>Open a brokerage account and complete identity verification directly with Zerodha.</p>
        <a href="https://zerodha.com/open-account/">Continue to Zerodha ↗</a>
      </aside>
    </main>
  );
}
