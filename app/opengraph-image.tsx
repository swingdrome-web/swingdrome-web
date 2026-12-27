import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Image metadata
export const alt = "Logo de Swingdrome";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const logo = await readFile(join(process.cwd(), "public/logo-negative.png"));
const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

// Image generation
export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#111111", // same as --color-ink
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <img src={logoSrc} alt="" width={393} height={400} />
    </div>,
    { ...size },
  );
}
