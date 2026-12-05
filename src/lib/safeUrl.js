/**
 * Returns the URL only if it is a well-formed https:// link, otherwise null.
 * Used for the map link so a typo or a javascript: URL can never become a clickable link.
 */
export function safeHttpsUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}
