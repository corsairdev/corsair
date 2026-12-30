// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { define } from './define';
import { carouselBody, graphicBody } from './render-inputs';

const operations = {
	'renders.createGraphic': define(
		'POST',
		'/render',
		{ body: graphicBody },
		z.looseObject({
			job_id: z.string().nullish(),
			status: z.string().nullish(),
			message: z.string().nullish(),
			check_status_url: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'renders.createCarousel': define(
		'POST',
		'/render?tool=carousel-maker',
		{ body: carouselBody },
		z.looseObject({
			job_id: z.string().nullish(),
			status: z.string().nullish(),
			message: z.string().nullish(),
			check_status_url: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'jobs.getStatus': define(
		'GET',
		'/job/{jobId}/status',
		{ jobId: z.uuid() },
		z.looseObject({
			job_id: z.string().nullish(),
			status: z.string().nullish(),
			completedAt: z.string().nullish(),
			error: z.string().nullish(),
		}),
		{},
	),
	'jobs.getResult': define(
		'GET',
		'/job/{jobId}/result',
		{ jobId: z.uuid() },
		z.looseObject({
			date: z.string().nullish(),
			type: z.string().nullish(),
			export_url: z
				.union([z.string(), z.array(z.string().nullable())])
				.nullish(),
		}),
		{},
	),
	'jobs.download': define(
		'GET',
		'/job/{jobId}/result',
		{ jobId: z.uuid(), page: z.int().min(1).optional() },
		FileOutputSchema,
		{ download: true },
	),
	'queue.getStats': define(
		'GET',
		'/queue/stats',
		{},
		z.object({
			queue_stats: z
				.object({
					waiting: z.number().nullish(),
					active: z.number().nullish(),
					completed: z.number().nullish(),
					failed: z.number().nullish(),
					total_processed: z.number().nullish(),
				})
				.nullish(),
		}),
		{ omitActiveJobs: true },
	),
} as const;
export const endpoints = {
	renders: {
		createGraphic: operations['renders.createGraphic'].endpoint,
		createCarousel: operations['renders.createCarousel'].endpoint,
	},
	jobs: {
		getStatus: operations['jobs.getStatus'].endpoint,
		getResult: operations['jobs.getResult'].endpoint,
		download: operations['jobs.download'].endpoint,
	},
	queue: {
		getStats: operations['queue.getStats'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'renders.createGraphic': {
		input: operations['renders.createGraphic'].input,
		output: operations['renders.createGraphic'].output,
	},
	'renders.createCarousel': {
		input: operations['renders.createCarousel'].input,
		output: operations['renders.createCarousel'].output,
	},
	'jobs.getStatus': {
		input: operations['jobs.getStatus'].input,
		output: operations['jobs.getStatus'].output,
	},
	'jobs.getResult': {
		input: operations['jobs.getResult'].input,
		output: operations['jobs.getResult'].output,
	},
	'jobs.download': {
		input: operations['jobs.download'].input,
		output: operations['jobs.download'].output,
	},
	'queue.getStats': {
		input: operations['queue.getStats'].input,
		output: operations['queue.getStats'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'renders.createGraphic': {
		riskLevel: 'destructive',
		description:
			'Queue a template graphic in PNG or PDF. Uses one render call. Read the job status and then its result using the returned job ID.',
	},
	'renders.createCarousel': {
		riskLevel: 'destructive',
		description:
			'Queue a template carousel in PNG or PDF. Uses one render call. Supplying ai_carousel also uses AI credits.',
	},
	'jobs.getStatus': {
		riskLevel: 'read',
		description: 'Read the progress or failure reason of a render job.',
	},
	'jobs.getResult': {
		riskLevel: 'read',
		description:
			'Read public export URLs. A protected export appears as null; download it by page with jobs.download.',
	},
	'jobs.download': {
		riskLevel: 'read',
		description:
			'Download a completed graphic or a carousel page through its job ID.',
	},
	'queue.getStats': {
		riskLevel: 'read',
		description:
			'Read total render queue counts for waiting, active, completed, and failed jobs.',
	},
} as const;
