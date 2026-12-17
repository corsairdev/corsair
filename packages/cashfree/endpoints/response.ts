import { z } from 'zod';

// Keep new response fields without reintroducing credentials or fields deliberately
// omitted from this integration. Explicit schema fields (e.g. a create-only key)
// have already been validated and take precedence.
const omitted = new Set([
	'access_token',
	'account_number',
	'auth_link',
	'authorization',
	'bank_account',
	'bank_account_number',
	'bank_details',
	'bank_reference',
	'beneficiary_contact_details',
	'beneficiary_instrument_details',
	'card',
	'card_cvv',
	'card_expiry_mm',
	'card_expiry_yy',
	'card_number',
	'customer_address',
	'customer_details',
	'customer_email',
	'customer_phone',
	'cvv',
	'download_url',
	'email',
	'link_qrcode',
	'link_url',
	'management_urls',
	'mandate_token',
	'otp',
	'pan',
	'payment_link',
	'payment_method',
	'payment_session_id',
	'payment_token',
	'phone',
	'request_body',
	'response_body',
	'session_id',
	'signed_url',
	'subscription_session_id',
	'token',
	'upi_id',
	'url',
	'vpa',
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

function scrubFields(fields: Record<string, unknown>, shape: z.ZodRawShape) {
	for (const key of Object.keys(fields)) {
		if (Object.hasOwn(shape, key)) continue;
		if (sensitive(key)) delete fields[key];
		else fields[key] = cleanExtra(fields[key]);
	}
}
export function responseObject<T extends z.ZodRawShape>(shape: T) {
	return z.looseObject(shape).overwrite((value) => {
		scrubFields(value, shape);
		return value;
	});
}
// Free-form JSON has no declared child fields. Scrub even nested payment signatures.
export const responseRecord = z
	.record(z.string(), z.json())
	.overwrite((value) => {
		scrubFields(value, {});
		return value;
	});
