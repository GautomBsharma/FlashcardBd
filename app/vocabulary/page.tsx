import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, MessageCircle } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HeroBackground } from '@/components/HeroBackground';
import { BookBand } from '@/components/BookBand';
import { vocabBook } from '@/data/vocab';
import { SITE } from '@/lib/config';

export const metadata: Metadata = {
  title: 'গল্পে গল্পে ভোকাবুলারি: ২৮০০ শব্দ, ৭০০ ইডিয়ম ও ফ্রেজ',
  description:
    "Barron's, Word Smart, Master Vocabulary, ইডিয়ম ও ফ্রেজ আর One Word Substitution, সব একটি বইয়ে, গল্পে গল্পে। আগে নমুনা পড়ে দেখুন, তারপর অর্ডার করুন।",
  alternates: { canonical: '/vocabulary' },
};

const STEPS = [
  ['১', 'গল্প পড়ুন', 'বাংলা গল্পের ভেতরে শব্দগুলো স্বাভাবিকভাবে বসানো আছে।'],
  ['২', 'শব্দ চিনুন', 'গল্পের শেষে শব্দ, উচ্চারণ আর বাংলা অর্থের তালিকা মিলিয়ে নিন।'],
  ['৩', 'আবার পড়ুন', 'একই শব্দ আবার গল্পে দেখলে মনে বসে যায়।'],
];

export default function VocabularyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0d1220] text-white">
      <Navbar />
      <main>
        <section className="relative overflow-hidden">
          <HeroBackground />
          <div className="relative mx-auto max-w-5xl px-4 pb-14 pt-12 text-center sm:px-6 sm:pt-20">
            <p className="font-brand text-xl italic text-[#f5b335]">Concept Gain</p>
            <h1 className="mt-2 text-4xl font-bold leading-[1.25] sm:text-6xl">
              <mark className="rounded bg-[#f5b335] px-2 py-0.5 text-[#12253f]">গল্পে গল্পে</mark> ভোকাবুলারি
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/80">
              শব্দ মুখস্থ নয়, গল্পের ভেতরে শব্দ। আগে নমুনা পড়ে দেখুন, তারপর ঠিক করুন।
            </p>

            <div className="mx-auto mt-8 grid max-w-2xl grid-cols-3 gap-3">
              {[
                ['২৮০০', 'ভোকাবুলারি'],
                ['৭০০', 'ইডিয়ম ও ফ্রেজ'],
                ['১টি', 'বইয়ে সব'],
              ].map(([big, label]) => (
                <div key={label} className="rounded-xl bg-white/[0.08] p-3 backdrop-blur-sm sm:p-5">
                  <p className="font-round text-2xl font-semibold text-[#f5b335] sm:text-4xl">{big}</p>
                  <p className="mt-1 text-xs text-white/80 sm:text-sm">{label}</p>
                </div>
              ))}
            </div>

          </div>
        </section>

        <section className="bg-[#f6f7fb] text-[#12253f]">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-bold sm:text-3xl">গল্পে গল্পে শেখা কীভাবে কাজ করে</h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-3">
              {STEPS.map(([n, t, d]) => (
                <li key={n} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                  <span className="font-round text-2xl text-[#f5b335]">{n}</span>
                  <h3 className="mt-1 font-semibold">{t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <BookBand book={vocabBook} index={0} />

        <section className="relative overflow-hidden bg-[#12253f]">
          <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6">
            <h2 className="text-2xl font-bold sm:text-3xl">প্রশ্ন থাকলে সরাসরি জানান</h2>
            <p className="mt-2 text-white/75">কল করুন বা WhatsApp-এ মেসেজ দিন।</p>
            <a
              href={`tel:${SITE.phoneTel}`}
              className="mx-auto mt-6 inline-flex items-center gap-3 rounded-2xl bg-[#f5b335] px-6 py-4 font-round text-2xl font-semibold text-[#12253f] shadow-lg transition hover:bg-[#ffc556] active:scale-[0.98] sm:text-3xl"
            >
              <Phone className="h-6 w-6" /> {SITE.phoneDisplay}
            </a>
            <p className="mt-4">
              <a href={`https://wa.me/${SITE.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-emerald-200">
                <MessageCircle className="h-4 w-4" /> WhatsApp-এ মেসেজ দিন
              </a>
            </p>
            <p className="mt-6 text-sm text-white/60">
              Brain Gym ও Brain Boost বইগুলো দেখতে <Link href="/" className="underline">হোমপেজে যান</Link>।
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
