import './globals.css'

export const metadata = {
  title: 'SourceSmart - Intelligent Procurement Platform',
  description: 'Transform your procurement with intelligent supplier discovery, real-time market insights, and automated sourcing workflows.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}

