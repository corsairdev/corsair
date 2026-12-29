import { createCorsair, getSchema } from 'corsair';
import { fitbitEndpointMeta } from './endpoints/catalog';
import {
	FitbitManifestSchema,
	fitbitDefinitions,
	fitbitManifest,
	fitbitOperations,
} from './endpoints/manifest';
import {
	getFitbitInputSchema,
	getFitbitOutputSchema,
} from './endpoints/openapi-schema';
import { FITBIT_OPERATION_IDS } from './endpoints/operation-types';
import { fitbit } from './index';

const ids = fitbitOperations.map((operation) => operation.id);
const OPERATION_COUNT = 17;
/** Operations sent as POST that only read (a report, a search, a validation): R8 metered or free reads. */
const POST_READS: string[] = ['dataPoints.dailyRollUp', 'dataPoints.rollUp'];

describe('fitbit-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			FitbitManifestSchema.safeParse(fitbitManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...FITBIT_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			fitbitOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect(routes.size).toBe(OPERATION_COUNT);
	});

	it('resolves every schema reference', () => {
		const missing = new Set<string>();
		// `unknown` because the walk covers raw JSON Schema documents.
		const visit = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(visit);
			if (typeof value !== 'object' || value === null) return;
			for (const [key, inner] of Object.entries(value)) {
				if (
					key === '$ref' &&
					typeof inner === 'string' &&
					!(inner in fitbitDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(fitbitManifest);
		expect([...missing]).toEqual([]);
	});

	it('declares and requires every path parameter', () => {
		const loose: string[] = [];
		for (const operation of fitbitOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const match of operation.path.matchAll(/\{(\w+)\}/g)) {
				const entry = Object.entries(properties).find(
					([name, schema]) =>
						schema['x-corsair-in'] === 'path' &&
						(schema['x-corsair-wire'] ?? name) === match[1],
				);
				if (!entry) loose.push(`${operation.id}: {${match[1]}} undeclared`);
				else if (!required.has(entry[0]))
					loose.push(`${operation.id}.${entry[0]}`);
			}
		}
		expect(loose).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getFitbitInputSchema(id);
				getFitbitOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('refuses an unknown top-level key on every operation', () => {
		const open = ids.filter(
			(id) =>
				!getFitbitInputSchema(id)
					.safeParse({ __not_a_field__: 1 })
					.error?.issues.some((issue) => issue.code === 'unrecognized_keys'),
		);
		expect(open).toEqual([]);
	});

	it.each(['list', 'get', 'reconcile'])(
		'renders optional, nullable sleep temperatures for dataPoints.%s',
		(operation) => {
			const client = createCorsair({ plugins: [fitbit()] });
			const text = getSchema(client, `fitbit.api.dataPoints.${operation}`);
			for (const field of [
				'baselineTemperatureCelsius',
				'relativeNightlyStddev30dCelsius',
				'nightlyTemperatureCelsius',
			]) {
				expect(text).toContain(`${field}?: number | null`);
			}
		},
	);

	it('still validates sleep temperature requests, response types and dates', () => {
		const point = {
			dailySleepTemperatureDerivations: { nightlyTemperatureCelsius: '33.45' },
		};
		expect(
			getFitbitInputSchema('dataPoints.create').safeParse({
				user: 'me',
				dataType: 'daily-sleep-temperature-derivations',
				...point,
			}).success,
		).toBe(false);
		const output = getFitbitOutputSchema('dataPoints.list');
		for (const dailySleepTemperatureDerivations of [
			{ nightlyTemperatureCelsius: false },
			{ date: { day: '10' } },
		]) {
			expect(
				output.safeParse({ dataPoints: [{ dailySleepTemperatureDerivations }] })
					.success,
			).toBe(false);
		}
	});

	it('parses responses leniently: a field added later passes through', () => {
		const objects = fitbitOperations.filter((o) => {
			const output = o.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (fitbitDefinitions[output.$ref] ?? {})
					: output;
			return o.response === 'json' && resolved.properties !== undefined;
		});
		expect(objects.length).toBeGreaterThan(0);
		const failed = objects
			.filter((o) => {
				const parsed = getFitbitOutputSchema(o.id).safeParse({
					__added_later__: { nested: true },
				});
				return (
					!parsed.success ||
					JSON.stringify(parsed.data).indexOf('__added_later__') === -1
				);
			})
			.map((o) => o.id);
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('rates no write as read, except the listed POST reads', () => {
		const reads = fitbitOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					fitbitEndpointMeta[o.id as keyof typeof fitbitEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([...POST_READS].sort());
	});
});

describe('descriptions', () => {
	// Agents find an action by the words in its description; the data types are otherwise only enum values.
	it('names the readings people ask for on the reads', () => {
		const list = fitbitEndpointMeta['dataPoints.list'].description;
		for (const reading of [
			'body weight',
			'body fat',
			'smart scale',
			'steps',
			'heart rate',
			'sleep',
			'blood glucose',
		]) {
			expect(list).toContain(reading);
		}
		for (const id of [
			'dataPoints.reconcile',
			'dataPoints.rollUp',
			'dataPoints.dailyRollUp',
		] as const) {
			expect(fitbitEndpointMeta[id].description).toContain(
				'body weight, body fat',
			);
		}
	});
});
