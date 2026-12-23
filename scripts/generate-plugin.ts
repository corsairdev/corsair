import { execSync } from 'child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import {
	PLUGIN_DOCS_FILE,
	starterPluginDocsYaml,
} from './plugin-docs-requirements.ts';
import {
	buildAuthConfigTs,
	buildOAuthTenantLinkTs,
	buildTenantMatcherTs,
	formatTenantRoutingPluginFields,
} from './plugin-tenant-routing-scaffold.ts';

function validatePascalCase(name: string): void {
	if (name.includes('-')) {
		throw new Error(
			`Invalid plugin name: "${name}". Must be PascalCase (e.g., "Slack", "GoogleCalendar").`,
		);
	}
	if (name.includes('_')) {
		throw new Error(
			`Invalid plugin name: "${name}". Must be PascalCase (e.g., "Slack", "GoogleCalendar").`,
		);
	}
	if (name.includes(' ')) {
		throw new Error(
			`Invalid plugin name: "${name}". Must be PascalCase (e.g., "Slack", "GoogleCalendar").`,
		);
	}
	if (!/^[A-Z]/.test(name)) {
		throw new Error(
			`Invalid plugin name: "${name}". Must start with an uppercase letter.`,
		);
	}
	if (!/^[A-Z][a-zA-Z]*$/.test(name)) {
		throw new Error(
			`Invalid plugin name: "${name}". Must contain only letters in PascalCase.`,
		);
	}
}

function toCamelCase(pascalName: string): string {
	return pascalName.charAt(0).toLowerCase() + pascalName.slice(1);
}

