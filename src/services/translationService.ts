import type { LanguageCode } from '../types';

export type TranslatableContentType =
  | 'news'
  | 'announcement'
  | 'event'
  | 'general_notice'
  | 'admin_message';

export interface TranslatedFieldSet {
  title: string;
  body: string;
  excerpt?: string;
}

export interface TranslationApiResponse {
  ok: true;
  sourceLanguage: LanguageCode;
  targetLanguages: [LanguageCode, LanguageCode];
  provider: string;
  translations: Partial<Record<LanguageCode, TranslatedFieldSet>>;
}

export interface TranslationApiError {
  ok: false;
  code: string;
  error: string;
}

export interface TranslationServiceStatus {
  configured: boolean;
  provider: string;
  paidThirdPartyApiEnabled: boolean;
}

export async function fetchTranslationServiceStatus(): Promise<TranslationServiceStatus | null> {
  try {
    const res = await fetch('/api/translate/status', {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      ok?: boolean;
      configured?: boolean;
      provider?: string;
      paidThirdPartyApiEnabled?: boolean;
    };
    return {
      configured: Boolean(data.configured),
      provider: data.provider || 'Backend Translation Service',
      paidThirdPartyApiEnabled: Boolean(data.paidThirdPartyApiEnabled),
    };
  } catch {
    return null;
  }
}

/**
 * Calls the secure backend translation route (/api/translate).
 * Never exposes API keys in frontend code. On any error, returns a structured
 * error so the caller preserves original content and allows manual translation.
 */
export async function requestAutomaticTranslations(params: {
  sourceLanguage: LanguageCode;
  contentType: TranslatableContentType;
  adminApprovedExecution: boolean;
  fields: {
    title: string;
    body: string;
    excerpt?: string;
  };
}): Promise<TranslationApiResponse | TranslationApiError> {
  try {
    const res = await fetch('/api/translate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(params),
    });

    const data = (await res.json().catch(() => null)) as
      | TranslationApiResponse
      | TranslationApiError
      | null;

    if (!res.ok || !data || !data.ok) {
      return {
        ok: false,
        code: (data && !data.ok && data.code) || `HTTP_${res.status}`,
        error:
          (data && !data.ok && data.error) ||
          'Automatic translation could not be completed. Original content has been preserved for manual translation.',
      };
    }

    return data;
  } catch {
    return {
      ok: false,
      code: 'NETWORK_ERROR',
      error:
        'Unable to reach the backend translation service. Original content has been preserved so you can retry or translate manually.',
    };
  }
}
