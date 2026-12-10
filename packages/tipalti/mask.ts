/**
 * Tipalti returns a payee's full bank details: ACH and eCheck account and
 * routing numbers and IBANs in `paymentMethod.paymentMethodInformation`
 * (payees.get, payees.list, payees.create, payees.update), in the
 * payees.updatePaymentMethod answer, and in payment and payee webhook events,
 * which also carry the payee's `paymentMethodToken`. Agents never need the
 * full number to pick a payee or check a payment, so every answer and event
 * keeps only the last 4 characters (`****6789`) and drops the token. Rule 15 /
 * X68: banking values in reads are masked, credentials dropped. The same keys
 * are masked wherever they appear (Y44), so a payee looks the same from every
 * op and event.
 *
 * Kept as returned: bank names, SWIFT/BIC, IFSC, branch and bank codes (they
 * name the bank, not the account) and `apAccountNumber`/`lineAccountNumber`
 * (GL account numbers in the payer's ERP).
 */

/** Masked to their last 4 characters wherever they appear. */
const MASKED = new Set([
	'accountNumber',
	'routingCode',
	'routingNumber',
	'iban',
	'bankGiroNumber',
	'intermediaryBankAccountNumber',
	'accountIdentifier',
	// Y100: a VAT number identifies the payee like a tax ID.
	'payeeVatNumber',
]);

/** Personal values masked whole wherever they appear (Y100). */
const PERSONAL = new Set(['dateOfBirth']);

/** Dropped wherever they appear. */
const DROPPED = new Set(['paymentMethodToken']);

const MAX_DEPTH = 12;

/** What a value nested deeper than MAX_DEPTH becomes: left out, never unmasked. */
export const TIPALTI_TOO_DEEP = '[left out: nested too deep to mask]';

export function maskValue(value: string): string {
	const trimmed = value.trim();
	if (trimmed.length <= 4) return '****';
	return `****${trimmed.slice(-4)}`;
}

/** A copy of `value` with bank numbers masked and payment method tokens dropped. */
// `unknown` because answers and events are untrusted JSON, masked before the schema parses them.
export function maskTipaltiBankDetails(value: unknown, depth = 0): unknown {
	if (value === null || typeof value !== 'object') return value;
	if (depth > MAX_DEPTH) return TIPALTI_TOO_DEEP;
	if (Array.isArray(value)) {
		return value.map((item) => maskTipaltiBankDetails(item, depth + 1));
	}
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		if (DROPPED.has(key)) continue;
		if (PERSONAL.has(key) && typeof inner === 'string') {
			result[key] = '****';
			continue;
		}
		if (MASKED.has(key) && typeof inner === 'string') {
			result[key] = maskValue(inner);
			continue;
		}
		result[key] = maskTipaltiBankDetails(inner, depth + 1);
	}
	return result;
}
