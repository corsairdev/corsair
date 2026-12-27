import { AuthMissingError } from 'corsair/core';
import * as client from './client';
import * as Conversations from './endpoints/conversations';
import * as Messages from './endpoints/messages';
import * as Messenger from './endpoints/messenger-profile';
import { listAccounts } from './endpoints/profile';
import { InstagramEndpointInputSchemas } from './endpoints/types';
import { instagram } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

// `never`: these calls read only the key and an empty database, and the full
// context type needs a database and every bound endpoint.
const ctx = { key: 'EAAsystem', db: {} } as never;
const api = jest.spyOn(client, 'makeAuthenticatedInstagramRequest');
const pages = jest.spyOn(globalThis, 'fetch');

beforeEach(() => {
	// `never`: the function is generic, so its spy has no one reply type.
	api.mockReset().mockResolvedValue({ data: [] } as never);
	pages.mockReset();
});
afterAll(() => jest.restoreAllMocks());

const IG = '17841400000000001';

describe('messaging an account with no Facebook Page', () => {
	// `unknown`: ten operations with ten reply types; the test reads none of them.
	const calls: [string, () => Promise<unknown>, string][] = [
		[
			'conversations.list',
			() => Conversations.list(ctx, { ig_id: IG }),
			`${IG}/conversations`,
		],
		[
			'messages.send',
			() =>
				Messages.send(ctx, {
					ig_id: IG,
					recipient: '99',
					message: { text: 'hi' },
				}),
			`/${IG}/messages`,
		],
		[
			'messages.markSeen',
			() => Messages.markSeen(ctx, { ig_id: IG, recipient_id: '99' }),
			`/${IG}/messages`,
		],
		[
			'messages.sendImage',
			() =>
				Messages.sendImage(ctx, {
					ig_id: IG,
					recipient_id: '99',
					image_url: 'https://example.com/a.jpg',
				}),
			`/${IG}/messages`,
		],
		[
			'messenger.getProfile',
			() => Messenger.getProfile(ctx, { ig_id: IG }),
			`/${IG}/messenger_profile`,
		],
		[
			'messenger.updateProfile',
			() => Messenger.updateProfile(ctx, { ig_id: IG }),
			`/${IG}/messenger_profile`,
		],
		[
			'messenger.deleteProfile',
			() => Messenger.deleteProfile(ctx, { ig_id: IG }),
			`/${IG}/messenger_profile`,
		],
		[
			'conversations.get',
			() => Conversations.get(ctx, { conversation_id: 'c1' }),
			'/c1/messages',
		],
		[
			'conversations.getConversation',
			() => Conversations.getConversation(ctx, { conversation_id: 'c1' }),
			'/c1',
		],
		[
			'messages.get',
			() => Messages.get(ctx, { message_id: 'm1', q: 'id' }),
			'/m1',
		],
	];

	it.each(calls)(
		'%s names the account and asks for no Page token',
		async (_name, run, path) => {
			await run();
			expect(api).toHaveBeenCalledTimes(1);
			expect(api.mock.calls[0]?.[0]).toBe(path);
			// No Page-token lookup: the connection's own token is used.
			expect(api.mock.calls[0]?.[3]).toBeUndefined();
			expect(pages).not.toHaveBeenCalled();
		},
	);

	it('refuses a call that names no account, or both, before anything is sent', async () => {
		const send = { recipient: '99', message: { text: 'hi' } };
		await expect(Messages.send(ctx, send)).rejects.toThrow(
			/either page_id or ig_id/,
		);
		await expect(
			Messages.send(ctx, { ...send, page_id: 'p1', ig_id: IG }),
		).rejects.toThrow(/either page_id or ig_id/);
		await expect(Conversations.list(ctx, {})).rejects.toThrow(
			/profile\.listAccounts/,
		);
		expect(api).not.toHaveBeenCalled();
	});

	it.each(['1/media', '../me', 'me', '1?x=2', ' 1'])(
		'refuses %j as an ig_id: it would change which request is made',
		async (ig_id) => {
			await expect(Conversations.list(ctx, { ig_id })).rejects.toThrow(
				/numeric Instagram account ID/,
			);
			expect(api).not.toHaveBeenCalled();
		},
	);

	it.each(['c1/messages', '..', '17841400000000001/media', ''])(
		'refuses %j as a message or conversation ID',
		async (id) => {
			for (const run of [
				() => Conversations.get(ctx, { conversation_id: id }),
				() => Conversations.getConversation(ctx, { conversation_id: id }),
				() => Messages.get(ctx, { message_id: id, q: 'id' }),
			]) {
				await expect(run()).rejects.toThrow(/as Meta returned it/);
			}
			expect(api).not.toHaveBeenCalled();
		},
	);

	it('still takes a Page ID on every messaging input', () => {
		for (const name of [
			'GetInstagramConversations',
			'MarkSeen',
			'SendImage',
			'GetMessengerProfile',
		] as const) {
			const shape = InstagramEndpointInputSchemas[name].shape;
			expect(shape.page_id.safeParse('p1').success).toBe(true);
			expect(shape.ig_id.safeParse(IG).success).toBe(true);
		}
	});
});