function generatePlugin(pluginName: string) {
	validatePascalCase(pluginName);

	const pascalName = pluginName;
	const camelName = toCamelCase(pluginName);
	const lowerName = pluginName.toLowerCase();

	const rootDir = join(import.meta.dirname, '..');
	const packagesDir = join(rootDir, 'packages');
	const pluginDir = join(packagesDir, lowerName);

	if (existsSync(pluginDir)) {
		console.error(
			`Plugin "${lowerName}" already exists at packages/${lowerName}`,
		);
		process.exit(1);
	}

	mkdirSync(pluginDir, { recursive: true });
	mkdirSync(join(pluginDir, 'endpoints'), { recursive: true });
	mkdirSync(join(pluginDir, 'webhooks'), { recursive: true });
	mkdirSync(join(pluginDir, 'schema'), { recursive: true });

	const tenantRoutingPluginFields = formatTenantRoutingPluginFields(pascalName);
	const authConfigBlock = buildAuthConfigTs(camelName, ['api_key', 'oauth_2']);

	// ── package.json ──────────────────────────────────────────────────────────
	const packageJson = {
		name: `@corsair-dev/${lowerName}`,
		version: '0.1.0',
		description: `${pascalName} plugin for Corsair`,
		type: 'module',
		main: './dist/index.js',
		module: './dist/index.js',
		types: './dist/index.d.ts',
		exports: {
			'.': {
				'dev-source': './index.ts',
				types: './dist/index.d.ts',
				default: './dist/index.js',
			},
		},
		scripts: {
			build: 'rm -rf dist && tsc --build --force && tsup',
			typecheck: 'tsc --noEmit',
			test: 'jest',
		},
		peerDependencies: {
			corsair: '>=0.1.0',
			zod: '^4.1.13',
		},
		devDependencies: {
			'@types/jest': '^29.5.14',
			corsair: 'workspace:*',
			jest: '^29.7.0',
			'ts-jest': '^29.4.9',
			tsup: '^8.0.1',
			typescript: 'catalog:',
			zod: '^4.1.13',
		},
		keywords: ['corsair', lowerName, 'plugin'],
		author: '',
		license: 'Apache-2.0',
		files: ['dist'],
	};
	writeFileSync(
		join(pluginDir, 'package.json'),
		JSON.stringify(packageJson, null, 2) + '\n',
	);
	// Fails validate:plugins until its TODO description is replaced.
	writeFileSync(
		join(pluginDir, PLUGIN_DOCS_FILE),
		starterPluginDocsYaml(pascalName),
	);

	// ── tsconfig.json ─────────────────────────────────────────────────────────
	const tsconfig = {
		extends: '../../tsconfig.base.json',
		compilerOptions: {
			lib: ['esnext'],
			types: ['node', 'jest'],
			module: 'ESNext',
			moduleResolution: 'Bundler',
			outDir: './dist',
			rootDir: './',
			composite: true,
			incremental: true,
			emitDeclarationOnly: true,
			declaration: true,
			declarationMap: true,
			skipLibCheck: true,
		},
		include: ['./**/*'],
		exclude: ['dist', 'node_modules'],
		references: [],
	};
	writeFileSync(
		join(pluginDir, 'tsconfig.json'),
		JSON.stringify(tsconfig, null, 2) + '\n',
	);

	// ── tsup.config.ts ────────────────────────────────────────────────────────
	writeFileSync(
		join(pluginDir, 'tsup.config.ts'),
		`import { defineConfig } from 'tsup';

export default defineConfig({
\tclean: false,
\tdts: false,
\tformat: ['esm'],
\ttarget: 'esnext',
\tplatform: 'node',
\tbundle: true,
\tsplitting: true,
\tminify: true,
\toutDir: 'dist',
\texternal: ['corsair', 'zod'],
\tentry: ['index.ts'],
});
`,
	);

	// ── webhooks/tenant-matcher.ts + oauth-tenant-link.ts ─────────────────────
	writeFileSync(
		join(pluginDir, 'webhooks', 'tenant-matcher.ts'),
		buildTenantMatcherTs(pascalName, lowerName),
	);
	writeFileSync(
		join(pluginDir, 'webhooks', 'oauth-tenant-link.ts'),
		buildOAuthTenantLinkTs(pascalName),
	);

	// ── index.ts ──────────────────────────────────────────────────────────────
	writeFileSync(
		join(pluginDir, 'index.ts'),
		`import type {
\tBindEndpoints,
\tBindWebhooks,
\tCorsairEndpoint,
\tCorsairErrorHandler,
\tCorsairPlugin,
\tCorsairPluginContext,
\tCorsairWebhook,
\tKeyBuilderContext,
\tPickAuth,
\tPluginAuthConfig,
\tPluginPermissionsConfig,
\tRequiredPluginEndpointMeta,
\tRequiredPluginEndpointSchemas,
\tRequiredPluginWebhookSchemas,
} from 'corsair/core';
import type { AuthTypes } from 'corsair/core';
import type { ${pascalName}EndpointInputs, ${pascalName}EndpointOutputs } from './endpoints/types';
import { ${pascalName}EndpointInputSchemas, ${pascalName}EndpointOutputSchemas } from './endpoints/types';
import type {
\t${pascalName}WebhookOutputs,
\tExampleEvent,
} from './webhooks/types';
import { ${camelName}WebhookContract, ExampleEventSchema } from './webhooks/types';
import { Example } from './endpoints';
import { ${pascalName}Schema } from './schema';
import { ExampleWebhooks } from './webhooks';
import { errorHandlers } from './error-handlers';
import { match${pascalName}TenantWebhook } from './webhooks/tenant-matcher';
import { resolve${pascalName}OAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';

export type ${pascalName}PluginOptions = {
\tauthType?: PickAuth<'api_key' | 'oauth_2'>;
\tkey?: string;
\twebhookSecret?: string;
\thooks?: Internal${pascalName}Plugin['hooks'];
\twebhookHooks?: Internal${pascalName}Plugin['webhookHooks'];
\terrorHandlers?: CorsairErrorHandler;
\tpermissions?: PluginPermissionsConfig<typeof ${camelName}EndpointsNested>;
};

export type ${pascalName}Context = CorsairPluginContext<
\ttypeof ${pascalName}Schema,
\t${pascalName}PluginOptions
>;

export type ${pascalName}KeyBuilderContext = KeyBuilderContext<${pascalName}PluginOptions>;

export type ${pascalName}BoundEndpoints = BindEndpoints<typeof ${camelName}EndpointsNested>;

type ${pascalName}Endpoint<
\tK extends keyof ${pascalName}EndpointOutputs,
> = CorsairEndpoint<
\t${pascalName}Context,
\t${pascalName}EndpointInputs[K],
\t${pascalName}EndpointOutputs[K]
>;

export type ${pascalName}Endpoints = {
\texampleGet: ${pascalName}Endpoint<'exampleGet'>;
};

type ${pascalName}Webhook<
\tK extends keyof ${pascalName}WebhookOutputs,
\tTEvent,
> = CorsairWebhook<${pascalName}Context, TEvent, ${pascalName}WebhookOutputs[K]>;

export type ${pascalName}Webhooks = {
\texample: ${pascalName}Webhook<'example', ExampleEvent>;
};

export type ${pascalName}BoundWebhooks = BindWebhooks<${pascalName}Webhooks>;

const ${camelName}EndpointsNested = {
\texample: {
\t\tget: Example.get,
\t},
} as const;

const ${camelName}WebhooksNested = {
\texample: {
\t\texample: ExampleWebhooks.example,
\t},
} as const;

export const ${camelName}EndpointSchemas = {
\t'example.get': {
\t\tinput: ${pascalName}EndpointInputSchemas.exampleGet,
\t\toutput: ${pascalName}EndpointOutputSchemas.exampleGet,
\t},
} as const satisfies RequiredPluginEndpointSchemas<typeof ${camelName}EndpointsNested>;

const ${camelName}WebhookSchemas = {
\t'example.example': {
\t\tdescription: 'An example webhook event',
\t\tpayload: ExampleEventSchema,
\t\tresponse: ExampleEventSchema,
\t},
} as const satisfies RequiredPluginWebhookSchemas<typeof ${camelName}WebhooksNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const ${camelName}EndpointMeta = {
\t'example.get': {
\t\triskLevel: 'read',
\t\tdescription: 'Get an example resource by ID',
\t},
} as const satisfies RequiredPluginEndpointMeta<typeof ${camelName}EndpointsNested>;

${authConfigBlock}

export type Base${pascalName}Plugin<T extends ${pascalName}PluginOptions> = CorsairPlugin<
\t'${lowerName}',
\ttypeof ${pascalName}Schema,
\ttypeof ${camelName}EndpointsNested,
\ttypeof ${camelName}WebhooksNested,
\tT,
\ttypeof defaultAuthType
>;

export type Internal${pascalName}Plugin = Base${pascalName}Plugin<${pascalName}PluginOptions>;

export type External${pascalName}Plugin<T extends ${pascalName}PluginOptions> =
\tBase${pascalName}Plugin<T>;

export function ${lowerName}<const T extends ${pascalName}PluginOptions>(
\tincomingOptions: ${pascalName}PluginOptions & T = {} as ${pascalName}PluginOptions & T,
): External${pascalName}Plugin<T> {
\tconst options = {
\t\t...incomingOptions,
\t\tauthType: incomingOptions.authType ?? defaultAuthType,
\t};
\treturn {
\t\tid: '${lowerName}',
\t\tauthConfig: ${camelName}AuthConfig,
\t\tschema: ${pascalName}Schema,
\t\toptions: options,
\t\thooks: options.hooks,
\t\twebhookHooks: options.webhookHooks,
\t\tendpoints: ${camelName}EndpointsNested,
\t\twebhooks: ${camelName}WebhooksNested,
\t\tendpointMeta: ${camelName}EndpointMeta,
\t\tendpointSchemas: ${camelName}EndpointSchemas,
\t\twebhookSchemas: ${camelName}WebhookSchemas,
\t\twebhookContract: ${camelName}WebhookContract,
\t\tpluginWebhookMatcher: (request) => {
\t\t\tconst headers = request.headers;
\t\t\t// TODO: Update to match your webhook signature headers
\t\t\treturn 'x-${lowerName}-signature' in headers;
\t\t},
${tenantRoutingPluginFields}
\t\terrorHandlers: {
\t\t\t...errorHandlers,
\t\t\t...options.errorHandlers,
\t\t},
\t\tkeyBuilder: async (ctx: ${pascalName}KeyBuilderContext, source) => {
\t\t\tif (source === 'webhook' && options.webhookSecret) {
\t\t\t\treturn options.webhookSecret;
\t\t\t}

\t\t\tif (source === 'webhook') {
\t\t\t\tconst res = await ctx.keys.get_webhook_signature();
\t\t\t\treturn res ?? '';
\t\t\t}

\t\t\tif (source === 'endpoint' && options.key) {
\t\t\t\treturn options.key;
\t\t\t}

\t\t\tif (source === 'endpoint' && ctx.authType === 'api_key') {
\t\t\t\tconst res = await ctx.keys.get_api_key();
\t\t\t\treturn res ?? '';
\t\t\t}

\t\t\tif (source === 'endpoint' && ctx.authType === 'oauth_2') {
\t\t\t\tconst res = await ctx.keys.get_access_token();
\t\t\t\treturn res ?? '';
\t\t\t}

\t\t\treturn '';
\t\t},
\t} satisfies Internal${pascalName}Plugin;
}

export type {
\tExampleEvent,
\t${pascalName}WebhookOutputs,
} from './webhooks/types';

export type {
\t${pascalName}EndpointInputs,
\t${pascalName}EndpointOutputs,
\tExampleGetInput,
\tExampleGetResponse,
} from './endpoints/types';
`,
	);

	// ── client.ts ─────────────────────────────────────────────────────────────
	writeFileSync(
		join(pluginDir, 'client.ts'),
		`import type { ApiRequestOptions } from 'corsair/http';
import type { OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class ${pascalName}APIError extends Error {
\tconstructor(
\t\tmessage: string,
\t\tpublic readonly code?: string,
\t) {
\t\tsuper(message);
\t\tthis.name = '${pascalName}APIError';
\t}
}

// TODO: Update with your API base URL
const ${pascalName.toUpperCase()}_API_BASE = 'https://api.example.com';

export async function make${pascalName}Request<T>(
\tendpoint: string,
\tapiKey: string,
\toptions: {
\t\tmethod?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
\t\tbody?: Record<string, unknown>;
\t\tquery?: Record<string, string | number | boolean | undefined>;
\t} = {},
): Promise<T> {
\tconst { method = 'GET', body, query } = options;

\tconst config: OpenAPIConfig = {
\t\tBASE: ${pascalName.toUpperCase()}_API_BASE,
\t\tVERSION: '1.0.0',
\t\tWITH_CREDENTIALS: false,
\t\tCREDENTIALS: 'omit',
\t\tTOKEN: apiKey,
\t\tHEADERS: {
\t\t\t'Content-Type': 'application/json',
\t\t\t// TODO: Add authentication headers
\t\t\t// 'Authorization': \\\`Bearer \\\${apiKey}\\\`
\t\t},
\t};

\tconst requestOptions: ApiRequestOptions = {
\t\tmethod,
\t\turl: endpoint,
\t\tbody:
\t\t\tmethod === 'POST' || method === 'PUT' || method === 'PATCH'
\t\t\t\t? body
\t\t\t\t: undefined,
\t\tmediaType: 'application/json; charset=utf-8',
\t\tquery: method === 'GET' ? query : undefined,
\t};

\ttry {
\t\treturn await request<T>(config, requestOptions);
\t} catch (error) {
\t\t// Rethrow core's ApiError as is: its status and retryAfter are what the
\t\t// error handlers match (429 retries) and what core reads to refresh an
\t\t// OAuth token after a 401. Wrapping it in a new error loses both.
\t\tif (error instanceof ApiError) throw error;
\t\tif (error instanceof Error) {
\t\t\tthrow new ${pascalName}APIError(error.message);
\t\t}
\t\tthrow new ${pascalName}APIError('Unknown error');
\t}
}
`,
	);

	// ── error-handlers.ts ─────────────────────────────────────────────────────
	writeFileSync(
		join(pluginDir, 'error-handlers.ts'),
		`import { ApiError } from 'corsair/http';
import type { CorsairErrorHandler } from 'corsair/core';

export const errorHandlers = {
\tRATE_LIMIT_ERROR: {
\t\tmatch: (error: Error) => {
\t\t\tif (error instanceof ApiError && error.status === 429) return true;
\t\t\tconst msg = error.message.toLowerCase();
\t\t\treturn msg.includes('rate_limited') || msg.includes('429');
\t\t},
\t\t// Core's request() has already retried this 429 (three times, honouring
\t\t// Retry-After) before it reaches a handler. Retrying the endpoint again
\t\t// here would multiply the attempts and the wait.
\t\thandler: async () => ({ maxRetries: 0 }),
\t},
\tAUTH_ERROR: {
\t\tmatch: (error: Error) => {
\t\t\tif (error instanceof ApiError && error.status === 401) return true;
\t\t\tconst msg = error.message.toLowerCase();
\t\t\treturn msg.includes('unauthorized') || msg.includes('invalid_auth');
\t\t},
\t\thandler: async () => ({ maxRetries: 0 }),
\t},
\tDEFAULT: {
\t\tmatch: () => true,
\t\thandler: async () => ({ maxRetries: 0 }),
\t},
} satisfies CorsairErrorHandler;
`,
	);

	// ── endpoints/types.ts ────────────────────────────────────────────────────
	writeFileSync(
		join(pluginDir, 'endpoints', 'types.ts'),
		`import { z } from 'zod';

const ExampleGetInputSchema = z.object({
\tid: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
\tid: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type ${pascalName}EndpointInputs = {
\texampleGet: ExampleGetInput;
};

export type ${pascalName}EndpointOutputs = {
\texampleGet: ExampleGetResponse;
};

export const ${pascalName}EndpointInputSchemas = {
\texampleGet: ExampleGetInputSchema,
} as const;

export const ${pascalName}EndpointOutputSchemas = {
\texampleGet: ExampleGetResponseSchema,
} as const;
`,
	);

	// ── endpoints/example.ts ──────────────────────────────────────────────────
	writeFileSync(
		join(pluginDir, 'endpoints', 'example.ts'),
		`import { logEventFromContext } from 'corsair/core';
import type { ${pascalName}Endpoints } from '..';
import type { ${pascalName}EndpointOutputs } from './types';
import { make${pascalName}Request } from '../client';

export const get: ${pascalName}Endpoints['exampleGet'] = async (ctx, input) => {
\tconst response = await make${pascalName}Request<${pascalName}EndpointOutputs['exampleGet']>(
\t\t\`example/\${input.id}\`,
\t\tctx.key,
\t\t{ method: 'GET' },
\t);

\tawait logEventFromContext(ctx, '${lowerName}.example.get', { ...input }, 'completed');
\treturn response;
};
`,
	);

	// ── endpoints/index.ts ────────────────────────────────────────────────────
	writeFileSync(
		join(pluginDir, 'endpoints', 'index.ts'),
		`import { get as exampleGet } from './example';

export const Example = {
\tget: exampleGet,
};

export * from './types';
`,
	);

	// ── webhooks/types.ts ─────────────────────────────────────────────────────
	writeFileSync(
		join(pluginDir, 'webhooks', 'types.ts'),
		`import type {
\tCorsairWebhookMatcher,
\tPluginWebhookContract,
\tRawWebhookRequest,
\tWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';

export const ${pascalName}WebhookPayloadSchema = z.object({
\ttype: z.string(),
\tcreated_at: z.string(),
\tdata: z.record(z.string(), z.unknown()),
});

export type ${pascalName}WebhookPayload = z.infer<
\ttypeof ${pascalName}WebhookPayloadSchema
>;

export const ExampleEventSchema = ${pascalName}WebhookPayloadSchema.extend({
\ttype: z.literal('example'),
\tdata: z
\t\t.object({
\t\t\tid: z.string(),
\t\t})
\t\t.loose(),
});

export type ExampleEvent = z.infer<typeof ExampleEventSchema>;

export type ${pascalName}WebhookOutputs = {
\texample: ExampleEvent;
};

function parseBody(body: unknown): Record<string, unknown> | null {
\tif (typeof body === 'string') {
\t\ttry {
\t\t\tconst parsed = JSON.parse(body);
\t\t\treturn parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)
\t\t\t\t? (parsed as Record<string, unknown>)
\t\t\t\t: null;
\t\t} catch {
\t\t\treturn null;
\t\t}
\t}
\treturn body !== null && typeof body === 'object' && !Array.isArray(body)
\t\t? (body as Record<string, unknown>)
\t\t: null;
}

export function create${pascalName}Match(eventType: string): CorsairWebhookMatcher {
\treturn (request: RawWebhookRequest) => {
\t\tconst parsedBody = parseBody(request.body);
\t\treturn parsedBody !== null && parsedBody.type === eventType;
\t};
}

export function verify${pascalName}WebhookSignature(
\trequest: Pick<WebhookRequest, 'headers' | 'rawBody'>,
\tsecret: string,
): { valid: boolean; error?: string } {
\t// TODO: Check the signature (verifyHmacSignature in corsair/http). Until then every delivery is refused.
\treturn { valid: false, error: 'Signature check not implemented' };
}

/** What Hub runs on a delivery. A test has to show it accepting one signed the way the vendor signs. */
export const ${camelName}WebhookContract: PluginWebhookContract = {
\tverify: (request, secret) =>
\t\tverify${pascalName}WebhookSignature(request, secret).valid,
\teventName: (request) =>
\t\tparseBody(request.rawBody)?.type === 'example' ? 'example.example' : null,
};
`,
	);

	// ── webhooks/example.ts ───────────────────────────────────────────────────
	writeFileSync(
		join(pluginDir, 'webhooks', 'example.ts'),
		`import { logEventFromContext } from 'corsair/core';
import type { ${pascalName}Webhooks } from '..';
import { create${pascalName}Match, verify${pascalName}WebhookSignature } from './types';

export const example: ${pascalName}Webhooks['example'] = {
\tmatch: create${pascalName}Match('example'),

\thandler: async (ctx, request) => {
\t\tconst verification = verify${pascalName}WebhookSignature(request, ctx.key);
\t\tif (!verification.valid) {
\t\t\treturn {
\t\t\t\tsuccess: false,
\t\t\t\tstatusCode: 401,
\t\t\t\terror: verification.error || 'Signature verification failed',
\t\t\t};
\t\t}

\t\tconst event = request.payload;
\t\tif (event.type !== 'example') {
\t\t\treturn { success: true, data: undefined };
\t\t}

\t\tawait logEventFromContext(ctx, '${lowerName}.webhook.example', { ...event }, 'completed');

\t\treturn { success: true, data: event };
\t},
};
`,
	);

	// ── webhooks/index.ts ─────────────────────────────────────────────────────
	writeFileSync(
		join(pluginDir, 'webhooks', 'index.ts'),
		`import { example } from './example';

export const ExampleWebhooks = {
\texample: example,
};

export * from './types';
export * from './tenant-matcher';
export * from './oauth-tenant-link';
`,
	);

	// ── schema/database.ts ────────────────────────────────────────────────────
	writeFileSync(
		join(pluginDir, 'schema', 'database.ts'),
		`import { z } from 'zod';

// TODO: Define your database entities here
// export const ${pascalName}Example = z.object({
// \tid: z.string(),
// \tname: z.string(),
// \tcreated_at: z.coerce.date().nullable().optional(),
// });
// export type ${pascalName}Example = z.infer<typeof ${pascalName}Example>;
`,
	);

	// ── schema/index.ts ───────────────────────────────────────────────────────
	writeFileSync(
		join(pluginDir, 'schema', 'index.ts'),
		`export const ${pascalName}Schema = {
\tversion: '1.0.0',
\tentities: {},
} as const;
`,
	);

	// ── jest.config.cjs + starter test ────────────────────────────────────────
	// Verbatim copy of packages/tavily/jest.config.cjs (a known-working plugin
	// config) so scaffolds inherit every alias and transform real tests need.
	writeFileSync(
		join(pluginDir, 'jest.config.cjs'),
		`module.exports = {
	preset: 'ts-jest',
	testEnvironment: 'node',
	roots: ['<rootDir>'],
	testMatch: [
		'**/*.test.ts',
		'**/tests/**/*.test.ts',
		'**/plugins/**/*.test.ts',
		'**/setup/**/*.test.ts',
	],
	collectCoverageFrom: [
		'**/*.ts',
		'!**/*.d.ts',
		'!**/node_modules/**',
		'!**/dist/**',
		'!jest.config.ts',
		'!tests/**',
	],
	moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
	transform: {
		'^.+\\\\.yaml$': '<rootDir>/../corsair/jest-yaml-transform.cjs',
		'^.+\\\\.ts$': [
			'ts-jest',
			{
				useESM: true,
				tsconfig: {
					esModuleInterop: true,
					allowSyntheticDefaultImports: true,
					verbatimModuleSyntax: false,
					module: 'ESNext',
					moduleResolution: 'Bundler',
				},
			},
		],
		'.*\\\\.js$': [
			'ts-jest',
			{
				useESM: true,
				tsconfig: {
					esModuleInterop: true,
					allowSyntheticDefaultImports: true,
				},
			},
		],
	},
	moduleNameMapper: {
		'^corsair/core$': '<rootDir>/../corsair/core.ts',
		'^corsair/http$': '<rootDir>/../corsair/http.ts',
		'^(\\\\.\\\\.?/.*)\\\\.js$': '$1',
	},
	transformIgnorePatterns: ['node_modules/(?!.*uuid.*)'],
	extensionsToTreatAsEsm: ['.ts'],
	testTimeout: 30000,
	verbose: true,
};
`,
	);
	writeFileSync(
		join(pluginDir, 'schema.test.ts'),
		`import { ${pascalName}Schema } from './schema';

describe('${pascalName} schema', () => {
\tit('declares a semver version', () => {
\t\texpect(${pascalName}Schema.version).toBeDefined();
\t\texpect(${pascalName}Schema.version).toMatch(/^\\d+\\.\\d+\\.\\d+$/);
\t});

\tit('declares an entities map', () => {
\t\texpect(typeof ${pascalName}Schema.entities).toBe('object');
\t\texpect(${pascalName}Schema.entities).not.toBeNull();
\t\texpect(Array.isArray(Object.keys(${pascalName}Schema.entities))).toBe(true);
\t\tfor (const entity of Object.values(${pascalName}Schema.entities)) {
\t\t\texpect(entity).toBeDefined();
\t\t}
\t});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
`,
	);

	// ── Update core/constants.ts to register the new provider ─────────────────
	const constantsPath = join(packagesDir, 'corsair', 'core', 'constants.ts');
	if (existsSync(constantsPath)) {
		const content = readFileSync(constantsPath, 'utf-8');

		if (content.includes(`'${lowerName}'`)) {
			console.log(`⚠️  "${lowerName}" already exists in BaseProviders`);
		} else {
			const baseProvidersMatch = content.match(
				/export const BaseProviders = \[([\s\S]*?)\] as const;/,
			);

			if (baseProvidersMatch?.[1]) {
				const providers = baseProvidersMatch[1]
					.split('\n')
					.map((line) => line.trim())
					.filter((line) => line.startsWith("'"))
					.map((line) => line.replace(/['",]/g, '').trim());

				providers.push(lowerName);
				providers.sort();

				const newArray = providers.map((p) => `\t'${p}',`).join('\n');
				let updated = content.replace(
					/export const BaseProviders = \[[\s\S]*?\] as const;/,
					`export const BaseProviders = [\n${newArray}\n] as const;`,
				);

				const allProvidersMatch = content.match(
					/export type AllProviders =[\s\S]*?\| \(string & \{\}\);/,
				);
				if (allProvidersMatch) {
					const providersInType =
						allProvidersMatch[0]
							.match(/'[^']+'/g)
							?.map((m) => m.replace(/'/g, '')) || [];

					if (!providersInType.includes(lowerName)) {
						providersInType.push(lowerName);
						providersInType.sort();
						const newType = `export type AllProviders =\n\t| ${providersInType.map((p) => `'${p}'`).join('\n\t| ')}\n\t| (string & {});`;
						updated = updated.replace(
							/export type AllProviders =[\s\S]*?\| \(string & \{\}\);/,
							newType,
						);
					}
				}

				const displayMatch = updated.match(
					/export const ProviderDisplayNames = \{([\s\S]*?)\} as const satisfies/,
				);
				if (displayMatch?.[1]) {
					const entries = displayMatch[1]
						.split('\n')
						.map((line) => line.trim())
						.filter((line) => /^[a-z0-9]+: '/.test(line))
						.map((line) => line.replace(/,$/, ''));
					entries.push(`${lowerName}: '${pascalName}'`);
					entries.sort();
					const newMap = entries.map((e) => `\t${e},`).join('\n');
					updated = updated.replace(
						/export const ProviderDisplayNames = \{[\s\S]*?\} as const satisfies/,
						`export const ProviderDisplayNames = {\n${newMap}\n} as const satisfies`,
					);
				}

				writeFileSync(constantsPath, updated);
				console.log('✅ Updated packages/corsair/core/constants.ts');
			}
		}
	}

	execSync('node scripts/generate-labeler-config.mjs', {
		cwd: join(import.meta.dirname, '..'),
		stdio: 'inherit',
	});

	console.log(`✅ Created plugin at packages/${lowerName}/`);
	console.log(`\n📝 Next steps:`);
	console.log(`   1. Run: pnpm install`);
	console.log(`   2. Update the API base URL and auth in client.ts`);
	console.log(
		`   3. Configure webhook tenant routing (tenant-matcher, oauth-tenant-link, authConfig)`,
	);
	console.log(`   4. Replace the example endpoints/webhooks with real ones`);
	console.log(`   5. Run: cd packages/${lowerName} && pnpm typecheck`);
}

const pluginName = process.argv[2];

if (!pluginName) {
	console.error('Usage: pnpm generate:plugin <PluginName>');
	console.error('');
	console.error('Names must be PascalCase:');
	console.error('  pnpm generate:plugin Slack');
	console.error('  pnpm generate:plugin GoogleCalendar');
	console.error('  pnpm generate:plugin GitHub');
	process.exit(1);
}

generatePlugin(pluginName);
