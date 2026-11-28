import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

const ALLOWED_LANGUAGES = ['si', 'ta', 'en'] as const;
type LangCode = (typeof ALLOWED_LANGUAGES)[number];

const ALLOWED_CONTENT_TYPES = [
  'news',
  'announcement',
  'event',
  'general_notice',
  'admin_message',
] as const;
type ContentType = (typeof ALLOWED_CONTENT_TYPES)[number];

const LANGUAGE_NAMES: Record<LangCode, string> = {
  si: 'Sinhala (සිංහල)',
  ta: 'Tamil (தமிழ்)',
  en: 'English',
};

/* ---------------- IN-MEMORY SLIDING WINDOW RATE LIMITER ---------------- */
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipHits.get(ip) || []).filter((ts) => ts > windowStart);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

/* ---------------- STRUCTURED RETRY HELPER ---------------- */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isTransientError(err: unknown): boolean {
  const message = err instanceof Error ? err.message : String(err);
  return (
    message.includes('429') ||
    message.includes('503') ||
    message.includes('500') ||
    message.includes('UNAVAILABLE') ||
    message.includes('RESOURCE_EXHAUSTED')
  );
}

/* ---------------- TRANSLATION PROMPT & SCHEMA ---------------- */
function buildSystemInstruction(sourceLanguage: LangCode, targetLanguages: [LangCode, LangCode]): string {
  return [
    'You are the official trilingual institutional translator for the Sri Lanka Postal and Telecommunication Service Union (SLPTSU).',
    'Official institutional names (use exact equivalents when referenced):',
    '- English: Sri Lanka Postal and Telecommunication Service Union (SLPTSU)',
    '- Sinhala: ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය (SLPTSU)',
    '- Tamil: இலங்கை அஞ்சல் மற்றும் தொலைத்தொடர்பு சேவை சங்கம் (SLPTSU)',
    `Translate the provided ${LANGUAGE_NAMES[sourceLanguage]} institutional union content accurately into ${LANGUAGE_NAMES[targetLanguages[0]]} and ${LANGUAGE_NAMES[targetLanguages[1]]}.`,
    'MANDATORY ACCURACY & PRESERVATION RULES:',
    '1. Maintain a formal, dignified Sri Lankan public-sector trade union tone in Sinhala Unicode, Tamil Unicode, and English.',
    '2. Preserve all formatting accurately: line breaks, paragraph spacing, numbered lists, and bullet points.',
    '3. Preserve dates, currency figures (e.g. Rs. 50,000, Rs. 150,000), numbers, times, percentages, and official grades accurately.',
    '4. NEVER translate or alter Membership IDs (e.g. SLPTSU-2026-0104), official circular/document/application/welfare reference numbers (e.g. CIR-2026-04, APP-2026-0091, WLF-2026-0038, EMP-PD-44102), NIC numbers, email addresses, telephone numbers, or URLs.',
    '5. Do NOT unnecessarily translate personal names of officers or members; keep personal names accurate and recognizable.',
    '6. Output strictly valid JSON matching the requested schema with no markdown fences or commentary.',
  ].join('\n');
}

interface TranslateFieldsInput {
  title: string;
  body: string;
  excerpt?: string;
}

interface TranslateRequestPayload {
  sourceLanguage: LangCode;
  contentType: ContentType;
  adminApprovedExecution: boolean;
  fields: TranslateFieldsInput;
}

