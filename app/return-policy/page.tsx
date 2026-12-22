import type { Metadata } from 'next';
import Link from 'next/link';
import { DocPage } from '@/components/DocPage';
import { SITE, DELIVERY_METHODS } from '@/lib/config';
import { formatBDT, toBn } from '@/lib/format';

export const metadata: Metadata = {
  title: 'রিটার্ন ও রিফান্ড পলিসি',
  description: `ভুল বা ক্ষতিগ্রস্ত বই পেলে কী করবেন, রিপ্লেসমেন্ট ও রিফান্ডের নিয়ম এবং ডেলিভারি চার্জ সম্পর্কে ${SITE.name}-এর নীতিমালা।`,
  alternates: { canonical: '/return-policy' },
};

export default function ReturnPolicyPage() {
  const days = toBn(SITE.returnWindowDays);
  const speedPost = DELIVERY_METHODS.find((d) => d.id === 'speed_post')!;
  const dhaka = DELIVERY_METHODS.find((d) => d.id === 'courier_dhaka')!;
  const outside = DELIVERY_METHODS.find((d) => d.id === 'courier_outside')!;

  return (
    <DocPage
      title="রিটার্ন ও রিফান্ড পলিসি"
      intro="আপনার হাতে যেন সঠিক ও অক্ষত বই পৌঁছায়, সেটাই আমাদের লক্ষ্য। কোনো সমস্যা হলে নিচের নিয়মে সমাধান করা হবে।"
      updated="১০ নভেম্বর ২০২৬"
    >
      <h2>কোন ক্ষেত্রে রিটার্ন বা রিপ্লেসমেন্ট পাবেন</h2>
      <ul>
        <li>আপনি যে সেট অর্ডার করেছেন তার বদলে ভুল সেট পেলে</li>
        <li>বইয়ের পাতা ছেঁড়া, ভেজা বা ছাপায় ত্রুটি থাকলে</li>
        <li>প্যাকেজে কোনো বই কম থাকলে</li>
      </ul>

      <h2>কীভাবে জানাবেন</h2>
      <p>
        পণ্য হাতে পাওয়ার পর <strong>{days} দিনের মধ্যে</strong> WhatsApp বা Messenger-এ অর্ডার নাম্বারসহ সমস্যার
        ছবি পাঠান। ছবি দেখে যাচাই করে আমরা সঠিক বই পাঠিয়ে দেব (রিপ্লেসমেন্ট) অথবা টাকা ফেরত দেব।
        প্যাকেট খোলার সময় একটি ভিডিও রাখলে সমাধান দ্রুত হয়।
      </p>

      <h2>কোন ক্ষেত্রে রিটার্ন হবে না</h2>
      <ul>
        <li>{days} দিন পার হয়ে যাওয়ার পর জানালে</li>
        <li>ব্যবহারকারীর অসাবধানতায় বই নষ্ট বা হারিয়ে গেলে</li>
        <li>শুধু পছন্দ বা মত বদলের কারণে</li>
      </ul>

      <h2>রিফান্ড কীভাবে হবে</h2>
      <p>
        রিফান্ড অনুমোদিত হলে আপনি যে মাধ্যমে পেমেন্ট করেছিলেন (বিকাশ বা রকেট), সেই নাম্বারেই টাকা ফেরত
        পাঠানো হবে। ক্যাশ অন ডেলিভারির ক্ষেত্রে আপনার বিকাশ বা রকেট নাম্বারে ফেরত দেওয়া হবে। রিফান্ডের টাকা
        থেকে ডেলিভারি চার্জ বাদ যেতে পারে, যদি ভুলটি আমাদের না হয়।
      </p>

      <h2>অর্ডার বাতিল</h2>
      <p>
        পণ্য কুরিয়ার বা ডাকে দেওয়ার আগে অর্ডার বাতিল করা যায়। দ্রুত WhatsApp বা Messenger-এ অর্ডার নাম্বারসহ
        জানান।
      </p>

      <h2>ডেলিভারি ও পেমেন্টের নিয়ম</h2>
      <ul>
        <li>
          <strong>হোম ডেলিভারি (কুরিয়ার):</strong> ঢাকার ভিতরে ডেলিভারি চার্জ {formatBDT(dhaka.charge)}, ঢাকার বাইরে {formatBDT(outside.charge)}। ক্যাশ অন ডেলিভারি বা বিকাশ/রকেটে অগ্রিম পেমেন্ট, দুটোই চলে।
          পণ্য হাতে পেয়ে চেক করে নিতে পারবেন।
        </li>
        <li>
          <strong>ডাক বিভাগ স্পিড পোস্ট:</strong> ডেলিভারি চার্জ {formatBDT(speedPost.charge)}। এতে বিকাশ বা রকেটে
          অগ্রিম পেমেন্ট বাধ্যতামূলক, ক্যাশ অন ডেলিভারি নেই।
        </li>
        <li>বিকাশ/রকেটে পেমেন্টের সময় অবশ্যই সঠিক ট্রানজেকশন আইডি (TrxID) দিতে হবে।</li>
      </ul>

      <h2>যোগাযোগ</h2>
      <p>
        যেকোনো সমস্যায় <Link href="/contact">যোগাযোগ পেজ</Link> থেকে WhatsApp, Messenger বা ফোনে আমাদের জানান।
      </p>
    </DocPage>
  );
}
