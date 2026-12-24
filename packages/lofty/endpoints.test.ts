import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { parse } from './client';
import { endpointMeta } from './endpoints';
import { errorHandlers } from './error-handlers';
import { lofty, loftyEndpointSchemas } from './index';

// The independent request snapshots cover heterogeneous JSON bodies and replies.
type Case = {
	id: keyof typeof loftyEndpointSchemas;
	args: object;
	response: unknown;
	url: string;
	method: string;
	headers: Record<string, string>;
	risk: string;
	// The request body depends on the operation.
	body: unknown;
	status?: number;
	// What the caller gets, where it differs from the raw reply. Its shape depends on the operation too.
	result?: unknown;
};
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const options = {};
const plugin = {
	...lofty({ permissions: { mode: 'open' } }),
	keyBuilder: async () => JSON.stringify({ token: 'fixture' }),
};
const app = createCorsair({ plugins: [plugin] });
// Each operation has its own signature. The table invokes them by group and verb.
const api = app.lofty.api as unknown as Record<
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
	expect(await call(c.id, c.args)).toEqual(
		Object.hasOwn(c, 'result') ? c.result : c.response,
	);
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
	expect([...wire.map((c) => c.id)].sort()).toEqual(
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
it.each(['<html>Gateway</html>', '{"id":'])(
	'says that a change went through when only its reply %j is unreadable',
	async (body) => {
		mock.mockResolvedValueOnce(new Response(body));
		await expect(call(change.id, change.args)).rejects.toThrow(
			/accepted the change, but its reply couldn't be read\. Check the outcome/,
		);
		mock.mockResolvedValueOnce(new Response(body));
		const e = await call(readCase.id, readCase.args).catch((x: Error) => x);
		expect(e).toBeInstanceOf(Error);
		expect(String(e)).not.toContain('accepted the change');
	},
);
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

it('keeps ids that a JavaScript number would round', async () => {
	mock.mockResolvedValueOnce(
		new Response(
			'{"lead":{"leadId":1738234566814937089,"firstName":"Bob \\"1738234566814937089\\"","score":12}}',
		),
	);
	expect(
		await call('leads.get', { leadId: '1738234566814937089' }),
	).toMatchObject({
		lead: {
			leadId: '1738234566814937089',
			firstName: 'Bob "1738234566814937089"',
			score: 12,
		},
	});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://api.lofty.com/v1.0/leads/1738234566814937089',
	);
});
it.each([
	[200, 200100, 403, /Developer Portal/],
	[200, 'LEAD_NOT_EXIST', 404, /no lead/],
	[401, 20004, 401, /Connect Lofty again/],
	[400, 'INVALID_PARAMETER', 400, /INVALID_PARAMETER/],
])(
	'explains an error sent with status %s and code %s',
	async (status, code, mapped, text) => {
		mock.mockResolvedValueOnce(
			Response.json({ code, message: 'private words' }, { status }),
		);
		const e = await call('leads.get', { leadId: 1 }).catch((x: Error) => x);
		expect(e).toMatchObject({ status: mapped });
		expect(String(e)).toMatch(text);
		expect(String(e)).not.toContain('private words');
	},
);
it('reads the wait time Lofty sends in milliseconds', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 20003, message: 'Too Many Requests' },
			{ status: 429, headers: { 'X-RateLimit-Reset': '65000' } },
		),
	);
	expect(
		await call('leads.get', { leadId: 1 }).catch((x: Error) => x),
	).toMatchObject({ status: 429, retryAfter: 65000 });
});
it('creates a lead without emailing it, and refuses the option', async () => {
	await expect(
		call('leads.create', { body: { firstName: 'Bob', welcomeEmail: true } }),
	).rejects.toThrow(/Invalid/);
	mock.mockResolvedValueOnce(Response.json({ leadId: 5 }));
	await call('leads.create', { body: { firstName: 'Bob' } });
	expect(JSON.parse(String(mock.mock.calls[0]![1]!.body))).toEqual({
		firstName: 'Bob',
		welcomeEmail: false,
		leadAlert: false,
	});
});
it('refuses a path that leaves its route', async () => {
	for (const leadId of ['..', 'a/b', 'a\\b', ''])
		await expect(call('leads.get', { leadId })).rejects.toThrow(/Invalid/);
	expect(mock).not.toHaveBeenCalled();
});
it('changes a live post only through the calls that need approval', async () => {
	await expect(
		call('blogPosts.saveDraft', { body: { postId: 1201, content: 'New' } }),
	).rejects.toThrow(/Invalid/);
	await expect(
		call('blogPosts.publish', { body: { publish: 'draft', postId: 1201 } }),
	).rejects.toThrow(/Invalid/);
	await expect(
		call('blogPosts.publish', {
			body: { publish: 'now', title: 'Only a title' },
		}),
	).rejects.toThrow(/Invalid/);
	expect(endpointMeta['blogPosts.edit'].riskLevel).toBe('destructive');
	expect(mock).not.toHaveBeenCalled();
});
it('treats a non-zero errorCode as a refusal', async () => {
	const { args } = wire.find((c) => c.id === 'agents.create')!;
	for (const errorCode of [4001, '4001', 'REFUSED']) {
		mock.mockResolvedValueOnce(
			Response.json({ data: 0, errorCode, errorMsg: 'private words' }),
		);
		const e = await call('agents.create', args).catch((x: Error) => x);
		expect(e).toMatchObject({ status: 400 });
		expect(String(e)).not.toContain('private words');
	}
	mock.mockResolvedValueOnce(Response.json({ data: 5, errorCode: '0' }));
	expect(await call('agents.create', args)).toMatchObject({ data: 5 });
});
it('reads the build targets and the status of one', async () => {
	mock.mockResolvedValueOnce(
		Response.json([{ target: 'site:12' }, { target: 'new' }]),
	);
	expect(await call('websiteBuild.getStatus', {})).toEqual([
		{ target: 'site:12' },
		{ target: 'new' },
	]);
	mock.mockResolvedValueOnce(
		Response.json({ target: 'new', buildStatus: 'running' }),
	);
	expect(await call('websiteBuild.getStatus', { target: 'new' })).toMatchObject(
		{ buildStatus: 'running' },
	);
});
it('never merges, deletes or reveals a lead from a plain change', async () => {
	for (const args of [
		{ leadId: '1', deduplicate: true, body: { emails: ['a@example.com'] } },
		{ leadId: '1', body: { ownershipScope: 'TEAM' } },
		{ leadId: '1', body: { isHidden: true } },
	])
		await expect(call('leads.update', args)).rejects.toThrow(/Invalid/);
	await expect(
		call('leads.create', {
			body: { firstName: 'Bob', ownershipScope: 'TEAM' },
		}),
	).rejects.toThrow(/Invalid/);
	await expect(
		call('leads.replaceTags', {
			leadId: '1',
			deduplicate: true,
			body: { tags: ['a'] },
		}),
	).rejects.toThrow(/Invalid/);
	await expect(
		call('offices.update', {
			body: { id: 1, name: 'North', allowManageSub: true },
		}),
	).rejects.toThrow(/Invalid/);
	await expect(
		call('leads.updateAndMerge', { leadId: '1', body: { pondId: 5 } }),
	).rejects.toThrow(/Invalid/);
	await expect(
		call('leads.setVisibility', {
			leadId: '1',
			body: { ownershipScope: 'OFFICE' },
		}),
	).rejects.toThrow(/ownershipId/);
	expect(mock).not.toHaveBeenCalled();
	expect(endpointMeta['leads.updateAndMerge']).toMatchObject({
		riskLevel: 'destructive',
		description: expect.stringContaining('this lead is deleted'),
	});
	expect(endpointMeta['leads.setVisibility'].riskLevel).toBe('destructive');
});
it('keeps the whole warning in the description of an input', () => {
	expect(
		loftyEndpointSchemas['leads.update'].input.shape.body.shape.pondId
			.description,
	).toContain("replaces the lead's agent");
});
it('checks the replies Lofty gives no schema for', async () => {
	for (const id of [
		'featureAreas.list',
		'featureAreas.listPages',
		'websiteAnalytics.getTrafficTrend',
		'websiteAnalytics.getVisitorsBySource',
	]) {
		const c = wire.find((w) => w.id === id)!;
		for (const bad of ['words', 5, null]) {
			mock.mockResolvedValueOnce(Response.json(bad));
			await expect(call(id, c.args)).rejects.toThrow();
		}
	}
	mock.mockResolvedValueOnce(Response.json({ page: 1 }));
	await expect(call('featureAreas.list', {})).rejects.toThrow();
});
it('reads long decimals and long ids in one reply', () => {
	const note = 'a "9007199254740993" \\ 1';
	expect(
		parse(
			'{"lat":0.123456789012345678,"far":-1.5e300,"id":9007199254740993,"note":' +
				JSON.stringify(note) +
				'}',
		),
	).toEqual({
		lat: 0.123456789012345678,
		far: -1.5e300,
		id: '9007199254740993',
		note,
	});
});
it('does not turn a finished change into an error when no reply is documented', async () => {
	const c = wire.find((w) => w.id === 'notes.update')!;
	for (const body of ['{"status":0,"message":"OK"}', '{}', 'true', ' ', '']) {
		mock.mockResolvedValueOnce(new Response(body));
		expect(await call(c.id, c.args)).toBeNull();
	}
	for (const body of ['<html></html>', '{"status":']) {
		mock.mockResolvedValueOnce(new Response(body));
		await expect(call(c.id, c.args)).rejects.toThrow(/accepted the change/);
	}
});
