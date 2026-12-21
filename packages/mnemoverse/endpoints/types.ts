import { z } from 'zod';

// Request and response shapes from the Mnemoverse REST reference,
// https://mnemoverse.com/docs/api/reference (read 2026-12-10).

// The API counts text limits in Unicode code points, not UTF-16 units, so an
// emoji is one character there and two for String.length.
function text(min: number, max: number) {
	return z
		.string()
		.refine((value) => [...value].length >= min, {
			message: `must be at least ${min} character${min === 1 ? '' : 's'}`,
		})
		.refine((value) => [...value].length <= max, {
			message: `must be at most ${max} characters`,
		});
}

const AtomId = z.guid();

// Free-form JSON the caller attached to a memory.
const Metadata = z.record(z.string(), z.unknown());

// ── memory.write ──────────────────────────────────────────────────────────

const WriteItem = z.strictObject({
	content: text(1, 10_000).describe(
		'The fact, lesson or decision to remember (1 to 10,000 characters).',
	),
	concepts: z
		.array(z.string())
		.max(256)
		.optional()
		.describe(
			'Key concepts for this memory. Concepts stored together are linked.',
		),
	domain: text(1, 100)
		.optional()
		.describe(
			'Namespace such as `general`, `user:alice` or `project:billing`. Defaults to `general`.',
		),
	metadata: Metadata.optional().describe(
		'Arbitrary key-value data, at most 65,536 bytes as UTF-8 JSON.',
	),
	fingerprint: text(1, 512)
		.optional()
		.describe('Optional exact-match fingerprint for episodic recall.'),
	external_ref: z
		.string()
		.min(1)
		.refine((value) => !value.startsWith('secret:'), {
			message: "may not start with 'secret:', which the API reserves",
		})
		.optional()
		.describe(
			'Your own unique reference for this memory, so a repeated write can be recognised.',
		),
	occurred_at: z
		.string()
		.min(1)
		.optional()
		.describe(
			'When the remembered thing happened, ISO 8601. A value without an offset is read as UTC.',
		),
});

const MemoryWriteInputSchema = WriteItem.extend({
	supersedes: z
		.array(AtomId)
		.max(32)
		.optional()
		.describe(
			'IDs of earlier memories this write corrects. They stay readable and gain `superseded_by`.',
		),
});

const MemoryWriteResponseSchema = z.object({
	stored: z
		.boolean()
		.describe('false when the write was refused; nothing was stored.'),
	atom_id: AtomId.nullable().describe(
		'ID of the stored memory, null when refused.',
	),
	importance: z
		.number()
		.describe(
			'Novelty from 0 to 1: how different the write is from the nearest memory in its domain.',
		),
	reason: z
		.string()
		.describe(
			'Why it was stored or refused, for a person. Compare only with `exact_duplicate`.',
		),
	duplicate_of: AtomId.nullable().describe(
		'With `exact_duplicate`, the stored memory this write repeats.',
	),
	superseded: z.array(AtomId).describe('IDs this write marked as superseded.'),
});

// ── memory.writeBatch ─────────────────────────────────────────────────────

const MemoryWriteBatchInputSchema = z.strictObject({
	items: z
		.array(WriteItem)
		.min(1)
		.max(500)
		.describe(
			'Memories to store, 1 to 500. `supersedes` is not accepted in a batch.',
		),
	idempotency_key: text(1, 240)
		.optional()
		.describe(
			'Sent as the Idempotency-Key header. For 24 hours a retry with the same key gets the first answer back instead of writing the batch twice.',
		),
});

const MemoryWriteBatchResponseSchema = z.object({
	total_count: z.number().int(),
	stored_count: z
		.number()
		.int()
		.describe('Items that passed the novelty check and were stored.'),
	results: z.array(
		z.object({
			index: z.number().int(),
			stored: z.boolean(),
			atom_id: AtomId.nullable(),
			importance: z.number(),
			reason: z.string(),
			error: z.string().nullable(),
			duplicate_of: AtomId.nullish(),
		}),
	),
});

// ── memory.read ───────────────────────────────────────────────────────────

const Provenance = z.object({
	principal: z.string().nullish(),
	agent: z.string().nullish(),
	agent_name: z.string().nullish(),
	client_env: z.string().nullish(),
	is_external: z.boolean().optional(),
});

