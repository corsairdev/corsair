// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'credentials.test': define(
		'GET',
		'/api/test-key',
		{},
		z.object({ ok: z.literal(true), status: z.literal(200) }),
		{ statusOnly: true },
	),
	'emails.find': define(
		'POST',
		'/job/find_email',
		{
			body: z.strictObject({
				fullName: z.string().min(1),
				domain: z.string().min(1),
				linkedinStandardProfileURL: z.url({ protocol: /^https$/ }).optional(),
				realtime: z.boolean().default(true),
				customData: z.string().optional(),
				strictNameMatches: z.boolean().optional(),
			}),
		},
		z.record(z.string(), z.json()),
		{ body: true, long: true },
	),
	'emails.verify': define(
		'POST',
		'/job/verify_email',
		{
			body: z.strictObject({
				email: z.email(),
				realtime: z.boolean().default(true),
				customData: z.string().optional(),
				treatAliasesAsValid: z.boolean().optional(),
			}),
		},
		z.record(z.string(), z.json()),
		{ body: true, long: true },
	),
	'credits.getBalance': define(
		'GET',
		'/credit',
		{},
		z.record(z.string(), z.json()),
		{},
	),
	'jobs.get': define(
		'GET',
		'/job',
		{ id: z.string().min(1) },
		z.record(z.string(), z.json()),
		{ jobId: true },
	),
} as const;
export const endpoints = {
	credentials: {
		test: operations['credentials.test'].endpoint,
	},
	emails: {
		find: operations['emails.find'].endpoint,
		verify: operations['emails.verify'].endpoint,
	},
	credits: {
		getBalance: operations['credits.getBalance'].endpoint,
	},
	jobs: {
		get: operations['jobs.get'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'credentials.test': {
		input: operations['credentials.test'].input,
		output: operations['credentials.test'].output,
	},
	'emails.find': {
		input: operations['emails.find'].input,
		output: operations['emails.find'].output,
	},
	'emails.verify': {
		input: operations['emails.verify'].input,
		output: operations['emails.verify'].output,
	},
	'credits.getBalance': {
		input: operations['credits.getBalance'].input,
		output: operations['credits.getBalance'].output,
	},
	'jobs.get': {
		input: operations['jobs.get'].input,
		output: operations['jobs.get'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'credentials.test': {
		riskLevel: 'read',
		description: 'Check whether the API key authenticates.',
	},
	'emails.find': {
		riskLevel: 'write',
		description:
			'Find and verify the work email associated with a name and company domain.',
	},
	'emails.verify': {
		riskLevel: 'write',
		description: 'Verify a single email address.',
	},
	'credits.getBalance': {
		riskLevel: 'read',
		description: 'Read the remaining credits for the current API key.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Read the result or state of a submitted job.',
	},
} as const;
