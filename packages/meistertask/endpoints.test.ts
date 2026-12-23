import { createCorsair } from 'corsair/core';
import { getMeisterTaskOutputSchema } from './endpoints/openapi-schema';
import { MEISTERTASK_OPERATION_IDS } from './endpoints/operation-types';
import { meistertask } from './index';
import { echoValue, vendorError } from './privacy';
import fixtures from './reference-fixtures.json';

const mockKey = 'meistertask-jest-pat';
const connect = () =>
	createCorsair({ plugins: [meistertask({ key: mockKey })] }).meistertask.api;

type TestMethod = (args: Record<string, unknown>) => Promise<unknown>;
function mockResponse(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return new Response(body === undefined ? undefined : JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json', ...headers },
	});
}

describe('MeisterTask endpoint reference', () => {
	it('covers every registered route', () => {
		expect(fixtures.map(({ id }) => id).sort()).toEqual(
			[...MEISTERTASK_OPERATION_IDS].sort(),
		);
	});

	it.each(fixtures)('$method $url', async (fixture) => {
		const target = new URL(fixture.url);
		const respond = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (input, request) => {
				const url = new URL(String(input));
				expect(url.origin + url.pathname).toBe(target.href);
				expect(Object.fromEntries(url.searchParams)).toEqual(fixture.query);
				expect(request?.method).toBe(fixture.method);
				expect(new Headers(request?.headers).get('Authorization')).toBe(
					`Bearer ${mockKey}`,
				);
				expect(
					request?.body === undefined ? null : JSON.parse(String(request.body)),
				).toEqual(fixture.body);
				return mockResponse(fixture.responses[0], fixture.status);
			});
		const [group, action] = fixture.id.split('.');
		const api = connect() as unknown as Record<
			string,
			Record<string, TestMethod>
		>;
		const call = api[group ?? '']?.[action ?? ''];
		expect(call).toBeDefined();
		const result = await call?.(fixture.args);
		expect(respond).toHaveBeenCalledTimes(1);
		if (fixture.status === 204)
			expect(result).toEqual({ ok: true, status: 204 });
		else if ('page' in fixture.query)
			expect(result).toMatchObject({ items: fixture.responses[0] });
		else if (fixture.id === 'projectImages.getByProject') {
			expect(result).toMatchObject({
				id: 1,
				url: '[REDACTED]',
				preview_url: '[REDACTED]',
			});
		} else expect(result).toEqual(fixture.responses[0]);
	});

	it('validates every documented success example', () => {
		for (const fixture of fixtures) {
			for (const body of fixture.responses) {
				const response =
					'page' in fixture.query && Array.isArray(body)
						? { items: body }
						: body;
				const result = getMeisterTaskOutputSchema(fixture.id).safeParse(
					response,
				);
				expect({ id: fixture.id, issues: result.error?.issues ?? [] }).toEqual({
					id: fixture.id,
					issues: [],
				});
			}
		}
	});
});

