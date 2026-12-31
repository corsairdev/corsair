/**
 * Integration pages that now redirect (301) to another plugin's page: a
 * deprecated plugin that has had no connections for 90 days
 * (.github/PLUGIN_PR_RULES.md, R10). next.config.ts adds the redirects, and
 * the /integrations listing and the sitemap leave these ids out so nothing
 * links to a redirect.
 */
export const REDIRECTED_INTEGRATIONS: Readonly<Record<string, string>> = {
	cloudflareapikey: 'cloudflare',
	dictionary: 'merriamwebsterdict',
};

export function isRedirectedIntegration(id: string): boolean {
	return Object.hasOwn(REDIRECTED_INTEGRATIONS, id);
}
