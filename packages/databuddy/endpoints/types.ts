import { z } from 'zod';

export const WebsitesInputSchema = z.object({});

export const WebsitesOutputSchema = z.looseObject({
	success: z.literal(true),
	websites: z.array(
		z.looseObject({
			id: z.string(),
			name: z.string().nullable(),
			domain: z.string(),
			isPublic: z.boolean(),
			createdAt: z.string(),
		}),
	),
	total: z.number().int().nonnegative(),
});

export const QueryTypesInputSchema = z.object({
	includeMeta: z
		.boolean()
		.optional()
		.describe('Include descriptions and output columns.'),
});

export const QueryTypesOutputSchema = z.looseObject({
	success: z.literal(true),
	types: z.array(z.string()),
	configs: z
		.record(
			z.string(),
			z.looseObject({
				allowedFilters: z.array(z.string()).optional(),
				customizable: z.boolean().optional(),
				defaultLimit: z.number().optional(),
				publicAccess: z.boolean().optional(),
				meta: z.record(z.string(), z.json()).optional(),
			}),
		)
		.optional(),
	presets: z.array(z.string()).optional(),
});

const filter = z.object({
	field: z.string().min(1),
	op: z.string().min(1),
	value: z.json(),
});

const granularity = z.enum(['hourly', 'hour', 'daily', 'day', 'week', 'month']);
const parameter = z.union([
	z.string().min(1),
	z.looseObject({
		name: z.string().min(1),
		id: z.string().min(1).optional(),
		start_date: z.iso.date().optional(),
		end_date: z.iso.date().optional(),
		granularity: granularity.optional(),
	}),
]);

const report = z
	.looseObject({
		parameters: z.array(parameter).min(1).max(25),
		startDate: z.iso.date().optional(),
		endDate: z.iso.date().optional(),
		preset: z.string().min(1).optional(),
		id: z.string().min(1).optional(),
		limit: z.number().int().min(1).max(10_000).optional(),
		page: z.number().int().min(1).max(1_000).optional(),
		filters: z.array(filter).max(25).optional(),
		granularity: granularity.optional(),
		sortBy: z.string().min(1).optional(),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		timeZone: z.string().min(1).optional(),
	})
	.refine(
		({ preset, startDate, endDate }) =>
			Boolean(preset || (startDate && endDate)),
		{ message: 'Supply a date preset or both startDate and endDate.' },
	);

export const QueryInputSchema = z.object({
	scope: z
		.object({
			website_id: z.string().min(1).optional(),
			link_id: z.string().min(1).optional(),
			schedule_id: z.string().min(1).optional(),
			organization_id: z.string().min(1).optional(),
			timezone: z.string().min(1).optional(),
		})
		.optional(),
	report: z.union([
		report,
		z
			.array(report)
			.min(1)
			.max(25)
			.refine(
				(reports) =>
					reports.reduce((count, item) => count + item.parameters.length, 0) <=
					100,
				{ message: 'A batch can contain up to 100 parameters.' },
			),
	]),
});

const parameterResult = z.discriminatedUnion('success', [
	z.looseObject({
		parameter: z.string(),
		success: z.literal(true),
		data: z.array(z.record(z.string(), z.json())),
	}),
	z.looseObject({
		parameter: z.string(),
		success: z.literal(false),
		error: z.json().optional(),
	}),
]);

const reportResult = z.looseObject({
	queryId: z.string().optional(),
	data: z.array(parameterResult),
	meta: z.record(z.string(), z.json()).optional(),
});

export const QueryOutputSchema = z.union([
	reportResult.extend({ success: z.literal(true) }),
	z.looseObject({
		success: z.literal(true),
		batch: z.literal(true),
		results: z.array(
			z.union([
				reportResult,
				z.looseObject({
					queryId: z.string().optional(),
					success: z.literal(false),
					error: z.json().optional(),
				}),
			]),
		),
	}),
]);

export const DatabuddyEndpointInputSchemas = {
	listWebsites: WebsitesInputSchema,
	listQueryTypes: QueryTypesInputSchema,
	query: QueryInputSchema,
} as const;

export const DatabuddyEndpointOutputSchemas = {
	listWebsites: WebsitesOutputSchema,
	listQueryTypes: QueryTypesOutputSchema,
	query: QueryOutputSchema,
} as const;
