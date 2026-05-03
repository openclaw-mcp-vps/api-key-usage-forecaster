import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "API Key Usage Forecaster — Predict API costs before they spike",
  description: "Analyzes API usage patterns to predict monthly costs and alert on anomalies. Built for indie hackers and small dev teams."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3a29aa97-7e7b-4944-b195-6f249ec22c5f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
