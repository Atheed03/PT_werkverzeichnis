import { scrypt, randomBytes, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = /** @type {(pw: string, salt: Buffer, len: number) => Promise<Buffer>} */ (
	promisify(scrypt)
);
const LAENGE = 64;

/**
 * Hashes a password with scrypt and a random salt.
 * Format: scrypt$<salt base64>$<hash base64>
 * @param {string} passwort
 */
export async function hashPasswort(passwort) {
	const salt = randomBytes(16);
	const hash = await scryptAsync(passwort, salt, LAENGE);
	return `scrypt$${salt.toString('base64')}$${hash.toString('base64')}`;
}

/**
 * Checks a password against a stored hash in constant time.
 * @param {string} passwort
 * @param {string} gespeichert
 */
export async function pruefePasswort(passwort, gespeichert) {
	const [verfahren, saltB64, hashB64] = String(gespeichert).split('$');
	if (verfahren !== 'scrypt' || !saltB64 || !hashB64) return false;
	const erwartet = Buffer.from(hashB64, 'base64');
	const hash = await scryptAsync(passwort, Buffer.from(saltB64, 'base64'), erwartet.length);
	return hash.length === erwartet.length && timingSafeEqual(hash, erwartet);
}

/** Creates a random session token (sent to the browser). */
export function neuesToken() {
	return randomBytes(32).toString('base64url');
}

/**
 * Hash of a session token. Only the hash is stored in the database,
 * so a leaked database does not contain valid tokens.
 * @param {string} token
 */
export function tokenHash(token) {
	return createHash('sha256').update(token).digest('hex');
}
