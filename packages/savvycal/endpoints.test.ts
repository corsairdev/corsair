import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { savvycalEndpointsNested } from './endpoints/catalog';
import { savvycalOperations } from './endpoints/manifest';
import { getSavvycalOutputSchema } from './endpoints/openapi-schema';
import type { SavvycalContext } from './index';
import { savvycal } from './index';
import reference from './reference-examples.json';

const host = 'https://api.savvycal.com';
const token = 'savvycal-mock-personal-token';
const api = createCorsair({ plugins: [savvycal({ key: token })] }).savvycal.api;
const link = 'link_01J5KC2G3MHPCECSQ6KM6FMDPC';
const eventId = 'event_01KKGY70MFPCECSQ6KM6FMDPC3';

function reply(body: unknown, status = 200) {
	return jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		}),
	);
}

it('creates a meeting against a specific link and sends nested attendee metadata', async () => {
	const response = reply({ id: eventId, state: 'confirmed' });
	const data = {
		display_name: 'Jane Smith',
		email: 'jane@example.com',
		start_at: '2024-01-20T14:00:00Z',
		end_at: '2024-01-20T14:30:00Z',
		time_zone: 'America/New_York',
		metadata: { project_type: 'Web Application', source: 'website' },
	};
	await expect(
		api.events.create({ link_id: link, ...data }),
	).resolves.toMatchObject({ id: eventId, state: 'confirmed' });
	const [target, request] = response.mock.calls[0] ?? [];
	expect(target).toBe(`${host}/v1/links/${link}/events`);
	expect(request?.method).toBe('POST');
	expect(JSON.parse(String(request?.body))).toEqual(data);
});

it('preserves an opaque cursor and the requested list size', async () => {
	const response = reply({
		entries: [],
		metadata: {
			after: 'eyJpZCI6IndlYmhvb2tfYWJjMTIzIn0',
			before: null,
			limit: 25,
		},
	});
	await expect(
		api.events.list({ limit: 25, after: 'opaque=' }),
	).resolves.toMatchObject({
		metadata: { after: 'eyJpZCI6IndlYmhvb2tfYWJjMTIzIn0' },
	});
	const url = new URL(String(response.mock.calls[0]?.[0]));
	expect(url.origin + url.pathname).toBe(`${host}/v1/events`);
	expect(url.searchParams.get('after')).toBe('opaque=');
	expect(url.searchParams.get('limit')).toBe('25');
});

it('keeps the slash in an IANA time-zone path', async () => {
	const response = reply({ name: 'America/New_York' });
	await api.timeZones.get({ time_zone: 'America/New_York' });
	expect(String(response.mock.calls[0]?.[0])).toBe(
		`${host}/v1/time_zones/America/New_York`,
	);
});

it('registers callbacks without returning the signing secret', async () => {
	const url = 'https://example.com/webhooks/savvycal';
	const result = {
		created_at: '2024-01-15T10:30:00Z',
		id: 'wh_01J5KC8V1MKRFGT8V2WD9Y8H6X',
		secret: 'mock-sv-signature',
		state: 'active',
		url,
		version: '2020-11-18',
	};
	const sent = reply(result, 201);
	const created = await api.webhookSubscriptions.create({ url });
	expect(created).toMatchObject({ id: result.id, state: 'active' });
	expect(JSON.stringify(created)).not.toContain(result.secret);
	expect(sent).toHaveBeenCalledWith(
		`${host}/v1/webhooks`,
		expect.objectContaining({ method: 'POST', body: JSON.stringify({ url }) }),
	);
});

it.each(['', '  ', '!'])(
	'preserves the vendor reason when the query is %j',
	async (q) => {
		reply({ errors: ['Unauthenticated'] }, 401);
		const error = await api.events
			.list({ q })
			.catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toContain('Unauthenticated');
		expect((error as ApiError).body).toEqual({ errors: ['Unauthenticated'] });
	},
);

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};
const cases: Record<string, { name: string; status: number }[]> =
	reference.cases;
const examples: Record<string, unknown> = reference.examples;
const ctx = { key: token, options: {}, endpoints: {} } as SavvycalContext;

type Endpoint = (
	ctx: SavvycalContext,
	args: Record<string, unknown>,
) => Promise<unknown>;
function find(id: string): Endpoint {
	let node: unknown = savvycalEndpointsNested;
	for (const part of id.split('.'))
		node = (node as Record<string, unknown>)[part];
	if (typeof node !== 'function') throw new Error(`Missing operation ${id}`);
	return node as Endpoint;
}

it.each(
	savvycalOperations.map((operation) => [operation.id, operation] as const),
)('uses the documented verb and route for %s', async (id, operation) => {
	const examplesForOperation = cases[id] ?? [];
	for (const { name } of examplesForOperation) {
		const checked = getSavvycalOutputSchema(id).safeParse(examples[name]);
		if (!checked.success)
			throw new Error(
				`${name}: ${checked.error.issues.map((issue) => issue.path.join('.')).join(', ')}`,
			);
	}
	const first = examplesForOperation[0];
	const sent = reply(first ? examples[first.name] : {}, first?.status ?? 200);
	const args = docs.apiExamples[id]?.args ?? {};
	await find(id)(ctx, args);
	const [target, request] = sent.mock.calls[0] ?? [];
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		host +
			operation.path.replace(/\{(\w+)\}/g, (_, name: string) =>
				id === 'timeZones.get'
					? String(args[name]).split('/').map(encodeURIComponent).join('/')
					: encodeURIComponent(String(args[name])),
			),
	);
	expect(request?.method).toBe(operation.method);
	expect(new Headers(request?.headers).get('authorization')).toBe(
		`Bearer ${token}`,
	);
});

it('uses a configured credential with an empty vault and the stored credential after connection', async () => {
	const { createCorsair } = await import('corsair/core');
	const { createIntegrationAndAccount, createTestDatabase } = await import(
		'corsair/tests'
	);
	const { savvycal } = await import('./index');
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'savvycal', 'default');
		const corsair = createCorsair({
			plugins: [savvycal({ key: 'mock-options-credential' })],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const response = () =>
			new Response(JSON.stringify({ id: 'mock-user' }), {
				headers: { 'content-type': 'application/json' },
			});
		const outgoing = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response())
			.mockResolvedValueOnce(response());
		await corsair.savvycal.api.users.me({});
		const keys = corsair.savvycal.keys;
		await keys.issue_new_dek();

		await keys.set_api_key('mock-stored-credential');
		await corsair.savvycal.api.users.me({});
		const expected = (kind: 'options' | 'stored') =>
			'Bearer mock-' + kind + '-credential';
		expect(
			outgoing.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual([expected('options'), expected('stored')]);
	} finally {
		testDb.cleanup();
	}
});

it('removes a private meeting link from both conferencing and the event location', async () => {
	const url = 'https://video.example.com/private-appointment';
	reply({
		entries: [
			{
				id: 'mock-event',
				location: url,
				conferencing: { join_url: url, instructions: `Join at ${url}.` },
			},
		],
	});
	const result = await api.events.list({});
	expect(JSON.stringify(result)).not.toContain(url);
});
