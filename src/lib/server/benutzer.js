import { error } from '@sveltejs/kit';

/**
 * Returns the id of the signed-in user. hooks.server.js already redirects
 * guests to /login, this is a second safety net for server code.
 * @param {App.Locals} locals
 */
export function benutzerId(locals) {
	if (!locals.user) error(401, 'Bitte melde dich an.');
	return locals.user.id;
}
