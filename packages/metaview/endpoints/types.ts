import { z } from 'zod';
import { callMetaviewTool } from '../client';
import type { MetaviewContext } from '../index';

const value = z.string().min(1);
const nonempty = z.array(value).min(1);
const empty = z.strictObject({});
const searchTerm = z.strictObject({ search_term: value.optional() });
const filters = z.array(
	z.strictObject({
		field_id: value,
		operation: value,
		value: z.json(),
	}),
);
const result = z.object({ data: z.json() });
const searchId = z.strictObject({ search_id: value });

type Risk = 'read' | 'write' | 'destructive';

function tool<Input extends z.ZodType<Record<string, unknown>>>(
	name: string,
	input: Input,
	description: string,
	riskLevel: Risk = 'read',
	timeout = 30_000,
) {
	return {
		input,
		output: result,
		riskLevel,
		description,
		name,
		endpoint: async (ctx: MetaviewContext, args: z.input<Input>) => {
			const parsed = input.safeParse(args ?? {});
			if (!parsed.success)
				throw new Error(`Invalid arguments for Metaview ${name}.`);
			const data = await callMetaviewTool(name, parsed.data, ctx.key, timeout);
			const output = result.safeParse({ data });
			if (!output.success)
				throw new Error(`Metaview ${name} returned an invalid result.`);
			return output.data;
		},
	};
}

export const definitions = {
	'workspace.getContext': tool(
		'get_user_context',
		empty,
		'Get the connected user’s Metaview workspace and data access.',
	),
	'fields.list': tool(
		'list_fields',
		searchTerm,
		'Find interview fields and aggregation metrics available in Metaview.',
	),
	'fields.listValues': tool(
		'list_field_values',
		z.strictObject({ field_id: value, search_term: value.optional() }),
		'Find values available for a Metaview interview field.',
	),
	'conversations.search': tool(
		'search_conversations',
		z.strictObject({
			filters: filters.optional(),
			fields: nonempty.optional(),
			limit: z.number().int().positive().optional(),
		}),
		'Find interview conversations and request selected summaries, transcripts or fields. Custom fields can trigger batch evaluation.',
		'destructive',
		120_000,
	),
	'conversations.group': tool(
		'group_conversations',
		z.strictObject({
			filters: filters.optional(),
			group_by: value.optional(),
			metrics: z.array(z.json()).optional(),
		}),
		'Group interview conversations and return aggregate metrics.',
	),
	'conversations.chart': tool(
		'get_chart_data',
		z.strictObject({
			filters: filters.optional(),
			chart_inputs: z
				.array(
					z.strictObject({
						metric_id: value,
						function: value,
						interval: value,
						metric_arguments: z.record(z.string(), z.json()).optional(),
					}),
				)
				.min(1),
		}),
		'Retrieve time-series interview metrics from Metaview.',
	),
	'reports.create': tool(
		'create_report',
		z.strictObject({
			name: value,
			description: value.optional(),
			filters: filters.optional(),
			field_ids: nonempty,
		}),
		'Create a shared Metaview report with selected interview fields.',
		'write',
	),
	'noteTemplates.listGroups': tool(
		'list_note_template_groups',
		empty,
		'List Metaview note template groups.',
	),
	'applicationReviews.list': tool(
		'list_application_reviews',
		searchTerm,
		'List Metaview application reviews matching a role.',
	),
	'sourcing.listSearches': tool(
		'list_sourcing_searches',
		empty,
		'List sourcing and market research threads.',
	),
	'sourcing.getSearch': tool(
		'get_search_details',
		searchId,
		'Get the current details and progress of a sourcing search.',
	),
	'sourcing.getMessages': tool(
		'get_sourcing_messages',
		searchId,
		'Get the messages and results for a sourcing or research thread.',
	),
} as const;

export const MetaviewEndpointInputSchemas = Object.fromEntries(
	Object.entries(definitions).map(([name, definition]) => [
		name,
		definition.input,
	]),
);
export const MetaviewEndpointOutputSchemas = Object.fromEntries(
	Object.entries(definitions).map(([name, definition]) => [
		name,
		definition.output,
	]),
);

export type MetaviewEndpointInputs = {
	[Route in keyof typeof definitions]: z.input<
		(typeof definitions)[Route]['input']
	>;
};
export type MetaviewEndpointOutputs = {
	[Route in keyof typeof definitions]: z.output<
		(typeof definitions)[Route]['output']
	>;
};
