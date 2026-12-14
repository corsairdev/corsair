import { z } from 'zod';

const id = z.string().min(1);
// Property names and payloads depend on the workspace schema and the Notion object variant.
const fields = z.record(z.string(), z.unknown());
const pagination = {
	start_cursor: z.string().optional(),
	page_size: z.number().int().min(1).max(100).optional(),
};
const sourceId = z.object({ data_source_id: id });
const commentId = z.object({ comment_id: id });
const richText = z
	.array(
		z.union([
			z.looseObject({
				type: z.literal('text').optional(),
				text: z.object({
					content: z.string(),
					link: z.object({ url: z.string() }).nullable().optional(),
				}),
			}),
			z.looseObject({ type: z.literal('mention').optional(), mention: fields }),
			z.looseObject({
				type: z.literal('equation').optional(),
				equation: z.object({ expression: z.string() }),
			}),
		]),
	)
	.max(100);
const returnedRichText = z.array(
	z.looseObject({ type: z.string(), plain_text: z.string().optional() }),
);
const databaseParent = z.object({
	database_id: id,
	type: z.literal('database_id').optional(),
});
const source = z.looseObject({
	object: z.literal('data_source'),
	id,
	properties: fields.optional(),
	title: returnedRichText.optional(),
});
const page = z.looseObject({
	object: z.literal('page'),
	id,
	properties: fields.optional(),
});
const comment = z.looseObject({
	object: z.literal('comment'),
	id,
	discussion_id: id.optional(),
	rich_text: returnedRichText.optional(),
});
const sourceSummary = z.object({ id, name: z.string() });
const cursor = { has_more: z.boolean(), next_cursor: z.string().nullable() };
const pageOf = <T extends z.ZodType>(item: T) =>
	z.looseObject({
		object: z.literal('list'),
		results: z.array(item),
		...cursor,
	});
const sortByTime = z.object({
	timestamp: z.enum(['created_time', 'last_edited_time']),
	direction: z.enum(['ascending', 'descending']),
});
const commentContent = {
	rich_text: richText.optional(),
	markdown: z.string().optional(),
};
function hasOneContent(input: {
	rich_text?: z.infer<typeof richText>;
	markdown?: string;
}) {
	return (input.rich_text !== undefined) !== (input.markdown !== undefined);
}
export const workspaceInputs = {
	databasesListDataSources: z.object({ database_id: id }),
	dataSourcesSearch: z.object({
		...pagination,
		query: z.string().optional(),
		sort: sortByTime
			.extend({ timestamp: z.literal('last_edited_time') })
			.optional(),
	}),
	dataSourcesGet: sourceId,
	dataSourcesQuery: sourceId.extend({
		...pagination,
		filter: fields.optional(),
		sorts: z
			.array(
				z.union([
					sortByTime,
					z.object({
						property: z.string(),
						direction: z.enum(['ascending', 'descending']),
					}),
				]),
			)
			.optional(),
		filter_properties: z.array(z.string()).optional(),
		result_type: z.enum(['page', 'data_source']).optional(),
		archive_status: z.enum(['active', 'archived', 'all']).optional(),
	}),
	dataSourcesCreate: z.object({
		parent: databaseParent,
		properties: fields,
		title: richText.optional(),
		icon: fields.nullable().optional(),
	}),
	dataSourcesUpdate: sourceId.extend({
		title: richText.optional(),
		properties: fields.optional(),
		icon: fields.nullable().optional(),
		in_trash: z.boolean().optional(),
		parent: databaseParent.optional(),
	}),
	dataSourcesListTemplates: sourceId.extend({
		...pagination,
		name: z.string().optional(),
	}),
	dataSourcesCreatePage: sourceId.extend({
		properties: fields,
		children: z.array(fields).optional(),
	}),
	commentsGet: commentId,
	commentsList: z.object({ block_id: id, ...pagination }),
	commentsCreate: z
		.object({
			parent: z
				.union([z.object({ page_id: id }), z.object({ block_id: id })])
				.optional(),
			discussion_id: id.optional(),
			...commentContent,
			display_name: z
				.discriminatedUnion('type', [
					z.object({ type: z.literal('integration') }),
					z.object({ type: z.literal('user') }),
					z.object({
						type: z.literal('custom'),
						custom: z.object({ name: z.string().min(1) }),
					}),
				])
				.optional(),
			attachments: z
				.array(
					z.object({
						file_upload_id: id,
						type: z.literal('file_upload').optional(),
					}),
				)
				.max(3)
				.optional(),
		})
		.refine(
			(input) => Boolean(input.parent) !== Boolean(input.discussion_id),
			'Supply either parent or discussion_id.',
		)
		.refine(hasOneContent, 'Supply either markdown or rich_text.'),
	commentsUpdate: commentId
		.extend(commentContent)
		.refine(hasOneContent, 'Supply either markdown or rich_text.'),
	commentsDelete: commentId,
};
export const workspaceOutputs = {
	databasesListDataSources: z.array(sourceSummary),
	dataSourcesSearch: pageOf(source),
	dataSourcesGet: source,
	dataSourcesQuery: pageOf(z.discriminatedUnion('object', [page, source])),
	dataSourcesCreate: source,
	dataSourcesUpdate: source,
	dataSourcesListTemplates: z.object({
		...cursor,
		templates: z.array(
			z.object({ id, name: z.string(), is_default: z.boolean() }),
		),
	}),
	dataSourcesCreatePage: page,
	commentsGet: comment,
	commentsList: pageOf(comment),
	commentsCreate: comment,
	commentsUpdate: comment,
	commentsDelete: comment,
};