describe('profile.listAccounts', () => {
	const linked = {
		data: [
			{
				id: 'p1',
				name: 'Shop',
				instagram_business_account: { id: IG, username: 'shop' },
			},
			{ id: 'p2', name: 'No Instagram' },
		],
	};
	const viaPage = [
		{ ig_id: IG, username: 'shop', page_id: 'p1', page_name: 'Shop' },
	];

	it('returns the accounts a Unified Login shared, with no page_id', async () => {
		api.mockResolvedValueOnce({ data: [{ id: IG, username: 'shop' }] });
		await expect(listAccounts(ctx, { limit: 5 })).resolves.toEqual({
			data: [{ ig_id: IG, username: 'shop' }],
		});
		expect(api.mock.calls[0]?.[0]).toBe('/me/assigned_instagram_accounts');
		expect(api.mock.calls[0]?.[2]?.query).toMatchObject({ limit: 5 });
		expect(api).toHaveBeenCalledTimes(1);
	});

	// Meta's real answer to a Facebook Login token (checked 2026-12-27).
	it('reads the linked Pages when that list is empty', async () => {
		api.mockResolvedValueOnce({ data: [] }).mockResolvedValueOnce(linked);
		expect((await listAccounts(ctx, {})).data).toEqual(viaPage);
		expect(api.mock.calls[1]?.[0]).toBe('/me/accounts');
	});

	it('reads the linked Pages when Meta knows no such field', async () => {
		api
			.mockRejectedValueOnce(new client.InstagramAPIError('no field', 100))
			.mockResolvedValueOnce(linked);
		expect((await listAccounts(ctx, {})).data).toEqual(viaPage);
	});

	const more = (after: string) => ({
		paging: { cursors: { after }, next: 'https://graph.facebook.com/next' },
	});

	it('keeps a shared list on its own edge, even when the next page is empty', async () => {
		api.mockResolvedValueOnce({
			data: [{ id: IG, username: 'shop' }],
			...more('c1'),
		});
		const { next_cursor } = await listAccounts(ctx, { limit: 1 });
		expect(next_cursor).toBe('c1');
		api.mockResolvedValueOnce({ data: [] });
		await expect(
			listAccounts(ctx, { limit: 1, after: next_cursor }),
		).resolves.toEqual({ data: [] });
		expect(api.mock.calls.map(([path]) => path)).toEqual([
			'/me/assigned_instagram_accounts',
			'/me/assigned_instagram_accounts',
		]);
	});

	it('pages through linked Pages without asking the other edge again', async () => {
		api
			.mockResolvedValueOnce({ data: [] })
			.mockResolvedValueOnce({ ...linked, ...more('p9') });
		const { next_cursor } = await listAccounts(ctx, {});
		// `never`: the same generic spy.
		api.mockClear().mockResolvedValueOnce(linked as never);
		await listAccounts(ctx, { after: next_cursor });
		expect(api.mock.calls.map(([path]) => path)).toEqual(['/me/accounts']);
		expect(api.mock.calls[0]?.[2]?.query).toMatchObject({ after: 'p9' });
	});

	it('gives no cursor on the last page, though Graph still sends one', async () => {
		api.mockResolvedValueOnce({
			data: [{ id: IG }],
			paging: { cursors: { after: 'c1' } },
		});
		expect((await listAccounts(ctx, {})).next_cursor).toBeUndefined();
	});

	it('refuses an answer with no account ID instead of returning a broken account', async () => {
		api.mockResolvedValueOnce({ data: [{}] });
		await expect(listAccounts(ctx, {})).rejects.toThrow();
	});

	it('passes on an expired token instead of asking again', async () => {
		api.mockRejectedValueOnce(new client.InstagramAPIError('expired', 190));
		await expect(listAccounts(ctx, {})).rejects.toThrow('expired');
		expect(api).toHaveBeenCalledTimes(1);
	});
});

describe('configurationId, for a self-hosted Meta app', () => {
	it('signs in with the configuration and asks for no scope', () => {
		expect(instagram({ configurationId: '1234567' }).oauthConfig).toMatchObject(
			{
				authUrl: 'https://www.facebook.com/v25.0/dialog/oauth',
				scopes: [],
				authParams: {
					config_id: '1234567',
					override_default_response_type: 'true',
					prompt: 'login',
				},
			},
		);
	});

	it('keeps Facebook Login scopes without one', () => {
		const { oauthConfig } = instagram();
		expect(oauthConfig?.authParams).toBeUndefined();
		expect(oauthConfig?.scopes).toContain('pages_show_list');
	});

	// `never`: a double with the three getters the key builder reads.
	const signedIn = (expiresAt: number | null) =>
		({
			authType: 'oauth_2',
			keys: {
				get_access_token: async () => 'EAAconfigured',
				get_expires_at: async () => expiresAt && String(expiresAt),
				get_integration_credentials: async () => ({
					client_id: 'app-id',
					client_secret: 'secret',
				}),
			},
		}) as never;
	const token = (expiresAt: number | null) =>
		instagram({ configurationId: '1234567' }).keyBuilder?.(
			signedIn(expiresAt),
			'endpoint',
		);
	const inDays = (days: number) =>
		Math.floor(Date.now() / 1000) + days * 24 * 3600;

	it('uses a token that never expires as it is', async () => {
		await expect(token(null)).resolves.toBe('EAAconfigured');
		expect(pages).not.toHaveBeenCalled();
	});

	it('uses a 60-day token until it expires, even when Meta refuses to exchange it', async () => {
		pages.mockImplementation(
			async () => new Response('refused', { status: 400 }),
		);
		await expect(token(inDays(30))).resolves.toBe('EAAconfigured');
		expect(pages).not.toHaveBeenCalled();
		await expect(token(inDays(2))).resolves.toBe('EAAconfigured');
		expect(pages).toHaveBeenCalledTimes(1);
		await expect(token(inDays(-1))).rejects.toThrow(AuthMissingError);
	});
});
