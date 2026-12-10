/**
 * Personal identifiers Deel answers with that never reach the caller (batch Y
 * rules Y42, Y100): full social security and tax ids, VAT numbers, passport
 * and national id numbers (`personal_id`: "Passport or national ID number"),
 * and bank account, routing, sort, RIB, SWIFT, bank, branch, BSB and IFSC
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
	'vat_id',
	'passport_number',
	'identity_document_number',
	'personal_id',
	'iban',
	'account_number',
	'ach_routing_number',
	'routing_number',
	'wire_routing_number',
	'sort_code',
	'rib_number',
	'swift',
	'swift_bic',
	'bank_code',
	'branch_code',
	'bsb_code',
	'ifsc_code',
	// Short-lived signed file links (Deel: "Time-limited URL", "Pre-signed S3
	// URL", "Short-lived download links"): the download ops return the file
	// instead (transfers.ts DEEL_RECORD_DOWNLOADS).
	'download_url',
	'download_link',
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
	'bank_code',
	'branch_code',
	'bsb_code',
	'ifsc_code',
]);

/**
 * Fields dropped under one parent key on every route. An IT asset's
 * `collection_survey.link` "signs them in, so treat it as a secret" (Deel's
 * words; Y84, Y100); a benefit's `attachments[].url` is "a short-lived
 * pre-signed link" (eorHiring.downloadBenefitAttachment returns the file).
 */
const DROPPED_UNDER: ReadonlyMap<string, ReadonlySet<string>> = new Map([
	['collection_survey', new Set(['link'])],
	['attachments', new Set(['url'])],
]);

/**
 * File links an operation's answer names plainly, dropped under their parent
 * key: an ATS attachment's `url` (a CV or offer letter; atsAttachments.download
 * returns the file).
 */
export const DEEL_FILE_LINK_FIELDS: ReadonlyMap<
	string,
	ReadonlyMap<string, ReadonlySet<string>>
> = new Map([['atsAttachments.list', new Map([['data', new Set(['url'])]])]]);

/**
 * `additional_details` on a person is a list of "Country-scoped additional
 * employment data points (national IDs, tax IDs, etc.)": dropped whole when it
 * is that list (elsewhere the name is an offer's note or a settings object).
 */
const IDENTIFIER_LISTS: ReadonlySet<string> = new Set(['additional_details']);

export const DEEL_COLLECTION_ACCOUNT_OPERATIONS: ReadonlySet<string> = new Set([
	'payments.getStatement',
	'payments.payStatement',
]);

/**
 * Query parameters that make a URL a signed or keyed link (rule Y50): cloud
 * signatures, tokens and keys, an OAuth or one-time `code`, a `secret`, and a
 * meeting passcode (`pwd`, `passcode`: a Zoom link with one opens the call).
 */
const SIGNED_LINK =
	/[?&](x-amz-(signature|credential|security-token)|x-goog-signature|signature|sig|token|access_key|accesskey|key-pair-id|policy|code|secret|pwd|passcode)=/i;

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
]);

export type SensitiveOptions = {
	/** Keep the bank fields of Deel's collection account. */
	keepBank?: boolean;
	/** Keep signed links (the signer-session link of an onboarding step). */
	keepLinks?: boolean;
	/** Plain-named file links of this answer, by parent key. */
	fileLinks?: ReadonlyMap<string, ReadonlySet<string>>;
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
	parent?: string,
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
		const cleaned = withoutSensitive(inner, options, depth + 1, parent);
		return JSON.stringify(cleaned) === JSON.stringify(inner)
			? value
			: JSON.stringify(cleaned);
	}
	const signed = (item: unknown) =>
		!options.keepLinks && typeof item === 'string' && isSignedLink(item);
	if (Array.isArray(value)) {
		return value
			.filter((item) => !signed(item))
			.map((item) => withoutSensitive(item, options, depth + 1, parent));
	}
	if (typeof value !== 'object' || value === null) return value;
	// `unknown` because each field keeps its own parsed type.
	const out: Record<string, unknown> = {};
	// Maps, so a key such as `constructor` names no inherited value.
	const under = parent === undefined ? undefined : DROPPED_UNDER.get(parent);
	const linksUnder =
		parent === undefined ? undefined : options.fileLinks?.get(parent);
	for (const [key, item] of Object.entries(value)) {
		if (
			DEEL_DROPPED_FIELDS.has(key) &&
			!(options.keepBank && BANK_FIELDS.has(key))
		) {
			continue;
		}
		if (under?.has(key) || linksUnder?.has(key)) continue;
		if (IDENTIFIER_LISTS.has(key) && Array.isArray(item)) continue;
		if (signed(item)) continue;
		out[key] = withoutSensitive(item, options, depth + 1, key);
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
	const fileLinks = DEEL_FILE_LINK_FIELDS.get(id);
	return {
		keepBank: DEEL_COLLECTION_ACCOUNT_OPERATIONS.has(id),
		keepLinks: DEEL_LINK_OPERATIONS.has(id),
		...(fileLinks ? { fileLinks } : {}),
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
