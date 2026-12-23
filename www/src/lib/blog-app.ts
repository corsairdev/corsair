/**
 * The app a post is about, from its slug: "gmail-mcp" is Gmail,
 * "google-drive-mcp-server-claude-code-setup" is Google Drive. The longest run
 * of leading words that names a catalog app wins; null when none does. A
 * deprecated app is skipped: PLUGIN_PR_RULES.md R10 marks it in its name.
 */
export function appOfPostSlug<T extends { id: string; displayName: string }>(
	slug: string,
	apps: readonly T[],
): T | null {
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
