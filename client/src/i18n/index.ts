import { zh, type LocaleKey } from "./zh";
import { en } from "./en";
import { useAppStore, type Locale } from "../stores/useAppStore";

const dictionaries: Record<Locale, Record<LocaleKey, string>> = { zh, en };

function resolve(key: LocaleKey, params?: Record<string, string>): string {
  const locale = useAppStore.getState().locale;
  let text = dictionaries[locale][key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(`{${k}}`, v);
    }
  }
  return text;
}

/** Standalone translate — usable outside React components */
export { resolve as t };

/** React hook — re-renders on locale change */
export function useTranslation() {
  const locale = useAppStore((s) => s.locale);

  function t(key: LocaleKey, params?: Record<string, string>): string {
    let text = dictionaries[locale][key] ?? key;
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        text = text.replace(`{${k}}`, v);
      }
    }
    return text;
  }

  return { t, locale };
}
