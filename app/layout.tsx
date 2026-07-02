import "./globals.css";
import { Poppins } from "next/font/google";
import ScrollProgress from "@/components/ScrollProgress";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Happy Birthday Areeba❤️",
  description: "A birthday surprise website made with love.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Happy Birthday Areeba ❤️",
    description: "A special birthday surprise.",
    images: ["/images/cover.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <ScrollProgress/>
        {children}
      </body>
    </html>
  );
}