import type { z } from 'zod';

// A key the caller made up can be personal, such as an email in a map, so only
// what looks like a field name is repeated.
const shown = (key: PropertyKey) =>
	/^(\d+|[A-Za-z_][\w-]{0,60})$/.test(String(key)) ? String(key) : '*';

/** The error for input that does not fit: the fields first, then what each one needs. Never the value sent. */
export function inputError(app: string, { issues }: z.ZodError): Error {
	const unknown: string[] = [];
	const fields = new Set<string>();
	const needs: string[] = [];
	for (const issue of issues) {
		const field = issue.path.map(shown).join('.');
		if (issue.code === 'unrecognized_keys') {
			const keys = issue.keys.map(shown).join(', ');
			unknown.push(`${field || 'It'} does not take ${keys}. `);
			continue;
		}
		if (field) fields.add(field);
		// Zod's own words for a rule across fields that has no message.
		const need =
			!field && issue.message === 'Invalid input'
				? 'These parameters do not go together'
				: issue.message.replace(/\.$/, '');
		needs.push(field ? `${field}: ${need}` : need);
	}
	const names = fields.size
		? `Wrong or missing: ${[...fields].join(', ')}. `
		: '';
	const details = needs.length ? `${needs.slice(0, 5).join('; ')}.` : '';
	return new Error(
		`Invalid ${app} request. ${unknown.join('')}${names}${details}`.trim(),
	);
}
