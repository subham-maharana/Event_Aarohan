import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Race Prep · HYROX sims in India & London | ΛΛROHΛN",
  description:
    "Find HYROX simulation sessions, official races and training gyms. Compare dates, venues and prices before booking directly with the organiser.",
  openGraph: {
    title: "Race Prep · HYROX sims in India & London | ΛΛROHΛN",
    description:
      "Find HYROX simulation sessions, official races and training gyms. Compare dates, venues and prices before booking directly with the organiser.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Race Prep · HYROX sims in India & London | ΛΛROHΛN",
    description:
      "Find HYROX simulation sessions, official races and training gyms. Compare dates, venues and prices before booking directly with the organiser.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#15161A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Rubik:wght@400;500;600;700&display=optional"
        />
      </head>
      <body>
        {children}
        <Toaster
          position="bottom-center"
          offset={20}
          mobileOffset={{
            bottom: "calc(16px + env(safe-area-inset-bottom, 0px))",
            left: "16px",
            right: "16px",
          }}
          toastOptions={{
            duration: 2800,
            style: {
              fontFamily: "var(--font-sans)",
              borderRadius: "14px",
              zIndex: 999,
            },
          }}
        />
      </body>
    </html>
  );
}
