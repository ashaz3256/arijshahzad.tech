// Built separately for Node and run by scripts/prerender.mjs after the main
// build. It turns the Quick view and the loading screen into plain HTML.
import { renderToStaticMarkup } from 'react-dom/server'
import { SITE } from './content/portfolio.ts'
import { Loading } from './ui/Loading.tsx'
import { QuickView } from './ui/QuickView.tsx'

export const site = SITE
export const quickHtml = () => renderToStaticMarkup(<QuickView />)
export const loadingHtml = () => renderToStaticMarkup(<Loading />)
