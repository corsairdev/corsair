import { createCorsair } from 'corsair';
import { errorHandlers } from './error-handlers';
import type { ZohoBugTrackerContext } from './index';
import { zohobugtracker } from './index';
import { matchWebhookTenant, workflowEvent } from './webhooks';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = () =>
	createCorsair({ plugins: [zohobugtracker({ key: 'fixture-access-token' })] })
		.zohobugtracker.api;
const project = { portalId: '2063927', projectId: '170876000000147021' };
afterEach(() => jest.restoreAllMocks());

test('continues a BugTracker list with the next documented index', async () => {
	const payload = {
		bugs: [{ id: '170876000001834047', title: 'Tilt causes crash', key: 541 }],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(
				'{"bugs":[{"id":170876000001834047,"title":"Tilt causes crash","key":541}]}',
				{ headers: { 'content-type': 'application/json' } },
			),
		)
		.mockResolvedValueOnce(Response.json({ bugs: [] }));
	const index = 1;
	const result = await api().bugs.list({ ...project, index, range: 1 });
	expect(result).toEqual(payload);
	await expect(
		api().bugs.list({ ...project, index: index + 1, range: 1 }),
	).resolves.toMatchObject({ bugs: [] });
	expect(
		fetch.mock.calls.map(([url, request]) => [url, request?.method]),
	).toEqual([
		[
			'https://bugtracker.zoho.com/restapi/portal/2063927/projects/170876000000147021/bugs/?index=1&range=1',
			'GET',
		],
		[
			'https://bugtracker.zoho.com/restapi/portal/2063927/projects/170876000000147021/bugs/?index=2&range=1',
			'GET',
		],
	]);
});

test('retains the legacy provider not-found error', async () => {
	const payload = { error: { code: 6404, message: 'Not Found' } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(payload, { status: 404 }));
	const error = await api()
		.bugs.get({ ...project, bugId: '170876000001851001' })
		.catch((reason: Error) => reason);
	expect(error).toMatchObject({
		status: 404,
		message: expect.stringContaining('Not Found'),
	});
	expect(
		error instanceof Error && errorHandlers.NOT_FOUND_ERROR.match(error),
	).toBe(true);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://bugtracker.zoho.com/restapi/portal/2063927/projects/170876000000147021/bugs/170876000001851001/',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
});

test('creates a bug with the title and flag in the request form', async () => {
	const fields = { title: 'UI issue in Status text box', flag: 'Internal' };
	const result = {
		bugs: [{ id: '170876000001851001', key: '543', ...fields }],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result, { status: 201 }));
	await expect(api().bugs.create({ ...project, ...fields })).resolves.toEqual(
		result,
	);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://bugtracker.zoho.com/restapi/portal/2063927/projects/170876000000147021/bugs/',
	);
	const request = fetch.mock.calls[0]?.[1];
	expect(request?.method).toBe('POST');
	expect(request?.body).toBeInstanceOf(FormData);
	expect(Object.fromEntries((request?.body as FormData).entries())).toEqual(
		fields,
	);
});

test('deletes the identified bug and returns the documented acknowledgment', async () => {
	const result = { response: 'Bug Deleted Successfully' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(
		api().bugs.delete({ ...project, bugId: '170876000001851001' }),
	).resolves.toEqual(result);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://bugtracker.zoho.com/restapi/portal/2063927/projects/170876000000147021/bugs/170876000001851001/',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('DELETE');
	expect(fetch.mock.calls[0]?.[1]?.body).toBeUndefined();
});

test('uses the EU OAuth token endpoint and standalone BugTracker host', async () => {
	const plugin = zohobugtracker({ key: 'fixture-access-token', region: 'eu' });
	expect(plugin.oauthConfig?.tokenUrl).toBe(
		'https://accounts.zoho.eu/oauth/v2/token',
	);
	expect(plugin.oauthConfig?.authParams).toMatchObject({
		access_type: 'offline',
	});
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ portals: [] }));
	await createCorsair({ plugins: [plugin] }).zohobugtracker.api.portals.list(
		{},
	);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://bugtracker.zoho.eu/restapi/portals/',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken fixture-access-token');
});

test('authenticates the configured portal webhook and returns the JSON', async () => {
	const payload = { title: 'UI issue in Status text box', status: 'Open' };
	const key = 'fixture-credential';
	const ctx = { key } as ZohoBugTrackerContext;
	const query = {
		corsair_bugtracker_portal: '2063927',
		corsair_bugtracker_credential: key,
	};
	expect(matchWebhookTenant({ headers: {}, body: payload, query })).toEqual({
		linkType: 'portal_id',
		externalId: '2063927',
	});
	await expect(
		workflowEvent.handler(ctx, { payload, headers: {}, query }),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		workflowEvent.handler({} as typeof ctx, {
			payload,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		workflowEvent.handler(ctx, {
			payload,
			headers: {},
			query: { ...query, corsair_bugtracker_credential: 'unrelated' },
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

test('sends project custom fields as named form parameters', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ projects: [{ id: 123, name: 'QA project' }] }),
		);
	const result = await api().projects.create({
		portalId: '2063927',
		name: 'QA project',
		customFields: { UDF_CHAR1: 'Firefox' },
	});
	expect(result.projects?.[0]?.id).toBe(123);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://bugtracker.zoho.com/restapi/portal/2063927/projects/',
	);
	const params = new URLSearchParams(String(request?.body));
	expect(params.get('UDF_CHAR1')).toBe('Firefox');
	expect(params.has('customFields')).toBe(false);
});
