import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { resolveVoiceflowBaseUrl, VOICEFLOW_API_BASE } from './client';
import { voiceflow } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = 'test-voiceflow-secret-key';
const api = createCorsair({ plugins: [voiceflow({ key: KEY })] }).voiceflow.api;
const PROJECT = '6b182389cb3bc0463ed745df';

afterEach(() => jest.restoreAllMocks());

function expectCall(
	method: string,
	url: string,
	response: Response,
	body?: object,
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const actual = new URL(String(input));
			const expected = new URL(url);
			actual.searchParams.sort();
			expected.searchParams.sort();
			expect(actual.href).toBe(expected.href);
			expect(init?.method).toBe(method);
			expect(new Headers(init?.headers).get('Authorization')).toBe(
				`Bearer ${KEY}`,
			);
			if (body) expect(JSON.parse(String(init?.body))).toEqual(body);
			else expect(init?.body).toBeUndefined();
			return response;
		});
}

// https://www.voiceflow.com/docs/api-reference/resources/workspace (live response shape, 12-08)
it('lists workspaces with the Secret Key as a Bearer token', async () => {
	const body = {
		workspaces: [
			{
				id: 'Zwnb0xzqk2',
				name: 'My workspace',
				image: null,
				createdAt: '2026-12-08T15:34:33.000Z',
				updatedAt: '2026-12-08T15:34:33.000Z',
				organizationID: 'LVkmPy8AE2',
			},
		],
	};
	expectCall(
		'GET',
		'https://realtime-api.voiceflow.com/v1/stable/workspace',
		Response.json(body),
	);
	await expect(api.workspaces.list({})).resolves.toEqual(body);
});

// https://www.voiceflow.com/docs/api-reference/resources/transcript: page with `skip` while `hasMore` is true.
it('pages transcript search with take and skip until hasMore is false', async () => {
	const summary = (id: string) => ({
		id,
		sessionID: `${id}-session`,
		createdAt: '2026-11-20T10:00:00.000Z',
		endedAt: '2026-11-20T10:04:12.000Z',
		durationSeconds: 252,
		environmentAlias: 'main',
		version: 'published',
	});
	const first = {
		transcripts: [summary('6a15b6093f95e60007ec4e04')],
		returned: 1,
		hasMore: true,
	};
	const second = {
		transcripts: [summary('6a15b6093f95e60007ec4e05')],
		returned: 1,
		hasMore: false,
	};
	expectCall(
		'POST',
		`https://realtime-api.voiceflow.com/v2/stable/transcript/search?projectID=${PROJECT}`,
		Response.json(first),
		{ take: 1, skip: 0 },
	);
	expectCall(
		'POST',
		`https://realtime-api.voiceflow.com/v2/stable/transcript/search?projectID=${PROJECT}`,
		Response.json(second),
		{ take: 1, skip: 1 },
	);
	const page = await api.transcripts.search({
		projectID: PROJECT,
		take: 1,
		skip: 0,
	});
	expect(page.hasMore).toBe(true);
	await expect(
		api.transcripts.search({ projectID: PROJECT, take: 1, skip: 1 }),
	).resolves.toEqual(second);
});

// https://www.voiceflow.com/docs/api-reference/resources/variable: create returns { variable }.
it('creates a variable with its exact body and query', async () => {
	const variable = {
		id: '6b18246645b1b96eff12d600',
		name: 'customer_tier',
		color: '#515A63',
		isSystem: false,
		createdAt: '2026-12-08T15:37:10.000Z',
		updatedAt: '2026-12-08T15:37:10.000Z',
		description: 'Loyalty tier from the CRM',
		defaultValue: null,
	};
	expectCall(
		'POST',
		`https://realtime-api.voiceflow.com/v2/stable/variable?projectID=${PROJECT}&environmentAlias=main`,
		Response.json({ variable }, { status: 201 }),
		{
			name: 'customer_tier',
			color: '#515A63',
			description: 'Loyalty tier from the CRM',
		},
	);
	await expect(
		api.variables.create({
			projectID: PROJECT,
			environmentAlias: 'main',
			name: 'customer_tier',
			color: '#515A63',
			description: 'Loyalty tier from the CRM',
		}),
	).resolves.toEqual({ variable });
});

// Live response 12-08: `{"message":"Variable <id> deleted."}`.
it('deletes a variable on the v1 route', async () => {
	const body = { message: 'Variable 6b18246645b1b96eff12d600 deleted.' };
	expectCall(
		'DELETE',
		`https://realtime-api.voiceflow.com/v1/stable/variable/6b18246645b1b96eff12d600?projectID=${PROJECT}&environmentAlias=main`,
		Response.json(body),
	);
	await expect(
		api.variables.delete({
			projectID: PROJECT,
			environmentAlias: 'main',
			variableID: '6b18246645b1b96eff12d600',
		}),
	).resolves.toEqual(body);
});

