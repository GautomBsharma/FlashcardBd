import { vocabBook } from '@/data/vocab';
export type BookSlug = 'brain-gym-1' | 'brain-gym-2' | 'brain-boost' | 'complete-package';

export interface Book {
  id: string;
  title: string;          // কভারে যে নাম আছে
  bn: string;             // বাংলা নাম
  tagline: string;
  level: string;
  price?: number;         // শুধু কমপ্লিট প্যাকেজের দাম থাকে, আলাদা বই বিক্রি হয় না
  originalPrice?: number;
  previews?: string[];    // বইয়ের ভেতরের ৩টি পাতার ছবি, /public/previews/ এ রাখুন
  cover: string;
  sample?: string;        // নমুনা পিডিএফ, /public/samples/ এ রাখুন। "একটু পড়ে দেখুন" চাপলে পপ-আপে খোলে
  sampleNote?: string;
  /** বইয়ের রঙ: ব্যাকগ্রাউন্ড, গাঢ় লেখা, অ্যাকসেন্ট */
  bg: string;
  ink: string;
  accent: string;
  description: string;
  tint: string;           // হালকা ব্যাকগ্রাউন্ড, যাতে গাঢ় কভার আলাদা করে চোখে পড়ে
  highlight?: { title: string; text: string; countries?: string[] };
  stats?: { big: string; label: string; sub: string }[];  // ছোট কার্ডের মতো হাইলাইট বক্স
  hintLabel?: string;     // তিনটি ছবির ওপরের লেখা, না দিলে "বইয়ের ভেতরে যা আছে"
  marks?: string[];       // ফিচারের যে অংশ হাইলাইট হবে
  features: string[];
  includes?: string[];
}

/** যে দেশগুলোর শিক্ষাপদ্ধতির কথা হোমপেজ ও Part 1-এ লেখা হয়, এক জায়গায় বদলালেই সব জায়গায় বদলাবে */
export const MATH_COUNTRIES = ['সিঙ্গাপুর', 'জাপান', 'নরওয়ে', 'সুইডেন'];

