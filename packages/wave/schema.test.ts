import { waveEndpointMeta } from './endpoints/catalog';
import {
	WaveManifestSchema,
	waveDefinitions,
	waveManifest,
	waveOperations,
} from './endpoints/manifest';
import {
	getWaveInputSchema,
	getWaveOutputSchema,
} from './endpoints/openapi-schema';
import { WAVE_OPERATION_IDS } from './endpoints/operation-types';
import documents from './graphql-operations.json';

const ids = waveOperations.map((operation) => operation.id);
const OPERATION_COUNT = 68;

describe('wave-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			WaveManifestSchema.safeParse(waveManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...WAVE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(waveOperations.map((o) => `${o.method} ${o.path}`));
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
					!(inner in waveDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(waveManifest);
		expect([...missing]).toEqual([]);
	});

	// A list names its first value and how many it has, as in Wave's reference,
	// and the number of places it stands in: one value fewer in any one place, and
	// the plugin refuses there what Wave accepts.
	it('has every value of every list in the Wave reference', () => {
		const places: Record<string, number> = {};
		const visit = (value: unknown) => {
			if (typeof value !== 'object' || value === null) return;
			if ('enum' in value && Array.isArray(value.enum)) {
				const list = `${value.enum[0]} ${value.enum.length}`;
				places[list] = (places[list] ?? 0) + 1;
			}
			Object.values(value).forEach(visit);
		};
		visit(waveManifest);
		expect(places).toEqual({
			'ACCEPTED 12': 1,
			'ACCEPTED 9': 12,
			'AD 249': 4,
			'ADYEN 3': 3,
			'AED 161': 151,
			'AMOUNT 2': 13,
			'AMOUNT_DUE_ASC 20': 2,
			'ASSET 5': 11,
			'BANK_TRANSFER 6': 5,
			'BANK_TRANSFER 7': 2,
			'CASH_AND_BANK 26': 1,
			'CASH_AND_BANK 38': 7,
			'CORPORATION 3': 2,
			'CREATED_AT_ASC 6': 2,
			'CREDIT 2': 14,
			'CREDIT 4': 1,
			'DEPOSIT 2': 1,
			'DEPOSIT 3': 3,
			'DISABLED 3': 13,
			'DRAFT 1': 1,
			'DRAFT 2': 2,
			'DRAFT 9': 9,
			'EXPORT_PDF 9': 21,
			'FIXED 2': 2,
			'PAID_FULL 3': 11,
		});
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getWaveInputSchema(id);
				getWaveOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of waveOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (waveDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getWaveOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					__added_later__: { nested: true },
				});
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = waveOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						waveEndpointMeta[o.id as keyof typeof waveEndpointMeta].riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('assigns read risk only to queries', () => {
		for (const operation of waveOperations) {
			expect(
				waveEndpointMeta[operation.id as keyof typeof waveEndpointMeta]
					.riskLevel === 'read',
			).toBe(!documents[operation.id as keyof typeof documents].mutation);
		}
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					waveEndpointMeta[id as keyof typeof waveEndpointMeta].description ??
					''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
