// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
import { createCorsair } from 'corsair/core';
import { openverse } from './index';

const transport = jest.spyOn(globalThis, 'fetch');
const reply = (body: unknown) =>
	new Response(JSON.stringify(body), {
		headers: { 'Content-Type': 'application/json' },
	});
const {
	openverse: { api },
} = createCorsair({ plugins: [openverse()] });
beforeEach(() => {
	transport.mockReset();
	transport.mockRejectedValue(new Error('Unexpected network access'));
});
afterAll(() => transport.mockRestore());
// Reduced public response fixtures. Replace prose, personal data and media URLs.
it('images.search', async () => {
	const body = {
		result_count: 240,
		page_count: 240,
		page: 1,
		page_size: 1,
		results: [
			{
				id: 'c9506407-6291-47b6-9faf-30906bd41a87',
				title: 'Example',
				url: 'https://example.org/media',
				foreign_landing_url: 'https://example.org/media',
				license: 'by',
				license_url: 'https://creativecommons.org/licenses/by/2.0/',
				license_version: '2.0',
				creator: 'Example',
				creator_url: 'https://example.org/media',
				attribution: 'Example',
				source: 'flickr',
				provider: 'flickr',
				category: null,
				tags: [],
				thumbnail: 'https://example.org/media',
				mature: false,
				filesize: null,
				filetype: null,
				height: 765,
				width: 1024,
				detail_url: 'https://example.org/media',
				related_url: 'https://example.org/media',
			},
		],
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.images.search({ q: 'piano', page_size: 1 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://api.openverse.org/v1/images/?q=piano&page_size=1',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.images.search({ q: 'piano', page_size: 1 })).rejects.toThrow(
		/response/,
	);
});
it('images.get', async () => {
	const body = {
		id: 'c9506407-6291-47b6-9faf-30906bd41a87',
		title: 'Example',
		url: 'https://example.org/media',
		foreign_landing_url: 'https://example.org/media',
		license: 'by',
		license_url: 'https://creativecommons.org/licenses/by/2.0/',
		license_version: '2.0',
		creator: 'Example',
		creator_url: 'https://example.org/media',
		attribution: 'Example',
		source: 'flickr',
		provider: 'flickr',
		category: null,
		tags: [],
		thumbnail: 'https://example.org/media',
		mature: false,
		filesize: null,
		filetype: null,
		height: 765,
		width: 1024,
		detail_url: 'https://example.org/media',
		related_url: 'https://example.org/media',
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.images.get({
		id: 'c9506407-6291-47b6-9faf-30906bd41a87',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://api.openverse.org/v1/images/c9506407-6291-47b6-9faf-30906bd41a87/',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.images.get({ id: 'c9506407-6291-47b6-9faf-30906bd41a87' }),
	).rejects.toThrow(/response/);
});
it('images.related', async () => {
	const body = {
		result_count: 10,
		page_count: 1,
		page: 1,
		page_size: 10,
		results: [
			{
				id: '907908af-3943-41af-8ab2-e3a850f48d00',
				title: 'Example',
				url: 'https://example.org/media',
				foreign_landing_url: 'https://example.org/media',
				license: 'by',
				license_url: 'https://creativecommons.org/licenses/by/2.0/',
				license_version: '2.0',
				creator: 'Example',
				creator_url: 'https://example.org/media',
				attribution: 'Example',
				source: 'flickr',
				provider: 'flickr',
				category: 'photograph',
				tags: [],
				thumbnail: 'https://example.org/media',
				mature: false,
				filesize: null,
				filetype: 'jpg',
				height: 576,
				width: 1024,
				detail_url: 'https://example.org/media',
				related_url: 'https://example.org/media',
			},
		],
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.images.related({
		id: 'c9506407-6291-47b6-9faf-30906bd41a87',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://api.openverse.org/v1/images/c9506407-6291-47b6-9faf-30906bd41a87/related/',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.images.related({ id: 'c9506407-6291-47b6-9faf-30906bd41a87' }),
	).rejects.toThrow(/response/);
});
it('images.sources', async () => {
	const body = [
		{
			source_name: 'wikimedia',
			display_name: 'Wikimedia Commons',
			source_url: 'https://commons.wikimedia.org',
			logo_url: null,
			media_count: 90853309,
		},
	];
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.images.sources({});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://api.openverse.org/v1/images/stats/',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.images.sources({})).rejects.toThrow(/response/);
});
it('images.oembed', async () => {
	const body = {
		type: 'photo',
		version: '1.0',
		width: 1024,
		height: 765,
		title: 'Example',
		license_url: 'https://creativecommons.org/licenses/by/2.0/',
		author_name: 'Example',
		author_url: 'https://example.org/media',
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.images.oembed({
		id: 'c9506407-6291-47b6-9faf-30906bd41a87',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://api.openverse.org/v1/images/oembed/?url=https%3A%2F%2Fopenverse.org%2Fimage%2Fc9506407-6291-47b6-9faf-30906bd41a87',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.images.oembed({ id: 'c9506407-6291-47b6-9faf-30906bd41a87' }),
	).rejects.toThrow(/response/);
});
it('audio.search', async () => {
	const body = {
		result_count: 240,
		page_count: 240,
		page: 1,
		page_size: 1,
		results: [
			{
				id: '2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae',
				title: 'Example',
				url: 'https://example.org/media',
				foreign_landing_url: 'https://example.org/media',
				license: 'by',
				license_url: 'https://creativecommons.org/licenses/by/4.0/',
				license_version: '4.0',
				creator: 'Example',
				creator_url: 'https://example.org/media',
				attribution: 'Example',
				source: 'freesound',
				provider: 'freesound',
				category: null,
				tags: [],
				thumbnail: 'https://example.org/media',
				mature: false,
				filesize: 227209,
				filetype: 'mp3',
				duration: 10193,
				bit_rate: 128000,
				sample_rate: null,
				genres: null,
				waveform:
					'https://api.openverse.org/v1/audio/2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae/waveform/',
				alt_files: [],
				audio_set: null,
				detail_url: 'https://example.org/media',
				related_url: 'https://example.org/media',
			},
		],
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.audio.search({ q: 'piano', page_size: 1 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://api.openverse.org/v1/audio/?q=piano&page_size=1',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.audio.search({ q: 'piano', page_size: 1 })).rejects.toThrow(
		/response/,
	);
});
it('audio.get', async () => {
	const body = {
		id: '2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae',
		title: 'Example',
		url: 'https://example.org/media',
		foreign_landing_url: 'https://example.org/media',
		license: 'by',
		license_url: 'https://creativecommons.org/licenses/by/4.0/',
		license_version: '4.0',
		creator: 'Example',
		creator_url: 'https://example.org/media',
		attribution: 'Example',
		source: 'freesound',
		provider: 'freesound',
		category: null,
		tags: [],
		thumbnail: 'https://example.org/media',
		mature: false,
		filesize: 227209,
		filetype: 'mp3',
		duration: 10193,
		bit_rate: 128000,
		sample_rate: null,
		genres: null,
		waveform:
			'https://api.openverse.org/v1/audio/2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae/waveform/',
		alt_files: [],
		audio_set: null,
		detail_url: 'https://example.org/media',
		related_url: 'https://example.org/media',
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.audio.get({
		id: '2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://api.openverse.org/v1/audio/2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae/',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.audio.get({ id: '2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae' }),
	).rejects.toThrow(/response/);
});
it('audio.related', async () => {
	const body = {
		result_count: 10,
		page_count: 1,
		page: 1,
		page_size: 10,
		results: [
			{
				id: '51e849a7-5c7c-4296-ba16-f77dcfafd6eb',
				title: 'Example',
				url: 'https://example.org/media',
				foreign_landing_url: 'https://example.org/media',
				license: 'by-nc-nd',
				license_url: 'https://creativecommons.org/licenses/by-nc-nd/3.0/',
				license_version: '3.0',
				creator: 'Example',
				creator_url: 'https://example.org/media',
				attribution: 'Example',
				source: 'jamendo',
				provider: 'jamendo',
				category: 'music',
				tags: [],
				thumbnail: 'https://example.org/media',
				mature: false,
				filesize: null,
				filetype: 'mp32',
				duration: 138000,
				bit_rate: null,
				sample_rate: null,
				genres: ['newage'],
				waveform:
					'https://api.openverse.org/v1/audio/51e849a7-5c7c-4296-ba16-f77dcfafd6eb/waveform/',
				alt_files: [],
				audio_set: {
					title: 'Gentle Aurora',
					foreign_landing_url:
						'https://www.jamendo.com/album/620878/gentle-aurora',
					creator: 'Lite Saturation',
					creator_url: 'https://www.jamendo.com/artist/537900/Lite_Saturation',
					url: null,
					filesize: null,
					filetype: null,
				},
				detail_url: 'https://example.org/media',
				related_url: 'https://example.org/media',
			},
		],
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.audio.related({
		id: '2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://api.openverse.org/v1/audio/2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae/related/',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.audio.related({ id: '2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae' }),
	).rejects.toThrow(/response/);
});
it('audio.sources', async () => {
	const body = [
		{
			source_name: 'jamendo',
			display_name: 'Jamendo',
			source_url: 'https://www.jamendo.com/start',
			logo_url: null,
			media_count: 644711,
		},
	];
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.audio.sources({});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://api.openverse.org/v1/audio/stats/',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.audio.sources({})).rejects.toThrow(/response/);
});
it('audio.waveform', async () => {
	const body = { len: 1013, points: [0.43211] };
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.audio.waveform({
		id: '2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://api.openverse.org/v1/audio/2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae/waveform/',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.audio.waveform({ id: '2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae' }),
	).rejects.toThrow(/response/);
});

it('preserves throttling and strips provider details', async () => {
	transport.mockResolvedValueOnce(
		new Response('do not echo', {
			status: 429,
			headers: { 'Retry-After': '120' },
		}),
	);
	await expect(
		api.images.search({ q: 'piano', page_size: 1 }),
	).rejects.toMatchObject({ status: 429, retryAfter: 120000 });
	expect(transport).toHaveBeenCalledTimes(1);
});
it('rejects unknown fields before dispatch', async () => {
	const input = { ...{ q: 'piano', page_size: 1 }, url: 'https://example.org' };
	await expect(api.images.search(input)).rejects.toThrow();
	expect(transport).not.toHaveBeenCalled();
});

it('exchanges and reuses a client grant and returns quota only', async () => {
	const instance = createCorsair({
		plugins: [openverse({ key: 'fixture-secret', clientId: 'fixture-id' })],
	});
	const status = {
		requests_today: 2,
		requests_this_minute: 1,
		rate_limit_model: 'standard',
		verified: true,
	};
	transport
		.mockResolvedValueOnce(
			reply({
				access_token: 'test-value',
				token_type: 'Bearer',
				expires_in: 3600,
			}),
		)
		.mockResolvedValueOnce(reply(status))
		.mockResolvedValueOnce(reply(status));
	expect(await instance.openverse.api.account.rateLimit({})).toEqual(status);
	await instance.openverse.api.account.rateLimit({});
	expect(transport).toHaveBeenCalledTimes(3);
	expect(transport.mock.calls[0]?.[0]).toBe(
		'https://api.openverse.org/v1/auth_tokens/token/',
	);
	expect(transport.mock.calls[0]?.[1]?.body?.toString()).toContain(
		'grant_type=client_credentials',
	);
	expect(transport.mock.calls[1]?.[1]?.headers).toMatchObject({
		Authorization: 'Bearer test-value',
	});
});
it('refuses missing credentials on quota and incomplete client credentials on public reads', async () => {
	await expect(api.account.rateLimit({})).rejects.toThrow();
	const partial = createCorsair({ plugins: [openverse({ key: 'example' })] });
	await expect(partial.openverse.api.images.sources({})).rejects.toThrow();
	expect(transport).not.toHaveBeenCalled();
});

const problem = {
	id: '00000000-0000-4000-8000-000000000000',
	reason: 'other',
	description: 'Issue with metadata',
} as const;
it.each(['audio', 'images'] as const)(
	'sends one authenticated %s report',
	async (medium) => {
		const client = createCorsair({
			plugins: [openverse({ clientId: 'example', key: 'example-secret' })],
		}).openverse.api;
		const ack = {
			identifier: problem.id,
			reason: problem.reason,
			description: problem.description,
		};
		transport
			.mockResolvedValueOnce(
				reply({
					access_token: 'example-token',
					token_type: 'Bearer',
					expires_in: 3600,
					scope: 'read write',
				}),
			)
			.mockResolvedValueOnce(reply(ack));
		expect(await client[medium].report(problem)).toEqual(ack);
		expect(transport).toHaveBeenCalledTimes(2);
		const [url, init] = transport.mock.calls[1]!;
		expect(String(url)).toContain('/' + medium + '/' + problem.id + '/report/');
		expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer example-token',
		);
		expect(JSON.parse(String(init?.body))).toEqual(ack);
	},
);
it('rejects anonymous and empty reports locally', async () => {
	await expect(api.images.report(problem)).rejects.toThrow();
	await expect(
		api.audio.report({ ...problem, description: ' ' }),
	).rejects.toThrow();
	expect(transport).not.toHaveBeenCalled();
});

it('joins concurrent grants and keeps other tenants warm across rotations', async () => {
	const { tokenSource } = await import('./client');
	const token = tokenSource();
	let n = 0;
	transport.mockImplementation(async () =>
		reply({
			token_type: 'Bearer',
			access_token: 'test-' + ++n,
			expires_in: 600,
		}),
	);
	const pair = await Promise.all([
		token('a', 'app', 'old'),
		token('a', 'app', 'old'),
	]);
	expect(pair).toEqual(['test-1', 'test-1']);
	expect(await token('b', 'app', 'old')).toBe('test-2');
	expect(await token('a', 'app', 'new')).toBe('test-3');
	expect(await token('b', 'app', 'old')).toBe('test-2');
	expect(transport).toHaveBeenCalledTimes(3);
});
it('drops a refused grant and checks expiry before the cleanup timer fires', async () => {
	const { tokenSource } = await import('./client');
	const token = tokenSource();
	const clock = jest.spyOn(Date, 'now').mockReturnValue(0);
	try {
		transport.mockResolvedValueOnce(new Response(null, { status: 403 }));
		const read = () => token('a', 'app', 'example');
		await expect(read()).rejects.toMatchObject({ status: 403 });
		for (const value of ['first', 'second'])
			transport.mockResolvedValueOnce(
				reply({ token_type: 'Bearer', access_token: value, expires_in: 120 }),
			);
		expect(await read()).toBe('first');
		clock.mockReturnValue(92000);
		expect(await read()).toBe('second');
	} finally {
		clock.mockRestore();
	}
});
