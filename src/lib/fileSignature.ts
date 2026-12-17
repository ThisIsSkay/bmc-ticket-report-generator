/**
 * Fingerprint of a file's contents (Codex CX-15, 2026-12-15). The unified app compares it with what each
 * section reports, because two different exports can share a name, size and modified time.
 * SHA-256 of the bytes (first 12 bytes, hex); size + modified time if hashing is unavailable.
 * The Email and Survey pages compute the same value with their own copy of this code.
 */
export async function fileSignature(file: Blob & { lastModified?: number }, buffer?: ArrayBuffer): Promise<string> {
  try {
    const bytes = buffer ?? (await file.arrayBuffer())
    const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
    return 'sha256:' + [...hash.slice(0, 12)].map((b) => b.toString(16).padStart(2, '0')).join('')
  } catch {
    return `${file.size}:${file.lastModified ?? ''}`
  }
}
