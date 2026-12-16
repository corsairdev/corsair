import { createCorsair } from 'corsair/core';
import { joggai } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [joggai({ key, permissions: { mode: 'open' } })],
}).joggai.api;

const defaultApi = createCorsair({ plugins: [joggai({ key })] }).joggai.api;

it('blocks videos.create before HTTP by default', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		defaultApi.videos.create({
			avatar: { avatar_type: 0, avatar_id: 123 },
			voice: {
				type: 'script',
				voice_id: 'en-US-ChristopherNeural',
				script: 'Welcome to the studio.',
			},
			aspect_ratio: 'portrait',
			screen_style: 1,
			caption: true,
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('blocks translations.create before HTTP by default', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		defaultApi.translations.create({
			video_url: 'https://example.com/video.mp4',
			output_language: 'spanish',
			add_subtitles: true,
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('account.quota sends the documented GET request', async () => {
	const fixture = { code: 0, data: { remaining_quota: 1000 } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.quota({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.jogg.ai/v2/user/remaining_quota',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.quota rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.quota({})).rejects.toThrow(/response/);
});

it('avatars.list sends the documented GET request', async () => {
	const fixture = {
		code: 0,
		data: { avatars: [{ id: 123, name: 'Presenter', aspect_ratio: 1 }] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.avatars.list({
			page: 1,
			page_size: 10,
			aspect_ratio: 'portrait',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.jogg.ai/v2/avatars/public',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		page_size: '10',
		aspect_ratio: 'portrait',
	});
	expect(init?.body).toBeUndefined();
});
it('avatars.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.avatars.list({ page: 1, page_size: 10, aspect_ratio: 'portrait' }),
	).rejects.toThrow(/response/);
});

it('voices.list sends the documented GET request', async () => {
	const fixture = {
		code: 0,
		data: {
			voices: [{ voice_id: 'en-US-ChristopherNeural', name: 'Christopher' }],
			has_more: true,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.voices.list({ page: 2, page_size: 10, language: 'english' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.jogg.ai/v2/voices');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '2',
		page_size: '10',
		language: 'english',
	});
	expect(init?.body).toBeUndefined();
});
it('voices.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.voices.list({ page: 2, page_size: 10, language: 'english' }),
	).rejects.toThrow(/response/);
});

it('videos.create sends the documented POST request', async () => {
	const fixture = { code: 0, data: { video_id: 'video_123456' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.videos.create({
			avatar: { avatar_type: 0, avatar_id: 123 },
			voice: {
				type: 'script',
				voice_id: 'en-US-ChristopherNeural',
				script: 'Welcome to the studio.',
			},
			aspect_ratio: 'portrait',
			screen_style: 1,
			caption: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.jogg.ai/v2/create_video_from_avatar',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		avatar: { avatar_type: 0, avatar_id: 123 },
		voice: {
			type: 'script',
			voice_id: 'en-US-ChristopherNeural',
			script: 'Welcome to the studio.',
		},
		aspect_ratio: 'portrait',
		screen_style: 1,
		caption: true,
	});
});
it('videos.create rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.videos.create({
			avatar: { avatar_type: 0, avatar_id: 123 },
			voice: {
				type: 'script',
				voice_id: 'en-US-ChristopherNeural',
				script: 'Welcome to the studio.',
			},
			aspect_ratio: 'portrait',
			screen_style: 1,
			caption: true,
		}),
	).rejects.toThrow(/response/);
});

it('videos.get sends the documented GET request', async () => {
	const fixture = {
		code: 0,
		data: {
			video_id: 'video_123456',
			status: 'completed',
			video_url: 'https://example.com/video.mp4',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.videos.get({ id: 'video_123456' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.jogg.ai/v2/avatar_video/video_123456',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('videos.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.videos.get({ id: 'video_123456' })).rejects.toThrow(
		/response/,
	);
});

it('translations.languages sends the documented GET request', async () => {
	const fixture = { code: 0, data: { languages: ['spanish', 'french'] } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.translations.languages({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.jogg.ai/v2/video_translate/target_languages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('translations.languages rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.translations.languages({})).rejects.toThrow(/response/);
});

it('translations.create sends the documented POST request', async () => {
	const fixture = { code: 0, data: { video_translate_id: 'vt_123456' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.translations.create({
			video_url: 'https://example.com/video.mp4',
			output_language: 'spanish',
			add_subtitles: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.jogg.ai/v2/video_translate/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		video_url: 'https://example.com/video.mp4',
		output_language: 'spanish',
		add_subtitles: true,
	});
});
it('translations.create rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.translations.create({
			video_url: 'https://example.com/video.mp4',
			output_language: 'spanish',
			add_subtitles: true,
		}),
	).rejects.toThrow(/response/);
});

it('translations.get sends the documented GET request', async () => {
	const fixture = {
		code: 0,
		data: {
			video_translate_id: 'vt_123456',
			status: 'completed',
			url: 'https://example.com/es.mp4',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.translations.get({ video_translate_id: 'vt_123456' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.jogg.ai/v2/video_translate/vt_123456',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('translations.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.translations.get({ video_translate_id: 'vt_123456' }),
	).rejects.toThrow(/response/);
});

it('does not retry videos.create after an ambiguous error', async () => {
	expect(joggai().endpointMeta?.['videos.create']?.riskLevel).toBe(
		'destructive',
	);
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.videos.create({
			avatar: { avatar_type: 0, avatar_id: 123 },
			voice: {
				type: 'script',
				voice_id: 'en-US-ChristopherNeural',
				script: 'Welcome to the studio.',
			},
			aspect_ratio: 'portrait',
			screen_style: 1,
			caption: true,
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});
