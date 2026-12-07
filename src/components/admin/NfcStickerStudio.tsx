'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Nfc, PlusCircle, Printer, Smartphone } from 'lucide-react';

interface NfcStickerItem {
  id: string;
  tagType: 'unit' | 'tech' | 'van' | 'promo';
  tagId: string;
  targetEntityId: string;
  label: string;
  scanCount: number;
  deepLinkPath: string;
  fullUrl: string;
  qrSvg: string;
}

export function NfcStickerStudio() {
  const [tags, setTags] = useState<NfcStickerItem[]>([]);
  const [tagType, setTagType] = useState<'unit' | 'tech' | 'van' | 'promo'>('unit');
  const [tagId, setTagId] = useState('UNIT-ORL-102');
  const [label, setLabel] = useState('Winter Park 3.5T Variable-Speed Unit');
  const [city, setCity] = useState('Winter Park');
  const [zipCode, setZipCode] = useState('32789');
  const [nfcWriteMsg, setNfcWriteMsg] = useState<string | null>(null);

  const loadTags = async () => {
    const res = await fetch('/api/nfc/list');
    if (res.ok) {
      const data = await res.json();
      setTags((data.tags as NfcStickerItem[]) ?? []);
    }
  };

  useEffect(() => {
    loadTags().catch(() => undefined);
  }, []);

  const handleMintTag = async (e: React.FormEvent) => {
    e.preventDefault();
    setNfcWriteMsg(null);
    const payload =
      tagType === 'unit'
        ? {
            action: 'register_tag',
            tagType,
            tagId,
            label,
            metadata: { city, zipCode, utilityProvider: 'OUC' },
            unitSpecs: {
              unitLabel: label,
              manufacturer: 'Carrier / Trane',
              modelNumber: '25VNA842A003',
              serialNumber: `SN-${tagId}`,
              tonnageTenths: 35,
              seer2Tenths: 185,
              refrigerantType: 'R-454B',
              filterSize: '20x25x4 MERV-13',
              installYear: 2026,
              warrantyExpiresAt: '2036-06-01',
              city,
              zipCode,
              utilityProvider: 'OUC',
            },
          }
        : tagType === 'van'
          ? {
              action: 'register_tag',
              tagType,
              tagId,
              label,
              vanSpecs: {
                vanCode: tagId,
                techName: 'Field Master Tech',
                techLicense: 'FL-CAC1821904',
                countyZone: city,
                status: 'available',
              },
            }
          : {
              action: 'register_tag',
              tagType,
              tagId,
              label,
              metadata: { city, zipCode },
            };

    const res = await fetch('/api/nfc/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setNfcWriteMsg(`Provisioned ${tagType.toUpperCase()} tag ${tagId} with QR sticker.`);
      await loadTags();
    }
  };

  const handleWriteWebNfc = async (fullUrl: string, id: string) => {
    const win = window as unknown as {
      NDEFReader?: new () => { write: (msg: unknown) => Promise<void> };
    };
    if (!win.NDEFReader) {
      setNfcWriteMsg(
        `Web NFC writing requires Android Chrome over HTTPS. On desktop or iOS, use the printable QR sticker or copy URL: ${fullUrl}`
      );
      return;
    }
    try {
      const ndef = new win.NDEFReader();
      await ndef.write({ records: [{ recordType: 'url', data: fullUrl }] });
      setNfcWriteMsg(`Successfully encoded NDEF URL (${id}) onto physical NFC sticker.`);
    } catch (err) {
      setNfcWriteMsg(err instanceof Error ? err.message : 'NFC write cancelled or failed.');
    }
  };

  return (
    <section className="glass-panel rounded-3xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
            <Nfc className="h-3.5 w-3.5" /> Physical-to-Digital Provisioner
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-slate-900">
            NFC & Printable QR Equipment Sticker Studio
          </h2>
          <p className="text-xs text-slate-600">
            Provision air handler passports, tech badges, service vans, and neighborhood yard-sign promos with instant Web NFC encoding and printable QR stickers.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-900 print:hidden"
        >
          <Printer className="h-4 w-4 text-glacial-500" /> Print Sticker Sheet
        </button>
      </div>

      <form onSubmit={handleMintTag} className="mt-5 grid gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-4 sm:grid-cols-6 print:hidden">
        <select
          value={tagType}
          onChange={(e) => setTagType(e.target.value as NfcStickerItem['tagType'])}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold"
        >
          <option value="unit">Unit Passport</option>
          <option value="tech">Tech Badge</option>
          <option value="van">Service Van</option>
          <option value="promo">Yard Sign Promo</option>
        </select>
        <input
          required
          value={tagId}
          onChange={(e) => setTagId(e.target.value)}
          placeholder="Tag Code"
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs"
        />
        <input
          required
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Sticker Label"
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:col-span-2"
        />
        <input
          required
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City"
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-glacial-500 px-4 py-2 text-xs font-bold text-white hover:bg-glacial-600"
        >
          <PlusCircle className="h-3.5 w-3.5" /> Mint Sticker
        </button>
      </form>

      {nfcWriteMsg && (
        <div className="mt-3 rounded-xl bg-sky-50 px-4 py-2.5 text-xs font-semibold text-sky-900 print:hidden">
          {nfcWriteMsg}
        </div>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tags.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white/60 p-6 text-center text-xs text-slate-600">
            No NFC stickers minted yet. Mint a sticker above or load the Walkthrough Sandbox from Operations.
          </div>
        ) : (
          tags.map((tag) => (
            <div
              key={tag.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="rounded-full bg-slate-900 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                    {tag.tagType}
                  </span>
                  <div className="mt-2 font-mono text-xs font-bold text-glacial-600">{tag.tagId}</div>
                  <div className="mt-1 text-sm font-bold text-slate-900">{tag.label}</div>
                  <div className="mt-1 font-mono text-[11px] text-slate-500">
                    Scans: {tag.scanCount}
                  </div>
                </div>
                <div
                  className="shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-1"
                  dangerouslySetInnerHTML={{ __html: tag.qrSvg }}
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-2 print:hidden">
                <button
                  type="button"
                  onClick={() => handleWriteWebNfc(tag.fullUrl, tag.tagId)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-[11px] font-bold text-white"
                >
                  <Smartphone className="h-3.5 w-3.5" /> Write to NFC
                </button>
                <Link
                  href={tag.deepLinkPath}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-[11px] font-bold text-slate-900"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Open
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
