import { Button } from 'ui'
import { limenConfig } from '../../../../limen.config'

/**
 * Demo home page for the Limen starter.
 * Shows what the config drives — languages, themes, bricks — with no dead code.
 */
export default function Home() {
  return (
    <main style={{ maxWidth: 720, margin: '4rem auto', padding: '0 1.5rem', fontFamily: 'system-ui' }}>
      <h1>🧱 Limen</h1>
      <p>Born dockerized, modular, themable, i18n-ready and a11y-first.</p>

      <ul>
        <li><strong>Languages</strong>: {limenConfig.locales.join(', ')} (default: {limenConfig.fallbackLocale})</li>
        <li><strong>Themes</strong>: {limenConfig.themes.join(', ')}</li>
        <li><strong>Enabled bricks</strong>: {limenConfig.bricks.join(', ')}</li>
        <li><strong>Sites</strong>: {limenConfig.sites.map((s) => s.domain).join(', ')}</li>
      </ul>

      <p style={{ display: 'flex', gap: '0.75rem' }}>
        <a href="/admin"><Button>Open Payload admin →</Button></a>
        <Button variant="ghost">Secondary button</Button>
      </p>

      <p style={{ color: 'var(--color-muted, #666)' }}>
        Change the theme or languages in <code>limen.config.ts</code>: everything follows.
      </p>
    </main>
  )
}
