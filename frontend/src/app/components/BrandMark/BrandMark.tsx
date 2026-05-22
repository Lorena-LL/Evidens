import "./BrandMark.css";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function BrandMark({ size = "md", className = "" }: BrandMarkProps) {
  return (
    <div className={`brand-mark brand-mark--${size} ${className}`.trim()}>
      <img
        src="/logo-picture.svg"
        alt="Evidens logo"
        className="brand-mark__logo"
      />
      <h1 className="brand-mark__text">
        Eviden<span className="brand-mark__accent">s</span>
      </h1>
    </div>
  );
}