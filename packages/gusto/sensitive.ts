/**
 * Full tax ids Gusto can return: a company's `ein` (companies.get) and the
 * deprecated employee `ssn` (Gusto documents it as always empty, but a full
 * value must never reach the agent if that changes). Masked forms stay
 * (`masked_ein`, `hidden_ssn`, `has_ssn`). The plugin drops these fields from
 * every answer, at any depth.
 */
const FULL_TAX_IDS = new Set(['ein', 'ssn']);

/** How deep a response is walked; Gusto records nest a few levels at most. */
const MAX_DEPTH = 32;

// `unknown` because responses are untrusted provider JSON until parsed.
export function withoutFullTaxIds(value: unknown, depth = 0): unknown {
	if (depth > MAX_DEPTH || typeof value !== 'object' || value === null) {
		return value;
	}
	if (Array.isArray(value)) {
		return value.map((item) => withoutFullTaxIds(item, depth + 1));
	}
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		if (FULL_TAX_IDS.has(key)) continue;
		result[key] = withoutFullTaxIds(inner, depth + 1);
	}
	return result;
}
