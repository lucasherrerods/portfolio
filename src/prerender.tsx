import { renderToString } from 'react-dom/server'
import { App } from './app/App'
import './shared/i18n/i18n'

export function renderizar() {
  return renderToString(<App />)
}
