// default styles
import 'normalize.css'
import 'katex/dist/katex.css'
import 'markdown-it-admon/styles/admonition.css'
import 'confluencer/styles/status.css'
import '../css/github.css'
import '../css/screen.css'
import '../css/print.css'

import mermaid from 'mermaid'

import { createConnection } from './reload'
import { aTargetBlank } from './aTargetBlank'

createConnection()
aTargetBlank()

// Render ```mermaid fences (emitted as <pre class="mermaid"> by config.js).
// A file save triggers a full page reload, so this re-runs on every change.
const dark = document.documentElement.dataset.theme === 'dark'
mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'default' })
const runMermaid = () => mermaid.run({ querySelector: '.mermaid' })
if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', runMermaid)
} else {
  runMermaid()
}
