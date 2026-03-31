import { useState, useCallback } from 'react';
import { translations, Language } from '../i18n';

export function useTranslation() {
  const [language, setLanguage] = useState<Language>('bn');

  const t = useCallback((key: keyof typeof translations['en']) => {
    return translations[language][key] || translations['en'][key] || key;
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage(prev => prev === 'en' ? 'bn' : 'en');
  }, []);

  return { t, language, setLanguage, toggleLanguage };
}
