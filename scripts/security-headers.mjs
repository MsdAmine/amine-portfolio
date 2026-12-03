import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export function policyForHtml(html) {
  const hashes = { script: [], style: [] }
  for (const match of html.matchAll(/<(script|style)\b([^>]*)>([\s\S]*?)<\/\1\s*>/gi)) {
    if (match[1] === 'script' && /\bsrc\s*=/i.test(match[2])) continue
    // The HTML parser normalizes CRLF/CR before CSP hashes the inline text.
    const text = match[3].replace(/\r\n?/g, '\n')
    hashes[match[1]].push(`'sha256-${createHash('sha256').update(text).digest('base64')}'`)
  }
  if (!hashes.script.length || !hashes.style.length) throw new Error('Expected initialization scripts and styles in built HTML')
  return [
    "default-src 'none'",
    "base-uri 'none'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'none'",
    `script-src 'self' ${[...new Set(hashes.script)].join(' ')}`,
    "script-src-attr 'none'",
    `style-src 'self' https://fonts.googleapis.com ${[...new Set(hashes.style)].join(' ')}`,
    "style-src-attr 'none'",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self'",
    "connect-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com",
  ].join('; ')
}

export function verifyPolicy(html, configured) {
  if (configured !== policyForHtml(html)) {
    throw new Error('CSP hashes/policy differ from the production HTML. Review the inline changes, run node scripts/security-headers.mjs --write, then rebuild and test with enforced headers.')
  }
}

async function main() {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  const configFile = new URL('../vercel.json', import.meta.url)
  const config = JSON.parse(await readFile(configFile, 'utf8'))
  const header = config.headers.find((rule) => rule.source === '/(.*)').headers.find((item) => item.key === 'Content-Security-Policy')
  if (process.argv.includes('--write')) {
    header.value = policyForHtml(html)
    await writeFile(configFile, `${JSON.stringify(config, null, 2)}\n`)
    console.log('Updated CSP from built HTML. Rebuild and validate before deployment.')
  } else {
    verifyPolicy(html, header.value)
    console.log('Security headers: production inline script/style hashes verified.')
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => { console.error(error.message); process.exitCode = 1 })
}
