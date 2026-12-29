import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { aimtell } from './index';
import cases from './wire-cases.json';

const key = 'unit-aimtell-api';
const client = () => createCorsair({ plugins: [aimtell({ key })] }).aimtell.api;

it('follows the documented offset on a subscriber collection', async () => {
	const sample = cases.find(
		(entry) => entry.operation === 'subscribers.list',
	)?.response;
	expect(sample).toBeDefined();
	const fetch = jest.mocked(globalThis.fetch);
	fetch
		.mockResolvedValueOnce(Response.json(sample))
		.mockResolvedValueOnce(
			Response.json({ count: 2, skip: 2, limit: 2, subscribers: [] }),
		);
	const api = client();
	const first = await api.subscribers.list({
		id: 179,
		limit: '2',
		skip: '0',
		include: 'attributes,notifications',
	});
	expect(first).toMatchObject({
		subscribers: expect.any(Array),
		limit: 2,
		skip: 0,
	});
	expect(
		await api.subscribers.list({
			id: 179,
			limit: '2',
			skip: '2',
			include: 'attributes,notifications',
		}),
	).toMatchObject({ subscribers: [] });
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		'https://api.aimtell.com/prod/subscribers/179?limit=2&skip=0&include=attributes%2Cnotifications',
	);
	expect(String(fetch.mock.calls[1]?.[0])).toBe(
		'https://api.aimtell.com/prod/subscribers/179?limit=2&skip=2&include=attributes%2Cnotifications',
	);
});

it('uses the API key header and preserves the documented 401 code', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(
		Response.json(
			{ result: 'error', message: 'Invalid token.', error_code: 71831 },
			{ status: 401 },
		),
	);
	await expect(client().subscribers.list({ id: 179 })).rejects.toMatchObject({
		status: 401,
		message: 'Aimtell HTTP 401: Invalid token. (71831)',
	});
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get(
			'X-Authorization-Api-Key',
		),
	).toBe(key);
});

it('posts the support guide event and attribute JSON for a tracked alias', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(Response.json({ result: 'success' }));
	expect(
		await client().subscribers.track({
			body: {
				idSite: '12318',
				user: 'joe1717',
				event: { category: 'video', action: 'watched' },
				attributes: { videos_watched: 5 },
			},
		}),
	).toEqual({ result: 'success' });
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.aimtell.com/prod/subscriber');
	expect(init?.method).toBe('POST');
	expect(init?.body).toBe(
		'{"idSite":"12318","user":"joe1717","attributes":{"videos_watched":5},"event":{"category":"video","action":"watched"}}',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/json',
	);
});

it('deletes the documented campaign by ID and with an empty body', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(
		Response.json({
			result: 'success',
			message: 'campaign deleted',
			campaignId: '80',
		}),
	);
	expect(await client().manualCampaigns.delete({ id: '80' })).toMatchObject({
		result: 'success',
		campaignId: '80',
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.aimtell.com/prod/campaign/80');
	expect(init?.method).toBe('DELETE');
	expect(init?.body).toBeUndefined();
});

it.each([
	['{rss_link}', '{website_url}'],
	['https://example.org/article', 'https://example.org/welcome'],
	['{rss_link}', '{website_url}/blog'],
])(
	'sends RSS link %s and welcome link %s unchanged',
	async (rssLink, welcomeLink) => {
		const fetch = jest.mocked(globalThis.fetch);
		fetch.mockImplementation(async () => Response.json({ result: 'success' }));
		const api = client();
		await api.rssCampaigns.update({
			id: '80',
			body: { link: rssLink, status: 1 },
		});
		await api.welcomeCampaigns.upsert({
			idSite: '179',
			body: {
				title: 'Welcome',
				body: 'Read our latest news.',
				link: welcomeLink,
				status: '0',
			},
		});
		expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toMatchObject({
			link: rssLink,
		});
		expect(JSON.parse(String(fetch.mock.calls[1]?.[1]?.body))).toMatchObject({
			link: welcomeLink,
		});
	},
);

it('rejects an unscoped send and keeps the vendor message for empty values', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	const body = {
		idSite: 12318,
		title: 'Your order has shipped',
		body: 'Track your package for delivery updates.',
		link: 'https://demo.aimtell.com/',
	};
	await expect(client().notifications.send({ body })).rejects.toThrow(
		'Choose one audience',
	);
	expect(fetch).not.toHaveBeenCalled();
	for (const name of ['', ' ', '-']) {
		fetch.mockResolvedValueOnce(
			Response.json(
				{ result: 'error', message: 'Error #136.' },
				{ status: 400 },
			),
		);
		await expect(
			client().websites.update({ id: '179', body: { name } }),
		).rejects.toMatchObject({
			status: 400,
			message: 'Aimtell HTTP 400: Error #136.',
		});
	}
});

