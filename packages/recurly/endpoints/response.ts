import { z } from 'zod';

// Keep new response fields without reintroducing credentials or fields deliberately
// omitted from this integration. Explicit schema fields (e.g. a create-only key)
// have already been validated and take precedence.
const omitted = new Set([
	'account_number',
	'action_result',
	'address',
	'bank_account_number',
	'billing_address',
	'billing_info',
	'card_number',
	'cc_emails',
	'company',
	'custom_fields',
	'customer_message',
	'cvv',
	'email',
	'first_name',
	'first_six',
	'fraud_info',
	'gateway_approval_code',
	'gateway_message',
	'gateway_response_values',
	'gateway_token',
	'gift_card_code',
	'hosted_login_token',
	'hosted_login_url',
	'ip_address',
	'ip_address_v4',
	'last_four',
	'last_name',
	'management_urls',
	'next_action',
	'number_on_card',
	'payment_gateway_references',
	'payment_method',
	'phone',
	'redemption_code',
	'request_body',
	'response_body',
	'routing_number',
	'shipping_address',
	'signed_url',
	'tax_id',
	'tax_identifier',
	'three_d_secure_action_result_token_id',
	'username',
	'vat_number',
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
