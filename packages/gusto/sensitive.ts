/**
 * Full tax ids Gusto can return: a company's `ein` (companies.get) and the
 * deprecated employee `ssn` (Gusto documents it as always empty, but a full
 * value must never reach the agent if that changes). Masked forms stay
 * (`masked_ein`, `hidden_ssn`, `has_ssn`), as do dates of birth. The plugin
 * drops these fields from every answer, at any depth, except as keys of a
 * caller-set `metadata` map.
 */
const FULL_TAX_IDS = new Set(['ein', 'ssn']);

/**
 * A garnishment's child-support order identifiers (`child_support.case_number`,
 * `order_number`, `remittance_number`): left out of list answers, kept in the
 * single-record reads and writes that name one garnishment or employee.
 */
const CASE_NUMBERS = new Set([
	'case_number',
	'order_number',
	'remittance_number',
]);

/** List operations whose answers can hold garnishments (`Employee.garnishments[]`). */
export const GUSTO_LISTS_WITHOUT_CASE_NUMBERS: ReadonlySet<string> = new Set([
	'employees.list',
	'garnishments.list',
]);

/**
 * How deep a response is walked; Gusto records nest a few levels at most. A
 * deeper answer is refused rather than returned with part of it unchecked.
 */
const MAX_DEPTH = 64;

/**
 * Maps whose keys the caller chose (`metadata` on time sheets): an `ein` key
 * there is the caller's own label, not a company's tax id.
 */
const CALLER_KEYED = new Set(['metadata']);

// `unknown` because responses are untrusted provider JSON until parsed.
export function withoutFullTaxIds(
	value: unknown,
	keepCaseNumbers = true,
	depth = 0,
	parent?: string,
): unknown {
	// JSON sent as text (a landed write's text answer, a payload kept as a
	// string) is checked like the rest and written back as text (Y66, Y110).
	if (typeof value === 'string') {
		const inner = jsonInside(value);
		if (inner === undefined || depth > MAX_DEPTH) return value;
		const cleaned = withoutFullTaxIds(
			inner,
			keepCaseNumbers,
			depth + 1,
			parent,
		);
		return JSON.stringify(cleaned) === JSON.stringify(inner)
			? value
			: JSON.stringify(cleaned);
	}
	if (typeof value !== 'object' || value === null) return value;
	if (depth > MAX_DEPTH) {
		throw new Error(
			`Gusto answered with data nested more than ${MAX_DEPTH} levels deep; it was not returned because its tax ids could not all be checked.`,
		);
	}
	if (Array.isArray(value)) {
		return value.map((item) =>
			withoutFullTaxIds(item, keepCaseNumbers, depth + 1, parent),
		);
	}
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		if (FULL_TAX_IDS.has(key) && !(parent && CALLER_KEYED.has(parent))) {
			continue;
		}
		if (
			!keepCaseNumbers &&
			parent === 'child_support' &&
			CASE_NUMBERS.has(key)
		) {
			continue;
		}
		result[key] = withoutFullTaxIds(inner, keepCaseNumbers, depth + 1, key);
	}
	if (!keepCaseNumbers) scrubCaseNumbers(value, result);
	return result;
}

/**
 * A garnishment's `description` can quote its case number (Gusto's own example:
 * "Child support - AZ28319"), so a list answer drops those numbers there too.
 */
function scrubCaseNumbers(
	// `unknown` because the garnishment is untrusted provider JSON.
	source: object,
	// `unknown` because each field keeps its own type.
	result: Record<string, unknown>,
): void {
	const support = (source as { child_support?: unknown }).child_support;
	if (typeof support !== 'object' || support === null) return;
	if (typeof result.description !== 'string') return;
	let description = result.description;
	for (const key of CASE_NUMBERS) {
		const number = (support as Record<string, unknown>)[key];
		if (typeof number === 'string' && number.trim().length >= 3) {
			description = description.split(number.trim()).join('[REDACTED]');
		}
	}
	result.description = description;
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
