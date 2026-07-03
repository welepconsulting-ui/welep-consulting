import type { Metadata, Viewport } from "next"
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google"
import type { ReactNode } from "react"
import "./globals.css"

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Welep Consulting — Borderless Enterprise Mobility",
  description:
    "Premium strategic mobility agency. Corporate relocation, fast-track visa sponsorship, and sovereign tax structuring across Europe's most profitable jurisdictions — Malta, Spain, and Slovakia.",
  keywords: [
    "relocation",
    "Malta work visa",
    "European mobility",
    "corporate relocation",
    "Golden Visa",
    "Schengen work permit",
  ],
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: "#02040A",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${spaceGrotesk.variable} bg-background`}>
      <body>{children}</body>
    </html>
  )
}
