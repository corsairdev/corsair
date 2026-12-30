import { z } from 'zod';

/** Whether everything on the way to this place has to be there. */
function required(reply: z.ZodType, path: PropertyKey[]): boolean {
	let at: unknown = reply;
	for (const key of path) {
		if (at instanceof z.ZodObject) at = at.shape[key as string];
		else if (at instanceof z.ZodArray) at = at.element;
		else return true;
		if (at instanceof z.ZodType && at.safeParse(undefined).success)
			return false;
	}
	return true;
}

/**
 * The required parts a reply lacks, by name and never by value. Housecall Pro's
 * replies don't always follow its docs. A field that may be missing may also be
 * odd, so one job with an unusual address doesn't hide the other jobs.
 */
export function refusals(reply: z.ZodType, value: unknown): string[] {
	const result = reply.safeParse(value);
	if (result.success) return [];
	const names = result.error.issues
		.filter((issue) => required(reply, issue.path))
		.map(
			(issue) =>
				issue.path.filter((key) => typeof key !== 'number').join('.') ||
				'the reply itself',
		);
	return [...new Set(names)].slice(0, 5);
}
