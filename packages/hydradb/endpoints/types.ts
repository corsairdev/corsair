import { z } from 'zod';

// Inputs use HydraDB's own v2 parameter names. Outputs are `.loose()` and
// their documented fields nullish, so a field HydraDB adds or omits cannot
// fail a call that has already happened. Deprecated v1 aliases (tenant_id,
// sub_tenant_id, sub_tenant_ids, additional_context,
// follow_forceful_relations, query_forceful_relations) are never exposed on
// inputs; on outputs `.loose()` passes them through without modeling them.
// Field reference: /tmp/hydradb-openapi.json (v2).

const DatabaseNameSchema = z
	.string()
	.min(1)
	.describe('Database identifier, for example acme_corp.');

const CollectionNameSchema = z
	.string()
	.min(1)
	.describe(
		'Collection to read or write. Omit it to use the database default collection.',
	);

// Split: knowledge or memory; all reads knowledge only. Unified: omit or use
// unified; split values are ignored with type_ignored_on_unified.
const CorpusTypeSchema = z
	.enum(['knowledge', 'memory', 'unified', 'all'])
	.optional()
	.describe(
		'Split databases: `knowledge` or `memory`, `all` reads knowledge only. Unified databases: omit it or use `unified`.',
	);

const AclSchema = z
	.array(z.string().min(1))
	.optional()
	.describe(
		'Principals to answer as, for example emails or `user_email:`, `group:` or `domain:` principals. Omit it for no access scoping.',
	);

// ── databases.list ────────────────────────────────────────────────────────

const DatabasesListInputSchema = z.object({});

export type DatabasesListInput = z.input<typeof DatabasesListInputSchema>;

const DatabaseDetailSchema = z
	.object({
		database: z.string().nullish(),
		type: z.enum(['split', 'unified']).nullish(),
	})
	.loose();

const FailedDatabaseSchema = z
	.object({
		database: z.string().nullish(),
		error: z.string().nullish(),
	})
	.loose();

const DatabasesListResponseSchema = z
	.object({
		databases: z.array(z.string()),
		details: z.array(DatabaseDetailSchema).nullish(),
		failed_databases: z.array(FailedDatabaseSchema).nullish(),
		message: z.string().nullish(),
	})
	.loose();

export type DatabasesListResponse = z.infer<typeof DatabasesListResponseSchema>;

// ── databases.create ──────────────────────────────────────────────────────

// ARRAY cannot be declared on a new field: declare VARCHAR and store several
// values comma-joined instead. Kept in the enum because HydraDB's schema does.
export const HYDRADB_METADATA_DATA_TYPES = [
	'BOOL',
	'INT8',
	'INT16',
	'INT32',
	'INT64',
	'FLOAT',
	'DOUBLE',
	'VARCHAR',
	'JSON',
	'ARRAY',
] as const;

const MetadataFieldInputSchema = z.object({
	name: z
		.string()
		.min(1)
		.describe('Field name. Immutable after database creation.'),
	data_type: z
		.enum(HYDRADB_METADATA_DATA_TYPES)
		.describe('Data type of the metadata field, for example `VARCHAR`.'),
	max_length: z
		.number()
		.int()
		.positive()
		.optional()
		.describe('Maximum string length in bytes for VARCHAR fields.'),
	enable_match: z
		.boolean()
		.optional()
		.describe('Enable exact-match filtering on this field.'),
	enable_dense_embedding: z
		.boolean()
		.optional()
		.describe('Enable semantic (dense) embedding search on this field.'),
	enable_sparse_embedding: z
		.boolean()
		.optional()
		.describe('Enable BM25 (sparse) embedding search on this field.'),
});

export type HydraDbMetadataFieldInput = z.input<
	typeof MetadataFieldInputSchema
>;

const DatabasesCreateInputSchema = z.object({
	database: DatabaseNameSchema.describe('Name of the database to create.'),
	type: z
		.enum(['split', 'unified'])
		.optional()
		.describe(
			'`unified` for a single corpus or `split` for separate knowledge and memory corpora. Omit it to use the deployment default layout.',
		),
	embeddings_dimension: z
		.number()
		.int()
		.positive()
		.optional()
		.describe('Override for the embedding vector dimension. Default 1536.'),
	database_metadata_schema: z
		.array(MetadataFieldInputSchema)
		.optional()
		.describe(
			'Database-level metadata fields for exact-match filtering and semantic or BM25 search. Field names cannot change after creation.',
		),
	is_embeddings_tenant: z
		.boolean()
		.optional()
		.describe('Internal flag for embedding-only databases.'),
});

export type DatabasesCreateInput = z.input<typeof DatabasesCreateInputSchema>;

const DatabasesCreateResponseSchema = z
	.object({
		database: z.string(),
		status: z.string(),
		message: z.string().nullish(),
	})
	.loose();

export type DatabasesCreateResponse = z.infer<
	typeof DatabasesCreateResponseSchema
>;

// ── databases.remove (delete) ─────────────────────────────────────────────

const DatabasesRemoveInputSchema = z.object({
	database: DatabaseNameSchema.describe(
		'The database to delete, data included.',
	),
});

export type DatabasesRemoveInput = z.input<typeof DatabasesRemoveInputSchema>;

const DatabasesRemoveResponseSchema = z
	.object({
		database: z.string(),
		status: z.string(),
		message: z.string().nullish(),
	})
	.loose();

export type DatabasesRemoveResponse = z.infer<
	typeof DatabasesRemoveResponseSchema
>;

// ── databases.listCollections ─────────────────────────────────────────────

const DatabaseScopeInputSchema = z.object({
	database: DatabaseNameSchema,
});

const DatabasesListCollectionsInputSchema = DatabaseScopeInputSchema;

export type DatabasesListCollectionsInput = z.input<
	typeof DatabasesListCollectionsInputSchema
>;

const DatabasesListCollectionsResponseSchema = z
	.object({
		collections: z.array(z.string()),
		message: z.string().nullish(),
	})
	.loose();

export type DatabasesListCollectionsResponse = z.infer<
	typeof DatabasesListCollectionsResponseSchema
>;

// ── databases.removeCollection (deleteCollection) ─────────────────────────

const DatabasesRemoveCollectionInputSchema = z.object({
	database: DatabaseNameSchema.describe(
		'The database that holds the collection. The database itself is left intact.',
	),
	collection: CollectionNameSchema.describe(
		'The collection to delete, data included.',
	),
});

export type DatabasesRemoveCollectionInput = z.input<
	typeof DatabasesRemoveCollectionInputSchema
>;

const DatabasesRemoveCollectionResponseSchema = z
	.object({
		database: z.string().nullish(),
		collection: z.string().nullish(),
		status: z.string().nullish(),
		message: z.string().nullish(),
	})
	.loose();

export type DatabasesRemoveCollectionResponse = z.infer<
	typeof DatabasesRemoveCollectionResponseSchema
>;

// ── databases.stats ───────────────────────────────────────────────────────

const DatabasesStatsInputSchema = DatabaseScopeInputSchema;

export type DatabasesStatsInput = z.input<typeof DatabasesStatsInputSchema>;

const CollectionStatsSchema = z
	.object({
		row_count: z
			.number()
			.nullish()
			.describe(
				'Number of indexed chunks in this store across all collections of the database.',
			),
	})
	.loose();

const DatabasesStatsResponseSchema = z
	.object({
		database: z.string(),
		message: z.string().nullish(),
		knowledge_collection: CollectionStatsSchema.nullish(),
		memory_collection: CollectionStatsSchema.nullish(),
	})
	.loose();

export type DatabasesStatsResponse = z.infer<
	typeof DatabasesStatsResponseSchema
>;

// ── databases.status ──────────────────────────────────────────────────────

const DatabasesStatusInputSchema = DatabaseScopeInputSchema;

export type DatabasesStatusInput = z.input<typeof DatabasesStatusInputSchema>;

const VectorstoreStatusSchema = z
	.object({
		knowledge: z.boolean().nullish(),
		memories: z.boolean().nullish(),
	})
	.loose();

const InfraStatusSchema = z
	.object({
		graph_status: z.boolean().nullish(),
		scheduler_status: z.boolean().nullish(),
		ready_for_ingestion: z
			.boolean()
			.nullish()
			.describe(
				'True once the database can accept ingestion and queries. Creation is asynchronous: poll databases.status until this is true.',
			),
		vectorstore_status: VectorstoreStatusSchema.nullish(),
	})
	.loose();

const DatabasesStatusResponseSchema = z
	.object({
		database: z.string(),
		type: z.enum(['split', 'unified']).nullish(),
		message: z.string().nullish(),
		org_id: z.string().nullish(),
		infra: InfraStatusSchema.nullish(),
	})
	.loose();

export type DatabasesStatusResponse = z.infer<
	typeof DatabasesStatusResponseSchema
>;

// ── databases.getMetadataSchema / updateMetadataSchema ────────────────────

const MetadataFieldSchema = z
	.object({
		name: z.string().nullish(),
		data_type: z.enum(HYDRADB_METADATA_DATA_TYPES).nullish(),
		max_length: z.number().nullish(),
		enable_match: z.boolean().nullish(),
		enable_dense_embedding: z.boolean().nullish(),
		enable_sparse_embedding: z.boolean().nullish(),
	})
	.loose();

const DatabasesGetMetadataSchemaInputSchema = DatabaseScopeInputSchema;

export type DatabasesGetMetadataSchemaInput = z.input<
	typeof DatabasesGetMetadataSchemaInputSchema
>;

const DatabasesGetMetadataSchemaResponseSchema = z
	.object({
		database: z.string(),
		fields: z.array(MetadataFieldSchema),
	})
	.loose();

export type DatabasesGetMetadataSchemaResponse = z.infer<
	typeof DatabasesGetMetadataSchemaResponseSchema
>;

const DatabasesUpdateMetadataSchemaInputSchema = z.object({
	database: DatabaseNameSchema.describe(
		'The database whose metadata schema grows.',
	),
	add_fields: z
		.array(MetadataFieldInputSchema)
		.min(1)
		.describe(
			'New metadata fields to add. Additive only: existing fields cannot be deleted, renamed or retyped.',
		),
});

export type DatabasesUpdateMetadataSchemaInput = z.input<
	typeof DatabasesUpdateMetadataSchemaInputSchema
>;

// Bare success body: no envelope, read directly.
const DatabasesUpdateMetadataSchemaResponseSchema = z
	.object({
		added_fields: z.array(z.string()),
		database: z.string(),
	})
	.loose();

export type DatabasesUpdateMetadataSchemaResponse = z.infer<
	typeof DatabasesUpdateMetadataSchemaResponseSchema
>;

// ── context.ingest ────────────────────────────────────────────────────────

// HydraDB caps: 100 contexts per request, 1 MiB of text per context and
// 8 MiB per request.
export const HYDRADB_MAX_CONTEXTS = 100;
export const HYDRADB_MAX_CONTEXT_BYTES = 1_048_576;
export const HYDRADB_MAX_REQUEST_BYTES = 8_388_608;

const ConversationTurnInputSchema = z.object({
	role: z
		.enum(['user', 'assistant', 'system'])
		.optional()
		.describe(
			'Who spoke the turn. `system` turns are never stored as facts; they become the context instructions when none are set.',
		),
	content: z.string().min(1).describe('Text of the turn. Must not be empty.'),
});

const ForcefulRelationsInputSchema = z.object({
	context_ids: z
		.array(z.string().min(1))
		.min(1)
		.describe('Contexts this one is declared related to, by `context_id`.'),
	properties: z
		// unknown: free-form provider metadata; HydraDB does not type its fields.
		.record(z.string(), z.unknown())
		.optional()
		.describe('Optional properties stored on each link.'),
});

