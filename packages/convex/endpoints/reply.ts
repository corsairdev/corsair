import { z } from 'zod';

type Issue = z.core.$ZodIssue;

/** Where a reply lacks something it must have. Nothing when the issue is about a field that may be missing. */
function lacking(reply: z.core.$ZodType, issue: Issue): PropertyKey[][] {
	let at = reply;
	for (const key of issue.path) {
		if (at instanceof z.ZodNullable || at instanceof z.ZodOptional)
			at = at.unwrap();
		if (at instanceof z.ZodObject) at = at.shape[key as string];
		else if (at instanceof z.ZodArray) at = at.element;
		else if (at instanceof z.ZodRecord) at = at.valueType;
		else return [issue.path];
		if (!at) return [issue.path];
		if (z.safeParse(at, undefined).success) return [];
	}
	if (issue.code === 'invalid_union' && at instanceof z.ZodUnion) {
		// The reply is fine when it lacks nothing that one of the forms must have.
		const forms = issue.errors.map((errors, n) => {
			const form = at instanceof z.ZodUnion ? at.options[n] : undefined;
			return form ? errors.flatMap((e) => lacking(form, e)) : [issue.path];
		});
		if (forms.some((form) => form.length === 0)) return [];
	}
	return [issue.path];
}

/**
 * The required parts a reply lacks, by name and never by value. A field that
 * may be missing may also be odd, so one unusual deployment in a list doesn't
 * hide the others.
 */
export function missingParts(
	schema: z.ZodType,
	// `unknown` because this check is what decides whether the reply can be used.
	reply: unknown,
): string[] {
	const result = schema.safeParse(reply);
	if (result.success) return [];
	const names = result.error.issues
		.flatMap((issue) => lacking(schema, issue))
		.map(
			(path) =>
				path.filter((key) => typeof key !== 'number').join('.') ||
				'the reply itself',
		);
	return [...new Set(names)].slice(0, 5);
}
