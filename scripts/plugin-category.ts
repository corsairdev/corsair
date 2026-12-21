import { offeredAuthTypes } from './plugin-connect.ts';

type PluginAuth = {
	source: string;
	// Factory options are dynamic. Any selected value rules out credential-free access.
	selected?: unknown;
	config?: object;
};

/** Standalone public lookups have their own filter. Keep authenticated and
 * mixed-access integrations in the category chosen by their maintainer. */
export function catalogCategory(
	docs: {
		category?: string;
		credentialFree?: boolean;
		connect?: object;
		recommendedAuth?: string;
	},
	auth: PluginAuth | null,
	registry?: {
		categories: ReadonlyArray<{ id: string }>;
		plugins: Record<string, string>;
	},
	pluginId?: string,
): string | undefined {
	const requested =
		typeof docs.category === 'string'
			? docs.category.trim() || undefined
			: undefined;
	const category =
		requested &&
		(!registry || registry.categories.some((c) => c.id === requested))
			? requested
			: pluginId
				? registry?.plugins[pluginId]
				: undefined;
	if (docs.credentialFree === true || category === 'publicdata') {
		// A legacy sidebar scan has no factory instance for the other plugins.
		// Leave them under Other until their own generation verifies the opt-in.
		if (auth === null) return 'other';
		// Explorer displays a subset of the SDK's sign-in methods. Check the
		// original declarations and factory settings before that filtering.
		if (
			auth.selected != null ||
			(auth.config && Object.keys(auth.config).length > 0) ||
			offeredAuthTypes(auth.source).length > 0 ||
			docs.connect ||
			docs.recommendedAuth
		)
			throw new Error('Public Data APIs cannot declare account authentication');
		return 'publicdata';
	}
	return category;
}
