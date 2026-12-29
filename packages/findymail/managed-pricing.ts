/**
 * Limits on Corsair's own Findymail account (authType `managed_pricing`).
 *
 * Every customer's calls land in that one account, so the routes that read or
 * change what the account keeps (credits, saved contacts and lists, exclusion
 * lists, signal monitors, Intellimatch exports) would show or change other
 * customers' data. Hub charges a fixed price per operation, so a call may not
 * ask for more than that price covers, and a lookup has to answer in the call
 * itself rather than on a webhook, so Hub can see whether it found anything.
 */

/** Groups that read or change the account's own state. */
const REFUSED_GROUPS = new Set([
	'usage',
	'lists',
	'contacts',
	'exclusionLists',
	'excludedDomains',
	'monitors',
	'signals',
]);

/** Single operations that can't run on a shared account. */
const REFUSED_OPERATIONS = new Set([
	'intellimatch.search',
	'intellimatch.status',
	'intellimatch.results',
]);

/**
 * Why Corsair's account can't run this call, or undefined when it can.
 *
 * unknown: each operation's input has its own fields; only the ones that
 * matter here are read.
 */
export function managedPricingRefusal(
	operation: string,
	input: unknown,
): string | undefined {
	const group = operation.split('.')[0] ?? '';
	if (REFUSED_GROUPS.has(group) || REFUSED_OPERATIONS.has(operation)) {
		return `findymail: ${operation} reads or changes what the Findymail account keeps (Corsair's, shared with other callers), so it isn't available with authType 'managed_pricing'. Use your own key (authType 'api_key') for it.`;
	}
	const fields =
		input && typeof input === 'object'
			? (input as Record<string, unknown>)
			: {};
	if (fields.webhook_url !== undefined) {
		return `findymail: ${operation} with \`webhook_url\` answers later on the webhook, so it isn't available with authType 'managed_pricing'. Leave it out to get the result in the call.`;
	}
	if (operation === 'search.reverseEmail' && fields.with_profile === true) {
		return "findymail: search.reverseEmail with `with_profile` costs a second credit, so it isn't available with authType 'managed_pricing'. Leave it out.";
	}
	if (
		operation === 'search.employees' &&
		typeof fields.count === 'number' &&
		fields.count > 1
	) {
		return "findymail: search.employees takes `count` 1 with authType 'managed_pricing' (each employee returned costs a credit). Call it again for another job title.";
	}
	if (
		operation === 'intellimatch.lookalikes' &&
		fields.exclusion_list_ids !== undefined
	) {
		return "findymail: intellimatch.lookalikes with `exclusion_list_ids` reads the account's exclusion lists, so it isn't available with authType 'managed_pricing'. Leave it out.";
	}
	return undefined;
}

// `never` parameters: every concrete endpoint is assignable here, because
// function parameters are contravariant; each returns its own output type.
type AnyEndpoint = (ctx: never, args: never) => Promise<unknown>;

/**
 * Wraps every endpoint so that, under managed pricing, a refused call throws
 * before any request is sent. Calls on the caller's own key are unchanged.
 */
export function withManagedPricingLimits<
	T extends Record<string, Record<string, AnyEndpoint>>,
>(nested: T): T {
	const wrapped = Object.fromEntries(
		Object.entries(nested).map(([group, endpoints]) => [
			group,
			Object.fromEntries(
				Object.entries(endpoints).map(([name, endpoint]) => [
					name,
					// unknown: the wrapper passes each endpoint's own ctx and args through.
					async (ctx: unknown, args: unknown) => {
						const authType = (
							ctx as { options?: { authType?: string } } | undefined
						)?.options?.authType;
						if (authType === 'managed_pricing') {
							const refusal = managedPricingRefusal(`${group}.${name}`, args);
							if (refusal) throw new Error(refusal);
						}
						return endpoint(ctx as never, args as never);
					},
				]),
			),
		]),
	);
	// Safe: the same groups and names as `nested`, each with the same call
	// signature, only guarded.
	return wrapped as unknown as T;
}
