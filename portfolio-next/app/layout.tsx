import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const title = "Mohamed Afzan | Cybersecurity Portfolio";
const description =
  "Computer Engineering undergraduate at the University of Jaffna and web application penetration tester. Projects, CTF experience, skills and certifications.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Mohamed Afzan" }],
  keywords: [
    "cybersecurity",
    "web application penetration testing",
    "OWASP Top 10",
    "CTF",
    "Mohamed Afzan",
  ],
  openGraph: {
    title,
    description,
    type: "website",
  },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: "#0a0e14",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text">
        {children}
      </body>
    </html>
  );
}
