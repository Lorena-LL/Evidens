import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { SidePanel } from "../../components/SidePanel/SidePanel";
import { Header } from "../../components/Header/Header";
import { InferencesComparison } from "../../components/InferencesComparison/InferencesComparison";
import { VersionList } from "../../components/VersionList/VersionList";
import "./OverviewPage.css";
import type {
  VersionStatsDTO,
  InferenceFullDTO,
  InferenceUI
} from "../../utils/api";
import {
  fetchVersionsStats,
  fetchInferences,
  fetchAllVersionsStats,
  fetchAllInferences,
  STORAGE_KEYS
} from "../../utils/api";

export interface VersionData {
  version: string;
  inferences: number;
  mAP50: number;
  mAP5095: number;
  fps: number;
  precision: number;
  recall: number;
  inferenceTime: number;
  date: string;
  architecture: string;
  backbone: string;
  params: string;
  input: string;
  training: string;
  epochs: string;
  notes: string;
  mAP50Avg: number;
  fpsAvg: number;
  precisionAvg: number;
}


function mapVersionStatsToUI(v: VersionStatsDTO): VersionData {
  return {
    version: v.name,
    inferences: v.nrInferences,
    mAP50: v.map50Best ?? 0,
    mAP5095: 0,
    fps: v.FPSAvg ?? 0,
    precision: v.precisionAvg ?? 0,
    recall: 0,
    inferenceTime: 0,
    date: v.created_at.split("T")[0],

    architecture: v.architecture,
    backbone: v.backbone,
    params: v.nrParameters ? `${v.nrParameters} params` : "N/A",
    input: v.inputSize || "N/A",
    training: v.trainingDataset || "N/A",
    epochs: v.epochs ? `${v.epochs} ep` : "N/A",
    notes: v.technicalInfo || "No notes",

    mAP50Avg: v.map50Avg ?? 0,
    fpsAvg: v.FPSAvg ?? 0,
    precisionAvg: v.precisionAvg ?? 0,
  };
}

function mapInferenceToUI(inf: InferenceFullDTO): InferenceUI {
  return {
    version: inf.versionName,
    map50: inf.map50 ?? 0,
    map5095: inf.map50_95 ?? 0,
    fps: inf.fps ?? 0,
    precision: inf.precision ?? 0,
    recall: inf.recall ?? 0,
    inferenceTime: inf.inferenceTime ?? 0,
  };
}

export default function OverviewPage() {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [versions, setVersions] = useState<VersionData[]>([]);
  const [inferences, setInferences] = useState<InferenceUI[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const userId = localStorage.getItem(STORAGE_KEYS.USER_ID);

        if (isAuthenticated && userId) {
          const v = await fetchVersionsStats(userId);
          const i = await fetchInferences(userId);

          setVersions(v.map(mapVersionStatsToUI));
          setInferences(i.map(mapInferenceToUI));
        } else {
          const v = await fetchAllVersionsStats();
          const i = await fetchAllInferences();

          setVersions(v.map(mapVersionStatsToUI));
          setInferences(i.map(mapInferenceToUI));
        }

      } catch (err) {
        console.error(err);
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [isAuthenticated]);

  const filteredVersions = useMemo(() => {
    if (!searchQuery.trim()) return versions;

    return versions.filter(v =>
      v.version.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, versions]);

  const handleLogout = () => {
    logout();
    navigate("/presentation");
  };

  const handleLogin = () => {
    navigate("/login");
  };

  const handleMenuToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleOverlayClick = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <div
          className="side-panel__overlay side-panel__overlay--active"
          onClick={handleOverlayClick}
        />
      )}
      <SidePanel
        activePage="overview"
        showProfile={isAuthenticated}
        isOpen={sidebarOpen}
      />
      <div className="app-content">
        <div className="app-page">
          <Header
            title="Overview"
            onLogout={handleLogout}
            onLogin={handleLogin}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            isAuthenticated={isAuthenticated}
            onMenuToggle={handleMenuToggle}
            menuOpen={sidebarOpen}
          />
          <div className="overview-page__sections">
            {isLoading ? (
              <div style={{ padding: "20px", textAlign: "center" }}>
                <p>Loading overview data...</p>
                <p style={{ fontSize: "12px", color: "#666", marginTop: "10px" }}>
                  Check the browser console for detailed logs
                </p>
              </div>
            ) : error ? (
              <div style={{ padding: "20px", textAlign: "center", color: "#d32f2f", backgroundColor: "#ffebee", borderRadius: "4px" }}>
                <p style={{ fontWeight: "bold" }}>Error Loading Overview:</p>
                <p style={{ fontSize: "14px", marginTop: "10px", wordBreak: "break-word" }}>{error}</p>
              </div>
            ) : (
              <>
                <InferencesComparison inferences={inferences} />
                <VersionList versions={filteredVersions} />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}