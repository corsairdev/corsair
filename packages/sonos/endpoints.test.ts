import { readFileSync } from 'node:fs';
import { endpointSchemas, endpoints } from './endpoints';

type Case = {
	id: string;
	method: string;
	url: string;
	// Keys depend on the selected route and its validated input schema.
	args: Record<string, unknown>;
	// Request and response shapes vary by operation and are checked at runtime.
	response: unknown;
};
const cases: Case[] = JSON.parse(
	readFileSync(__dirname + '/wire.json', 'utf8'),
);
const key = 'mock-access';
it('covers all operations', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	));
it.each(cases)(
	'$id sends the expected request and decodes the response',
	async (c) => {
		const [group, action] = c.id.split('.') as [keyof typeof endpoints, string];
		const run =
			// The fixture selects a handler dynamically, so its input type is known only at runtime.
			(
				endpoints[group] as Record<
					string,
					// Each operation validates the decoded reply with its own response schema.
					(ctx: never, args: never) => Promise<unknown>
				>
			)[action]!;
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				c.response === null ? new Response(null) : Response.json(c.response),
			);
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		const result = await run({ key } as never, c.args as never);
		expect(result).toEqual(c.response);
		expect(spy).toHaveBeenCalledTimes(1);
		const [url, init] = spy.mock.calls[0]!;
		expect(String(url)).toBe(c.url);
		expect(init?.method).toBe(c.method);
		expect(init?.redirect).toBe('manual');
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe('Bearer ' + key);
		expect(headers.get('Accept')).toBe('application/json');
		expect(headers.get('Content-Type')).toBe('application/json');
		if (c.method !== 'GET' && !c.args.body)
			expect(headers.get('Content-Length')).toBe('0');
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
	},
);
// Household and group responses in wire.json come from https://docs.sonos.com/docs/discover.
// The group example omits the source's comments and trailing commas.
it('rejects path traversal, bad volume and an unrelated response', async () => {
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const ctx = { key } as never;
	await expect(
		endpoints.groupVolume.setVolume(ctx, {
			groupId: '..',
			body: { volume: 20 },
		}),
	).rejects.toThrow('input');
	await expect(
		endpoints.groupVolume.setVolume(ctx, {
			groupId: 'g',
			body: { volume: 101 },
		}),
	).rejects.toThrow('input');
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ households: 42 }));
	await expect(endpoints.households.list(ctx, {})).rejects.toThrow('response');
});
it('surfaces rate limits without replaying a command or leaking the response', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'private' },
				{ status: 429, headers: { 'Retry-After': '8' } },
			),
		);
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.playback.play({ key } as never, { groupId: 'group' }),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 8000,
		message: expect.not.stringContaining('private'),
	});
	expect(spy).toHaveBeenCalledTimes(1);
});
it('reports the published 499 playback error', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ errorCode: 'ERROR_NO_CONTENT' }, { status: 499 }),
		);
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.playback.play({ key } as never, { groupId: 'g' }),
	).rejects.toThrow('ERROR_NO_CONTENT');
});
it.each(['ERROR_COMMAND_FAILED', 'ERROR_INVALID_SYNTAX'])(
	'does not accept an embedded %s as a completed command',
	async (errorCode) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ errorCode }));
		await expect(
			// The test supplies only the credential and callbacks this handler reads from the bound context.
			endpoints.playback.pause({ key: 'test' } as never, { groupId: 'group' }),
		).rejects.toThrow(
			errorCode === 'ERROR_COMMAND_FAILED'
				? 'Check the outcome'
				: 'Request refused',
		);
	},
);
