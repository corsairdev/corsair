import { ringcentralEndpointMeta } from './endpoints/catalog';
import {
	RingCentralManifestSchema,
	ringcentralDefinitions,
	ringcentralManifest,
	ringcentralOperations,
} from './endpoints/manifest';
import {
	getRingCentralInputSchema,
	getRingCentralOutputSchema,
} from './endpoints/openapi-schema';
import { RINGCENTRAL_OPERATION_IDS } from './endpoints/operation-types';

const ids = ringcentralOperations.map((operation) => operation.id);
const OPERATION_COUNT = 462;

describe('ringcentral-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			RingCentralManifestSchema.safeParse(ringcentralManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...RINGCENTRAL_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			ringcentralOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in ringcentralDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(ringcentralManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of ringcentralOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const [name, schema] of Object.entries(properties)) {
				if (schema['x-corsair-in'] === 'path' && !required.has(name)) {
					loose.push(`${operation.id}.${name}`);
				}
			}
			for (const match of operation.path.matchAll(/\{(\w+)\}/g)) {
				const wire = match[1];
				const declared = Object.entries(properties).some(
					([name, schema]) =>
						schema['x-corsair-in'] === 'path' &&
						(schema['x-corsair-name'] ?? name) === wire,
				);
				if (!declared) loose.push(`${operation.id}: {${wire}} undeclared`);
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
				getRingCentralInputSchema(id);
				getRingCentralOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		let checked = 0;
		for (const operation of ringcentralOperations) {
			if (operation.request !== 'none') continue;
			const schema = getRingCentralInputSchema(operation.id);
			if (/\{[\w.-]+\}/.test(operation.path)) {
				expect(schema.safeParse({}).success).toBe(false);
			}
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
			checked++;
		}
		expect(checked).toBeGreaterThan(0);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		let checked = 0;
		for (const operation of ringcentralOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (ringcentralDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			checked++;
			const parsed = getRingCentralOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					__added_later__: { nested: true },
				});
		}
		expect(failed).toEqual([]);
		expect(checked).toBeGreaterThan(0);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const deletes = ringcentralOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBeGreaterThan(0);
		const wrong = deletes
			.filter(
				(o) =>
					ringcentralEndpointMeta[o.id as keyof typeof ringcentralEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read, except the reads that return a credential or file link', () => {
		const gets = ringcentralOperations.filter((o) => o.method === 'GET');
		expect(gets.length).toBeGreaterThan(0);
		const notRead = gets
			.filter(
				(o) =>
					ringcentralEndpointMeta[o.id as keyof typeof ringcentralEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id)
			.sort();
		// Incoming webhook URLs let anyone post into a chat; SIP info carries the device
		// password; recording links open the files.
		expect(notRead).toEqual([
			'devices.getSipInfo',
			'incomingWebhooks.get',
			'incomingWebhooks.list',
			'incomingWebhooks.listForGroup',
			'videoRecordings.list',
			'videoRecordings.listCompany',
			'webinarRecordings.getDownloadLink',
		]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = ringcentralOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					ringcentralEndpointMeta[o.id as keyof typeof ringcentralEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([
			'analytics.aggregateCalls',
			'analytics.callsTimeline',
			'auditTrail.search',
			'directory.search',
			'phoneNumbers.parse',
			'scimUsers.search',
			'switches.validateMany',
			'wirelessPoints.validateMany',
		]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					ringcentralEndpointMeta[id as keyof typeof ringcentralEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
