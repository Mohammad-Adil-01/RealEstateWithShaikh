import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "700"], 
  variable: "--font-poppins", 
});
export const metadata = {
  title: "RealEstateWithShaikh",
  description: "A Place Where Customer is a Priority",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} h-full antialiased`}
    >
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
