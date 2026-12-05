import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from '../../locales/en.json'
import pt from '../../locales/pt.json'
import { idiomaInicial } from './idioma'

// Mantém o <html lang> e o título da aba no idioma escolhido.
function refletirNoDocumento(idioma: string) {
  document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : idioma
  document.title = i18n.t('documento.titulo')
}

i18n.on('languageChanged', refletirNoDocumento)

void i18n.use(initReactI18next).init({
  resources: { pt: { translation: pt }, en: { translation: en } },
  lng: idiomaInicial(typeof navigator === 'undefined' ? [] : navigator.languages),
  fallbackLng: 'pt',
  interpolation: { escapeValue: false },
})

export { i18n }
