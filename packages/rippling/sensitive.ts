/**
 * What never reaches the caller from a Rippling answer:
 * - a worker's full national identifiers (rule Y42): `ssn` (US), `sin`
 *   (Canada) and `ird_number` (New Zealand) in `country_fields`, and a legal
 *   entity's `tax_identifier`;
 * - a custom setting's `secret_value` (rule Y50): settings of the secret type
 *   hold credentials;
 * - signed S3 upload forms (`upload_url`, `upload_fields`) and a function's
 *   `source_upload_instructions` ("ephemeral signed POST instructions", not
 *   persisted), outside the operations they are the answer of (rule Y32);
 * - receipt and attachment links (`RIPPLING_DROPPED_UNDER`): card receipts'
 *   links are "signed and expire", the others are each file's only access
 *   link; the download ops in transfers.ts return the files instead (rules
 *   Y20, Y54, Y62);
 * - any other signed or keyed link (rule Y50).
 * The same names are dropped on every operation (Y44). Dates of birth stay.
 */
export const RIPPLING_DROPPED_FIELDS: ReadonlySet<string> = new Set([
	'ssn',
	'sin',
	'ird_number',
	'tax_identifier',
	'secret_value',
]);

/**
 * File links, dropped by the field that holds them: `receipts[].url` and
 * `preview_url` (card transactions), `receipt.url` (reimbursements),
 * `invoice.url` (bills), `attachments[].url` (all three), and a file
 * record's `url_data` (`s3_url`, `preview_url`) whole.
 */
export const RIPPLING_DROPPED_UNDER: ReadonlyMap<
	string,
	ReadonlySet<string>
> = new Map([
	['receipts', new Set(['url', 'preview_url'])],
	['receipt', new Set(['url'])],
	['invoice', new Set(['url'])],
	['attachments', new Set(['url'])],
]);

/** Fields that hold only file links, dropped whole. */
const WHOLE_LINK_FIELDS: ReadonlySet<string> = new Set(['url_data']);

/** Signed upload forms, kept only where the form is the answer. */
const UPLOAD_FORM_FIELDS: ReadonlySet<string> = new Set([
	'upload_url',
	'upload_fields',
	'source_upload_instructions',
]);

/** Query parameters that make a URL a signed or keyed link (rule Y50). */
const SIGNED_LINK =
	/[?&](x-amz-(signature|credential|security-token)|x-goog-signature|signature|sig|token|access_key|accesskey|key-pair-id|policy|code|secret|pwd|passcode)=/i;

/** A URL anyone holding it can use: S3/GCS/CloudFront signatures, tokens, access keys. */
export function isSignedLink(value: string): boolean {
	return /^https?:\/\//i.test(value.trim()) && SIGNED_LINK.test(value);
}

/** Deeper than this, an answer is refused: its levels below could not all be checked. */
const MAX_DEPTH = 64;

/**
 * Operations whose answer is a signed upload form the caller needs, so the
 * form and its links stay and the operation needs approval (rule Y32):
 * - sites.presignUploadBatch: "presigned S3 POST URL" per file;
 * - mcpListings.createLogoUpload: "Signed form fields", and the `url_data`
 *   the caller attaches to the listing afterwards;
 * - functions.create, functions.update: `source_upload_instructions`, where
 *   the function's ZIP goes ("Upload the ZIP directly to this URL").
 */
export const RIPPLING_LINK_OPERATIONS: ReadonlySet<string> = new Set([
	'sites.presignUploadBatch',
	'mcpListings.createLogoUpload',
	'functions.create',
	'functions.update',
]);

export type SensitiveOptions = {
	/** Keep signed links (the link is what the operation is for). */
	keepLinks?: boolean;
	/** Keep signed upload forms (the form is the answer). */
	keepForms?: boolean;
};

/**
 * A copy of `value` without the dropped fields and without any signed link
 * (the whole field goes: a link with its signature stripped opens nothing).
 */
// `unknown` because the value is a parsed Rippling answer.
export function withoutSensitive(
	value: unknown,
	options: SensitiveOptions = {},
	depth = 0,
	parent?: string,
): unknown {
	if (depth > MAX_DEPTH) {
		throw new Error(
			`Rippling answered with data nested more than ${MAX_DEPTH} levels deep; it was not returned because its identifiers and secrets could not all be checked`,
		);
	}
	// JSON sent as text (activity log payloads, custom field values) is checked
	// like the rest of the answer and written back as text (Y66).
	if (typeof value === 'string') {
		const inner = jsonInside(value);
		if (inner === undefined) return value;
		const cleaned = withoutSensitive(inner, options, depth + 1, parent);
		return JSON.stringify(cleaned) === JSON.stringify(inner)
			? value
			: JSON.stringify(cleaned);
	}
	// `unknown` because the item is any parsed answer value.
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
	// A Map, so a key such as `constructor` names no inherited value.
	const under =
		parent === undefined ? undefined : RIPPLING_DROPPED_UNDER.get(parent);
	for (const [key, item] of Object.entries(value)) {
		if (RIPPLING_DROPPED_FIELDS.has(key)) continue;
		if (!options.keepForms) {
			if (UPLOAD_FORM_FIELDS.has(key) || WHOLE_LINK_FIELDS.has(key)) continue;
			if (under?.has(key)) continue;
		}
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
	const link = RIPPLING_LINK_OPERATIONS.has(id);
	return { keepLinks: link, keepForms: link };
}
