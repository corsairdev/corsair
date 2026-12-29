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
 * Tax IDs come in payee and payment events: `taxId` (payeeDetailsChanged)
 * and `payeeTaxID` (paymentCompleted) are an SSN, EIN, foreign TIN or VAT ID,
 * masked by Tipalti unless the API user holds the View Secure Details role,
 * so they are masked here either way, as are the beneficiary ID a wire
 * carries (`beneficiaryId`, `payeeBeneficiaryID`), Brazil's state and
 * municipal tax registration numbers and the eWallet account (Y100).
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
	'taxId',
	'payeeTaxID',
	'beneficiaryId',
	'payeeBeneficiaryID',
	'taxFormStateRegistrationNumber',
	'taxFormMunicipalRegistrationNumber',
	'eWalletAccount',
]);

/** Tipalti's documented word for a payee exempt from a Brazilian registration number. */
const NOT_A_NUMBER = new Set(['Exempted']);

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
		if (PERSONAL.has(key) || MASKED.has(key)) {
			// Checked by key before type (CodeRabbit mask.ts:77): Tipalti documents
			// these as strings, and anything else under them (a number, an object)
			// is masked whole, never passed through. null stays null.
			if (inner === null || inner === undefined) {
				result[key] = inner;
			} else if (PERSONAL.has(key) || typeof inner !== 'string') {
				result[key] = '****';
			} else {
				result[key] = NOT_A_NUMBER.has(inner) ? inner : maskValue(inner);
			}
			continue;
		}
		result[key] = maskTipaltiBankDetails(inner, depth + 1);
	}
	return result;
}

/** The start of every value mask.ts masks. */
const MASK_PREFIX = '****';

/**
 * Refuses a write that sends back a value a read masked (`****6789` as an
 * account number, `****` as a date of birth): Tipalti would store it, or
 * delete the real one ("If a parameter is null or empty, the value will be
 * deleted"), when an agent edits a payee it read. Returns the first such
 * field's path, or undefined.
 */
// `unknown` because the input is any validated request JSON.
export function maskedInputPath(
	value: unknown,
	path = '',
	depth = 0,
): string | undefined {
	if (value === null || typeof value !== 'object' || depth > MAX_DEPTH) {
		return undefined;
	}
	if (Array.isArray(value)) {
		for (const [index, item] of value.entries()) {
			const found = maskedInputPath(item, `${path}[${index}]`, depth + 1);
			if (found) return found;
		}
		return undefined;
	}
	for (const [key, inner] of Object.entries(value)) {
		const at = path ? `${path}.${key}` : key;
		if (
			(MASKED.has(key) || PERSONAL.has(key)) &&
			typeof inner === 'string' &&
			inner.trim().startsWith(MASK_PREFIX)
		) {
			return at;
		}
		const found = maskedInputPath(inner, at, depth + 1);
		if (found) return found;
	}
	return undefined;
}
