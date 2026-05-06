import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SleepSync — Correlate Sleep with Work Performance',
  description: 'Connect your sleep tracking data with productivity tools to discover how sleep quality drives your work output. Personalized insights for remote workers and productivity enthusiasts.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="22dbef1f-178c-40a7-90e0-9d520ec30808"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
