import type { FileSink } from 'corsair/http';
import { setFileSink } from 'corsair/http';

import {
	DEFAULT_MAX_CONTENT_BYTES,
	HARD_MAX_CONTENT_BYTES,
	outputFilename,
	speechResultOptions,
	toBinaryResult,
} from './client';
import { History, SoundEffects, TextToSpeech } from './endpoints';

// Output goes through core's toFileOutput, so a host that keeps files (Corsair's
// file store, via setFileSink) holds the audio and the result carries its fileId.
// With no host, the plugin's own rules apply as before.

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// unknown: endpoints read only ctx.key and ctx.options; the rest is the runtime's.
const ctx = { key: 'sk_test' } as unknown as Parameters<
	typeof TextToSpeech.convert
>[0];
const managed = {
	key: 'sk_managed',
	options: { authType: 'managed_pricing' },
} as unknown as Parameters<typeof TextToSpeech.convert>[0];

type Held = { bytes: Uint8Array; contentType: string; filename?: string };

/** A host like Corsair's runtime: keeps every file it is offered, or none. */
function host({ keeps = true } = {}) {
	const held: Held[] = [];
	const sink: FileSink = (file) => {
		if (!keeps) return null;
		held.push(file);
		return `held_${held.length}`;
	};
	setFileSink(() => sink, { everyFile: true });
	return held;
}

const fetched = (size: number, historyItemId?: string) => ({
	bytes: Buffer.alloc(size, 7),
	contentType: 'audio/mpeg',
	historyItemId,
	requestId: 'req_1',
});

let fetchMock: jest.SpyInstance;

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
});

afterEach(() => {
	setFileSink(() => undefined);
	jest.restoreAllMocks();
});

const answerAudio = (size: number, headers: Record<string, string> = {}) =>
	fetchMock.mockResolvedValueOnce(
		new Response(new Uint8Array(size).fill(7), {
			status: 200,
			headers: { 'Content-Type': 'audio/mpeg', ...headers },
		}),
	);

describe('with a host that keeps files', () => {
	it('a short clip keeps its content and gets a fileId, under a name with its history item', () => {
		const held = host();
		const result = toBinaryResult(fetched(3, 'hist_1'), { name: 'speech' });
		expect(result).toMatchObject({
			fileId: 'held_1',
			contentBase64: Buffer.alloc(3, 7).toString('base64'),
			contentType: 'audio/mpeg',
			byteLength: 3,
			filename: 'speech-hist_1.mp3',
			historyItemId: 'hist_1',
		});
		expect(held).toHaveLength(1);
		expect(held[0]).toMatchObject({
			contentType: 'audio/mpeg',
			filename: 'speech-hist_1.mp3',
		});
		expect(held[0]!.bytes.byteLength).toBe(3);
	});

	it('a generated clip over the host limit is held, never dropped, and not inlined', () => {
		const held = host();
		const size = DEFAULT_MAX_CONTENT_BYTES + 1;
		const result = toBinaryResult(fetched(size), { name: 'music' });
		expect(result.fileId).toBe('held_1');
		expect(result).not.toHaveProperty('contentBase64');
		expect(result).not.toHaveProperty('contentOmitted');
		expect(held[0]!.bytes.byteLength).toBe(size);
	});

	it('audio that can be read again is held past maxBytes instead of left out', () => {
		host();
		const result = toBinaryResult(fetched(50, 'hist_1'), { maxBytes: 10 });
		expect(result.fileId).toBe('held_1');
		expect(result).not.toHaveProperty('contentOmitted');
		expect(result).not.toHaveProperty('note');
	});

	it('includeContent false still keeps the audio out, and offers nothing to the host', () => {
		const held = host();
		const result = toBinaryResult(fetched(3, 'hist_1'), {
			includeContent: false,
		});
		expect(result.contentOmitted).toBe('not_requested');
		expect(result.note).toContain('history.getAudio');
		expect(held).toHaveLength(0);
	});

	it('a host that declines a generated clip leaves it inline, since it exists nowhere else', () => {
		host({ keeps: false });
		const size = DEFAULT_MAX_CONTENT_BYTES + 1;
		const result = toBinaryResult(fetched(size));
		expect(result).not.toHaveProperty('fileId');
		expect(result).not.toHaveProperty('contentOmitted');
		expect(Buffer.from(result.contentBase64 ?? '', 'base64').byteLength).toBe(
			size,
		);
	});

	it('a host that declines audio it could read again leaves it out with the history note', () => {
		host({ keeps: false });
		const result = toBinaryResult(fetched(DEFAULT_MAX_CONTENT_BYTES + 1, 'h1'));
		expect(result.contentOmitted).toBe('over_limit');
		expect(result.note).toContain("history.getAudio({ historyItemId: 'h1'");
	});

	it('textToSpeech.convert hands the clip to the host, named speech-<history item>.mp3', async () => {
		const held = host();
		answerAudio(800_000, { 'history-item-id': 'hist_9' });
		const result = await TextToSpeech.convert(ctx, {
			voiceId: 'v',
			text: 'Hi',
		});
		expect(result).toMatchObject({
			fileId: 'held_1',
			byteLength: 800_000,
			historyItemId: 'hist_9',
		});
		expect(result.contentBase64).toBeUndefined();
		expect(held[0]?.filename).toBe('speech-hist_9.mp3');
	});

	it('convertWithTimestamps decodes the audio and hands it over with its alignment', async () => {
		const held = host();
		fetchMock.mockResolvedValueOnce(
			new Response(
				JSON.stringify({
					audio_base64: Buffer.from('abc').toString('base64'),
					alignment: {
						characters: ['H', 'i'],
						character_start_times_seconds: [0, 0.1],
						character_end_times_seconds: [0.1, 0.2],
					},
				}),
				{
					status: 200,
					headers: {
						'Content-Type': 'application/json',
						'history-item-id': 'hist_2',
					},
				},
			),
		);
		const result = await TextToSpeech.convertWithTimestamps(ctx, {
			voiceId: 'v',
			text: 'Hi',
			outputFormat: 'wav_44100',
		});
		expect(result).toMatchObject({
			fileId: 'held_1',
			contentType: 'audio/wav',
			byteLength: 3,
			filename: 'speech-hist_2.wav',
		});
		expect(result.alignment?.characters).toEqual(['H', 'i']);
		expect(Buffer.from(held[0]!.bytes).toString()).toBe('abc');
	});

	it('history.getAudio reads a clip back under the name convert gave it, so a host keeps one copy', async () => {
		const held = host();
		answerAudio(3);
		await History.getAudio(ctx, { historyItemId: 'hist_1' });
		expect(held[0]?.filename).toBe('speech-hist_1.mp3');
	});

	it('soundEffects.generate hands its clip over as sound-effect.mp3', async () => {
		const held = host();
		answerAudio(3);
		const result = await SoundEffects.generate(ctx, { text: 'rain' });
		expect(result.fileId).toBe('held_1');
		expect(held[0]?.filename).toBe('sound-effect.mp3');
	});
});

