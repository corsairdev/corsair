import { blandaiEndpointMeta } from './endpoints/catalog';
import {
	BlandaiManifestSchema,
	blandaiDefinitions,
	blandaiManifest,
	blandaiOperations,
} from './endpoints/manifest';
import {
	getBlandaiInputSchema,
	getBlandaiOutputSchema,
} from './endpoints/openapi-schema';
import { BLANDAI_OPERATION_IDS } from './endpoints/operation-types';

const ids = blandaiOperations.map((operation) => operation.id);
const OPERATION_COUNT = 452;

describe('blandai-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			BlandaiManifestSchema.safeParse(blandaiManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...BLANDAI_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			blandaiOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in blandaiDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(blandaiManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of blandaiOperations) {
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
				getBlandaiInputSchema(id);
				getBlandaiOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of blandaiOperations) {
			if (operation.request !== 'none') continue;
			const schema = getBlandaiInputSchema(operation.id);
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
		for (const operation of blandaiOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (blandaiDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getBlandaiOutputSchema(operation.id).safeParse({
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
		const wrong = blandaiOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						blandaiEndpointMeta[o.id as keyof typeof blandaiEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts: string[] = [
			'agentBranches.previewRebase',
			'apiKeys.list',
			'contacts.find',
			'dispositions.estimate',
			'evalRuns.estimate',
			'knowledge.discoverUrls',
			'memory.getUser',
			'memory.searchUserCalls',
			'sip.discover',
			'sip.parseDestination',
			'sms.getA2pStatus',
			'sms.listMessages',
			'voices.checkNameAvailability',
		];
		const wrong = blandaiOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					blandaiEndpointMeta[o.id as keyof typeof blandaiEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks destructive what sends data out, uploads voices, stores credentials, publishes or reroutes live calls', () => {
		// #3227 review: caller-chosen URLs and notification lists (X63), voice recordings (X70), automatic contact
		// cards (X24), stored headers and secrets (X6, X45), public visibility (X50), and what live callers reach.
		const ids = [
			'webAgents.create',
			'widgets.create',
			'widgets.update',
			'alarms.create',
			'alarms.update',
			'voices.clone',
			'voices.addSample',
			'agentIdentity.update',
			'customTools.create',
			'customTools.update',
			'agentVariables.set',
			'dispositions.create',
			'dispositions.updateDraft',
			'tools.create',
			'tools.update',
			'evalTemplates.create',
			'evalTemplates.update',
			'agents.attachNumbers',
			'agents.detachNumbers',
			'personas.attachNumbers',
			'personas.detachNumbers',
			'sip.attach',
			'sip.detach',
			'numbers.setVoicePool',
		];
		const notDestructive = ids.filter(
			(id) =>
				String(
					blandaiEndpointMeta[id as keyof typeof blandaiEndpointMeta].riskLevel,
				) !== 'destructive',
		);
		expect(notDestructive).toEqual([]);
	});

	it('marks every GET read, except the reads that return live credentials', () => {
		// Reads whose response carries a secret in plain text (rule X6).
		const readsAboveRead = [
			'dialingPools.get',
			'dialingPools.list',
			'pathways.getSessionToken',
			'sip.generatePassword',
			// Caller-set request headers come back as set and can carry a token (X6, #3227 review).
			'alarms.get',
			'alarms.list',
			'customTools.get',
			'customTools.list',
			'sip.getConfig',
		];
		const wrong = blandaiOperations
			.filter((o) => o.method === 'GET' && !readsAboveRead.includes(o.id))
			.filter(
				(o) =>
					String(
						blandaiEndpointMeta[o.id as keyof typeof blandaiEndpointMeta]
							.riskLevel,
					) !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					blandaiEndpointMeta[id as keyof typeof blandaiEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
