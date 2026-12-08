import { cleverreachEndpointMeta } from './endpoints/catalog';
import {
	CleverReachManifestSchema,
	cleverreachDefinitions,
	cleverreachManifest,
	cleverreachOperations,
} from './endpoints/manifest';
import {
	getCleverReachInputSchema,
	getCleverReachOutputSchema,
} from './endpoints/openapi-schema';
import { CLEVERREACH_OPERATION_IDS } from './endpoints/operation-types';

const ids = cleverreachOperations.map((operation) => operation.id);
const OPERATION_COUNT = 136;

describe('cleverreach-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			CleverReachManifestSchema.safeParse(cleverreachManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...CLEVERREACH_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			cleverreachOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in cleverreachDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(cleverreachManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of cleverreachOperations) {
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
				getCleverReachInputSchema(id);
				getCleverReachOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of cleverreachOperations) {
			if (operation.request !== 'none') continue;
			const schema = getCleverReachInputSchema(operation.id);
			if (/\{[\w.-]+\}/.test(operation.path)) {
				expect(schema.safeParse({}).success).toBe(false);
			}
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of cleverreachOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (cleverreachDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getCleverReachOutputSchema(operation.id).safeParse({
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
		const wrong = cleverreachOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					cleverreachEndpointMeta[o.id as keyof typeof cleverreachEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('requires approval for credential-revealing GETs', () => {
		const wrong = cleverreachOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					cleverreachEndpointMeta[o.id as keyof typeof cleverreachEndpointMeta]
						.riskLevel !==
					(['myContent.get', 'myContent.list', 'webhooks.list'].includes(o.id)
						? 'destructive'
						: 'read'),
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every other method write or destructive, except reads sent as POST', () => {
		const postReads = new Set<string>([
			'blacklist.filterEmails',
			'filters.preview',
			'filters.previewStats',
			'receivers.listByPost',
			'receivers.search',
			'receivers.validateEmails',
			'tags.countReceiversMatching',
		]);
		const risk = (id: string) =>
			cleverreachEndpointMeta[id as keyof typeof cleverreachEndpointMeta]
				.riskLevel;
		const wrong = cleverreachOperations
			.filter((o) => o.method !== 'GET' && !postReads.has(o.id))
			.filter((o) => risk(o.id) === 'read')
			.map((o) => o.id);
		expect(wrong).toEqual([]);
		for (const id of postReads) expect(risk(id)).toBe('read');
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					cleverreachEndpointMeta[id as keyof typeof cleverreachEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
