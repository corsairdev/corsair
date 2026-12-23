import { z } from 'zod';

// Keep new response fields without reintroducing credentials or fields deliberately
// omitted from this integration. Explicit schema fields (e.g. a create-only key)
// have already been validated and take precedence.
const omitted = new Set([
	'access_token',
	'account_holder_name',
	'account_number',
	'account_number_ending',
	'actual_account_name',
	'address_line1',
	'address_line2',
	'address_line3',
	'authorisation_url',
	'bank_account_details',
	'bank_account_token',
	'bank_code',
	'branch_code',
	'card_number',
	'city',
	'client_secret',
	'confirmation_code',
	'cvv',
	'download_url',
	'email',
	'family_name',
	'given_name',
	'iban',
	'management_urls',
	'metadata',
	'pdf_url',
	'phone_number',
	'postal_code',
	'qr_code_url',
	'redirect_url',
	'request_body',
	'request_headers',
	'response_body',
	'response_headers',
	'session_token',
	'signed_url',
	'url',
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
