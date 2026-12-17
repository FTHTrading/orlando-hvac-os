'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Mic,
  MicOff,
  Pause,
  Play,
  Send,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { useBrand } from '@/components/BrandProvider';
import type { UiLang } from '@/lib/i18n/dictionaries';
import {
  answerVoiceConciergeQuery,
  VOICE_WALKTHROUGH_STOPS,
} from '@/lib/voice/verbal-parser';

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const SPEECH_LANG_TAGS: Record<UiLang, string> = {
  en: 'en-US',
  es: 'es-US',
  pt: 'pt-BR',
};

const DOCK_COPY: Record<
  UiLang,
  {
    fabLabel: string;
    title: string;
    subtitle: string;
    playBtn: string;
    pauseBtn: string;
    resumeBtn: string;
    nextBtn: string;
    stopBtn: string;
    micStart: string;
    micListening: string;
    askPlaceholder: string;
    askBtn: string;
    jumpPrefix: string;
    speakingBadge: string;
    pausedBadge: string;
    idleBadge: string;
    noMicFallback: string;
  }
> = {
  en: {
    fabLabel: 'Executive Voice Walkthrough',
    title: 'Executive Voice & AI Concierge',
    subtitle: 'Trilingual (EN / ES / PT) studio voice guide matching lisa.unykorn.ai with instant Q&A.',
    playBtn: 'Play Walkthrough',
    pauseBtn: 'Pause',
    resumeBtn: 'Resume',
    nextBtn: 'Next Stop',
    stopBtn: 'Stop',
    micStart: 'Speak Question',
    micListening: 'Listening...',
    askPlaceholder: 'Ask by voice or type (pricing, PDFs, Tech tablet, Social AI)...',
    askBtn: 'Ask & Speak',
    jumpPrefix: 'Open',
    speakingBadge: 'SPEAKING (AVA NEURAL)',
    pausedBadge: 'PAUSED',
    idleBadge: 'READY (EN / ES / PT)',
    noMicFallback: 'Microphone speech recognition unavailable in this browser; type your question below.',
  },
  es: {
    fabLabel: 'Guia de Voz Ejecutiva',
    title: 'Voz Ejecutiva y Asistente IA',
    subtitle: 'Guia de voz de estudio en Espanol, Portugues e Ingles con preguntas instantaneas.',
    playBtn: 'Reproducir Guia',
    pauseBtn: 'Pausar',
    resumeBtn: 'Reanudar',
    nextBtn: 'Siguiente',
    stopBtn: 'Detener',
    micStart: 'Hablar Pregunta',
    micListening: 'Escuchando...',
    askPlaceholder: 'Pregunta por voz o escribe (precios, PDFs, Tecnico, Redes IA)...',
    askBtn: 'Preguntar',
    jumpPrefix: 'Abrir',
    speakingBadge: 'HABLANDO (AVA NEURAL)',
    pausedBadge: 'PAUSADO',
    idleBadge: 'LISTO (EN / ES / PT)',
    noMicFallback: 'Microfono no disponible en este navegador; escribe tu consulta abajo.',
  },
  pt: {
    fabLabel: 'Guia de Voz Executiva',
    title: 'Voz Executiva e Assistente IA',
    subtitle: 'Guia de voz de estudio em Portugues, Espanhol e Ingles com respostas instantaneas.',
    playBtn: 'Ouvir Guia',
    pauseBtn: 'Pausar',
    resumeBtn: 'Continuar',
    nextBtn: 'Proximo',
    stopBtn: 'Parar',
    micStart: 'Falar Pergunta',
    micListening: 'Ouvindo...',
    askPlaceholder: 'Pergunte por voz ou digite (precos, PDFs, Tecnico, Social IA)...',
    askBtn: 'Perguntar',
    jumpPrefix: 'Abrir',
    speakingBadge: 'FALANDO (AVA NEURAL)',
    pausedBadge: 'PAUSADO',
    idleBadge: 'PRONTO (EN / ES / PT)',
    noMicFallback: 'Microfone indisponivel neste navegador; digite sua pergunta abaixo.',
  },
};

