import Link from 'next/link';
import { Phone } from 'lucide-react';
import { SITE } from '@/lib/config';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BookBand, PriceTag } from '@/components/BookBand';
import { HeroBackground } from '@/components/HeroBackground';
import { books, completePackage, MATH_COUNTRIES } from '@/data/books';

const POINTS = [
  {
    title: 'Math & Activity',
    color: '#f5b335',
    lines: [
      <>
        <mark className="rounded bg-[#f5b335] px-1 py-0.5 font-semibold text-[#12253f]">{MATH_COUNTRIES.join(', ')}</mark> এসব দেশে যে পদ্ধতিতে ম্যাথ শেখানো হয়, এই বইয়ে সেই পদ্ধতিতেই ম্যাথ আছে।
      </>,
      <><mark className="rounded bg-[#f5b335] px-1 py-0.5 font-semibold text-[#12253f]">১,৫০০+ ম্যাথ সমস্যা</mark>, প্রতিটির সমাধানসহ।</>,
      <>৬০+ ব্রেন বুস্টিং অ্যাক্টিভিটি, যা বারবার প্র্যাকটিস করা যায়।</>,
    ],
  },
  {
    title: 'English & বাংলা',
    color: '#ff8a6b',
    lines: [
      <>ফোনিক্স ভিত্তিক ইংলিশ। বইটা শেষ করার পরে আপনার সন্তান অনর্গল ইংরেজিতে কথা বলতে পারবে।</>,
      <>সাথে বেসিক বাংলা।</>,
    ],
  },
  {
    title: 'Logic',
    color: '#5fe8d6',
    lines: [
      <>সংখ্যা ও বর্ণভিত্তিক বিভিন্ন ধরনের প্যাটার্ন, আর সেই প্যাটার্নগুলোর প্র্যাকটিস।</>,
      <>লজিক ও এনকোডিংয়ের ধাঁধা।</>,
    ],
  },
];

