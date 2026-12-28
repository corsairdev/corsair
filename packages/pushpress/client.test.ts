import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { pushpress, pushpressEndpointSchemas as schemas } from './index';

const open = (options: { companyId?: string } = {}) =>
	createCorsair({
		plugins: [
			pushpress({ key: 'fixture', permissions: { mode: 'open' }, ...options }),
		],
	}).pushpress.api;
const api = open();
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const failure = (work: Promise<object | null>) =>
	work.then(
		() => new Error('no failure'),
		(error: Error) => error,
	);
const hook = {
	id: 'wh1',
	url: 'https://example.org/hooks/private-key/..',
	eventTypes: ['checkin.created'],
	active: true,
	signingSecret: 'private-secret',
};

it('names a company only for a key that needs it', async () => {
	mock.mockImplementation(async () => Response.json({ id: 'gym1' }));
	await api.company.get({});
	await open({ companyId: 'gym2' }).company.get({});
	const [first, second] = mock.mock.calls.map(([, init]) => init?.headers);
	expect(first).toEqual({ Accept: 'application/json', 'API-KEY': 'fixture' });
	expect(second).toMatchObject({ 'company-id': 'gym2' });
});

it('shows neither the secret nor the path of a webhook', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			data: [hook, { ...hook, url: 'https://sam:private@example.org' }],
		}),
	);
	mock.mockImplementation(async () => Response.json(hook));
	const read = [
		await api.webhooks.list({}),
		await api.webhooks.get({ webhookId: 'wh1' }),
		await api.webhooks.update({
			webhookId: 'wh1',
			eventTypes: ['checkin.created'],
		}),
	];
	expect(JSON.stringify(read)).not.toContain('private');
	expect(read[1]).toMatchObject({
		id: 'wh1',
		url: 'https://example.org/(hidden)',
	});
});

it('gives the secret of a new webhook once', async () => {
	mock.mockResolvedValueOnce(Response.json(hook, { status: 201 }));
	await expect(
		api.webhooks.create({
			url: 'https://example.org/hooks/gym',
			eventTypes: ['checkin.created'],
		}),
	).resolves.toMatchObject({ signingSecret: 'private-secret' });
});

it('asks for several extras the way PushPress reads them', async () => {
	mock.mockResolvedValueOnce(Response.json({ id: 'cl1', start: 1, end: 2 }));
	await api.classes.get({
		classId: 'cl1',
		expand: ['location', 'reservations'],
	});
	expect(new URL(String(mock.mock.calls[0]![0])).search).toBe(
		'?expand=location&expand=reservations',
	);
});

it('sends false as a value', async () => {
	mock.mockResolvedValueOnce(Response.json({ count: 0 }));
	await expect(
		api.checkins.count({ includeHistoricalCheckins: false }),
	).resolves.toEqual({ count: 0 });
	expect(new URL(String(mock.mock.calls[0]![0])).search).toBe(
		'?includeHistoricalCheckins=false',
	);
});

it.each([
	[
		'a lead without an email',
		() =>
			schemas['customers.create'].input.safeParse({
				name: { first: 'Sam', last: 'Example', nickname: null },
			}),
	],
	[
		'an own ID for a lead',
		() =>
			schemas['customers.create'].input.safeParse({
				email: 'sam@example.org',
				id: 'cu1',
			}),
	],
	[
		'a linked account without the other person',
		() =>
			schemas['customers.create'].input.safeParse({
				email: 'sam@example.org',
				account: { type: 'linked' },
			}),
	],
	[
		'half an address',
		() =>
			schemas['customers.create'].input.safeParse({
				email: 'sam@example.org',
				address: { city: 'Austin' },
			}),
	],
	[
		'milliseconds',
		() =>
			schemas['classes.list'].input.safeParse({
				startsAfter: 1_796_083_200_000,
			}),
	],
	[
		'the same person twice',
		() =>
			schemas['invitations.create'].input.safeParse({
				eventId: 'ev1',
				customerIds: ['cu1', 'cu1'],
			}),
	],
	[
		'nobody to invite',
		() =>
			schemas['invitations.create'].input.safeParse({
				eventId: 'ev1',
				customerIds: [],
			}),
	],
	[
		'a hidden address',
		() =>
			schemas['webhooks.update'].input.safeParse({
				webhookId: 'wh1',
				eventTypes: ['checkin.created'],
				url: 'https://example.org/(hidden)',
			}),
	],
	[
		'a hidden address in its URL form',
		() =>
			schemas['webhooks.update'].input.safeParse({
				webhookId: 'wh1',
				eventTypes: ['checkin.created'],
				url: 'https://example.org/%28hidden%29',
			}),
	],
	[
		'http',
		() =>
			schemas['webhooks.create'].input.safeParse({
				url: 'http://example.org',
				eventTypes: ['checkin.created'],
			}),
	],
	[
		'app events without an app',
		() =>
			schemas['webhooks.create'].input.safeParse({
				url: 'https://example.org',
				eventTypes: ['app.installed'],
			}),
	],
	[
		'app events next to others',
		() =>
			schemas['webhooks.create'].input.safeParse({
				url: 'https://example.org',
				eventTypes: ['app.installed', 'checkin.created'],
				appId: 'app1',
			}),
	],
	[
		'an app for other events',
		() =>
			schemas['webhooks.create'].input.safeParse({
				url: 'https://example.org',
				eventTypes: ['checkin.created'],
				appId: 'app1',
			}),
	],
])('refuses %s', (_, parse) => {
	expect(parse().success).toBe(false);
});

it('takes app events with an app', () => {
	expect(
		schemas['webhooks.create'].input.safeParse({
			url: 'https://example.org',
			eventTypes: ['app.installed'],
			appId: 'app1',
		}).success,
	).toBe(true);
});

it.each([
	[
		[],
		'PushPress invited 0 of 3. Look with invitations.list before you invite again.',
	],
	[
		[{ id: 'in1' }],
		'PushPress invited 1 of 3. Look with invitations.list before you invite again. New invitations: in1.',
	],
])('says when only some people were invited: %j', async (rows, words) => {
	mock.mockResolvedValueOnce(Response.json(rows, { status: 201 }));
	const error = await failure(
		api.invitations.create({
			eventId: 'ev1',
			customerIds: ['cu1', 'cu2', 'cu3'],
		}),
	);
	expect(error.message).toBe(words);
	expect(error).not.toHaveProperty('status');
});

it.each(['', 'No Content', '"No Content"'])(
	'takes %j for a change that worked',
	async (body) => {
		mock.mockResolvedValueOnce(new Response(body));
		await expect(
			api.invitations.delete({ invitationId: 'in1' }),
		).resolves.toBeNull();
	},
);

it('does not take another word for a change that worked', async () => {
	mock.mockResolvedValueOnce(new Response('"Not found"'));
	const error = await failure(api.invitations.delete({ invitationId: 'in1' }));
	expect(error.message).toContain('Check the outcome before retrying.');
});

it.each([
	[400, 'needs the company ID'],
	[401, 'the API key was not accepted'],
	[403, 'does not reach this gym'],
])('explains a %i', async (status, words) => {
	// PushPress answers a bad key with plain text.
	mock.mockResolvedValueOnce(new Response('Unauthorized private', { status }));
	const error = await failure(api.company.get({}));
	expect(error).toBeInstanceOf(ApiError);
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

it('does not take an empty answer for a new lead', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	const error = await failure(
		api.customers.create({ email: 'sam@example.org' }),
	);
	expect(error.message).toContain('Check the outcome before retrying.');
});
