import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BookDetails, BookHeading, HintStrip, SampleButton } from '@/components/BookBand';
import { books, getBook } from '@/data/books';

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return books.map((b) => ({ slug: b.id }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book || book.id === 'complete-package') return {};
  return {
    title: `${book.title} (${book.bn})`,
    description: `${book.tagline}। ${book.description}`.slice(0, 200),
    alternates: { canonical: `/books/${book.id}` },
  };
}

export default async function BookPage({ params }: { params: Params }) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book || book.id === 'complete-package') notFound();
  const others = books.filter((b) => b.id !== book.id);

  return (
    <div className="flex min-h-screen flex-col bg-[#0d1220] text-white">
      <Navbar />
      <main>
        <section style={{ background: book.tint, color: book.bg }}>
          <div className="mx-auto max-w-6xl space-y-9 px-4 py-12 sm:px-6 sm:py-16">
            <BookHeading book={book} as="h1" />
            <HintStrip book={book} />
            <div className="flex justify-center"><SampleButton book={book} /></div>
            <BookDetails book={book}>
              <p className="text-sm text-slate-600">
                বই আলাদা করে বিক্রি হয় না। <Link href="/order?product=complete-package" className="font-semibold underline">তিনটি বই একসাথে অর্ডার করুন</Link>।
              </p>
            </BookDetails>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold">অন্য বইগুলো</h2>
          <div className="mt-5 grid grid-cols-3 gap-3 sm:gap-6">
            {others.map((b) => (
              <Link key={b.id} href={`/books/${b.id}`} className="group block">
                <img src={b.cover} alt={b.title} className="w-full rounded shadow-lg transition-transform group-hover:-translate-y-1" />
                <p className="mt-2 text-sm font-semibold">{b.bn}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
