import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { SidePanel } from "../../components/SidePanel/SidePanel";
import { Header } from "../../components/Header/Header";
import { FormField } from "../../components/FormField/FormField";
import {
  sanitizeText,
  validateFloat,
} from "../../utils/validators";
import "./NewInferencePage.css";
import { createInference, fetchVersions, STORAGE_KEYS } from "../../utils/api";

export default function NewInferencePage() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [versions, setVersions] = useState<{ id: string; name: string }[]>([]);
  const [formData, setFormData] = useState({
    versionId: "",
    dataset: "",
    map50: "",
    map5095: "",
    fps: "",
    precision: "",
    recall: "",
    inferenceTime: "",
    observations: "",
  });

  useEffect(() => {
  const loadVersions = async () => {
    const userId = localStorage.getItem(STORAGE_KEYS.USER_ID);
    if (!userId) return;

    try {
      const data = await fetchVersions(userId);
      setVersions(data.map(v => ({ id: v.id, name: v.name })));
    } catch (e) {
      console.error(e);
    }
  };

  loadVersions();
}, []);

  const handleLogout = () => {
    logout();
    navigate("/presentation");
  };

  const handleMenuToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleOverlayClick = () => {
    setSidebarOpen(false);
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    const cleaned = { ...formData };

    if (!cleaned.versionId) {
      newErrors.versionId = "Version is required";
    }

    if (!cleaned.dataset.trim()) {
      newErrors.dataset = "Dataset/Filename is required";
    } else {
      cleaned.dataset = sanitizeText(cleaned.dataset);
    }

    if (cleaned.map50) {
      const err = validateFloat(cleaned.map50, 0, 100);
      if (err) newErrors.map50 = err.message;
    }

    if (cleaned.map5095) {
      const err = validateFloat(cleaned.map5095, 0, 100);
      if (err) newErrors.map5095 = err.message;
    }

    if (cleaned.fps) {
      const err = validateFloat(cleaned.fps, 0);
      if (err) newErrors.fps = err.message;
    }

    if (cleaned.precision) {
      const err = validateFloat(cleaned.precision, 0, 100);
      if (err) newErrors.precision = err.message;
    }

    if (cleaned.recall) {
      const err = validateFloat(cleaned.recall, 0, 100);
      if (err) newErrors.recall = err.message;
    }

    if (cleaned.inferenceTime) {
      const err = validateFloat(cleaned.inferenceTime, 0);
      if (err) newErrors.inferenceTime = err.message;
    }

    if (cleaned.observations) {
      cleaned.observations = sanitizeText(cleaned.observations);
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setFormData(cleaned);
      return true;
    }

    return false;
  };

  const handleSave = async () => {
  if (!validateForm()) return;

  try {
    const payload = {
      versionId: formData.versionId,
      inferenceInput: formData.dataset,
      map50: formData.map50 ? parseFloat(formData.map50) : undefined,
      map50_95: formData.map5095 ? parseFloat(formData.map5095) : undefined,
      fps: formData.fps ? parseFloat(formData.fps) : undefined,
      precision: formData.precision ? parseFloat(formData.precision) : undefined,
      recall: formData.recall ? parseFloat(formData.recall) : undefined,
      inferenceTime: formData.inferenceTime
        ? parseFloat(formData.inferenceTime)
        : undefined,
      observations: formData.observations || undefined,
    };

    await createInference(payload);

    alert("Inference saved successfully!");

    navigate("/overview");

  } catch (err) {
    console.error(err);
    alert("Failed to save inference");
  }
};

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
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
        activePage="new-inference"
        isOpen={sidebarOpen}
      />
      <div className="app-content">
        <div className="app-page">
          <Header
            title="New Inference"
            onLogout={handleLogout}
            onMenuToggle={handleMenuToggle}
            menuOpen={sidebarOpen}
          />
          <section className="new-inference-page__card">
            <div className="new-inference-page__inner">
              <p className="new-inference-page__title">ADD NEW INFERENCE</p>
              <div className="new-inference-page__divider" />

              {Object.keys(errors).length > 0 && (
                <p className="new-inference-page__error">
                  Please fix the errors below
                </p>
              )}

              <div className="new-inference-page__form">
                <div className="new-inference-page__row">
                  <div className="form-field">
                    <p className="form-field__label">Version *</p>
                    <div className="form-field__control">
                      <select
                        value={formData.versionId}
                        onChange={(e) => updateField("versionId", e.target.value)}
                        className="form-field__input"
                      >
                        <option value="">Select version</option>
                        {versions.map(v => (
                          <option key={v.id} value={v.id}>
                            {v.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.versionId && <span className="error-text">{errors.versionId}</span>}
                  </div>
                  <FormField
                    label="Dataset/Filename used for inference *"
                    placeholder="ex: parking_lot_01.mp4"
                    value={formData.dataset}
                    onChange={(value) => updateField("dataset", value)}
                    error={errors.dataset}
                  />
                </div>

                <div className="new-inference-page__row">
                  <FormField
                    label="MAP50 (%)"
                    placeholder="ex: 78.4"
                    value={formData.map50}
                    onChange={(value) => updateField("map50", value)}
                    error={errors.map50}
                  />
                  <FormField
                    label="MAP50-95 (%)"
                    placeholder="ex: 61.2"
                    value={formData.map5095}
                    onChange={(value) => updateField("map5095", value)}
                    error={errors.map5095}
                  />
                  <FormField
                    label="FPS"
                    placeholder="ex: 24.7"
                    value={formData.fps}
                    onChange={(value) => updateField("fps", value)}
                    error={errors.fps}
                  />
                </div>

                <div className="new-inference-page__row">
                  <FormField
                    label="Precision (%)"
                    placeholder="ex: 82.1"
                    value={formData.precision}
                    onChange={(value) => updateField("precision", value)}
                    error={errors.precision}
                  />
                  <FormField
                    label="Recall (%)"
                    placeholder="ex: 74.5"
                    value={formData.recall}
                    onChange={(value) => updateField("recall", value)}
                    error={errors.recall}
                  />
                  <FormField
                    label="Inference Time (ms)"
                    placeholder="ex: 41.2"
                    value={formData.inferenceTime}
                    onChange={(value) => updateField("inferenceTime", value)}
                    error={errors.inferenceTime}
                  />
                </div>

                <FormField
                  label="Observations/Conclusions"
                  placeholder="ex: What was the expected and actual output? Does the video have any special conditions..."
                  value={formData.observations}
                  onChange={(value) => updateField("observations", value)}
                  multiline
                  error={errors.observations}
                />
              </div>

              <div className="new-inference-page__actions">
                <button
                  onClick={handleSave}
                  className="new-inference-page__save-btn"
                >
                  Save Inference
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
