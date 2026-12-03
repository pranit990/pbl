import { en, hi, ur } from './locales/en_hi_ur';
import { mr, gu, pa } from './locales/west_north';
import { bn, or, as } from './locales/east';
import { te, ta } from './locales/south_1';
import { kn, ml } from './locales/south_2';

export const translations = {
  en,
  hi,
  bn,
  mr,
  te,
  ta,
  gu,
  kn,
  ml,
  pa,
  or,
  as,
  ur,
};

export function translate(langCode, key) {
  const dict = translations[langCode] || translations.en;
  return dict[key] ?? translations.en[key] ?? key;
}
