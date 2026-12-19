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
const completeness = {
	truncated: z.boolean().optional(),
	truncationReason: z.string().nullish(),
};
export const bases = z.object({
	...completeness,
	...counts,
	repositories: z.array(z.object(identity)),
	contentGuidance: z.string().optional(),
});
export const contents = z.object({
	...completeness,
	...counts,
	...identity,
	indexPresent: z.boolean(),
	documentPaths: z.array(text),
	contentGuidance: z.string().optional(),
});
export const document = z.object({
	...completeness,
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
	...completeness,
	documentsFailed: z.int().nonnegative().optional(),
	sectionsFailed: z.int().nonnegative().optional(),
	contentTruncated: z.boolean().optional(),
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

const commit = text.regex(/^[0-9a-f]{7,40}$/);
const target = {
	repositoryId: text,
	tier: z.enum(['BASE', 'PLUS', 'APEX', 'AUTO']).optional(),
	instructions: text.max(2000).optional(),
};
const branches = { sourceBranch: text.max(255), targetBranch: text.max(255) };
export const createReview = z.discriminatedUnion('changeType', [
	z.strictObject({
		...target,
		changeType: z.literal('MERGE_REQUEST'),
		mergeRequestKey: text.max(255),
		post: z.boolean().default(false),
	}),
	z.strictObject({
		...target,
		...branches,
		changeType: z.literal('COMMITS'),
		baseCommitKey: commit,
		headCommitKey: commit,
	}),
	z.strictObject({
		...target,
		...branches,
		changeType: z.literal('DIFF'),
		commitKeys: z.array(commit).min(1).max(500),
		diff: text.refine((v) => Buffer.byteLength(v) <= 3000000),
	}),
]);
export const findings = z
	.strictObject({
		...page,
		reviewId: text.optional(),
		customRuleId: text.optional(),
		repositoryId,
		mergeRequestKey: text.max(255).optional(),
	})
	.refine(
		(v) =>
			Boolean(v.repositoryId) === Boolean(v.mergeRequestKey) &&
			(v.reviewId
				? !v.customRuleId && !v.mergeRequestKey
				: !!(v.customRuleId || v.mergeRequestKey)),
	);
export const findingPage = z.object({
	items: z.array(
		z.object({
			id: text,
			reviewId: text.nullable(),
			filePath: z.string().nullable(),
			lineStart: z.int().nullable(),
			lineEnd: z.int().nullable(),
			title: z.string().nullable(),
			body: z.string(),
			severity: z.enum(['P0', 'P1', 'P2']).nullable(),
		}),
	),
	nextCursor: cursor,
});
export const settingsUpdate = z
	.strictObject({
		repositoryId: text,
		reviewDrafts: z.boolean().nullish(),
		strictness: z.int().min(1).max(3).nullish(),
		statusCheck: z.boolean().nullish(),
		requiredConfidenceScore: z.int().min(0).max(5).nullish(),
	})
	.refine((v) =>
		Object.entries(v).some(
			([key, value]) => key !== 'repositoryId' && value !== undefined,
		),
	);
const lifecycle = z.enum(['ACTIVE', 'INACTIVE', 'SUGGESTED', 'IGNORED']);
const ruleBody = z
	.string()
	.trim()
	.min(1)
	.refine((v) => Buffer.byteLength(v) <= 102400);
const scopes = z
	.record(z.string(), z.json())
	.refine((v) => Buffer.byteLength(JSON.stringify(v)) <= 16384);
export const createRule = z.strictObject({
	body: ruleBody,
	status: z.enum(['ACTIVE', 'INACTIVE', 'SUGGESTED']).default('INACTIVE'),
	namespaceId: text.optional(),
	scopes: scopes.optional(),
});
export const updateRule = id
	.extend({
		body: ruleBody.optional(),
		status: z.enum(['ACTIVE', 'INACTIVE', 'IGNORED']).optional(),
		namespaceId: text.nullish(),
		scopes: scopes.nullish(),
	})
	.refine((v) =>
		Object.entries(v).some(
			([key, value]) => key !== 'id' && value !== undefined,
		),
	);
export const listRules = z.strictObject({
	...page,
	status: z.array(lifecycle).min(1).optional(),
	type: z.enum(['CUSTOM_INSTRUCTION', 'PATTERN']).optional(),
	greptileGenerated: z.boolean().optional(),
	search: text.optional(),
	namespaceId: text.optional(),
	parentId: text.optional(),
});
export const rule = z.object({
	id: text,
	organizationId: text,
	body: z.string().nullable(),
	status: lifecycle,
	// The API returns provider-specific scope maps whose keys vary by rule type.
	scopes: z.record(z.string(), z.unknown()),
	greptileGenerated: z.boolean(),
	enforced: z.boolean(),
	createdAt: text,
	updatedAt: text,
	childCount: z.int(),
});
export const rulesPage = z.object({ items: z.array(rule), nextCursor: cursor });
