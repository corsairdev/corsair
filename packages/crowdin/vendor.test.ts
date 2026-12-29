import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { CrowdinContext } from './index';
import { createCrowdinOperation } from './index';

const ctx = {
	key: 'crowdin-test-api-token',
	options: {},
	$getAccountId: async () => 'test-account',
} as CrowdinContext;
afterEach(() => jest.restoreAllMocks());

it('uses the documented limit and offset for subsequent pages of projects', async () => {
	const first = {
		data: [{ data: { id: 42, name: 'Checkout', identifier: 'checkout' } }],
		pagination: { offset: 0, limit: 1 },
	};
	const last = { data: [], pagination: { offset: 1, limit: 1 } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const list = createCrowdinOperation('projects.list');
	const page = await list(ctx, { limit: 1, offset: 0 });
	expect(page).toEqual(first);
	if (page?.pagination?.offset == null || page.pagination.limit == null)
		throw new Error('Expected a Crowdin offset page');
	await expect(
		list(ctx, {
			limit: 1,
			offset: page.pagination.offset + page.pagination.limit,
		}),
	).resolves.toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://api.crowdin.com/api/v2/projects?limit=1&offset=0',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://api.crowdin.com/api/v2/projects?limit=1&offset=1',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('preserves the documented nested 401 error', async () => {
	const body = { error: { message: 'Unauthorized', code: 401 } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body, { status: 401 }));
	const outcome = await createCrowdinOperation('projects.list')(ctx, {}).catch(
		(error: unknown) => error,
	);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.crowdin.com/api/v2/projects',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(outcome).toBeInstanceOf(ApiError);
	expect(outcome).toMatchObject({
		status: 401,
		message: 'Crowdin 401: Unauthorized',
		body,
	});
	expect(errorHandlers.AUTH_ERROR.match(outcome as Error)).toBe(true);
});

it('adds a string to a Crowdin source file using the documented JSON properties', async () => {
	const result = {
		data: {
			id: 21,
			projectId: 42,
			text: 'Continue to payment',
			identifier: 'checkout.continue_to_payment',
			fileId: 54,
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result, { status: 201 }));
	await expect(
		createCrowdinOperation('projects.strings.create')(ctx, {
			projectId: 42,
			fileId: 54,
			text: result.data.text,
			identifier: result.data.identifier,
		}),
	).resolves.toEqual(result);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.crowdin.com/api/v2/projects/42/strings',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		fileId: 54,
		text: 'Continue to payment',
		identifier: 'checkout.continue_to_payment',
	});
});

it('deletes a source string with the documented 204 response', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		createCrowdinOperation('projects.strings.delete')(ctx, {
			projectId: 42,
			stringId: 21,
		}),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.crowdin.com/api/v2/projects/42/strings/21',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('sends the Crowdin token to the configured Enterprise origin', async () => {
	const response = { data: [], pagination: { limit: 1, offset: 0 } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response));
	await expect(
		createCrowdinOperation('projects.list')(
			{ ...ctx, options: { organization: 'localization-team' } },
			{ limit: 1 },
		),
	).resolves.toEqual(response);
	expect(fetch).toHaveBeenCalledWith(
		'https://localization-team.api.crowdin.com/api/v2/projects?limit=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBe('Bearer crowdin-test-api-token');
});
