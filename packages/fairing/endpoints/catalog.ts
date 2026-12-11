// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'questions.list': define(
		'GET',
		'/questions',
		{ include_targeting: z.boolean().optional() },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						allow_other: z.boolean().nullish(),
						customer_type: z.string().nullish(),
						frequency_type: z.string().nullish(),
						id: z.number().nullish(),
						inserted_at: z.string().nullish(),
						other_placeholder: z.string().nullish(),
						prompt: z.string().nullish(),
						published_at: z.string().nullish(),
						randomize_responses: z.boolean().nullish(),
						responses: z
							.array(
								z.looseObject({
									clarification_question: z.unknown().nullish(),
									id: z.unknown().nullish(),
									value: z.unknown().nullish(),
								}),
							)
							.nullish(),
						submit_text: z.string().nullish(),
						type: z.string().nullish(),
						updated_at: z.string().nullish(),
						targeting: z
							.looseObject({
								surfaces: z.array(z.unknown()).nullish(),
								geo_targeting: z
									.looseObject({
										option: z.unknown().nullish(),
										targets: z.unknown().nullish(),
									})
									.nullish(),
								product_targeting: z
									.looseObject({
										option: z.unknown().nullish(),
										product_ids: z.unknown().nullish(),
									})
									.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['include_targeting'] },
	),
	'responses.list': define(
		'GET',
		'/responses',
		{
			starting_after: z.string().min(1).optional(),
			ending_before: z.string().min(1).optional(),
			inserted_at_min: z.iso.datetime({ offset: true }).optional(),
			inserted_at_max: z.iso.datetime({ offset: true }).optional(),
			updated_at_min: z.iso.datetime({ offset: true }).optional(),
			updated_at_max: z.iso.datetime({ offset: true }).optional(),
			sort: z
				.enum([
					'inserted_at_desc',
					'inserted_at_asc',
					'updated_at_desc',
					'updated_at_asc',
				])
				.optional(),
			limit: z.int().min(1).max(1000).optional(),
			question_id: z.int().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						available_responses: z.unknown().nullish(),
						clarification_question: z.boolean().nullish(),
						coupon_amount: z.unknown().nullish(),
						coupon_code: z.unknown().nullish(),
						coupon_type: z.unknown().nullish(),
						customer_id: z.string().nullish(),
						customer_order_count: z.number().nullish(),
						id: z.string().nullish(),
						inserted_at: z.string().nullish(),
						landing_page_path: z.unknown().nullish(),
						order_currency_code: z.string().nullish(),
						order_id: z.string().nullish(),
						order_number: z.string().nullish(),
						order_platform: z.string().nullish(),
						order_source: z.string().nullish(),
						order_total: z.union([z.string(), z.number()]).nullish(),
						order_total_usd: z.union([z.string(), z.number()]).nullish(),
						other: z.boolean().nullish(),
						other_response: z.unknown().nullish(),
						question: z.string().nullish(),
						question_id: z.number().nullish(),
						question_type: z.string().nullish(),
						referring_question: z.unknown().nullish(),
						referring_question_id: z.unknown().nullish(),
						referring_question_response: z.unknown().nullish(),
						referring_question_response_id: z.unknown().nullish(),
						referring_site: z.string().nullish(),
						response: z.string().nullish(),
						response_id: z.number().nullish(),
						response_position: z.number().nullish(),
						response_provided_at: z.string().nullish(),
						submit_delta: z.number().nullish(),
						updated_at: z.string().nullish(),
						utm_campaign: z.unknown().nullish(),
						utm_content: z.unknown().nullish(),
						utm_medium: z.unknown().nullish(),
						utm_source: z.unknown().nullish(),
						utm_term: z.unknown().nullish(),
					}),
				)
				.nullish(),
			next: z.string().nullish(),
			prev: z.string().nullish(),
		}),
		{
			query: [
				'starting_after',
				'ending_before',
				'inserted_at_min',
				'inserted_at_max',
				'updated_at_min',
				'updated_at_max',
				'sort',
				'limit',
				'question_id',
			],
			cursorPair: true,
		},
	),
	'sources.createMany': define(
		'POST',
		'/sources',
		{
			body: z.strictObject({
				sources: z
					.array(
						z.strictObject({
							name: z.string().min(1),
							channel: z.enum([
								'Podcast',
								'YouTube',
								'Instagram',
								'TikTok',
								'Facebook',
							]),
							channel_source_id: z.string().optional(),
						}),
					)
					.min(1)
					.max(100),
			}),
		},
		z.looseObject({
			created: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						channel: z.string().nullish(),
						channel_source_id: z.string().nullish(),
					}),
				)
				.nullish(),
			rejected: z
				.array(
					z.looseObject({
						source: z
							.looseObject({
								channel: z.string().nullish(),
								channel_source_id: z.string().nullish(),
							})
							.nullish(),
						errors: z
							.looseObject({ name: z.array(z.unknown()).nullish() })
							.nullish(),
					}),
				)
				.nullish(),
			summary: z
				.looseObject({
					created: z.number().nullish(),
					rejected: z.number().nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
} as const;
export const endpoints = {
	questions: {
		list: operations['questions.list'].endpoint,
	},
	responses: {
		list: operations['responses.list'].endpoint,
	},
	sources: {
		createMany: operations['sources.createMany'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'questions.list': {
		input: operations['questions.list'].input,
		output: operations['questions.list'].output,
	},
	'responses.list': {
		input: operations['responses.list'].input,
		output: operations['responses.list'].output,
	},
	'sources.createMany': {
		input: operations['sources.createMany'].input,
		output: operations['sources.createMany'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'questions.list': {
		riskLevel: 'read',
		description:
			'List questions in the Question Stream. Enable include_targeting to return the configured geographic, product, and surface targeting.',
	},
	'responses.list': {
		riskLevel: 'read',
		description:
			'List survey responses with cursor pagination. Use inserted or updated timestamps for incremental sync. Pass the last response ID as starting_after to continue.',
	},
	'sources.createMany': {
		riskLevel: 'destructive',
		description:
			'Publish up to 100 creator and media names as choices on attribution questions. Requires approved contributor access and Advanced Attribution. The response separates accepted sources from rejected rows.',
	},
} as const;
