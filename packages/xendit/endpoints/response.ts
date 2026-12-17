import { z } from 'zod';

// Keep new response fields without reintroducing credentials or fields deliberately
// omitted from this integration. Explicit schema fields (e.g. a create-only key)
// have already been validated and take precedence.
const omitted = new Set([
	'access_token',
	'account_number',
	'address',
	'addresses',
	'api_key',
	'bank_account_number',
	'card_information',
	'card_number',
	'customer',
	'cvv',
	'email',
	'file_url',
	'given_names',
	'management_urls',
	'metadata',
	'mobile_number',
	'payer_email',
	'payment_link_url',
	'payment_token',
	'payment_token_url',
	'phone_number',
	'request_body',
	'response_body',
	'secret_key',
	'session_url',
	'signed_url',
	'surname',
	'webhook_url',
]);
function sensitive(key: string) {
	return (
		omitted.has(key) ||
		/secret|password|authorization|headers|private[_-]?key|api[_-]?key|clientCertificate$|token$|^hmac|signature$/i.test(
			key,
		)
	);
}
function cleanExtra(value: unknown, depth = 0): unknown {
	if (value === null || typeof value !== 'object') return value;
	if (depth >= 32) return undefined;
	if (Array.isArray(value))
		return value.map((item) => cleanExtra(item, depth + 1));
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !sensitive(key))
			.map(([key, item]) => [key, cleanExtra(item, depth + 1)]),
	);
}
export function responseObject<T extends z.ZodRawShape>(shape: T) {
	return z.looseObject(shape).overwrite((value) => {
		const fields: Record<string, unknown> = value;
		for (const key of Object.keys(fields)) {
			if (Object.hasOwn(shape, key)) continue;
			if (sensitive(key)) delete fields[key];
			else fields[key] = cleanExtra(fields[key]);
		}
		return value;
	});
}
