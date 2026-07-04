import { getLocales } from 'expo-localization';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import LoadingScreen from '../components/LoadingScreen';
import i18n from '../i18n';
import { getStoredLanguage, storeLanguage } from '../storage/languageStorage';

const LanguageContext = createContext(null);
const supported = ['en', 'he'];

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState('en');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getStoredLanguage()
      .then((stored) => {
        const detected = getLocales()[0]?.languageCode;
        const selected = supported.includes(stored) ? stored : supported.includes(detected) ? detected : 'en';
        i18n.locale = selected;
        if (active) setLanguageState(selected);
      })
      .catch(() => {
        i18n.locale = 'en';
        if (active) setLanguageState('en');
      })
      .finally(() => active && setIsLoading(false));
    return () => { active = false; };
  }, []);

  const setLanguage = useCallback(async (nextLanguage) => {
    const selected = supported.includes(nextLanguage) ? nextLanguage : 'en';
    i18n.locale = selected;
    setLanguageState(selected);
    await storeLanguage(selected);
  }, []);

  const t = useCallback((key, options) => i18n.t(key, options), [language]);
  const value = useMemo(
    () => ({ isRtl: language === 'he', language, locale: language === 'he' ? 'he-IL' : 'en-US', setLanguage, t }),
    [language, setLanguage, t]
  );

  if (isLoading) return <LoadingScreen label={i18n.t('common.loading')} />;
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
