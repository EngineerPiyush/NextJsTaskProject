import "./globals.css";
import Header from "../components/layout/Header";

export const metadata = { title: "TANN TRIM - PLP", description: "PLP" };
export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0B0B0B] text-white">
        <Header />
        <main className="container mx-auto px-4 overflow-x-hidden">{children}</main>
        <footer className="w-full border-t border-white/10 mt-16">
          <div className="container mx-auto px-4 py-10 text-center text-xs text-white/50">© {new Date().getFullYear()} TANN TRIM — Task UI with NextJs</div>
        </footer>
      </body>
    </html>
  );
}
