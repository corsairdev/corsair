import { z } from 'zod';

export const RecordSchema = z.object({
	id: z.string().min(1),
});

export const RecordsResultSchema = z.object({
	records: z.array(RecordSchema),
});
export type RecordsResult = z.infer<typeof RecordsResultSchema>;

export const GistsListInput = z.object({
	per_page: z.number().int().nonnegative().optional(),
	page: z.number().int().nonnegative().optional(),
});

export const GistsListPublicInput = z.object({
	per_page: z.number().int().nonnegative().optional(),
	page: z.number().int().nonnegative().optional(),
});

export const GistsListStarredInput = z.object({
	per_page: z.number().int().nonnegative().optional(),
	page: z.number().int().nonnegative().optional(),
});

export const GistsListForUserInput = z.object({
	username: z.string().min(1),
	per_page: z.number().int().nonnegative().optional(),
	page: z.number().int().nonnegative().optional(),
});

export const GistsGetInput = z.object({
	gist_id: z.string().min(1),
});

export const GistsGetRevisionInput = z.object({
	gist_id: z.string().min(1),
	sha: z.string().min(1),
});

export const GistsCreateInput = z.object({
	body: z.record(z.string(), z.unknown()).optional(),
});

export const GistsUpdateInput = z.object({
	gist_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const GistsDeleteInput = z.object({
	gist_id: z.string().min(1),
});

export const GistsListCommitsInput = z.object({
	gist_id: z.string().min(1),
	per_page: z.number().int().nonnegative().optional(),
	page: z.number().int().nonnegative().optional(),
});

export const GistsForkInput = z.object({
	gist_id: z.string().min(1),
});

export const GistsListForksInput = z.object({
	gist_id: z.string().min(1),
	per_page: z.number().int().nonnegative().optional(),
	page: z.number().int().nonnegative().optional(),
});

export const GistsCheckStarInput = z.object({
	gist_id: z.string().min(1),
});

export const GistsStarInput = z.object({
	gist_id: z.string().min(1),
});

export const GistsUnstarInput = z.object({
	gist_id: z.string().min(1),
});

export const CommentsListInput = z.object({
	gist_id: z.string().min(1),
	per_page: z.number().int().nonnegative().optional(),
	page: z.number().int().nonnegative().optional(),
});

export const CommentsCreateInput = z.object({
	gist_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const CommentsGetInput = z.object({
	gist_id: z.string().min(1),
	comment_id: z.string().min(1),
});

export const CommentsUpdateInput = z.object({
	gist_id: z.string().min(1),
	comment_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const CommentsDeleteInput = z.object({
	gist_id: z.string().min(1),
	comment_id: z.string().min(1),
});

export const EndpointInputSchemas = {
	'gists.list': GistsListInput,
	'gists.listPublic': GistsListPublicInput,
	'gists.listStarred': GistsListStarredInput,
	'gists.listForUser': GistsListForUserInput,
	'gists.get': GistsGetInput,
	'gists.getRevision': GistsGetRevisionInput,
	'gists.create': GistsCreateInput,
	'gists.update': GistsUpdateInput,
	'gists.delete': GistsDeleteInput,
	'gists.listCommits': GistsListCommitsInput,
	'gists.fork': GistsForkInput,
	'gists.listForks': GistsListForksInput,
	'gists.checkStar': GistsCheckStarInput,
	'gists.star': GistsStarInput,
	'gists.unstar': GistsUnstarInput,
	'comments.list': CommentsListInput,
	'comments.create': CommentsCreateInput,
	'comments.get': CommentsGetInput,
	'comments.update': CommentsUpdateInput,
	'comments.delete': CommentsDeleteInput,
} as const;

export const EndpointOutputSchemas = {
	'gists.list': RecordsResultSchema,
	'gists.listPublic': RecordsResultSchema,
	'gists.listStarred': RecordsResultSchema,
	'gists.listForUser': RecordsResultSchema,
	'gists.get': RecordsResultSchema,
	'gists.getRevision': RecordsResultSchema,
	'gists.create': RecordsResultSchema,
	'gists.update': RecordsResultSchema,
	'gists.delete': RecordsResultSchema,
	'gists.listCommits': RecordsResultSchema,
	'gists.fork': RecordsResultSchema,
	'gists.listForks': RecordsResultSchema,
	'gists.checkStar': RecordsResultSchema,
	'gists.star': RecordsResultSchema,
	'gists.unstar': RecordsResultSchema,
	'comments.list': RecordsResultSchema,
	'comments.create': RecordsResultSchema,
	'comments.get': RecordsResultSchema,
	'comments.update': RecordsResultSchema,
	'comments.delete': RecordsResultSchema,
} as const;
