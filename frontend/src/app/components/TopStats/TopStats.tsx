import "./TopStats.css";

interface Stat {
  label: string;
  value: string | number;
  description: string;
}

interface TopStatsProps {
  stats: Stat[];
}

export function TopStats({ stats }: TopStatsProps) {
  return (
    <div className="top-stats">
      <div className="top-stats__grid">
        {stats.map((stat, index) => (
          <div key={index} className="top-stats__item">
            <p className="top-stats__label">{stat.label}</p>
            <p className="top-stats__value">{stat.value}</p>
            <p className="top-stats__description">{stat.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}