export const books: Book[] = [
  {
    id: 'brain-gym-1',
    title: 'Brain GYM Part 1',
    bn: 'ব্রেন জিম পার্ট ১',
    tagline: 'ম্যাথ ও অ্যাক্টিভিটি',
    level: 'প্রি-স্কুল থেকে ক্লাস ৩',
    cover: '/covers/brain-gym-1.png',
    // ভেতরের ৩টি পাতার ছবি: public/previews/ ফোল্ডারে এই নামেই ফাইল রাখুন
    previews: ['/previews/brain-gym-1-1.png', '/previews/brain-gym-1-2.png', '/previews/brain-gym-1-3.png'],
    // নমুনা পিডিএফ পেলে এই লাইন চালু করুন: sample: '/samples/brain-gym-1.pdf',
    tint: '#E9EFFA',
    bg: '#12253F',
    ink: '#FFFFFF',
    accent: '#F5B335',
    description:
      'অঙ্ক শেখা শুরু হয় হাতে ধরে, তারপর ছবিতে, তারপর সংখ্যায়। প্রতিটি সমস্যা এই ধাপেই সমাধান করা আছে, যাতে শিশু শুধু উত্তর নয়, কেন সেই উত্তর হলো সেটাও বোঝে।',
    highlight: {
      title: 'যেভাবে শেখে, সেভাবেই',
      text: 'সিঙ্গাপুর, জাপান, নরওয়ে ও সুইডেনের শিশুরা যেভাবে ম্যাথ ও অ্যাক্টিভিটি শেখে, ঠিক সেই ধারায় এই বইটি ডিজাইন করা হয়েছে।',
      countries: MATH_COUNTRIES,
    },
    stats: [
      { big: '১,৫০০+', label: 'অঙ্কের সমস্যা', sub: 'প্র্যাকটিস ম্যাথ' },
      { big: 'CPA', label: 'পদ্ধতিতে সমাধান', sub: 'বাস্তব বস্তু, ছবি, সংখ্যা' },
      { big: '৬০+', label: 'অ্যাক্টিভিটি', sub: 'বারবার ব্যবহার করার মতো' },
    ],
    features: ['যোগ, বিয়োগ, গুণ ও ভাগের শুরুর ধারণা'],
  },
  {
    id: 'brain-gym-2',
    title: 'Brain GYM Part 2',
    bn: 'ব্রেন জিম পার্ট ২',
    tagline: 'ইংরেজি ও বাংলা',
    level: 'প্রি-স্কুল থেকে ক্লাস ৩',
    cover: '/covers/brain-gym-2.png',
    // ভেতরের ৩টি পাতার ছবি: public/previews/ ফোল্ডারে এই নামেই ফাইল রাখুন
    previews: ['/previews/brain-gym-2-1.png', '/previews/brain-gym-2-2.png', '/previews/brain-gym-2-3.png'],
    // নমুনা পিডিএফ পেলে এই লাইন চালু করুন: sample: '/samples/brain-gym-2.pdf',
    tint: '#E4F2F0',
    bg: '#0F3A3D',
    ink: '#FFFFFF',
    accent: '#FF8A6B',
    description:
      'ইংরেজি শুরু হয় ফোনিক্স দিয়ে: কোন অক্ষরের কী ধ্বনি, শব্দ কীভাবে উচ্চারণ হয়। ধাপে ধাপে এগিয়ে শিশু ইংরেজিতে সাবলীলভাবে কথা বলার ভিত্তি পায়, সাথে বাংলা শেখাও চলে।',
    features: [
      'ফোনিক্স দিয়ে শুরু, প্রতিটি অক্ষরের ধ্বনি ও শব্দের উচ্চারণ কীভাবে হয় তা ধাপে ধাপে',
      'ইংরেজিতে কথা বলার অভ্যাস তৈরির অনুশীলন',
      'বাংলা বর্ণ ও শব্দ শেখার অংশ',
      'ছবি দেখে শেখার অনুশীলন, লেখার চাপ কম',
      'অভিভাবক পাশে বসে শেখাতে পারেন, আলাদা প্রস্তুতি লাগে না',
    ],
  },
  {
    id: 'brain-boost',
    title: 'Brain BOOST',
    bn: 'ব্রেন বুস্ট',
    tagline: 'লজিক ও প্যাটার্নের বই',
    level: 'প্রি-স্কুল থেকে ক্লাস ২',
    cover: '/covers/brain-boost.png',
    sample: '/samples/brain-boost.pdf',
    previews: ['/previews/brain-boost-1.png', '/previews/brain-boost-2.png', '/previews/brain-boost-3.png'],
    sampleNote: 'প্রথম ৪ পৃষ্ঠার নমুনা',
    tint: '#EDE8F8',
    bg: '#2B1B4E',
    ink: '#FFFFFF',
    accent: '#5FE8D6',
    description:
      'কোন সংখ্যার পরে কোনটা আসবে, কোন আকার পরের ঘরে বসবে। প্যাটার্ন চেনা মানে নিয়ম খুঁজে বের করা, আর এই অভ্যাসই লজিক্যাল চিন্তার গোড়া। প্রতিটি অধ্যায়ের শুরুতে অভিভাবকের জন্য প্যাটার্নটি কীভাবে কাজ করে তা বিস্তারিত লেখা আছে।',
    features: [
      'সংখ্যা, অঙ্ক, ইংরেজি বর্ণ ও বাংলা বর্ণমালার প্যাটার্ন',
      'উল্টো গোনা এবং উল্টো বর্ণমালার প্যাটার্ন',
      'লজিক ও এনকোডিংয়ের ধাঁধা',
      'সুডোকু, গোলকধাঁধা ও শব্দ খোঁজার পাতা',
      'প্রতিটি অধ্যায়ে অভিভাবকের জন্য ব্যাখ্যা, উত্তরমালা বইয়ের শেষে',
      '১০০-১৩০ পৃষ্ঠা, গল্প বা চরিত্র ছাড়া সরাসরি অনুশীলন',
    ],
  },
];

const singles = books.filter((b) => b.id !== 'complete-package');

export type Orderable = Book & { price: number };

export const completePackage: Orderable = {
  id: 'complete-package',
  title: 'Concept Gain Complete Package',
  bn: 'কমপ্লিট প্যাকেজ',
  tagline: 'তিনটি বই একসাথে',
  level: 'প্রি-স্কুল থেকে ক্লাস ৩',
  price: 990, // তিন বইয়ের কমপ্লিট প্যাকেজের দাম
  cover: '/covers/brain-gym-1.png',
  tint: '#F6F7FB',
  bg: '#0D1220',
  ink: '#FFFFFF',
  accent: '#F5B335',
  description: 'তিনটি বই একসাথে নিলে আলাদা আলাদা কেনার চেয়ে কম খরচ।',
  features: singles.map((b) => `${b.title} (${b.bn})`),
  includes: singles.map((b) => b.id),
};

/** অর্ডার করা যায়: তিনটি বই একসাথে (প্যাকেজ) এবং গল্পে গল্পে ভোকাবুলারি বইটি */
export const orderables: Orderable[] = [completePackage, vocabBook];

export const getBook = (id: string) => [...books, completePackage].find((b) => b.id === id);
export const getOrderable = (id: string) => orderables.find((b) => b.id === id);
