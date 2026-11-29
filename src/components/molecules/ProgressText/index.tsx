import * as React from "react";
import { getProgressState } from "../../../atoms/progress.js";
import "./progressText.css";
import "../../../styles/progressSegments.css";

export interface ProgressTextProps {
  percentage: number;
  children: string;
  filledColor?: string;
  trackColor?: string;
  shape?: "bar" | "vertical" | "pie";
  segmented?: boolean;
}

/** Position inside an indicator's relative container, sharing its fill percentage. */
export function ProgressText({
  percentage,
  children,
  filledColor = "var(--background)",
  trackColor = "var(--foreground)",
  shape = "bar",
  segmented = false,
}: ProgressTextProps) {
  const fill = getProgressState({ value: percentage }).percentage;
  const trackClip = shape === "vertical" ? `inset(0 0 ${fill}% 0)` : `inset(0 0 0 ${fill}%)`;
  const fillClip = shape === "vertical" ? `inset(${100 - fill}% 0 0 0)` : `inset(0 ${100 - fill}% 0 0)`;
  return (
    <span
      className={`nw-progress-text${shape === "pie" ? " nw-progress-text--pie" : shape === "vertical" ? " nw-progress-text--vertical" : ""}${segmented ? " nw-progress-text--segmented" : ""}`}
      style={shape === "pie" ? { "--nw-progress-angle": `${fill * 3.6}deg` } as React.CSSProperties : undefined}
      aria-hidden="true"
    >
      <span style={{ color: trackColor, clipPath: segmented || shape === "pie" ? undefined : trackClip }}><span className="nw-progress-text-glyphs">{children}</span></span>
      <span className={segmented ? `nw-progress-segment-mask${shape === "pie" ? " nw-progress-segment-mask--radial" : shape === "vertical" ? " nw-progress-segment-mask--vertical" : ""}` : undefined}>
        <span className="nw-progress-text-fill" style={{ color: filledColor, clipPath: shape === "pie" ? undefined : fillClip }}><span className="nw-progress-text-glyphs">{children}</span></span>
      </span>
    </span>
  );
}
