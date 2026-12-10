import type { AWeberOperationId } from './operation-types';

// AWeber's API 1.0 picks some actions with a `ws.op` value instead of a route
// of their own (api.aweber.com, and the vendor's public-api-examples repo):
// finds and the account-wide reads put it in the query (`GET
// /accounts/123/lists?ws.op=find`), a custom field create and a subscriber
// move put it in the body. A find's `ws.show=total_size` makes the answer a
// bare integer, so the counts are operations of their own.

/**
 * A route as the manifest keeps it (`/accounts/{accountId}?ws.op=getWebForms`):
 * the path, and the fixed query that goes out first.
 */
export function splitNamedOperation(route: string): {
	path: string;
	query: Record<string, string>;
} {
	const at = route.indexOf('?');
	if (at < 0) return { path: route, query: {} };
	return {
		path: route.slice(0, at),
		query: Object.fromEntries(new URLSearchParams(route.slice(at + 1))),
	};
}

/** Body `ws.op` values: AWeber documents each as a required constant. */
export const AWEBER_BODY_OPERATIONS: Partial<
	Record<AWeberOperationId, string>
> = {
	'customFields.create': 'create',
	'subscribers.move': 'move',
};

/**
 * Query fields AWeber reads as one JSON-encoded string (subscriber finds:
 * `tags`, `tags_not_in`, `custom_fields`); the inputs take the list or map.
 */
export const AWEBER_JSON_QUERY_FIELDS: ReadonlySet<string> = new Set([
	'tags',
	'tags_not_in',
	'custom_fields',
]);

/**
 * Creates AWeber answers with an empty 201/202 body and the record's URL in
 * `Location`; the operation returns that URL as `location`.
 */
export const AWEBER_LOCATION_OPERATIONS: ReadonlySet<string> = new Set([
	'customFields.create',
	'subscribers.create',
	'subscribers.move',
	'purchases.create',
]);
