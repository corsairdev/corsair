import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { HolidayAPIContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		HolidayAPIContext,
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
				`Invalid HolidayAPI ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid HolidayAPI ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const code = z.string().regex(/^[A-Z]{2,3}(-[A-Z0-9]{1,3})?$/);
const lang = z.string().trim().min(2);
const date = z.iso.date();
const flag = z.boolean().optional();
const search = z.string().trim().min(2).optional();
const query = z
	.strictObject({
		country: z
			.string()
			.refine(
				(s) =>
					s.split(',').length <= 10 &&
					s.split(',').every((c) => code.safeParse(c).success),
				'Specify one to ten country or subdivision codes',
			),
		year: z.int().min(1000).max(9999),
		month: z.int().min(1).max(12).optional(),
		day: z.int().min(1).max(31).optional(),
		public: flag,
		subdivisions: flag,
		search: z.string().trim().min(5).optional(),
		language: lang.optional(),
		previous: flag,
		upcoming: flag,
	})
	.refine((x) => {
		if (x.previous && x.upcoming) return false;
		if (!x.day) return !x.previous && !x.upcoming;
		return (
			!!x.month && x.day <= new Date(Date.UTC(x.year, x.month, 0)).getUTCDate()
		);
	}, 'Use a complete valid date for previous or upcoming, and select only one direction');
const status = {
	warning: z.string().optional(),
	status: z.literal(200),
	requests: z
		.object({ available: z.number(), used: z.number(), resets: z.string() })
		.optional(),
};
const day = z.object({
	name: z.string(),
	numeric: z.union([z.string(), z.number()]),
});
const holiday = z.object({
	name: z.string(),
	date,
	observed: date.nullish(),
	public: z.boolean(),
	country: z.string(),
	uuid: z.string().optional(),
	weekday: z.object({ date: day, observed: day.nullish() }).optional(),
	subdivisions: z.array(z.string()).optional(),
});
const named = z.object({ code: z.string(), name: z.string() });
const region = named.extend({ languages: z.array(z.string()).optional() });
const country = region.extend({
	weekend: z.array(day).optional(),
	codes: z
		.object({
			'alpha-2': z.string(),
			'alpha-3': z.string(),
			numeric: z.union([z.int(), z.string()]),
		})
		.optional(),
	currencies: z.array(z.object({ alpha: z.string() })).optional(),
	flag: z.string().nullish(),
	subdivisions: z.array(region).optional(),
});
const base = z.strictObject({ country: code, start: date });
const workday = z.object({ date, weekday: day.optional() });

const operations = {
	'languages.list': operation(
		'languages.list',
		'GET',
		'/v1/languages',
		z.strictObject({ language: lang.optional(), search }),
		z.object({ ...status, languages: z.array(named) }),
		'Look up language codes.',
	),
	'countries.list': operation(
		'countries.list',
		'GET',
		'/v1/countries',
		z.strictObject({ country: code.optional(), search, public: flag }),
		z.object({ ...status, countries: z.array(country) }),
		'List supported countries and subdivisions.',
	),
	'holidays.list': operation(
		'holidays.list',
		'GET',
		'/v1/holidays',
		query,
		z.object({ ...status, holidays: z.array(holiday) }),
		'Find holidays by region, date, name or direction.',
	),
	'workdays.offset': operation(
		'workdays.offset',
		'GET',
		'/v1/workday',
		base.extend({ days: z.int().refine((n) => n !== 0) }),
		z.object({ ...status, workday }),
		'Move forward or backward by a nonzero number of business days.',
	),
	'workdays.count': operation(
		'workdays.count',
		'GET',
		'/v1/workdays',
		base.extend({ end: date }),
		z.object({ ...status, workdays: z.int() }),
		'Count working days for a region over a date range.',
	),
};
export const holidayapiEndpoints = {
	languages: { list: operations['languages.list'].endpoint },
	countries: { list: operations['countries.list'].endpoint },
	holidays: { list: operations['holidays.list'].endpoint },
	workdays: {
		offset: operations['workdays.offset'].endpoint,
		count: operations['workdays.count'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const holidayapiEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const holidayapiEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const holidayapiEndpointInputSchemas = project('input');
export const holidayapiEndpointOutputSchemas = project('output');
