import type React from "react"
import type { Metadata } from "next"
import { AuthProvider } from "@/contexts/auth-context"
import { Header } from "@/components/layout/header"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "CivicReport - Community Issue Reporting",
  description: "Report and track civic issues in your community",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans">
        <AuthProvider>
          <Suspense fallback={<div>Loading...</div>}>
            <Header />
            <main className="min-h-screen">{children}</main>
          </Suspense>
        </AuthProvider>
      </body>
    </html>
  )
}
