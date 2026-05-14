import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LinkedIn Outreach Compliance Checker',
  description: 'Check LinkedIn messages for spam compliance before sending. AI-powered violation detection and compliant alternative suggestions for sales teams and recruiters.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9bf867b4-017a-44c6-9bac-c8e92ad794b6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
