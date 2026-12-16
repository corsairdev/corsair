import { cloudsmithEndpointMeta } from './endpoints/catalog';
import {
	CloudsmithManifestSchema,
	cloudsmithDefinitions,
	cloudsmithManifest,
	cloudsmithOperations,
} from './endpoints/manifest';
import {
	getCloudsmithInputSchema,
	getCloudsmithOutputSchema,
} from './endpoints/openapi-schema';
import { CLOUDSMITH_OPERATION_IDS } from './endpoints/operation-types';

const ids = cloudsmithOperations.map((operation) => operation.id);
const OPERATION_COUNT = 403;

/** A test's subject from the manifest: the test fails when there is none. */
function subject<T>(value: T | undefined): T {
	if (value === undefined)
		throw new Error('The manifest has no subject for this test.');
	return value;
}

describe('cloudsmith-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			CloudsmithManifestSchema.safeParse(cloudsmithManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...CLOUDSMITH_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			cloudsmithOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in cloudsmithDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(cloudsmithManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of cloudsmithOperations) {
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
				getCloudsmithInputSchema(id);
				getCloudsmithOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		// A route whose only required fields are plain-string path values.
		const operation = subject(
			cloudsmithOperations.find((o) => {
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
		const schema = getCloudsmithInputSchema(operation.id);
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
		for (const operation of cloudsmithOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (cloudsmithDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getCloudsmithOutputSchema(operation.id).safeParse({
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
		const wrong = cloudsmithOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					cloudsmithEndpointMeta[o.id as keyof typeof cloudsmithEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('applies the documented GET operation risk levels', () => {
		const overrides = new Map<string, string>([
			['entitlements.get', 'destructive'],
			['entitlements.list', 'destructive'],
			['upstreams.alpine.get', 'destructive'],
			['upstreams.alpine.list', 'destructive'],
			['upstreams.cargo.get', 'destructive'],
			['upstreams.cargo.list', 'destructive'],
			['upstreams.composer.get', 'destructive'],
			['upstreams.composer.list', 'destructive'],
			['upstreams.conda.get', 'destructive'],
			['upstreams.conda.list', 'destructive'],
			['upstreams.cran.get', 'destructive'],
			['upstreams.cran.list', 'destructive'],
			['upstreams.dart.get', 'destructive'],
			['upstreams.dart.list', 'destructive'],
			['upstreams.deb.get', 'destructive'],
			['upstreams.deb.list', 'destructive'],
			['upstreams.docker.get', 'destructive'],
			['upstreams.docker.list', 'destructive'],
			['upstreams.generic.get', 'destructive'],
			['upstreams.generic.list', 'destructive'],
			['upstreams.go.get', 'destructive'],
			['upstreams.go.list', 'destructive'],
			['upstreams.helm.get', 'destructive'],
			['upstreams.helm.list', 'destructive'],
			['upstreams.hex.get', 'destructive'],
			['upstreams.hex.list', 'destructive'],
			['upstreams.huggingface.get', 'destructive'],
			['upstreams.huggingface.list', 'destructive'],
			['upstreams.maven.get', 'destructive'],
			['upstreams.maven.list', 'destructive'],
			['upstreams.nix.get', 'destructive'],
			['upstreams.nix.list', 'destructive'],
			['upstreams.npm.get', 'destructive'],
			['upstreams.npm.list', 'destructive'],
			['upstreams.nuget.get', 'destructive'],
			['upstreams.nuget.list', 'destructive'],
			['upstreams.python.get', 'destructive'],
			['upstreams.python.list', 'destructive'],
			['upstreams.rpm.get', 'destructive'],
			['upstreams.rpm.list', 'destructive'],
			['upstreams.ruby.get', 'destructive'],
			['upstreams.ruby.list', 'destructive'],
			['upstreams.skills.get', 'destructive'],
			['upstreams.skills.list', 'destructive'],
			['upstreams.swift.get', 'destructive'],
			['upstreams.swift.list', 'destructive'],
		]);
		const wrong = cloudsmithOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					cloudsmithEndpointMeta[o.id as keyof typeof cloudsmithEndpointMeta]
						.riskLevel !== (overrides.get(o.id) ?? 'read'),
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET operation above read', () => {
		const searches = new Set<string>([
			'files.validate',
			'packageMetadata.validate',
			'packages.validateUpload.alpine',
			'packages.validateUpload.cargo',
			'packages.validateUpload.cocoapods',
			'packages.validateUpload.composer',
			'packages.validateUpload.conan',
			'packages.validateUpload.conda',
			'packages.validateUpload.cran',
			'packages.validateUpload.dart',
			'packages.validateUpload.deb',
			'packages.validateUpload.docker',
			'packages.validateUpload.generic',
			'packages.validateUpload.go',
			'packages.validateUpload.helm',
			'packages.validateUpload.hex',
			'packages.validateUpload.huggingface',
			'packages.validateUpload.luarocks',
			'packages.validateUpload.maven',
			'packages.validateUpload.mcp',
			'packages.validateUpload.nix',
			'packages.validateUpload.npm',
			'packages.validateUpload.nuget',
			'packages.validateUpload.p2',
			'packages.validateUpload.python',
			'packages.validateUpload.raw',
			'packages.validateUpload.rpm',
			'packages.validateUpload.ruby',
			'packages.validateUpload.skills',
			'packages.validateUpload.swift',
			'packages.validateUpload.terraform',
			'packages.validateUpload.vagrant',
			'policies.validate',
			'repos.geoip.test',
		]);
		const wrong = cloudsmithOperations
			.filter((o) => o.method !== 'GET' && !searches.has(o.id))
			.filter(
				(o) =>
					cloudsmithEndpointMeta[o.id as keyof typeof cloudsmithEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					cloudsmithEndpointMeta[id as keyof typeof cloudsmithEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
