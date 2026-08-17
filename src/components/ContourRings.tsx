/** 嵌套等压线/等高线纹样：同一形变套在多层半径上，避免正圆。 */

function ringPath(cx: number, cy: number, r: number, steps = 72) {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const warp =
      Math.sin(t * 2.0 + 0.35) * 0.11 +
      Math.sin(t * 3.2 + 1.45) * 0.07 +
      Math.sin(t * 5.1 + 0.62) * 0.035 +
      Math.sin(t + 2.15) * 0.05;
    const rr = r * (1 + warp);
    const x = cx + Math.cos(t) * rr;
    const y = cy + Math.sin(t) * rr;
    pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `${pts.join(" ")} Z`;
}

export default function ContourRings({
  viewBox,
  cx,
  cy,
  radii,
  className = "",
  stroke = "#8cb4e7",
  strokeWidth = 1,
}: {
  viewBox: string;
  cx: number;
  cy: number;
  radii: number[];
  className?: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  return (
    <svg viewBox={viewBox} aria-hidden className={className}>
      {radii.map((r) => (
        <path
          key={r}
          d={ringPath(cx, cy, r)}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
