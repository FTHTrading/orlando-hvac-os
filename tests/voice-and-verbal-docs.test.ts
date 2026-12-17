import { describe, expect, it } from 'vitest';
import {
  answerVoiceConciergeQuery,
  parseVerbalDocumentCommand,
  VOICE_WALKTHROUGH_STOPS,
} from '@/lib/voice/verbal-parser';
import { POST as ttsPost } from '@/app/api/voice/tts/route';

describe('trilingual voice walkthrough, verbal doc parser, and neural TTS', () => {
  it('parses English, Spanish, and Portuguese verbal document fill commands', () => {
    const en = parseVerbalDocumentCommand(
      'Fill quote for Maria Silva at 9420 Narcoossee Rd Lake Nona 4 ton 12 SEER OUC 407-555-0148 maria@example.com in Spanish',
      'en'
    );
    expect(en.homeownerName).toBe('Maria Silva');
    expect(en.propertyAddress).toBe('9420 Narcoossee Rd');
    expect(en.city).toBe('Lake Nona');
    expect(en.tonnage).toBe('40');
    expect(en.seer).toBe('12');
    expect(en.utility).toBe('OUC');
    expect(en.phone).toBe('(407) 555-0148');
    expect(en.email).toBe('maria@example.com');
    expect(en.detectedLang).toBe('es');
    expect(en.summary).toContain('Español');

    const pt = parseVerbalDocumentCommand(
      'Preencher proposta para Carlos Souza em 1420 Lakeshore Blvd Kissimmee 3.5 toneladas 14 SEER KUA 407-555-0192 em portugues',
      'en'
    );
    expect(pt.homeownerName).toBe('Carlos Souza');
    expect(pt.city).toBe('Kissimmee');
    expect(pt.tonnage).toBe('35');
    expect(pt.seer).toBe('14');
    expect(pt.utility).toBe('KUA');
    expect(pt.detectedLang).toBe('pt');
    expect(pt.summary).toContain('Português');
  });

  it('provides 6 distinct localized walkthrough stops and concierge answers across EN, ES, PT', () => {
    expect(VOICE_WALKTHROUGH_STOPS.en).toHaveLength(6);
    expect(VOICE_WALKTHROUGH_STOPS.es).toHaveLength(6);
    expect(VOICE_WALKTHROUGH_STOPS.pt).toHaveLength(6);

    for (let i = 0; i < 6; i += 1) {
      expect(VOICE_WALKTHROUGH_STOPS.es[i].title).not.toBe(VOICE_WALKTHROUGH_STOPS.en[i].title);
      expect(VOICE_WALKTHROUGH_STOPS.pt[i].title).not.toBe(VOICE_WALKTHROUGH_STOPS.en[i].title);
    }

    const ansEs = answerVoiceConciergeQuery('como llenar pdfs por voz?', 'es', 'Climate Co');
    const ansPt = answerVoiceConciergeQuery('qual o preco mensal?', 'pt', 'Climate Co');
    expect(ansEs).toContain('Climate Co');
    expect(ansPt).toContain('$299 por mes');
  });

  it('validates TTS input and returns MP3 audio or explicit browser fallback on headless CI', async () => {
    const badReq = new Request('http://localhost:3000/api/voice/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: '', lang: 'en' }),
    });
    const badRes = await ttsPost(badReq);
    expect(badRes.status).toBe(400);

    const goodReq = new Request('http://localhost:3000/api/voice/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: 'Welcome to Central Florida Climate Craft.', lang: 'en' }),
    });
    const goodRes = await ttsPost(goodReq);
    if (goodRes.status === 200) {
      expect(goodRes.headers.get('Content-Type')).toBe('audio/mpeg');
      expect(goodRes.headers.get('X-Voice-Persona')).toBe('en-US-AvaMultilingualNeural');
      const buf = await goodRes.arrayBuffer();
      expect(buf.byteLength).toBeGreaterThan(1000);
    } else {
      expect(goodRes.status).toBe(503);
      const body = (await goodRes.json()) as { fallback?: string };
      expect(body.fallback).toBe('browser_speech');
    }
  });
});
