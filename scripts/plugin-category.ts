/** Standalone public lookups have their own filter. Keep authenticated and
 * mixed-access integrations in the category chosen by their maintainer. */
export function catalogCategory(
	docs: {
		category?: string;
		credentialFree?: boolean;
		connect?: object;
		recommendedAuth?: string;
	},
	authTypes: readonly string[] | null,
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
		if (authTypes === null) return 'other';
		if (authTypes.length || docs.connect || docs.recommendedAuth)
			throw new Error('Public Data APIs cannot declare account authentication');
		return 'publicdata';
	}
	return category;
}
