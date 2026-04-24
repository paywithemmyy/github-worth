import { useState } from "react";
import "./SearchBar.css";

export default function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const val = input.trim().replace(/^@/, "");
    if (val) onSearch(val);
  }

  return (
    <form className="searchbar" onSubmit={handleSubmit}>
      <div className="searchbar__field">
        <span className="searchbar__icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
          </svg>
        </span>
        <input
          className="searchbar__input"
          type="text"
          placeholder="Enter GitHub username..."
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={loading}
          autoComplete="off"
          spellCheck="false"
        />
        {input && (
          <button type="button" className="searchbar__clear" onClick={() => setInput("")}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </button>
        )}
      </div>
      <button className="searchbar__btn" type="submit" disabled={loading || !input.trim()}>
        {loading ? (
          <span className="searchbar__spinner" />
        ) : (
          <>
            Calculate Worth
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 11v2h12l-5.5 5.5 1.42 1.42L19.84 12l-7.92-7.92L10.5 5.5 16 11H4z"/>
            </svg>
          </>
        )}
      </button>
    </form>
  );
}
