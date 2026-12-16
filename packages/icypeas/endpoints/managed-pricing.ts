/**
 * Limits on Corsair's own Icypeas account (authType `managed_pricing`).
 *
 * Every customer's searches land in that one account, so the routes that read
 * the account itself or list its searches would show other customers' data,
 * and Hub charges a fixed price per operation, so a call may not ask for more
 * rows than that price covers.
 */

/** The rows one managed lead-database page may ask for: 50 × 0.02 = 1 credit. */
export const MANAGED_LEADS_PAGE_SIZE = 50;

/** Routes that can't run on a shared account at all. */
const REFUSED: Record<string, string> = {
	'account.getSubscription':
		"reads the Icypeas account behind the key (Corsair's, not yours)",
	'bulkJobs.start':
		'starts a bulk file on the shared account, whose files and results other callers could list',
	'bulkJobs.listProgress':
		'lists every bulk file on the shared account, not only yours',
	'phones.searchMany':
		'is charged per row found, up to 50 rows, more than one flat price covers; call phones.search once per person',
	'emails.reverseLookupMany':
		'is charged per row found, up to 50 rows, more than one flat price covers; call emails.reverseLookup once per address',
	'scrapes.lookupMany':
		'is charged per row found, up to 50 rows, more than one flat price covers; call profiles.scrape or companies.scrape once per URL',
	'urls.findMany':
		'is charged per row found, up to 50 rows, more than one flat price covers; call profileUrls.find or companyUrls.find once per row',
};

/**
 * Why Corsair's account can't run this call, or undefined when it can.
 *
 * unknown: each operation's parsed input has its own fields; only the ones
 * that matter here are read.
 */
export function managedPricingRefusal(
	operation: string,
	input: unknown,
): string | undefined {
	const reason = REFUSED[operation];
	if (reason) {
		return `icypeas: ${operation} ${reason}, so it isn't available with authType 'managed_pricing'. Use your own key (authType 'api_key') for it.`;
	}
	const fields =
		input && typeof input === 'object'
			? (input as Record<string, unknown>)
			: {};
	if (operation === 'results.list') {
		if (typeof fields.id !== 'string' || !fields.id.trim()) {
			return "icypeas: results.list reads one search by its `id` with authType 'managed_pricing'. Pass the `item._id` the search returned; listing every result on the shared account isn't available.";
		}
		if (fields.mode !== undefined && fields.mode !== 'single') {
			return "icypeas: results.list requires mode 'single' with authType 'managed_pricing'.";
		}
		if (fields.file !== undefined) {
			return "icypeas: results.list by bulk `file` isn't available with authType 'managed_pricing'. Pass the search's `id` only.";
		}
	}
	if (operation === 'people.find' || operation === 'companies.find') {
		const pagination =
			fields.pagination && typeof fields.pagination === 'object'
				? (fields.pagination as Record<string, unknown>)
				: {};
		if (
			typeof pagination.size === 'number' &&
			pagination.size > MANAGED_LEADS_PAGE_SIZE
		) {
			return `icypeas: ${operation} takes \`pagination.size\` up to ${MANAGED_LEADS_PAGE_SIZE} with authType 'managed_pricing'. Fetch the next page with \`pagination.token\`.`;
		}
	}
	return undefined;
}

/**
 * The lead-database page size a managed call sends: left out, Icypeas returns
 * 100 rows (2 credits, seen live 2026-12-12), so an omitted size, or a page
 * request with only a token, gets 50. Returns the pagination to send, or
 * undefined for any other operation.
 *
 * unknown: the operation's parsed input; only `pagination` is read.
 */
export function managedLeadsPagination(
	operation: string,
	input: unknown,
): Record<string, unknown> | undefined {
	if (operation !== 'people.find' && operation !== 'companies.find') {
		return undefined;
	}
	const fields =
		input && typeof input === 'object'
			? (input as Record<string, unknown>)
			: {};
	const pagination =
		fields.pagination && typeof fields.pagination === 'object'
			? (fields.pagination as Record<string, unknown>)
			: {};
	return typeof pagination.size === 'number'
		? pagination
		: { ...pagination, size: MANAGED_LEADS_PAGE_SIZE };
}

/**
 * A synchronous lookup that Icypeas answered with HTTP 200 but could not run
 * because the account is out of credits. On Corsair's account that is an
 * error, so the call is refunded rather than charged.
 *
 * unknown: the raw response body, before the output schema parses it.
 */
export function outOfCredits(response: unknown): boolean {
	return (
		!!response &&
		typeof response === 'object' &&
		(response as Record<string, unknown>).status === 'INSUFFICIENT_FUNDS'
	);
}
