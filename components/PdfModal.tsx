'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpenText, Download, Hourglass, Loader2, X } from 'lucide-react';

/* eslint-disable @typescript-eslint/no-explicit-any */

let pdfjsPromise: Promise<any> | null = null;

/** pdf.js নিজের সাইট থেকেই (public/pdfjs/) লোড হয়, বাইরের কিছুর ওপর নির্ভর নেই */
function loadPdfJs(): Promise<any> {
  if (typeof window === 'undefined') return Promise.reject(new Error('no window'));
  if ((window as any).pdfjsLib) return Promise.resolve((window as any).pdfjsLib);
  if (pdfjsPromise) return pdfjsPromise;
  pdfjsPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = '/pdfjs/pdf.min.js';
    s.async = true;
    s.onload = () => {
      const lib = (window as any).pdfjsLib;
      if (!lib) return reject(new Error('pdfjs missing'));
      lib.GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.min.js';
      resolve(lib);
    };
    s.onerror = () => { pdfjsPromise = null; reject(new Error('pdfjs load failed')); };
    document.head.appendChild(s);
  });
  return pdfjsPromise;
}

type Props = { title: string; pdf?: string; bg: string; accent: string };

export function PdfModal({ title, pdf, bg, accent }: Props) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [pageCount, setPageCount] = useState(0);
  const holder = useRef<HTMLDivElement>(null);
  const runId = useRef(0);

  const close = useCallback(() => setOpen(false), []);

  // খোলা অবস্থায় পেছনের পেজ স্ক্রল বন্ধ, Esc দিলে বন্ধ
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open, close]);

  // পিডিএফের প্রতিটি পাতা canvas-এ এঁকে দেখায়, ফোনেও একইভাবে কাজ করে
  useEffect(() => {
    if (!open || !pdf) return;
    const id = ++runId.current;
    let doc: any;
    setStatus('loading');
    setPageCount(0);
    if (holder.current) holder.current.innerHTML = '';

    (async () => {
      try {
        const lib = await loadPdfJs();
        doc = await lib.getDocument({ url: pdf }).promise;
        if (id !== runId.current) return;
        setPageCount(doc.numPages);
        for (let n = 1; n <= doc.numPages; n++) {
          const page = await doc.getPage(n);
          if (id !== runId.current || !holder.current) return;
          const base = page.getViewport({ scale: 1 });
          const scale = Math.min(2.2, 1200 / base.width); // ছবি যথেষ্ট ধারালো, কিন্তু ফোনের মেমরিতে ভারী নয়
          const viewport = page.getViewport({ scale });
          const canvas = document.createElement('canvas');
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          canvas.className = 'w-full h-auto rounded-md bg-white shadow-lg';
          canvas.setAttribute('role', 'img');
          canvas.setAttribute('aria-label', `${title}, নমুনা পাতা ${n}`);
          holder.current.appendChild(canvas);
          await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
        }
        if (id === runId.current) setStatus('done');
      } catch {
        if (id === runId.current) setStatus('error');
      }
    })();

    return () => { runId.current++; try { doc?.destroy(); } catch {} };
  }, [open, pdf, title]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold text-white transition hover:opacity-90 active:scale-[0.98]"
        style={{ background: bg }}
      >
        <BookOpenText className="h-5 w-5" />
        একটু পড়ে দেখুন
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} নমুনা`}
          className="fixed inset-0 z-[100] flex flex-col bg-[#0a0e1a]/95 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#0d1220] px-4 py-3">
            <div className="min-w-0">
              <p className="truncate font-round text-base font-semibold text-white sm:text-lg">{title}</p>
              <p className="text-xs text-white/60">
                নমুনা{pageCount > 0 ? `, ${pageCount} পাতা` : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="বন্ধ করুন"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" /> বন্ধ করুন
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-3 py-5 sm:px-6">
            <div className="mx-auto max-w-2xl">
              {!pdf && (
                <div className="flex items-start gap-3 rounded-xl bg-white/10 p-5 text-white/90">
                  <Hourglass className="mt-0.5 h-5 w-5 shrink-0" style={{ color: accent }} />
                  <p>এই বইয়ের নমুনা শীঘ্রই যোগ হবে। এর মধ্যে বইটি নিয়ে প্রশ্ন থাকলে কল করতে পারেন।</p>
                </div>
              )}

              {pdf && status === 'loading' && pageCount === 0 && (
                <p className="flex items-center justify-center gap-2 py-16 text-white/80">
                  <Loader2 className="h-5 w-5 animate-spin" /> নমুনা লোড হচ্ছে...
                </p>
              )}

              {pdf && status === 'error' && (
                <div className="rounded-xl bg-white/10 p-5 text-center text-white/90">
                  <p>নমুনাটি এখানে দেখানো গেল না।</p>
                  <a
                    href={pdf}
                    download
                    className="mt-3 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 font-semibold"
                    style={{ background: accent, color: bg }}
                  >
                    <Download className="h-4 w-4" /> পিডিএফ ডাউনলোড করুন
                  </a>
                </div>
              )}

              <div ref={holder} className="space-y-5" />
              {status === 'loading' && pageCount > 0 && (
                <p className="mt-5 flex items-center justify-center gap-2 text-sm text-white/60">
                  <Loader2 className="h-4 w-4 animate-spin" /> আরও পাতা আসছে...
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
