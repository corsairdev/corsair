// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'aliases.get': define(
		'GET',
		'/aliases',
		{
			domainName: z
				.string()
				.regex(/^[^\s/:?#]+$/, 'Use a domain without a scheme or slash.')
				.optional(),
			aliasName: z
				.string()
				.refine((alias) => !alias.startsWith('/'), 'Omit the leading slash.')
				.min(1),
		},
		z
			.looseObject({
				name: z.string().nullish(),
				domainName: z.string().nullish(),
				createdAt: z.number().nullish(),
				updatedAt: z.number().nullish(),
				destinations: z
					.array(
						z.looseObject({
							country: z.string().nullish(),
							os: z.string().nullish(),
							url: z.string().nullish(),
						}),
					)
					.nullish(),
				metatags: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							content: z.string().nullish(),
						}),
					)
					.nullish(),
				snippets: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							parameters: z.record(z.string(), z.string()).nullish(),
						}),
					)
					.nullish(),
			})
			.nullable(),
		{ query: ['domainName', 'aliasName'] },
	),
	'aliases.create': define(
		'POST',
		'/aliases',
		{
			domainName: z
				.string()
				.regex(/^[^\s/:?#]+$/, 'Use a domain without a scheme or slash.')
				.optional(),
			aliasName: z
				.string()
				.refine((alias) => !alias.startsWith('/'), 'Omit the leading slash.')
				.optional(),
			body: z.strictObject({
				destinations: z
					.array(
						z.strictObject({
							country: z.string().optional(),
							os: z.string().optional(),
							url: z.url({ protocol: /^https?$/ }),
						}),
					)
					.optional(),
				metatags: z
					.array(z.strictObject({ name: z.string(), content: z.string() }))
					.optional(),
				snippets: z
					.array(
						z.strictObject({
							id: z.string(),
							parameters: z.record(z.string(), z.string()).optional(),
						}),
					)
					.optional(),
			}),
		},
		z.looseObject({
			aliasName: z.string().nullish(),
			domainName: z.string().nullish(),
			shortUrl: z.string().nullish(),
		}),
		{ body: 'body', query: ['domainName', 'aliasName'] },
	),
	'aliases.update': define(
		'PUT',
		'/aliases',
		{
			domainName: z
				.string()
				.regex(/^[^\s/:?#]+$/, 'Use a domain without a scheme or slash.')
				.optional(),
			aliasName: z
				.string()
				.refine((alias) => !alias.startsWith('/'), 'Omit the leading slash.')
				.min(1),
			body: z.strictObject({
				destinations: z
					.array(
						z.strictObject({
							country: z.string().optional(),
							os: z.string().optional(),
							url: z.url({ protocol: /^https?$/ }),
						}),
					)
					.optional(),
				metatags: z
					.array(z.strictObject({ name: z.string(), content: z.string() }))
					.optional(),
				snippets: z
					.array(
						z.strictObject({
							id: z.string(),
							parameters: z.record(z.string(), z.string()).optional(),
						}),
					)
					.optional(),
			}),
		},
		z.never(),
		{ body: 'body', query: ['domainName', 'aliasName'] },
	),
	'aliases.delete': define(
		'DELETE',
		'/aliases',
		{
			domainName: z
				.string()
				.regex(/^[^\s/:?#]+$/, 'Use a domain without a scheme or slash.')
				.optional(),
			aliasName: z
				.string()
				.refine((alias) => !alias.startsWith('/'), 'Omit the leading slash.')
				.min(1),
		},
		z.never(),
		{ query: ['domainName', 'aliasName'] },
	),
	'aliases.list': define(
		'GET',
		'/aliases/all',
		{
			domainName: z
				.string()
				.regex(/^[^\s/:?#]+$/, 'Use a domain without a scheme or slash.')
				.optional(),
			continueFrom: z.string().optional(),
			limit: z.int().min(1).max(1000).optional(),
		},
		z.looseObject({
			aliases: z.array(z.string()).nullish(),
			lastId: z.string().nullish(),
		}),
		{ query: ['domainName', 'continueFrom', 'limit'] },
	),
	'clicks.list': define(
		'GET',
		'/clicks',
		{
			continueFrom: z.string().optional(),
			limit: z.int().min(1).max(1000).optional(),
		},
		z.looseObject({
			clicks: z
				.array(
					z.looseObject({
						country: z.string().nullish(),
						os: z.string().nullish(),
						createdAt: z.number().nullish(),
						domain: z.string().nullish(),
						aliasId: z.string().nullish(),
						alias: z.string().nullish(),
						destination: z.string().nullish(),
						userAgent: z.string().nullish(),
						browser: z.string().nullish(),
						referrer: z.string().nullish(),
					}),
				)
				.nullish(),
			lastId: z.string().nullish(),
		}),
		{ query: ['continueFrom', 'limit'] },
	),
} as const;
export const endpoints = {
	aliases: {
		get: operations['aliases.get'].endpoint,
		create: operations['aliases.create'].endpoint,
		update: operations['aliases.update'].endpoint,
		delete: operations['aliases.delete'].endpoint,
		list: operations['aliases.list'].endpoint,
	},
	clicks: {
		list: operations['clicks.list'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'aliases.get': {
		input: operations['aliases.get'].input,
		output: operations['aliases.get'].output,
	},
	'aliases.create': {
		input: operations['aliases.create'].input,
		output: operations['aliases.create'].output,
	},
	'aliases.update': {
		input: operations['aliases.update'].input,
		output: operations['aliases.update'].output,
	},
	'aliases.delete': {
		input: operations['aliases.delete'].input,
		output: operations['aliases.delete'].output,
	},
	'aliases.list': {
		input: operations['aliases.list'].input,
		output: operations['aliases.list'].output,
	},
	'clicks.list': {
		input: operations['clicks.list'].input,
		output: operations['clicks.list'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'aliases.get': {
		riskLevel: 'read',
		description:
			'Get a short link by alias and domain. Returns null if the alias is absent.',
	},
	'aliases.create': {
		riskLevel: 'destructive',
		description:
			'Create and publish a short link. Omit the alias to generate one and omit the domain to use short.fyi.',
	},
	'aliases.update': {
		riskLevel: 'destructive',
		description:
			'Change a live short link. Each supplied destinations, metatags or snippets array replaces that array in full.',
	},
	'aliases.delete': {
		riskLevel: 'destructive',
		description: 'Delete a short link. Omitting the domain selects short.fyi.',
	},
	'aliases.list': {
		riskLevel: 'read',
		description:
			'List alias names for a domain, newest first. Pass lastId as continueFrom to fetch the next page.',
	},
	'clicks.list': {
		riskLevel: 'read',
		description:
			'List click records, newest first. Pass lastId as continueFrom to fetch the next page.',
	},
} as const;
