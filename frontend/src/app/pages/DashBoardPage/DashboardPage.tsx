import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { SidePanel } from "../../components/SidePanel/SidePanel";
import { Header } from "../../components/Header/Header";
import { TopStats } from "../../components/TopStats/TopStats";
import { MapEvolution } from "../../components/MapEvolution/MapEvolution";
import { LatestInferences } from "../../components/LatestInferences/LatestInferences";
import {
  fetchUserVersionStats,
  fetchVersions,
  fetchInferences,
  fetchAllVersions,
  fetchAllInferences,
  fetchGlobalStats,
  STORAGE_KEYS,
} from "../../utils/api";
import "./DashboardPage.css";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

interface TopStat {
  label: string;
  value: string | number;
  description: string;
}

interface MapEvolutionData {
  version: string;
  inferences: number;
  percentage: number;
  color: "yellow" | "blue";
}

interface LatestInferenceData {
  date: string;
  version: string;
  filename: string;
  map50: number;
  fps: number;
  rowColor: "yellow" | "blue";
}

// Helper function to format date from ISO string (remove time)
function formatDateOnly(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toISOString().split("T")[0]; // Returns YYYY-MM-DD
  } catch {
    return "N/A";
  }
}

// Helper function to determine row color based on index
function getRowColor(index: number): "yellow" | "blue" {
  return index % 2 === 0 ? "yellow" : "blue";
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [topStats, setTopStats] = useState<TopStat[]>([]);
  const [versions, setVersions] = useState<MapEvolutionData[]>([]);
  const [inferences, setInferences] = useState<LatestInferenceData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const userId = localStorage.getItem(STORAGE_KEYS.USER_ID);

      if (isAuthenticated && userId) {
        const userStats = await fetchUserVersionStats(userId);

        setTopStats([
          { label: "ALL INFERENCES", value: userStats.nrInferences, description: "videos processed" },
          { label: "VERSIONS", value: userStats.nrVersions, description: "models tested" },
          {
            label: "MAP50 BEST",
            value: userStats.map50BestValue ? `${userStats.map50BestValue.toFixed(1)}%` : "N/A",
            description: userStats.map50BestVersionName || "No data",
          },
          {
            label: "FPS BEST",
            value: userStats.fpsBestValue ? userStats.fpsBestValue.toFixed(1) : "N/A",
            description: userStats.fpsBestVersionName || "No data",
          },
        ]);

        const versionsData = await fetchVersions(userId);
        const inferencesData = await fetchInferences(userId);

        setVersions(versionsData.map((v, i) => ({
          version: v.name,
          inferences: v.nrInferences,
          percentage: v.map50Best || 0,
          color: getRowColor(i),
        })));

        setInferences(inferencesData.map((inf, i) => ({
          date: formatDateOnly(inf.created_at),
          version: inf.versionName,
          filename: inf.inferenceInput,
          map50: inf.map50 ?? 0,
          fps: inf.fps ?? 0,
          rowColor: getRowColor(i),
        })));

      } else {

        const versionsData = await fetchAllVersions();
        const inferencesData = await fetchAllInferences();
        const globalStats = await fetchGlobalStats();

        setTopStats([
          {
            label: "ALL INFERENCES",
            value: globalStats.nrInferences,
            description: "videos processed",
          },
          {
            label: "VERSIONS",
            value: globalStats.nrVersions,
            description: "models tested",
          },
          {
            label: "MAP50 BEST",
            value: globalStats.map50BestValue
              ? `${globalStats.map50BestValue.toFixed(1)}%`
              : "N/A",
            description: globalStats.map50BestVersionName || "No data",
          },
          {
            label: "FPS BEST",
            value: globalStats.fpsBestValue
              ? globalStats.fpsBestValue.toFixed(1)
              : "N/A",
            description: globalStats.fpsBestVersionName || "No data",
          },
        ]);

        setVersions(versionsData.map((v, i) => ({
          version: v.name,
          inferences: v.nrInferences,
          percentage: v.map50Best || 0,
          color: getRowColor(i),
        })));

        setInferences(inferencesData.map((inf, i) => ({
          date: formatDateOnly(inf.created_at),
          version: inf.versionName,
          filename: inf.inferenceInput,
          map50: inf.map50 ?? 0,
          fps: inf.fps ?? 0,
          rowColor: getRowColor(i),
        })));
      }

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setIsLoading(false);
    }
  };

  loadDashboardData();
}, [isAuthenticated]);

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
        activePage="dashboard"
        showProfile={isAuthenticated}
        isOpen={sidebarOpen}
      />
      <div className="app-content">
        <div className="app-page">
          <Header
            title="Dashboard"
            onLogout={handleLogout}
            onLogin={handleLogin}
            isAuthenticated={isAuthenticated}
            onMenuToggle={handleMenuToggle}
            menuOpen={sidebarOpen}
          />
          <div className="dashboard-page__sections">
            {isLoading ? (
              <div style={{ padding: "20px", textAlign: "center" }}>
                <p>Loading dashboard data...</p>
                <p style={{ fontSize: "12px", color: "#666", marginTop: "10px" }}>
                  Check the browser console for detailed logs
                </p>
              </div>
            ) : error ? (
              <div style={{ padding: "20px", textAlign: "center", color: "#d32f2f", backgroundColor: "#ffebee", borderRadius: "4px" }}>
                <p style={{ fontWeight: "bold" }}>Error Loading Dashboard:</p>
                <p style={{ fontSize: "14px", marginTop: "10px", wordBreak: "break-word" }}>{error}</p>
              </div>
            ) : (
              <>
                <TopStats stats={topStats} />
                <MapEvolution versions={versions} />
                <LatestInferences inferences={inferences} />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}