import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { LokaliseContext } from './index';
import { createLokaliseOperation } from './index';

const ctx = {
	key: 'lokalise-fixture-token',
	options: {},
	$getAccountId: async () => 'test-account',
} as LokaliseContext;
const projectId = '3002780358964f9bab5a92.87762498';
afterEach(() => jest.restoreAllMocks());

it('reads the cursor header and sends it on the next branch-aware keys request', async () => {
	const first = { project_id: projectId, keys: [{ key_id: 12345 }] };
	const second = { project_id: projectId, keys: [] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(first, {
				headers: { 'X-Pagination-Next-Cursor': 'next-cursor-opaque' },
			}),
		)
		.mockResolvedValueOnce(Response.json(second));
	const list = createLokaliseOperation('projects.keys.list');
	const page = await list(ctx, {
		project_id: `${projectId}:feature/new-release`,
		pagination: 'cursor',
		limit: 1,
	});
	expect(page).toEqual({ ...first, nextCursor: 'next-cursor-opaque' });
	await expect(
		list(ctx, {
			project_id: `${projectId}:feature/new-release`,
			pagination: 'cursor',
			limit: 1,
			cursor: page?.nextCursor ?? undefined,
		}),
	).resolves.toEqual({ ...second, nextCursor: null });
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://api.lokalise.com/api2/projects/3002780358964f9bab5a92.87762498:feature%2Fnew-release/keys?pagination=cursor&limit=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://api.lokalise.com/api2/projects/3002780358964f9bab5a92.87762498:feature%2Fnew-release/keys?pagination=cursor&limit=1&cursor=next-cursor-opaque',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('preserves the documented rate-limit error and retry delay', async () => {
	const message = 'Too many requests. Cool your jets and try again in a bit';
	const response = () =>
		Response.json(
			{ error: { message, code: 429 } },
			{ status: 429, headers: { 'Retry-After': '0' } },
		);
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => response());
	jest.useFakeTimers();
	try {
		const call = createLokaliseOperation('projects.list')(ctx, {}).catch(
			(error: unknown) => error,
		);
		await jest.runAllTimersAsync();
		const outcome = await call;
		expect(fetch).toHaveBeenCalledWith(
			'https://api.lokalise.com/api2/projects',
			expect.objectContaining({ method: 'GET' }),
		);
		expect(outcome).toBeInstanceOf(ApiError);
		expect(outcome).toMatchObject({
			status: 429,
			message: `Lokalise 429: ${message}`,
		});
		expect(errorHandlers.RATE_LIMIT_ERROR.match(outcome as Error)).toBe(true);
	} finally {
		jest.useRealTimers();
	}
});

it('creates the project with the documented JSON name and language data', async () => {
	const args = {
		name: 'TheApp Project',
		description: 'iOS + Android strings of TheApp. https://theapp.com',
		languages: [
			{ lang_iso: 'en', custom_iso: 'en-us' },
			{ lang_iso: 'en_GB', custom_iso: 'en-gb' },
		],
		base_lang_iso: 'en-us',
	};
	const result = {
		project_id: projectId,
		project_type: 'localization_files',
		name: args.name,
		base_language_iso: 'en-us',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(
		createLokaliseOperation('projects.create')(ctx, args),
	).resolves.toEqual(result);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.lokalise.com/api2/projects',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(args);
});

it('returns a documented locked-key delete result without inventing success', async () => {
	const result = { project_id: projectId, key_removed: false, keys_locked: 1 };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(
		createLokaliseOperation('projects.keys.delete')(ctx, {
			project_id: projectId,
			key_id: 12345,
		}),
	).resolves.toEqual(result);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.lokalise.com/api2/projects/3002780358964f9bab5a92.87762498/keys/12345',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('sends the API token in the vendor token header', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ projects: [] }));
	await createLokaliseOperation('projects.list')(ctx, { limit: 1 });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.lokalise.com/api2/projects?limit=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('X-Api-Token'),
	).toBe('lokalise-fixture-token');
});

it('uses the numeric cursor from the glossary response body', async () => {
	const first = {
		project_id: projectId,
		glossary_terms: [],
		meta: { nextCursor: 42 },
	};
	const second = {
		project_id: projectId,
		glossary_terms: [],
		meta: { nextCursor: null },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const list = createLokaliseOperation('projects.glossaryTerms.list');
	const result = await list(ctx, { project_id: projectId });
	expect(result?.meta?.nextCursor).toBe(42);
	await expect(
		list(ctx, {
			project_id: projectId,
			cursor: result?.meta?.nextCursor ?? undefined,
		}),
	).resolves.toEqual(second);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://api.lokalise.com/api2/projects/3002780358964f9bab5a92.87762498/glossary-terms?cursor=42',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('preserves empty bulk key error and translation status objects', async () => {
	const result = {
		keys: [{ key_id: 67, translations: [{ custom_translation_statuses: {} }] }],
		errors: {},
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json(result));
	await expect(
		createLokaliseOperation('projects.keys.updateMany')(ctx, {
			project_id: projectId,
			keys: [{ key_id: 67, description: 'Welcome label' }],
		}),
	).resolves.toEqual(result);
});

it('sends plural segment values as a JSON object', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ segment: {} }));
	const value = { one: 'One item', other: 'Many items' };
	await createLokaliseOperation('projects.keysSegments.replace')(ctx, {
		project_id: projectId,
		key_id: 67,
		language_iso: 'en',
		segment_number: 1,
		value,
	});
	const [, init] = fetch.mock.calls[0] ?? [];
	expect(JSON.parse(String(init?.body))).toMatchObject({ value });
});

it.each([
	{ value: 'Project access denied' },
	{ value: [{ message: 'Project access denied' }] },
])('keeps wrapped Lokalise diagnostics', async ({ value }) => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ count: 1, value }, { status: 400 }));
	await expect(
		createLokaliseOperation('projects.list')(ctx, {}),
	).rejects.toMatchObject({
		status: 400,
		message: 'Lokalise 400: Project access denied',
	});
});
