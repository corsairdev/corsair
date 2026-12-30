import type { z } from 'zod';
import { asRecord } from '../privacy';

/**
 * QuickBooks Time's documentation gives one example reply for each route, and
 * the output schemas come from those. Real replies differ in two ways:
 *
 * - an empty set arrives as `[]` where the example has an object keyed by ID;
 * - a number can arrive as text and text as a number. The documented effective
 *   settings have `installed: 0` for one add-on and `installed: "1"` for the next.
 *
 * This puts both back into the documented type and leaves everything else alone.
 */
// `unknown` because the reply is provider JSON until the output schema has read it.
export function fitReply(
	value: unknown,
	schema: Record<string, unknown>,
): unknown {
	if (value === null || value === undefined) return value;
	const { type } = schema;
	if (type === 'object') {
		if (Array.isArray(value)) return value.length === 0 ? {} : value;
		if (typeof value !== 'object') return value;
		const properties = asRecord(schema.properties);
		return Object.fromEntries(
			Object.entries(value).map(([key, child]) => [
				key,
				fitReply(
					child,
					Object.hasOwn(properties, key)
						? asRecord(properties[key])
						: asRecord(schema.additionalProperties),
				),
			]),
		);
	}
	if (type === 'array') {
		return Array.isArray(value)
			? value.map((item) => fitReply(item, asRecord(schema.items)))
			: value;
	}
	if (type === 'integer' || type === 'number') {
		if (typeof value !== 'string') return value;
		if (value.trim() === '') return null;
		const number = Number(value);
		// An ID too long for a number would come back as another ID.
		return Number.isFinite(number) &&
			(!Number.isInteger(number) || Number.isSafeInteger(number))
			? number
			: value;
	}
	if (type === 'boolean') {
		if (value === 1 || value === '1' || value === 'true') return true;
		if (value === 0 || value === '0' || value === 'false') return false;
		return value;
	}
	if (type === 'string' && typeof value === 'number') return String(value);
	return value;
}

/** Whether this is QuickBooks Time's own envelope: every documented reply has `results`. */
// `unknown` because the reply is provider JSON.
export function hasResults(value: unknown): value is { results: object } {
	const { results } = asRecord(value);
	return typeof results === 'object' && results !== null;
}

/** Where a reply differs, by field and type. Never its values: those are staff data. */
export function describeIssues(error: z.ZodError): string {
	return error.issues
		.slice(0, 5)
		.map(({ path, message }) => `${path.join('.') || 'reply'}: ${message}`)
		.join('; ');
}
