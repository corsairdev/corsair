import { vlmrunEndpointMeta } from './endpoints/catalog';
import {
	VlmRunManifestSchema,
	vlmrunDefinitions,
	vlmrunManifest,
	vlmrunOperations,
} from './endpoints/manifest';
import {
	getVlmRunInputSchema,
	getVlmRunOutputSchema,
} from './endpoints/openapi-schema';
import { VLMRUN_OPERATION_IDS } from './endpoints/operation-types';

const ids = vlmrunOperations.map((operation) => operation.id);
const OPERATION_COUNT = 56;

describe('vlmrun-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			VlmRunManifestSchema.safeParse(vlmrunManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...VLMRUN_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			vlmrunOperations.map((o) => `${o.method} ${o.path} ${o.response}`),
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
					!(inner in vlmrunDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(vlmrunManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of vlmrunOperations) {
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
						schema['x-corsair-in'] === 'path' && name === wire,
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
				getVlmRunInputSchema(id);
				getVlmRunOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of vlmrunOperations.filter(
			(item) => item.request === 'none',
		)) {
			const schema = getVlmRunInputSchema(operation.id);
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
		let checked = 0;
		for (const operation of vlmrunOperations.filter(
			(item) => item.response === 'json',
		)) {
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (vlmrunDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			checked++;
			const parsed = getVlmRunOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					__added_later__: { nested: true },
				});
		}
		expect(checked).toBeGreaterThan(0);
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = vlmrunOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						vlmrunEndpointMeta[o.id as keyof typeof vlmrunEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts: string[] = [
			'agents.lookup',
			'domains.getSchema',
			'skills.lookup',
		];
		const wrong = vlmrunOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					vlmrunEndpointMeta[o.id as keyof typeof vlmrunEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					vlmrunEndpointMeta[id as keyof typeof vlmrunEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

describe('Gateway decisions', () => {
	const input = getVlmRunInputSchema('decisions.create');
	const output = getVlmRunOutputSchema('decisions.create');
	it.each([1, 2, 128, 129])('validates a choice with %i criteria', (count) => {
		const criteria = Object.fromEntries(
			Array.from({ length: count }, (_, i) => [`option${i}`, null]),
		);
		expect(
			input.safeParse({
				state: 'The order shipped yesterday.',
				model: 'jev-4b',
				questions: { shipping: { type: 'choice', criteria } },
			}).success,
		).toBe(count >= 2 && count <= 128);
	});
	it.each([
		[{ type: 'choice', probabilities: { yes: 'wrong' } }, false],
		[{ type: 'choice', probabilities: { yes: 0.9 } }, true],
		[{ type: 'text', value: 'here', span: [0, 4] }, true],
		[{ type: 'text', value: 'here', span: null }, true],
		[{ type: 'text', value: 'here', span: [0, 'end'] }, false],
		[{ type: 'text', value: 'here', span: [0] }, false],
		[{ type: 'list', value: ['here'], spans: [[0, 4], null] }, true],
		[{ type: 'list', value: ['here'], spans: [[0, 'end']] }, false],
		[{ type: 'future', answer: { structure: true } }, true],
	] as const)('validates the answer shape %j', (answer, valid) => {
		expect(output.safeParse({ answers: { result: answer } }).success).toBe(
			valid,
		);
	});
});

it.each([
	'audio.generate',
	'decisions.create',
	'documents.generate',
	'files.createUploadUrl',
	'files.upload',
	'gatewayChat.create',
	'gatewayFiles.upload',
	'transcriptions.create',
	'videos.generate',
] as const)('requires approval for %s', (id) => {
	expect(vlmrunEndpointMeta[id].riskLevel).toBe('destructive');
});

it.each(['skills.getDownloadUrl'] as const)(
	'requires approval before %s returns protected content',
	(id) => {
		expect(vlmrunEndpointMeta[id].riskLevel).toBe('destructive');
	},
);
