import { z } from 'zod';
import { CircleCIAPIError } from '../client';

/**
 * The API v3 entities this plugin reads, as CircleCI documents them
 * (https://circleci.com/fullopenapi.json), and the mapping back to the shapes
 * these operations returned while they ran on GraphQL.
 *
 * v3 nests every field under `attributes` and uses snake_case. Callers built
 * on the older flat camelCase shape (`isPrivate`, `createdAt`, `pageInfo`), so
 * the operations keep returning it.
 */

const Entity = <T extends z.ZodRawShape>(attributes: T) =>
	z.object({ id: z.string(), attributes: z.object(attributes) });

const OrbVersionRef = Entity({ version: z.string() });

export const OrbPackageEntity = Entity({
	name: z.string(),
	is_private: z.boolean(),
}).extend({
	/** Newest version first. Absent on an orb with nothing published. */
	references: z
		.object({ orb_versions: z.array(OrbVersionRef).nullish() })
		.nullish(),
});
export type OrbPackageEntity = z.infer<typeof OrbPackageEntity>;

export const OrbVersionEntity = Entity({
	version: z.string(),
	/** Sent only when the request asks for `include=source`. */
	source: z.string().nullish(),
});

export const OrbCategoryEntity = Entity({ name: z.string() });

export const OrganizationEntity = Entity({ name: z.string() });

/**
 * Only the id is required. A create that landed must return it even if
 * CircleCI leaves the rest out, or the caller has a context it can't find.
 */
export const ContextEntity = z.object({
	id: z.string(),
	attributes: z
		.object({
			name: z.string().nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
});

/** Has no `id`: validating is not scoped to an existing orb. */
export const OrbValidationEntity = z.object({
	attributes: z.object({
		is_valid: z.boolean(),
		/** Left out when the YAML is valid. */
		errors: z.array(z.string()).nullish(),
	}),
});

/**
 * Reads a v3 payload against its schema, or throws. The message names the
 * fields that did not fit, never their values: a payload can hold private orb
 * source or context names.
 */
export function parseV3<Schema extends z.ZodType>(
	schema: Schema,
	payload: unknown,
	what: string,
): z.infer<Schema> {
	const parsed = schema.safeParse(payload);
	if (parsed.success) return parsed.data;
	const fields = parsed.error.issues
		.map((issue) => issue.path.join('.') || '(root)')
		.join(', ');
	throw new CircleCIAPIError(
		`CircleCI returned ${what} in a shape this plugin does not recognise: ${fields}`,
	);
}

/**
 * v3 leaves `page` out of the last page, so a missing `next` is the end of the
 * list. `endCursor` goes back as the next call's `after`.
 */
export function toPageInfo(page: { next?: string | null } | undefined): {
	hasNextPage: boolean;
	endCursor: string | null;
} {
	const endCursor = page?.next || null;
	return { hasNextPage: endCursor !== null, endCursor };
}