describe('MeisterTask wire contracts', () => {
	it.each(['https://', ''])(
		'follows the next project page for %j links',
		async (scheme) => {
			const projects = [
				{
					id: 123,
					name: 'Getting Started with MeisterTask',
					notes: 'This is just a demo project',
					status: 1,
					created_at: '2017-01-13T09:29:36.360375Z',
					updated_at: '2017-01-16T10:10:21.460697Z',
				},
				{
					id: 124,
					name: 'Project X',
					notes: null,
					status: 1,
					created_at: '2017-01-16T13:22:04.114709Z',
					updated_at: '2017-01-16T15:40:16.676466Z',
				},
			];
			const link = `<${scheme}www.meistertask.com/api/projects?page=2&items=1>; rel="next"`;
			const wire = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					mockResponse([projects[0]], 200, {
						Link: link,
						'Current-Page': '1',
						'Page-Items': '1',
					}),
				)
				.mockResolvedValueOnce(
					mockResponse([projects[1]], 200, {
						'Current-Page': '2',
						'Page-Items': '1',
					}),
				);
			const api = connect();
			const first = await api.projects.list({
				items: 1,
				page: 1,
				status: 'active',
			});
			expect(first).toEqual({
				items: [projects[0]],
				nextPage: 2,
				currentPage: 1,
				pageItems: 1,
				link,
			});
			if (!('nextPage' in first) || !first.nextPage)
				throw new Error('Missing documented next page');
			await expect(
				api.projects.list({ items: 1, page: first.nextPage, status: 'active' }),
			).resolves.toMatchObject({
				items: [projects[1]],
				nextPage: null,
				currentPage: 2,
			});
			expect(String(wire.mock.calls[0]?.[0])).toBe(
				'https://www.meistertask.com/api/projects?status=active&items=1&page=1',
			);
			expect(String(wire.mock.calls[1]?.[0])).toBe(
				'https://www.meistertask.com/api/projects?status=active&items=1&page=2',
			);
			expect(wire.mock.calls[0]?.[1]?.method).toBe('GET');
			expect(
				new Headers(wire.mock.calls[0]?.[1]?.headers).get('Authorization'),
			).toBe(`Bearer ${mockKey}`);
		},
	);

	it('creates a task with its checklist in one JSON request', async () => {
		const body = {
			name: 'Task Name',
			notes: 'Here are some task notes',
			checklists: [{ name: 'The Checklist', items: ['New Checklist Item'] }],
		};
		const response = {
			id: 15,
			token: 'documented-task-link-id',
			name: 'Task Name',
			notes: 'Here are some task notes',
			status: 1,
			status_updated_at: '2019-05-09T14:49:18.303930Z',
			section_id: 1,
			section_name: 'Open',
			project_id: 15,
			sequence: 100,
			assigned_to_id: 1,
			tracked_time: 3600,
			due: null,
			created_at: '2019-02-06T17:01:33.635649Z',
			updated_at: '2019-05-09T14:49:18.304227Z',
		};
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(mockResponse(response));
		const result = await connect().tasks.create({ ...body, section_id: 1 });
		expect(result).toMatchObject({ id: 15, section_id: 1 });
		expect(result).not.toHaveProperty('token');
		const [url, request] = wire.mock.calls[0] ?? [];
		expect(String(url)).toBe(
			'https://www.meistertask.com/api/sections/1/tasks',
		);
		expect(request?.method).toBe('POST');
		expect(JSON.parse(String(request?.body))).toEqual(body);
	});

	it('deletes a checklist item and reports the actual response status', async () => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(mockResponse(undefined, 204));
		await expect(connect().checklistItems.delete({ id: 1 })).resolves.toEqual({
			ok: true,
			status: 204,
		});
		expect(String(wire.mock.calls[0]?.[0])).toBe(
			'https://www.meistertask.com/api/checklist_items/1',
		);
		expect(wire.mock.calls[0]?.[1]?.method).toBe('DELETE');
		expect(wire.mock.calls[0]?.[1]?.body).toBeUndefined();
	});

	it('keeps the documented validation diagnostic when changing project status', async () => {
		const reason = 'Invalid value for status parameter';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				mockResponse({ errors: [{ message: reason, status: 400 }] }, 400),
			);
		await expect(
			connect().projects.update({ id: 123, status: 5 }),
		).rejects.toMatchObject({
			status: 400,
			message: `MeisterTask 400: ${reason}`,
		});
		expect(String(wire.mock.calls[0]?.[0])).toBe(
			'https://www.meistertask.com/api/projects/123',
		);
		expect(wire.mock.calls[0]?.[1]?.method).toBe('PUT');
		expect(wire.mock.calls[0]?.[1]?.body).toBe('{"status":5}');
	});

	it.each(['', ' ', '-'])(
		'keeps diagnostics for empty and punctuation-only names (%j)',
		async (name) => {
			jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
				mockResponse(
					{
						errors: [
							{ message: 'Required parameter name is missing', status: 400 },
						],
					},
					400,
				),
			);
			await expect(
				connect().tasks.create({ section_id: 1, name }),
			).rejects.toMatchObject({
				message: 'MeisterTask 400: Required parameter name is missing',
			});
			expect(echoValue(name, true)).toEqual([]);
			expect(
				vendorError(
					401,
					'',
					{ error: { code: 401, message: 'Invalid credentials' } },
					name,
					[{ text: name, wholeWord: false }],
				).message,
			).toBe('MeisterTask 401: Invalid credentials (401)');
		},
	);

	it('keeps documented status vocabulary when a query filter is echoed', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			mockResponse(
				{
					errors: [
						{
							message:
								'Use status open, completed, completed_archived or trashed',
							status: 400,
						},
					],
				},
				400,
			),
		);
		await expect(
			connect().tasks.list({ status: 'open' }),
		).rejects.toMatchObject({
			message:
				'MeisterTask 400: Use status open, completed, completed_archived or trashed',
		});
	});

	it('rejects extra task checklist fields before the request', async () => {
		const wire = jest.spyOn(globalThis, 'fetch');
		const checklist = {
			name: 'The Checklist',
			items: ['New Checklist Item'],
			typoo: true,
		};
		await expect(
			connect().tasks.create({
				section_id: 1,
				name: 'Task Name',
				checklists: [checklist],
			}),
		).rejects.toThrow(/checklists\.0: unknown field/);
		expect(wire).not.toHaveBeenCalled();
	});

	it('returns a masked raw body after a successful write and a status for empty reads', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				mockResponse(
					[
						{
							accessToken: 'synthetic-secret',
							url: 'https://www.meistertask.com/attachments/1/download?signature=synthetic-secret',
						},
					],
					201,
				),
			)
			.mockResolvedValueOnce(mockResponse(undefined));
		await expect(
			connect().sections.create({ project_id: 123, name: 'Open' }),
		).resolves.toEqual({
			ok: true,
			status: 201,
			body: [{ url: '[REDACTED]' }],
		});
		await expect(connect().projects.get({ id: 123 })).resolves.toEqual({
			ok: true,
			status: 200,
		});
	});

	it('keeps the vendor host while removing customer email and the echoed token', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			mockResponse(
				{
					error: {
						code: 401,
						message: `Invalid credentials ${mockKey}. See https://developers.meistertask.com/reference/authentication or contact user@example.net.`,
					},
				},
				401,
			),
		);
		await expect(connect().persons.me({})).rejects.toMatchObject({
			message:
				'MeisterTask 401: Invalid credentials [REDACTED]. See https://developers.meistertask.com/reference/authentication or contact [REDACTED]. (401)',
		});
	});

	it('reports the documented 180-second rate-limit block without retrying', async () => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				mockResponse({ error: { message: 'Too many requests' } }, 429),
			);
		const start = Date.now();
		await expect(
			connect().comments.create({ task_id: 123, text: 'Looks awesome!' }),
		).rejects.toMatchObject({ status: 429, retryAfter: 180_000 });
		expect(wire).toHaveBeenCalledTimes(1);
		expect(Date.now() - start).toBeLessThan(process.env.CI ? 10_000 : 2_000);
	});
});

