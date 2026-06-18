import React from 'react'
import { limenConfig } from '../../../../limen.config'

// Design system tokens (base + themes). Imported once here.
import 'ui/tokens/base.css'
import 'ui/tokens/themes/default.css'
import 'ui/tokens/themes/dark.css'

// The "main" site drives the default language + theme (multi-site / white-label).
const mainSite = limenConfig.sites[0]

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={mainSite.defaultLocale} data-theme={mainSite.theme}>
      <body>{children}</body>
    </html>
  )
}
