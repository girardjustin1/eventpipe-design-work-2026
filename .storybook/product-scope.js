/* Two design systems, one preview.
 *
 * Presto (the guest booking site) and EventPipe Admin (the back office) are
 * both Quasar themes. Each one restyles Quasar globally: its own brand
 * colours, font, button weight and component overrides. Loaded together as
 * they are, the second would overwrite the first.
 *
 * So every stylesheet that belongs to a product is scoped to that product, and
 * the preview sets <html data-ds="presto|admin"> from the page being shown.
 *
 *   productSassVariables()  gives each product's Sass its own Quasar variables
 *   scopeProductCss()       scopes the compiled CSS, at zero added specificity
 *
 * The scope is written with :where(), which adds no specificity. Each rule
 * therefore wins and loses against every other rule exactly as it did in the
 * product's own Storybook.
 */
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const norm = (p) => p.split(path.sep).join('/')

export const PRODUCTS = ['presto', 'admin']
const productDir = (name) => norm(path.join(root, 'products', name)) + '/'

/** Which product a file belongs to, or null for shared files. */
export function productOfFile(file = '') {
  const f = norm(file)
  return PRODUCTS.find((name) => f.startsWith(productDir(name))) || null
}

/* ---- Sass variables per product ------------------------------------------
 * The same job @quasar/vite-plugin's `sassVariables` option does for a single
 * theme: put the brand variables, then Quasar's defaults, ahead of every Sass
 * file and every <style lang="scss"> block. Here the variables file is picked
 * by which product the file sits in. */
const styleLang = (id) => {
  const [filename, rawQuery = ''] = id.split('?', 2)
  const query = new URLSearchParams(rawQuery)
  if (query.has('raw')) return null
  if (query.has('vue')) {
    if (query.get('type') !== 'style') return null
    return query.has('lang.scss') ? 'scss' : query.has('lang.sass') ? 'sass' : null
  }
  const m = /\.(?:module\.)?(scss|sass)$/.exec(filename)
  return m ? m[1] : null
}

export function productSassVariables() {
  return {
    name: 'eventpipe:product-sass-variables',
    enforce: 'pre',
    transform(src, id) {
      const lang = styleLang(id)
      const product = lang && productOfFile(id)
      if (!product) return null
      const variables = `${productDir(product)}src/css/quasar.variables.scss`
      if (norm(id.split('?')[0]) === variables) return null
      const sep = lang === 'sass' ? '\n' : ';\n'
      const prefix = [`@import '${variables}'`, "@import 'quasar/src/css/variables.sass'", ''].join(sep)
      // Sass wants @use and @forward first, so the imports go after the last one.
      const useIndex = Math.max(src.lastIndexOf('@use '), src.lastIndexOf('@forward '))
      if (useIndex === -1) return { code: prefix + src, map: null }
      const newLine = src.indexOf('\n', useIndex)
      if (newLine === -1) return { code: `${src}\n${prefix}`, map: null }
      return { code: src.slice(0, newLine + 1) + prefix + src.slice(newLine + 1), map: null }
    },
  }
}

/* ---- CSS scope per product ----------------------------------------------- */
const ROOT_RE = /^(:root|html)(?![\w-])/

export function scopeSelector(selector, product) {
  const attr = `[data-ds="${product}"]`
  const s = selector.trim()
  // `:root` and `html` are the scoped element itself.
  if (ROOT_RE.test(s)) return s.replace(ROOT_RE, `$1:where(${attr})`)
  return `:where(html${attr}) ${s}`
}

export function scopeProductCss() {
  return {
    postcssPlugin: 'eventpipe-scope-product-css',
    Once(cssRoot, { result }) {
      const product = productOfFile(cssRoot.source?.input?.file || result.opts.from || '')
      if (!product) return
      cssRoot.walkRules((rule) => {
        // Keyframe steps (from, to, 50%) are not selectors.
        if (rule.parent?.type === 'atrule' && /keyframes$/i.test(rule.parent.name)) return
        rule.selectors = rule.selectors.map((sel) => scopeSelector(sel, product))
      })
    },
  }
}
scopeProductCss.postcss = true