function validateTranslatePayload(
  raw: unknown
): { ok: true; data: TranslateRequestPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Invalid JSON request body.' };
  }
  const obj = raw as Record<string, unknown>;

  if (obj.adminApprovedExecution !== true) {
    return {
      ok: false,
      error:
        'Automatic translation requires explicit Central Administrator approval in Central Settings.',
    };
  }

  const sourceLanguage = obj.sourceLanguage;
  if (
    typeof sourceLanguage !== 'string' ||
    !(ALLOWED_LANGUAGES as readonly string[]).includes(sourceLanguage)
  ) {
    return { ok: false, error: 'sourceLanguage must be one of: si, ta, en.' };
  }

  const contentType = obj.contentType;
  if (
    typeof contentType !== 'string' ||
    !(ALLOWED_CONTENT_TYPES as readonly string[]).includes(contentType)
  ) {
    return { ok: false, error: 'Invalid contentType supplied.' };
  }

  if (!obj.fields || typeof obj.fields !== 'object') {
    return { ok: false, error: 'fields object is required.' };
  }

  const fields = obj.fields as Record<string, unknown>;
  const title = typeof fields.title === 'string' ? fields.title.trim() : '';
  const body = typeof fields.body === 'string' ? fields.body.trim() : '';
  const excerpt = typeof fields.excerpt === 'string' ? fields.excerpt.trim() : '';

  if (!title || title.length > 300) {
    return { ok: false, error: 'Title is required and must be 300 characters or fewer.' };
  }
  if (!body || body.length > 10000) {
    return { ok: false, error: 'Body text is required and must be 10,000 characters or fewer.' };
  }
  if (excerpt.length > 800) {
    return { ok: false, error: 'Excerpt must be 800 characters or fewer.' };
  }
  if (title.length + body.length + excerpt.length > 12000) {
    return { ok: false, error: 'Total content length exceeds the 12,000 character translation limit.' };
  }

  return {
    ok: true,
    data: {
      sourceLanguage: sourceLanguage as LangCode,
      contentType: contentType as ContentType,
      adminApprovedExecution: true,
      fields: {
        title,
        body,
        excerpt: excerpt || undefined,
      },
    },
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  /* Health & Translation Service Capability Check (Never exposes keys) */
  app.get('/api/translate/status', (_req: Request, res: Response) => {
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    const configured = Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY');
    res.json({
      ok: true,
      configured,
      provider: 'Google Gemini Free-Tier Backend (gemini-4-hydrogen)',
      paidThirdPartyApiEnabled: false,
    });
  });

  /* Secure Server-Side Automatic Multilingual Translation Endpoint */
  app.post('/api/translate', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        error:
          'Too many translation requests. Please wait a minute or complete translations manually.',
      });
      return;
    }

    const validation = validateTranslatePayload(req.body);
    if (!validation.ok) {
      res.status(400).json({
        ok: false,
        code: 'INVALID_REQUEST',
        error: validation.error,
      });
      return;
    }

    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        ok: false,
        code: 'TRANSLATION_SERVICE_UNCONFIGURED',
        error:
          'Server-side translation API key is not configured. Original content has been preserved so you can enter translations manually.',
      });
      return;
    }

    const { sourceLanguage, contentType, fields } = validation.data;
    const targetLanguages = ALLOWED_LANGUAGES.filter((l) => l !== sourceLanguage) as [
      LangCode,
      LangCode,
    ];
    const includeExcerpt = Boolean(fields.excerpt);

    const buildLangSchema = () => {
      const properties: Record<string, { type: Type; description: string }> = {
        title: { type: Type.STRING, description: 'Translated headline or title' },
        body: {
          type: Type.STRING,
          description: 'Translated full body preserving paragraphs, line breaks, dates, and IDs',
        },
      };
      const required = ['title', 'body'];
      if (includeExcerpt) {
        properties.excerpt = {
          type: Type.STRING,
          description: 'Translated short summary excerpt',
        };
        required.push('excerpt');
      }
      return {
        type: Type.OBJECT,
        properties,
        required,
      };
    };

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        [targetLanguages[0]]: buildLangSchema(),
        [targetLanguages[1]]: buildLangSchema(),
      },
      required: [targetLanguages[0], targetLanguages[1]],
    };

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const userPrompt = JSON.stringify(
      {
        contentType,
        sourceLanguage,
        targetLanguages,
        originalContent: {
          title: fields.title,
          ...(includeExcerpt ? { excerpt: fields.excerpt } : {}),
          body: fields.body,
        },
      },
      null,
      2
    );

    let lastError: unknown = null;
    for (let attempt = 0; attempt <= 2; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: MODEL_NAME,
          contents: userPrompt,
          config: {
            systemInstruction: buildSystemInstruction(sourceLanguage, targetLanguages),
            responseMimeType: 'application/json',
            responseSchema,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        });

        const rawText = (response.text || '').trim();
        if (!rawText) {
          throw new Error('Empty translation response received from translation model.');
        }

        const parsed = JSON.parse(rawText) as Record<
          string,
          { title?: string; body?: string; excerpt?: string }
        >;

        const t0 = parsed[targetLanguages[0]];
        const t1 = parsed[targetLanguages[1]];
        if (!t0?.title || !t0?.body || !t1?.title || !t1?.body) {
          throw new Error('Incomplete multilingual payload returned by translation model.');
        }

        res.json({
          ok: true,
          sourceLanguage,
          targetLanguages,
          provider: MODEL_NAME,
          translations: {
            [targetLanguages[0]]: {
              title: String(t0.title).trim(),
              body: String(t0.body).trim(),
              ...(includeExcerpt && t0.excerpt ? { excerpt: String(t0.excerpt).trim() } : {}),
            },
            [targetLanguages[1]]: {
              title: String(t1.title).trim(),
              body: String(t1.body).trim(),
              ...(includeExcerpt && t1.excerpt ? { excerpt: String(t1.excerpt).trim() } : {}),
            },
          },
        });
        return;
      } catch (err) {
        lastError = err;
        if (attempt < 2 && isTransientError(err)) {
          await sleep(500 * Math.pow(2, attempt));
          continue;
        }
        break;
      }
    }

    console.error('[SLPTSU Translation API] Request failed:', lastError instanceof Error ? lastError.message : 'Unknown error');
    res.status(502).json({
      ok: false,
      code: 'TRANSLATION_FAILED',
      error:
        'Automatic translation is temporarily unavailable. Your original content has been preserved — please retry or complete the other two languages manually.',
    });
  });

  /* Vite Dev Middleware or Static Production Bundle */
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SLPTSU Full-Stack Server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
