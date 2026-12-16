import {
	matchRebrandlyTenantWebhook,
	matchRebrandlyWebhook,
	REBRANDLY_TENANT_LINK,
	rebrandlySecretOf,
	rebrandlyWebhooksNested,
	resolveRebrandlyTenantLink,
	verifyRebrandlySecret,
} from './webhooks';

// Read with require: a JSON import is outside the package's tsconfig file list (TS6307).
// The documented Clickstream delivery (developers.rebrandly.com/docs/clickstream-overview), word for word.
const documented = require('./webhook-examples.json') as {
	data: Array<Record<string, unknown>>;
	key: string;
};

const SECRET = 'clickstream-secret-6b1d';
const hook = rebrandlyWebhooksNested.clicks.stream;

function delivery(headers: Record<string, string>, body: unknown = documented) {
	return {
		headers: { 'content-type': 'application/json', ...headers },
		body,
		payload: body,
		rawBody: JSON.stringify(body),
		query: {},
	} as never;
}

describe('Clickstream deliveries', () => {
	it('matches the documented delivery by its body alone', () => {
		expect(hook.match({ headers: {}, body: documented } as never)).toBe(true);
		expect(
			matchRebrandlyWebhook({ headers: {}, body: JSON.stringify(documented) }),
		).toBe(true);
	});

	it('does not match other bodies', () => {
		for (const body of [
			{},
			{ data: [] },
			{ data: [{ timestamp: '2019-07-02T14:07:06Z' }] },
			[documented],
			'not json',
		]) {
			expect(matchRebrandlyWebhook({ headers: {}, body })).toBe(false);
		}
	});

	it('returns the clicks and leaves out the undocumented `key`', async () => {
		const result = await hook.handler(
			{ key: SECRET } as never,
			delivery({ 'x-webhook-secret': SECRET }),
		);
		expect(result).toEqual({
			success: true,
			data: { data: documented.data },
		});
		expect(JSON.stringify(result)).not.toContain(documented.key);
	});

	it('takes the secret from `Authorization: Bearer` too, in any header case', async () => {
		await expect(
			hook.handler(
				{ key: SECRET } as never,
				delivery({ Authorization: `Bearer ${SECRET}` }),
			),
		).resolves.toMatchObject({ success: true });
		await expect(
			hook.handler(
				{ key: SECRET } as never,
				delivery({ 'X-Webhook-Secret': SECRET }),
			),
		).resolves.toMatchObject({ success: true });
	});

	it('refuses a delivery with a wrong secret, no secret header, or no stored secret', async () => {
		for (const [stored, headers] of [
			[SECRET, { 'x-webhook-secret': 'wrong-secret' }],
			[SECRET, {}],
			['', { 'x-webhook-secret': SECRET }],
		] as const) {
			await expect(
				hook.handler({ key: stored } as never, delivery(headers)),
			).resolves.toEqual({
				success: false,
				statusCode: 401,
				error: 'Invalid Rebrandly webhook secret',
			});
		}
	});

	it('accepts any of several stored secrets (a rotation), split on commas or new lines', () => {
		for (const stored of [
			'old-clickstream-secret-1a2b, new-clickstream-secret-9f3c',
			'old-clickstream-secret-1a2b\nnew-clickstream-secret-9f3c',
		]) {
			expect(
				verifyRebrandlySecret(
					{ headers: { 'x-webhook-secret': 'new-clickstream-secret-9f3c' } },
					stored,
				),
			).toBe(true);
		}
		expect(rebrandlySecretOf({ authorization: 'raw-secret' })).toBe(
			'raw-secret',
		);
	});

	it('compares a stored secret whole: a space never splits it (review 5 #1, Y90)', () => {
		const stored = 'my clickstream passphrase 2026';
		for (const word of ['my', 'clickstream', 'passphrase']) {
			expect(
				verifyRebrandlySecret(
					{ headers: { 'x-webhook-secret': word } },
					stored,
				),
			).toBe(false);
		}
		expect(
			verifyRebrandlySecret(
				{ headers: { 'x-webhook-secret': stored } },
				stored,
			),
		).toBe(true);
	});

	it('takes a stored header value `Bearer <secret>` as the secret and refuses a bare `Bearer` (review 5 #1)', async () => {
		const stored = 'Bearer 9f2c7a41d0e8b6c35a7e';
		await expect(
			hook.handler(
				{ key: stored } as never,
				delivery({ authorization: 'Bearer 9f2c7a41d0e8b6c35a7e' }),
			),
		).resolves.toMatchObject({ success: true });
		const bare: Array<Record<string, string>> = [
			{ authorization: 'Bearer' },
			{ authorization: 'Bearer   ' },
			{ 'x-webhook-secret': 'Bearer' },
			{ 'x-webhook-secret': 'bearer ' },
		];
		for (const headers of bare) {
			await expect(
				hook.handler({ key: stored } as never, delivery(headers)),
			).resolves.toEqual({
				success: false,
				statusCode: 401,
				error: 'Invalid Rebrandly webhook secret',
			});
		}
	});

	it('never uses a stored secret under 16 characters', () => {
		expect(
			verifyRebrandlySecret(
				{ headers: { 'x-webhook-secret': 'short-secret' } },
				'short-secret',
			),
		).toBe(false);
	});

	it('skips the secret check only when Hub verified the delivery', async () => {
		await expect(
			hook.handler(
				{ key: '' } as never,
				{ ...(delivery({}) as object), hubVerified: true } as never,
			),
		).resolves.toMatchObject({ success: true });
	});

	it('keeps the valid clicks of a delivery and reports the others in `unhandled` (review 5 #12, Y93)', async () => {
		const body = { data: [documented.data[0], { route: {} }, 'click'] };
		expect(matchRebrandlyWebhook({ headers: {}, body })).toBe(true);
		await expect(
			hook.handler(
				{ key: SECRET } as never,
				delivery({ 'x-webhook-secret': SECRET }, body),
			),
		).resolves.toEqual({
			success: true,
			data: {
				data: [documented.data[0]],
				unhandled: [
					{ index: 1, reason: 'click not as documented' },
					{ index: 2, reason: 'click not as documented' },
				],
			},
		});
	});

	it('refuses a body that is not a Clickstream delivery with 400', async () => {
		await expect(
			hook.handler(
				{ key: SECRET } as never,
				delivery({ 'x-webhook-secret': SECRET }, { data: [{ route: {} }] }),
			),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});
});

describe('tenant routing by workspace id', () => {
	it('names the workspace every click is in', () => {
		expect(
			matchRebrandlyTenantWebhook({ headers: {}, body: documented }),
		).toEqual({
			linkType: REBRANDLY_TENANT_LINK,
			externalId: 'd88bfe5fgd14b2ghb44538b9aekpw89',
		});
	});

	it('names no tenant for clicks from two workspaces or an id that is not one', () => {
		const [click] = documented.data;
		const other = structuredClone(click) as {
			route: { creator: { workspace: { id: string } } };
		};
		other.route.creator.workspace.id = 'b77aa1c2d3e4f5a6b7c8d9e0f1a2b3c4';
		expect(
			matchRebrandlyTenantWebhook({
				headers: {},
				body: { data: [click, other] },
			}),
		).toBeNull();
		other.route.creator.workspace.id = '../x';
		expect(
			matchRebrandlyTenantWebhook({ headers: {}, body: { data: [other] } }),
		).toBeNull();
	});

	it("reads the account's own main workspace after an OAuth sign-in", async () => {
		const calls: Array<{ url: string; auth: string | null }> = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			calls.push({
				url: String(input),
				auth: new Headers(init?.headers).get('authorization'),
			});
			return new Response(
				JSON.stringify([
					{ id: 'aaa111', default: true, role: 'manager', name: 'Their main' },
					{
						id: 'd88bfe5fgd14b2ghb44538b9aekpw89',
						default: true,
						role: 'owner',
					},
					{ id: 'ccc333', default: false, role: 'owner' },
				]),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			);
		});
		await expect(
			resolveRebrandlyTenantLink({ access_token: 'oauth-token-1' } as never),
		).resolves.toEqual({
			linkType: REBRANDLY_TENANT_LINK,
			externalId: 'd88bfe5fgd14b2ghb44538b9aekpw89',
		});
		expect(calls).toEqual([
			{
				url: 'https://api.rebrandly.com/v1/workspaces?orderBy=createdAt&orderDir=asc&limit=25',
				auth: 'Bearer oauth-token-1',
			},
		]);
	});

	it('links nothing when the workspaces call fails or there is no token', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(new Response('{}', { status: 401 }));
		await expect(
			resolveRebrandlyTenantLink({ access_token: 'oauth-token-1' } as never),
		).resolves.toBeNull();
		await expect(resolveRebrandlyTenantLink({} as never)).resolves.toBeNull();
	});
});
