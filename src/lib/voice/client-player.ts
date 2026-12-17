'use client';

import type { UiLang } from '@/lib/i18n/dictionaries';

const clientTtsCache = new Map<string, Blob>();
let activeAudio: HTMLAudioElement | null = null;
let activeAudioUrl: string | null = null;
let activeSeq = 0;

function chunkText(text: string, maxLen = 200): string[] {
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const chunks: string[] = [];
  let current = '';
  for (const s of sentences) {
    if ((current + ' ' + s).trim().length <= maxLen) {
      current = (current + ' ' + s).trim();
    } else {
      if (current) chunks.push(current);
      current = s.slice(0, 480);
    }
  }
  if (current) chunks.push(current);
  return chunks.length ? chunks : [text.slice(0, 480)];
}

async function fetchTtsChunk(text: string, lang: UiLang): Promise<Blob | null> {
  const key = `${lang}::${text}`;
  const cached = clientTtsCache.get(key);
  if (cached) return cached;

  try {
    const res = await fetch('/api/voice/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, lang }),
    });
    if (!res.ok) return null;
    const blob = await res.blob();
    if (!blob.size) return null;
    if (clientTtsCache.size >= 64) {
      const oldest = clientTtsCache.keys().next().value;
      if (oldest) clientTtsCache.delete(oldest);
    }
    clientTtsCache.set(key, blob);
    return blob;
  } catch {
    return null;
  }
}

function speakWithBrowserSpeech(text: string, lang: UiLang): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.98;
      utter.lang = lang === 'es' ? 'es-US' : lang === 'pt' ? 'pt-BR' : 'en-US';
      const voices = window.speechSynthesis.getVoices?.() ?? [];
      const chosen =
        voices.find(
          (v) =>
            v.lang.toLowerCase().startsWith(lang) &&
            /ava|natural|aria|jenny|paloma|francisca|google|zira/i.test(v.name)
        ) ?? voices.find((v) => v.lang.toLowerCase().startsWith(lang));
      if (chosen) utter.voice = chosen;

      let settled = false;
      const done = () => {
        if (!settled) {
          settled = true;
          resolve();
        }
      };
      utter.onend = done;
      utter.onerror = done;
      window.speechSynthesis.speak(utter);
      window.setTimeout(done, Math.min(22000, Math.max(4000, text.length * 85)));
    } catch {
      resolve();
    }
  });
}

export function stopAvaVoice(): void {
  activeSeq += 1;
  if (activeAudio) {
    activeAudio.onended = null;
    activeAudio.onerror = null;
    try {
      activeAudio.pause();
      activeAudio.src = '';
    } catch {
      // Ignore cleanup errors
    }
  }
  if (activeAudioUrl) {
    try {
      URL.revokeObjectURL(activeAudioUrl);
    } catch {
      // Ignore revoke errors
    }
    activeAudioUrl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speechSynthesis errors
    }
  }
}

export async function speakWithAvaVoice(text: string, lang: UiLang = 'en'): Promise<void> {
  const clean = text.trim();
  if (!clean) return;

  stopAvaVoice();
  const seq = activeSeq;
  const chunks = chunkText(clean, 200);

  if (!activeAudio && typeof Audio !== 'undefined') {
    activeAudio = new Audio();
    activeAudio.preload = 'auto';
  }

  for (let i = 0; i < chunks.length; i += 1) {
    if (seq !== activeSeq) return;
    const chunk = chunks[i];
    if (i + 1 < chunks.length) {
      void fetchTtsChunk(chunks[i + 1], lang);
    }

    const blob = await fetchTtsChunk(chunk, lang);
    if (seq !== activeSeq) return;

    if (blob && activeAudio) {
      const url = URL.createObjectURL(blob);
      activeAudioUrl = url;
      await new Promise<void>((resolve) => {
        const audio = activeAudio;
        if (!audio) {
          resolve();
          return;
        }
        const finish = () => {
          try {
            URL.revokeObjectURL(url);
          } catch {
            // Ignore revoke error
          }
          if (activeAudioUrl === url) activeAudioUrl = null;
          resolve();
        };
        audio.onended = finish;
        audio.onerror = finish;
        audio.src = url;
        audio.play().catch(async () => {
          finish();
          await speakWithBrowserSpeech(chunk, lang);
        });
      });
    } else {
      await speakWithBrowserSpeech(chunk, lang);
    }
  }
}