// The spec documents a 404 for deletes; live 12-08 body shape.
it('keeps Voiceflow’s 404 message and status', async () => {
	expectCall(
		'DELETE',
		`https://realtime-api.voiceflow.com/v1/stable/variable/6b18246645b1b96eff12d600?projectID=${PROJECT}&environmentAlias=main`,
		Response.json(
			{
				statusCode: 404,
				statusText: 'Not Found',
				message: 'No variable exists with ID 6b18246645b1b96eff12d600.',
				timestamp: '2026-12-08T15:38:25.142Z',
				path: `/v1/stable/variable/6b18246645b1b96eff12d600?projectID=${PROJECT}&environmentAlias=main`,
			},
			{ status: 404 },
		),
	);
	const error = await api.variables
		.delete({
			projectID: PROJECT,
			environmentAlias: 'main',
			variableID: '6b18246645b1b96eff12d600',
		})
		.catch((caught: unknown) => caught);
	expect(error).toBeInstanceOf(ApiError);
	expect((error as ApiError).status).toBe(404);
	expect((error as ApiError).message).toContain('No variable exists with ID');
	// The id the caller sent is scrubbed from the message.
	expect((error as ApiError).message).not.toContain('6b18246645b1b96eff12d600');
});

// Live 12-08: evaluations.create without truePrompt/falsePrompt. Voiceflow
// answers HTTP 400 with `statusCode: 422` in the body and the fields under
// `details`; the message keeps both.
it('names the fields of a validation failure', async () => {
	expectCall(
		'POST',
		`https://realtime-api.voiceflow.com/v1/stable/evaluation?projectID=${PROJECT}`,
		Response.json(
			{
				message: 'Validation failed',
				statusCode: 422,
				statusText: 'Unprocessable Entity',
				details: [
					{
						expected: 'string',
						code: 'invalid_type',
						path: ['truePrompt'],
						message: 'Invalid input: expected string, received undefined',
					},
					{
						expected: 'string',
						code: 'invalid_type',
						path: ['falsePrompt'],
						message: 'Invalid input: expected string, received undefined',
					},
				],
			},
			{ status: 400 },
		),
		{
			type: 'boolean',
			name: 'Answered the question',
			prompt: 'Did the agent answer what the customer asked?',
			enabled: false,
		},
	);
	const error = await api.evaluations
		.create({
			projectID: PROJECT,
			type: 'boolean',
			name: 'Answered the question',
			prompt: 'Did the agent answer what the customer asked?',
			enabled: false,
		})
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect((error as ApiError).status).toBe(400);
	expect((error as ApiError).message).toBe(
		'Voiceflow 400: Validation failed: truePrompt: Invalid input: expected string, received undefined; falsePrompt: Invalid input: expected string, received undefined',
	);
});

// Rule 13: US and EU Public Cloud are separate deployments with separate keys
// (https://www.voiceflow.com/docs/guides/migrate-from-us-to-eu-public-cloud.md).
describe('EU Public Cloud and private deployments', () => {
	const stored = (value: string | null) => ({
		get_base_url: async () => value,
	});

	it('sends the default tenant to the baseUrl option', async () => {
		const eu = createCorsair({
			plugins: [
				voiceflow({
					key: KEY,
					baseUrl: 'https://realtime-http-api.eu.voiceflow.com/',
				}),
			],
		}).voiceflow.api;
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ workspaces: [] }));
		await eu.workspaces.list({});
		expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
			'https://realtime-http-api.eu.voiceflow.com/v1/stable/workspace',
		);
	});

	it('uses each account’s stored base_url and ignores the option for other tenants', async () => {
		await expect(
			resolveVoiceflowBaseUrl({
				key: KEY,
				tenantId: 'tenant-eu',
				options: { baseUrl: 'https://voiceflow.default-tenant.dev' },
				keys: stored('https://realtime-http-api.eu.voiceflow.com/'),
			}),
		).resolves.toBe('https://realtime-http-api.eu.voiceflow.com');
		await expect(
			resolveVoiceflowBaseUrl({
				key: KEY,
				tenantId: 'tenant-us',
				options: { baseUrl: 'https://voiceflow.default-tenant.dev' },
				keys: stored(null),
			}),
		).resolves.toBe(VOICEFLOW_API_BASE);
		await expect(
			resolveVoiceflowBaseUrl({
				key: KEY,
				tenantId: 'tenant-eu',
				options: {},
				keys: stored('http://realtime-http-api.eu.voiceflow.com'),
			}),
		).rejects.toThrow(/https/);
	});
});
