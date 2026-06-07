import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReplyForge — AI cold emails that get replies",
  description:
    "ReplyForge writes personalized cold emails and follow-up sequences in seconds. Book more meetings with AI-powered outreach that sounds human.",
  keywords: [
    "cold email",
    "AI sales emails",
    "outbound",
    "sales outreach",
    "email sequences",
    "SDR tools",
  ],
  openGraph: {
    title: "ReplyForge — AI cold emails that get replies",
    description:
      "Personalized cold emails and follow-up sequences in seconds. Book more meetings with outreach that sounds human.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
