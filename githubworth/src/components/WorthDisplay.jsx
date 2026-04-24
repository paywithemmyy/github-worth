import { useCounter } from "../hooks/useCounter";
import "./WorthDisplay.css";

function getTier(worth) {
  if (worth >= 10000) return { label: "GitHub Legend",    color: "#f5c518", emoji: "🏆" };
  if (worth >= 5000)  return { label: "Elite Developer",  color: "#c084fc", emoji: "💎" };
  if (worth >= 2000)  return { label: "Senior Dev",       color: "#34d399", emoji: "🚀" };
  if (worth >= 800)   return { label: "Rising Star",      color: "#60a5fa", emoji: "⭐" };
  if (worth >= 200)   return { label: "Active Coder",     color: "#fb923c", emoji: "🔥" };
  return               { label: "Just Getting Started",   color: "#94a3b8", emoji: "🌱" };
}

export default function WorthDisplay({ worth }) {
  const animated = useCounter(worth, 2000, 2);
  const tier = getTier(worth);

  return (
    <div className="worth">
      <p className="worth__label">Your GitHub Profile is Worth</p>
      <div className="worth__amount">
        <span className="worth__currency">$</span>
        <span className="worth__number">
          {animated.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      </div>
      <div className="worth__tier" style={{ "--tier-color": tier.color }}>
        <span className="worth__tier-emoji">{tier.emoji}</span>
        <span className="worth__tier-label">{tier.label}</span>
      </div>
      <div className="worth__glow" style={{ "--tier-color": tier.color }} />
    </div>
  );
}
