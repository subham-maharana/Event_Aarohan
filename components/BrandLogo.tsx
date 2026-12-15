export function BrandLogo({
  width,
  height,
  stroke = "#FFFFFF",
  secondaryOpacity = 0.4,
}: {
  width: number;
  height: number;
  stroke?: string;
  secondaryOpacity?: number;
}) {
  return (
    <svg viewBox="0 0 120 110" width={width} height={height} fill="none" aria-hidden="true">
      <path d="M 8 104 L 60 42 L 112 104" stroke={stroke} strokeWidth={11} />
      <path
        d="M 26 46 L 60 6 L 94 46"
        stroke={stroke}
        strokeWidth={7}
        style={{ opacity: secondaryOpacity }}
      />
    </svg>
  );
}
