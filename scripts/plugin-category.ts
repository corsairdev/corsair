/** Standalone public lookups have their own filter. Keep authenticated and
 * mixed-access integrations in the category chosen by their maintainer. */
export function catalogCategory(
	docs: {
		category?: string;
		credentialFree?: boolean;
		connect?: object;
		recommendedAuth?: string;
	},
	authTypes: readonly string[],
): string | undefined {
	const category =
		typeof docs.category === 'string'
			? docs.category.trim() || undefined
			: undefined;
	if (docs.credentialFree === true || category === 'publicdata') {
		if (authTypes.length || docs.connect || docs.recommendedAuth)
			throw new Error('Public Data APIs cannot declare account authentication');
		return 'publicdata';
	}
	return category;
}
