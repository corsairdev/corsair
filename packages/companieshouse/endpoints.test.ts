import { createCorsair } from 'corsair/core';
import { COMPANIESHOUSE_API_BASE } from './client';
import { companieshouseEndpointsNested } from './endpoints/catalog';
import {
	companieshouseDefinitions,
	companieshouseOperations,
} from './endpoints/manifest';
import type { CompaniesHouseContext } from './index';
import { companieshouse } from './index';

function queryValue(value: unknown, join?: string) {
	return Array.isArray(value) && join ? value.join(join) : value;
}
// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string, a FormData or a Blob.
	body: unknown;
};

let calls: Captured[] = [];

function reply(
	status: number,
	// `unknown` because each case answers its own JSON body.
	body: unknown,
) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		calls.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers,
			body: init?.body,
		});
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'test-key';

function ctx(options: Record<string, string> = {}): CompaniesHouseContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as CompaniesHouseContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: CompaniesHouseContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = companieshouseEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

// `unknown` because the schema is raw JSON Schema from the manifest.
function resolveSchema(schema: unknown): Record<string, unknown> {
	let current = schema as Record<string, unknown> | undefined;
	for (let i = 0; i < 10 && typeof current?.$ref === 'string'; i++) {
		current = companieshouseDefinitions[current.$ref];
	}
	return current ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every operation', () => {
	it.each(companieshouseOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			reply(
				200,
				output.type === 'array'
					? []
					: output.type === 'string'
						? 'ok'
						: output.type === 'integer' || output.type === 'number'
							? 1
							: output.type === 'boolean'
								? true
								: {},
			);
			const args = docs.apiExamples[id]?.args ?? {};
			await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			const url = new URL(String(calls[0]?.url));
			const base = new URL(COMPANIESHOUSE_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties).map(([name, schema]) => [
					(schema['x-corsair-name'] as string | undefined) ?? name,
					name,
				]),
			);
			const route = operation.path.replace(/\{(\w+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[byWire.get(wire) ?? wire])),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['authorization']).toBe(
				`Basic ${Buffer.from(KEY + ':').toString('base64')}`,
			);
			expect(calls[0]?.body).toBeUndefined();
			// Every query field of the example reaches the URL.
			for (const [name, value] of Object.entries(args)) {
				if (properties[name]?.['x-corsair-in'] !== 'query') continue;
				// Maps go out as name[key]=value; vendor tests check those.
				if (
					typeof value === 'object' &&
					value !== null &&
					!Array.isArray(value)
				)
					continue;
				const wire =
					(properties[name]?.['x-corsair-name'] as string | undefined) ?? name;
				const join = properties[name]?.['x-corsair-join'] as string | undefined;
				const sent = queryValue(value, join);
				expect([wire, url.searchParams.getAll(wire)]).toEqual([
					wire,
					(Array.isArray(sent) ? sent : [sent]).map(String),
				]);
			}
		},
	);
});

it('looks up a zero-padded company number on the sandbox with Basic auth', async () => {
	const response = { company_number: '00000006', company_name: 'Test company' };
	reply(200, response);
	const api = createCorsair({
		plugins: [companieshouse({ key: KEY, sandbox: true })],
	}).companieshouse.api;
	expect(await api.companies.get({ company_number: '00000006' })).toMatchObject(
		response,
	);
	expect(calls[0]?.url).toBe(
		'https://api-sandbox.company-information.service.gov.uk/company/00000006',
	);
	expect(calls[0]?.headers.authorization).toBe(
		'Basic ' + Buffer.from(KEY + ':').toString('base64'),
	);
});

it('preserves search results and zero-based pagination', async () => {
	const page = {
		items: [{ title: 'Marshalls', company_number: '00000006' }],
		start_index: 0,
		items_per_page: 5,
		total_results: 1,
	};
	reply(200, page);
	const api = createCorsair({ plugins: [companieshouse({ key: KEY })] })
		.companieshouse.api;
	expect(
		await api.search.companies({
			q: 'Marshalls',
			items_per_page: 5,
			start_index: 0,
		}),
	).toEqual(page);
	const url = new URL(calls[0]!.url);
	expect(url.pathname).toBe('/search/companies');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		q: 'Marshalls',
		items_per_page: '5',
		start_index: '0',
	});
});
