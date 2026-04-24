import { useState } from "react";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import WorthDisplay from "./components/WorthDisplay";
import Breakdown from "./components/Breakdown";
import TopRepos from "./components/TopRepos";
import ShareButton from "./components/ShareButton";
import { fetchGitHubData } from "./utils/github";
import "./App.css";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState(null);
  const [data, setData]     = useState(null);

  async function handleSearch(username) {
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const result = await fetchGitHubData(username);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <p className="header__eyebrow">// open source value calculator</p>
        <h1 className="header__title">
          GitHub<br /><span>Worth</span>
        </h1>
        <p className="header__sub">
          Enter any GitHub username to calculate<br />the estimated dollar value of their profile.
        </p>
      </header>

      <SearchBar onSearch={handleSearch} loading={loading} />

      {error && (
        <div className="error">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
          </svg>
          {error}
        </div>
      )}

      {data && (
        <div className="results">
          <ProfileCard user={data.user} />
          <WorthDisplay worth={data.totalWorth} />
          <Breakdown breakdown={data.breakdown} />
          <TopRepos repos={data.topRepos} username={data.user.login} />
          <ShareButton username={data.user.login} worth={data.totalWorth} />
        </div>
      )}

      <footer className="footer">
        <p>Built by <a href="https://github.com/paywithemmyy" target="_blank" rel="noreferrer">@paywithemmyy</a> · Uses the free GitHub public API · No login required</p>
      </footer>
    </div>
  );
}
