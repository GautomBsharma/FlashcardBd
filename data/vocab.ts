import type { Orderable } from '@/data/books';

/**
 * গল্পে গল্পে ভোকাবুলারি: Barron's, Word Smart ১ ও ২, Master Vocabulary, ইডিয়ম ও ফ্রেজ,
 * One Word Substitution, সব মিলিয়ে একটাই বই।
 *
 * ছবি (ঠিক এই নামে public/previews/ ফোল্ডারে রাখুন):
 *   vocabulary-1.png  = প্রচ্ছদ
 *   vocabulary-2.png  = গল্পের পাতা ১
 *   vocabulary-3.png  = গল্পের পাতা ২
 * নমুনা পিডিএফ: public/samples/vocabulary.pdf
 */
export const vocabBook: Orderable = {
  id: 'vocabulary-stories',
  title: 'Vocabulary Shikho',
  bn: "Barron's, Word Smart, Master Vocabulary ও আরও",
  tagline: 'ভোকাবুলারি, ইডিয়ম ও ফ্রেজ, One Word Substitution',
  level: 'গল্পে গল্পে শেখা',
  price: 390,          // অফার প্রাইস
  originalPrice: 450,  // সাধারণ দাম
  cover: '/previews/vocabulary-1.png',
  previews: ['/previews/vocabulary-1.png', '/previews/vocabulary-2.png', '/previews/vocabulary-3.png'],
  hintLabel: 'বইটি এক নজরে',
  sample: '/samples/vocabulary.pdf',
  tint: '#E8EEF8',
  bg: '#1F3A5F',
  ink: '#FFFFFF',
  accent: '#F5B335',
  description:
    'শব্দ আলাদা আলাদা মুখস্থ করা কঠিন। এই বইয়ে সব শব্দ বাংলা গল্পের ভেতরে সাজানো, তাই গল্প পড়তে পড়তে শব্দ চোখে পড়ে, অর্থ মাথায় বসে।',
  stats: [
    { big: '২৮০০', label: 'ভোকাবুলারি', sub: 'সবই গল্পের ভেতরে' },
    { big: '৭০০', label: 'ইডিয়ম ও ফ্রেজ', sub: 'গল্পে গল্পে' },
    { big: '১টি', label: 'বইয়ে সব', sub: 'আলাদা কিনতে হবে না' },
  ],
  marks: ['২৮০০ ভোকাবুলারি', '৭০০ ইডিয়ম ও ফ্রেজ'],
  features: [
    "Barron's, Word Smart ১ ও ২, Master Vocabulary, সব একটি বইয়ে",
    'মোট ২৮০০ ভোকাবুলারি, গল্পের ভেতরে',
    '৭০০ ইডিয়ম ও ফ্রেজ, গল্পে গল্পে',
    'One Word Substitution, গল্পে গল্পে',
    'প্রতিটি শব্দের সাথে উচ্চারণ ও বাংলা অর্থ',
  ],
};
