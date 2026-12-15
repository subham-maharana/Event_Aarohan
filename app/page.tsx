import { headers } from "next/headers";
import { RacePrepApp, type ViewerGeo } from "@/components/RacePrepApp";

export default async function HomePage() {
  const reqHeaders = await headers();
  const city =
    reqHeaders.get("x-vercel-ip-city") ||
    reqHeaders.get("cf-ipcity") ||
    null;
  const latRaw =
    reqHeaders.get("x-vercel-ip-latitude") ||
    reqHeaders.get("cf-iplatitude");
  const lonRaw =
    reqHeaders.get("x-vercel-ip-longitude") ||
    reqHeaders.get("cf-iplongitude");

  const lat = latRaw ? Number.parseFloat(latRaw) : NaN;
  const lon = lonRaw ? Number.parseFloat(lonRaw) : NaN;

  const initialViewerGeo: ViewerGeo | undefined =
    city || (Number.isFinite(lat) && Number.isFinite(lon))
      ? {
          city,
          coordinates: Number.isFinite(lat) && Number.isFinite(lon) ? [lat, lon] : null,
        }
      : undefined;

  return <RacePrepApp initialViewerGeo={initialViewerGeo} />;
}
