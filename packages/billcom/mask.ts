/**
 * BILL returns full bank account and routing numbers for vendor, customer and
 * organization bank accounts, and vendors' tax IDs (an individual's tax ID is
 * their SSN). Agents never need the full value to pick an account or check a
 * payee, so answers and webhook events keep only the last 4 characters
 * (`****2333`). Rule 15 / X68: credential-like and banking values in reads are
 * dropped or masked.
 *
 * Event logs (webhookEvents.list, resend, a subscription's test event) carry
 * each notification as a JSON string ("The payload is JSON escaped and
 * presented as a string"): it is parsed, masked like a webhook event and
 * written back (Y44, Y66).
 *
 * A Spend & Expense receipt's `url` is the presigned upload URL the image went
 * up with (BILL's "Add a transaction receipt" reuses it), which still writes to
 * that slot, so receipts keep only their `uuid` and `filename` (Y20, Y32).
 *
 * The company owner's date of birth (organizations.get `companyOwner`) is a
 * personal identifier like the tax ID, and is masked whole (Y100). Past
 * MAX_DEPTH a value is left out, not passed through unmasked.
 */

/** Fields masked wherever they appear inside a bank account object. */
const BANK_FIELDS = new Set(['accountNumber', 'routingNumber', 'iban']);

/** Fields masked anywhere. */
const ALWAYS = new Set(['routingNumber', 'taxId', 'iban']);

/** Objects (by their key) that describe a bank account. */
const BANK_OBJECTS = /bank-?account/i;

/** Personal values masked whole wherever they appear (Y100). */
const PERSONAL = new Set(['dateOfBirth']);

/**
 * Dropped wherever they appear: a webhook subscription's signing key. The
 * create and rotate answers' own key is stored and taken out before the mask
 * runs (operations.ts takeSecurityKey); one nested anywhere else never
 * reaches the agent.
 */
const DROPPED = new Set(['securityKey']);

const MAX_DEPTH = 12;

/** What a value nested deeper than MAX_DEPTH becomes: left out, never unmasked. */
export const BILLCOM_TOO_DEEP = '[left out: nested too deep to mask]';

export function maskValue(value: string): string {
	const trimmed = value.trim();
	if (trimmed.length <= 4) return '****';
	return `****${trimmed.slice(-4)}`;
}

/**
 * A copy of `value` with banking numbers masked. `bankAccount` says the value
 * itself is a bank account (a bank account route's answer, or an item in it).
 * `everywhere` treats every nested object as one: BILL's error bodies document
 * no account numbers, so one that shows up in an error is masked wherever it is.
 */
// `unknown` because answers and events are untrusted JSON, masked before the schema parses them.
export function maskBillcomBankDetails(
	value: unknown,
	bankAccount = false,
	depth = 0,
	everywhere = false,
): unknown {
	if (value === null || typeof value !== 'object') return value;
	if (depth > MAX_DEPTH) return BILLCOM_TOO_DEEP;
	if (Array.isArray(value)) {
		return value.map((item) =>
			maskBillcomBankDetails(item, bankAccount, depth + 1, everywhere),
		);
	}
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		if (DROPPED.has(key)) continue;
		if (key === 'payload' && typeof inner === 'string') {
			result[key] = maskJsonString(inner, depth);
			continue;
		}
		if (key === 'receipts' && Array.isArray(inner)) {
			// Each receipt is masked too after its url goes, so a securityKey (or a
			// bank number) in one is dropped like anywhere else (CodeRabbit mask.ts:83).
			result[key] = inner.map((receipt) =>
				maskBillcomBankDetails(
					withoutReceiptUrl(receipt),
					false,
					depth + 2,
					everywhere,
				),
			);
			continue;
		}
		if (typeof inner === 'string' && PERSONAL.has(key)) {
			result[key] = '****';
			continue;
		}
		if (
			typeof inner === 'string' &&
			(ALWAYS.has(key) || (bankAccount && BANK_FIELDS.has(key)))
		) {
			result[key] = maskValue(inner);
			continue;
		}
		const innerIsBank =
			everywhere ||
			BANK_OBJECTS.test(key) ||
			(bankAccount && key === 'results');
		result[key] = maskBillcomBankDetails(
			inner,
			innerIsBank,
			depth + 1,
			everywhere,
		);
	}
	return result;
}

/** A JSON document carried as a string, masked and written back; any other string as is. */
function maskJsonString(text: string, depth: number): string {
	const trimmed = text.trim();
	if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) return text;
	// `unknown` because the payload is untrusted provider JSON.
	let parsed: unknown;
	try {
		parsed = JSON.parse(trimmed);
	} catch {
		return text;
	}
	return JSON.stringify(maskBillcomBankDetails(parsed, false, depth + 1));
}

// `unknown` because a receipt is untrusted JSON.
function withoutReceiptUrl(receipt: unknown): unknown {
	if (
		typeof receipt !== 'object' ||
		receipt === null ||
		Array.isArray(receipt)
	) {
		return receipt;
	}
	const { url: _url, ...rest } = receipt as Record<string, unknown>;
	return rest;
}

/** Operations whose whole answer (or each listed item) is a bank account. */
const BANK_ACCOUNT_OPERATIONS =
	/^(vendorBankAccounts|customerBankAccounts|bankAccounts)\./;

/** Masks an operation's answer before its output schema parses it. */
// `unknown` because the answer is untrusted JSON until the output schema parses it.
export function maskBillcomAnswer(id: string, response: unknown): unknown {
	return maskBillcomBankDetails(response, BANK_ACCOUNT_OPERATIONS.test(id));
}
