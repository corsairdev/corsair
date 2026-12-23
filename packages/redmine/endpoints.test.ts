// Fixtures contain the different documented response shapes and body encodings.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { redmine, redmineEndpointSchemas } from './index';

type Example = {
	method: string;
	path: string;
	args: object;
	risk: string;
	headers: Record<string, string>;
	query: Record<string, string>;
	// Captured bodies can be JSON, multipart entries, raw bytes or an empty request.
	body: unknown;
	raw: boolean;
	// The mock also serves file bytes and responses with no body.
	reply: unknown;
	code: number;
	// Each operation validates its own result before comparison with this fixture.
	expected?: unknown;
};
const cases = require('./wire.json') as Record<string, Example>;
const options = {
	key: 'example',
	server: 'https://tracker.example.org/team/my/account?test#key',
};
const plugin = redmine(options);
const api = createCorsair({ plugins: [plugin] }).redmine.api;
const invoke = (name: string, args: object) => {
	const [g, m] = name.split('.');
	// Fixture names are resolved at runtime. The endpoint's schema checks the arguments.
	const group = Reflect.get(api, g!);
	const action = Reflect.get(group, m!);
	if (typeof action !== 'function')
		throw new Error('Missing fixture operation');
	// The operation is chosen from the fixture, so its result type varies by row.
	return action(args) as Promise<unknown>;
};
afterEach(() => jest.restoreAllMocks());
it('covers every registered operation', () =>
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(redmineEndpointSchemas).sort(),
	));
it.each(Object.entries(cases))('%s', async (name, c) => {
	const spy = jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(
				c.reply === null
					? null
					: c.raw
						? String(c.reply)
						: JSON.stringify(c.reply),
				{
					status: c.code,
					headers: {
						'content-type': c.raw
							? 'application/octet-stream'
							: 'application/json',
					},
				},
			),
	);
	const value = await invoke(name, c.args);
	expect(value).toEqual('expected' in c ? c.expected : c.reply);
	expect(spy).toHaveBeenCalledTimes(1);
	const [input, init] = spy.mock.calls[0]!;
	const url = new URL(String(input));
	expect(url.origin + url.pathname).toBe(
		'https://tracker.example.org/team' + c.path,
	);
	expect([...url.searchParams.entries()].sort()).toEqual(
		Object.entries(c.query).sort(),
	);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(Object.fromEntries(headers)).toEqual(c.headers);
	// Normalization below replaces the fetch body with its decoded representation.
	let body: unknown = init?.body ?? null;
	if (body instanceof FormData) {
		const parts: Record<
			string,
			string | { filename: string; content: string }
		> = {};
		for (const [k, v] of body)
			parts[k] =
				typeof v === 'string'
					? v
					: { filename: v.name, content: await v.text() };
		body = parts;
	} else if (body instanceof URLSearchParams) body = Object.fromEntries(body);
	else if (body instanceof Blob) body = await body.text();
	else if (body instanceof Uint8Array) body = Buffer.from(body).toString();
	else if (
		typeof body === 'string' &&
		headers.get('content-type')?.includes('json')
	)
		body = JSON.parse(body);
	expect(body).toEqual(c.body);
	expect(
		plugin.endpointMeta?.[name as keyof typeof redmineEndpointSchemas]
			?.riskLevel,
	).toBe(c.risk);
});
const check = 'account.get';
it('preserves rate limits without exposing the response', async () => {
	const spy = jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response('private content', {
				status: 429,
				headers: { 'retry-after': '61' },
			}),
	);
	const err = await invoke(check, cases[check]!.args).catch((e: Error) => e);
	expect(err).toBeInstanceOf(ApiError);
	expect(err).toMatchObject({ status: 429, retryAfter: 61000 });
	expect(JSON.stringify(err)).not.toContain('private content');
	expect(spy).toHaveBeenCalledTimes(1);
});
it('warns about an uncertain change without repeating it', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('private content'));
	const [name, c] = Object.entries(cases).find(
		([, item]) => item.risk === 'destructive',
	)!;
	await expect(invoke(name, c.args)).rejects.toThrow(/check the outcome/i);
	expect(spy).toHaveBeenCalledTimes(1);
});
it('rejects malformed replies', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}));
	await expect(invoke(check, cases[check]!.args)).rejects.toThrow();
});

it('retries a short throttle on a read and never on a change', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '1' } }),
		)
		.mockResolvedValueOnce(Response.json(cases[check]!.reply));
	await invoke(check, cases[check]!.args);
	expect(spy).toHaveBeenCalledTimes(2);
	const [name, item] = Object.entries(cases).find(
		([, v]) => v.risk === 'destructive',
	)!;
	spy.mockResolvedValueOnce(new Response(null, { status: 429 }));
	await expect(invoke(name, item.args)).rejects.toMatchObject({ status: 429 });
	expect(spy).toHaveBeenCalledTimes(3);
});

it('only advertises sign-in methods available on a customer server', () => {
	expect(Object.keys(plugin.authConfig!)).toEqual(['api_key', 'oauth_2']);
});

it('separates routine issue edits from watcher and access changes', () => {
	expect(plugin.endpointMeta?.['issues.create']?.riskLevel).toBe('write');
	expect(plugin.endpointMeta?.['issues.editDetails']?.riskLevel).toBe('write');
	expect(plugin.endpointMeta?.['issues.delete']?.description).toMatch(
		/sub-issues.*time/,
	);
	expect(
		redmineEndpointSchemas['issues.update'].input.safeParse({
			id: 1,
			issue: { watcher_user_ids: [2] },
		}).success,
	).toBe(false);
	expect(
		redmineEndpointSchemas['issues.create'].input.safeParse({
			issue: { project_id: 1, subject: 'x', is_private: true },
		}).success,
	).toBe(false);
	expect(
		redmine({ server: 'https://tracker.example.org' }).oauthConfig?.scopes,
	).not.toContain('admin');
});
it('preserves the full installation path on a projects host', () => {
	expect(
		redmine({ server: 'https://host/projects/redmine' }).oauthConfig?.authUrl,
	).toBe('https://host/projects/redmine/oauth/authorize');
});

it('validates issue details, nested custom fields and extension properties', async () => {
	const issue = {
		id: 1,
		description: null,
		custom_fields: [
			{
				id: 4,
				name: 'Status',
				value: ['A', 'B'],
				multiple: true,
				source: 'custom',
			},
		],
		status: { id: 1, name: 'New', is_closed: false },
		assigned_to: null,
		extra: { category: 'external' },
	};
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ issues: [issue] }))
		.mockResolvedValueOnce(Response.json({ issue }));
	const listed = await api.issues.list({});
	const subject: string | null | undefined = listed.issues[0]?.description;
	expect(subject).toBeNull();
	const result = await api.issues.get({ id: 1 });
	const field: string | undefined = result.issue.custom_fields?.[0]?.name;
	expect(field).toBe('Status');
	expect(result.issue).toEqual(issue);
	expect(spy).toHaveBeenCalledTimes(2);
	expect(
		redmineEndpointSchemas['issues.get'].output.safeParse({
			issue: { id: 1, description: 42 },
		}).success,
	).toBe(false);
	expect(
		redmineEndpointSchemas['issues.list'].output.safeParse({
			issues: [{ id: 1, custom_fields: 'invalid' }],
		}).success,
	).toBe(false);
});
