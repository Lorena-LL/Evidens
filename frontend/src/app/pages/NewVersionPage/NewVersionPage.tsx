import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { SidePanel } from "../../components/SidePanel/SidePanel";
import { Header } from "../../components/Header/Header";
import { FormField } from "../../components/FormField/FormField";
import {
  sanitizeText,
  validateFloat,
  validateResolution,
  validateEpochBatch
} from "../../utils/validators";
import "./NewVersionPage.css";
import { createVersion, STORAGE_KEYS } from "../../utils/api";

export default function NewVersionPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [formData, setFormData] = useState({
    versionName: "",
    architecture: "",
    backbone: "",
    parameters: "",
    inputSize: "",
    trainingDataset: "",
    epochsBatchSize: "",
    technicalInfo: "",
  });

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

    if (!cleaned.versionName.trim()) {
      newErrors.versionName = "Version name is required";
    } else {
      cleaned.versionName = sanitizeText(cleaned.versionName);
    }

    if (!cleaned.architecture.trim()) {
      newErrors.architecture = "Architecture is required";
    } else {
      cleaned.architecture = sanitizeText(cleaned.architecture);
    }

    if (!cleaned.backbone.trim()) {
      newErrors.backbone = "Backbone is required";
    } else {
      cleaned.backbone = sanitizeText(cleaned.backbone);
    }

    if (cleaned.parameters) {
      const err = validateFloat(cleaned.parameters, 0);
      if (err) newErrors.parameters = err.message;
    }

    if (cleaned.inputSize) {
      const err = validateResolution(cleaned.inputSize);
      if (err) newErrors.inputSize = err.message;
    }

    if (cleaned.trainingDataset) {
      cleaned.trainingDataset = sanitizeText(cleaned.trainingDataset);
    }

    if (cleaned.epochsBatchSize) {
      const err = validateEpochBatch(cleaned.epochsBatchSize);
      if (err) newErrors.epochsBatchSize = err.message;
    }

    if (cleaned.technicalInfo) {
      cleaned.technicalInfo = sanitizeText(cleaned.technicalInfo);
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
      const userId = localStorage.getItem(STORAGE_KEYS.USER_ID);
      if (!userId) {
        alert("User not authenticated");
        return;
      }

      // split epochs / batch size
      let epochs: number | undefined;
      let batchSize: number | undefined;

      if (formData.epochsBatchSize) {
        const numbers = formData.epochsBatchSize.match(/\d+/g);
        if (numbers?.length) {
          epochs = parseInt(numbers[0]);
          if (numbers.length > 1) {
            batchSize = parseInt(numbers[1]);
          }
        }
      }

      const payload = {
        userId,
        name: formData.versionName,
        architecture: formData.architecture,
        backbone: formData.backbone,
        nrParameters: formData.parameters
          ? parseFloat(formData.parameters)
          : undefined,
        inputSize: formData.inputSize || undefined,
        trainingDataset: formData.trainingDataset || undefined,
        epochs,
        batchSize,
        technicalInfo: formData.technicalInfo || undefined,
      };

      await createVersion(payload);

      alert("Version saved successfully!");

      navigate("/overview");
    } catch (err) {
      console.error(err);
      alert("Failed to save version");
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
        activePage="new-version"
        isOpen={sidebarOpen}
      />

      <div className="app-content">
        <div className="app-page">
          <Header
            title="New Version"
            onLogout={handleLogout}
            onMenuToggle={handleMenuToggle}
            menuOpen={sidebarOpen}
          />

          <section className="new-version-page__card">
            <div className="new-version-page__inner">
              <p className="new-version-page__title">ADD NEW VERSION</p>
              <div className="new-version-page__divider" />

              {Object.keys(errors).length > 0 && (
                <p className="new-version-page__error">
                  Please fix the errors below
                </p>
              )}

              <div className="new-version-page__form">
                <div className="new-version-page__row">
                  <FormField
                    label="Version name *"
                    placeholder="ex: YOLOv8n-v2"
                    value={formData.versionName}
                    onChange={(value) => updateField("versionName", value)}
                    error={errors.versionName}
                  />
                  <FormField
                    label="Architecture *"
                    placeholder="ex: YOLOv8n, SSD, RT-DETR..."
                    value={formData.architecture}
                    onChange={(value) => updateField("architecture", value)}
                    error={errors.architecture}
                  />
                </div>

                <div className="new-version-page__row">
                  <FormField
                    label="Backbone *"
                    placeholder="ex: CSPDarknet"
                    value={formData.backbone}
                    onChange={(value) => updateField("backbone", value)}
                    error={errors.backbone}
                  />
                  <FormField
                    label="Parameters (M)"
                    placeholder="ex: 3.2"
                    value={formData.parameters}
                    onChange={(value) => updateField("parameters", value)}
                    error={errors.parameters}
                  />
                  <FormField
                    label="Input size (px)"
                    placeholder="ex: 640x640"
                    value={formData.inputSize}
                    onChange={(value) => updateField("inputSize", value)}
                    error={errors.inputSize}
                  />
                </div>

                <div className="new-version-page__row">
                  <FormField
                    label="Training dataset"
                    placeholder="ex: COCO+custom 2000img"
                    value={formData.trainingDataset}
                    onChange={(value) => updateField("trainingDataset", value)}
                    error={errors.trainingDataset}
                  />
                  <FormField
                    label="Epochs / Batch size"
                    placeholder="ex: 150ep / bs32"
                    value={formData.epochsBatchSize}
                    onChange={(value) => updateField("epochsBatchSize", value)}
                    error={errors.epochsBatchSize}

                  />
                </div>

                <FormField
                  label="Technical Info"
                  placeholder="ex: Augmentations, Optimizations, Changes from other versions"
                  value={formData.technicalInfo}
                  onChange={(value) => updateField("technicalInfo", value)}
                  error={errors.technicalInfo}
                  multiline
                  className="new-version-page__full-width"
                />
              </div>

              <div className="new-version-page__actions">
                <button onClick={handleSave} className="new-version-page__save-btn">
                  Save version
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}