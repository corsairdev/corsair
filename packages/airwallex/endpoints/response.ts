import { z } from 'zod';

// Keep new response fields without reintroducing credentials or fields deliberately
// omitted from this integration. Explicit schema fields (e.g. a create-only key)
// have already been validated and take precedence.
const omitted = new Set([
	'aba_routing_number',
	'access_token',
	'account_number',
	'address',
	'api_key',
	'auth_url',
	'authentication_data',
	'authorization',
	'bank_account',
	'bank_account_details',
	'bank_account_number',
	'bank_code',
	'bank_details',
	'billing_address',
	'billing_details',
	'branch_code',
	'bsb_number',
	'business_identification_number',
	'business_phone_number',
	'business_registration_number',
	'card_cvv',
	'card_details',
	'card_number',
	'card_number_encrypted',
	'card_token',
	'cardholder_name',
	'client_secret',
	'contact_details',
	'contact_number',
	'customer_address',
	'cvc',
	'cvv',
	'cvv2',
	'date_of_birth',
	'digital_wallet_token',
	'download_url',
	'egiro',
	'email',
	'emv_data',
	'emv_tags',
	'encrypted_card_number',
	'encrypted_pin',
	'encrypted_pin_data',
	'file_url',
	'first_name',
	'full_number',
	'hosted_url',
	'iban',
	'identification_number',
	'last_name',
	'legal_rep_bank_account_number',
	'legal_rep_id_number',
	'legal_rep_mobile_number',
	'link_token',
	'management_urls',
	'metadata',
	'mobile',
	'mobile_number',
	'otp',
	'pan',
	'password_first2',
	'password_updated_at',
	'payment_method',
	'payment_method_details',
	'payment_token',
	'payment_url',
	'pdf_url',
	'personal_details',
	'personal_id_number',
	'personal_information',
	'personal_mobile_number',
	'phone',
	'phone_number',
	'pin',
	'plaid',
	'public_token',
	'query_url',
	'redirect_url',
	'remote_auth',
	'report_url',
	'request_body',
	'response_body',
	'routing_number',
	'secret',
	'security_code',
	'session_id',
	'shared_secret',
	'shipping_address',
	'signed_url',
	'sort_code',
	'tax_id',
	'tax_identification_number',
	'token',
	'tokenized_card',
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
