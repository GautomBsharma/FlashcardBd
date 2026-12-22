
import type { Metadata } from 'next';
import Link from 'next/link';
import { DocPage } from '@/components/DocPage';
import { books } from '@/data/books';
import { formatBDT } from '@/lib/format';
import { SITE } from '@/lib/config';

export const metadata: Metadata = {
  title: 'আমাদের সম্পর্কে',
  description:
    'FlashcardBD-এর Concept Gain বইসমূহ: শিশুদের জন্য অঙ্ক, ইংরেজি, বাংলা ও লজিকের তিনটি বই কেন এবং কীভাবে সাজানো হয়েছে।',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <DocPage
      title="আমাদের সম্পর্কে"
      intro={`${SITE.name} থেকে Concept Gain নামে শিশুদের জন্য অঙ্ক, ইংরেজি, বাংলা ও লজিকের বই প্রকাশ করা হয়।`}
    >
      <h2>আমরা কী করি</h2>
      <p>
        প্রি-স্কুল থেকে ক্লাস ৩ পর্যন্ত শিশুরা যেন মুখস্থ নয়, বুঝে শেখে, সেই চিন্তা থেকেই বইগুলো সাজানো। অভিভাবক
        পাশে বসে শিশুর সাথে একসাথে করতে পারেন, এমনভাবে।
      </p>

      <h2>আমাদের বইগুলো</h2>
      <ul>
        {books.map((b) => (
          <li key={b.id}>
            <Link href={`/books/${b.id}`}>{b.title}</Link> ({b.bn}) - {b.tagline} ({formatBDT(b.price ?? 0)})
          </li>
        ))}
      </ul>

      <h2>কেনার আগে পড়ে দেখুন</h2>
      <p>
        প্রতিটি বইয়ের পেজে নমুনা পাতা আছে, যাতে বইটি কেমন তা আগে দেখে নিতে পারেন।
      </p>

      <h2>কীভাবে অর্ডার করবেন</h2>
      <p>
        <Link href="/order">অর্ডার পেজ</Link> থেকে সরাসরি অর্ডার করতে পারেন, অথবা WhatsApp ও Messenger-এ
        মেসেজ দিয়েও অর্ডার করা যায়। ক্যাশ অন ডেলিভারি, বিকাশ ও রকেট, তিনটি পেমেন্ট পদ্ধতিই আছে।
        বিস্তারিত জানতে <Link href="/return-policy">রিটার্ন পলিসি</Link> ও{' '}
        <Link href="/contact">যোগাযোগ</Link> পেজ দেখুন।
      </p>
    </DocPage>
  );
}
