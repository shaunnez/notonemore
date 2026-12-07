export type PhotoSize = { width: number; height: number }
export type Jpeg = PhotoSize & { /** The JPEG as base64 text. */ data: string; bytes: number }

// The quality of the JPEG, from 0 to 1. At 0.8 the file is much smaller and the eye sees no change.
const JPEG_QUALITY = 0.8

/** The best size in pixels for a photo of the site. A photo of this size is sharp on a large screen. */
export function bestPhotoSize(path: string): PhotoSize {
  if (path.startsWith('/images/voices-')) return { width: 480, height: 600 }
  if (path.startsWith('/images/hero-')) return { width: 2000, height: 1333 }
  return { width: 1600, height: 1067 }
}

/**
 * Makes a small JPEG from a photo file. The JPEG is the smallest size that fills the "best" size, and it
 * has none of the data that a camera adds to a photo (for example the place where the photo was taken).
 */
export async function toJpeg(file: File, best: PhotoSize): Promise<Jpeg> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, Math.max(best.width / bitmap.width, best.height / bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const context = canvas.getContext('2d')
  if (!context) throw new Error('The browser gave no canvas to draw the photo on.')
  context.imageSmoothingQuality = 'high'
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  const dataUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY)
  const data = dataUrl.slice(dataUrl.indexOf(',') + 1)
  // Each 4 characters of base64 text are 3 bytes.
  return { data, width: canvas.width, height: canvas.height, bytes: Math.round((data.length * 3) / 4) }
}
