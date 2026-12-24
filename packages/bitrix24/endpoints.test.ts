import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { bitrix24EndpointSchemas } from './index';
import { bitrix24 } from './index';

// The independent request snapshots cover heterogeneous JSON bodies and replies.
type Case = {
	id: keyof typeof bitrix24EndpointSchemas;
	args: object;
	response: unknown;
	url: string;
	method: string;
	headers: Record<string, string>;
	risk: string;
	// The request body depends on the operation.
	body: unknown;
	status?: number;
};
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const options = { key: 'https://office.bitrix24.com/rest/1/fixture/' };
const plugin = bitrix24({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has its own signature. The table invokes them by group and verb.
const api = app.bitrix24.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: string, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('offline'));
afterEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
it.each(wire)('$id $method', async (c) => {
	mock.mockResolvedValueOnce(
		new Response(c.response === null ? null : JSON.stringify(c.response), {
			status: c.status ?? 200,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
	expect(await call(c.id, c.args)).toBeDefined();
	expect(mock).toHaveBeenCalledTimes(1);
	const [url, init] = mock.mock.calls[0]!;
	expect(String(url)).toBe(c.url);
	expect(init?.redirect).toBe('error');
	expect(init?.method).toBe(c.method);
	const h = new Headers(init?.headers);
	for (const [k, v] of Object.entries(c.headers)) expect(h.get(k)).toBe(v);
	expect(h.get('content-type')).toBe(c.headers['Content-Type'] ?? null);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});
it('covers every published operation', () =>
	expect(wire.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	));
const readCase = wire.find((c) => c.risk === 'read')!;
const change = wire.find((c) => c.risk !== 'read')!;
it('rejects malformed replies and never replays an ambiguous change', async () => {
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(readCase.id, readCase.args)).rejects.toThrow();
	await expect(call(change.id, change.args)).rejects.toThrow(
		/check the outcome/i,
	);
	expect(mock).toHaveBeenCalledTimes(2);
});
it.each([readCase, change])(
	'keeps status and Retry-After on $id without exposing request data',
	async (c) => {
		mock.mockResolvedValueOnce(
			new Response('private details', {
				status: 429,
				headers: { 'Retry-After': '61' },
			}),
		);
		const e = await call(c.id, c.args).catch((error: Error) => error);
		expect(e).toBeInstanceOf(ApiError);
		expect(e).toMatchObject({ status: 429, retryAfter: 61000 });
		expect(JSON.stringify(e)).not.toContain('private details');
		expect(await errorHandlers.RATE_LIMIT.handler(e as Error)).toMatchObject({
			maxRetries: 0,
		});
	},
);
it('refuses credentials for other accounts, tenants and older SDKs', async () => {
	for (const ctx of [
		{ tenantId: 'other', hasExplicitAccount: false },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'default' },
	])
		await expect(
			plugin.keyBuilder!(ctx as never, 'endpoint'),
		).rejects.toThrow();
	const broken = bitrix24({ ...options, key: 'bad\nkey' });
	await expect(
		broken.keyBuilder!(
			{ tenantId: 'default', hasExplicitAccount: false } as never,
			'endpoint',
		),
	).rejects.toThrow();
});
it.each([
	'https://example.org/rest/1/fixture/',
	'https://name.bitrix24.com.evil.org/rest/1/fixture/',
	'http://main.bitrix24.com/rest/1/fixture/',
	'https://a@main.bitrix24.com/rest/1/fixture/',
	'https://main.bitrix24.com/stream/',
])('rejects an invalid webhook address', async (key) => {
	await expect(
		bitrix24({ key }).keyBuilder!(
			{ tenantId: 'default', hasExplicitAccount: false } as never,
			'endpoint',
		),
	).rejects.toThrow();
});
it('uses the saved webhook and discards copied parameters', async () => {
	const saved = await plugin.keyBuilder!(
		{
			tenantId: 'default',
			hasExplicitAccount: false,
			keys: {
				get_api_key: async () =>
					'https://office.bitrix24.de/rest/api/9/stored/profile.json?x=1#y',
			},
		} as never,
		'endpoint',
	);
	expect(JSON.parse(saved)).toEqual({
		origin: 'https://office.bitrix24.de',
		path: '9/stored/',
	});
});
it('redacts Drive download credentials', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			result: { ID: '3', NAME: 'Project', DOWNLOAD_URL: 'private' },
		}),
	);
	expect(await call('files.get', { id: 3 })).toEqual({
		result: { ID: '3', NAME: 'Project' },
	});
});
it('surfaces error codes without the provider description', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ error: { code: 'ACCESS_DENIED', message: 'private' } }),
	);
	await expect(call('users.profile', {})).rejects.toThrow(/ACCESS_DENIED/);
});