const IngestItemInputSchema = z
	.object({
		text: z
			.string()
			.min(1)
			.optional()
			.describe('Plain text. Send exactly one of `text` or `conversation`.'),
		conversation: z
			.array(ConversationTurnInputSchema)
			.min(1)
			.optional()
			.describe(
				'Turns of `{role, content}`, as chat model APIs use. Needs at least one `user` or `assistant` turn.',
			),
		context_id: z
			.string()
			.optional()
			.describe(
				'Your id for the context, and the upsert key. Generated when omitted. At most 100 bytes; must not contain a comma or start with `att_` or `cmt_`.',
			),
		title: z
			.string()
			.optional()
			.describe(
				'Readable name for the context, at most 1,024 bytes after trimming.',
			),
		happened_at: z
			.string()
			.optional()
			.describe(
				'The date the context is about, as `YYYY-MM-DD`. A timestamp is a 400.',
			),
		instructions: z
			.string()
			.max(4000)
			.optional()
			.describe('Steer enrichment for this context. At most 4,000 characters.'),
		user_name: z
			.string()
			.optional()
			.describe(
				'The speaker: the author of a `text` context, or the person in a conversation `user` turns. Default `User`.',
			),
		enrich: z
			.boolean()
			.optional()
			.describe('Extract entities, relations and preferences into the graph.'),
		upsert: z
			.boolean()
			.optional()
			.describe('Replace an existing context with the same `context_id`.'),
		acl: z
			.array(z.string().min(1))
			.optional()
			.describe(
				'Principals allowed to retrieve the context. Omit for unrestricted, `[]` for nobody.',
			),
		attributes: z
			// unknown: free-form provider metadata; HydraDB does not type its fields.
			.record(z.string(), z.unknown())
			.optional()
			.describe(
				'Filterable fields declared in the database metadata schema. At most 16 KiB as compact JSON.',
			),
		custom_attributes: z
			// unknown: free-form provider metadata; HydraDB does not type its fields.
			.record(z.string(), z.unknown())
			.optional()
			.describe(
				'Free-form fields stored with the context. Not filterable. At most 1 KiB as compact JSON.',
			),
		forceful_relations: ForcefulRelationsInputSchema.optional().describe(
			'Other contexts you declare this one relates to. Followed on query.search with query_explicit_relations.',
		),
	})
	.superRefine((item, ctx) => {
		if (Boolean(item.text) === Boolean(item.conversation)) {
			ctx.addIssue({
				code: 'custom',
				message: 'Send exactly one of `text` or `conversation`.',
			});
		}
		if (
			item.conversation &&
			!item.conversation.some(
				(turn) => turn.role === 'user' || turn.role === 'assistant',
			)
		) {
			ctx.addIssue({
				code: 'custom',
				message:
					'A conversation needs at least one `user` or `assistant` turn.',
			});
		}
	});

export type HydraDbIngestItemInput = z.input<typeof IngestItemInputSchema>;

// Your own graph for the contexts in this request, keyed by `context_id`.
const GraphEntityInputSchema = z.object({
	name: z.string().min(1).describe('Entity name. At most 256 characters.'),
	type: z
		.string()
		.min(1)
		.describe(
			'Entity type, for example `PERSON` or `POLICY`. At most 256 characters.',
		),
	id: z
		.string()
		.optional()
		.describe(
			'Exact entity ID, up to 256 bytes. Generated from name and type when omitted.',
		),
	namespace: z
		.string()
		.optional()
		.describe('Logical grouping, for example `employees`.'),
	identifier: z
		.string()
		.optional()
		.describe('External id, such as an email or URL, for display only.'),
});

const GraphRelationInputSchema = z.object({
	source: z
		.string()
		.min(1)
		.describe('Handle of the source entity; must be a key in `entities`.'),
	predicate: z
		.string()
		.min(1)
		.describe('Relationship label. At most 256 characters.'),
	target: z
		.string()
		.min(1)
		.describe('Handle of the target entity; must be a key in `entities`.'),
	context: z
		.string()
		.optional()
		.describe('Sentence supporting the relation. At most 2,000 characters.'),
	temporal_details: z
		.string()
		.optional()
		.describe('Timing for the relation, for example `since 2021`.'),
});

const GraphPayloadInputSchema = z.object({
	entities: z
		.record(z.string().min(1), GraphEntityInputSchema)
		.refine(
			(entities) => Object.keys(entities).length > 0,
			'Entities must not be empty; at most 5,000.',
		)
		.describe(
			'Entities keyed by a handle of your choice that `relations` refer to.',
		),
	relations: z
		.array(GraphRelationInputSchema)
		.min(1)
		.describe(
			'Relations between entity handles. At most 10,000, and 500 per entity.',
		),
});

// One file for the multipart form, sent as `documents`.
const IngestDocumentInputSchema = z.object({
	filename: z.string().min(1).describe('File name, for example policy.pdf.'),
	contentBase64: z.string().min(1).describe('The file bytes, base64 encoded.'),
	contentType: z
		.string()
		.min(3)
		.optional()
		.describe('MIME type, for example application/pdf.'),
});

const byteLength = (text: string): number =>
	new TextEncoder().encode(text).length;

const ContextIngestInputSchema = z
	.object({
		database: DatabaseNameSchema.describe('Database to write to. Required.'),
		collection: CollectionNameSchema.optional(),
		context: z
			.array(IngestItemInputSchema)
			.max(HYDRADB_MAX_CONTEXTS)
			.optional()
			.describe(
				'1 to 100 contexts, at most 1 MiB of text each and 8 MiB per request. Required unless `documents` is sent.',
			),
		documents: z
			.array(IngestDocumentInputSchema)
			.max(HYDRADB_MAX_CONTEXTS)
			.optional()
			.describe(
				'Files to ingest, sent as a multipart form. On split databases use `type` knowledge or memory; on unified databases file ingestion is available only where enabled.',
			),
		type: z
			.enum(['knowledge', 'memory', 'unified'])
			.optional()
			.describe(
				'With `documents`: knowledge or memory on split databases. On unified databases omit it or use `unified`. With the JSON body this field is not documented; leave it unset.',
			),
		enrich: z
			.boolean()
			.optional()
			.describe(
				'Default `enrich` for every context that does not set its own. Default true.',
			),
		upsert: z
			.boolean()
			.optional()
			.describe(
				'Default `upsert` for every context that does not set its own. Default true.',
			),
		instructions: z
			.string()
			.max(4000)
			.optional()
			.describe(
				'Default enrichment instructions for every context that sets none.',
			),
		graph_payload: z
			.record(z.string().min(1), GraphPayloadInputSchema)
			.optional()
			.describe(
				'Your own graph, keyed by `context_id`, used instead of extracted entities; the text is still chunked and embedded. Unknown keys are a 400.',
			),
	})
	.superRefine((input, ctx) => {
		if (!input.context?.length && !input.documents?.length) {
			ctx.addIssue({
				code: 'custom',
				message: 'Send `context` (1 to 100 items) or `documents`.',
			});
		}
		let total = 0;
		for (const item of input.context ?? []) {
			const size =
				byteLength(item.text ?? '') +
				(item.conversation ?? []).reduce(
					(bytes, turn) => bytes + byteLength(turn.content),
					0,
				);
			if (size > HYDRADB_MAX_CONTEXT_BYTES) {
				ctx.addIssue({
					code: 'custom',
					message: 'Context exceeds the 1 MiB text limit.',
				});
			}
			total += size;
		}
		if (total > HYDRADB_MAX_REQUEST_BYTES) {
			ctx.addIssue({
				code: 'custom',
				message: 'The request carries over 8 MiB of context text.',
			});
		}
	});

export type ContextIngestInput = z.input<typeof ContextIngestInputSchema>;

const IngestResultItemSchema = z
	.object({
		id: z.string().nullish(),
		status: z.string().nullish(),
		title: z.string().nullish(),
		filename: z.string().nullish(),
		infer: z.boolean().nullish(),
		relations_created: z.number().nullish(),
		relations_error: z.string().nullish(),
		error: z.string().nullish(),
		error_code: z.string().nullish(),
	})
	.loose();

const ContextIngestResponseSchema = z
	.object({
		message: z.string().nullish(),
		success_count: z.number().int().nullish(),
		failed_count: z.number().int().nullish(),
		generation_started_at_ms: z.number().int().nullish(),
		results: z.array(IngestResultItemSchema),
	})
	.loose();

export type ContextIngestResponse = z.infer<typeof ContextIngestResponseSchema>;

// ── context.list ──────────────────────────────────────────────────────────

export const HYDRADB_DEFAULT_PAGE_SIZE = 50;

const SourceFieldFiltersSchema = z.object({
	title: z.string().optional().describe('Title prefix after normalization.'),
	type: z.string().optional(),
	description: z.string().optional(),
	url: z.string().optional(),
	timestamp: z.string().optional(),
	app_external_id: z.string().optional(),
	app_kind: z.string().optional(),
	app_parent_id: z.string().optional(),
	app_provider: z.string().optional(),
});

const ContentFilterSchema = z.object({
	metadata: z
		// unknown: free-form provider metadata; HydraDB does not type its fields.
		.record(z.string(), z.unknown())
		.optional()
		.describe(
			'Match context metadata with bare values, such as {"department":"finance"}.',
		),
	additional_metadata: z
		// unknown: free-form provider metadata; HydraDB does not type its fields.
		.record(z.string(), z.unknown())
		.optional()
		.describe('Match additional metadata with bare values.'),
	source_fields: SourceFieldFiltersSchema.optional().describe(
		'Match on built-in fields. Pair `app_external_id` or `app_parent_id` with `app_provider`.',
	),
});

const ContextListInputSchema = z.object({
	database: DatabaseNameSchema,
	collection: CollectionNameSchema.optional(),
	type: CorpusTypeSchema,
	ids: z
		.array(z.string().min(1))
		.max(100)
		.optional()
		.describe(
			'List only these context IDs, at most 100. Pagination and `filters` still apply.',
		),
	page: z
		.number()
		.int()
		.positive()
		.optional()
		.describe('Page number, starting at 1. Default 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			`Rows per page, from 1 to 100. Default ${HYDRADB_DEFAULT_PAGE_SIZE}.`,
		),
	filters: ContentFilterSchema.optional(),
	include_fields: z
		.array(
			z.enum([
				'title',
				'type',
				'description',
				'note',
				'timestamp',
				'metadata',
				'additional_metadata',
				'relations',
			]),
		)
		.optional()
		.describe(
			'Return only these fields plus `id`, `database` and `collection`.',
		),
	group_threads: z
		.boolean()
		.optional()
		.describe(
			'Nest each thread comments and replies under their parent row as `comments`, newest first, instead of listing them as separate rows.',
		),
	acl: AclSchema,
});

export type ContextListInput = z.input<typeof ContextListInputSchema>;

const PaginationMetaSchema = z
	.object({
		page: z.number().nullish(),
		page_size: z.number().nullish(),
		total: z.number().nullish(),
		total_pages: z.number().nullish(),
		has_next: z.boolean().nullish(),
		has_previous: z.boolean().nullish(),
	})
	.loose();

