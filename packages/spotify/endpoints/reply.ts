import { z } from 'zod';

type Issue = z.core.$ZodIssue;

/** Where a reply lacks something it must have. Nothing when the issue is about an optional field. */
function lacking(reply: z.core.$ZodType, issue: Issue): PropertyKey[][] {
	let at = reply;
	for (const key of issue.path) {
		while (at instanceof z.ZodOptional || at instanceof z.ZodNullable) {
			at = at.unwrap();
		}
		if (at instanceof z.ZodObject) at = at.shape[key as string];
		else if (at instanceof z.ZodArray) at = at.element;
		else return [issue.path];
		if (!at) return [issue.path];
		if (z.safeParse(at, undefined).success) return [];
	}
	return [issue.path];
}

// `unknown` in both because the reply isn't checked yet.
/** Whether the reply holds anything at the place an issue is about. */
function sent(value: unknown, issue: Issue): boolean {
	let at = value as Record<PropertyKey, unknown> | undefined;
	for (const key of issue.path) at = at?.[key] as typeof at;
	return at !== undefined;
}

/**
 * The required parts a reply has no usable value for, by name and never by
 * value. A field that may be missing may also be odd, so one album with an
 * unusual date doesn't hide the other albums.
 */
export function lacks(
	reply: z.ZodType,
	// `unknown` because this check is what decides whether the reply can be used.
	value: unknown,
	/** The caller asked for some fields only, so any other may be missing. */
	partly = false,
): string[] {
	const result = reply.safeParse(value);
	if (result.success) return [];
	const names = result.error.issues
		.filter((issue) => !partly || sent(value, issue))
		.flatMap((issue) => lacking(reply, issue))
		.map(
			(path) =>
				path.filter((key) => typeof key !== 'number').join('.') ||
				'the reply itself',
		);
	return [...new Set(names)].slice(0, 5);
}
