import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#15161A",
          borderRadius: 40,
        }}
      >
        <svg viewBox="0 0 120 110" width="112" height="102" fill="none">
          <path d="M 8 104 L 60 42 L 112 104" stroke="#FFFFFF" strokeWidth={11} />
          <path
            d="M 26 46 L 60 6 L 94 46"
            stroke="#FFFFFF"
            strokeWidth={7}
            style={{ opacity: 0.45 }}
          />
        </svg>
      </div>
    ),
    {
      ...size,
    },
  );
}
