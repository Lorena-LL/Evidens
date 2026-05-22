import { useState } from "react";
import { ChevronDown, ChevronUp, SlidersHorizontal, Sparkles } from "lucide-react";
import type { InferenceUI } from "../../utils/api";
import { generateAIAnalysis } from "../../utils/api";
import ReactMarkdown from 'react-markdown';
import "./InferencesComparison.css";

type SortField =
  | "version"
  | "mAP50"
  | "mAP50-95"
  | "fps"
  | "precision"
  | "recall"
  | "inferenceTime";

interface InferencesComparisonProps {
  inferences: InferenceUI[];
}

export function InferencesComparison({ inferences }: InferencesComparisonProps) {
  const [sortField, setSortField] = useState<SortField>("version");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string>("");
  const [loadingAI, setLoadingAI] = useState(false);

  const sortOptions: { value: SortField; label: string }[] = [
    { value: "version", label: "Version" },
    { value: "mAP50", label: "mAP50" },
    { value: "mAP50-95", label: "mAP50-95" },
    { value: "fps", label: "FPS" },
    { value: "precision", label: "Precision" },
    { value: "recall", label: "Recall" },
    { value: "inferenceTime", label: "Inference time" },
  ];

  const sortedInferences = [...inferences].sort((a, b) => {
    let aVal: string | number;
    let bVal: string | number;

    switch (sortField) {
      case "version":
        aVal = a.version;
        bVal = b.version;
        break;
      case "mAP50":
        aVal = a.map50;
        bVal = b.map50;
        break;
      case "mAP50-95":
        aVal = a.map5095;
        bVal = b.map5095;
        break;
      case "fps":
        aVal = a.fps;
        bVal = b.fps;
        break;
      case "precision":
        aVal = a.precision;
        bVal = b.precision;
        break;
      case "recall":
        aVal = a.recall;
        bVal = b.recall;
        break;
      case "inferenceTime":
        aVal = a.inferenceTime;
        bVal = b.inferenceTime;
        break;
      default:
        aVal = a.version;
        bVal = b.version;
    }

    if (typeof aVal === "string" && typeof bVal === "string") {
      return sortDirection === "asc"
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    }

    return sortDirection === "asc"
      ? (aVal as number) - (bVal as number)
      : (bVal as number) - (aVal as number);
  });

  const handleSortChange = (field: SortField) => {
    setSortField(field);
    setDropdownOpen(false);
  };


  const handleGenerateAI = async (inf: InferenceUI, index: number) => {
    try {
      setLoadingAI(true);
      setSelectedIndex(index);

      const response = await generateAIAnalysis({
        map50: inf.map50,
        map50_95: inf.map5095,
        fps: inf.fps,
        precision: inf.precision,
        recall: inf.recall,
        inferenceTime: inf.inferenceTime,
        observations: inf.observations || "",
      });

      setAiAnalysis(response);
    } catch (err) {
      console.error(err);
      alert("Failed to generate AI analysis");
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <div className="ivc">
      <div className="ivc__inner">
        <div className="ivc__header">
          <p className="ivc__title">INFERENCE COMPARISON</p>

          <button
            onClick={() =>
              setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"))
            }
            className="ivc__icon-btn"
            title={sortDirection === "asc" ? "Ascending" : "Descending"}
          >
            {sortDirection === "asc" ? (
              <ChevronUp className="ivc__icon" />
            ) : (
              <ChevronDown className="ivc__icon" />
            )}
          </button>

          <div className="ivc__dropdown-wrap">
            <button
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="ivc__icon-btn"
              title="Sort field"
            >
              <SlidersHorizontal className="ivc__icon" />
            </button>

            {dropdownOpen && (
              <div className="ivc__dropdown">
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleSortChange(option.value)}
                    className={`ivc__dropdown-item ${
                      sortField === option.value ? "ivc__dropdown-item--active" : ""
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="ivc__divider" />

        <div className="ivc__table-head">
          <p>Version</p>
          <p>mAP50 (%)</p>
          <p>mAP50-95 (%)</p>
          <p>FPS</p>
          <p>Precision (%)</p>
          <p>Recall (%)</p>
          <p>Inference (ms)</p>
          <p>AI Analysis</p>
        </div>

        <div className="ivc__rows">
          {sortedInferences.map((inf, index) => (
            <div key={index}>
              <div className="ivc__row">
                <p>{inf.version}</p>
                <p>{inf.map50}</p>
                <p>{inf.map5095}</p>
                <p>{inf.fps}</p>
                <p>{inf.precision}</p>
                <p>{inf.recall}</p>
                <p>{inf.inferenceTime}</p>
                <p>
                  <button
                    onClick={() => handleGenerateAI(inf, index)}
                    disabled={loadingAI}
                    className="ivc__ai-btn"
                    title="Generate AI Analysis"
                  >
                    {loadingAI && selectedIndex === index ? (
                      "..."
                    ) : (
                      <Sparkles className="ivc__ai-icon" />
                    )}
                  </button>
                </p>
              </div>

              {selectedIndex === index && aiAnalysis && (
                <div className="ivc__ai-analysis">
                  <div className="ivc__ai-analysis-header">
                    <Sparkles className="ivc__ai-icon" />
                    <h4>AI Analysis for {inf.version}</h4>
                    <button
                      onClick={() => {
                        setSelectedIndex(null);
                        setAiAnalysis("");
                      }}
                      className="ivc__ai-close"
                    >
                      ×
                    </button>
                  </div>
                    <ReactMarkdown
                      components={{
                        strong: ({ children }) => (
                          <strong style={{ fontSize: '18px', fontWeight: '600', color: '#ede79b' }}>
                            {children}
                          </strong>
                        ),
                        p: ({ children }) => (
                          <p style={{ whiteSpace: 'pre-wrap', lineHeight: 3 }}>
                            {children}
                          </p>
                        ),
                      }}>
                        {aiAnalysis}
                    </ReactMarkdown>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}