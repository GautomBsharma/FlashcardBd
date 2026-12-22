'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Copy, Loader2, Minus, Plus } from 'lucide-react';
import { orderables } from '@/data/books';
import { formatBDT, toBn } from '@/lib/format';
import {
  SITE,
  DELIVERY_METHODS,
  PAYMENT_METHODS,
  getDelivery,
  getPayment,
  type DeliveryMethodId,
  type PaymentMethodId,
} from '@/lib/config';

type Status = 'idle' | 'loading' | 'success' | 'error';

const inputCls =
  'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-slate-1000 focus:outline-none focus:ring-2 focus:ring-slate-300';

const optionCls = (active: boolean, disabled = false) =>
  `flex items-start gap-3 rounded-xl border-2 p-3 transition ${
    disabled
      ? 'border-slate-100 bg-slate-50 opacity-50 cursor-not-allowed'
      : active
        ? 'border-[#12253f] bg-slate-100 cursor-pointer'
        : 'border-slate-200 hover:border-slate-300 cursor-pointer'
  }`;

export const OrderForm = ({ initialProductId }: { initialProductId: string }) => {
  const [productId, setProductId] = useState(initialProductId);
  const [quantity, setQuantity] = useState(1);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethodId>('courier_dhaka');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('cod');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [orderNumber, setOrderNumber] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const product = useMemo(
    () => orderables.find((p) => p.id === productId) ?? orderables[0],
    [productId]
  );
  const delivery = getDelivery(deliveryMethod)!;
  const payment = getPayment(paymentMethod)!;
  const total = product.price * quantity + delivery.charge;
  const payNumber = paymentMethod === 'rocket' ? SITE.rocketNumber : SITE.bkashNumber;

  function chooseDelivery(id: DeliveryMethodId) {
    setDeliveryMethod(id);
    // স্পিড পোস্টে ক্যাশ অন ডেলিভারি চলে না, তাই বিকাশে নিয়ে যাই
    if (getDelivery(id)?.prepaidOnly && paymentMethod === 'cod') setPaymentMethod('bkash');
  }

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(payNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* কপি না হলে ব্যবহারকারী নিজে কপি করবে */
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'loading') return;
    const form = new FormData(e.currentTarget);
    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId,
          quantity,
          deliveryMethod,
          paymentMethod,
          trxId: form.get('trxId'),
          name: form.get('name'),
          phone: form.get('phone'),
          district: form.get('district'),
          address: form.get('address'),
          note: form.get('note'),
          website: form.get('website'), // হানিপট
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setStatus('error');
        setMessage(json.message ?? 'কিছু একটা সমস্যা হয়েছে, আবার চেষ্টা করুন।');
        return;
      }
      setOrderNumber(json.orderNumber);
      setStatus('success');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setStatus('error');
      setMessage('ইন্টারনেট সংযোগ চেক করে আবার চেষ্টা করুন।');
    }
  }

  if (status === 'success') {
    const wa = encodeURIComponent(
      `আমি অর্ডার করেছি। অর্ডার নং: #${orderNumber}, প্রোডাক্ট: ${product.title}`
    );
    return (
      <div className="bg-white rounded-2xl border border-emerald-200 shadow-md p-6 sm:p-8 text-center">
        <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-3" />
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">অর্ডার সম্পন্ন হয়েছে</h2>
        <p className="text-slate-600 mt-2 text-sm">আপনার অর্ডার নাম্বারটি সংরক্ষণ করুন:</p>
        <p className="text-4xl font-extrabold text-[#12253f] my-3">#{toBn(orderNumber ?? 0)}</p>
        <p className="text-sm text-slate-600">
          মোট {formatBDT(total)} ({delivery.label}, {payment.label})।
          {payment.prepaid
            ? ' আপনার TrxID যাচাই করে আমরা অর্ডার কনফার্ম করব।'
            : ' আমরা শীঘ্রই ফোন বা মেসেজে কনফার্ম করব।'}
        </p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={`https://wa.me/${SITE.whatsappNumber}?text=${wa}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl"
          >
            WhatsApp-এ জানিয়ে রাখুন
          </a>
          <Link href="/" className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium rounded-xl">
            হোমে ফিরুন
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* Product */}
      <fieldset className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-3">
        <legend className="px-1 text-sm font-semibold text-slate-900">কোন বইটি নিতে চান?</legend>
        {orderables.map((p) => (
          <label key={p.id} className={optionCls(productId === p.id)}>
            <input
              type="radio"
              name="product"
              value={p.id}
              checked={productId === p.id}
              onChange={() => setProductId(p.id)}
              className="mt-1.5 accent-[#12253f]"
            />
            <img src={p.cover} alt="" className="h-14 w-10 shrink-0 rounded object-cover" />
            <span className="flex-1 min-w-0">
              <span className="block text-sm font-semibold text-slate-900 leading-snug">{p.title}</span>
              <span className="block text-xs text-slate-500">{p.bn}, {p.tagline}</span>
            </span>
            <span className="text-right shrink-0">
              <span className="block font-bold text-[#12253f]">{formatBDT(p.price)}</span>
              {p.originalPrice && (
                <span className="block text-xs text-slate-400 line-through">{formatBDT(p.originalPrice)}</span>
              )}
            </span>
          </label>
        ))}

        <div className="flex items-center justify-between pt-1">
          <span className="text-sm font-medium text-slate-700">পরিমাণ</span>
          <div className="flex items-center gap-1 rounded-xl border border-slate-300 bg-white">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="p-3 text-slate-700 disabled:opacity-40"
              disabled={quantity <= 1}
              aria-label="কমান"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-semibold" aria-live="polite">{toBn(quantity)}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(10, q + 1))}
              className="p-3 text-slate-700 disabled:opacity-40"
              disabled={quantity >= 10}
              aria-label="বাড়ান"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </fieldset>

      {/* Customer */}
      <fieldset className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4">
        <legend className="px-1 text-sm font-semibold text-slate-900">আপনার তথ্য</legend>

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">নাম</label>
          <input id="name" name="name" required minLength={2} maxLength={80} autoComplete="name" className={inputCls} placeholder="আপনার পূর্ণ নাম" />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1.5">মোবাইল নাম্বার</label>
          <input id="phone" name="phone" required type="tel" inputMode="tel" autoComplete="tel" className={inputCls} placeholder="০১৭XXXXXXXX" />
        </div>
        <div>
          <label htmlFor="district" className="block text-sm font-medium text-slate-700 mb-1.5">জেলা</label>
          <input id="district" name="district" required minLength={2} maxLength={40} autoComplete="address-level1" className={inputCls} placeholder="যেমন: কুমিল্লা" />
        </div>
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-slate-700 mb-1.5">পূর্ণ ঠিকানা</label>
          <textarea id="address" name="address" required minLength={10} maxLength={300} rows={3} autoComplete="street-address" className={inputCls} placeholder="গ্রাম/মহল্লা, ইউনিয়ন/ওয়ার্ড, থানা" />
        </div>
        <div>
          <label htmlFor="note" className="block text-sm font-medium text-slate-700 mb-1.5">
            অতিরিক্ত কিছু জানাতে চাইলে <span className="text-slate-400 font-normal">(ঐচ্ছিক)</span>
          </label>
          <textarea id="note" name="note" maxLength={300} rows={2} className={inputCls} />
        </div>

        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </fieldset>

      {/* Delivery */}
      <fieldset className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-3">
        <legend className="px-1 text-sm font-semibold text-slate-900">ডেলিভারি পদ্ধতি</legend>
        {DELIVERY_METHODS.map((d) => (
          <label key={d.id} className={optionCls(deliveryMethod === d.id)}>
            <input
              type="radio"
              name="delivery"
              value={d.id}
              checked={deliveryMethod === d.id}
              onChange={() => chooseDelivery(d.id)}
              className="mt-1.5 accent-[#12253f]"
            />
            <span className="flex-1 min-w-0">
              <span className="block text-sm font-semibold text-slate-900">{d.label}</span>
              <span className="block text-xs text-slate-500">{d.hint}</span>
            </span>
            <span className="text-sm font-semibold text-slate-700 shrink-0">
              {d.charge > 0 ? `চার্জ ${formatBDT(d.charge)}` : 'চার্জ নেই'}
            </span>
          </label>
        ))}
      </fieldset>

      {/* Payment */}
      <fieldset className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-3">
        <legend className="px-1 text-sm font-semibold text-slate-900">পেমেন্ট পদ্ধতি</legend>
        {PAYMENT_METHODS.map((p) => {
          const disabled = delivery.prepaidOnly && !p.prepaid;
          return (
            <label key={p.id} className={optionCls(paymentMethod === p.id, disabled)}>
              <input
                type="radio"
                name="payment"
                value={p.id}
                checked={paymentMethod === p.id}
                disabled={disabled}
                onChange={() => setPaymentMethod(p.id)}
                className="mt-1.5 accent-[#12253f]"
              />
              <span>
                <span className="block text-sm font-semibold text-slate-900">{p.label}</span>
                <span className="block text-xs text-slate-500">
                  {disabled ? 'স্পিড পোস্টে এটি চলবে না' : p.hint}
                </span>
              </span>
            </label>
          );
        })}

        {payment.prepaid && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 space-y-3">
            <p className="text-sm text-amber-900 leading-relaxed">
              ১. {payment.label} অ্যাপ থেকে নিচের নাম্বারে <strong>{formatBDT(total)}</strong> Send Money করুন।
              <br />
              ২. পেমেন্ট শেষে পাওয়া ট্রানজেকশন আইডি (TrxID) নিচের ঘরে লিখুন।
            </p>
            <div className="flex items-center justify-between gap-3 rounded-lg bg-white border border-amber-200 px-3 py-2.5">
              <span className="font-bold text-lg text-slate-900 tracking-wide break-all">{payNumber}</span>
              <button
                type="button"
                onClick={copyNumber}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0d1628] bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-lg shrink-0"
              >
                <Copy className="w-3.5 h-3.5" />
                {copied ? 'কপি হয়েছে' : 'কপি'}
              </button>
            </div>
            <div>
              <label htmlFor="trxId" className="block text-sm font-medium text-slate-700 mb-1.5">
                ট্রানজেকশন আইডি (TrxID)
              </label>
              <input
                id="trxId"
                name="trxId"
                required
                minLength={6}
                maxLength={20}
                autoCapitalize="characters"
                autoComplete="off"
                className={`${inputCls} uppercase`}
                placeholder="যেমন: 9A7B2C3D4E"
              />
            </div>
          </div>
        )}
      </fieldset>

      {/* Summary + submit */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-2 text-sm">
        <div className="flex justify-between text-slate-600">
          <span>{formatBDT(product.price)} × {toBn(quantity)}</span>
          <span>{formatBDT(product.price * quantity)}</span>
        </div>
        {delivery.charge > 0 && (
          <div className="flex justify-between text-slate-600">
            <span>ডেলিভারি চার্জ ({delivery.label})</span>
            <span>{formatBDT(delivery.charge)}</span>
          </div>
        )}
        <div className="flex justify-between text-lg font-bold text-slate-900 pt-2 border-t border-slate-100">
          <span>সর্বমোট</span>
          <span className="text-[#12253f]">{formatBDT(total)}</span>
        </div>
      </div>

      {status === 'error' && (
        <p role="alert" className="rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm px-4 py-3">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full flex items-center justify-center gap-2 px-4 py-4 bg-[#12253f] hover:bg-[#0d1628] disabled:opacity-70 text-white font-semibold text-base rounded-xl shadow-sm transition active:scale-[0.99]"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" /> অর্ডার পাঠানো হচ্ছে...
          </>
        ) : (
          'অর্ডার নিশ্চিত করুন'
        )}
      </button>
    </form>
  );
};
