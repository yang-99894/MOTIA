import { loadImage } from './storage'

/**
 * Browser-local AI background removal via @imgly/background-removal.
 * Runs completely on-device (WASM/WebGPU), zero API cost.
 */
export async function removeBackgroundAI(
  imageSrc: string,
  onProgress?: (label: string, percent: number) => void
): Promise<string> {
  onProgress?.('正在加载本地 AI 抠图引擎...', 10)
  const mod = await import('@imgly/background-removal')
  const removeBackground = mod.removeBackground

  const blob = await removeBackground(imageSrc, {
    progress: (key: string, current: number, total: number) => {
      const pct = total > 0 ? Math.min(98, Math.round((current / total) * 100)) : 50
      if (key.includes('fetch')) {
        onProgress?.('首次使用：正在下载轻量 AI 模型...', pct)
      } else {
        onProgress?.('正在智能识别主体并抠图...', pct)
      }
    },
  })

  onProgress?.('抠图完成！', 100)
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

/**
 * Instant offline flood-fill background removal (great fallback or for clean/solid backgrounds).
 * Samples corner colors and removes connected background pixels with soft edge feathering.
 */
export async function removeSolidBackgroundFast(
  imageSrc: string,
  tolerance = 46
): Promise<string> {
  const img = await loadImage(imageSrc)
  const maxSide = 1200
  const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
  const w = Math.round(img.width * scale)
  const h = Math.round(img.height * scale)

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(img, 0, 0, w, h)

  const imgData = ctx.getImageData(0, 0, w, h)
  const data = imgData.data

  const getIdx = (x: number, y: number) => (y * w + x) * 4
  const corners = [
    [0, 0],
    [w - 1, 0],
    [0, h - 1],
    [w - 1, h - 1],
  ]

  // Average corner RGB as target background color
  let tr = 0
  let tg = 0
  let tb = 0
  for (const [cx, cy] of corners) {
    const idx = getIdx(cx, cy)
    tr += data[idx]
    tg += data[idx + 1]
    tb += data[idx + 2]
  }
  tr /= 4
  tg /= 4
  tb /= 4

  const visited = new Uint8Array(w * h)
  const queue = new Int32Array(w * h)
  let head = 0
  let tail = 0

  const colorDist = (idx: number) => {
    const dr = data[idx] - tr
    const dg = data[idx + 1] - tg
    const db = data[idx + 2] - tb
    return Math.sqrt(dr * dr + dg * dg + db * db)
  }

  for (const [cx, cy] of corners) {
    const p = cy * w + cx
    if (!visited[p] && colorDist(p * 4) <= tolerance * 1.35) {
      visited[p] = 1
      queue[tail++] = p
    }
  }

  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]

  while (head < tail) {
    const p = queue[head++]
    const x = p % w
    const y = (p - x) / w
    const idx = p * 4
    const dist = colorDist(idx)

    if (dist <= tolerance) {
      data[idx + 3] = 0
    } else if (dist <= tolerance * 1.45) {
      const alphaFactor = (dist - tolerance) / (tolerance * 0.45)
      data[idx + 3] = Math.round(data[idx + 3] * alphaFactor)
    }

    for (const [dx, dy] of dirs) {
      const nx = x + dx
      const ny = y + dy
      if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
        const np = ny * w + nx
        if (!visited[np] && colorDist(np * 4) <= tolerance * 1.35) {
          visited[np] = 1
          queue[tail++] = np
        }
      }
    }
  }

  ctx.putImageData(imgData, 0, 0)
  return canvas.toDataURL('image/png')
}
