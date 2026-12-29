export function truncate(str, limit = 10, suffix = '') {
  try {
    if (typeof str !== 'string') return str
    const { length } = str
    if (limit < length) {
      const tmpStr = str.substring(0, limit)
      const lastSpaceIndex = tmpStr.lastIndexOf(' ')
      const prefixBeforeSpace =
        lastSpaceIndex > 0 ? tmpStr.substring(0, lastSpaceIndex).trim() : ''
      str = prefixBeforeSpace.length > 0 ? prefixBeforeSpace : tmpStr
    }
    return str.trim() + (length > limit ? suffix : '')
  } catch (e) {
    console.error(e)
  }
}