import type { VersionData } from "../../pages/OverviewPage/OverviewPage";
import "./VersionList.css";

interface VersionListProps {
  versions: VersionData[];
}

function VersionCard({ version }: { version: VersionData }) {
  return (
    <div className="version-card">
      <div className="version-card__inner">
        <div className="version-card__header">
          <p className="version-card__name">{version.version}</p>
          <div className="version-card__meta">
            <p>{version.date}</p>
            <p>
              {version.inferences} inference{version.inferences !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        <div className="version-card__divider" />

        <div className="version-card__chips">
          <div className="version-card__chip">
            <p>arch: {version.architecture}</p>
          </div>
          <div className="version-card__chip">
            <p>backbone: {version.backbone}</p>
          </div>
          <div className="version-card__chip">
            <p>{version.params}</p>
          </div>
          <div className="version-card__chip">
            <p>input: {version.input}</p>
          </div>
          <div className="version-card__chip">
            <p>train: {version.training}</p>
          </div>
          <div className="version-card__chip">
            <p>{version.epochs}</p>
          </div>
        </div>

        <div className="version-card__stats">
          <div className="version-card__stat-box">
            <p className="version-card__stat-label">mAP50 avg</p>
            <p className="version-card__stat-value">{version.mAP50Avg}%</p>
          </div>
          <div className="version-card__stat-box">
            <p className="version-card__stat-label">FPS avg</p>
            <p className="version-card__stat-value">{version.fpsAvg}</p>
          </div>
          <div className="version-card__stat-box">
            <p className="version-card__stat-label">Precision avg</p>
            <p className="version-card__stat-value">{version.precisionAvg}%</p>
          </div>
        </div>

        <div className="version-card__notes">
          <p>{version.notes}</p>
        </div>
      </div>
    </div>
  );
}

export function VersionList({ versions }: VersionListProps) {
  return (
    <div className="version-list">
      <div className="version-list__inner">
        <p className="version-list__title">VERSION LIST</p>
        <div className="version-list__divider" />
        <div className="version-list__cards">
          {versions.map((version) => (
            <VersionCard key={version.version} version={version} />
          ))}
        </div>
      </div>
    </div>
  );
}