const SourceItemSchema = z
	.object({
		id: z.string(),
		database: z.string(),
		collection: z.string(),
		title: z.string().nullish(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		note: z.string().nullish(),
		timestamp: z.string().nullish(),
		// unknown: free-form provider metadata; HydraDB does not type its fields.
		metadata: z.record(z.string(), z.unknown()).nullish(),
		// unknown: free-form provider metadata; HydraDB does not type its fields.
		additional_metadata: z.record(z.string(), z.unknown()).nullish(),
		app_external_id: z.string().nullish(),
		app_kind: z.string().nullish(),
		app_parent_id: z.string().nullish(),
		app_provider: z.string().nullish(),
		app_thread_id: z.string().nullish(),
		// unknown: provider comment objects; HydraDB does not type their fields.
		comments: z.array(z.record(z.string(), z.unknown())).nullish(),
		comments_truncated: z.boolean().nullish(),
		// unknown: relation objects are provider-defined and vary by app kind.
		relations: z.unknown().nullish(),
	})
	.loose();

const MemoryItemSchema = z
	.object({
		memory_id: z.string(),
		database: z.string(),
		collection: z.string(),
		title: z.string().nullish(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		note: z.string().nullish(),
		timestamp: z.string().nullish(),
		// unknown: free-form provider metadata; HydraDB does not type its fields.
		metadata: z.record(z.string(), z.unknown()).nullish(),
		// unknown: free-form provider metadata; HydraDB does not type its fields.
		additional_metadata: z.record(z.string(), z.unknown()).nullish(),
		app_external_id: z.string().nullish(),
		app_kind: z.string().nullish(),
		app_parent_id: z.string().nullish(),
		app_provider: z.string().nullish(),
		app_thread_id: z.string().nullish(),
		// unknown: relation objects are provider-defined and vary by app kind.
		relations: z.unknown().nullish(),
	})
	.loose();

const ContextListResponseSchema = z
	.object({
		message: z.string().nullish(),
		total: z.number().int().nullish(),
		pagination: PaginationMetaSchema.nullish(),
		sources: z.array(SourceItemSchema),
		user_memories: z.array(MemoryItemSchema).nullish(),
	})
	.loose();

export type ContextListResponse = z.infer<typeof ContextListResponseSchema>;

// ── context.get (GET /context/inspect) ────────────────────────────────────

const ContextGetInputSchema = z.object({
	id: z.string().min(1).describe('The ID of the context to inspect.'),
	database: DatabaseNameSchema.describe(
		'Database the context belongs to. Required.',
	),
	collection: CollectionNameSchema.optional(),
	expiry_seconds: z
		.number()
		.int()
		.min(60)
		.max(604_800)
		.optional()
		.describe(
			'Lifetime of `presigned_url` in seconds, from 60 to 604800 (7 days). Default 3600.',
		),
	mode: z
		.enum(['content', 'url', 'both'])
		.optional()
		.describe(
			'What to return: `content` (the stored content and enrichment), `url` (a download URL only) or `both`. Default `both`.',
		),
	acl: AclSchema,
});

export type ContextGetInput = z.input<typeof ContextGetInputSchema>;

const ContextGetResponseSchema = z
	.object({
		id: z.string(),
		message: z.string().nullish(),
		content: z.string().nullish(),
		content_base64: z.string().nullish(),
		content_type: z.string().nullish(),
		inferred_content: z.string().nullish(),
		presigned_url: z.string().nullish(),
		size_bytes: z.number().nullish(),
		error: z.string().nullish(),
	})
	.loose();

export type ContextGetResponse = z.infer<typeof ContextGetResponseSchema>;

// ── context.remove (delete) ───────────────────────────────────────────────

const ContextRemoveInputSchema = z.object({
	database: DatabaseNameSchema.describe(
		'Database the contexts belong to. Required.',
	),
	collection: CollectionNameSchema.optional(),
	ids: z
		.array(z.string().min(1))
		.min(1)
		.describe('The IDs of the contexts to delete.'),
	type: CorpusTypeSchema,
	delete_status: z
		.enum(['strict', 'legacy'])
		.optional()
		.describe(
			'Sent as the X-HydraDB-Delete-Status header. `strict` answers 404, 409 or 500 when the delete did not happen; `legacy` always answers 200. Omit it for the server default, currently `legacy`.',
		),
});

export type ContextRemoveInput = z.input<typeof ContextRemoveInputSchema>;

const ContextRemoveResultItemSchema = z
	.object({
		id: z.string().nullish(),
		deleted: z.boolean().nullish(),
		error: z.string().nullish(),
	})
	.loose();

const ContextRemoveResponseSchema = z
	.object({
		deleted_count: z.number().int().nullish(),
		user_memory_deleted: z.number().int().nullish(),
		results: z.array(ContextRemoveResultItemSchema),
		message: z.string().nullish(),
	})
	.loose();

export type ContextRemoveResponse = z.infer<typeof ContextRemoveResponseSchema>;

// ── context.relations ─────────────────────────────────────────────────────

const GraphEntitySchema = z
	.object({
		entity_id: z.string().nullish(),
		name: z.string().nullish(),
		namespace: z.string().nullish(),
		type: z.string().nullish(),
		title: z.string().nullish(),
		identifier: z.string().nullish(),
		provider: z.string().nullish(),
		kind: z.string().nullish(),
		hydration: z.string().nullish(),
		database: z.string().nullish(),
		collection: z.string().nullish(),
	})
	.loose();

const RelationEvidenceSchema = z
	.object({
		relationship_id: z.string().nullish(),
		canonical_predicate: z.string().nullish(),
		raw_predicate: z.string().nullish(),
		confidence: z.number().nullish(),
		context: z.string().nullish(),
		chunk_id: z.string().nullish(),
		source_id: z.string().nullish(),
		source_entity_id: z.string().nullish(),
		target_entity_id: z.string().nullish(),
		timestamp: z.string().nullish(),
		temporal_details: z.string().nullish(),
		synthesized: z.boolean().nullish(),
		// unknown: free-form provider metadata; HydraDB does not type its fields.
		properties: z.record(z.string(), z.unknown()).nullish(),
		database: z.string().nullish(),
		collection: z.string().nullish(),
	})
	.loose();

const RelationTripletSchema = z
	.object({
		source: GraphEntitySchema.nullish(),
		target: GraphEntitySchema.nullish(),
		relations: z.array(RelationEvidenceSchema).nullish(),
		chunk_id: z.string().nullish(),
		database: z.string().nullish(),
		collection: z.string().nullish(),
		truncated: z.boolean().nullish(),
	})
	.loose();

const ContextRelationsInputSchema = z.object({
	database: DatabaseNameSchema.describe('Database to read. Required.'),
	collection: CollectionNameSchema.optional(),
	id: z
		.string()
		.min(1)
		.optional()
		.describe(
			'`context_id` of the context whose relations to return. Omit it for relations across the whole collection.',
		),
	type: CorpusTypeSchema,
	limit: z
		.number()
		.int()
		.min(1)
		.max(10_000)
		.optional()
		.describe(
			'Maximum number of relation groups to return, from 1 to 10000. Default 5000.',
		),
	cursor: z
		.number()
		.optional()
		.describe(
			'The `next_cursor` from the previous page, passed back unchanged.',
		),
	acl: AclSchema,
});

export type ContextRelationsInput = z.input<typeof ContextRelationsInputSchema>;

const ContextRelationsResponseSchema = z
	.object({
		message: z.string().nullish(),
		read_status: z.string().nullish(),
		is_truncated: z.boolean().nullish(),
		auxiliary_truncated: z.boolean().nullish(),
		next_cursor: z.number().nullish(),
		relations: z.array(RelationTripletSchema),
		auxiliary_relations: z.array(RelationTripletSchema).nullish(),
	})
	.loose();

export type ContextRelationsResponse = z.infer<
	typeof ContextRelationsResponseSchema
>;

// ── context.status ────────────────────────────────────────────────────────

const ContextStatusInputSchema = z
	.object({
		id: z
			.string()
			.min(1)
			.optional()
			.describe('One context ID. Combined with `ids`.'),
		ids: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Context IDs to check in one call.'),
		database: DatabaseNameSchema.describe(
			'Database the contexts belong to. Required.',
		),
		collection: CollectionNameSchema.optional(),
	})
	.superRefine((input, ctx) => {
		if (!input.id && !input.ids?.length) {
			ctx.addIssue({
				code: 'custom',
				message: 'Pass `id` or `ids`.',
			});
		}
	});

export type ContextStatusInput = z.input<typeof ContextStatusInputSchema>;

const ContextStatusResponseSchema = z
	.object({
		statuses: z.array(
			z
				.object({
					id: z.string().nullish(),
					indexing_status: z
						.string()
						.nullish()
						.describe(
							'`queued`, `processing`, `graph_creation`, `completed` or `errored`. Searchable from `graph_creation` on.',
						),
					message: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.loose(),
		),
	})
	.loose();

export type ContextStatusResponse = z.infer<typeof ContextStatusResponseSchema>;

// ── context.subgraph / context.getSubgraph ────────────────────────────────

const SubgraphSourceSchema = z
	.object({
		source_id: z.string().nullish(),
		title: z.string().nullish(),
		database: z.string().nullish(),
		collection: z.string().nullish(),
		depth: z.number().nullish(),
		discovered_via: z.string().nullish(),
		discovered_relation: z.string().nullish(),
		thread_id: z.string().nullish(),
		app_kind: z.string().nullish(),
		app_provider: z.string().nullish(),
		app_external_id: z.string().nullish(),
		hydration: z.string().nullish(),
	})
	.loose();

const ContextSubgraphResponseSchema = z
	.object({
		seed_source_id: z.string().nullish(),
		sources: z.array(SubgraphSourceSchema),
		relations: z.array(RelationTripletSchema).nullish(),
		auxiliary_relations: z.array(RelationTripletSchema).nullish(),
		max_depth_reached: z.number().int().nullish(),
		is_truncated: z.boolean().nullish(),
		auxiliary_truncated: z.boolean().nullish(),
		message: z.string().nullish(),
	})
	.loose();

export type ContextSubgraphResponse = z.infer<
	typeof ContextSubgraphResponseSchema
>;

const SubgraphOptionsSchema = {
	database: DatabaseNameSchema.describe('Database to read. Required.'),
	collection: CollectionNameSchema.optional(),
	type: CorpusTypeSchema,
	depth: z
		.number()
		.int()
		.min(1)
		.max(10)
		.optional()
		.describe('Maximum number of hops to traverse, from 1 to 10. Default 5.'),
	max_sources: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Maximum number of member contexts to return, from 1 to 1000. Default 200. `is_truncated` is true when this cut the traversal short.',
		),
	acl: AclSchema,
};

const ContextSubgraphInputSchema = z.object({
	id: z
		.string()
		.min(1)
		.describe(
			'The `context_id` to start from. This form takes any id, including one that contains `/`.',
		),
	...SubgraphOptionsSchema,
});

export type ContextSubgraphInput = z.input<typeof ContextSubgraphInputSchema>;

const ContextGetSubgraphInputSchema = z.object({
	id: z
		.string()
		.min(1)
		.describe(
			'Context ID to start from. Use context.subgraph instead for IDs containing a slash.',
		),
	...SubgraphOptionsSchema,
});

export type ContextGetSubgraphInput = z.input<
	typeof ContextGetSubgraphInputSchema
>;

// ── context.updateMetadata ────────────────────────────────────────────────

const ContextUpdateMetadataInputSchema = z
	.object({
		id: z.string().min(1).describe('`context_id` of the context to update.'),
		database: DatabaseNameSchema.describe(
			'Database that holds the context. Required; this endpoint does not default it.',
		),
		collection: CollectionNameSchema.describe(
			'Collection that holds the context. Required; this endpoint does not default it.',
		),
		database_metadata: z
			// unknown: free-form provider metadata; HydraDB does not type its fields.
			.record(z.string(), z.unknown())
			.optional()
			.describe(
				'Values merged into the context `metadata`. Keys must be declared in the schema when there is one. At most 16 KiB as compact JSON.',
			),
		additional_metadata: z
			// unknown: free-form provider metadata; HydraDB does not type its fields.
			.record(z.string(), z.unknown())
			.optional()
			.describe(
				'Free-form values merged into the context `additional_metadata`. At most 1 KiB as compact JSON.',
			),
		acl: z
			.array(z.string())
			.nullish()
			.describe(
				'Replaces the context access-control list. Send the full list, `[]` or `null` for private, or `["__public__"]` for every identified caller. Omit to leave it unchanged.',
			),
		acl_inherit: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to remove the context own ACL and use its connector resource permissions again. Rejected without connector resource attribution.',
			),
	})
	.superRefine((input, ctx) => {
		if (input.acl !== undefined && input.acl_inherit !== undefined) {
			ctx.addIssue({
				code: 'custom',
				message: 'Send `acl` or `acl_inherit`, not both.',
			});
		}
	});

export type ContextUpdateMetadataInput = z.input<
	typeof ContextUpdateMetadataInputSchema
>;

const ContextUpdateMetadataResponseSchema = z
	.object({
		id: z.string().nullish(),
		database: z.string().nullish(),
		collection: z.string().nullish(),
		updated: z.boolean().nullish(),
		acl_updated: z.boolean().nullish(),
		vector_acl_synced: z.boolean().nullish(),
		database_metadata_keys: z.array(z.string()).nullish(),
		additional_metadata_keys: z.array(z.string()).nullish(),
		chunk_rows_matched: z.number().int().nullish(),
		chunk_rows_modified: z.number().int().nullish(),
		partial_commit: z.string().nullish(),
		vector_sync_required: z.boolean().nullish(),
		vector_synced: z.boolean().nullish(),
		vector_sync_error: z.string().nullish(),
		vector_rows_synced: z.number().int().nullish(),
	})
	.loose();

export type ContextUpdateMetadataResponse = z.infer<
	typeof ContextUpdateMetadataResponseSchema
>;

// ── query.search ──────────────────────────────────────────────────────────

const QuerySearchInputSchema = z.object({
	query: z.string().min(1).describe('Natural-language search query.'),
	database: DatabaseNameSchema.describe('The database to query.'),
	collection: CollectionNameSchema.optional(),
	collections: z
		.union([
			z.array(z.string().min(1)).min(1).max(100),
			z.record(z.string().min(1), z.number().gt(0)),
		])
		.optional()
		.describe(
			'Collections to search as a list of IDs or a mapping of IDs to ranking weights, for example {"finance":1.5}. At most 100.',
		),
	ids: z
		.array(z.string().min(1))
		.max(200)
		.optional()
		.describe(
			'Source or memory IDs to search. Returns no matches if none of the IDs match.',
		),
	titles: z
		.array(z.string().min(1))
		.optional()
		.describe(
			'Exact document titles to search within, ORed. Intersected with `ids` when both are sent.',
		),
	metadata_filters: z
		// unknown: free-form filters, keyed by provider-defined field names.
		.record(z.string(), z.unknown())
		.optional()
		.describe(
			'Filter by metadata. Top-level keys accept scalars, lists or `contains`, `contains_any` and `equals` objects. Use bare values under `additional_metadata`. Keys are ANDed.',
		),
	max_results: z
		.number()
		.int()
		.positive()
		.optional()
		.describe('Maximum number of chunks to return.'),
	num_related_chunks: z
		.number()
		.int()
		.positive()
		.optional()
		.describe(
			'Number of adjacent chunks to pull alongside each matched chunk.',
		),
	alpha: z
		.union([z.literal('auto'), z.number().min(0).max(1)])
		.optional()
		.describe('Hybrid search balance. Use `auto` or a number from 0 to 1.'),
	mode: z
		.enum(['fast', 'thinking', 'auto'])
		.optional()
		.describe('Retrieval mode. Thinking mode always includes graph context.'),
	query_by: z
		.enum(['hybrid', 'text'])
		.optional()
		.describe('Retrieval method to use for the query.'),
	operator: z.enum(['or', 'and', 'phrase']).optional(),
	recency_bias: z
		.number()
		.min(0)
		.max(1)
		.optional()
		.describe(
			'Recency boost for ranking, from 0.0 to 1.0. Default 0.4; 0 disables it.',
		),
	response_format: z
		.enum(['', 'structured', 'markdown'])
		.optional()
		.describe(
			'What `data` carries. Omit it for the result object with `llm_prompt`; `structured` leaves out `llm_prompt`; `markdown` returns the results as a single Markdown string.',
		),
	graph_context: z
		.boolean()
		.optional()
		.describe('Include graph context in fast mode. Default true.'),
	query_apps: z
		.boolean()
		.optional()
		.describe('Enable app-aware knowledge retrieval. Default true.'),
	query_explicit_relations: z
		.boolean()
		.optional()
		.describe(
			'In thinking mode, follow the deterministic source links declared at ingestion and return their linked contexts. Default true.',
		),
	temporal_reasoning: z
		.boolean()
		.optional()
		.describe('Resolve time-based questions using dated facts. Default true.'),
	table_limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Maximum table rows returned, from 1 to 100. Default 100.'),
	include_table_sql: z
		.boolean()
		.optional()
		.describe(
			'When true, a successful table answer also returns the SQL statement that produced it in `tabular_data.sql`.',
		),
	code_search: z
		.boolean()
		.optional()
		.describe(
			'Force repository code search on or off for this query. Omit it to let HydraDB decide.',
		),
	type: CorpusTypeSchema,
	acl: AclSchema,
	additional_graph_context: z
		.string()
		.optional()
		.describe(
			'Short factual hint that guides retrieval, for example `the user is on the billing page`. It is not a filter.',
		),
});

export type QuerySearchInput = z.input<typeof QuerySearchInputSchema>;

const QueryChunkSchema = z
	.object({
		chunk_uuid: z.string().nullish(),
		chunk_content: z.string().nullish(),
		relevancy_score: z.number().nullish(),
		source_title: z.string().nullish(),
		source_type: z.string().nullish(),
		collection: z.string().nullish(),
		id: z.string().nullish(),
		// unknown: free-form provider metadata; HydraDB does not type its fields.
		metadata: z.record(z.string(), z.unknown()).nullish(),
		// unknown: free-form provider metadata; HydraDB does not type its fields.
		additional_metadata: z.record(z.string(), z.unknown()).nullish(),
		// unknown: chunk row placement, passed through as HydraDB sends it.
		chunk_metadata: z.unknown().nullish(),
		extra_context_ids: z.array(z.string()).nullish(),
		layout: z.string().nullish(),
		source_upload_time: z.string().nullish(),
		source_last_updated_time: z.string().nullish(),
	})
	.loose();

const PathEntitySchema = z
	.object({
		entity_id: z.string().nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		identifier: z.string().nullish(),
		namespace: z.string().nullish(),
		provider: z.string().nullish(),
	})
	.loose();

const PathRelationSchema = z
	.object({
		canonical_predicate: z.string().nullish(),
		raw_predicate: z.string().nullish(),
		context: z.string().nullish(),
		source_entity_id: z.string().nullish(),
		target_entity_id: z.string().nullish(),
		chunk_id: z.string().nullish(),
		relationship_id: z.string().nullish(),
		temporal_details: z.string().nullish(),
		timestamp: z.union([z.string(), z.number()]).nullish(),
	})
	.loose();

const PathTripletSchema = z
	.object({
		source: PathEntitySchema.nullish(),
		relation: PathRelationSchema.nullish(),
		target: PathEntitySchema.nullish(),
	})
	.loose();

const GraphPathSchema = z
	.object({
		chunk_ids: z.array(z.string()).nullish(),
		combined_context: z.string().nullish(),
		relevancy_score: z.number().nullish(),
		triplets: z.array(PathTripletSchema).nullish(),
	})
	.loose();

const TabularColumnSchema = z
	.object({
		name: z.string().nullish(),
		type: z.string().nullish(),
		kind: z.string().nullish(),
	})
	.loose();

const TabularDataSchema = z
	.object({
		status: z.string().nullish(),
		answer_type: z.string().nullish(),
		reason: z.string().nullish(),
		sql: z.string().nullish(),
		truncated: z.boolean().nullish(),
		columns: z.array(TabularColumnSchema).nullish(),
		records: z
			.array(
				z.record(
					z.string(),
					z.union([z.string(), z.number(), z.boolean(), z.null()]),
				),
			)
			.nullish(),
		// unknown: the table error and citation shapes vary by answer type.
		error: z.unknown().nullish(),
		// unknown: citation payloads vary by answer type (text, table, web).
		citations: z.unknown().nullish(),
		// unknown: source payloads vary by provider and answer type.
		sources: z.unknown().nullish(),
	})
	.loose();

// Markdown response_format returns data as one string.
const QuerySearchResultSchema = z.union([
	z
		.object({
			chunks: z.array(QueryChunkSchema),
			llm_prompt: z.string().nullish(),
			graph: z
				.object({ paths: z.array(GraphPathSchema).nullish() })
				.loose()
				.nullish(),
			tabular_data: TabularDataSchema.nullish(),
		})
		.loose(),
	z.string(),
]);

// query.search wraps the result with the envelope meta so callers can pass
// requestId back to feedback.create.
const QuerySearchResponseSchema = z.object({
	result: QuerySearchResultSchema,
	requestId: z
		.string()
		.nullish()
		.describe('Echoed from meta; pass it to feedback.create.'),
	latencyMs: z.number().nullish(),
	warnings: z
		.array(
			z.union([
				z.string(),
				z
					.object({
						code: z.string(),
						message: z.string().optional(),
						collections: z.array(z.string()).optional(),
					})
					.loose(),
			]),
		)
		.nullish(),
});

export type QuerySearchResponse = z.infer<typeof QuerySearchResponseSchema>;

// ── byog.queryManaged (POST /byog) ────────────────────────────────────────

// Both Cypher endpoints take named parameters. Only managed queries are read-only.
const ByogCypherFieldsSchema = {
	database: DatabaseNameSchema.describe(
		'Database on which to run the query. Required.',
	),
	query: z
		.string()
		.min(1)
		.describe(
			'Read-only Cypher. Node patterns are scoped to the requested database and collection.',
		),
	collection: CollectionNameSchema.optional(),
	params: z
		// unknown: free-form Cypher parameters bound by the query.
		.record(z.string(), z.unknown())
		.optional()
		.describe(
			'Named Cypher parameters. Pass user values here instead of interpolating them into the query.',
		),
};

const ByogQueryManagedInputSchema = z.object({
	...ByogCypherFieldsSchema,
	type: z
		.enum(['knowledge', 'memory'])
		.optional()
		.describe('Corpus to read on a split database. Defaults to `knowledge`.'),
});

export type ByogQueryManagedInput = z.input<typeof ByogQueryManagedInputSchema>;

// data is the array of rows itself: one object per row, keyed by column name.
const ByogQueryResponseSchema = z
	// unknown: each row is keyed by the query's column names; values are untyped.
	.array(z.record(z.string(), z.unknown()))
	.describe('Rows selected by the Cypher query. Empty when none match.');

export type ByogQueryResponse = z.infer<typeof ByogQueryResponseSchema>;

// ── byog.query (POST /byog/query) ─────────────────────────────────────────

const ByogQueryInputSchema = z.object({
	...ByogCypherFieldsSchema,
	query: z.string().min(1).describe('Cypher read, write or schema statement.'),
});

export type ByogQueryInput = z.input<typeof ByogQueryInputSchema>;

// ── byog.listCollections ──────────────────────────────────────────────────

const ByogListCollectionsInputSchema = DatabaseScopeInputSchema;

export type ByogListCollectionsInput = z.input<
	typeof ByogListCollectionsInputSchema
>;

const ByogListCollectionsResponseSchema = z
	.object({
		collections: z
			.array(z.string())
			.describe(
				'Graph collections created by writes in the database. Empty when none exist.',
			),
		database: z.string().nullish(),
	})
	.loose();

export type ByogListCollectionsResponse = z.infer<
	typeof ByogListCollectionsResponseSchema
>;

// ── byog.removeCollection (deleteCollection) ──────────────────────────────

const ByogRemoveCollectionInputSchema = z.object({
	database: DatabaseNameSchema.describe(
		'The database that holds the graph collection.',
	),
	collection: CollectionNameSchema.optional().describe(
		'The collection to delete, graph data included. Defaults to the default collection.',
	),
});

export type ByogRemoveCollectionInput = z.input<
	typeof ByogRemoveCollectionInputSchema
>;

const ByogRemoveCollectionResponseSchema = z
	.object({
		collection: z.string().nullish(),
		database: z.string().nullish(),
		deleted: z.boolean().nullish(),
	})
	.loose();

export type ByogRemoveCollectionResponse = z.infer<
	typeof ByogRemoveCollectionResponseSchema
>;

// ── byog.createDatabase / removeDatabase (deleteDatabase) ─────────────────

const ByogDatabaseNameInputSchema = z.object({
	database: DatabaseNameSchema.describe(
		'Name of the dedicated BYOG graph database.',
	),
});

const ByogCreateDatabaseInputSchema = ByogDatabaseNameInputSchema;

export type ByogCreateDatabaseInput = z.input<
	typeof ByogCreateDatabaseInputSchema
>;

const ByogCreateDatabaseResponseSchema = z
	.object({
		cluster: z.string().nullish(),
		database: z.string().nullish(),
		status: z.enum(['ready', 'provisioning']).nullish(),
	})
	.loose();

export type ByogCreateDatabaseResponse = z.infer<
	typeof ByogCreateDatabaseResponseSchema
>;

const ByogRemoveDatabaseInputSchema = ByogDatabaseNameInputSchema;

export type ByogRemoveDatabaseInput = z.input<
	typeof ByogRemoveDatabaseInputSchema
>;

const ByogRemoveDatabaseResponseSchema = z
	.object({
		cluster: z.string().nullish(),
		database: z.string().nullish(),
		deleted: z.boolean().nullish(),
		deleted_collections: z.array(z.string()).nullish(),
	})
	.loose();

export type ByogRemoveDatabaseResponse = z.infer<
	typeof ByogRemoveDatabaseResponseSchema
>;

// ── connectors ────────────────────────────────────────────────────────────

// Shared connector summary: the list, get and create bodies. Deprecated
// fields (`status`, `tenant_id`, `sub_tenant_id`) are not modeled; `.loose()`
// still passes them through.
const ConnectorSummaryFieldsSchema = {
	active_resource_count: z.number().int().nullish(),
	auth_type: z.string().nullish(),
	collection: z.string().nullish(),
	connector_id: z.string(),
	custom_instructions: z.string().nullish(),
	database: z.string().nullish(),
	documents_dispatched: z.number().int().nullish(),
	enforce_acl: z.boolean().nullish(),
	first_data_dispatched_at: z.string().nullish(),
	last_attempted_sync_at: z.string().nullish(),
	last_error: z.string().nullish(),
	last_successful_sync_at: z.string().nullish(),
	lifecycle: z.string().nullish(),
	name: z.string().nullish(),
	needs_reauth: z.boolean().nullish(),
	needs_reauth_at: z.string().nullish(),
	needs_reauth_reason: z.string().nullish(),
	next_sync_at: z.string().nullish(),
	paused: z.boolean().nullish(),
	paused_at: z.string().nullish(),
	paused_reason: z.string().nullish(),
	provider: z.string().nullish(),
	provider_account_scope: z.string().nullish(),
	resources_pending_first_sync: z.number().int().nullish(),
	sync_blocked: z.boolean().nullish(),
	sync_blocked_at: z.string().nullish(),
	sync_blocked_reason: z.string().nullish(),
	sync_interval_seconds: z.number().int().nullish(),
	sync_status: z.string().nullish(),
};

const ConnectorSummarySchema = z
	.object({ ...ConnectorSummaryFieldsSchema })
	.loose();

const ConnectorsListInputSchema = z.object({
	provider: z
		.string()
		.optional()
		.describe('Filter by provider, for example `slack`.'),
	include: z
		.enum(['health'])
		.optional()
		.describe(
			'`health` adds each connector health rollup. Any other value is rejected.',
		),
});

export type ConnectorsListInput = z.input<typeof ConnectorsListInputSchema>;

const HealthCountsSchema = z
	.object({
		resources_failing: z.number().int().nullish(),
		resources_retrying: z.number().int().nullish(),
	})
	.loose();

const ConnectorsListResponseSchema = z
	.object({
		connectors: z.array(ConnectorSummarySchema),
		connector_limit: z
			.object({
				count: z.number().int().nullish(),
				limit: z.number().int().nullish(),
				message: z.string().nullish(),
				plan: z.string().nullish(),
			})
			.loose()
			.nullish(),
		// unknown: per-provider health payloads are provider-defined.
		health: z.record(z.string(), z.unknown()).nullish(),
		health_counts: z
			.record(z.string(), HealthCountsSchema)
			.nullish()
			.describe('Per-provider failing and retrying resource counts.'),
		plan_cap: z
			.object({
				message: z.string().nullish(),
				meter: z.string().nullish(),
				plan: z.string().nullish(),
			})
			.loose()
			.nullish(),
	})
	.loose();

export type ConnectorsListResponse = z.infer<
	typeof ConnectorsListResponseSchema
>;

const ConnectorsCreateInputSchema = z.object({
	provider: z
		.string()
		.min(1)
		.describe(
			'Provider to connect, for example `slack`, `gmail` or `github`. List them with connectors.providers.',
		),
	name: z.string().optional().describe('Readable name for the connector.'),
	auth_type: z
		.string()
		.optional()
		.describe(
			'Provider authentication method, where the provider offers several.',
		),
	database: DatabaseNameSchema.optional().describe(
		'Database the connector syncs into.',
	),
	collection: CollectionNameSchema.optional(),
	credential_id: z
		.string()
		.optional()
		.describe('Saved credential to use instead of inline `credentials`.'),
	credentials: z
		// unknown: provider-specific credential keys; HydraDB publishes no schema.
		.record(z.string(), z.unknown())
		.optional()
		.describe(
			'Provider credentials as name-value pairs; the shape comes from the provider `credential_schema`.',
		),
	enforce_acl: z
		.boolean()
		.optional()
		.describe('Restrict retrieval to the resource ACLs from the provider.'),
	custom_instructions: z
		.string()
		.optional()
		.describe('Extra instructions applied while indexing this connector.'),
	provider_account_scope: z
		.string()
		.optional()
		.describe(
			'Account scope when the provider offers several, for example `personal` or `shared`.',
		),
	sync_interval_seconds: z
		.number()
		.int()
		.positive()
		.optional()
		.describe('Seconds between automatic syncs.'),
});

export type ConnectorsCreateInput = z.input<typeof ConnectorsCreateInputSchema>;

const ConnectorsCreateResponseSchema = z
	.object({
		...ConnectorSummaryFieldsSchema,
		first_sync_at: z.string().nullish(),
		message: z.string().nullish(),
	})
	.loose();

export type ConnectorsCreateResponse = z.infer<
	typeof ConnectorsCreateResponseSchema
>;

// ── connectors.providers ──────────────────────────────────────────────────

const ProviderFieldSchema = z
	.object({
		name: z.string().nullish(),
		data_type: z.string().nullish(),
		filter_key: z.string().nullish(),
	})
	.loose();

const TokenScopeSchema = z
	.object({
		id: z.string().nullish(),
		required: z.boolean().nullish(),
		reason: z.string().nullish(),
	})
	.loose();

// One route answers two shapes: the provider list without `id`, one provider
// detail with it. Both modeled, the absent one stays undefined.
const ConnectorsProvidersInputSchema = z.object({
	id: z
		.string()
		.optional()
		.describe(
			'Provider name, for example `slack`. Omit it to list every supported provider.',
		),
});

export type ConnectorsProvidersInput = z.input<
	typeof ConnectorsProvidersInputSchema
>;

const ProviderSummarySchema = z
	.object({
		provider: z.string().nullish(),
		category: z.string().nullish(),
		acl_supported: z.boolean().nullish(),
		acl_description: z.string().nullish(),
		is_alpha: z.boolean().nullish(),
		is_beta: z.boolean().nullish(),
		moveit_support: z.boolean().nullish(),
		rank: z.number().int().nullish(),
		supported: z.boolean().nullish(),
		webhook_support: z.boolean().nullish(),
	})
	.loose();

const ConnectorsProvidersResponseSchema = z
	.object({
		providers: z.array(ProviderSummarySchema).nullish(),
		provider: z.string().nullish(),
		connector_type: z.string().nullish(),
		indexed_object_types: z.array(z.string()).nullish(),
		searchable_fields: z.array(ProviderFieldSchema).nullish(),
		filterable_fields: z.array(ProviderFieldSchema).nullish(),
		// unknown: provider-specific credential keys; HydraDB publishes no schema.
		credential_schema: z.record(z.string(), z.unknown()).nullish(),
		setup_guide: z.array(z.string()).nullish(),
		token_scopes: z.array(TokenScopeSchema).nullish(),
		token_scopes_note: z.string().nullish(),
	})
	.loose();

export type ConnectorsProvidersResponse = z.infer<
	typeof ConnectorsProvidersResponseSchema
>;

// ── connectors.get / update / remove ──────────────────────────────────────

const ConnectorIdInputSchema = z.object({
	id: z
		.string()
		.min(1)
		.describe('Connector ID, from connectors.list or the create response.'),
});

const ConnectorsGetInputSchema = ConnectorIdInputSchema;

export type ConnectorsGetInput = z.input<typeof ConnectorsGetInputSchema>;

const ConnectorsGetResponseSchema = z
	.object({ ...ConnectorSummaryFieldsSchema })
	.loose();

export type ConnectorsGetResponse = z.infer<typeof ConnectorsGetResponseSchema>;

const ConnectorsUpdateInputSchema = z.object({
	id: ConnectorIdInputSchema.shape.id,
	credentials: z
		// unknown: provider-specific credential keys; HydraDB publishes no schema.
		.record(z.string(), z.unknown())
		.optional()
		.describe('Replacement provider credentials.'),
	custom_instructions: z
		.string()
		.optional()
		.describe('Replacement indexing instructions.'),
	enforce_acl: z.boolean().optional(),
	sync_interval_seconds: z
		.number()
		.int()
		.positive()
		.optional()
		.describe('New interval between automatic syncs.'),
});

export type ConnectorsUpdateInput = z.input<typeof ConnectorsUpdateInputSchema>;

const ConnectorsUpdateResponseSchema = z
	.object({
		connector_id: z.string(),
		credentials_updated: z.boolean().nullish(),
		custom_instructions_updated: z.boolean().nullish(),
		enforce_acl: z.boolean().nullish(),
		max_sync_interval_seconds: z.number().int().nullish(),
		min_sync_interval_seconds: z.number().int().nullish(),
		next_sync_at: z.string().nullish(),
		sync_interval_seconds: z.number().int().nullish(),
	})
	.loose();

export type ConnectorsUpdateResponse = z.infer<
	typeof ConnectorsUpdateResponseSchema
>;

const ConnectorsRemoveInputSchema = ConnectorIdInputSchema;

export type ConnectorsRemoveInput = z.input<typeof ConnectorsRemoveInputSchema>;

const ConnectorsRemoveResponseSchema = z
	.object({
		connector_id: z.string(),
		deleted: z.boolean().nullish(),
	})
	.loose();

export type ConnectorsRemoveResponse = z.infer<
	typeof ConnectorsRemoveResponseSchema
>;

// ── connectors.configure / discover ───────────────────────────────────────

const ConfigureResourceInputSchema = z.object({
	resource_id: z
		.string()
		.min(1)
		.describe(
			'Resource ID from connectors.discover or connectors.listResources.',
		),
	resource_type: z
		.string()
		.optional()
		.describe('Provider resource type, for example `channel` or `repository`.'),
	name: z.string().optional(),
	acl: z
		.array(z.string().min(1))
		.optional()
		.describe('Principals allowed to retrieve this resource.'),
	database: z.string().optional().describe('Per-resource database override.'),
	collection: z
		.string()
		.optional()
		.describe('Per-resource collection override.'),
	// unknown: free-form provider metadata; HydraDB does not type its fields.
	metadata: z.record(z.string(), z.unknown()).optional(),
	// unknown: free-form provider metadata; HydraDB does not type its fields.
	additional_metadata: z.record(z.string(), z.unknown()).optional(),
	custom_instructions: z.string().optional(),
	sync_mode: z
		.enum(['rescan', 'new_only'])
		.optional()
		.describe(
			'`rescan` re-reads existing content; `new_only` indexes from now on.',
		),
	calendar_binding: z
		.object({
			calendar_id: z.string().min(1),
			connector_id: z.string().min(1),
			resource_id: z.string().min(1),
		})
		.loose()
		.optional()
		.describe('Binds a calendar resource to the calendar it mirrors.'),
});

const ConnectorsConfigureInputSchema = z.object({
	id: ConnectorIdInputSchema.shape.id,
	resources: z
		.array(ConfigureResourceInputSchema)
		.min(1)
		.describe('Resources to configure, replacing the previous selection.'),
	full_visibility_roles: z
		.array(z.string().min(1))
		.optional()
		.describe('Roles that see every document regardless of ACL.'),
	lookback_days: z
		.number()
		.int()
		.positive()
		.optional()
		.describe('Days of history to backfill.'),
	table_configs: z
		.array(
			z
				.object({
					table: z.string().min(1),
					replication_key: z.string().optional(),
					change_history: z.string().optional(),
				})
				.loose(),
		)
		.optional()
		.describe('Per-table settings for database-style providers.'),
});

export type ConnectorsConfigureInput = z.input<
	typeof ConnectorsConfigureInputSchema
>;

const ConnectorsConfigureResponseSchema = z
	.object({
		connector_id: z.string(),
		backfill: z.boolean().nullish(),
		configured: z.number().int().nullish(),
		first_sync_at: z.string().nullish(),
		message: z.string().nullish(),
		unverified: z.array(z.string()).nullish(),
		warnings: z.array(z.string()).nullish(),
	})
	.loose();

export type ConnectorsConfigureResponse = z.infer<
	typeof ConnectorsConfigureResponseSchema
>;

const DiscoveredResourceSchema = z
	.object({
		id: z.string().nullish(),
		name: z.string().nullish(),
		resource_type: z.string().nullish(),
		// unknown: free-form provider metadata; HydraDB does not type its fields.
		metadata: z.record(z.string(), z.unknown()).nullish(),
	})
	.loose();

const ConnectorsDiscoverInputSchema = z.object({
	id: ConnectorIdInputSchema.shape.id,
	cursor: z
		.string()
		.optional()
		.describe('Opaque pagination cursor from the previous `next_cursor`.'),
	limit: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Resources per page, from 1 to 100; larger values are clamped.'),
});

export type ConnectorsDiscoverInput = z.input<
	typeof ConnectorsDiscoverInputSchema
>;

// Provider groups appear only for providers that return them.
const ConnectorsDiscoverResponseSchema = z
	.object({
		provider: z.string().nullish(),
		resources: z.array(DiscoveredResourceSchema).nullish(),
		channels: z.array(DiscoveredResourceSchema).nullish(),
		mailboxes: z.array(DiscoveredResourceSchema).nullish(),
		primary: z.array(DiscoveredResourceSchema).nullish(),
		shared: z.array(DiscoveredResourceSchema).nullish(),
		repos: z.array(DiscoveredResourceSchema).nullish(),
		pages: z.array(DiscoveredResourceSchema).nullish(),
		databases: z.array(DiscoveredResourceSchema).nullish(),
		projects: z.array(DiscoveredResourceSchema).nullish(),
		teams: z.array(DiscoveredResourceSchema).nullish(),
		other: z.array(DiscoveredResourceSchema).nullish(),
		has_more: z.boolean().nullish(),
		next_cursor: z.string().nullish(),
		google_group_membership_resolves: z.boolean().nullish(),
	})
	.loose();

export type ConnectorsDiscoverResponse = z.infer<
	typeof ConnectorsDiscoverResponseSchema
>;

// ── connectors.pause / resume / status / sync ─────────────────────────────

const PauseResumeResponseSchema = z
	.object({
		connector_id: z.string(),
		paused: z.boolean().nullish(),
		paused_at: z.string().nullish(),
	})
	.loose();

export type PauseResumeResponse = z.infer<typeof PauseResumeResponseSchema>;

const ConnectorsPauseInputSchema = ConnectorIdInputSchema;

export type ConnectorsPauseInput = z.input<typeof ConnectorsPauseInputSchema>;

const ConnectorsResumeInputSchema = ConnectorIdInputSchema;

export type ConnectorsResumeInput = z.input<typeof ConnectorsResumeInputSchema>;

const ConnectorResourceStatusSchema = z
	.object({
		resource_id: z.string().nullish(),
		display_name: z.string().nullish(),
		status: z.string().nullish(),
		sync_state: z.string().nullish(),
		sync_blocked: z.boolean().nullish(),
		sync_blocked_at: z.string().nullish(),
		sync_blocked_reason: z.string().nullish(),
		acl_warning: z.string().nullish(),
		acl_warning_at: z.string().nullish(),
		page_acl_warning: z.string().nullish(),
		page_acl_warning_at: z.string().nullish(),
		backfill_status: z.string().nullish(),
		backfill_error: z.string().nullish(),
		backfill_error_at: z.string().nullish(),
		backfill_oldest: z.string().nullish(),
		backfill_last_error: z.string().nullish(),
		backfill_next_chunk_at: z.string().nullish(),
		backfill_retrying: z.boolean().nullish(),
		action: z.string().nullish(),
		message: z.string().nullish(),
		retryable: z.boolean().nullish(),
		checked_at: z.string().nullish(),
		consecutive_failures: z.number().int().nullish(),
		failing_since: z.string().nullish(),
		http_status: z.number().int().nullish(),
		last_progress_at: z.string().nullish(),
		last_row_count: z.number().int().nullish(),
		last_successful_sync_at: z.string().nullish(),
		next_attempt_at: z.string().nullish(),
	})
	.loose();

const ConnectorsStatusInputSchema = ConnectorIdInputSchema;

export type ConnectorsStatusInput = z.input<typeof ConnectorsStatusInputSchema>;

const ConnectorsStatusResponseSchema = z
	.object({
		connector_id: z.string(),
		status: z.string().nullish(),
		lifecycle: z.string().nullish(),
		sync_status: z.string().nullish(),
		provider: z.string().nullish(),
		error: z
			.object({
				code: z.string().nullish(),
				message: z.string().nullish(),
				failure_class: z.string().nullish(),
				action: z.string().nullish(),
				retryable: z.boolean().nullish(),
				detected_at: z.string().nullish(),
			})
			.loose()
			.nullish(),
		last_attempted_sync_at: z.string().nullish(),
		last_successful_sync_at: z.string().nullish(),
		next_sync_at: z.string().nullish(),
		resources_failing: z.number().int().nullish(),
		resources_retrying: z.number().int().nullish(),
		resources: z.array(ConnectorResourceStatusSchema).nullish(),
		plan_cap: z
			.object({
				message: z.string().nullish(),
				meter: z.string().nullish(),
				plan: z.string().nullish(),
			})
			.loose()
			.nullish(),
	})
	.loose();

export type ConnectorsStatusResponse = z.infer<
	typeof ConnectorsStatusResponseSchema
>;

const ConnectorsSyncInputSchema = ConnectorIdInputSchema;

export type ConnectorsSyncInput = z.input<typeof ConnectorsSyncInputSchema>;

const ConnectorsSyncResponseSchema = z
	.object({
		run_id: z.string().nullish(),
		workflow_id: z.string().nullish(),
	})
	.loose();

export type ConnectorsSyncResponse = z.infer<
	typeof ConnectorsSyncResponseSchema
>;

// ── connectors resources ──────────────────────────────────────────────────

const ConnectorResourceFieldsSchema = {
	resource_id: z.string(),
	connector_id: z.string().nullish(),
	resource_type: z.string().nullish(),
	display_name: z.string().nullish(),
	status: z.string().nullish(),
	acl: z.array(z.string()).nullish(),
	acl_warning: z.string().nullish(),
	acl_warning_at: z.string().nullish(),
	page_acl_warning: z.string().nullish(),
	page_acl_warning_at: z.string().nullish(),
	// unknown: free-form provider metadata; HydraDB does not type its fields.
	additional_metadata: z.record(z.string(), z.unknown()).nullish(),
	backfill_error: z.string().nullish(),
	backfill_error_at: z.string().nullish(),
	backfill_oldest: z.string().nullish(),
	collection_override: z.string().nullish(),
	custom_instructions: z.string().nullish(),
	database_override: z.string().nullish(),
	// unknown: free-form filters, keyed by provider-defined field names.
	filters: z.record(z.string(), z.unknown()).nullish(),
	// unknown: free-form provider metadata; HydraDB does not type its fields.
	metadata: z.record(z.string(), z.unknown()).nullish(),
	provider_cursor: z.string().nullish(),
	// unknown: provider sync state, shaped by the source connector.
	provider_metadata: z.record(z.string(), z.unknown()).nullish(),
	sync_blocked: z.boolean().nullish(),
	sync_blocked_at: z.string().nullish(),
	sync_blocked_reason: z.string().nullish(),
};

const ConnectorResourceSchema = z
	.object({ ...ConnectorResourceFieldsSchema })
	.loose();

const ConnectorsListResourcesInputSchema = ConnectorIdInputSchema;

export type ConnectorsListResourcesInput = z.input<
	typeof ConnectorsListResourcesInputSchema
>;

const ConnectorsListResourcesResponseSchema = z
	.object({
		resources: z.array(ConnectorResourceSchema),
	})
	.loose();

export type ConnectorsListResourcesResponse = z.infer<
	typeof ConnectorsListResourcesResponseSchema
>;

const ConnectorsCreateResourceInputSchema = z.object({
	id: ConnectorIdInputSchema.shape.id,
	resource_id: z
		.string()
		.min(1)
		.describe('Provider resource ID, for example the channel or repo ID.'),
	resource_type: z.string().optional(),
	display_name: z.string().optional(),
	acl: z.array(z.string().min(1)).optional(),
	database_override: z.string().optional(),
	collection_override: z.string().optional(),
	// unknown: free-form filters, keyed by provider-defined field names.
	filters: z.record(z.string(), z.unknown()).optional(),
	// unknown: free-form provider metadata; HydraDB does not type its fields.
	metadata: z.record(z.string(), z.unknown()).optional(),
	// unknown: free-form provider metadata; HydraDB does not type its fields.
	additional_metadata: z.record(z.string(), z.unknown()).optional(),
	custom_instructions: z.string().optional(),
	// unknown: provider sync state, shaped by the source connector.
	provider_metadata: z.record(z.string(), z.unknown()).optional(),
});

export type ConnectorsCreateResourceInput = z.input<
	typeof ConnectorsCreateResourceInputSchema
>;

const ConnectorsCreateResourceResponseSchema = z
	.object({
		...ConnectorResourceFieldsSchema,
		unverified: z.array(z.string()).nullish(),
		warnings: z.array(z.string()).nullish(),
	})
	.loose();

export type ConnectorsCreateResourceResponse = z.infer<
	typeof ConnectorsCreateResourceResponseSchema
>;

const ConnectorsRemoveResourceInputSchema = z.object({
	id: ConnectorIdInputSchema.shape.id,
	resource_id: z
		.string()
		.min(1)
		.describe('The resource to remove, its indexed data included.'),
});

export type ConnectorsRemoveResourceInput = z.input<
	typeof ConnectorsRemoveResourceInputSchema
>;

const ConnectorsRemoveResourceResponseSchema = z
	.object({
		connector_id: z.string(),
		resource_id: z.string(),
		deleted: z.boolean().nullish(),
	})
	.loose();

export type ConnectorsRemoveResourceResponse = z.infer<
	typeof ConnectorsRemoveResourceResponseSchema
>;

const ConnectorsUpdateResourceInputSchema = z.object({
	id: ConnectorIdInputSchema.shape.id,
	resource_id: ConnectorIdInputSchema.shape.id.describe(
		'Resource whose ACL rule or instructions change.',
	),
	acl: z
		.array(z.string().min(1))
		.optional()
		.describe('Replacement resource ACL.'),
	custom_instructions: z
		.string()
		.optional()
		.describe('Replacement resource instructions.'),
});

export type ConnectorsUpdateResourceInput = z.input<
	typeof ConnectorsUpdateResourceInputSchema
>;

const ConnectorsUpdateResourceResponseSchema = z
	.object({
		connector_id: z.string(),
		resource_id: z.string(),
		acl: z.array(z.string()).nullish(),
		custom_instructions: z.string().nullish(),
		custom_instructions_updated: z.boolean().nullish(),
	})
	.loose();

export type ConnectorsUpdateResourceResponse = z.infer<
	typeof ConnectorsUpdateResourceResponseSchema
>;

// ── feedback.create ───────────────────────────────────────────────────────

export const HYDRADB_MAX_FEEDBACK_LENGTH = 8000;
export const HYDRADB_MAX_FEEDBACK_METADATA_KEYS = 20;

const FeedbackGroundTruthInputSchema = z
	.object({
		answer: z
			.string()
			.max(HYDRADB_MAX_FEEDBACK_LENGTH)
			.optional()
			.describe('The answer a correct system would have produced.'),
		source_ids: z
			.array(z.string().min(1).max(256))
			.max(100)
			.optional()
			.describe(
				'IDs of the sources that contain the right answer, at most 100.',
			),
	})
	.superRefine((groundTruth, ctx) => {
		if (!groundTruth.answer && !groundTruth.source_ids?.length) {
			ctx.addIssue({
				code: 'custom',
				message: 'Set `answer` or `source_ids` inside `ground_truth`.',
			});
		}
	});

const FeedbackCreateInputSchema = z
	.object({
		request_id: z
			.string()
			.uuid()
			.describe('Pass the query.search result’s requestId as request_id.'),
		rating: z
			.enum(['positive', 'negative', 'neutral'])
			.optional()
			.describe('How good the query results were.'),
		feedback: z
			.string()
			.max(HYDRADB_MAX_FEEDBACK_LENGTH)
			.optional()
			.describe(
				'Free-text comment. Required unless `ground_truth` is supplied.',
			),
		ground_truth: FeedbackGroundTruthInputSchema.optional(),
		source: z
			.enum(['user', 'agent'])
			.optional()
			.describe('Who produced this feedback.'),
		database: DatabaseNameSchema.optional(),
		collection: CollectionNameSchema.optional(),
		metadata: z
			.record(z.string().min(1).max(64), z.string().max(512))
			.optional()
			.describe(
				'Key-value context stored alongside the feedback, at most 20 entries; keys up to 64 and values up to 512 characters.',
			),
	})
	.superRefine((input, ctx) => {
		if (input.collection && !input.database) {
			ctx.addIssue({
				code: 'custom',
				message:
					'A collection is scoped to a database, so send `database` alongside it.',
			});
		}
		if (
			!input.feedback &&
			!input.ground_truth?.answer &&
			!input.ground_truth?.source_ids?.length
		) {
			ctx.addIssue({
				code: 'custom',
				message: 'Send `feedback` or `ground_truth`.',
			});
		}
		if (
			input.metadata &&
			Object.keys(input.metadata).length > HYDRADB_MAX_FEEDBACK_METADATA_KEYS
		) {
			ctx.addIssue({
				code: 'custom',
				message: '`metadata` carries more than 20 entries.',
			});
		}
	});

export type FeedbackCreateInput = z.input<typeof FeedbackCreateInputSchema>;

const FeedbackCreateResponseSchema = z
	.object({
		created_at: z.string().nullish(),
		feedback_id: z.string().nullish(),
		message: z.string().nullish(),
		recorded: z.boolean().nullish(),
		request_id: z.string().nullish(),
	})
	.loose();

export type FeedbackCreateResponse = z.infer<
	typeof FeedbackCreateResponseSchema
>;

// ── webhooks ──────────────────────────────────────────────────────────────

// One webhook per organization: register, get and remove address
// /webhooks/indexing itself, with no ID segment. Delivery IDs are the only
// path parameters in the group.
export const HYDRADB_MIN_SIGNING_SECRET_LENGTH = 16;

const WebhooksNoInputSchema = z.object({});

const WebhooksGetInputSchema = WebhooksNoInputSchema;

export type WebhooksGetInput = z.input<typeof WebhooksGetInputSchema>;

const WebhooksRemoveInputSchema = WebhooksNoInputSchema;

export type WebhooksRemoveInput = z.input<typeof WebhooksRemoveInputSchema>;

// Signing secrets are never logged or put in error messages; they exist only
// in the request body and, once, in the response of register/setSigningSecret.
const SigningSecretInputSchema = z
	.string()
	.min(HYDRADB_MIN_SIGNING_SECRET_LENGTH)
	.describe(
		'Secret that signs deliveries: `X-HydraDB-Signature: sha256=<hex>` is the HMAC-SHA256 of the raw body keyed by it. At least 16 characters.',
	);

const WebhooksRegisterInputSchema = z
	.object({
		url: z
			.string()
			.min(1)
			.optional()
			.describe('Endpoint URL to deliver webhook events to.'),
		event_types: z
			.array(z.string().min(1))
			.optional()
			.describe(
				'Event types to subscribe to, for example `indexing.status_changed`.',
			),
		signing_secret: SigningSecretInputSchema.optional().describe(
			'Omit it to keep any existing secret.',
		),
		generate_signing_secret: z
			.boolean()
			.optional()
			.describe(
				'Generate a signing secret in this request. It is returned once and cannot be retrieved later.',
			),
	})
	.superRefine((input, ctx) => {
		if (input.signing_secret && input.generate_signing_secret === true) {
			ctx.addIssue({
				code: 'custom',
				message:
					'Send `signing_secret` or `generate_signing_secret`, not both.',
			});
		}
	});

export type WebhooksRegisterInput = z.input<typeof WebhooksRegisterInputSchema>;

const WebhooksRegisterResponseSchema = z
	.object({
		registered: z.boolean(),
		message: z.string().nullish(),
		url: z.string().nullish(),
		event_types: z.array(z.string()).nullish(),
		// Returned once, on registration: store it if you need it.
		signing_secret: z.string().nullish(),
		signing_secret_configured: z.boolean().nullish(),
	})
	.loose();

export type WebhooksRegisterResponse = z.infer<
	typeof WebhooksRegisterResponseSchema
>;

const WebhooksGetResponseSchema = z
	.object({
		registered: z.boolean(),
		url: z.string().nullish(),
		event_types: z.array(z.string()).nullish(),
		signing_secret_configured: z.boolean().nullish(),
	})
	.loose();

export type WebhooksGetResponse = z.infer<typeof WebhooksGetResponseSchema>;

const WebhooksRemoveResponseSchema = z
	.object({
		deleted: z.boolean(),
		message: z.string().nullish(),
	})
	.loose();

export type WebhooksRemoveResponse = z.infer<
	typeof WebhooksRemoveResponseSchema
>;

// The delivery states; separate from the indexing outcome.
const WebhooksDeliveryStatusFilterSchema = z
	.enum(['pending', 'sweeping', 'delivered', 'failed', 'permanently_failed'])
	.optional()
	.describe('Only return deliveries in this state.');

export const HYDRADB_WEBHOOK_DELIVERIES_DEFAULT_LIMIT = 20;

const WebhooksListDeliveriesInputSchema = z.object({
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			`Maximum deliveries to return, from 1 to 100. Default ${HYDRADB_WEBHOOK_DELIVERIES_DEFAULT_LIMIT}.`,
		),
	cursor: z
		.string()
		.optional()
		.describe(
			'The `next_cursor` from the previous page, passed back unchanged.',
		),
	status: WebhooksDeliveryStatusFilterSchema,
});

export type WebhooksListDeliveriesInput = z.input<
	typeof WebhooksListDeliveriesInputSchema
>;

// Delivery record. Internal ids (`tenant_id`, deprecated `sub_tenant_id`) are
// not modeled; `.loose()` still passes them through.
const WebhooksDeliveryItemSchema = z
	.object({
		delivery_id: z.string(),
		status: z.string().nullish(),
		event_type: z.string().nullish(),
		event_at: z.string().nullish(),
		indexing_status: z
			.string()
			.nullish()
			.describe(
				'Indexing outcome: `completed` or `success` for success, `errored` for failure. Separate from the delivery status.',
			),
		attempts: z.number().int().nullish(),
		doc_id: z.string().nullish(),
		database: z.string().nullish(),
		collection: z.string().nullish(),
		webhook_url: z.string().nullish(),
		error_code: z.string().nullish(),
		error_message: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	})
	.loose();

const WebhooksListDeliveriesResponseSchema = z
	.object({
		deliveries: z.array(WebhooksDeliveryItemSchema),
		count: z.number().int().nullish(),
		next_cursor: z
			.string()
			.nullish()
			.describe('Cursor for the next page, or null on the last page.'),
	})
	.loose();

export type WebhooksListDeliveriesResponse = z.infer<
	typeof WebhooksListDeliveriesResponseSchema
>;

const DeliveryIdInputSchema = z.object({
	delivery_id: z
		.string()
		.min(1)
		.describe('Delivery ID, from webhooks.listDeliveries.'),
});

const WebhooksGetDeliveryInputSchema = DeliveryIdInputSchema;

export type WebhooksGetDeliveryInput = z.input<
	typeof WebhooksGetDeliveryInputSchema
>;

// The envelope data is the delivery record itself.
const WebhooksGetDeliveryResponseSchema = WebhooksDeliveryItemSchema;

export type WebhooksGetDeliveryResponse = z.infer<
	typeof WebhooksGetDeliveryResponseSchema
>;

const WebhooksRetryDeliveryInputSchema = DeliveryIdInputSchema;

export type WebhooksRetryDeliveryInput = z.input<
	typeof WebhooksRetryDeliveryInputSchema
>;

const WebhooksRetryDeliveryResponseSchema = z
	.object({
		delivery_id: z.string(),
		queued: z.boolean().nullish(),
		message: z.string().nullish(),
	})
	.loose();

export type WebhooksRetryDeliveryResponse = z.infer<
	typeof WebhooksRetryDeliveryResponseSchema
>;

const WebhooksSetSigningSecretInputSchema = z.object({
	signing_secret: SigningSecretInputSchema.optional().describe(
		'Omit it to have HydraDB generate one; send at least 16 characters to set your own. Null is not accepted.',
	),
});

export type WebhooksSetSigningSecretInput = z.input<
	typeof WebhooksSetSigningSecretInputSchema
>;

const WebhooksSetSigningSecretResponseSchema = z
	.object({
		signing_secret: z.string(),
		generated: z.boolean().nullish(),
		message: z.string().nullish(),
	})
	.loose();

export type WebhooksSetSigningSecretResponse = z.infer<
	typeof WebhooksSetSigningSecretResponseSchema
>;

const WebhooksDisableSigningSecretInputSchema = WebhooksNoInputSchema;

export type WebhooksDisableSigningSecretInput = z.input<
	typeof WebhooksDisableSigningSecretInputSchema
>;

// The disable route answers the same body as a registration.
const WebhooksDisableSigningSecretResponseSchema =
	WebhooksRegisterResponseSchema;

export type WebhooksDisableSigningSecretResponse = z.infer<
	typeof WebhooksDisableSigningSecretResponseSchema
>;

const WebhooksTestInputSchema = WebhooksNoInputSchema;

export type WebhooksTestInput = z.input<typeof WebhooksTestInputSchema>;

const WebhooksTestResponseSchema = z
	.object({
		delivered: z.boolean(),
		status_code: z.number().int().nullish(),
		message: z.string().nullish(),
	})
	.loose();

export type WebhooksTestResponse = z.infer<typeof WebhooksTestResponseSchema>;

// ── Registry ──────────────────────────────────────────────────────────────

export type HydraDbEndpointInputs = {
	databasesList: DatabasesListInput;
	databasesCreate: DatabasesCreateInput;
	databasesRemove: DatabasesRemoveInput;
	databasesListCollections: DatabasesListCollectionsInput;
	databasesRemoveCollection: DatabasesRemoveCollectionInput;
	databasesStats: DatabasesStatsInput;
	databasesStatus: DatabasesStatusInput;
	databasesGetMetadataSchema: DatabasesGetMetadataSchemaInput;
	databasesUpdateMetadataSchema: DatabasesUpdateMetadataSchemaInput;
	contextIngest: ContextIngestInput;
	contextList: ContextListInput;
	contextGet: ContextGetInput;
	contextRemove: ContextRemoveInput;
	contextRelations: ContextRelationsInput;
	contextStatus: ContextStatusInput;
	contextSubgraph: ContextSubgraphInput;
	contextGetSubgraph: ContextGetSubgraphInput;
	contextUpdateMetadata: ContextUpdateMetadataInput;
	querySearch: QuerySearchInput;
	byogQueryManaged: ByogQueryManagedInput;
	byogListCollections: ByogListCollectionsInput;
	byogRemoveCollection: ByogRemoveCollectionInput;
	byogCreateDatabase: ByogCreateDatabaseInput;
	byogRemoveDatabase: ByogRemoveDatabaseInput;
	byogQuery: ByogQueryInput;
	connectorsList: ConnectorsListInput;
	connectorsCreate: ConnectorsCreateInput;
	connectorsProviders: ConnectorsProvidersInput;
	connectorsGet: ConnectorsGetInput;
	connectorsUpdate: ConnectorsUpdateInput;
	connectorsRemove: ConnectorsRemoveInput;
	connectorsConfigure: ConnectorsConfigureInput;
	connectorsDiscover: ConnectorsDiscoverInput;
	connectorsPause: ConnectorsPauseInput;
	connectorsResume: ConnectorsResumeInput;
	connectorsStatus: ConnectorsStatusInput;
	connectorsSync: ConnectorsSyncInput;
	connectorsListResources: ConnectorsListResourcesInput;
	connectorsCreateResource: ConnectorsCreateResourceInput;
	connectorsRemoveResource: ConnectorsRemoveResourceInput;
	connectorsUpdateResource: ConnectorsUpdateResourceInput;
	feedbackCreate: FeedbackCreateInput;
	webhooksRegister: WebhooksRegisterInput;
	webhooksGet: WebhooksGetInput;
	webhooksRemove: WebhooksRemoveInput;
	webhooksListDeliveries: WebhooksListDeliveriesInput;
	webhooksGetDelivery: WebhooksGetDeliveryInput;
	webhooksRetryDelivery: WebhooksRetryDeliveryInput;
	webhooksSetSigningSecret: WebhooksSetSigningSecretInput;
	webhooksDisableSigningSecret: WebhooksDisableSigningSecretInput;
	webhooksTest: WebhooksTestInput;
};

export type HydraDbEndpointOutputs = {
	databasesList: DatabasesListResponse;
	databasesCreate: DatabasesCreateResponse;
	databasesRemove: DatabasesRemoveResponse;
	databasesListCollections: DatabasesListCollectionsResponse;
	databasesRemoveCollection: DatabasesRemoveCollectionResponse;
	databasesStats: DatabasesStatsResponse;
	databasesStatus: DatabasesStatusResponse;
	databasesGetMetadataSchema: DatabasesGetMetadataSchemaResponse;
	databasesUpdateMetadataSchema: DatabasesUpdateMetadataSchemaResponse;
	contextIngest: ContextIngestResponse;
	contextList: ContextListResponse;
	contextGet: ContextGetResponse;
	contextRemove: ContextRemoveResponse;
	contextRelations: ContextRelationsResponse;
	contextStatus: ContextStatusResponse;
	contextSubgraph: ContextSubgraphResponse;
	contextGetSubgraph: ContextSubgraphResponse;
	contextUpdateMetadata: ContextUpdateMetadataResponse;
	querySearch: QuerySearchResponse;
	byogQueryManaged: ByogQueryResponse;
	byogListCollections: ByogListCollectionsResponse;
	byogRemoveCollection: ByogRemoveCollectionResponse;
	byogCreateDatabase: ByogCreateDatabaseResponse;
	byogRemoveDatabase: ByogRemoveDatabaseResponse;
	byogQuery: ByogQueryResponse;
	connectorsList: ConnectorsListResponse;
	connectorsCreate: ConnectorsCreateResponse;
	connectorsProviders: ConnectorsProvidersResponse;
	connectorsGet: ConnectorsGetResponse;
	connectorsUpdate: ConnectorsUpdateResponse;
	connectorsRemove: ConnectorsRemoveResponse;
	connectorsConfigure: ConnectorsConfigureResponse;
	connectorsDiscover: ConnectorsDiscoverResponse;
	connectorsPause: PauseResumeResponse;
	connectorsResume: PauseResumeResponse;
	connectorsStatus: ConnectorsStatusResponse;
	connectorsSync: ConnectorsSyncResponse;
	connectorsListResources: ConnectorsListResourcesResponse;
	connectorsCreateResource: ConnectorsCreateResourceResponse;
	connectorsRemoveResource: ConnectorsRemoveResourceResponse;
	connectorsUpdateResource: ConnectorsUpdateResourceResponse;
	feedbackCreate: FeedbackCreateResponse;
	webhooksRegister: WebhooksRegisterResponse;
	webhooksGet: WebhooksGetResponse;
	webhooksRemove: WebhooksRemoveResponse;
	webhooksListDeliveries: WebhooksListDeliveriesResponse;
	webhooksGetDelivery: WebhooksGetDeliveryResponse;
	webhooksRetryDelivery: WebhooksRetryDeliveryResponse;
	webhooksSetSigningSecret: WebhooksSetSigningSecretResponse;
	webhooksDisableSigningSecret: WebhooksDisableSigningSecretResponse;
	webhooksTest: WebhooksTestResponse;
};

export const HydraDbEndpointInputSchemas = {
	databasesList: DatabasesListInputSchema,
	databasesCreate: DatabasesCreateInputSchema,
	databasesRemove: DatabasesRemoveInputSchema,
	databasesListCollections: DatabasesListCollectionsInputSchema,
	databasesRemoveCollection: DatabasesRemoveCollectionInputSchema,
	databasesStats: DatabasesStatsInputSchema,
	databasesStatus: DatabasesStatusInputSchema,
	databasesGetMetadataSchema: DatabasesGetMetadataSchemaInputSchema,
	databasesUpdateMetadataSchema: DatabasesUpdateMetadataSchemaInputSchema,
	contextIngest: ContextIngestInputSchema,
	contextList: ContextListInputSchema,
	contextGet: ContextGetInputSchema,
	contextRemove: ContextRemoveInputSchema,
	contextRelations: ContextRelationsInputSchema,
	contextStatus: ContextStatusInputSchema,
	contextSubgraph: ContextSubgraphInputSchema,
	contextGetSubgraph: ContextGetSubgraphInputSchema,
	contextUpdateMetadata: ContextUpdateMetadataInputSchema,
	querySearch: QuerySearchInputSchema,
	byogQueryManaged: ByogQueryManagedInputSchema,
	byogListCollections: ByogListCollectionsInputSchema,
	byogRemoveCollection: ByogRemoveCollectionInputSchema,
	byogCreateDatabase: ByogCreateDatabaseInputSchema,
	byogRemoveDatabase: ByogRemoveDatabaseInputSchema,
	byogQuery: ByogQueryInputSchema,
	connectorsList: ConnectorsListInputSchema,
	connectorsCreate: ConnectorsCreateInputSchema,
	connectorsProviders: ConnectorsProvidersInputSchema,
	connectorsGet: ConnectorsGetInputSchema,
	connectorsUpdate: ConnectorsUpdateInputSchema,
	connectorsRemove: ConnectorsRemoveInputSchema,
	connectorsConfigure: ConnectorsConfigureInputSchema,
	connectorsDiscover: ConnectorsDiscoverInputSchema,
	connectorsPause: ConnectorsPauseInputSchema,
	connectorsResume: ConnectorsResumeInputSchema,
	connectorsStatus: ConnectorsStatusInputSchema,
	connectorsSync: ConnectorsSyncInputSchema,
	connectorsListResources: ConnectorsListResourcesInputSchema,
	connectorsCreateResource: ConnectorsCreateResourceInputSchema,
	connectorsRemoveResource: ConnectorsRemoveResourceInputSchema,
	connectorsUpdateResource: ConnectorsUpdateResourceInputSchema,
	feedbackCreate: FeedbackCreateInputSchema,
	webhooksRegister: WebhooksRegisterInputSchema,
	webhooksGet: WebhooksGetInputSchema,
	webhooksRemove: WebhooksRemoveInputSchema,
	webhooksListDeliveries: WebhooksListDeliveriesInputSchema,
	webhooksGetDelivery: WebhooksGetDeliveryInputSchema,
	webhooksRetryDelivery: WebhooksRetryDeliveryInputSchema,
	webhooksSetSigningSecret: WebhooksSetSigningSecretInputSchema,
	webhooksDisableSigningSecret: WebhooksDisableSigningSecretInputSchema,
	webhooksTest: WebhooksTestInputSchema,
} as const;

export const HydraDbEndpointOutputSchemas = {
	databasesList: DatabasesListResponseSchema,
	databasesCreate: DatabasesCreateResponseSchema,
	databasesRemove: DatabasesRemoveResponseSchema,
	databasesListCollections: DatabasesListCollectionsResponseSchema,
	databasesRemoveCollection: DatabasesRemoveCollectionResponseSchema,
	databasesStats: DatabasesStatsResponseSchema,
	databasesStatus: DatabasesStatusResponseSchema,
	databasesGetMetadataSchema: DatabasesGetMetadataSchemaResponseSchema,
	databasesUpdateMetadataSchema: DatabasesUpdateMetadataSchemaResponseSchema,
	contextIngest: ContextIngestResponseSchema,
	contextList: ContextListResponseSchema,
	contextGet: ContextGetResponseSchema,
	contextRemove: ContextRemoveResponseSchema,
	contextRelations: ContextRelationsResponseSchema,
	contextStatus: ContextStatusResponseSchema,
	contextSubgraph: ContextSubgraphResponseSchema,
	contextGetSubgraph: ContextSubgraphResponseSchema,
	contextUpdateMetadata: ContextUpdateMetadataResponseSchema,
	querySearch: QuerySearchResponseSchema,
	byogQueryManaged: ByogQueryResponseSchema,
	byogListCollections: ByogListCollectionsResponseSchema,
	byogRemoveCollection: ByogRemoveCollectionResponseSchema,
	byogCreateDatabase: ByogCreateDatabaseResponseSchema,
	byogRemoveDatabase: ByogRemoveDatabaseResponseSchema,
	byogQuery: ByogQueryResponseSchema,
	connectorsList: ConnectorsListResponseSchema,
	connectorsCreate: ConnectorsCreateResponseSchema,
	connectorsProviders: ConnectorsProvidersResponseSchema,
	connectorsGet: ConnectorsGetResponseSchema,
	connectorsUpdate: ConnectorsUpdateResponseSchema,
	connectorsRemove: ConnectorsRemoveResponseSchema,
	connectorsConfigure: ConnectorsConfigureResponseSchema,
	connectorsDiscover: ConnectorsDiscoverResponseSchema,
	connectorsPause: PauseResumeResponseSchema,
	connectorsResume: PauseResumeResponseSchema,
	connectorsStatus: ConnectorsStatusResponseSchema,
	connectorsSync: ConnectorsSyncResponseSchema,
	connectorsListResources: ConnectorsListResourcesResponseSchema,
	connectorsCreateResource: ConnectorsCreateResourceResponseSchema,
	connectorsRemoveResource: ConnectorsRemoveResourceResponseSchema,
	connectorsUpdateResource: ConnectorsUpdateResourceResponseSchema,
	feedbackCreate: FeedbackCreateResponseSchema,
	webhooksRegister: WebhooksRegisterResponseSchema,
	webhooksGet: WebhooksGetResponseSchema,
	webhooksRemove: WebhooksRemoveResponseSchema,
	webhooksListDeliveries: WebhooksListDeliveriesResponseSchema,
	webhooksGetDelivery: WebhooksGetDeliveryResponseSchema,
	webhooksRetryDelivery: WebhooksRetryDeliveryResponseSchema,
	webhooksSetSigningSecret: WebhooksSetSigningSecretResponseSchema,
	webhooksDisableSigningSecret: WebhooksDisableSigningSecretResponseSchema,
	webhooksTest: WebhooksTestResponseSchema,
} as const;
