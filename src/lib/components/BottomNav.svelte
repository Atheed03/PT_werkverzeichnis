<script>
	import { t } from '#lib/i18n/index.js';
	import { page } from '$app/state';

	const links = [
		{ href: '/', label: 'nav.werke', icon: 'M4 5h7v7H4zM13 5h7v7h-7zM4 14h7v6H4zM13 14h7v6h-7z' },
		{
			href: '/rechner',
			label: 'nav.rechner',
			icon: 'M6 3h12v18H6zM9 7h6M9 12h1M14 12h1M9 16h1M14 16h1'
		},
		{
			href: '/einstellungen',
			label: 'nav.einstellungen',
			icon: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM4 12h2M18 12h2M12 4v2M12 18v2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4'
		}
	];

	/** @param {string} href */
	function aktiv(href) {
		const pfad = page.url.pathname;
		return href === '/' ? pfad === '/' || pfad.startsWith('/werke') : pfad.startsWith(href);
	}
</script>

<nav aria-label={t('nav.label')}>
	{#each links as link (link.href)}
		<a
			href={link.href}
			class:aktiv={aktiv(link.href)}
			aria-current={aktiv(link.href) ? 'page' : undefined}
		>
			<svg viewBox="0 0 24 24" aria-hidden="true"><path d={link.icon} /></svg>
			<span>{t(link.label)}</span>
		</a>
	{/each}
</nav>

<style>
	nav {
		position: fixed;
		bottom: 0;
		left: 50%;
		transform: translateX(-50%);
		width: 100%;
		max-width: 480px;
		height: var(--nav-hoehe);
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		background: var(--flaeche);
		border-top: 1px solid var(--rand-hell);
		padding-bottom: env(safe-area-inset-bottom);
		z-index: 10;
	}
	a {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 4px;
		font-size: 12px;
		color: var(--text-grau);
		text-decoration: none;
	}
	a.aktiv {
		color: var(--akzent);
		font-weight: 600;
	}
	svg {
		width: 22px;
		height: 22px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
</style>
