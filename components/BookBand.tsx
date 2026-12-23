import Link from 'next/link';
import React from 'react';
import { Check, ImageIcon } from 'lucide-react';
import type { Book, Orderable } from '@/data/books';
import { formatBDT } from '@/lib/format';
import { PdfModal } from '@/components/PdfModal';

/** লেখার নির্দিষ্ট অংশ মার্কার-কলমে হাইলাইট করে */
export function Marked({ text, marks = [], color, ink }: { text: string; marks?: string[]; color: string; ink: string }) {
  const hit = marks.find((m) => text.includes(m));
  if (!hit) return <>{text}</>;
  const [a, b] = text.split(hit);
  return (
    <>
      {a}
      <mark className="rounded px-1 py-0.5 font-semibold" style={{ background: color, color: ink }}>{hit}</mark>
      {b}
    </>
  );
}

/** বইয়ের বিশেষ পদ্ধতির হাইলাইট বাক্স, দেশগুলোর নামসহ */
export function Callout({ book }: { book: Book }) {
  if (!book.highlight) return null;
  return (
    <div className="rounded-xl p-4 sm:p-5" style={{ background: book.accent, color: book.bg }}>
      <p className="text-lg font-bold">{book.highlight.title}</p>
      <p className="mt-1 text-[15px] leading-relaxed">{book.highlight.text}</p>
      {book.highlight.countries && (
        <div className="mt-3 flex flex-wrap gap-2">
          {book.highlight.countries.map((c) => (
            <span key={c} className="rounded-full px-3 py-1 text-sm font-bold text-white" style={{ background: book.bg }}>{c}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export function Stats({ book }: { book: Book }) {
  if (!book.stats) return null;
  return (
    <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
      {book.stats.map((x) => (
        <div key={x.label} className="rounded-xl border-2 bg-white p-3 text-center sm:p-4" style={{ borderColor: book.bg }}>
          <p className="font-round text-2xl font-semibold leading-none sm:text-3xl" style={{ color: book.bg }}>{x.big}</p>
          <p className="mt-1.5 text-[13px] font-bold leading-tight sm:text-sm">{x.label}</p>
          <p className="mt-1 text-[11px] leading-tight text-slate-500 sm:text-xs">{x.sub}</p>
        </div>
      ))}
    </div>
  );
}

export function PriceTag({ book }: { book: Orderable }) {
  return (
    <p className="flex items-baseline gap-2">
      <span className="font-round text-4xl font-semibold" style={{ color: book.bg }}>{formatBDT(book.price)}</span>
      {book.originalPrice && book.originalPrice > book.price && (
        <>
          <span className="text-sm text-slate-500 line-through">{formatBDT(book.originalPrice)}</span>
          <span className="rounded-full px-2.5 py-0.5 text-xs font-bold" style={{ background: book.accent, color: book.bg }}>অফার প্রাইস</span>
        </>
      )}
    </p>
  );
}

/** চাপলে পপ-আপে পিডিএফ খোলে, ফোনে ও কম্পিউটারে একইভাবে */
export function SampleButton({ book }: { book: Book }) {
  return <PdfModal title={book.title} pdf={book.sample} bg={book.bg} accent={book.accent} />;
}

/** বইয়ের ভেতরে কী আছে, তা দেখানোর ৩টি পাতার ছবি পাশাপাশি */
export function HintStrip({ book }: { book: Book }) {
  const pages = [0, 1, 2].map((i) => book.previews?.[i]);
  return (
    <div>
      <p className="mb-3 text-sm font-bold uppercase tracking-wide opacity-70">{book.hintLabel ?? 'বইয়ের ভেতরে যা আছে'}</p>
      <div className="mx-auto grid max-w-sm grid-cols-1 gap-5 sm:max-w-none sm:grid-cols-3 sm:gap-6">
        {pages.map((src, i) => (
          <figure key={i} className="m-0">
            <div className="aspect-[0.707] overflow-hidden rounded-lg bg-white shadow-[0_18px_34px_-16px_rgba(10,15,30,0.5)] ring-1 ring-black/10">
              {src ? (
                <img src={src} alt={`${book.title}, ভেতরের পাতা ${i + 1}`} className="h-full w-full object-cover" loading="lazy" />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 border-2 border-dashed border-slate-300 p-2 text-center text-slate-400">
                  <ImageIcon className="h-6 w-6" />
                  <span className="text-[11px] leading-tight">ভেতরের পাতা {i + 1}</span>
                </div>
              )}
            </div>
          </figure>
        ))}
      </div>
    </div>
  );
}

/** বইয়ের শিরোনাম ও পরিচিতি, কভার ছাড়া */
export function BookHeading({ book, as: Tag = 'h2' }: { book: Book; as?: 'h1' | 'h2' }) {
  return (
    <div>
      <span className="inline-block rounded-full px-3 py-1 text-sm font-semibold text-white" style={{ background: book.bg }}>{book.level}</span>
      <Tag className="mt-3 font-round text-3xl font-semibold leading-tight sm:text-5xl">{book.title}</Tag>
      <p className="mt-1 text-lg font-medium opacity-80">{book.bn}, {book.tagline}</p>
    </div>
  );
}

/** শিরোনামের নিচের বিবরণ: বিশেষ হাইলাইট, কার্ড, ফিচার */
export function BookDetails({ book, children }: { book: Book; children?: React.ReactNode }) {
  const side = book.highlight || book.stats;
  return (
    <div className={`grid gap-8 ${side ? 'lg:grid-cols-2' : 'max-w-3xl'}`}>
      <div>
        <p className="leading-relaxed text-slate-700">{book.description}</p>
        <ul className="mt-5 space-y-2.5">
          {book.features.map((f) => (
            <li key={f} className="flex gap-2.5 text-[15px] leading-snug text-slate-800">
              <Check className="mt-0.5 h-4 w-4 shrink-0" />
              <span><Marked text={f} marks={book.marks} color={book.accent} ink={book.bg} /></span>
            </li>
          ))}
        </ul>
        {children && <div className="mt-7">{children}</div>}
      </div>
      {side && (
        <div className="space-y-4">
          <Callout book={book} />
          <Stats book={book} />
        </div>
      )}
    </div>
  );
}

/** হোমপেজে প্রতিটি বইয়ের ব্যান্ড: শিরোনাম, তারপর সরাসরি ৩টি ভেতরের পাতা, তারপর বিবরণ */
export function BookBand({ book, index }: { book: Book; flip?: boolean; index: number }) {
  return (
    <section id={book.id} className="relative scroll-mt-14 overflow-hidden" style={{ background: book.tint, color: book.bg }}>
      <span
        className="pointer-events-none absolute -top-6 right-2 select-none font-round text-[9rem] font-semibold leading-none opacity-[0.07] sm:text-[14rem]"
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="relative mx-auto max-w-6xl space-y-9 px-4 py-14 sm:px-6 sm:py-20">
        <BookHeading book={book} />
        <HintStrip book={book} />
        <div className="flex justify-center"><SampleButton book={book} /></div>
        <BookDetails book={book} />
        {book.price != null && (
          <div className="flex flex-col items-start gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:flex-row sm:items-center sm:justify-between">
            <PriceTag book={book as Orderable} />
            <Link href={`/order?product=${book.id}`} className="rounded-xl px-7 py-3.5 text-base font-semibold text-white transition hover:opacity-90 active:scale-[0.98]" style={{ background: book.bg }}>
              অর্ডার করুন
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
