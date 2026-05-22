import "./MapEvolution.css";

interface VersionData {
  version: string;
  inferences: number;
  percentage: number;
  color: "yellow" | "blue";
}

interface MapEvolutionProps {
  versions: VersionData[];
}

function ProgressBar({ data }: { data: VersionData }) {
  const themeClass =
    data.color === "yellow"
      ? "map-evolution__progress-track--yellow"
      : "map-evolution__progress-track--blue";

  const fillClass =
    data.color === "yellow"
      ? "map-evolution__progress-fill--yellow"
      : "map-evolution__progress-fill--blue";

  return (
    <div className="map-evolution__row">
      <div className="map-evolution__row-header">
        <div className="map-evolution__row-left">
          <p className="map-evolution__version">{data.version}</p>
          <p className="map-evolution__inference-count">
            ({data.inferences} inference{data.inferences !== 1 ? "s" : ""})
          </p>
        </div>
        <p className="map-evolution__percentage">{data.percentage}%</p>
      </div>

      <div className={`map-evolution__progress-track ${themeClass}`}>
        <div
          className={`map-evolution__progress-fill ${fillClass}`}
          style={{ width: `${data.percentage}%` }}
        />
      </div>
    </div>
  );
}

export function MapEvolution({ versions }: MapEvolutionProps) {
  return (
    <div className="map-evolution">
      <div className="map-evolution__inner">
        <p className="map-evolution__title">MAP50 EVOLUTION OVER VERSIONS</p>
        <div className="map-evolution__divider" />
        {versions.map((version, index) => (
          <ProgressBar key={index} data={version} />
        ))}
      </div>
    </div>
  );
}