it('strips credential material from profile reads and malformed successful writes', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch
		.mockResolvedValueOnce(
			Response.json({
				uid: '5362ff634e1b4',
				auth_token: 'unit-nested-secret',
				first_name: 'Jane',
			}),
		)
		.mockResolvedValueOnce(
			Response.json([
				{ auth_token: 'unit-nested-secret', uid: '5362ff634e1b4' },
			]),
		);
	await expect(client().users.getCurrent({})).resolves.toEqual({
		uid: '5362ff634e1b4',
		first_name: 'Jane',
	});
	await expect(
		client().users.updateCurrent({ body: { timezone: 'America/Los_Angeles' } }),
	).resolves.toEqual({
		ok: true,
		status: 200,
		body: [{ uid: '5362ff634e1b4' }],
	});
});

it('falls back to the default option with empty database keys, then prefers the stored key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'aimtell', 'default');
		const app = createCorsair({
			plugins: [aimtell({ key })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.keys.aimtell.issue_new_dek();
		await app.aimtell.keys.issue_new_dek();
		const fetch = jest.mocked(globalThis.fetch);
		fetch
			.mockResolvedValueOnce(Response.json([]))
			.mockResolvedValueOnce(Response.json([]));
		await app.aimtell.api.websites.list({});
		await app.aimtell.keys.set_api_key('unit-stored-aimtell');
		await app.aimtell.api.websites.list({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('X-Authorization-Api-Key'),
			),
		).toEqual([key, 'unit-stored-aimtell']);
	} finally {
		db.cleanup();
	}
});

it('accepts documented null prompt delays and dated campaign schedules', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(Response.json({ result: 'success' }));
	fetch.mockResolvedValueOnce(Response.json({ result: 'success' }));
	await client().promptConditions.create({
		idSite: 'site-id',
		body: {
			page: '*',
			promptId: 10,
			autoPrompt: 0,
			priority: 0,
			seconds_delay: 5,
			scroll_delay: null,
			pages_delay: null,
		},
	});
	await client().manualCampaigns.create({
		body: {
			name: 'Sample campaign',
			idSite: '179',
			schedule_date: '2017-08-25 21:16:50',
		},
	});
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toMatchObject({
		scroll_delay: null,
		pages_delay: null,
	});
	expect(JSON.parse(String(fetch.mock.calls[1]?.[1]?.body))).toMatchObject({
		schedule_date: '2017-08-25 21:16:50',
	});
});

it('counts an explicit zero segment as a supplied audience selector', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	await expect(
		client().notifications.send({
			body: {
				idSite: 179,
				title: 'Sample',
				body: 'Sample',
				link: 'https://example.com',
				subscriber_uids: ['test-subscriber'],
				segmentId: 0,
			},
		}),
	).rejects.toThrow('Choose one audience');
	expect(fetch).not.toHaveBeenCalled();
});

it('redacts both arbitrary error fields and credentials across the display cutoff', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(
		Response.json(
			{
				result: 'error',
				message: 'a'.repeat(4094) + key,
				errors: { [key]: ['Token refused.'] },
			},
			{ status: 422 },
		),
	);
	let error: unknown;
	try {
		await client().subscribers.list({ id: 179 });
	} catch (caught) {
		error = caught;
	}
	expect(error).toMatchObject({
		status: 422,
		body: { data: { errors: { '[REDACTED]': ['Token refused.'] } } },
	});
	expect((error as Error).message).not.toContain('aaaaun');
	expect((error as Error).message).toContain('[REDACTED]');
});

it('reports a broken write response stream as an unconfirmed outcome', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(
		new Response(
			new ReadableStream({
				start(controller) {
					controller.error(new Error('connection lost'));
				},
			}),
			{ status: 200 },
		),
	);
	await expect(
		client().users.updateCurrent({ body: { timezone: 'America/Los_Angeles' } }),
	).rejects.toThrow('Could not read the Aimtell response.');
	expect(fetch).toHaveBeenCalledTimes(1);
});
