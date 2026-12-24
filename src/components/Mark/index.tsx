import type { ReactNode } from "react";
import styles from "./styles.module.css";

/** The five bars, with the website's geometry and gradients (landing lib/data.ts, components/Mark.tsx). */
const BARS = [
  { x: 0, w: 0.1705, h: 0.618, from: "242,103,97", to: "196,45,85" },
  { x: 0.2012, w: 0.1767, h: 0.821, from: "244,160,140", to: "180,88,120" },
  { x: 0.4055, w: 0.1905, h: 1, from: "167,131,207", to: "60,44,109" },
  { x: 0.6237, w: 0.1766, h: 0.821, from: "130,161,221", to: "33,73,141" },
  { x: 0.8295, w: 0.1705, h: 0.618, from: "69,105,214", to: "16,45,130" },
];
const ASPECT = 651 / 683;

export default function Mark({ height }: { height: number }): ReactNode {
  const width = height * ASPECT;
  return (
    <div className={styles.mark} style={{ width, height }} aria-hidden="true">
      {BARS.map((bar, i) => (
        <span
          key={bar.from}
          style={{
            left: width * bar.x,
            top: (height * (1 - bar.h)) / 2,
            width: width * bar.w,
            height: height * bar.h,
            borderRadius: width * bar.w * 0.31,
            background: `linear-gradient(180deg, rgb(${bar.from}), rgb(${bar.to}))`,
            animationDelay: `${0.05 + i * 0.08}s`,
          }}
        />
      ))}
    </div>
  );
}
