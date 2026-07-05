import type { Metadata } from "next";
import { Noto_Sans_Tamil, Inter } from "next/font/google";
import "./globals.css";

const notoSansTamil = Noto_Sans_Tamil({
  variable: "--font-noto-sans-tamil",
  subsets: ["tamil"],
  weight: ["400", "600", "700", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: "Thamizhar Uppu - தமிழர் உப்பு | Natural Salt from Aarumuganeri",
  description:
    "தமிழர் உப்பு - இயற்கை முறையில் தயாரிக்கப்பட்ட தூய உப்பு. Farmer-direct salt sales by Sivaramalingam from Aarumuganeri, Tamil Nadu. Contact: 99465 89434.",
  keywords: [
    "Thamizhar Uppu",
    "தமிழர் உப்பு",
    "natural salt",
    "sea salt",
    "Aarumuganeri",
    "Tamil Nadu salt",
    "Sivaramalingam",
  ],
  openGraph: {
    title: "Thamizhar Uppu - தமிழர் உப்பு",
    description: "Natural salt directly from the farmer at Aarumuganeri, Tamil Nadu.",
    type: "website",
    locale: "ta_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ta"
      className={`${notoSansTamil.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
