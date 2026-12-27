const terrainPaths = Array.from(
  { length: 28 },
  (_, i) =>
    Array.from({ length: 71 }, (_, j) => {
      const x = j * 4;
      const y =
        151 +
        i * 3 -
        (75 - i * 2) * Math.exp(-(((x - 109 + i * 1.6) / 42) ** 2)) -
        (54 - i * 1.7) * Math.exp(-(((x - 218 - i) / 54) ** 2)) +
        9 * Math.sin(x / 23 + i * 0.22) +
        4 * Math.sin(x / 6 + i * 0.15) +
        2 * Math.cos(x * 0.6 + i * 0.28);
      return (j ? "L" : "M") + x + " " + y.toFixed(1);
    }).join("") + "V260H0Z",
);

export function Terrain() {
  return (
    <svg width="280" height="260" viewBox="0 0 280 260" fill="none">
      {terrainPaths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="#20120e"
          stroke="currentColor"
          strokeOpacity={1 - i / 28}
          strokeWidth=".9"
        />
      ))}
    </svg>
  );
}