describe('with no host', () => {
	it('returns the clip inline as before', () => {
		const result = toBinaryResult(fetched(3, 'hist_1'), { name: 'speech' });
		expect(result).toMatchObject({
			contentBase64: Buffer.alloc(3, 7).toString('base64'),
			byteLength: 3,
		});
		expect(result).not.toHaveProperty('fileId');
	});

	it('leaves out audio it can read again past maxBytes, with the history note', () => {
		const result = toBinaryResult(fetched(50, 'hist_1'), { maxBytes: 10 });
		expect(result.contentOmitted).toBe('over_limit');
		expect(result.note).toContain('history.getAudio');
	});

	it('returns a generated clip over the default limit, since it exists nowhere else', () => {
		const result = toBinaryResult(fetched(DEFAULT_MAX_CONTENT_BYTES + 1));
		expect(result.contentBase64).toBeDefined();
		expect(result).not.toHaveProperty('contentOmitted');
	});

	it('leaves out a generated clip over the hard limit and says it is gone', () => {
		const result = toBinaryResult(fetched(HARD_MAX_CONTENT_BYTES + 1));
		expect(result.contentOmitted).toBe('over_limit');
		expect(result.note).toContain("can't be fetched again");
	});
});

describe('on managed pricing', () => {
	it('offers no history item, which is on Corsair’s shared account', async () => {
		const held = host();
		answerAudio(800_000, { 'history-item-id': 'hist_shared' });
		const result = await TextToSpeech.convert(managed, {
			voiceId: 'v',
			text: 'Hi',
		});
		expect(result.historyItemId).toBeUndefined();
		expect(result.fileId).toBe('held_1');
		expect(held[0]?.filename).toBe('speech.mp3');
		expect(JSON.stringify(result)).not.toContain('hist_shared');
	});

	it('with no host, long speech still comes back inline and no note names history', () => {
		const options = speechResultOptions(managed, 'textToSpeech.convert', {});
		const result = toBinaryResult(
			fetched(DEFAULT_MAX_CONTENT_BYTES + 1, 'hist_shared'),
			options,
		);
		expect(result.contentBase64).toBeDefined();
		expect(result.historyItemId).toBeUndefined();
		expect(JSON.stringify(result)).not.toContain('history');
	});
});

describe('outputFilename', () => {
	it.each([
		['speech', 'audio/mpeg', 'hist_1', 'speech-hist_1.mp3'],
		['speech', 'audio/mpeg; charset=binary', undefined, 'speech.mp3'],
		['dubbed-audio', 'video/mp4', undefined, 'dubbed-audio.mp4'],
		['stems', 'application/zip', undefined, 'stems.zip'],
		['speech', 'audio/pcm', 'a/../b', 'speech-ab.pcm'],
		['speech', 'application/octet-stream', undefined, 'speech'],
	])('%s %s %s -> %s', (name, type, id, expected) => {
		expect(outputFilename(name, type, id)).toBe(expected);
	});
});
