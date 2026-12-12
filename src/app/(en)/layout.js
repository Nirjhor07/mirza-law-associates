import { Libre_Baskerville, Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export default function EnglishRootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${libreBaskerville.variable} ${plusJakartaSans.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#2C3748]">
        {children}
      </body>
    </html>
  );
}
