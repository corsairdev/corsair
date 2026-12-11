import { pingoneEndpointMeta } from './endpoints/catalog';
import {
	PingOneManifestSchema,
	pingoneDefinitions,
	pingoneManifest,
	pingoneOperations,
} from './endpoints/manifest';
import {
	getPingOneInputSchema,
	getPingOneOutputSchema,
} from './endpoints/openapi-schema';
import { PINGONE_OPERATION_IDS } from './endpoints/operation-types';

const ids = pingoneOperations.map((operation) => operation.id);
const OPERATION_COUNT = 750;

/** A test's subject from the manifest: the test fails when there is none. */
function subject<T>(value: T | undefined): T {
	if (value === undefined)
		throw new Error('The manifest has no subject for this test.');
	return value;
}

describe('pingone-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			PingOneManifestSchema.safeParse(pingoneManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...PINGONE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			// Variants share a route and differ in their body or Accept type.
			pingoneOperations.map(
				(o) =>
					`${o.method} ${o.path} ${o.bodyMediaType ?? ''} ${(o.fileTypes ?? []).join()}`,
			),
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
					!(inner in pingoneDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(pingoneManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of pingoneOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const [name, schema] of Object.entries(properties)) {
				// A segment the vendor marks optional is the one exception.
				if (
					schema['x-corsair-in'] === 'path' &&
					schema['x-corsair-optional-segment'] !== true &&
					!required.has(name)
				) {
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
				getPingOneInputSchema(id);
				getPingOneOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		// A route whose only required fields are plain-string path values.
		const operation = subject(
			pingoneOperations.find((o) => {
				if (o.request !== 'none' || !/\{\w+\}/.test(o.path)) return false;
				const properties = (o.input.properties ?? {}) as Record<
					string,
					Record<string, unknown>
				>;
				return ((o.input.required ?? []) as string[]).every((name) => {
					const field = properties[name];
					return (
						field?.['x-corsair-in'] === 'path' &&
						field.type === 'string' &&
						!field.format &&
						!field.pattern &&
						!field.enum
					);
				});
			}),
		);
		const schema = getPingOneInputSchema(operation.id);
		const valid = Object.fromEntries(
			((operation.input.required ?? []) as string[]).map((name) => [
				name,
				'value-1',
			]),
		);
		expect(schema.safeParse({}).success).toBe(false);
		expect(schema.safeParse(valid).success).toBe(true);
		const withUnknown = schema.safeParse({ ...valid, __not_a_field__: 1 });
		expect(withUnknown.success).toBe(false);
		expect(JSON.stringify(withUnknown.error?.issues)).toContain(
			'unrecognized_keys',
		);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of pingoneOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (pingoneDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getPingOneOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (
				!parsed.success ||
				!(
					typeof parsed.data === 'object' &&
					parsed.data !== null &&
					'__added_later__' in parsed.data
				)
			)
				failed.push(operation.id);
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = pingoneOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					pingoneEndpointMeta[o.id as keyof typeof pingoneEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('applies the documented GET operation risk levels', () => {
		const overrides = new Map<string, string>([
			['applications.getSecret', 'destructive'],
			['dataExplorations.get', 'destructive'],
			['davinciApplications.get', 'destructive'],
			['davinciApplications.list', 'destructive'],
			['identityProviders.get', 'destructive'],
			['identityProviders.list', 'destructive'],
			['propagation.stores.get', 'destructive'],
			['propagation.stores.list', 'destructive'],
			['recaptchaV2Config.get', 'destructive'],
			['resources.getSecret', 'destructive'],
			['subscriptions.get', 'destructive'],
			['subscriptions.list', 'destructive'],
			['users.credentialOffers.get', 'destructive'],
			['users.pairingKeys.get', 'destructive'],
			['users.verifyTransactions.getDocument', 'destructive'],
			['users.verifyTransactions.getVerifiedData', 'destructive'],
			['users.verifyTransactions.listDocuments', 'destructive'],
			['users.verifyTransactions.listVerifiedData', 'destructive'],
			['variables.get', 'destructive'],
			['variables.list', 'destructive'],
		]);
		const wrong = pingoneOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					pingoneEndpointMeta[o.id as keyof typeof pingoneEndpointMeta]
						.riskLevel !== (overrides.get(o.id) ?? 'read'),
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET operation above read', () => {
		const searches = new Set<string>([
			'activities.search',
			'decisionEndpoints.evaluate',
			'decisionEndpoints.evaluateBulk',
			'flows.validate',
			'flows.versions.export',
			'forms.export',
			'identityProviders.discover',
			'metrics.getDavinciCounts',
			'propagation.storeMetadata.readAquera',
			'propagation.storeMetadata.readAzureActiveDirectorySAML2',
			'propagation.storeMetadata.readDirectory',
			'propagation.storeMetadata.readGitHubEMU',
			'propagation.storeMetadata.readGoogleApps',
			'propagation.storeMetadata.readLdapGateway',
			'propagation.storeMetadata.readPingOne',
			'propagation.storeMetadata.readSalesforce',
			'propagation.storeMetadata.readSalesforceContacts',
			'propagation.storeMetadata.readScim',
			'propagation.storeMetadata.readServiceNow',
			'propagation.storeMetadata.readSlack',
			'propagation.storeMetadata.readWorkday',
			'propagation.storeMetadata.readZoom',
			'propagation.stores.testConnection',
		]);
		const wrong = pingoneOperations
			.filter((o) => o.method !== 'GET' && !searches.has(o.id))
			.filter(
				(o) =>
					pingoneEndpointMeta[o.id as keyof typeof pingoneEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					pingoneEndpointMeta[id as keyof typeof pingoneEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
