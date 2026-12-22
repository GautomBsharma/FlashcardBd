import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between">
      <div>
        <Navbar />
        {children}
      </div>
      <Footer />
    </div>
  );
}

/** পলিসি/অ্যাবাউট টাইপ লেখাভিত্তিক পেজের কাঠামো */
export function DocPage({
  title,
  intro,
  updated,
  plainLinks = false,
  children,
}: {
  title: string;
  intro?: string;
  updated?: string;
  plainLinks?: boolean;
  children: React.ReactNode;
}) {
  return (
    <PageShell>
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">{title}</h1>
        {intro && <p className="mt-3 text-base text-slate-600 leading-relaxed">{intro}</p>}
        {updated && <p className="mt-2 text-xs text-slate-400">সর্বশেষ হালনাগাদ: {updated}</p>}
        <article
          className={`mt-8 text-slate-700 leading-relaxed
            [&_h2]:text-lg [&_h2]:sm:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:mt-9 [&_h2]:mb-2
            [&_p]:mt-3
            [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mt-1.5
            [&_strong]:text-slate-900
            ${plainLinks ? '' : '[&_a]:text-[#12253f] [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-black'}`}
        >
          {children}
        </article>
      </main>
    </PageShell>
  );
}
