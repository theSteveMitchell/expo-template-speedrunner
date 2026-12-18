#!/usr/bin/env node
// One-time project setup: pick a color preset and a visual style preset.
//
//   npm run setup                                # interactive
//   npm run setup -- --color teal --style pill   # non-interactive
//
// Writes app/config/theme.json and app/config/mapping.json, then removes the
// unused presets, this script, and the "setup" npm script.

const fs = require('node:fs')
const path = require('node:path')
const readline = require('node:readline/promises')
const { parseArgs } = require('node:util')

const root = path.resolve(__dirname, '..')
const configDir = path.join(root, 'app', 'config')
const presetsDir = path.join(configDir, 'themes')
const pkgPath = path.join(root, 'package.json')

const listPresets = (kind) =>
  fs.readdirSync(path.join(presetsDir, kind))
    .filter(f => f.endsWith('.json'))
    .map(f => path.basename(f, '.json'))
    .sort()

const fail = (message) => {
  console.error(`setup: ${message}`)
  process.exit(1)
}

const choose = async (rl, label, options, fallback) => {
  const def = options.includes(fallback) ? fallback : options[0]
  while (true) {
    const answer = (await rl.question(`${label} (${options.join(', ')}) [${def}]: `)).trim().toLowerCase()
    if (!answer) return def
    if (options.includes(answer)) return answer
    console.log(`  "${answer}" isn't an option.`)
  }
}

const main = async () => {
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'))
  if (pkg.name === 'expo-template-speedrunner') {
    fail('this is the template itself. Run setup in a project created from the template.')
  }
  if (!fs.existsSync(presetsDir)) fail('presets not found; setup has probably already run.')

  const { values } = parseArgs({
    options: {
      color: { type: 'string' },
      style: { type: 'string' }
    }
  })

  const colors = listPresets('colors')
  const styles = listPresets('styles')
  let { color, style } = values

  if (!color || !style) {
    if (!process.stdin.isTTY) fail(`not interactive; pass --color <${colors.join('|')}> and --style <${styles.join('|')}>.`)
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
    color ??= await choose(rl, 'Color', colors, 'orange')
    style ??= await choose(rl, 'Style', styles, 'rounded')
    rl.close()
  }

  if (!colors.includes(color)) fail(`unknown color "${color}". Options: ${colors.join(', ')}`)
  if (!styles.includes(style)) fail(`unknown style "${style}". Options: ${styles.join(', ')}`)

  fs.copyFileSync(path.join(presetsDir, 'colors', `${color}.json`), path.join(configDir, 'theme.json'))
  fs.copyFileSync(path.join(presetsDir, 'styles', `${style}.json`), path.join(configDir, 'mapping.json'))

  fs.rmSync(presetsDir, { recursive: true })
  fs.rmSync(__filename)
  const scriptsDir = path.dirname(__filename)
  if (fs.readdirSync(scriptsDir).length === 0) fs.rmdirSync(scriptsDir)

  delete pkg.scripts.setup
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n')

  console.log(`Theme set: ${color} colors, ${style} style.`)
  console.log('Edit app/config/theme.json (colors) or app/config/mapping.json (style) to customize further.')
}

main().catch(err => fail(err.message))
