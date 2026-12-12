import { leewouEndpointMeta } from './endpoints/catalog';
import {
	LeewouManifestSchema,
	leewouDefinitions,
	leewouManifest,
	leewouOperations,
} from './endpoints/manifest';
import {
	getLeewouInputSchema,
	getLeewouOutputSchema,
} from './endpoints/openapi-schema';
import { LEEWOU_OPERATION_IDS } from './endpoints/operation-types';

const ids = leewouOperations.map((operation) => operation.id);
const OPERATION_COUNT = 49;

describe('leewou-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			LeewouManifestSchema.safeParse(leewouManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...LEEWOU_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			leewouOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in leewouDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(leewouManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of leewouOperations) {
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
				getLeewouInputSchema(id);
				getLeewouOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of leewouOperations) {
			if (operation.request !== 'none') continue;
			const schema = getLeewouInputSchema(operation.id);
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
		for (const operation of leewouOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (leewouDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getLeewouOutputSchema(operation.id).safeParse({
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
		const wrong = leewouOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						leewouEndpointMeta[o.id as keyof typeof leewouEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('keeps fixed-price live reads separate from per-item bulk and analysis jobs', () => {
		const live = Object.entries(leewouEndpointMeta).filter(([id]) =>
			id.startsWith('live.'),
		);
		expect(live).toHaveLength(13);
		for (const [, meta] of live) expect(meta.riskLevel).toBe('read');
		for (const id of [
			'creators.search',
			'analyses.findByEmail',
			'analyses.compareAudiences',
			'exports.start',
		] as const) {
			expect(leewouEndpointMeta[id].riskLevel).toBe('destructive');
		}
	});

	it('requires the provider-defined target for collaborations, playlists and comment replies', () => {
		const collaboration = getLeewouInputSchema(
			'analyses.findBrandCollaborations',
		);
		for (const body of [
			{ platform: 'instagram', brand: 'Acme' },
			{ platform: 'instagram', creator: 'natgeo' },
		]) {
			expect(collaboration.safeParse(body).success).toBe(true);
		}
		for (const body of [
			{ platform: 'instagram' },
			{ platform: 'instagram', brand: 'Acme', creator: 'natgeo' },
		]) {
			expect(collaboration.safeParse(body).success).toBe(false);
		}
		const playlist = getLeewouInputSchema('live.getPlaylist');
		expect(playlist.safeParse({}).success).toBe(false);
		expect(
			playlist.safeParse({ playlist_id: 'PL7u4lWXQ3wfI_7PgX0C-VTiwLeu0S4v34' })
				.success,
		).toBe(true);
		expect(
			playlist.safeParse({
				url: 'https://www.youtube.com/playlist?list=PL7u4lWXQ3wfI_7PgX0C-VTiwLeu0S4v34',
			}).success,
		).toBe(true);
		const replies = getLeewouInputSchema('live.listReplies');
		const url = 'https://www.youtube.com/watch?v=AVO0ifle-OU';
		expect(replies.safeParse({ url }).success).toBe(false);
		expect(
			replies.safeParse({ url, comment_id: 'sample_comment' }).success,
		).toBe(true);
		expect(replies.safeParse({ replies_ref: 'sample_reply_ref' }).success).toBe(
			true,
		);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					leewouEndpointMeta[id as keyof typeof leewouEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
