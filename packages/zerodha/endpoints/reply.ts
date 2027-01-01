import { z } from 'zod';

/** Where a reply lacks something it must have. Nothing when the issue is about a field that may be missing. */
function lacking(
	schema: z.core.$ZodType,
	{ path }: z.core.$ZodIssue,
): PropertyKey[][] {
	let at = schema;
	for (const key of path) {
		if (at instanceof z.ZodNullable || at instanceof z.ZodOptional)
			at = at.unwrap();
		if (at instanceof z.ZodObject) at = at.shape[key as string];
		else if (at instanceof z.ZodArray) at = at.element;
		else if (at instanceof z.ZodRecord) at = at.valueType;
		else return [path];
		if (!at) return [path];
		if (z.safeParse(at, undefined).success) return [];
	}
	return [path];
}

/**
 * The required parts a reply lacks, by name and never by value. A field that may
 * be missing may also be in another form, so one odd holding doesn't hide the rest.
 */
export function refusals(
	schema: z.ZodType,
	// unknown: this check decides whether the reply can be used.
	reply: unknown,
): string[] {
	const result = schema.safeParse(reply);
	if (result.success) return [];
	const names = result.error.issues
		.flatMap((issue) => lacking(schema, issue))
		.map((path) => path.filter((key) => typeof key !== 'number').join('.'));
	return [...new Set(names)].slice(0, 5);
}
