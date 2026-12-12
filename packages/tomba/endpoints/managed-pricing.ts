/**
 * Limits on Corsair's own Tomba account (authType `managed_pricing`).
 *
 * Hub charges a fixed price per operation, so a call may not ask for more
 * than that price covers: Tomba bills `limit` on domain search and similar by
 * the 10 rows requested, `enrich_mobile` and a LinkedIn lookup with `full`
 * add 5 search credits per phone or address returned. The account routes read
 * Corsair's own account, which is not the caller's.
 */

/** The page size one managed call may ask for. */
export const MANAGED_PAGE_LIMIT = 10;

/**
 * Why Corsair's account can't run this call, or undefined when it can.
 *
 * unknown: each operation's parsed input has its own fields; only the ones
 * that change the price are read.
 */
export function managedPricingRefusal(
	operation: string,
	input: unknown,
): string | undefined {
	if (operation.startsWith('account.')) {
		return `tomba: ${operation} reads the Tomba account behind the key, so it isn't available with authType 'managed_pricing'. Use your own key (authType 'api_key') to read your account.`;
	}
	const fields =
		input && typeof input === 'object'
			? (input as Record<string, unknown>)
			: {};
	if (fields.enrich_mobile === true) {
		return `tomba: ${operation} with \`enrich_mobile\` costs extra credits per phone found, so it isn't available with authType 'managed_pricing'. Leave it out, or use finder.phone for the number.`;
	}
	if (operation === 'finder.linkedin' && fields.full === true) {
		return "tomba: finder.linkedin with `full` is charged per address returned, so it isn't available with authType 'managed_pricing'. Leave `full` out.";
	}
	if (
		(operation === 'finder.domainSearch' || operation === 'domain.similar') &&
		typeof fields.limit === 'number' &&
		fields.limit > MANAGED_PAGE_LIMIT
	) {
		return `tomba: ${operation} takes \`limit\` up to ${MANAGED_PAGE_LIMIT} with authType 'managed_pricing'. Ask for the next rows with \`page\`.`;
	}
	return undefined;
}
