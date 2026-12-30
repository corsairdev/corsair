import { z } from 'zod';

type Issue = z.core.$ZodIssue;

/** Where a reply lacks something it must have. Nothing when the issue is about an optional field. */
function lacking(reply: z.core.$ZodType, issue: Issue): PropertyKey[][] {
	let at = reply;
	for (const key of issue.path) {
		// Nothing under an optional field can refuse the reply either.
		if (at instanceof z.ZodOptional || at instanceof z.ZodNullable)
			at = at.unwrap();
		if (at instanceof z.ZodObject) at = at.shape[key as string];
		else if (at instanceof z.ZodArray) at = at.element;
		else return [issue.path];
		if (!at) return [issue.path];
		// `data` is optional in Manychat's spec, but it is what was asked for.
		if (key !== 'data' && z.safeParse(at, undefined).success) return [];
	}
	return [issue.path];
}

/**
 * The required parts a reply lacks, by name and never by value. Manychat's
 * replies don't always follow its spec. A field that may be missing may also
 * be odd, so an unusual category doesn't hide the page.
 */
export function refusals(
	reply: z.ZodType,
	// `unknown` because this check is what decides whether the reply can be used.
	value: unknown,
): string[] {
	const result = reply.safeParse(value);
	if (result.success) return [];
	const names = result.error.issues
		.flatMap((issue) => lacking(reply, issue))
		.map(
			(path) =>
				path.filter((key) => typeof key !== 'number').join('.') ||
				'the reply itself',
		);
	return [...new Set(names)].slice(0, 5);
}
