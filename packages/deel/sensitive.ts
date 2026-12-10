/**
 * Personal identifiers Deel answers with that never reach the caller (batch Y
 * rule Y42): full social security and tax ids, VAT numbers, passport and
 * identity document numbers, and bank account, routing, sort, RIB and SWIFT
 * codes of workers' bank accounts. The same names are dropped on every
 * operation and webhook event that carries them (Y44). Dates of birth stay.
 */
export const DEEL_DROPPED_FIELDS: ReadonlySet<string> = new Set([
	'ssn',
	'tax_id',
	'tax_id_number',
	'tax_identifier',
	'tax_number',
	'vat_number',
	'passport_number',
	'identity_document_number',
	'iban',
	'account_number',
	'ach_routing_number',
	'routing_number',
	'wire_routing_number',
	'sort_code',
	'rib_number',
	'swift',
	'swift_bic',
	// A webhook subscription's signing key (see takeSigningKeys).
	'signing_key',
	// The worker's short-lived benefits session link (eorContracts.listBenefits).
	'worker_benefits_link',
]);

/**
 * A payment statement's bank details are Deel's own collection account, where
 * the organization wires the money: they are what payments.getStatement and
 * payments.payStatement are for, and no person's data, so those two keep them.
 */
const BANK_FIELDS: ReadonlySet<string> = new Set([
	'iban',
	'account_number',
	'ach_routing_number',
	'routing_number',
	'wire_routing_number',
	'sort_code',
	'swift',
]);

export const DEEL_COLLECTION_ACCOUNT_OPERATIONS: ReadonlySet<string> = new Set([
	'payments.getStatement',
	'payments.payStatement',
]);

/** Query parameters that make a URL a signed or keyed link (rule Y50). */
const SIGNED_LINK =
	/[?&](x-amz-(signature|credential|security-token)|x-goog-signature|signature|sig|token|access_key|accesskey|key-pair-id|policy)=/i;

/** A URL anyone holding it can use: S3/GCS/Azure signatures, tokens, access keys. */
export function isSignedLink(value: string): boolean {
	return /^https?:\/\//i.test(value.trim()) && SIGNED_LINK.test(value);
}

/** Deeper than this, an answer is refused: its levels below could not all be checked. */
const MAX_DEPTH = 64;

/**
 * The signer-session link of a child-account onboarding step: the one thing
 * that step is called for (it goes to the signer), and the call needs
 * approval (Y32).
 */
export const DEEL_LINK_OPERATIONS: ReadonlySet<string> = new Set([
	'intents.runChildAccountOnboardingAction',
	// Pre-signed download links to files Deel offers no other route for (Y32,
	// Y54, Y62): benefit plan attachments, a worker's immigration documents and
	// an uploaded timesheet file. The link is the answer, so these reads need
	// approval.
	'eorHiring.listBenefits',
	'immigration.getRightToWorkDocument',
	'immigration.listWorkerDocuments',
	'timeTrackingTimesheets.get',
]);

export type SensitiveOptions = {
	/** Keep the bank fields of Deel's collection account. */
	keepBank?: boolean;
	/** Keep signed links (the signer-session link of an onboarding step). */
	keepLinks?: boolean;
};

/**
 * A copy of `value` without the dropped fields and without any signed link
 * (the whole field goes: a link with its signature stripped opens nothing).
 */
// `unknown` because the value is a parsed Deel answer or webhook event.
export function withoutSensitive(
	value: unknown,
	options: SensitiveOptions = {},
	depth = 0,
): unknown {
	if (depth > MAX_DEPTH) {
		throw new Error(
			`Deel answered with data nested more than ${MAX_DEPTH} levels deep; it was not returned because its tax, identity and bank numbers could not all be checked`,
		);
	}
	// JSON sent as text (`form_builder_stringified`, custom field values) is
	// checked like the rest of the answer and written back as text (Y66).
	if (typeof value === 'string') {
		const inner = jsonInside(value);
		if (inner === undefined) return value;
		const cleaned = withoutSensitive(inner, options, depth + 1);
		return JSON.stringify(cleaned) === JSON.stringify(inner)
			? value
			: JSON.stringify(cleaned);
	}
	const signed = (item: unknown) =>
		!options.keepLinks && typeof item === 'string' && isSignedLink(item);
	if (Array.isArray(value)) {
		return value
			.filter((item) => !signed(item))
			.map((item) => withoutSensitive(item, options, depth + 1));
	}
	if (typeof value !== 'object' || value === null) return value;
	// `unknown` because each field keeps its own parsed type.
	const out: Record<string, unknown> = {};
	for (const [key, item] of Object.entries(value)) {
		if (
			DEEL_DROPPED_FIELDS.has(key) &&
			!(options.keepBank && BANK_FIELDS.has(key))
		) {
			continue;
		}
		if (signed(item)) continue;
		out[key] = withoutSensitive(item, options, depth + 1);
	}
	return out;
}

/** The object or list a string holds as JSON, else undefined. */
// `unknown` because the text is untrusted provider JSON.
function jsonInside(text: string): unknown {
	const trimmed = text.trim();
	if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) return undefined;
	try {
		const parsed: unknown = JSON.parse(trimmed);
		return typeof parsed === 'object' && parsed !== null ? parsed : undefined;
	} catch {
		return undefined;
	}
}

/** What `withoutSensitive` keeps for an operation's answer. */
export function sensitiveOptionsFor(id: string): SensitiveOptions {
	return {
		keepBank: DEEL_COLLECTION_ACCOUNT_OPERATIONS.has(id),
		keepLinks: DEEL_LINK_OPERATIONS.has(id),
	};
}

/** A webhook subscription's signing key, handed to the `onSigningKey` option. */
export type DeelSigningKey = {
	/** The subscription id. */
	webhookId: string;
	/** HMAC-SHA256 key Deel signs this subscription's deliveries with. */
	signingKey: string;
};

export type DeelSigningKeyHandler = (
	received: DeelSigningKey,
) => void | Promise<void>;

/**
 * The signing keys in a webhooks.* answer (`data` is one subscription or a
 * list of them). They are dropped from the answer by `withoutSensitive`; the
 * plugin's `onSigningKey` option receives them to store as the account's
 * webhook signature (or the default tenant's `webhookSecret` option).
 */
// `unknown` because the answer is parsed Deel JSON.
export function signingKeysOf(answer: unknown): DeelSigningKey[] {
	const data =
		typeof answer === 'object' && answer !== null && 'data' in answer
			? answer.data
			: undefined;
	const items = Array.isArray(data) ? data : [data];
	const keys: DeelSigningKey[] = [];
	for (const item of items) {
		if (typeof item !== 'object' || item === null) continue;
		const id = 'id' in item ? item.id : undefined;
		const key = 'signing_key' in item ? item.signing_key : undefined;
		if (typeof id === 'string' && typeof key === 'string' && key.length > 0) {
			keys.push({ webhookId: id, signingKey: key });
		}
	}
	return keys;
}
