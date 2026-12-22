import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { getOrderable as getProduct } from '@/data/books';
import { SITE, getDelivery, getPayment } from '@/lib/config';
import { formatBDT, toBn } from '@/lib/format';

export const metadata: Metadata = {
  title: 'অর্ডার সম্পন্ন',
  robots: { index: false, follow: false },
};

type SP = { n?: string; t?: string; q?: string; pr?: string; d?: string; p?: string };

async function SuccessContent({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const orderNumber = Number(sp.n);
  if (!Number.isInteger(orderNumber) || orderNumber <= 0) redirect('/order');

  const product = getProduct(sp.pr ?? '');
  const delivery = getDelivery(sp.d ?? '');
  const payment = getPayment(sp.p ?? '');
  const total = Number(sp.t);
  const qty = Number(sp.q);

  const wa = encodeURIComponent(
    `আমি অর্ডার করেছি। অর্ডার নং: #${orderNumber}${product ? `, প্রোডাক্ট: ${product.title}` : ''}`
  );

  return (
    <div className="bg-white rounded-2xl border border-emerald-200 shadow-md p-6 sm:p-8 text-center">
      <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-3" />
      <h1 className="text-xl sm:text-2xl font-bold text-slate-900">অর্ডার সম্পন্ন হয়েছে</h1>
      <p className="text-slate-600 mt-2 text-sm">আপনার অর্ডার নাম্বারটি সংরক্ষণ করুন:</p>
      <p className="text-4xl font-extrabold text-[#12253f] my-3">#{toBn(orderNumber)}</p>

      {product && (
        <p className="text-sm text-slate-700 font-medium">
          {product.title}
          {Number.isInteger(qty) && qty > 0 ? ` × ${toBn(qty)}` : ''}
        </p>
      )}
      <p className="text-sm text-slate-600 mt-1">
        {Number.isFinite(total) && total > 0 && <>মোট {formatBDT(total)}</>}
        {delivery && payment && <> ({delivery.label}, {payment.label})</>}
        {payment?.prepaid
          ? '। আপনার TrxID যাচাই করে আমরা অর্ডার কনফার্ম করব।'
          : '। আমরা শীঘ্রই ফোন বা মেসেজে কনফার্ম করব।'}
      </p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm font-medium">
        <a
          href={`https://wa.me/${SITE.whatsappNumber}?text=${wa}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
        >
          WhatsApp-এ জানান
        </a>
        <Link href="/order" className="px-4 py-3 bg-[#12253f] hover:bg-[#0d1628] text-white rounded-xl">
          আরেকটি অর্ডার করুন
        </Link>
        <Link href="/" className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl">
          হোমে ফিরুন
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage({ searchParams }: { searchParams: Promise<SP> }) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <div>
        <Navbar />
        <main className="max-w-2xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
          <Suspense fallback={<div className="h-64 rounded-2xl bg-slate-200/70 animate-pulse" aria-hidden="true" />}>
            <SuccessContent searchParams={searchParams} />
          </Suspense>
        </main>
      </div>
      <Footer />
    </div>
  );
}
