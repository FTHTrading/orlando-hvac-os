import { NextResponse } from 'next/server';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { z } from 'zod';
import type { UiLang } from '@/lib/i18n/dictionaries';

const execFileAsync = promisify(execFile);

const TtsRequestSchema = z.object({
  text: z.string().trim().min(1).max(500),
  lang: z.enum(['en', 'es', 'pt']).default('en'),
});

// Unified executive voice persona matching lisa.unykorn.ai across EN, ES, and PT
const UNIFIED_EXECUTIVE_VOICE = 'en-US-AvaMultilingualNeural';

const TTS_MEMORY_CACHE = new Map<string, Buffer>();
const MAX_CACHE_ENTRIES = 64;

function resolveEdgeTtsBinary(): string {
  const configured = process.env.EDGE_TTS_PATH?.trim();
  if (configured && fs.existsSync(configured)) {
    return configured;
  }

  const windowsDefault =
    'C:\\Users\\Kevan\\AppData\\Local\\Python\\pythoncore-3.14-64\\Scripts\\edge-tts.exe';
  if (fs.existsSync(windowsDefault)) {
    return windowsDefault;
  }

  return 'edge-tts';
}

function getCacheKey(lang: UiLang, text: string): string {
  return `${lang}::${UNIFIED_EXECUTIVE_VOICE}::${text}`;
}

export async function POST(request: Request) {
  let bodyJson: unknown;
  try {
    bodyJson = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body' }, { status: 400 });
  }

  const parsed = TtsRequestSchema.safeParse(bodyJson);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid TTS input' },
      { status: 400 }
    );
  }

  const { text, lang } = parsed.data;
  const cacheKey = getCacheKey(lang, text);
  const cached = TTS_MEMORY_CACHE.get(cacheKey);
  if (cached) {
    return new NextResponse(new Uint8Array(cached), {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'X-Voice-Persona': UNIFIED_EXECUTIVE_VOICE,
        'X-Voice-Language': lang,
        'X-Voice-Cache': 'HIT',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  }

  const binary = resolveEdgeTtsBinary();
  const tempFile = path.join(os.tmpdir(), `hvac-tts-${crypto.randomUUID()}.mp3`);

  try {
    await execFileAsync(
      binary,
      ['--voice', UNIFIED_EXECUTIVE_VOICE, '--text', text, '--write-media', tempFile],
      { timeout: 12000, windowsHide: true }
    );

    const audioBuffer = await fsp.readFile(tempFile);
    if (!audioBuffer.length) {
      return NextResponse.json(
        { ok: false, fallback: 'browser_speech', error: 'Empty TTS synthesis output' },
        { status: 503 }
      );
    }

    if (TTS_MEMORY_CACHE.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = TTS_MEMORY_CACHE.keys().next().value;
      if (oldestKey) TTS_MEMORY_CACHE.delete(oldestKey);
    }
    TTS_MEMORY_CACHE.set(cacheKey, audioBuffer);

    return new NextResponse(new Uint8Array(audioBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'X-Voice-Persona': UNIFIED_EXECUTIVE_VOICE,
        'X-Voice-Language': lang,
        'X-Voice-Cache': 'MISS',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        fallback: 'browser_speech',
        error: err instanceof Error ? err.message : 'TTS binary unavailable',
      },
      { status: 503 }
    );
  } finally {
    await fsp.unlink(tempFile).catch(() => undefined);
  }
}
