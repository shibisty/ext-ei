import type { Language } from './languages';
import en, { type TranslationKey } from './en';
import ar from './ar';
import am from './am';
import bg from './bg';
import bn from './bn';
import ca from './ca';
import cs from './cs';
import da from './da';
import de from './de';
import el from './el';
import en_GB from './en_GB';
import en_US from './en_US';
import es from './es';
import es_419 from './es_419';
import et from './et';
import fa from './fa';
import fi from './fi';
import fil from './fil';
import fr from './fr';
import gu from './gu';
import he from './he';
import hi from './hi';
import hr from './hr';
import hu from './hu';
import id from './id';
import it from './it';
import ja from './ja';
import kn from './kn';
import ko from './ko';
import lt from './lt';
import lv from './lv';
import ml from './ml';
import mr from './mr';
import ms from './ms';
import nl from './nl';
import no from './no';
import pl from './pl';
import pt_BR from './pt_BR';
import pt_PT from './pt_PT';
import ro from './ro';
import ru from './ru';
import sk from './sk';
import sl from './sl';
import sr from './sr';
import sv from './sv';
import sw from './sw';
import ta from './ta';
import te from './te';
import th from './th';
import tr from './tr';
import uk from './uk';
import vi from './vi';
import zh_CN from './zh_CN';
import zh_TW from './zh_TW';

const dictionaries: Record<Language, Record<TranslationKey, string>> = {
  ar,
  am,
  bg,
  bn,
  ca,
  cs,
  da,
  de,
  el,
  en,
  en_GB,
  en_US,
  es,
  es_419,
  et,
  fa,
  fi,
  fil,
  fr,
  gu,
  he,
  hi,
  hr,
  hu,
  id,
  it,
  ja,
  kn,
  ko,
  lt,
  lv,
  ml,
  mr,
  ms,
  nl,
  no,
  pl,
  pt_BR,
  pt_PT,
  ro,
  ru,
  sk,
  sl,
  sr,
  sv,
  sw,
  ta,
  te,
  th,
  tr,
  uk,
  vi,
  zh_CN,
  zh_TW,
};

let currentLanguage: Language = 'en';

export function setLanguage(lang: Language): void {
  currentLanguage = lang;
}

export function getLanguage(): Language {
  return currentLanguage;
}

/** Simple `{var}` interpolation — no plurals/ICU, this app's strings don't need them. */
export function t(key: TranslationKey, vars?: Record<string, string | number>): string {
  const dict = dictionaries[currentLanguage] ?? dictionaries.en;
  let str = dict[key] ?? dictionaries.en[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
    }
  }
  return str;
}

export type { TranslationKey };
export { LANGUAGES, isRtlLanguage, type Language } from './languages';
