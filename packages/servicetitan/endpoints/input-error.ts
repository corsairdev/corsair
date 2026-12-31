import { z } from 'zod';

type Issue = z.core.$ZodIssue;

/** The issues inside a failed union, from the choice the value came closest to. */
function inner(issue: Issue): Issue[] {
	if (issue.code !== 'invalid_union' || !issue.errors.length) return [issue];
	const choices = issue.errors.map((choice) =>
		choice.flatMap((i) => inner({ ...i, path: [...issue.path, ...i.path] })),
	);
	const whole = (i: Issue) =>
		i.path.length === issue.path.length && i.code !== 'unrecognized_keys';
	// No choice got past the value itself, so say what each one takes.
	if (choices.every((choice) => choice.every(whole))) {
		const needs = new Set(choices.flat().map((i) => i.message));
		return [{ ...issue, message: [...needs].join(' or ') }];
	}
	// Furthest off: the wrong kind of value, then a field with a fixed value
	// that differs (another kind of record), then the most problems.
	const miss = (choice: Issue[]) =>
		choice.reduce((sum, i) => {
			if (whole(i)) return sum + 1e6;
			if (i.code === 'invalid_value') return sum + 1e3;
			return sum + (i.code === 'unrecognized_keys' ? i.keys.length : 1);
		}, 0);
	return choices.reduce((a, b) => (miss(b) < miss(a) ? b : a));
}

/** The error for input that does not fit: the fields first, then what each one needs. Never the value sent. */
export function inputError(
	app: string,
	input: z.ZodType,
	error: z.ZodError,
): Error {
	const names = JSON.stringify(
		z.toJSONSchema(input, { io: 'input', unrepresentable: 'any' }),
	);
	// A key that someone chose, such as a phone number in a map, becomes *.
	const place = (path: PropertyKey[]) =>
		path
			.map((key) =>
				typeof key === 'number' || names.includes(`${JSON.stringify(key)}:`)
					? String(key)
					: '*',
			)
			.join('.');
	const unknown: string[] = [];
	const fields = new Set<string>();
	const needs: string[] = [];
	for (const issue of error.issues.flatMap(inner)) {
		const field = place(issue.path);
		if (issue.code === 'unrecognized_keys') {
			const keys = issue.keys.map((key) =>
				/^[A-Za-z][A-Za-z_]{0,40}$/.test(key) ? key : '*',
			);
			unknown.push(`${field || 'It'} does not take ${keys.join(', ')}. `);
			continue;
		}
		if (field) fields.add(field);
		// Zod's own words for a rule across fields that has no message.
		const need =
			issue.code === 'custom' && issue.message === 'Invalid input'
				? 'These parameters do not go together'
				: issue.message.replace(/\.$/, '');
		needs.push(field ? `${field}: ${need}` : need);
	}
	const wrong = fields.size
		? `Wrong or missing: ${[...fields].join(', ')}. `
		: '';
	const details = needs.length ? `${needs.slice(0, 5).join('; ')}.` : '';
	return new Error(
		`Invalid ${app} request. ${unknown.join('')}${wrong}${details}`.trim(),
	);
}
