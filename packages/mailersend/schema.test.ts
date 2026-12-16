import { mailersendEndpointMeta } from './endpoints/catalog';
import {
	MailerSendManifestSchema,
	mailersendDefinitions,
	mailersendManifest,
	mailersendOperations,
} from './endpoints/manifest';
import {
	getMailerSendInputSchema,
	getMailerSendOutputSchema,
} from './endpoints/openapi-schema';
import { MAILERSEND_OPERATION_IDS } from './endpoints/operation-types';

const ids = mailersendOperations.map((operation) => operation.id);
const OPERATION_COUNT = 147;

describe('mailersend-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			MailerSendManifestSchema.safeParse(mailersendManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	// Each suppression list's DELETE route is two operations: deleteMany takes
	// `ids`, deleteAll takes `all: true`.
	it(`has ${OPERATION_COUNT} operations, one per id, on ${OPERATION_COUNT - 5} routes`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...MAILERSEND_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			mailersendOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect(routes.size).toBe(OPERATION_COUNT - 5);
	});

	it("shares each suppression list's DELETE route between its own deleteMany and deleteAll only", () => {
		const lists = {
			blocklist: '/suppressions/blocklist',
			hardBounces: '/suppressions/hard-bounces',
			onHoldList: '/suppressions/on-hold-list',
			spamComplaints: '/suppressions/spam-complaints',
			unsubscribes: '/suppressions/unsubscribes',
		};
		for (const [list, path] of Object.entries(lists)) {
			expect(
				mailersendOperations
					.filter((o) => o.method === 'DELETE' && o.path === path)
					.map((o) => o.id)
					.sort(),
			).toEqual([
				`suppressions.${list}.deleteAll`,
				`suppressions.${list}.deleteMany`,
			]);
		}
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
					!(inner in mailersendDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(mailersendManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of mailersendOperations) {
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
				getMailerSendInputSchema(id);
				getMailerSendOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of mailersendOperations) {
			if (operation.request !== 'none') continue;
			const schema = getMailerSendInputSchema(operation.id);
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
		for (const operation of mailersendOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (mailersendDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getMailerSendOutputSchema(operation.id).safeParse({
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
		const wrong = mailersendOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					mailersendEndpointMeta[o.id as keyof typeof mailersendEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('requires approval for credential-revealing GETs', () => {
		const wrong = mailersendOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					mailersendEndpointMeta[o.id as keyof typeof mailersendEndpointMeta]
						.riskLevel !==
					(['emailVerification.verifyList'].includes(o.id)
						? 'destructive'
						: 'read'),
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every other method write or destructive, except reads sent as POST', () => {
		const postReads = new Set<string>([]);
		const risk = (id: string) =>
			mailersendEndpointMeta[id as keyof typeof mailersendEndpointMeta]
				.riskLevel;
		const wrong = mailersendOperations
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
					mailersendEndpointMeta[id as keyof typeof mailersendEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
