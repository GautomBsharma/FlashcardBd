import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getOrderable as getProduct } from '@/data/books';
import { getDelivery, getPayment } from '@/lib/config';
import { normalizePhone } from '@/lib/format';

const fail = (message: string, status = 400) =>
  NextResponse.json({ ok: false, message }, { status });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail('অনুরোধটি পড়া যায়নি, আবার চেষ্টা করুন।');
  }

  // হানিপট: বট হলে চুপচাপ সফল দেখিয়ে ফেলে দিই
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return NextResponse.json({ ok: true, orderNumber: 0 });
  }

  const product = getProduct(String(body.productId ?? ''));
  if (!product) return fail('প্রোডাক্টটি খুঁজে পাওয়া যায়নি।');

  const quantity = Number(body.quantity);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    return fail('পরিমাণ ১ থেকে ১০ এর মধ্যে হতে হবে।');
  }

  const name = String(body.name ?? '').trim();
  if (name.length < 2 || name.length > 80) return fail('আপনার নাম লিখুন।');

  const phone = normalizePhone(String(body.phone ?? ''));
  if (!phone) return fail('সঠিক মোবাইল নাম্বার দিন (যেমন ০১৭XXXXXXXX)।');

  const district = String(body.district ?? '').trim();
  if (district.length < 2 || district.length > 40) return fail('জেলার নাম লিখুন।');

  const address = String(body.address ?? '').trim();
  if (address.length < 10 || address.length > 300) {
    return fail('পূর্ণ ঠিকানা লিখুন (গ্রাম/এলাকা, থানা)।');
  }

  const delivery = getDelivery(String(body.deliveryMethod ?? ''));
  if (!delivery) return fail('ডেলিভারি পদ্ধতি বেছে নিন।');

  const payment = getPayment(String(body.paymentMethod ?? ''));
  if (!payment) return fail('পেমেন্ট পদ্ধতি বেছে নিন।');

  if (delivery.prepaidOnly && !payment.prepaid) {
    return fail('স্পিড পোস্টে বিকাশ বা রকেটে অগ্রিম পেমেন্ট করতে হবে।');
  }

  let trxId: string | null = null;
  if (payment.prepaid) {
    trxId = String(body.trxId ?? '').trim().toUpperCase();
    if (!/^[A-Z0-9]{6,20}$/.test(trxId)) {
      return fail('সঠিক ট্রানজেকশন আইডি (TrxID) দিন।');
    }
  }

  const note = String(body.note ?? '').trim().slice(0, 300);

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    console.error('Supabase env missing: NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY');
    return fail('সার্ভারে সমস্যা হয়েছে। অনুগ্রহ করে WhatsApp-এ অর্ডার করুন।', 500);
  }

  const supabase = createClient(url, serviceKey, { auth: { persistSession: false } });

  // দাম ও ডেলিভারি চার্জ সবসময় সার্ভার থেকে হিসাব হয়
  const unitPrice = product.price;
  const deliveryCharge = delivery.charge;
  const totalPrice = unitPrice * quantity + deliveryCharge;

  const { data, error } = await supabase
    .from('flashcardbd_orders')
    .insert({
      product_id: product.id,
      product_title: product.title,
      quantity,
      unit_price: unitPrice,
      delivery_method: delivery.id,
      delivery_charge: deliveryCharge,
      total_price: totalPrice,
      customer_name: name,
      phone,
      district,
      delivery_address: address,
      payment_method: payment.id,
      payment_trx_id: trxId,
      customer_note: note || null,
    })
    .select('order_number')
    .single();

  if (error || !data) {
    console.error('Order insert failed:', error);
    return fail('অর্ডার সেভ করা যায়নি। আবার চেষ্টা করুন বা WhatsApp-এ জানান।', 500);
  }

  return NextResponse.json({ ok: true, orderNumber: data.order_number, totalPrice });
}