it('keeps status and Retry-After when a vendor error has no message', async () => {
	const readError = new Response(null, {
		status: 429,
		headers: { 'Retry-After': '2' },
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(readError);
	await expect(connect().projects.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 2000,
	});
});

it('removes personal data used as a diagnostic map key', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		mockResponse(
			{
				code: 'MISSING_PROJECT',
				errors: { 'private@example.com': 'Project is missing' },
			},
			400,
		),
	);
	const error = await connect()
		.projects.list({})
		.catch((caught: unknown) => caught);
	expect(JSON.stringify(error)).not.toContain('private@example.com');
});

it('uses the configured PAT with an empty credential vault and the stored PAT after connection', async () => {
	const { createIntegrationAndAccount, createTestDatabase } = await import(
		'corsair/tests'
	);
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'meistertask', 'default');
		const corsair = createCorsair({
			plugins: [meistertask({ key: 'mock-configured-pat' })],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const outgoing = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(mockResponse([]))
			.mockResolvedValueOnce(mockResponse([]));
		await corsair.meistertask.api.projects.list({});
		await corsair.meistertask.keys.issue_new_dek();
		await corsair.meistertask.keys.set_api_key('mock-stored-pat');
		await corsair.meistertask.api.projects.list({});
		expect(
			outgoing.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual(['Bearer mock-configured-pat', 'Bearer mock-stored-pat']);
	} finally {
		testDb.cleanup();
	}
});
