import "./LatestInferences.css";

interface Inference {
  date: string;
  version: string;
  filename: string;
  map50: number;
  fps: number;
  rowColor: "yellow" | "blue";
}

interface LatestInferencesProps {
  inferences: Inference[];
}

function InferenceRow({ data }: { data: Inference }) {
  const rowClass =
    data.rowColor === "yellow"
      ? "latest-inferences__row--yellow"
      : "latest-inferences__row--blue";

  return (
    <div className={`latest-inferences__row ${rowClass}`}>
      <div className="latest-inferences__row-main">
        <p className="latest-inferences__date">{data.date}</p>
        <p className="latest-inferences__version">{data.version}</p>
        <p className="latest-inferences__filename">{data.filename}</p>
      </div>

      <div className="latest-inferences__metrics">
        <div className="latest-inferences__metric">
          <p className="latest-inferences__metric-label">mAP50</p>
          <p className="latest-inferences__metric-value">{data.map50}%</p>
        </div>

        <div className="latest-inferences__metric">
          <p className="latest-inferences__metric-label">FPS</p>
          <p className="latest-inferences__metric-value">{data.fps}</p>
        </div>
      </div>
    </div>
  );
}

export function LatestInferences({ inferences }: LatestInferencesProps) {
  return (
    <div className="latest-inferences">
      <div className="latest-inferences__inner">
        <p className="latest-inferences__title">LATEST INFERENCES</p>
        <div className="latest-inferences__divider" />
        {inferences.map((inference, index) => (
          <InferenceRow key={index} data={inference} />
        ))}
      </div>
    </div>
  );
}