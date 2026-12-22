export const SITE = {
  name: 'flashcardbd.com',
  url: 'https://flashcardbd.com', // আপনার ডোমেইন
  whatsappNumber: '8801778014165', // দেশের কোডসহ, + ছাড়া
  whatsappDisplay: '+8801778014165',
  phoneDisplay: '+880 1778014165',
  phoneTel: '+8801778014165',
  messengerUrl: 'https://m.me/typingshikho.com',
  facebookPageUrl: 'https://facebook.com/yourpage',
  facebookGroupUrl: 'https://facebook.com/groups/yourgroup',
  // যে নাম্বারে কাস্টমার Send Money করবে
  bkashNumber: '01778014165',
  rocketNumber: '017780141654',
  returnWindowDays: 3, // রিটার্ন/অভিযোগ জানানোর সময় (দিন)
} as const;

export type DeliveryMethodId = 'courier_dhaka' | 'courier_outside' | 'speed_post';
export type PaymentMethodId = 'cod' | 'bkash' | 'rocket';

export const DELIVERY_METHODS: {
  id: DeliveryMethodId;
  label: string;
  hint: string;
  charge: number;
  prepaidOnly: boolean;
}[] = [
  {
    id: 'courier_dhaka',
    label: 'হোম ডেলিভারি, ঢাকার ভিতরে',
    hint: 'ক্যাশ অন ডেলিভারি বা অগ্রিম পেমেন্ট, দুটোই চলবে',
    charge: 70,
    prepaidOnly: false,
  },
  {
    id: 'courier_outside',
    label: 'হোম ডেলিভারি, ঢাকার বাইরে',
    hint: 'ক্যাশ অন ডেলিভারি বা অগ্রিম পেমেন্ট, দুটোই চলবে',
    charge: 95,
    prepaidOnly: false,
  },
  {
    id: 'speed_post',
    label: 'ডাক বিভাগ স্পিড পোস্ট',
    hint: 'বিকাশ/রকেটে অগ্রিম পেমেন্ট বাধ্যতামূলক',
    charge: 15,
    prepaidOnly: true,
  },
];

export const PAYMENT_METHODS: {
  id: PaymentMethodId;
  label: string;
  hint: string;
  prepaid: boolean;
}[] = [
  { id: 'cod', label: 'ক্যাশ অন ডেলিভারি', hint: 'হাতে পেয়ে টাকা দিন', prepaid: false },
  { id: 'bkash', label: 'বিকাশ', hint: 'Send Money করে TrxID দিন', prepaid: true },
  { id: 'rocket', label: 'রকেট', hint: 'Send Money করে TrxID দিন', prepaid: true },
];

export const getDelivery = (id: string) => DELIVERY_METHODS.find((d) => d.id === id);
export const getPayment = (id: string) => PAYMENT_METHODS.find((p) => p.id === id);
