import { createCorsair } from 'corsair/core';
import { audd } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [audd({ key })] }).audd.api;

it('streams.list sends the documented POST request', async () => {
	const fixture = {
		status: 'success',
		result: [{ radio_id: 3249, stream_running: true }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.streams.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.audd.io/getStreams/');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	if (!(init?.body instanceof FormData))
		throw new Error('Expected multipart form data');
	expect(init.body.getAll('api_token')).toEqual([key]);
	expect(url.search).toBe('');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	const data = init.body;
	data.delete('api_token');
	expect(Object.fromEntries(data)).toEqual({});
});
it('streams.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.streams.list({})).rejects.toThrow(/response/);
});

it('music.recognize sends the documented POST request', async () => {
	const fixture = {
		status: 'success',
		result: {
			artist: 'Imagine Dragons',
			title: 'Warriors',
			album: 'Warriors',
			release_date: '2014-09-18',
			label: 'Universal Music',
			timecode: '02:32',
			song_link: 'https://lis.tn/Warriors',
			apple_music: { isrc: 'USUM71414163' },
			spotify: { name: 'Warriors' },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.music.recognize({
			url: 'https://audd.tech/example.mp3',
			market: 'us',
			return: 'apple_music,spotify',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.audd.io/');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	if (!(init?.body instanceof FormData))
		throw new Error('Expected multipart form data');
	expect(init.body.getAll('api_token')).toEqual([key]);
	expect(url.search).toBe('');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	const data = init.body;
	data.delete('api_token');
	expect(Object.fromEntries(data)).toEqual({
		url: 'https://audd.tech/example.mp3',
		market: 'us',
		return: 'apple_music,spotify',
	});
});
it('music.recognize rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.music.recognize({
			url: 'https://audd.tech/example.mp3',
			market: 'us',
			return: 'apple_music,spotify',
		}),
	).rejects.toThrow(/response/);
});
