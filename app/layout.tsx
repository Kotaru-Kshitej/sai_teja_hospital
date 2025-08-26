import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { MedicalChatbot } from "@/components/medical-chatbot"

export const metadata: Metadata = {
  title: "Sai Teja Hospitals - 24x7 Healthcare in Miyapur, Hyderabad",
  description:
    "Quality healthcare services 24x7 in Miyapur, Hyderabad. Specializing in Pediatrics, General Medicine, Orthopedics, and Emergency Care. Book appointments online.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
        <MedicalChatbot />
      </body>
    </html>
  )
}
