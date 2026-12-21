import { describe, it, expect, vi, beforeEach } from 'vitest';

// Whitebox: access control, language and appearance in the server hook.
const sessions = vi.hoisted(() => ({
	/** @type {(token?: string) => Promise<any>} */
	lade: async () => null
}));
vi.mock('#lib/server/auth.js', () => ({
	SESSION_COOKIE: 'session',
	/** @param {string | undefined} token */
	ladeSession: (token) => sessions.lade(token)
}));

const { handle, handleError } = await import('./hooks.server.js');

const KIA = { id: 'u1', name: 'Kia', email: 'kia@example.ch' };

/**
 * @param {string} pfad
 * @param {{ cookies?: Record<string, string>, sprache?: string }} [optionen]
 */
function anfrage(pfad, { cookies = {}, sprache = 'de-CH,de;q=0.9' } = {}) {
	const url = new URL(pfad, 'http://localhost');
	const geloescht = /** @type {string[]} */ ([]);
	const event = {
		url,
		request: new Request(url, { headers: { 'accept-language': sprache } }),
		locals: /** @type {any} */ ({}),
		cookies: {
			/** @param {string} name */
			get: (name) => cookies[name],
			/** @param {string} name */
			delete: (name) => geloescht.push(name)
		}
	};
	return { event, geloescht };
}

/**
 * Runs the hook and returns either the redirect target or the rendered html.
 * @returns {Promise<{ umleitung?: string, html?: string, header?: Headers }>}
 */
async function fuehreAus(/** @type {any} */ event) {
	try {
		const antwort = await handle({
			event,
			resolve: /** @type {any} */ (
				async (/** @type {any} */ _e, /** @type {any} */ opt) =>
					new Response(
						opt.transformPageChunk({ html: '<html lang="%lang%" data-design="%design%">' }),
						{ headers: { 'content-type': 'text/html' } }
					)
			)
		});
		return { html: await antwort.text(), header: antwort.headers };
	} catch (e) {
		const r = /** @type {any} */ (e);
		if (r?.status === 303) return { umleitung: r.location };
		throw e;
	}
}

beforeEach(() => {
	sessions.lade = async () => null;
	vi.spyOn(console, 'error').mockImplementation(() => {});
});

describe('Zugriffsschutz', () => {
	it.each([
		['/', '/login'],
		['/rechner', '/login?ziel=%2Frechner'],
		['/werke/abc?meldung=x', '/login?ziel=%2Fwerke%2Fabc%3Fmeldung%3Dx'],
		['/bilder/0123456789abcdef01234567', '/login?ziel=%2Fbilder%2F0123456789abcdef01234567'],
		['/einstellungen', '/login?ziel=%2Feinstellungen']
	])('Gäste werden von %s nach %s umgeleitet', async (pfad, ziel) => {
		const { event } = anfrage(pfad);
		expect(await fuehreAus(event)).toEqual({ umleitung: ziel });
	});

	it.each(['/login', '/registrieren', '/sprache'])(
		'%s ist ohne Anmeldung erreichbar',
		async (pfad) => {
			const { event } = anfrage(pfad);
			expect(await fuehreAus(event)).toHaveProperty('html');
		}
	);

	it('öffentliche Präfixe gelten nicht für ähnliche Pfade (/login-falle)', async () => {
		const { event } = anfrage('/login-falle');
		expect(await fuehreAus(event)).toEqual({ umleitung: '/login?ziel=%2Flogin-falle' });
	});

	it('angemeldete Personen werden von /login zur Übersicht geschickt, /sprache bleibt offen', async () => {
		sessions.lade = async () => KIA;
		expect(await fuehreAus(anfrage('/login', { cookies: { session: 't' } }).event)).toEqual({
			umleitung: '/'
		});
		expect(
			await fuehreAus(anfrage('/sprache', { cookies: { session: 't' } }).event)
		).toHaveProperty('html');
		const { event } = anfrage('/rechner', { cookies: { session: 't' } });
		expect(await fuehreAus(event)).toHaveProperty('html');
		expect(event.locals.user).toEqual(KIA);
	});

	it('löscht ein ungültiges Session-Cookie', async () => {
		const { event, geloescht } = anfrage('/login', { cookies: { session: 'abgelaufen' } });
		await fuehreAus(event);
		expect(geloescht).toEqual(['session']);
	});

	it('behandelt eine nicht erreichbare Datenbank wie «abgemeldet» statt mit Fehler 500', async () => {
		sessions.lade = async () => {
			throw new Error('bad auth');
		};
		const { event } = anfrage('/', { cookies: { session: 't' } });
		expect(await fuehreAus(event)).toEqual({ umleitung: '/login' });
		expect(event.locals.user).toBeNull();
	});
});

describe('Sprache und Darstellung', () => {
	it('setzt lang und data-design aus Browser-Sprache und Cookie', async () => {
		const { event } = anfrage('/login', {
			sprache: 'en-US,en;q=0.9',
			cookies: { design: 'dunkel' }
		});
		const { html } = await fuehreAus(event);
		expect(html).toBe('<html lang="en" data-design="dunkel">');
		expect(event.locals.sprache).toBe('en');
	});

	it('fällt bei ungültigen Cookies auf gültige Werte zurück', async () => {
		const { event } = anfrage('/login', {
			sprache: '',
			cookies: { design: '"><script>', sprache: 'xx' }
		});
		const { html } = await fuehreAus(event);
		expect(html).not.toContain('<script>');
		expect(html).toMatch(/^<html lang="de-CH" data-design="(system|hell|dunkel)">$/);
	});
});

describe('Sicherheits-Header (Befund S3)', () => {
	it('setzt nosniff, Schutz vor Einbetten, Referrer- und Permissions-Policy', async () => {
		const { header } = await fuehreAus(anfrage('/login').event);
		expect(header?.get('x-content-type-options')).toBe('nosniff');
		expect(header?.get('x-frame-options')).toBe('DENY');
		expect(header?.get('referrer-policy')).toBe('strict-origin-when-cross-origin');
		expect(header?.get('permissions-policy')).toContain('camera=()');
	});
});

describe('handleError', () => {
	it('zeigt bei unerwarteten Fehlern nur eine allgemeine Meldung und protokolliert den Fehler', () => {
		const { event } = anfrage('/rechner');
		const res = handleError(
			/** @type {any} */ ({ kind: 'unknown', error: new Error('geheim: Stacktrace'), event })
		);
		expect(res).toEqual({ message: 'fehlerseite.allgemein' });
		expect(console.error).toHaveBeenCalled();
	});

	it('lässt erwartete Fehler (z. B. 404) unverändert', () => {
		const { event } = anfrage('/werke/x');
		expect(handleError(/** @type {any} */ ({ kind: 'app', error: {}, event }))).toBeUndefined();
	});
});
