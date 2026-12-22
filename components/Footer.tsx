import Link from 'next/link';
import { MessageCircle, PhoneCall, ShieldCheck, Truck } from 'lucide-react';
import { SITE } from '@/lib/config';

export const Footer = () => (
  <footer className="mt-0 border-t border-white/10 bg-[#090d18] text-slate-300">
    <div className="border-b border-white/10 py-6">
      <div className="mx-auto grid max-w-6xl gap-5 px-4 sm:grid-cols-2 sm:px-6">
        <div className="flex items-center gap-4">
          <div className="shrink-0 rounded-xl bg-white/10 p-3 text-[#f5b335]"><Truck className="h-6 w-6" /></div>
          <div>
            <h5 className="text-sm font-semibold text-white">সারাদেশে ক্যাশ অন ডেলিভারি</h5>
            <p className="text-xs text-slate-400">হাতে পেয়ে বই দেখে নেওয়ার সুবিধা</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="shrink-0 rounded-xl bg-white/10 p-3 text-[#5fe8d6]"><ShieldCheck className="h-6 w-6" /></div>
          <div>
            <h5 className="text-sm font-semibold text-white">ভালো কাগজ ও পরিষ্কার ছাপা</h5>
            <p className="text-xs text-slate-400">শিশুর চোখের কথা ভেবে সাজানো পাতা</p>
          </div>
        </div>
      </div>
    </div>

    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-8 sm:px-6 md:flex-row">
      <div className="text-center md:text-left">
        <p className="font-brand text-2xl italic text-white">Concept Gain</p>
        <p className="mt-1 max-w-md text-xs text-slate-400">
          {SITE.name} থেকে শিশুদের জন্য অঙ্ক, ইংরেজি, বাংলা ও লজিকের বই।
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a href={`https://wa.me/${SITE.whatsappNumber}`} target="_blank" rel="noopener noreferrer"
           className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2.5 text-xs text-emerald-300 hover:bg-white/15">
          <PhoneCall className="h-4 w-4" /> WhatsApp: {SITE.whatsappDisplay}
        </a>
        <a href={SITE.messengerUrl} target="_blank" rel="noopener noreferrer"
           className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2.5 text-xs text-sky-300 hover:bg-white/15">
          <MessageCircle className="h-4 w-4" /> Messenger
        </a>
      </div>
    </div>

    <nav aria-label="ফুটার লিংক" className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 pb-8 text-xs text-slate-400">
      <Link href="/about" className="hover:text-white">আমাদের সম্পর্কে</Link>
      <Link href="/contact" className="hover:text-white">যোগাযোগ</Link>
      <Link href="/privacy-policy" className="hover:text-white">প্রাইভেসি পলিসি</Link>
      <Link href="/return-policy" className="hover:text-white">রিটার্ন পলিসি</Link>
    </nav>
    <div className="border-t border-white/5 bg-black/30 py-4 text-center text-xs text-slate-500">
      © 2026 {SITE.name}
    </div>
  </footer>
);
