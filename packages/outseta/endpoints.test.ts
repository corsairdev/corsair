import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { outseta, outsetaEndpointSchemas as schemas } from './index';

type Id = keyof typeof schemas;
// The fixtures span different operations. Each uses its own schema below.
type Sample = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	url: string;
	method: string;
	status: number;
	risk: string;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const opts = {
	key: 'fixture-key',
	apiSecret: 'fixture-secret',
	subdomain: 'https://acme.outseta.com/#/app/crm/people?page=2',
};
const plugin = outseta({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.outseta.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: Id, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
function intercept() {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));

	return mock;
}
it('covers each registered operation once', () =>
	expect(wire.map((t) => t.id).sort()).toEqual(Object.keys(schemas).sort()));
// The two PDF calls have their own tests.
it.each(wire.filter((t) => !t.id.includes('Pdf')))(
	'$id sends the documented request',
	async (t) => {
		const mock = intercept();
		mock.mockResolvedValueOnce(
			t.response === null
				? new Response(null, { status: t.status })
				: Response.json(t.response, { status: t.status }),
		);
		const result = await call(t.id, t.args);
		expect(result).toEqual(t.response);
		expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
		const [url, init] = mock.mock.calls.at(-1)!;
		expect(String(url)).toBe(t.url);
		expect(init).toMatchObject({ method: t.method, redirect: 'error' });
		const headers = new Headers(init?.headers);
		expect(headers.get('accept')).toBe('application/json');
		expect(headers.get('content-type')).toBe(
			t.args.body === undefined ? null : 'application/json',
		);
		expect(headers.get('authorization')).toBe(
			'Outseta fixture-key:fixture-secret',
		);
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			t.args.body,
		);
	},
);
const first = wire.find((t) => t.id === 'emailLists.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				ErrorCode: 'slow_down',
				ErrorMessage: 'private',
				PropertyName: 'limit',
			},
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	const e = await call(first.id, {}).catch((err) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
	expect(e.message).toContain('slow_down');
	expect(e.message).not.toContain('private');
});
it('does not replay or expose an ambiguous change', async () => {
	const mock = intercept();
	const t = wire.find((x) => x.risk !== 'read')!;
	mock.mockRejectedValueOnce(new Error('private'));
	await expect(call(t.id, t.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
	expect(mock.mock.calls.filter(([url]) => String(url) === t.url)).toHaveLength(
		1,
	);
});
it('honors stored fields and permits per-field fallback only in confirmed default scope', async () => {
	const build = plugin.keyBuilder!;
	const keys = {
		get_api_key: async () => 'stored',
		get_api_secret: async () => null,
		get_subdomain: async () => null,
	};
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys,
		authType: 'api_key',
	};
	expect(JSON.parse(await build(ctx as never, 'endpoint'))).toMatchObject({
		...opts,
		key: 'stored',
	});
	for (const c of [
		{ tenantId: 'default' },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	]) {
		await expect(build(c as never, 'endpoint')).rejects.toThrow();
	}
	for (const key of ['', '\nprivate', 'é', 'has space']) {
		await expect(
			build(
				{ ...ctx, keys: { ...keys, get_api_key: async () => key } } as never,
				'endpoint',
			),
		).rejects.toThrow();
	}
});

it('writes custom properties next to the standard fields, and only there', async () => {
	const mock = intercept();
	mock
		.mockResolvedValueOnce(
			Response.json({
				Uid: 'p1',
				FirstName: 'Sam',
				TShirtSize: 'M',
				token: 't',
			}),
		)
		.mockResolvedValueOnce(Response.json({ Uid: 'p1' }));
	const person = await app.outseta.api.people.get({ personUid: 'p1' });
	expect(person).toMatchObject({ TShirtSize: 'M', token: 't' });
	await app.outseta.api.people.update({
		personUid: 'p1',
		body: { FirstName: 'Samuel' },
		custom: { TShirtSize: 'L', token: 't' },
	});
	expect(JSON.parse(String(mock.mock.calls.at(-1)![1]?.body))).toEqual({
		FirstName: 'Samuel',
		TShirtSize: 'L',
		token: 't',
	});
	for (const custom of [
		{ Email: 'x' },
		{ email: 'x' },
		{ passwordMustChange: true },
		{ PERSONACCOUNT: [] },
	])
		expect(
			schemas['people.update'].input.safeParse({
				personUid: 'p1',
				body: {},
				custom,
			}).success,
		).toBe(false);
	expect(
		schemas['accounts.update'].input.safeParse({
			accountUid: 'a1',
			body: {},
			custom: { AccountStage: 3 },
		}).success,
	).toBe(false);
});
it('keeps emails, sign-in changes and publishing out of the plain writes', async () => {
	const refused: [Id, object][] = [
		[
			'tickets.create',
			{
				sendautoresponder: 'true',
				body: wire.find((x) => x.id === 'tickets.create')!.args.body,
			},
		],
		['people.update', { personUid: '1', body: { Email: 'a' } }],
		[
			'broadcasts.create',
			{ body: { Campaign: { Name: 'x' }, SendDateTime: '2027-01-01' } },
		],
		[
			'broadcasts.updateContent',
			{ broadcastCampaignUid: '1', body: { SendDateTime: '2027-01-01' } },
		],
		['drips.create', { body: { Campaign: { Name: 'x' }, IsActive: true } }],
		[
			'articles.createDraft',
			{ body: { Title: 'x', Body: 'y', SupportArticleStatus: 3 } },
		],
		['accounts.create', { body: { Name: 'x', Subscriptions: [] } }],
		[
			'accounts.create',
			{ body: { Name: 'x', PersonAccount: [{ Person: { Uid: 'p1' } }] } },
		],
		['accounts.create', { body: { Name: 'x' }, custom: { personAccount: [] } }],
	];
	for (const [id, args] of refused)
		expect(schemas[id].input.safeParse(args).success).toBe(false);
	const mock = intercept();
	mock
		.mockResolvedValueOnce(Response.json({ Uid: 'c1' }))
		.mockResolvedValueOnce(Response.json({ Uid: 'd1' }));
	await app.outseta.api.tickets.create({
		body: { FromPerson: { Email: 'a@example.org' }, Subject: 'Hi', Body: 'x' },
	});
	expect(String(mock.mock.calls.at(-1)![0])).toBe(
		'https://acme.outseta.com/api/v1/support/cases?sendautoresponder=false',
	);
	await app.outseta.api.drips.create({ body: { Campaign: { Name: 'x' } } });
	expect(JSON.parse(String(mock.mock.calls.at(-1)![1]?.body)).IsActive).toBe(
		false,
	);
});
it('asks for approval where an edit can stop email or erase fields', () => {
	expect(endpointMeta['templates.update']).toMatchObject({
		riskLevel: 'destructive',
		description: expect.stringContaining(
			'pauses all email sending of the account',
		),
	});
	for (const id of [
		'deals.update',
		'emailLists.update',
		'plans.update',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it('refuses filters that would change the paging or the log', () => {
	for (const filter of [
		{ limit: 1 },
		{ Offset: 2 },
		{ donotlog: 1 },
		{ 'a&b': 1 },
		{ 'x=1': 2 },
	])
		expect(schemas['people.list'].input.safeParse({ filter }).success).toBe(
			false,
		);
	expect(
		schemas['people.list'].input.safeParse({
			filter: { 'PersonAccount.Account.Uid': 'a', Created__gt: '2026-01-01' },
		}).success,
	).toBe(true);
});
it('takes the charge secrets out of payment details and leaves the rest alone', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({
			Uid: 'a1',
			PaymentToken: 'mine',
			PaymentInformation: {
				Uid: 'i1',
				CardType: 'visa',
				PaymentClientSecret: 's1',
				SetupIntentClientSecret: 's2',
				PaymentToken: 's3',
				OneTimeToken: 's4',
			},
		}),
	);
	expect(await app.outseta.api.accounts.get({ accountUid: 'a1' })).toEqual({
		Uid: 'a1',
		PaymentToken: 'mine',
		PaymentInformation: { Uid: 'i1', CardType: 'visa' },
	});
});
it('names the refused property from either error shape', async () => {
	const e = {
		ErrorCode: 'ReadOnlyProperty',
		ErrorMessage: 'private@example.org cannot change',
		PropertyName: 'LicenseCount',
	};
	for (const body of [
		e,
		{ EntityValidationErrors: [{ ValidationErrors: [e] }] },
	]) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json(body, { status: 400 }));
		await expect(
			call('people.updateEmail', { personUid: 'p1', body: { Email: 'a' } }),
		).rejects.toThrow(
			'Outseta people.updateEmail invalid request 400 (ReadOnlyProperty, field LicenseCount). Your users can only read this custom property.',
		);
		mock.mockRestore();
	}
});
it('returns an invoice PDF as a file and a Stripe one as a link', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		new Response('%PDF-1.7', {
			headers: {
				'Content-Type': 'application/pdf',
				'Content-Disposition':
					'attachment; filename=invoice-7-2026-12-01-Acme.pdf',
			},
		}),
	);
	const file = await app.outseta.api.invoices.getPdf({ invoiceUid: 'i1' });
	expect(file).toMatchObject({
		filename: 'invoice-7-2026-12-01-Acme.pdf',
		contentType: 'application/pdf',
	});
	let [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(
		'https://acme.outseta.com/api/v1/billing/invoices/i1/pdf',
	);
	expect(new Headers(init?.headers).get('accept')).toBe('application/pdf');
	mock.mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { Location: 'https://pay.stripe.com/invoice/x/pdf' },
		}),
	);
	expect(
		await app.outseta.api.stripeInvoices.getPdfLink({ invoiceUid: 'i1' }),
	).toEqual({ url: 'https://pay.stripe.com/invoice/x/pdf' });
	[url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(
		'https://acme.outseta.com/api/v1/billing/stripe/invoices/i1/pdf',
	);
	expect(init?.redirect).toBe('manual');
	mock.mockResolvedValueOnce(new Response('gone', { status: 404 }));
	await expect(
		app.outseta.api.invoices.getPdf({ invoiceUid: 'i1' }),
	).rejects.toMatchObject({ status: 404 });
});
it('keeps the key away from other hosts', async () => {
	for (const subdomain of [
		'http://acme.outseta.com',
		'https://acme.outseta.com.example.org',
		'https://a@acme.outseta.com',
		'app.example.org',
		'https://acme\\.outseta.com',
	])
		await expect(
			createCorsair({
				plugins: [outseta({ ...opts, subdomain })],
			}).outseta.api.tags.list({}),
		).rejects.toThrow();
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'emailLists.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({ ErrorMessage: 'Unauthorized' }, { status: 401 }),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});

it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	const reply = async (t: Sample, body: string) => {
		const mock = intercept();

		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		return call(t.id, t.args).finally(() => mock.mockRestore());
	};
	const writes = wire.filter((t) => t.risk !== 'read');
	// Cut off or not JSON: the change may have gone through.
	for (const t of writes)
		for (const body of ['<html>', '{"id":'])
			await expect(reply(t, body)).rejects.toThrow(
				/ accepted .+, but its reply couldn't be read\. Check the outcome before retrying/,
			);
	// Readable, but not what the reference describes.
	for (const t of writes.filter(
		(t) => !schemas[t.id].output.safeParse([[]]).success,
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// Outseta-style: a blank reply is fine, and JSON is passed on.
	for (const t of writes.filter((t) =>
		[
			'tags.remove',
			'tickets.remove',
			'tickets.reply',
			'articles.addTags',
			'articles.replaceTags',
			'articles.removeTag',
			'segments.addTags',
			'segments.replaceTags',
			'segments.removeTag',
			'templates.remove',
			'templates.addTags',
			'templates.replaceTags',
			'templates.removeTag',
			'drips.remove',
			'drips.removeMessage',
			'drips.sendTest',
			'broadcasts.archive',
			'broadcasts.remove',
			'broadcasts.sendTest',
			'broadcasts.addTags',
			'broadcasts.replaceTags',
			'broadcasts.removeTag',
			'emailLists.remove',
			'emailLists.removeSubscriber',
			'deals.remove',
			'accounts.create',
			'accounts.remove',
			'accounts.updatePerson',
			'accounts.removePerson',
			'accounts.cancel',
			'accounts.removeCancellation',
			'accounts.extendTrial',
			'accounts.extendRenewal',
			'accounts.sendConfirmationEmail',
			'accounts.expireSubscription',
			'people.remove',
			'people.setTemporaryPassword',
			'people.sendPasswordReset',
			'people.sendMagicLink',
			'activities.create',
			'subscriptions.remove',
			'subscriptions.addDiscount',
			'subscriptions.removeDiscount',
			'subscriptionAddOns.create',
			'subscriptionAddOns.expire',
			'invoices.remove',
			'invoices.send',
			'invoices.sendReceipt',
			'invoices.charge',
			'plans.remove',
			'planFamilies.remove',
			'discounts.remove',
			'stripeSubscriptions.extend',
			'stripeSubscriptions.sync',
			'stripeInvoices.changeStatus',
			'stripeInvoices.issueCredit',
			'stripeInvoices.send',
			'stripeProducts.sync',
			'stripeProductFamilies.remove',
			'stripeCoupons.remove',
			'stripeCoupons.sync',
		].includes(t.id),
	))
		expect(await reply(t, '')).toBeNull();
});
