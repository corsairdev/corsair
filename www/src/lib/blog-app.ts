type App = { id: string; displayName: string };

/** Posts whose button is an app their slug doesn't name. */
const POST_APPS = new Map<string, App>([
	['twitterapi-io-alternatives', { id: 'corsairx', displayName: 'Corsair X' }],
	[
		'apollo-alternatives',
		{ id: 'corsairpeople', displayName: 'Corsair People' },
	],
	// Photos and video with no sign-in, so a new account has it at once.
	['free-stock-photos-in-claude', { id: 'pexels', displayName: 'Pexels' }],
]);

/**
 * The app a post's button connects, from its slug: "gmail-mcp" is Gmail,
 * "google-drive-mcp-server-claude-code-setup" is Google Drive. The longest run
 * of leading words that names a catalog app wins; null when none does. Someone
 * reading "<app> alternatives" is leaving that app, someone reading "<app> vs
 * <app>" is choosing between two, and a deprecated app (PLUGIN_PR_RULES.md R10
 * marks it in its name) takes no new people, so none of them is offered.
 */
export function appOfPostSlug(slug: string, apps: readonly App[]): App | null {
	const named = POST_APPS.get(slug);
	if (named) return named;
	if (slug.endsWith('-alternatives') || slug.includes('-vs-')) return null;
	const byId = new Map(
		apps
			.filter((app) => !app.displayName.endsWith('(deprecated)'))
			.map((app) => [app.id, app]),
	);
	const words = slug.toLowerCase().split('-').filter(Boolean);
	for (let n = Math.min(4, words.length); n >= 1; n--) {
		const hit = byId.get(words.slice(0, n).join(''));
		if (hit) return hit;
	}
	return null;
}
