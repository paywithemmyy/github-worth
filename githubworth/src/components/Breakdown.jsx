import "./Breakdown.css";

export default function Breakdown({ breakdown }) {
  const max = Math.max(...breakdown.map(b => b.value), 1);

  return (
    <div className="breakdown">
      <h3 className="breakdown__title">Worth Breakdown</h3>
      <div className="breakdown__list">
        {breakdown.map((item) => (
          <div className="breakdown__row" key={item.key}>
            <div className="breakdown__left">
              <span className="breakdown__emoji">{item.emoji}</span>
              <div className="breakdown__info">
                <span className="breakdown__name">{item.label}</span>
                <span className="breakdown__count">{item.count.toLocaleString()} × ${item.rate.toFixed(2)}</span>
              </div>
            </div>
            <div className="breakdown__right">
              <div className="breakdown__bar-wrap">
                <div
                  className="breakdown__bar"
                  style={{ "--pct": `${(item.value / max) * 100}%` }}
                />
              </div>
              <span className="breakdown__value">${item.value.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