// The API omits provenance, created_at, occurred_at, supersedes and
// superseded_by when there is nothing to report. Null is accepted too.
const MemoryItem = z.object({
	atom_id: AtomId,
	content: z.string(),
	relevance: z
		.number()
		.describe('Final score: the ranking score adjusted by valence.'),
	similarity: z.number().describe('Raw cosine similarity to the query.'),
	valence: z.number().describe('From -1 to 1, moved by feedback ratings.'),
	importance: z.number().describe('Novelty from 0 to 1, set at write time.'),
	source: z
		.string()
		.describe(
			'Which stage found it, such as `semantic`, `concept_scoped` or `hebbian_retrieval`.',
		),
	concepts: z.array(z.string()),
	domain: z.string(),
	metadata: Metadata,
	provenance: Provenance.nullish(),
	created_at: z.string().nullish(),
	occurred_at: z.string().nullish(),
	supersedes: z.array(AtomId).optional(),
	superseded_by: AtomId.nullish(),
});

const MemoryReadInputSchema = z.strictObject({
	query: text(1, 5_000).describe('What to look for, in natural language.'),
	top_k: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe(
			'Requested number of results, default 10. Association expansion can return more.',
		),
	domain: z
		.string()
		.optional()
		.describe('Search one domain. Omit it to search all of your own domains.'),
	min_relevance: z
		.number()
		.min(0)
		.max(1)
		.optional()
		.describe('Minimum relevance, default 0.3.'),
	include_associations: z
		.boolean()
		.optional()
		.describe('Expand through learned concept associations, default true.'),
	include_history: z
		.boolean()
		.optional()
		.describe('Also return superseded revisions, default false.'),
	diversity: z
		.number()
		.min(0)
		.max(1)
		.optional()
		.describe(
			'0 to 1. Above 0, near-copies give their slot to the next distinct memory.',
		),
	concepts: z
		.array(z.string())
		.optional()
		.describe('Concept hints to bias the search.'),
	order_by: z
		.enum(['relevance', 'recency'])
		.optional()
		.describe('`relevance` (default) or `recency`, newest first.'),
	since: z
		.string()
		.optional()
		.describe('Only memories at or after this ISO 8601 instant.'),
	until: z
		.string()
		.optional()
		.describe('Only memories at or before this ISO 8601 instant.'),
	author_principal: z
		.string()
		.optional()
		.describe('Only memories written by this principal.'),
	author_agent: z
		.string()
		.optional()
		.describe('Only memories written by this agent id.'),
	author_client_env: z
		.string()
		.optional()
		.describe(
			'Only memories written from this client: cursor, claude, chatgpt, chat, api or unknown.',
		),
	author_is_external: z
		.boolean()
		.optional()
		.describe(
			'true for memories by authors outside the organization, false for the others.',
		),
});

const MemoryReadResponseSchema = z.object({
	items: z.array(MemoryItem),
	episodic_hit: z
		.boolean()
		.describe('true when a fingerprint matched exactly.'),
	query_concepts: z
		.array(z.string())
		.describe('Concepts taken from the query. Pass them to `memory.feedback`.'),
	expanded_concepts: z
		.array(z.string())
		.describe('Concepts after expansion through associations.'),
	search_time_ms: z.number(),
});

// ── memory.recent ─────────────────────────────────────────────────────────

const RecentItem = z.object({
	atom_id: AtomId,
	content: z.string(),
	domain: z.string(),
	created_at: z.string(),
	occurred_at: z.string().nullish(),
	concepts: z.array(z.string()),
	provenance: Provenance.nullish(),
	supersedes: z.array(AtomId).optional(),
	superseded_by: AtomId.nullish(),
});

const MemoryRecentInputSchema = z.strictObject({
	domain: z
		.string()
		.optional()
		.describe(
			'List one domain, or a room as `xroom:<room_id>`. Omit it for all of your own domains.',
		),
	since: z
		.string()
		.optional()
		.describe('Only memories at or after this ISO 8601 instant.'),
	until: z
		.string()
		.optional()
		.describe('Only memories at or before this ISO 8601 instant.'),
	exclude_author: z
		.string()
		.optional()
		.describe('Leave out memories written by this author principal.'),
	include_history: z
		.boolean()
		.optional()
		.describe('Also list superseded revisions, default false.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Page size, 1 to 100, default 20.'),
	cursor: z
		.string()
		.min(1)
		.max(512)
		.optional()
		.describe('`next_cursor` from the previous page.'),
});

const MemoryRecentResponseSchema = z.object({
	items: z.array(RecentItem),
	next_cursor: z
		.string()
		.nullable()
		.describe('Pass back as `cursor` for the next page; null at the end.'),
});

// ── memory.feedback ───────────────────────────────────────────────────────

