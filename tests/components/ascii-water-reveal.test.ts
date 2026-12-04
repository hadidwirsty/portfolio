import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { runInNewContext } from "node:vm"
import ts from "typescript"

const source = readFileSync(
  new URL("../../components/ui/ascii-water-reveal.tsx", import.meta.url),
  "utf8"
)
const { outputText } = ts.transpileModule(source, {
  compilerOptions: {
    target: ts.ScriptTarget.ES2017,
    module: ts.ModuleKind.CommonJS,
    jsx: ts.JsxEmit.ReactJSX,
  },
})

function mountFixedCanvas() {
  const window = Object.assign(new EventTarget(), {
    getComputedStyle: () => ({ position: "fixed" }),
    matchMedia: () => ({ matches: false }),
  })
  const bounds = { left: 0, top: 0, width: 390, height: 844 }
  let drawCount = 0
  const context = {
    clearRect() {},
    fillText() {
      drawCount++
    },
  }
  const elements = [
    Object.assign(new EventTarget(), { getBoundingClientRect: () => bounds }),
    { getBoundingClientRect: () => bounds, getContext: () => context },
  ]
  const frames: Array<() => void> = []
  const modules = {
    react: {
      useRef: () => ({ current: elements.shift() }),
      useEffect: (effect: () => void) => effect(),
    },
    "react/jsx-runtime": { jsx() {} },
    "next-themes": { useTheme: () => ({ resolvedTheme: "light" }) },
  }
  const exports: { AsciiWaterReveal?: (props: object) => void } = {}
  runInNewContext(outputText, {
    window,
    exports,
    require: (name: keyof typeof modules) => modules[name],
    Element: class {},
    ResizeObserver: class {
      observe() {}
    },
    requestAnimationFrame: (frame: () => void) => frames.push(frame),
  })
  assert.ok(exports.AsciiWaterReveal)
  exports.AsciiWaterReveal({})

  return {
    touch(type: string, clientX: number) {
      window.dispatchEvent(
        Object.assign(new Event(type), {
          pointerType: "touch",
          pointerId: 1,
          isPrimary: true,
          clientX,
          clientY: 100,
        })
      )
      const frame = frames.shift()
      assert.ok(frame)
      frame()
    },
    get drawCount() {
      return drawCount
    },
  }
}

test("a touch dragged past the tap threshold and back does not draw a ripple", () => {
  const canvas = mountFixedCanvas()
  canvas.touch("pointerdown", 100)
  canvas.touch("pointermove", 120)
  canvas.touch("pointermove", 100)
  canvas.touch("pointerup", 100)

  assert.equal(canvas.drawCount, 0, "A drag drew ripple characters")
})

test("a touch tap draws a ripple on release", () => {
  const canvas = mountFixedCanvas()
  canvas.touch("pointerdown", 100)
  assert.equal(canvas.drawCount, 0)

  canvas.touch("pointerup", 100)
  assert.ok(canvas.drawCount > 0, "A tap did not draw ripple characters")
})

test("a touch tap with 4 pixels of movement draws a ripple on release", () => {
  const canvas = mountFixedCanvas()
  canvas.touch("pointerdown", 100)
  canvas.touch("pointermove", 104)
  assert.equal(canvas.drawCount, 0)

  canvas.touch("pointerup", 104)
  assert.ok(canvas.drawCount > 0, "A tap within the threshold drew no ripple")
})
