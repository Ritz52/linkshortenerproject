/**
 * Generates a random short code for URL shortening
 * @param length - Length of the short code (default: 6)
 * @returns A random short code
 */
export function generateShortCode(length: number = 6): string {
  const characters =
    'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}
