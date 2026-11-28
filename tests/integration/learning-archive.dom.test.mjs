import assert from "node:assert/strict"
import { createRequire } from "node:module"
import { join } from "node:path"
import { test, after } from "node:test"

// Run from the repository root with jsdom 26 available through NODE_PATH:
// NODE_PATH=/path/to/test-tools/node_modules node --test tests/integration/learning-archive.dom.test.mjs
const repoRoot = process.cwd()
const require = createRequire(join(repoRoot, "package.json"))
const { JSDOM } = require("jsdom")
const dom = new JSDOM(
  '<!doctype html><html><body><div id="root"></div></body></html>',
  {
    url: "http://localhost/stack",
    pretendToBeVisual: true,
  }
)
const { window } = dom
window.matchMedia = () => ({
  matches: true,
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
})
for (const key of [
  "window",
  "document",
  "navigator",
  "Node",
  "Element",
  "HTMLElement",
  "HTMLButtonElement",
  "SVGElement",
  "MutationObserver",
  "DOMRect",
  "MouseEvent",
  "KeyboardEvent",
  "getComputedStyle",
  "requestAnimationFrame",
  "cancelAnimationFrame",
]) {
  Object.defineProperty(globalThis, key, {
    configurable: true,
    value:
      typeof window[key] === "function" && /^[a-z]/.test(key)
        ? window[key].bind(window)
        : window[key],
  })
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true
const { createElement, act } = require("react")
const { createRoot } = require("react-dom/client")
const jitiPath = require.resolve("jiti", { paths: [require.resolve("eslint")] })
const load = require(jitiPath).createJiti(
  join(repoRoot, "tests/integration/learning-archive.dom.test.mjs"),
  {
    jsx: { runtime: "automatic" },
    fsCache: false,
    alias: { "@": repoRoot },
  }
)
const { LanguageProvider } = load("@/lib/language-context")
const { CertificationFolderGrid } = load(
  "@/components/stack/certification-folder-grid"
)
const { CERTIFICATES_DATA, getCategoriesByIssuer } = load(
  "@/lib/certifications-data"
)
const root = createRoot(document.querySelector("#root"))
let mountId = 0
after(async () => {
  await act(() => root.unmount())
  window.close()
})

async function mount(lang) {
  window.localStorage.setItem("cv-lang", lang)
  const key = ++mountId
  await act(() =>
    root.render(
      createElement(
        LanguageProvider,
        { key },
        createElement(CertificationFolderGrid)
      )
    )
  )
}

async function keydown(target, key, repeat = false) {
  const event = new window.KeyboardEvent("keydown", {
    key,
    repeat,
    bubbles: true,
    cancelable: true,
  })
  await act(() => {
    // JSDOM dispatches keydown but does not synthesize the native button click.
    if (target.dispatchEvent(event) && key === "Enter") target.click()
  })
  return event
}

test("focus enters the folder, repeat Enter cannot open a dialog, and a fresh Enter can", async () => {
  await mount("id")
  const cover = document.querySelector(
    "article.certificate-folder [aria-expanded]"
  )
  const sleeve = document.getElementById(cover.getAttribute("aria-controls"))
  const first = sleeve.querySelector("button")
  assert.equal(first.disabled, true)
  await act(() => cover.focus())
  await keydown(cover, "Enter")
  assert.equal(cover.getAttribute("aria-expanded"), "true")
  assert.equal(first.disabled, false)
  assert.equal(document.activeElement, first)

  const repeated = await keydown(first, "Enter", true)
  assert.equal(repeated.defaultPrevented, true)
  assert.equal(document.querySelector('[role="dialog"]'), null)
  assert.equal(document.activeElement, first)
  const fresh = await keydown(first, "Enter")
  assert.equal(fresh.defaultPrevented, false)
  const dialog = document.querySelector('[role="dialog"]')
  assert.ok(dialog)
  assert.equal(
    dialog.querySelector('[data-slot="dialog-title"]').textContent,
    first.getAttribute("aria-label")
  )
  await act(() => dialog.querySelector('[data-slot="dialog-close"]').click())
  assert.equal(document.querySelector('[role="dialog"]'), null)
  assert.equal(document.activeElement, first)
  const repeatedEscape = await keydown(first, "Escape", true)
  assert.equal(repeatedEscape.defaultPrevented, true)
  assert.equal(cover.getAttribute("aria-expanded"), "true")
  const escape = await keydown(first, "Escape")
  assert.equal(escape.defaultPrevented, true)
  assert.equal(cover.getAttribute("aria-expanded"), "false")
  assert.equal(document.activeElement, cover)

  await act(() =>
    cover.dispatchEvent(
      new window.MouseEvent("click", { bubbles: true, detail: 1 })
    )
  )
  assert.equal(cover.getAttribute("aria-expanded"), "true")
  assert.equal(document.activeElement, cover)
})

for (const lang of ["id", "en"]) {
  test(`the same live status updates on platform and category changes (${lang})`, async () => {
    await mount(lang)
    const archive = document.getElementById("complete-archive")
    const findButton = (label) =>
      Array.from(archive.querySelectorAll("button")).find((button) =>
        button.textContent.startsWith(label)
      )
    await act(() => archive.querySelector("[aria-expanded]").click())
    const status = archive.querySelector('[role="status"]')
    assert.ok(status)
    assert.equal(status.getAttribute("aria-atomic"), "true")
    const text = (count) =>
      lang === "id"
        ? `Menampilkan ${count} dari 38 sertifikat`
        : `Showing ${count} of 38 certificates`
    assert.equal(status.textContent, text(38))

    const dicoding = findButton("Dicoding Indonesia")
    await act(() => dicoding.focus())
    await act(() => dicoding.click())
    assert.equal(dicoding.getAttribute("aria-pressed"), "true")
    assert.equal(archive.querySelector('[role="status"]'), status)
    assert.equal(status.textContent, text(16))
    assert.equal(document.activeElement, dicoding)
    const category = getCategoriesByIssuer("dicoding")[0]
    const categoryButton = findButton(category.title[lang])
    const categoryCount = CERTIFICATES_DATA.filter(
      (cert) => cert.issuerId === "dicoding" && cert.categoryId === category.id
    ).length
    await act(() => categoryButton.focus())
    await act(() => categoryButton.click())
    assert.equal(categoryButton.getAttribute("aria-pressed"), "true")
    assert.equal(archive.querySelector('[role="status"]'), status)
    assert.equal(status.textContent, text(categoryCount))
    assert.equal(document.activeElement, categoryButton)
    const linkedIn = findButton("LinkedIn Learning")
    await act(() => {
      linkedIn.focus()
      linkedIn.click()
    })
    assert.equal(linkedIn.getAttribute("aria-pressed"), "true")
    assert.equal(status.textContent, text(22))
    assert.equal(document.activeElement, linkedIn)
  })
}
