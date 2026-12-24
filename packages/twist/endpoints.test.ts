// https://developer.twist.com/v3/ examples, normalized for JSON punctuation and omitted fields.
import { readFileSync } from 'node:fs';
import { createCorsair } from 'corsair/core';
import { endpointSchemas, endpoints } from './endpoints';
import { twist } from './index';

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
				c.response === null
					? new Response(null)
					: Response.json(
							c.id === 'urlJoin.get'
								? { url: 'https://twist.com/j/example' }
								: c.response,
						),
			);
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		const result = await run({ key } as never, c.args as never);
		if (
			['users.current', 'users.updateProfile', 'users.updateAvatar'].includes(
				c.id,
			)
		) {
			expect(c.response).toHaveProperty('comet_channel');
			expect(result).not.toHaveProperty('comet_channel');
			const expected = { ...(c.response as object) };
			Reflect.deleteProperty(expected, 'comet_channel');
			expect(result).toEqual(expected);
		} else expect(result).toEqual(c.response);
		expect(spy).toHaveBeenCalledTimes(1);
		const [url, init] = spy.mock.calls[0]!;
		expect(String(url)).toBe(c.url);
		expect(init?.method).toBe(c.method);
		expect(init?.redirect).toBe('manual');
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe('Bearer ' + key);
		expect(headers.get('Accept')).toBe('application/json');

		if (c.method === 'GET') {
			expect(init?.body).toBeUndefined();
			expect(headers.has('Content-Type')).toBe(false);
		} else if (c.id.endsWith('Avatar') || c.id === 'attachments.upload') {
			expect(headers.has('Content-Type')).toBe(false);
			expect(init?.body).toBeInstanceOf(FormData);
			// This request uses multipart encoding, while fetch types also allow other body and part formats.
			const form = init?.body as FormData;
			expect(
				form.get(c.id === 'attachments.upload' ? 'file_name' : 'image'),
			).toBeInstanceOf(Blob);
			if (c.args.attachment_id)
				expect(form.get('attachment_id')).toBe(c.args.attachment_id);
		} else {
			expect(headers.get('Content-Type')).toBe(
				'application/x-www-form-urlencoded',
			);
			expect(
				Object.fromEntries(new URLSearchParams(String(init?.body))),
			).toEqual(
				Object.fromEntries(
					Object.entries(c.args).map(([name, v]) => [
						name,
						typeof v === 'string' ? v : JSON.stringify(v),
					]),
				),
			);
		}
	},
);
it('removes only the top-level session credential', async () => {
	const data = {
		id: 1,
		token: 'token',
		comet_channel: 'private',
		contact_info: 'secret',
		profile: { token: 'owned' },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(data));
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	expect(await endpoints.users.current({ key } as never, {})).toEqual({
		id: 1,
		contact_info: 'secret',
		profile: { token: 'owned' },
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});
it('refuses membership and visibility changes on a rename', async () => {
	await expect(
		endpoints.channels.rename(
			// The test supplies only the credential and callbacks this handler reads from the bound context.
			{ key } as never,
			// This fixture exercises the runtime schema directly, bypassing the bound client’s input type.
			{ name: 'New', id: 1, public: true } as never,
		),
	).rejects.toThrow('input');
});
it('treats conversation removal via GET as a mutation and avoids a retry', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error_string: 'private' },
				{ status: 429, headers: { 'Retry-After': '25' } },
			),
		);
	const api = createCorsair({ plugins: [twist({ key })] }).twist.api;
	await expect(
		api.conversations.removeUser({ id: 1, user_id: 2 }),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 25000,
		message: expect.not.stringContaining('private'),
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});
it('accepts the documented integer and Boolean setup flags and partial away mode', () => {
	for (const setup_pending of [1, false])
		expect(
			endpointSchemas['users.current'].output.safeParse({
				id: 12,
				setup_pending,
			}).success,
		).toBe(true);
	expect(
		endpointSchemas['users.updateProfile'].input.safeParse({
			away_mode: { date_to: '2027-01-08' },
		}).success,
	).toBe(true);
});
it.each([201, 204, 999, 109])(
	'distinguishes embedded Twist error %s from a successful send',
	async (code) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ error: [code, 'redacted'] }));
		await expect(
			// The test supplies only the credential and callbacks this handler reads from the bound context.
			endpoints.users.updateProfile({ key: 'demo' } as never, { name: 'Jane' }),
		).rejects.toThrow(code === 109 ? 'Request refused' : 'Check the outcome');
	},
);
