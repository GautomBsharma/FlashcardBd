import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { OrderForm } from '@/components/OrderForm';
import { orderables } from '@/data/books';

export const metadata: Metadata = {
  title: 'অর্ডার করুন',
  robots: { index: false, follow: true },
};

type SearchParams = Promise<{ product?: string }>;

// searchParams রানটাইমে আসে, তাই শুধু এই অংশটুকু Suspense-এর ভেতরে রাখা হয়েছে।
// বাকি পেজ (নেভবার, শিরোনাম, ফুটার) আগেই প্রিরেন্ডার হয়ে যায়।
async function OrderFormLoader({ searchParams }: { searchParams: SearchParams }) {
  const { product } = await searchParams;
  const initialId = orderables.find((p) => p.id === product)?.id ?? orderables[0].id;
  return <OrderForm key={initialId} initialProductId={initialId} />;
}

function FormSkeleton() {
  return (
    <div className="space-y-6 animate-pulse" aria-hidden="true">
      <div className="h-64 rounded-2xl bg-slate-200/70" />
      <div className="h-72 rounded-2xl bg-slate-200/70" />
      <div className="h-32 rounded-2xl bg-slate-200/70" />
    </div>
  );
}

export default function OrderPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <div>
        <Navbar />
        <main className="max-w-2xl mx-auto px-3 sm:px-6 py-6 sm:py-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">অর্ডার করুন</h1>
          <p className="text-sm text-slate-500 mt-1 mb-6">
            ফর্মটি পূরণ করুন, আমরা কল বা মেসেজ করে অর্ডার কনফার্ম করব।
          </p>
          <Suspense fallback={<FormSkeleton />}>
            <OrderFormLoader searchParams={searchParams} />
          </Suspense>
        </main>
      </div>
      <Footer />
    </div>
  );
}
