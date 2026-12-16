import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { ElectricityMapsContext } from '../index';

function operation<
	// Only the schema supplied by the individual operation knows the field types.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		ElectricityMapsContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid ElectricityMaps ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(`Invalid ElectricityMaps ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const location = {
	zone: z.string().trim().min(1).optional(),
	lat: z.number().min(-90).max(90).optional(),
	lon: z.number().min(-180).max(180).optional(),
	flowTraced: z.boolean().optional(),
};
function located(x: { zone?: string; lat?: number; lon?: number }) {
	return x.zone !== undefined
		? x.lat === undefined && x.lon === undefined
		: x.lat !== undefined && x.lon !== undefined;
}
const locationHint = 'Provide one zone or a latitude and longitude pair';
const carbon = {
	emissionFactorType: z.enum(['direct', 'lifecycle']).optional(),
};
const actual = { ...location, disableEstimations: z.boolean().optional() };
const time = z.iso.datetime({ offset: true });
const steps = [
	'5_minutes',
	'10_minutes',
	'15_minutes',
	'20_minutes',
	'30_minutes',
	'hourly',
] as const;
const sampling = {
	temporalGranularity: z
		.enum([...steps, 'daily', 'monthly', 'quarterly', 'yearly'])
		.optional(),
	resamplingMethod: z.enum(['FFILL', 'NONE']).optional(),
};
const range = { ...actual, ...sampling, start: time, end: time };
function validWindow(x: {
	start: string;
	end: string;
	temporalGranularity?: string;
}) {
	const days = (Date.parse(x.end) - Date.parse(x.start)) / 86400000;
	const limits: Record<string, number> = {
		'5_minutes': 3,
		'15_minutes': 4,
		hourly: 10,
		daily: 365,
	};
	return (
		days >= 0 && days <= (limits[x.temporalGranularity ?? 'hourly'] ?? Infinity)
	);
}
const point = z.looseObject({
	datetime: time,
	value: z.number().nullable(),
	source: z.string().nullish(),
	isEstimated: z.boolean().nullish(),
	updatedAt: time.nullish(),
});
const latest = z.looseObject({
	zone: z.string().min(1),
	unit: z.string(),
	temporalGranularity: z.string(),
	data: point.nullable(),
});
const series = latest.extend({ data: z.array(point) });

const operations = {
	'carbonIntensity.getLatest': operation(
		'carbonIntensity.getLatest',
		'GET',
		'/v5/carbon-intensity/actuals/latest',
		z.strictObject({ ...actual, ...carbon }).refine(located, locationHint),
		latest,
		'Read the freshest available carbon intensity measurement.',
	),
	'carbonIntensity.getRange': operation(
		'carbonIntensity.getRange',
		'GET',
		'/v5/carbon-intensity/actuals/range',
		z
			.strictObject({ ...range, ...carbon })
			.refine(located, locationHint)
			.refine(validWindow, 'Invalid or oversized time window'),
		series,
		'Read carbon intensity over an inclusive time range. Missing measurements have null values.',
	),
	'carbonIntensity.getPast': operation(
		'carbonIntensity.getPast',
		'GET',
		'/v5/carbon-intensity/actuals/past',
		z
			.strictObject({ ...actual, ...sampling, ...carbon, datetime: time })
			.refine(located, locationHint),
		latest,
		'Read grid intensity at a specific time.',
	),
	'carbonIntensity.getForecast': operation(
		'carbonIntensity.getForecast',
		'GET',
		'/v5/carbon-intensity/forecasts/latest',
		z
			.strictObject({
				...location,
				...carbon,
				...sampling,
				temporalGranularity: z.enum(steps).optional(),
				horizonHours: z
					.union([z.literal(6), z.literal(24), z.literal(48), z.literal(72)])
					.optional(),
			})
			.refine(located, locationHint),
		series,
		'Get a carbon intensity forecast for the selected horizon.',
	),
	'renewableEnergy.getLatest': operation(
		'renewableEnergy.getLatest',
		'GET',
		'/v5/renewable-energy/actuals/latest',
		z.strictObject({ ...actual }).refine(located, locationHint),
		latest,
		'Read the freshest available renewable energy share measurement.',
	),
	'renewableEnergy.getRange': operation(
		'renewableEnergy.getRange',
		'GET',
		'/v5/renewable-energy/actuals/range',
		z
			.strictObject({ ...range })
			.refine(located, locationHint)
			.refine(validWindow, 'Invalid or oversized time window'),
		series,
		'Read renewable energy share over an inclusive time range. Missing measurements have null values.',
	),
	'carbonFreeEnergy.getLatest': operation(
		'carbonFreeEnergy.getLatest',
		'GET',
		'/v5/carbon-free-energy/actuals/latest',
		z.strictObject({ ...actual }).refine(located, locationHint),
		latest,
		'Read the freshest available carbon-free energy share measurement.',
	),
	'carbonFreeEnergy.getRange': operation(
		'carbonFreeEnergy.getRange',
		'GET',
		'/v5/carbon-free-energy/actuals/range',
		z
			.strictObject({ ...range })
			.refine(located, locationHint)
			.refine(validWindow, 'Invalid or oversized time window'),
		series,
		'Read carbon-free energy share over an inclusive time range. Missing measurements have null values.',
	),
};
export const electricitymapsEndpoints = {
	carbonIntensity: {
		getLatest: operations['carbonIntensity.getLatest'].endpoint,
		getRange: operations['carbonIntensity.getRange'].endpoint,
		getPast: operations['carbonIntensity.getPast'].endpoint,
		getForecast: operations['carbonIntensity.getForecast'].endpoint,
	},
	renewableEnergy: {
		getLatest: operations['renewableEnergy.getLatest'].endpoint,
		getRange: operations['renewableEnergy.getRange'].endpoint,
	},
	carbonFreeEnergy: {
		getLatest: operations['carbonFreeEnergy.getLatest'].endpoint,
		getRange: operations['carbonFreeEnergy.getRange'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const electricitymapsEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const electricitymapsEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const electricitymapsEndpointInputSchemas = project('input');
export const electricitymapsEndpointOutputSchemas = project('output');
