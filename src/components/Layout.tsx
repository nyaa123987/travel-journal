import Link from "next/link";
import { useRouter } from "next/router";
import { Bell, User, Search, Plus } from "lucide-react";
import { satoshi } from '@/components/fonts';

const pages = ["/", "/glimpses", "/stream"];

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const currentIndex = pages.indexOf(router.pathname);

  const goNext = () => {
    if (currentIndex < pages.length - 1) {
      router.push(pages[currentIndex + 1]);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      router.push(pages[currentIndex - 1]);
    }
  };

  return (
    <div className="flex justify-center h-screen w-screen bg-[#F4E1D2] overflow-hidden relative">
      {/* Navbar */}
      <nav className={`absolute top-4 w-7/8 transform flex justify-center gap-40 text-white bg-[#4C9A8C]/72 px-4 py-2 shadow-md ${satoshi.className}`}>
        <div className="flex gap-10">
            <Link href="/">Home</Link>
            <Link href="/journal">Dashboard</Link>
        </div>
        <div className="flex gap-15">
            <button className="flex items-center gap-2 hover:underline">
                <Search className="w-6 h-6" /> Search
            </button>
        </div>
        <div>
          <Link href="/community">Community</Link>
        </div>
        <div className="flex gap-10">
            <Bell className="w-5 h-5 cursor-pointer" />
            <User className="w-5 h-5 cursor-pointer" />
        </div>
      </nav>

      {/* Page Content */}
      <div className="h-full w-7/8 flex items-center justify-center">{children}</div>

      {/* Left Arrow */}
      {currentIndex > 0 && (
        <button
          onClick={goPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-transparent text-4xl bounce-x-reverse"
        >
          ⟵
        </button>
      )}

      {/* Right Arrow */}
      {currentIndex < pages.length - 1 && (
        <button
          onClick={goNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-transparent text-4xl bounce-x"
        >
          ⟶
        </button>
      )}
    </div>
  );
}
