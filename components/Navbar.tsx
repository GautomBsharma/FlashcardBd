import Link from 'next/link';
import { PhoneCall, ShoppingBag } from 'lucide-react';
import { SITE } from '@/lib/config';

export const Navbar = () => (
  <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0d1220]/85 backdrop-blur-md">
    <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
      <Link href="/" className="flex min-w-0 items-baseline gap-2">
        <span className="font-brand text-xl italic text-white sm:text-2xl">Flashcardbd.com</span>
        
      </Link>

      <nav className="flex shrink-0 items-center gap-1.5 sm:gap-3">
        <Link href="/#books" className="hidden px-3 py-2 text-sm text-white/80 hover:text-white sm:inline">
          বইসমূহ
        </Link>
        <a
          href={`https://wa.me/${SITE.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="inline-flex items-center gap-1.5 rounded-lg p-2 text-sm text-emerald-300 hover:bg-white/10 sm:px-3"
        >
          <PhoneCall className="h-4 w-4" />
          <span className="hidden md:inline">WhatsApp</span>
        </a>
        <Link
          href="/order"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#f5b335] px-3.5 py-2 text-sm font-semibold text-[#12253f] hover:bg-[#ffc556]"
        >
          <ShoppingBag className="h-4 w-4" />
          অর্ডার করুন
        </Link>
      </nav>
    </div>
  </header>
);
