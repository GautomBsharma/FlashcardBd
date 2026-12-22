const BN_DIGITS = '০১২৩৪৫৬৭৮৯';

export const toBn = (value: number | string) =>
  String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);

export const formatBDT = (amount: number) => `৳${toBn(amount)}`;

/** বাংলা/ইংরেজি সংখ্যা, +88, স্পেস, হাইফেন সামলে ০১XXXXXXXXX ফরম্যাটে আনে। ভুল হলে null */
export function normalizePhone(input: string): string | null {
  const english = input
    .replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)))
    .replace(/[\s-]/g, '')
    .replace(/^\+?88/, '');
  return /^01[3-9]\d{8}$/.test(english) ? english : null;
}
