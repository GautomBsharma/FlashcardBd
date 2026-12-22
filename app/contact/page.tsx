import type { Metadata } from 'next';
import { Globe, MessageCircle, Phone, PhoneCall, Users } from 'lucide-react';
import { DocPage } from '@/components/DocPage';
import { SITE } from '@/lib/config';

export const metadata: Metadata = {
  title: 'যোগাযোগ',
  description: `অর্ডার বা প্রশ্নের জন্য ${SITE.name}-এর সাথে WhatsApp, Messenger, ফোন বা ফেসবুক গ্রুপে যোগাযোগ করুন।`,
  alternates: { canonical: '/contact' },
};

const channels = [
  {
    label: 'WhatsApp',
    value: SITE.whatsappDisplay,
    href: `https://wa.me/${SITE.whatsappNumber}`,
    icon: PhoneCall,
    cls: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  {
    label: 'ফোন কল',
    value: SITE.phoneDisplay,
    href: `tel:${SITE.phoneTel}`,
    icon: Phone,
    cls: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  {
    label: 'Messenger',
    value: 'পেইজে মেসেজ দিন',
    href: SITE.messengerUrl,
    icon: MessageCircle,
    cls: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  {
    label: 'ফেসবুক পেইজ',
    value: 'আপডেট ও অফার',
    href: SITE.facebookPageUrl,
    icon: Globe,
    cls: 'bg-blue-50 text-blue-800 border-blue-200',
  },
  {
    label: 'ফেসবুক গ্রুপ',
    value: 'অন্য শিক্ষার্থীদের সাথে যুক্ত হন',
    href: SITE.facebookGroupUrl,
    icon: Users,
    cls: 'bg-violet-50 text-violet-800 border-violet-200',
  },
];

export default function ContactPage() {
  return (
    <DocPage
      plainLinks
      title="যোগাযোগ"
      intro="অর্ডার, ডেলিভারি বা বই নিয়ে যেকোনো প্রশ্নে নিচের যেকোনো মাধ্যমে আমাদের জানান। অর্ডার নাম্বার থাকলে সাথে দিন।"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
        {channels.map(({ label, value, href, icon: Icon, cls }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('tel:') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className={`flex items-center gap-3 rounded-xl border p-4 transition hover:shadow-sm ${cls}`}
          >
            <Icon className="w-6 h-6 shrink-0" />
            <span>
              <span className="block font-semibold">{label}</span>
              <span className="block text-sm opacity-80">{value}</span>
            </span>
          </a>
        ))}
      </div>
    </DocPage>
  );
}