function chunkTextForZeroCutoff(text: string, maxLen = 200): string[] {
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

export function VoiceConciergeDock() {
  const { lang } = useI18n();
  const { brand } = useBrand();
  const copy = DOCK_COPY[lang] ?? DOCK_COPY.en;
  const stops = VOICE_WALKTHROUGH_STOPS[lang] ?? VOICE_WALKTHROUGH_STOPS.en;

  const [open, setOpen] = useState(false);
  const [stopIndex, setStopIndex] = useState(0);
  const [playbackState, setPlaybackState] = useState<'idle' | 'speaking' | 'paused'>('idle');
  const [listening, setListening] = useState(false);
  const [question, setQuestion] = useState('');
  const [spokenBanner, setSpokenBanner] = useState<string>('');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const ttsCacheRef = useRef<Map<string, Blob>>(new Map());
  const seqRef = useRef(0);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  const stopPlayback = useCallback(() => {
    seqRef.current += 1;
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      try {
        audioRef.current.pause();
        audioRef.current.src = '';
      } catch {
        // Ignore cleanup errors
      }
    }
    if (audioUrlRef.current) {
      try {
        URL.revokeObjectURL(audioUrlRef.current);
      } catch {
        // Ignore revoke errors
      }
      audioUrlRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore speechSynthesis cleanup errors
      }
    }
    setPlaybackState('idle');
  }, []);

  useEffect(() => {
    return () => {
      stopPlayback();
      recognitionRef.current?.stop();
    };
  }, [stopPlayback]);

  const fetchTtsBlob = useCallback(async (text: string, voiceLang: UiLang): Promise<Blob | null> => {
    const key = `${voiceLang}::${text}`;
    const existing = ttsCacheRef.current.get(key);
    if (existing) return existing;

    try {
      const res = await fetch('/api/voice/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, lang: voiceLang }),
      });
      if (!res.ok) return null;
      const blob = await res.blob();
      if (!blob.size) return null;
      ttsCacheRef.current.set(key, blob);
      return blob;
    } catch {
      return null;
    }
  }, []);

  const speakBrowserFallback = useCallback(
    (text: string, voiceLang: UiLang, seq: number): Promise<void> => {
      return new Promise((resolve) => {
        if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
          resolve();
          return;
        }
        try {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(text);
          utter.rate = 0.98;
          utter.lang = SPEECH_LANG_TAGS[voiceLang];
          const voices = window.speechSynthesis.getVoices?.() ?? [];
          const preferred =
            voices.find(
              (v) =>
                v.lang.toLowerCase().startsWith(voiceLang) &&
                /ava|natural|aria|jenny|paloma|francisca|google|zira/i.test(v.name)
            ) ?? voices.find((v) => v.lang.toLowerCase().startsWith(voiceLang));
          if (preferred) utter.voice = preferred;
          let finished = false;
          const finish = () => {
            if (!finished) {
              finished = true;
              resolve();
            }
          };
          utter.onstart = () => {
            if (seq === seqRef.current) setPlaybackState('speaking');
          };
          utter.onend = finish;
          utter.onerror = finish;
          window.speechSynthesis.speak(utter);
          window.setTimeout(finish, Math.min(24000, Math.max(4500, text.length * 85)));
        } catch {
          resolve();
        }
      });
    },
    []
  );

  const speakText = useCallback(
    async (text: string, voiceLang: UiLang, onComplete?: () => void) => {
      stopPlayback();
      const seq = seqRef.current;
      const chunks = chunkTextForZeroCutoff(text, 200);
      setSpokenBanner(text);
      setPlaybackState('speaking');

      if (!audioRef.current && typeof Audio !== 'undefined') {
        audioRef.current = new Audio();
        audioRef.current.preload = 'auto';
      }

      for (let i = 0; i < chunks.length; i += 1) {
        if (seq !== seqRef.current) return;
        const chunk = chunks[i];
        if (i + 1 < chunks.length) {
          void fetchTtsBlob(chunks[i + 1], voiceLang);
        }

        const blob = await fetchTtsBlob(chunk, voiceLang);
        if (seq !== seqRef.current) return;

        if (blob && audioRef.current) {
          const url = URL.createObjectURL(blob);
          audioUrlRef.current = url;
          await new Promise<void>((resolve) => {
            const player = audioRef.current;
            if (!player) {
              resolve();
              return;
            }
            const done = () => {
              try {
                URL.revokeObjectURL(url);
              } catch {
                // Ignore
              }
              if (audioUrlRef.current === url) audioUrlRef.current = null;
              resolve();
            };
            player.onended = done;
            player.onerror = done;
            player.src = url;
            player.play().catch(async () => {
              done();
              await speakBrowserFallback(chunk, voiceLang, seq);
            });
          });
        } else {
          await speakBrowserFallback(chunk, voiceLang, seq);
        }
      }

      if (seq === seqRef.current) {
        setPlaybackState('idle');
        onComplete?.();
      }
    },
    [fetchTtsBlob, speakBrowserFallback, stopPlayback]
  );

  const handlePlayWalkthrough = (idx = stopIndex) => {
    const targetStop = stops[idx] ?? stops[0];
    setStopIndex(idx);
    void speakText(`${targetStop.title}. ${targetStop.text}`, lang);
  };

  const handleTogglePause = () => {
    if (audioRef.current && audioRef.current.src && !audioRef.current.ended) {
      if (audioRef.current.paused) {
        void audioRef.current.play();
        setPlaybackState('speaking');
      } else {
        audioRef.current.pause();
        setPlaybackState('paused');
      }
      return;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (playbackState === 'paused') {
        window.speechSynthesis.resume();
        setPlaybackState('speaking');
      } else if (playbackState === 'speaking') {
        window.speechSynthesis.pause();
        setPlaybackState('paused');
      }
    }
  };

  const handleAsk = (textInput: string) => {
    const clean = textInput.trim();
    if (!clean) return;
    const reply = answerVoiceConciergeQuery(clean, lang, brand.companyName);
    setQuestion('');
    void speakText(reply, lang);
  };

  const handleToggleMic = () => {
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }
    if (typeof window === 'undefined') return;
    const SpeechRecCtor = (
      window as unknown as {
        SpeechRecognition?: new () => BrowserSpeechRecognition;
        webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
      }
    ).SpeechRecognition ??
      (
        window as unknown as {
          webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
        }
      ).webkitSpeechRecognition;

    if (!SpeechRecCtor) {
      setSpokenBanner(copy.noMicFallback);
      return;
    }

    const rec = new SpeechRecCtor();
    rec.lang = SPEECH_LANG_TAGS[lang];
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim() ?? '';
      if (transcript) {
        setQuestion(transcript);
        handleAsk(transcript);
      }
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };

  const currentStop = stops[stopIndex] ?? stops[0];

  return (
    <div className="fixed bottom-5 right-5 z-50 print:hidden">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={copy.fabLabel}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/80 bg-slate-950/90 px-4 py-3 text-xs font-bold text-white shadow-xl backdrop-blur-xl transition hover:scale-[1.02] hover:bg-slate-900"
        >
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
          <Volume2 className="h-4 w-4 text-sky-300" />
          <span>{copy.fabLabel}</span>
          <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[10px] uppercase text-sky-200">
            {lang}
          </span>
        </button>
      ) : (
        <aside
          aria-label={copy.title}
          className="glass-panel w-[355px] max-w-[calc(100vw-2rem)] rounded-3xl border border-slate-200/90 bg-white/95 p-5 shadow-2xl backdrop-blur-2xl sm:w-[390px]"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="font-mono text-[10px] font-bold uppercase text-glacial-600">
                  {playbackState === 'speaking'
                    ? copy.speakingBadge
                    : playbackState === 'paused'
                      ? copy.pausedBadge
                      : copy.idleBadge}
                </span>
              </div>
              <h2 className="mt-1 font-display text-base font-bold text-slate-900">{copy.title}</h2>
              <p className="text-[11px] leading-snug text-slate-600">{copy.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                stopPlayback();
                setOpen(false);
              }}
              aria-label="Close voice dock"
              className="rounded-xl border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Walkthrough Stop Card */}
          <div className="mt-3 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-3.5 text-xs">
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold text-glacial-700">
              <span>{currentStop.title}</span>
              <span>
                {stopIndex + 1}/{stops.length}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              {spokenBanner || currentStop.text}
            </p>
            <div className="mt-2 flex items-center justify-between gap-2">
              <Link
                href={currentStop.route}
                className="inline-flex items-center gap-1 font-bold text-glacial-600 hover:underline"
              >
                {copy.jumpPrefix} <ArrowRight className="h-3 w-3" />
              </Link>
              <div className="flex gap-1">
                {stops.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={s.title}
                    onClick={() => handlePlayWalkthrough(idx)}
                    className={`h-2 w-4 rounded-full transition ${
                      idx === stopIndex ? 'bg-glacial-500' : 'bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Transport Controls */}
          <div className="mt-3 flex flex-wrap gap-2">
            {playbackState === 'idle' ? (
              <button
                type="button"
                onClick={() => handlePlayWalkthrough(stopIndex)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-glacial-500 px-3 py-2 text-xs font-bold text-white hover:bg-glacial-600"
              >
                <Play className="h-3.5 w-3.5" /> {copy.playBtn}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleTogglePause}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800"
              >
                {playbackState === 'paused' ? (
                  <>
                    <Play className="h-3.5 w-3.5" /> {copy.resumeBtn}
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" /> {copy.pauseBtn}
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => handlePlayWalkthrough((stopIndex + 1) % stops.length)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-900 hover:bg-slate-50"
            >
              {copy.nextBtn} <ArrowRight className="h-3.5 w-3.5" />
            </button>

            {playbackState !== 'idle' && (
              <button
                type="button"
                onClick={stopPlayback}
                aria-label={copy.stopBtn}
                className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                <Square className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Interactive Voice / Text Ask Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk(question);
            }}
            className="mt-3 flex items-center gap-2 border-t border-slate-200/80 pt-3"
          >
            <button
              type="button"
              onClick={handleToggleMic}
              aria-label={listening ? copy.micListening : copy.micStart}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                listening
                  ? 'animate-pulse bg-dispatch-500 text-white'
                  : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </button>
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={copy.askPlaceholder}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
            />
            <button
              type="submit"
              aria-label={copy.askBtn}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white hover:bg-slate-800"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </aside>
      )}
    </div>
  );
}
