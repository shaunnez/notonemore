/**
 * Makes a JPEG from a photo file. The JPEG is no wider than maxWidth, and it has none of the
 * data that a camera adds to a photo (for example the place where the photo was taken).
 * Returns the JPEG as base64 text.
 */
export async function toJpegBase64(file: File, maxWidth: number): Promise<string> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, maxWidth / bitmap.width)
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const context = canvas.getContext('2d')
  if (!context) throw new Error('The browser gave no canvas to draw the photo on.')
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  const dataUrl = canvas.toDataURL('image/jpeg', 0.85)
  return dataUrl.slice(dataUrl.indexOf(',') + 1)
}
