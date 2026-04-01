import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';


import en from './locales/en.json';
import hi from './locales/hi.json';
import bn from './locales/bn.json';



const deviceLanguage =
  (Localization.locale && Localization.locale.split('-')[0]) || 'en';

i18n.use(initReactI18next).init({
  compatibilityJSON: 'v3',
  lng: deviceLanguage, 
  fallbackLng: 'en',
  resources: {
    en: { translation: en },
    hi: { translation: hi },
    bn: { translation: bn },
  },
  interpolation: {
    escapeValue: false, 
  },
});

export default i18n;