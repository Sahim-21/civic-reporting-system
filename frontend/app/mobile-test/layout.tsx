import type React from "react"
export default function MobileTestLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>CivicReport Mobile</title>
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
