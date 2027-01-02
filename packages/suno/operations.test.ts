import { createCorsair, logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { SunoContext, SunoEndpointInputs } from './index';
import { SunoUnconfirmedError, suno, sunoEndpointSchemas } from './index';
// Answers of Suno's server on 2027-01-02, from a free account made for this.
// Names are changed, signed addresses replaced and long lists cut.
import recorded from './test-data/replies.json';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

type Operation = keyof typeof sunoEndpointSchemas;
type Recorded = keyof typeof recorded;
type Sent = {
	tool: string;
	args: Record<string, unknown>;
	signal: AbortSignal;
};
type Stored = { url: string; method: string; body: RequestInit['body'] };

const sent: Omit<Sent, 'signal'>[] = [];
const stored: Stored[] = [];
let answer: (call: Sent) => Response | Promise<Response>;
let storage: () => Response;

const result = (value: object) =>
	Response.json({ jsonrpc: '2.0', id: 1, result: value });
const reply = (name: Recorded) => result(recorded[name]);
const json = (value: object) =>
	result({ content: [{ type: 'text', text: JSON.stringify(value) }] });
const failure = (value: object | string) =>
	result({
		isError: true,
		content: [
			{
				type: 'text',
				text: typeof value === 'string' ? value : JSON.stringify(value),
			},
		],
	});
const timeout = () =>
	Promise.reject(new DOMException('The operation timed out', 'TimeoutError'));
/** No answer until the caller gives up, which `ended` counts. */
const silence = ({ signal }: Sent) =>
	new Promise<Response>((_, reject) =>
		signal.addEventListener('abort', () => {
			ended++;
			reject(signal.reason);
		}),
	);
let ended = 0;

const realFetch = globalThis.fetch;
beforeEach(() => {
	sent.length = 0;
	stored.length = 0;
	ended = 0;
	storage = () => new Response(null, { status: 204 });
	jest.mocked(logEventFromContext).mockClear();
	globalThis.fetch = (async (input: string | URL, init: RequestInit) => {
		const url = String(input);
		if (url !== 'https://api.suno.com/mcp') {
			stored.push({ url, method: init.method ?? 'GET', body: init.body });
			return storage();
		}
		// The real Request refuses what a mock would let pass.
		const request = new Request(url, init);
		expect(request.headers.get('authorization')).toBe('Bearer token-1');
		const { params } = (await request.json()) as {
			params: { name: string; arguments: Record<string, unknown> };
		};
		const call = { tool: params.name, args: params.arguments };
		sent.push(call);
		return answer({ ...call, signal: init.signal! });
	}) as typeof fetch;
});
afterEach(() => {
	jest.useRealTimers();
});
afterAll(() => {
	globalThis.fetch = realFetch;
});

// Only the key is used: history is mocked.
const ctx = { key: 'token-1' } as unknown as SunoContext;
const endpoints = suno().endpoints as unknown as Record<
	string,
	Record<string, (ctx: SunoContext, input: object) => Promise<object>>
>;
async function run<K extends Operation>(
	operation: K,
	input: SunoEndpointInputs[K],
) {
	const [group, name] = operation.split('.') as [string, string];
	const output = await endpoints[group]![name]!(ctx, input);
	return sunoEndpointSchemas[operation].output.parse(output) as Record<
		string,
		unknown
	>;
}
const failing = async <K extends Operation>(
	operation: K,
	input: SunoEndpointInputs[K],
): Promise<ApiError & SunoUnconfirmedError> => {
	try {
		await run(operation, input);
	} catch (error) {
		return error as ApiError & SunoUnconfirmedError;
	}
	throw new Error(`${operation} did not fail`);
};

const id = 'c62fecee-2ebe-4759-aa09-dcf823c15aa0';
const other = 'fb300b7d-01a7-4cce-a815-5f19f2b2a6d7';
const clip_ids = [id, other];
const sequence = 'cmp_faf3ca53-2919-48dd-a0c2-35992d48c1da';
const shot = {
	shot_id: 'abdf2298-6a9b-4c25-afe4-2ab2fa222842',
	prompt: 'Road',
};

describe('one tool each', () => {
	it.each<[Operation & Recorded, object, string, object?]>([
		['account.me', {}, 'account-me'],
		['account.usage', {}, 'account-usage'],
		['account.costs', {}, 'audio-costs'],
		['account.upgrade', {}, 'account-upgrade'],
		['songs.get', { id }, 'audio-retrieve'],
		['songs.edit', { id, caption: '' }, 'audio-edit'],
		['songs.settings', { id, can_remix: false }, 'audio-settings'],
		['songs.like', { id, dislike: true }, 'audio-like'],
		['songs.unlike', { id }, 'audio-unlike'],
		['songs.download', { id }, 'audio-download', { id, format: 'mp3' }],
		['songs.analysis', { id }, 'audio-analysis'],
		['songs.lyricsTiming', { id }, 'audio-lyrics-alignment'],
		['songs.ask', { id, question: 'Which key?' }, 'audio-listen'],
		['songs.answer', { id }, 'audio-listen-wait'],
		['library.list', { liked: true, limit: 1 }, 'library-list'],
		['library.search', { query: 'road' }, 'library-search'],
		['library.liked', {}, 'library-liked'],
		['albums.list', { query: 'a' }, 'albums-list'],
		['playlists.list', {}, 'playlists-list'],
		['playlists.listSongs', { id, cursor: 'c' }, 'playlists-list-clips'],
		[
			'playlists.create',
			{ name: 'Mine' },
			'playlists-create',
			{ name: 'Mine', visibility: 'private' },
		],
		['playlists.addSongs', { id, clip_ids }, 'playlists-add-clips'],
		['playlists.removeSongs', { id, clip_ids }, 'playlists-remove-clips'],
		['workspaces.list', {}, 'workspaces-list'],
		['workspaces.create', { name: 'Mine' }, 'workspaces-create'],
		['workspaces.updateSongs', { id, add: [id] }, 'workspaces-update-clips'],
		['voices.list', { collection: 'loved' }, 'voices-list'],
		['voices.start', {}, 'voices-start'],
		['customModels.list', {}, 'custom-models-list'],
		['visuals.models', {}, 'visuals-models'],
		['visuals.list', { song_id: id }, 'visuals-library'],
		['visuals.get', { id: 'ast_1' }, 'visuals-wait', { ids: 'ast_1' }],
		[
			'visuals.get',
			{ ids: ['ast_1', 'ast_2'], view: 'summary' },
			'visuals-wait',
			{ ids: 'ast_1,ast_2', view: 'summary' },
		],
		['characters.list', { presets: true }, 'characters-list'],
		['sequences.get', { id: sequence }, 'sequence-get'],
		['sequences.list', {}, 'sequence-list'],
		['sequences.export', { id: sequence }, 'sequence-export'],
	])('%s', async (operation, input, tool, args = input) => {
		answer = () => reply(operation);
		await run(operation, input as never);
		expect(sent).toEqual([{ tool, args }]);
	});

	it('reads the songs of an album', async () => {
		answer = () => reply('playlists.listSongs');
		const input = { id: 'album-1', limit: 5, cursor: 'c' };
		const { items } = await run('albums.listSongs', input);
		expect(sent).toEqual([{ tool: 'albums-list-clips', args: input }]);
		expect(items).toHaveLength(1);
		answer = () => failure({ error: 'album not found', code: 'not_found' });
		const error = await failing('albums.listSongs', { id: 'album-1' });
		expect([error.status, error.message]).toEqual([404, 'Album not found.']);
	});

	it('saves an image as a character', async () => {
		answer = () => json({ asset_id: 'ast_1', used_at: 1_798_865_755_348 });
		const saved = await run('characters.save', { id: 'ast_1' });
		expect(sent).toEqual([{ tool: 'characters-save', args: { id: 'ast_1' } }]);
		expect(saved.asset_id).toBe('ast_1');
		answer = () => json({ used_at: 1 });
		expect(await failing('characters.save', { id: 'ast_1' })).toBeInstanceOf(
			SunoUnconfirmedError,
		);
	});

	it('creates a public playlist only with the operation for that', async () => {
		answer = () => reply('playlists.create');
		await run('playlists.createPublic', { name: 'Mine' });
		expect(sent[0]?.args.visibility).toBe('public');
		await expect(
			run('playlists.create', { name: 'x', visibility: 'public' } as never),
		).rejects.toThrow('Unrecognized key');
	});

	it('gives pictures as files', async () => {
		answer = () => reply('visuals.show');
		const { files, images } = await run('visuals.show', {
			ids: ['preset:disconaut'],
		});
		expect(sent[0]?.args).toEqual({ ids: 'preset:disconaut' });
		expect(images).toHaveLength(1);
		expect(files).toEqual([
			{ contentBase64: 'aGk=', contentType: 'image/jpeg', byteLength: 2 },
		]);
		await run('visuals.show', { ids: ['ast_1'], at: [6.5, 7] });
		expect(sent[1]?.args).toEqual({ ids: 'ast_1', at: '6.5,7' });
	});

	it('keeps titles, lyrics and searches out of the history', async () => {
		answer = () => reply('library.search');
		await run('library.search', { query: 'my secret song', limit: 5 });
		expect(jest.mocked(logEventFromContext).mock.calls[0]?.slice(1)).toEqual([
			'suno.library.search',
			{ limit: 5 },
			'completed',
		]);
	});
});

describe('making something', () => {
	const made: [Operation & Recorded, object, string][] = [
		['songs.create', { description: 'A calm song' }, 'audio-create'],
		['songs.cover', { id, style: 'jazz' }, 'audio-covers-create'],
		['songs.extend', { id, continue_at: 60 }, 'audio-extensions-create'],
		[
			'songs.mashup',
			{ id, additional_audio_id: other },
			'audio-mashups-create',
		],
		['songs.join', { id }, 'audio-full-song'],
		['speech.create', { script: 'Hello' }, 'speech-create'],
		['sequences.create', { shots: [{ duration_s: 5 }] }, 'sequence-create'],
		['sequences.update', { id: sequence }, 'sequence-update'],
	];

	it.each(made)(
		'%s sends a new key each time',
		async (operation, input, tool) => {
			answer = () => reply(operation);
			await run(operation, input as never);
			await run(operation, input as never);
			const keys = sent.map(({ args }) => args.idempotency_key);
			expect(sent[0]).toEqual({
				tool,
				args: { ...input, idempotency_key: keys[0] },
			});
			expect(keys[0]).toMatch(/^[0-9a-f-]{36}$/);
			expect(keys[1]).not.toBe(keys[0]);
		},
	);

	it.each(made)(
		'%s names the key when Suno goes silent',
		async (operation, input) => {
			answer = timeout;
			const error = await failing(operation, input as never);
			expect(error).toBeInstanceOf(SunoUnconfirmedError);
			expect(error.status).toBeUndefined();
			const key = String(sent[0]?.args.idempotency_key);
			expect(error.message).toBe(
				`Suno did not confirm this. Repeat the same call with idempotency_key "${key}": Suno then returns what it already made and charges nothing twice.`,
			);
			expect(sent).toHaveLength(1);

			answer = () => reply(operation);
			await run(operation, { ...input, idempotency_key: key } as never);
			expect(sent[1]).toEqual(sent[0]);
		},
	);

	it.each<[object, string]>([
		[{}, 'Say what to make'],
		[{ description: 'x', style: 'y' }, 'Put the style in description'],
		[{ description: 'x', lyrics: 'y' }, 'not both'],
		[{ description: 'x', durration: 30 }, 'Unrecognized key'],
	])(
		'spends nothing on a song request that Suno refuses: %j',
		async (input, why) => {
			await expect(run('songs.create', input)).rejects.toThrow(why);
			expect(sent).toEqual([]);
		},
	);

	it.each<object>([
		{ lyrics: '[Verse] Hello', style: 'folk' },
		{ instrumental: true },
		{ description: 'x', lyrics: 'y', instrumental: true },
		{ midi_upload_id: 'm' },
		{ reference_audio_ids: [id], description: 'change the last line' },
	])('takes %j', async (input) => {
		answer = () => reply('songs.create');
		await run('songs.create', input);
		expect(sent).toHaveLength(1);
	});

	it('asks for a script or a prompt', async () => {
		await expect(run('speech.create', {})).rejects.toThrow('one of them');
		await expect(
			run('speech.create', { prompt: 'x', style: 'calm' }),
		).rejects.toThrow('style goes with script');
	});

	it.each<[Operation & Recorded, object, string, Operation]>([
		['images.quote', { prompt: 'A road' }, 'image-create', 'images.create'],
		['videos.quote', { prompt: 'A road' }, 'video-create', 'videos.create'],
		[
			'sequences.quote',
			{ id: sequence, step: 'keyframes', shots: [shot] },
			'sequence-generate',
			'sequences.generate',
		],
	])('%s starts nothing', async (operation, input, tool, pays) => {
		answer = () => reply(operation);
		const { credits } = await run(operation, input as never);
		expect(credits).toBeGreaterThan(0);
		expect(sent[0]).toMatchObject({ tool, args: { ...input, dry_run: true } });
		// The operation that pays takes no dry_run, so nobody mistakes it for a quote.
		await expect(
			run(pays, { ...input, dry_run: true } as never),
		).rejects.toThrow(/Unrecognized key: \S*dry_run/);
		expect(sent).toHaveLength(1);
		answer = () => json({ id: 'ast_1', status: 'processing', assets: [] });
		expect((await failing(operation, input as never)).message).toContain(
			"wasn't a price",
		);
	});

	it('makes images, clips and cuts with a key', async () => {
		answer = () => json({ id: 'ast_1', status: 'processing', assets: [] });
		await run('images.create', { prompt: 'A road' });
		await run('videos.create', { prompt: 'A road', song_id: id });
		await run('videos.assemble', {
			song_id: id,
			clips: [{ asset_id: 'ast_1' }],
		});
		answer = () => json({ sequence_id: sequence, shots: [] });
		await run('sequences.generate', {
			id: sequence,
			step: 'clips',
			shots: [shot],
		});
		expect(sent.map(({ tool }) => tool)).toEqual([
			'image-create',
			'video-create',
			'video-assemble',
			'sequence-generate',
		]);
		for (const { args } of sent) {
			expect(args.idempotency_key).toMatch(/^[0-9a-f-]{36}$/);
			expect(args).not.toHaveProperty('dry_run');
		}
	});

	it('gives back the key of a batch, so that one shot can be sent again with it', async () => {
		answer = () =>
			json({
				sequence_id: sequence,
				shots: [
					{ shot_id: 'a', status: 'started', generation_id: 'g' },
					{ shot_id: 'b', status: 'unknown' },
				],
			});
		const batch = {
			id: sequence,
			step: 'clips' as const,
			shots: [{ shot_id: 'b', prompt: 'Road' }],
		};
		const { idempotency_key } = await run('sequences.generate', batch);
		expect(idempotency_key).toBe(sent[0]?.args.idempotency_key);
		await run('sequences.generate', {
			...batch,
			idempotency_key: String(idempotency_key),
		});
		expect(sent[1]?.args).toEqual(sent[0]?.args);

		answer = timeout;
		const error = await failing('sequences.generate', batch);
		expect(error.message).toContain(String(sent[2]?.args.idempotency_key));
	});

	it('makes sounds and stems, and reads them', async () => {
		answer = () => json({ id: 'g', status: 'pending', clip_ids: [id] });
		await run('sounds.create', { description: 'rain', key: 'F#m', loop: true });
		await run('songs.splitStems', { id, mode: 'two' });
		answer = () => json({ status: 'complete', stems: [{ audio_id: other }] });
		await run('songs.getStems', { id, group_id: 'g' });
		answer = () => json({ status: 'ok', url: 'https://suno.com/x.mid' });
		await run('songs.toMidi', { id });
		expect(sent.map(({ tool }) => tool)).toEqual([
			'sounds-create',
			'audio-stems-create',
			'audio-stems-retrieve',
			'audio-midi',
		]);
		await expect(
			run('sounds.create', { description: 'rain', key: 'H' }),
		).rejects.toThrow('Such as C');
	});

	it('spends a download credit only with the operation for that', async () => {
		answer = () => reply('songs.download');
		const locked = await run('songs.download', { id });
		expect(locked.status).toBe('requires_credit');
		expect(locked.message).toContain('songs.unlockDownload');
		expect(locked.message).not.toContain('confirm');
		sent.length = 0;
		answer = () => json({ status: 'ok', url: 'https://suno.com/x.mp3' });
		await run('songs.download', { id, format: 'wav' });
		await run('songs.unlockDownload', { id });
		expect(sent.map(({ args }) => args)).toEqual([
			{ id, format: 'wav' },
			{ id, format: 'mp3', confirm: true },
		]);
		await expect(
			run('songs.download', { id, confirm: true } as never),
		).rejects.toThrow('Unrecognized key');
		answer = timeout;
		expect((await failing('songs.unlockDownload', { id })).message).toBe(
			'Suno did not confirm this. Check songs.download before you try again.',
		);
	});
});

describe('waiting', () => {
	it('says when all songs can be heard', async () => {
		answer = () => reply('songs.wait');
		const { done, songs } = await run('songs.wait', { ids: clip_ids });
		expect(sent).toEqual([{ tool: 'audio-wait', args: { ids: clip_ids } }]);
		expect(done).toBe(true);
		expect(songs).toHaveLength(2);
		// The same two are streaming, and not finished.
		const until = 'complete' as const;
		expect((await run('songs.wait', { ids: clip_ids, until })).done).toBe(
			false,
		);
	});

	it('takes one song, one that failed, and one that could not be read', async () => {
		answer = () => reply('songs.get');
		const one = await run('songs.wait', { ids: [id], until: 'complete' });
		expect(one).toMatchObject({ done: true, songs: [{ id }] });
		answer = () =>
			json({
				clips: [
					{ id, status: 'error', error: 'x' },
					{ id: other, error: 'y' },
				],
			});
		expect((await run('songs.wait', { ids: clip_ids })).done).toBe(true);
	});

	it.each<[Operation, object, object]>([
		['songs.wait', { ids: [id] }, { done: false, songs: [{ id }] }],
		['songs.answer', { id }, { id, status: 'processing' }],
		['songs.download', { id }, { status: 'processing', format: 'mp3' }],
		['visuals.download', { id: 'ast_1' }, { status: 'processing' }],
		[
			'visuals.get',
			{ ids: ['ast_1'] },
			{ status: 'processing', jobs: [{ id: 'ast_1', status: 'processing' }] },
		],
	])(
		'%s is no failure when the time runs out',
		async (operation, input, output) => {
			jest.useFakeTimers();
			answer = silence;
			const waiting = run(operation, input as never);
			await jest.advanceTimersByTimeAsync(15_000);
			expect(await waiting).toEqual(output);
			expect(ended).toBe(1);
		},
	);

	it('ends after 15 seconds in all, in the middle of a pause too', async () => {
		jest.useFakeTimers();
		// Answers after 4 seconds, and asks for 5 more: the limit falls in the second pause.
		answer = () =>
			new Promise((done) =>
				setTimeout(
					() =>
						done(
							failure({
								code: 'rate_limited',
								error: 'x',
								retry_after_seconds: 5,
							}),
						),
					4_000,
				),
			);
		const waiting = run('songs.wait', { ids: [id] });
		await jest.advanceTimersByTimeAsync(15_000);
		expect(await waiting).toEqual({ done: false, songs: [{ id }] });
		expect(jest.getTimerCount()).toBe(0);
		await jest.advanceTimersByTimeAsync(60_000);
		expect(sent).toHaveLength(2);
	});

	it('passes on a 429 at once, and keeps no timer for it', async () => {
		jest.useFakeTimers();
		answer = () =>
			new Response('{}', { status: 429, headers: { 'retry-after': '60' } });
		const error = await failing('songs.wait', { ids: [id] });
		expect([error.status, error.retryAfter, sent.length]).toEqual([
			429, 60_000, 1,
		]);
		expect(jest.getTimerCount()).toBe(0);
	});

	it.each([{ clips: [] }, { clips: [null] }, { clips: [{ id: 'x' }] }, {}])(
		'does not call songs done that are not in the answer: %j',
		async (body) => {
			answer = () => json(body);
			const error = await failing('songs.wait', { ids: [id] });
			expect([error.status, error.message]).toEqual([
				502,
				"Suno's answer left out a song. Look at each with songs.get.",
			]);
		},
	);

	it('asks for id or ids', async () => {
		await expect(run('visuals.get', {})).rejects.toThrow('one of them');
		await expect(run('visuals.get', { id: 'a', ids: ['b'] })).rejects.toThrow(
			'one of them',
		);
	});
});

describe('uploads', () => {
	const file = { base64: 'aGVsbG8=', filename: 'Voice memo.mp3' };

	it('sends an audio file to the address Suno gives, then finishes', async () => {
		answer = ({ tool }) => reply(tool as Recorded);
		storage = () => new Response(null, { status: 200 });
		await run('uploads.audio', { file });
		expect(sent[0]).toEqual({
			tool: 'audio-upload-create',
			args: { title: 'Voice memo' },
		});
		expect(sent[1]?.tool).toBe('audio-upload-complete');
		expect(sent[1]?.args).toEqual({ id: expect.any(String) });
		expect(stored).toEqual([
			{
				url: JSON.parse(recorded['audio-upload-create'].content[0]!.text)
					.upload_url,
				method: 'PUT',
				body: new Uint8Array(Buffer.from('hello')),
			},
		]);
	});

	it('sends a MIDI file as a form with the file last', async () => {
		answer = ({ tool }) => reply(tool as Recorded);
		await run('uploads.midi', { file: { ...file, filename: 'a.mid' } });
		const form = stored[0]?.body as FormData;
		expect([...form.keys()]).toEqual([
			'AWSAccessKeyId',
			'Content-Type',
			'key',
			'policy',
			'signature',
			'file',
		]);
		expect(sent.at(-1)).toEqual({
			tool: 'midi-upload-complete',
			args: { id: expect.any(String) },
		});
	});

	it('sends an image with its type, from the name when none is given', async () => {
		answer = ({ tool }) =>
			tool === 'visuals-upload-create'
				? json({
						asset_id: 'ast_1',
						upload_url: 'https://uploads.suno.com/',
						upload_fields: { key: 'k' },
					})
				: json({ id: 'ast_1', status: 'processing', assets: [] });
		await run('uploads.visual', { file: { ...file, filename: 'dot.PNG' } });
		expect(sent).toEqual([
			{
				tool: 'visuals-upload-create',
				args: { content_type: 'image/png', bytes: 5 },
			},
			{ tool: 'visuals-upload-complete', args: { id: 'ast_1' } },
		]);
		const error = await failing('uploads.visual', { file });
		expect([error.status, sent.length]).toEqual([400, 2]);
	});

	it('says what the person has to do about the upload notice', async () => {
		answer = () => reply('upload notice');
		const error = await failing('uploads.visual', {
			file: { ...file, filename: 'a.png' },
		});
		expect(error.status).toBe(403);
		expect(error.message).toMatch(/accept its notice about uploads first/);
		expect(stored).toEqual([]);
	});

	it.each(['http://x.amazonaws.com/', 'https://amazonaws.com.evil.com/', null])(
		'sends the file nowhere else: %s',
		async (upload_url) => {
			answer = () => json({ id, upload_url });
			const error = await failing('uploads.audio', { file });
			expect([error.status, stored.length, sent.length]).toEqual([424, 0, 1]);
		},
	);

	it('adds nothing when the file does not arrive', async () => {
		answer = ({ tool }) => reply(tool as Recorded);
		storage = () => new Response('<secret/>', { status: 403 });
		const error = await failing('uploads.audio', { file });
		expect([error.status, error.message]).toEqual([
			424,
			'The file did not reach Suno (403). Nothing was added.',
		]);
		expect(sent).toHaveLength(1);
	});

	it('refuses a MIDI file over the limit before it asks Suno', async () => {
		const error = await failing('uploads.midi', {
			file: { base64: Buffer.alloc(300_000).toString('base64') },
		});
		expect([error.status, sent.length]).toEqual([400, 0]);
	});

	it('gives a page for a person, and finishes what they sent there', async () => {
		answer = () => reply('audio-upload-create');
		const { upload_page_url } = await run('uploads.audioLink', { title: 'x' });
		expect(upload_page_url).toBe('https://api.suno.com/upload/example');
		answer = () => reply('no file yet');
		const early = await failing('uploads.completeAudio', { id });
		expect([early.status, early.message]).toEqual([
			409,
			'No file has been uploaded to upload_url yet.',
		]);
		answer = () => reply('audio-upload-complete');
		await run('uploads.completeAudio', { id });
	});
});

describe('settings of a song', () => {
	const both = { id, can_remix: false, visibility: 'public' } as const;

	it('sends the two settings one by one and gives one answer', async () => {
		answer = ({ args }) => json(args);
		expect(await run('songs.settings', both)).toEqual(both);
		expect(sent.map(({ args }) => args)).toEqual([
			{ id, can_remix: false },
			{ id, visibility: 'public' },
		]);
	});

	it('says what changed when Suno then refuses to publish', async () => {
		answer = ({ args }) =>
			'visibility' in args
				? failure({ error: 'daily limit reached', code: 'quota_exceeded' })
				: json(args);
		const error = await failing('songs.settings', both);
		// No 4xx: core would give the approval back, though the song was changed.
		expect(error).toBeInstanceOf(SunoUnconfirmedError);
		expect(error.status).toBeUndefined();
		expect(error.message).toBe(
			'can_remix was changed, and visibility was not. Suno said: Daily limit reached. Check library.list before you try again.',
		);
	});

	it('says so too when Suno goes silent in between', async () => {
		answer = (call) =>
			'visibility' in call.args ? timeout() : json(call.args);
		expect((await failing('songs.settings', both)).message).toBe(
			'can_remix was changed. Suno did not confirm this. Check library.list before you try again.',
		);
	});

	it('does not say that nothing was done after the first change', async () => {
		answer = ({ args }) =>
			'visibility' in args ? new Response('{}', { status: 400 }) : json(args);
		expect((await failing('songs.settings', both)).message).toBe(
			'can_remix was changed, and visibility was not. Suno did not accept the request (400). Check library.list before you try again.',
		);
	});

	it('does not take the answer to one setting for the other', async () => {
		answer = ({ args }) => json('visibility' in args ? {} : args);
		expect((await failing('songs.settings', both)).message).toBe(
			'can_remix was changed. Suno did not confirm this. Check library.list before you try again.',
		);
		sent.length = 0;
		answer = ({ args }) => json('visibility' in args ? args : {});
		expect((await failing('songs.settings', both)).message).toBe(
			'Suno did not confirm this. Check library.list before you try again.',
		);
		// Nothing is published after a first step that wasn't confirmed.
		expect(sent).toHaveLength(1);
	});

	it.each([both, { id, visibility: 'public' } as const])(
		'is a plain refusal when nothing was changed: %j',
		async (input) => {
			answer = () => failure({ error: 'not your song', code: 'forbidden' });
			expect((await failing('songs.settings', input)).status).toBe(403);
			expect(sent).toHaveLength(1);
		},
	);
});

describe('when it fails', () => {
	it('is never run again by an error handler of the app', async () => {
		answer = timeout;
		const { songs } = createCorsair({
			plugins: [
				suno({
					key: 'token-1',
					errorHandlers: {
						DEFAULT: {
							match: () => true,
							handler: async () => ({ maxRetries: 3 }),
						},
					},
				}),
			],
		}).suno.api;
		await expect(songs.create({ description: 'x' })).rejects.toMatchObject({
			name: 'SunoUnconfirmedError',
			outcomeUnknown: true,
		});
		expect(sent).toHaveLength(1);
	});

	it.each<[Recorded, number, string]>([
		['no such song', 404, 'Audio not found.'],
		[
			'no Visuals credits',
			402,
			'You do not have enough credits for this generation. account.upgrade gives the page where the user gets more song credits.',
		],
		['not on the plan', 403, 'Stems not available on your suno.com plan.'],
		[
			'wrong argument',
			400,
			'Unknown argument "foo": songs.get takes only id. Pass them at the top level of the arguments, not nested.',
		],
		[
			'key used for another request',
			409,
			'Idempotency-Key was already used with different request parameters.',
		],
		[
			'song not unlocked',
			403,
			"The video's song isn't unlocked for download. songs.unlockDownload with its song_id does that for one download credit. Ask the user first.",
		],
	])("passes on Suno's reason: %s", async (name, status, message) => {
		answer = () => reply(name);
		const error = await failing('songs.create', { description: 'x' });
		expect(error).toBeInstanceOf(ApiError);
		expect([error.status, error.message]).toEqual([status, message]);
		expect(error.body).toEqual({ error: { message } });
	});

	it('keeps the two kinds of credits apart', async () => {
		answer = () => reply('no Visuals credits');
		expect((await failing('images.create', { prompt: 'x' })).message).toContain(
			'suno.com/pricing/visuals',
		);
		answer = () =>
			failure({ error: 'no downloads left', code: 'insufficient_credits' });
		expect((await failing('songs.unlockDownload', { id })).message).toBe(
			'No downloads left.',
		);
	});

	it('asks for a new sign-in after a 401, which core renews the token on', async () => {
		answer = () => new Response('{}', { status: 401 });
		const error = await failing('account.me', {});
		expect([error.status, error.message]).toEqual([
			401,
			'The Suno sign-in has ended. Connect Suno again, then repeat the call.',
		]);
		answer = () => failure({ error: 'token expired', code: 'unauthorized' });
		expect((await failing('account.me', {})).status).toBe(401);
	});

	it('waits and repeats a call that came too fast', async () => {
		const fast = { code: 'rate_limited', error: 'rate limit exceeded' };
		answer = () =>
			sent.length === 1
				? failure({ ...fast, retry_after_seconds: 0.01 })
				: reply('songs.create');
		await run('songs.create', { description: 'x' });
		expect(sent).toHaveLength(2);
		expect(sent[1]).toEqual(sent[0]);

		sent.length = 0;
		answer = () => failure({ ...fast, retry_after_seconds: 0.01 });
		const error = await failing('account.me', {});
		expect([error.status, sent.length, error.message]).toEqual([
			429,
			3,
			'Rate limit exceeded. Wait a few seconds and try again.',
		]);
	});

	it.each([
		{ code: 'rate_limited', error: 'slow down', retry_after_seconds: 60 },
		{ code: 'quota_exceeded', error: '200 questions a day' },
	])('does not repeat when the wait is long: $code', async (body) => {
		answer = () => failure(body);
		expect((await failing('account.me', {})).status).toBe(429);
		expect(sent).toHaveLength(1);
	});

	it.each<[string, () => Response | Promise<Response>]>([
		['a 502', () => new Response('x', { status: 502 })],
		['no answer', timeout],
		['an answer that is no JSON', () => new Response('<html>')],
		['an answer to another call', () => Response.json({ id: 2, result: {} })],
		[
			'a fault of the server',
			() => failure({ error: 'x', code: 'internal_error' }),
		],
		['words without a code', () => failure('something broke')],
		['an answer without the song', () => json({ status: 'submitted' })],
	])('never says that a song was not made after %s', async (_, respond) => {
		answer = respond;
		const error = await failing('songs.create', { description: 'x' });
		expect(error).toBeInstanceOf(SunoUnconfirmedError);
		expect(sent).toHaveLength(1);
		const read = await failing('songs.get', { id });
		expect(read).toBeInstanceOf(ApiError);
		expect(read.status).toBeGreaterThanOrEqual(500);
	});

	it('says where to look after a change without a key', async () => {
		answer = timeout;
		const clip = await failing('playlists.addSongs', { id, clip_ids });
		expect(clip.message).toBe(
			'Suno did not confirm this. Check playlists.listSongs before you try again.',
		);
	});

	it("says that nothing was done when Suno's server knows no such tool", async () => {
		answer = () =>
			Response.json({
				id: 1,
				error: { code: -32602, message: 'unknown tool' },
			});
		const error = await failing('songs.create', { description: 'x' });
		expect([error.status, error.message]).toEqual([
			400,
			"Suno's server did not accept the call (-32602). Nothing was done.",
		]);
	});

	it('shows no address and no token', async () => {
		answer = () =>
			failure({ error: 'see https://x.test/?t=token-1', code: 'forbidden' });
		const error = await failing('account.me', {});
		expect(JSON.stringify([error.message, error.body])).not.toMatch(
			/token-1|https/,
		);
	});

	it('reads an answer that comes as a stream', async () => {
		answer = () =>
			new Response(
				`event: message\ndata: ${JSON.stringify({ jsonrpc: '2.0', id: 1, result: recorded['account.me'] })}\n\n`,
				{ headers: { 'content-type': 'text/event-stream' } },
			);
		expect(await run('account.me', {})).toMatchObject({ handle: 'ada' });
	});
});

describe('the sign-in', () => {
	const { oauthConfig, keyBuilder } = suno();

	it('uses PKCE, asks for a refresh token and names the MCP server', () => {
		expect(oauthConfig).toMatchObject({
			pkce: true,
			authParams: { resource: 'https://api.suno.com/mcp' },
			scopes: expect.arrayContaining(['offline_access', 'credits:spend']),
		});
	});

	it('uses a fixed token for the default tenant alone', async () => {
		const withKey = suno({ key: 'mine' }).keyBuilder!;
		const context = {
			authType: 'managed',
			hasExplicitAccount: false,
			keys: {},
		};
		expect(
			await withKey({ ...context, tenantId: 'default' } as never, 'endpoint'),
		).toBe('mine');
		await expect(
			withKey({ ...context, tenantId: 'someone' } as never, 'endpoint'),
		).rejects.toThrow('auth-missing:suno');
		await expect(
			keyBuilder!({ ...context, tenantId: 'default' } as never, 'webhook'),
		).rejects.toThrow('auth-missing:suno');
	});
});
