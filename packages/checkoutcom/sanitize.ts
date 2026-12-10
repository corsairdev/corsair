/**
 * What the plugin changes in a Checkout.com answer before it is parsed
 * (Y42, Y84, Y100). Found by what the spec says each field is, and applied
 * the same way to every synonym:
 * - personal identifiers keep only their last 4 characters: national id
 *   numbers (SSN, ITIN), identification document numbers, tax ids and tax
 *   numbers, IBANs and bank account numbers;
 * - dates of birth are masked whole;
 * - card secrets are dropped: the JWE-encrypted full card number and the 3DS
 *   cryptogram (CAVV);
 * - a workflow action's webhook signing key (`signature.key`) is dropped, and
 *   the values of its `headers` (an `Authorization` value) are masked whole;
 *   the header names stay.
 * The reserve-rule and payment-instrument answers get the `ETag` header as
 * `etag`: the update takes it as `if_match`.
 * `balances.getTopUpInstructions` is left as it is: those are Checkout.com's
 * own receiving accounts, which the merchant needs to send funds to.
 */
// `unknown` because the answer is untrusted provider JSON until the output schema parses it.
export function sanitizeCheckoutComResponse(
	id: string,
	body: unknown,
	headers: Headers,
): unknown {
	if (id === 'balances.getTopUpInstructions') return body;
	const result = scrubbed(body, '', 0, id.startsWith('workflows.'));
	const etag = headers.get('etag');
	if (ETAG_ANSWERS.has(id) && etag && isRecord(result)) {
		return { ...result, etag };
	}
	return result;
}

/** Answers whose update needs the version they came at (`If-Match`). */
const ETAG_ANSWERS = new Set([
	'subEntities.getReserveRule',
	'subEntities.updateReserveRule',
	'subEntities.getPaymentInstrument',
]);

// `unknown` because the answer is untrusted provider JSON.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Identifiers that keep their last 4 characters. */
const LAST_FOUR = new Set([
	'national_id_number',
	'tax_id',
	'tax_number',
	'iban',
	'account_number',
	'document_number',
]);

/** Dates of birth, masked whole. */
const BIRTH_DATE = new Set(['date_of_birth', 'dob', 'birth_date', 'birthdate']);

/** Card secrets, dropped. */
const DROPPED = new Set(['encrypted_card_number', 'cryptogram']);

/** `****1234`: enough to tell two accounts apart, not enough to use one. */
export function lastFour(value: unknown): unknown {
	if (typeof value !== 'string' || value.length === 0) return value;
	return value.length <= 4 ? '****' : `****${value.slice(-4)}`;
}

// `unknown` because each value is copied as it came, minus the fields above.
function scrubbed(
	value: unknown,
	parent: string,
	depth: number,
	workflow: boolean,
): unknown {
	if (depth > 16) return value;
	if (Array.isArray(value)) {
		return value.map((item) => scrubbed(item, parent, depth + 1, workflow));
	}
	if (!isRecord(value)) return value;
	// `unknown` because each kept field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		if (DROPPED.has(key)) continue;
		// A workflow webhook's signing key.
		if (parent === 'signature' && key === 'key') continue;
		// A workflow webhook action's headers: an Authorization value goes out with each event.
		if (workflow && key === 'headers' && isRecord(inner)) {
			result[key] = Object.fromEntries(
				Object.keys(inner).map((name) => [name, '****']),
			);
			continue;
		}
		if (
			LAST_FOUR.has(key) ||
			(parent === 'identification' && key === 'number')
		) {
			result[key] = lastFour(inner);
		} else if (BIRTH_DATE.has(key)) {
			result[key] =
				typeof inner === 'string' && inner.length > 0 ? '****-**-**' : inner;
		} else {
			result[key] = scrubbed(inner, key, depth + 1, workflow);
		}
	}
	return result;
}
