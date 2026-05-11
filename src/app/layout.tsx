import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stacey Kipruto — Data Analyst & BI Specialist",
  description:
    "Portfolio of Stacey Kipruto — Data Analyst and BI Specialist with experience in Power BI, SQL, Python, and BigQuery across banking, agriculture, and telecom.",
  authors: [{ name: "Stacey Kipruto" }],
  openGraph: {
    title: "Stacey Kipruto — Data Analyst & BI Specialist",
    description: "Turning complex datasets into actionable insights.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
