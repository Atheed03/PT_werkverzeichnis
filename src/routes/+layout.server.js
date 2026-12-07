/** @type {import('./$types').LayoutServerLoad} */
export function load({ locals }) {
	return {
		user: locals.user ? { name: locals.user.name, email: locals.user.email } : null,
		sprache: locals.sprache
	};
}