const MemoryFeedbackInputSchema = z.strictObject({
	atom_ids: z.array(AtomId).min(1).describe('IDs of the memories being rated.'),
	outcome: z
		.number()
		.min(-1)
		.max(1)
		.describe('-1 when the memories misled, 1 when they helped.'),
	concepts: z.array(z.string()).optional().describe('Concepts to reinforce.'),
	query_concepts: z
		.array(z.string())
		.optional()
		.describe(
			'`query_concepts` from the read that returned these memories; links them to the rated memories.',
		),
	domain: z
		.string()
		.optional()
		.describe('Domain for the feedback, default `general`.'),
});

const MemoryFeedbackResponseSchema = z.object({
	updated_count: z.number().int(),
	feedback_time_ms: z
		.number()
		.nullish()
		.describe('Server time spent on the feedback update, in milliseconds.'),
	avg_valence: z
		.number()
		.describe(
			'Average valence of the rated memories after the update; 0 while it is applied in the background.',
		),
	coactivation_edges: z
		.number()
		.int()
		.describe(
			'Association links created or updated; 0 while the update is applied in the background.',
		),
});

// ── memory.stats ──────────────────────────────────────────────────────────

const MemoryStatsInputSchema = z.strictObject({});

const MemoryStatsResponseSchema = z.object({
	total_atoms: z
		.number()
		.int()
		.describe(
			'Memories stored, replaced revisions included. The plan atom limit counts this number.',
		),
	episodes: z.number().int(),
	prototypes: z.number().int(),
	singletons: z.number().int(),
	hebbian_edges: z.number().int(),
	episodic_fingerprints: z.number().int(),
	domains: z.array(z.string()).describe('Domains that hold memories.'),
	avg_valence: z.number(),
	avg_importance: z.number(),
});

export type MemoryWriteInput = z.infer<typeof MemoryWriteInputSchema>;
export type MemoryWriteResponse = z.infer<typeof MemoryWriteResponseSchema>;
export type MemoryWriteBatchInput = z.infer<typeof MemoryWriteBatchInputSchema>;
export type MemoryWriteBatchResponse = z.infer<
	typeof MemoryWriteBatchResponseSchema
>;
export type MemoryReadInput = z.infer<typeof MemoryReadInputSchema>;
export type MemoryReadResponse = z.infer<typeof MemoryReadResponseSchema>;
export type MemoryRecentInput = z.infer<typeof MemoryRecentInputSchema>;
export type MemoryRecentResponse = z.infer<typeof MemoryRecentResponseSchema>;
export type MemoryFeedbackInput = z.infer<typeof MemoryFeedbackInputSchema>;
export type MemoryFeedbackResponse = z.infer<
	typeof MemoryFeedbackResponseSchema
>;
export type MemoryStatsInput = z.infer<typeof MemoryStatsInputSchema>;
export type MemoryStatsResponse = z.infer<typeof MemoryStatsResponseSchema>;

export type MnemoverseEndpointInputs = {
	memoryWrite: MemoryWriteInput;
	memoryWriteBatch: MemoryWriteBatchInput;
	memoryRead: MemoryReadInput;
	memoryRecent: MemoryRecentInput;
	memoryFeedback: MemoryFeedbackInput;
	memoryStats: MemoryStatsInput;
};

export type MnemoverseEndpointOutputs = {
	memoryWrite: MemoryWriteResponse;
	memoryWriteBatch: MemoryWriteBatchResponse;
	memoryRead: MemoryReadResponse;
	memoryRecent: MemoryRecentResponse;
	memoryFeedback: MemoryFeedbackResponse;
	memoryStats: MemoryStatsResponse;
};

export const MnemoverseEndpointInputSchemas = {
	memoryWrite: MemoryWriteInputSchema,
	memoryWriteBatch: MemoryWriteBatchInputSchema,
	memoryRead: MemoryReadInputSchema,
	memoryRecent: MemoryRecentInputSchema,
	memoryFeedback: MemoryFeedbackInputSchema,
	memoryStats: MemoryStatsInputSchema,
} as const;

export const MnemoverseEndpointOutputSchemas = {
	memoryWrite: MemoryWriteResponseSchema,
	memoryWriteBatch: MemoryWriteBatchResponseSchema,
	memoryRead: MemoryReadResponseSchema,
	memoryRecent: MemoryRecentResponseSchema,
	memoryFeedback: MemoryFeedbackResponseSchema,
	memoryStats: MemoryStatsResponseSchema,
} as const;
