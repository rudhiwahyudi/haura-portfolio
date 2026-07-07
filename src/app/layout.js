import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: "Haura Dzii Fadhlin Effendi | Professional Portfolio",
  description: "Portfolio profesional Haura Dzii Fadhlin Effendi, Mahasiswa Psikologi Universitas Teknologi Yogyakarta dengan peminatan Psikologi Industri dan Organisasi (PIO). Hubungi untuk kolaborasi di bidang Human Resources.",
  keywords: ["Haura Dzii Fadhlin Effendi", "Psikologi", "Human Resources", "PIO", "Universitas Teknologi Yogyakarta", "Portfolio"],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${inter.variable} scroll-smooth`}
    >
      <body className="bg-background text-foreground antialiased selection:bg-primary-light selection:text-primary-dark">
        {children}
      </body>
    </html>
  );
}
