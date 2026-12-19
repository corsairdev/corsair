import { z } from 'zod';

const text = z.string().min(1);
export const id = z.strictObject({
	id: text.regex(/^(?!\.{1,2}$)[^/\\?#%\x00-\x1f]+$/),
});
const page = {
	pageSize: z.int().min(1).max(100).optional(),
	cursor: text.max(64).optional(),
};
const name = text.max(2048).optional();
const remoteUrl = text.max(2048).optional();
const repositoryId = text.optional();
const status = z.enum([
	'PENDING',
	'REVIEWING_FILES',
	'GENERATING_SUMMARY',
	'COMPLETED',
	'FAILED',
	'SKIPPED',
]);
const level = z.enum(['ORGANIZATION', 'TEAM', 'REPOSITORY']);
export const filter = z
	.strictObject({
		...page,
		repositoryId,
		remoteUrl,
		mergeRequestKey: text.max(255).optional(),
		status: status.optional(),
	})
	.refine((v) => !v.mergeRequestKey || !!v.repositoryId || !!v.remoteUrl);
export const repositories = z.strictObject({ ...page, remoteUrl, name });
export const namespaces = z.strictObject({
	...page,
	name,
	type: z.array(level).min(1).optional(),
});
export const scope = z.strictObject({ repositoryId });
export const account = z.object({
	id: text.nullable(),
	organizations: z.array(
		z.object({
			organization: z.object({ id: text, name: z.string(), slug: z.string() }),
			role: text,
		}),
	),
});
const namespace = z.object({
	id: text,
	type: level,
	name: z.string(),
	parentId: text.nullish(),
	repositoryId: text.nullish(),
});
export const repository = z.object({
	id: text,
	name: text,
	scm: text,
	createdAt: text,
	updatedAt: text,
});
// Deliberately omit free text, findings, identities and links from review and settings responses.
export const review = z.object({
	id: text,
	organizationId: text,
	repositoryId: text.nullable(),
	status,
	changeType: text,
	mergeRequestKey: text.nullish(),
	sourceBranch: z.string().nullish(),
	targetBranch: z.string().nullish(),
	headCommitKey: z.string().nullish(),
	tier: text.nullish(),
	createdAt: text,
	updatedAt: text,
	completedAt: text.nullish(),
	result: z
		.object({
			confidenceScore: z.number().nullable(),
			autoApprovalStatus: text.nullish(),
		})
		.nullish(),
});
export const settings = z.object({
	namespace,
	settings: z.object({
		enabled: z.boolean().nullable(),
		autoReview: z.array(text).nullish(),
		reviewDrafts: z.boolean().nullish(),
		defaultTier: text.nullish(),
		strictness: z.int().nullish(),
		statusCheck: z.boolean().nullish(),
		requiredConfidenceScore: z.number().nullish(),
	}),
});
const cursor = z.string().nullable();
export const reviewPage = z.object({
	items: z.array(review),
	nextCursor: cursor,
});
export const repositoryPage = z.object({
	items: z.array(repository),
	nextCursor: cursor,
});
export const namespacePage = z.object({
	items: z.array(namespace),
	nextCursor: cursor,
});
const namespaceId = text.max(128);
const offset = {
	limit: z.int().positive().max(100).optional(),
	offset: z.int().nonnegative().optional(),
};
export const list = z.strictObject(offset);
export const docs = z.strictObject({ namespaceId, ...offset });
export const path = z.strictObject({
	namespaceId,
	path: text
		.max(512)
		.regex(
			/^(?:index\.md|docs\/(?!.*(?:^|\/)\.{1,2}\/)(?!\.{1,2}\/)[^\\?#%\x00-\x1f]+\.md)$/,
		),
});
export const question = z.strictObject({
	namespaceId,
	query: z.string().trim().min(2).max(200),
	limit: z.int().positive().max(50).optional(),
});
const counts = {
	total: z.int().nonnegative(),
	returned: z.int().nonnegative(),
};
const identity = { namespaceId: text, repoName: text };
const caution = { untrustedContent: z.literal(true), notice: text };
export const bases = z.object({
	...counts,
	repositories: z.array(z.object(identity)),
	contentGuidance: z.string().optional(),
});
export const contents = z.object({
	...counts,
	...identity,
	indexPresent: z.boolean(),
	documentPaths: z.array(text),
	contentGuidance: z.string().optional(),
});
export const document = z.object({
	...caution,
	document: z.object({
		...identity,
		path: text,
		section: text,
		versionId: text,
		characterCount: z.int(),
		content: z.string(),
	}),
});
export const answers = z.object({
	...caution,
	...counts,
	...identity,
	query: text,
	documentsScanned: z.int(),
	results: z.array(
		z.object({
			path: text,
			section: text,
			moreMatches: z.boolean(),
			matches: z.array(z.object({ lineNumber: z.int(), snippet: z.string() })),
		}),
	),
});
