import { Noto_Sans_Bengali } from "next/font/google";
import "../globals.css";

const notoSansBengali = Noto_Sans_Bengali({
  weight: ["400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
  variable: "--font-bengali",
  display: "swap",
});

export default function BanglaRootLayout({ children }) {
  return (
    <html lang="bn" className={`${notoSansBengali.variable} antialiased`}>
      <body className="min-h-screen flex flex-col bg-white text-[#2C3748]">
        {children}
      </body>
    </html>
  );
}
