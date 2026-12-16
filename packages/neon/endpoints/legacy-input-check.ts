import type { NeonBoundEndpoints } from '../index';

/**
 * Compile-time check that callers written before the generated catalog still
 * type-check: the old `body` / `query` wrappers beside the flat fields. The
 * package typecheck (tsc over endpoints/) fails if either shape stops being
 * accepted; tests are outside that program, so the check lives here.
 */
// Only the input is read here: the return type differs per endpoint, so the
// pattern matches any (`unknown`) and never uses it.
type Input<
	G extends keyof NeonBoundEndpoints,
	N extends keyof NeonBoundEndpoints[G],
> = NeonBoundEndpoints[G][N] extends (
	input: infer I,
	...rest: never[]
) => unknown
	? I
	: never;

export const neonInputShapeExamples = {
	flat: {
		project_id: 'p',
		branch_id: 'b',
		database: { name: 'app', owner_name: 'app_owner' },
	} satisfies Input<'databases', 'createProjectBranchDatabase'>,
	legacyBody: {
		project_id: 'p',
		branch_id: 'b',
		body: { database: { name: 'app', owner_name: 'app_owner' } },
	} satisfies Input<'databases', 'createProjectBranchDatabase'>,
	legacyQuery: { query: { limit: 3 } } satisfies Input<
		'projects',
		'listProjects'
	>,
};
