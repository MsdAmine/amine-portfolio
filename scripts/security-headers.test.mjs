import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { policyForHtml, verifyPolicy } from './security-headers.mjs'

test('hashes use HTML parser line endings on Windows and Unix', () => {
  const html = '<script>\nwindow.ready=true\n</script><style>\nbody{margin:0}\n</style>'
  assert.equal(policyForHtml(html), policyForHtml(html.replaceAll('\n', '\r\n')))
})

test('production HTML matches the committed policy without broad inline/eval permission', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'))
  const policy = config.headers[0].headers.find((h) => h.key === 'Content-Security-Policy').value
  assert.doesNotThrow(() => verifyPolicy(html, policy))
  assert(!policy.includes('unsafe-inline') && !policy.includes('unsafe-eval') && !policy.includes('*'))
  assert.throws(() => verifyPolicy(html + '<script>window.unreviewed=true</script>', policy))
  assert.throws(() => verifyPolicy(html + '<style>body{color:red}</style>', policy))
})
