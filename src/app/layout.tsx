// app/layout.tsx
import "../styles/globals.css";
import "../styles/layout.css";
import "../styles/card.css"; 
import "../styles/filterselect.css";
import "../styles/infinitelist.css";
import "../styles/searchbar.css";
import "../styles/page.css";
import "../styles/createpage.css"; 
import Providers from "./providers";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { 
  Home, 
  Compass, 
  PlusCircle, 
  User 
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Explore Gallery",
  description: "Trang khám phá ảnh và thiết kế – Next.js + React Query",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={`${inter.className} layout-container dark-transition bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100`}>
        <Providers>
          <header className="header sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 border-gray-200 dark:border-gray-800">
            <div className="header-content max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
              <Link 
                href="/" 
                className="flex items-center gap-2 text-xl font-bold hover:opacity-80 transition-opacity"
              >
                <Home size={24} className="text-blue-600" />
                <span>Trang Chủ</span>
              </Link>

              <nav className="nav-links">
                
                <Link 
                  href="/create" 
                  className="nav-link flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <PlusCircle size={18} />
                  <span>Thêm Hình Ảnh</span>
                </Link>
              </nav>
            </div>
          </header>

          <main className="main-content">
            {children}
          </main>

          <footer className="footer border-gray-200 dark:border-gray-800 text-center py-4 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center justify-center gap-2">
              <User size={16} />
              <span>
                <p>Nguyễn Văn Huy</p>
                <p>Gmail: huy120703@gmail.com</p>
                <p>SDT: 0869987445</p>
              </span>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}