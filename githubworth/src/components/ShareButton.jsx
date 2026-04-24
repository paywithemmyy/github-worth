import { useState } from "react";
import "./ShareButton.css";

export default function ShareButton({ username, worth }) {
  const [copied, setCopied] = useState(false);

  function handleShare() {
    const text = `My GitHub profile (@${username}) is worth $${worth.toLocaleString("en-US", { minimumFractionDigits: 2 })}! 🚀 Check yours at ${window.location.href}`;
    if (navigator.share) {
      navigator.share({ title: "GitHub Worth", text, url: window.location.href });
    } else {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  }

  return (
    <button className={`share-btn ${copied ? "share-btn--copied" : ""}`} onClick={handleShare}>
      {copied ? (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          Copied!
        </>
      ) : (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92S19.61 16.08 18 16.08z"/></svg>
          Share Result
        </>
      )}
    </button>
  );
}
