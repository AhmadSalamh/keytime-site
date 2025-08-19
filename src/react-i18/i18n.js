import i18n from 'i18next';
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'ar', // Fallback language is English
    debug: true,
    detection: {
      order: ['localStorage', 'queryString', 'cookie', 'navigator'],
      cache: ['localStorage'],
      lookupLocalStorage: 'i18nextLng', // Custom key for localStorage
    },
    interpolation: {
      escapeValue: false,
    },
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },
    lng: 'ar', // Set default language to Arabic
  });

export default i18n;
