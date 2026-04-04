"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path ? "text-blue-500 border-b-2 border-blue-500" : "text-gray-400 hover:text-gray-200";

  return (
    <nav className="w-full bg-slate-900 border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-white hover:text-blue-400 transition">
          SentinelTrade AI
        </Link>
        
        <div className="flex gap-8">
          <Link href="/" className={`pb-2 transition ${isActive("/")}`}>
            Dashboard
          </Link>
          <Link href="/analytics" className={`pb-2 transition ${isActive("/analytics")}`}>
            Analytics
          </Link>
          <Link href="/portfolio" className={`pb-2 transition ${isActive("/portfolio")}`}>
            Portfolio
          </Link>
          <Link href="/settings" className={`pb-2 transition ${isActive("/settings")}`}>
            Settings
          </Link>
          <Link href="/about" className={`pb-2 transition ${isActive("/about")}`}>
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}
