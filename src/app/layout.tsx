import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Giri Satya Karuna Kumari Adabala | Lead Software Engineer",
  description:
    "7.8 years of Java microservices expertise. Lead Software Engineer at Virtusa (GeoMaps/Google Earth). Ex-HPE OpsRamp Cloud Developer — Patch & Alert Management. AWS Certified Developer + Cloud Practitioner.",
  keywords: [
    "Giri Satya Karuna Kumari Adabala",
    "Lead Software Engineer",
    "Java",
    "Spring Boot",
    "Microservices",
    "HPE OpsRamp",
    "Virtusa",
    "AWS",
    "Kafka",
    "Elasticsearch",
    "Hyderabad",
    "IntelliForge AI",
  ],
  authors: [
    {
      name: "Giri Satya Karuna Kumari Adabala",
      url: "https://www.linkedin.com/in/giri-satya-karuna-kumari-adabala-5a519b138/",
    },
  ],
  openGraph: {
    title: "Giri Satya Karuna Kumari Adabala | Lead Software Engineer",
    description:
      "7.8 years Java microservices · HPE OpsRamp · Virtusa GeoMaps · AWS Certified. Hyderabad.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Giri Satya Karuna Kumari Adabala | Lead Software Engineer",
    description:
      "7.8 yrs Java · HPE OpsRamp · Virtusa · AWS Certified Developer + Cloud Practitioner.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.className} antialiased`}
        style={{ backgroundColor: "#030014", color: "#e2e8f0" }}
      >
        {children}
      </body>
    </html>
  );
}