const tilt = ['-rotate-[7deg] translate-y-2', 'z-10 scale-105', 'rotate-[7deg] translate-y-2'];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0d1220] text-white">
      <Navbar />
      <main>
        {/* হিরো */}
        <section className="relative overflow-hidden">
          <HeroBackground />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 sm:pt-16 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="font-brand text-xl italic text-[#f5b335]">Concept Gain</p>
              <h1 className="mt-2 text-3xl font-bold leading-[1.3] sm:text-5xl">
                আপনার বাচ্চার{' '}
                <mark className="rounded bg-[#f5b335] px-2 py-0.5 text-[#12253f]">ব্রেন ডেভেলপমেন্টের</mark>{' '}
                জন্য ব্রেন জিম ও ব্রেন বুস্টের বইগুলো কেন জরুরি
              </h1>
              <ul className="mt-6 max-w-xl space-y-4">
                {POINTS.map((pt) => (
                  <li key={pt.title} className="rounded-xl border-l-4 bg-white/[0.06] py-3 pl-4 pr-3 backdrop-blur-sm" style={{ borderColor: pt.color }}>
                    <p className="font-round text-lg font-semibold" style={{ color: pt.color }}>{pt.title}</p>
                    <div className="mt-1 space-y-1.5 text-[15px] leading-relaxed text-white/90">
                      {pt.lines.map((l, i) => <p key={i}>{l}</p>)}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="#books" className="rounded-xl bg-[#f5b335] px-6 py-3.5 text-base font-semibold text-[#12253f] hover:bg-[#ffc556]">
                  বইগুলো দেখুন
                </Link>
                <Link href="/order?product=complete-package" className="rounded-xl border-2 border-white/30 px-6 py-3.5 text-base font-semibold hover:bg-white/10">
                  তিনটি একসাথে নিন
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-center pb-6 pt-2" aria-label="তিনটি বইয়ের কভার">
              {books.map((b, i) => (
                <Link
                  key={b.id}
                  href={`/books/${b.id}`}
                  className={`${tilt[i]} -ml-6 w-[30vw] max-w-[170px] shrink-0 transition-transform duration-300 first:ml-0 hover:z-10 hover:-translate-y-3 sm:-ml-8 sm:max-w-[210px]`}
                >
                  <img src={b.cover} alt={b.title} className="w-full rounded shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)] ring-1 ring-white/25" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* বইয়ের ব্যান্ড */}
        <div id="books" className="scroll-mt-14">
          {books.map((b, i) => (
            <BookBand key={b.id} book={b} flip={i % 2 === 1} index={i} />
          ))}
        </div>

        {/* ভোকাবুলারি শিখি */}
        <section className="relative overflow-hidden bg-[#1f3a5f]">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 px-4 py-14 text-center sm:px-6">
            <p className="font-brand text-lg italic text-[#f5b335]">Concept Gain</p>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
              ভোকাবুলারি শিখি, <mark className="rounded bg-[#f5b335] px-2 py-0.5 text-[#12253f]">গল্পে গল্পে</mark>
            </h2>
            <p className="max-w-xl text-white/80">
              Barron&apos;s, Word Smart, Master Vocabulary, ইডিয়ম ও ফ্রেজ আর One Word Substitution, সব একটি বইয়ে। মোট ২৮০০ ভোকাবুলারি আর ৭০০ ইডিয়ম ও ফ্রেজ, গল্পের ভেতরে।
            </p>
            <Link href="/vocabulary" className="rounded-xl bg-[#f5b335] px-7 py-3.5 text-base font-semibold text-[#12253f] hover:bg-[#ffc556]">
              বইটি দেখুন
            </Link>
          </div>
        </section>

        {/* প্যাকেজ */}
        <section className="bg-[#f6f7fb] text-[#0d1220]">
          <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-20">
            <h2 className="text-3xl font-bold sm:text-4xl">তিনটি বই একসাথে অর্ডার করুন</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-600">
              ব্রেন জিম পার্ট ১, পার্ট ২ আর ব্রেন বুস্ট, তিনটি বই একসাথে। বই আলাদা করে নয়, অর্ডার করলে তিনটিই একসাথে পাবেন।
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              {books.map((b) => (
                <img key={b.id} src={b.cover} alt="" className="w-16 rounded shadow-md sm:w-24" />
              ))}
            </div>
            <div className="mt-6 flex flex-col items-center gap-4">
              <PriceTag book={completePackage} />
              <Link href="/order?product=complete-package" className="rounded-xl bg-[#12253f] px-7 py-3.5 text-base font-semibold text-white hover:bg-[#1c3558]">
                প্যাকেজটি অর্ডার করুন
              </Link>
              <div className="mt-2 flex flex-col items-center gap-2">
                <p className="text-sm text-slate-600">অথবা সরাসরি কল করুন</p>
                <a
                  href={`tel:${SITE.phoneTel}`}
                  className="inline-flex items-center gap-2.5 rounded-xl border-2 border-[#12253f] px-5 py-3 font-round text-xl font-semibold text-[#12253f] transition hover:bg-[#12253f] hover:text-white active:scale-[0.98] sm:text-2xl"
                >
                  <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
                  {SITE.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* কীভাবে কিনবেন, এটি সত্যিই একটি ক্রম */}
        <section className="bg-[#0d1220]">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
            <h2 className="text-2xl font-bold sm:text-3xl">কীভাবে কিনবেন</h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                ['১', 'নমুনা পড়ুন', 'বইয়ের পেজে গিয়ে নমুনা পাতাগুলো দেখুন।'],
                ['২', 'অর্ডার ফর্ম পূরণ করুন', 'ঠিকানা, ডেলিভারি আর পেমেন্ট পদ্ধতি বেছে নিন।'],
                ['৩', 'বই হাতে পান', 'ক্যাশ অন ডেলিভারি, বিকাশ বা রকেট, যেটা সুবিধা।'],
              ].map(([n, t, d]) => (
                <li key={n} className="rounded-xl bg-white/[0.06] p-5">
                  <span className="font-round text-2xl text-[#f5b335]">{n}</span>
                  <h3 className="mt-1 font-semibold">{t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
