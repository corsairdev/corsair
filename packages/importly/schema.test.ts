import {
	ImportlyEndpointInputSchemas,
	ImportlyEndpointOutputSchemas,
} from './endpoints/types';
import { ImportlySchema } from './schema';

/**
 * Fixtures marked "live" are payloads captured from the real Importly API,
 * trimmed only where noted. The rest are the examples published in the
 * Importly OpenAPI description (https://www.importly.io/docs).
 */

describe('Importly input schemas', () => {
	it('account.balance takes no parameters and rejects unknown ones', () => {
		expect(ImportlyEndpointInputSchemas.accountBalance.parse({})).toEqual({});
		expect(() =>
			ImportlyEndpointInputSchemas.accountBalance.parse({ extra: 1 }),
		).toThrow();
	});

	it('media.startImport requires a valid URL and accepts the documented options', () => {
		const parsed = ImportlyEndpointInputSchemas.mediaStartImport.parse({
			url: 'https://www.youtube.com/watch?v=jNQXAC9IVRw',
			includeVideo: false,
			audioQuality: 'high',
			audioFormat: 'original',
			maxCostDollars: 0.05,
			includeTranscript: true,
			transcriptMode: 'captions',
			idempotencyKey: 'abc-123',
		});
		expect(parsed.audioFormat).toBe('original');
		expect(parsed.transcriptMode).toBe('captions');

		expect(() =>
			ImportlyEndpointInputSchemas.mediaStartImport.parse({ url: 'nope' }),
		).toThrow();
	});

	it('media.startImport rejects values outside the documented enums and ranges', () => {
		const url = 'https://youtu.be/jNQXAC9IVRw';
		expect(() =>
			ImportlyEndpointInputSchemas.mediaStartImport.parse({
				url,
				videoQuality: '8k',
			}),
		).toThrow();
		expect(() =>
			ImportlyEndpointInputSchemas.mediaStartImport.parse({
				url,
				maxCostDollars: 0.001,
			}),
		).toThrow();
		expect(() =>
			ImportlyEndpointInputSchemas.mediaStartImport.parse({
				url,
				transcriptSpeakersExpected: 51,
			}),
		).toThrow();
	});

	it('transcript.start accepts mode, wait and speaker options', () => {
		const parsed = ImportlyEndpointInputSchemas.transcriptStart.parse({
			url: 'https://www.youtube.com/watch?v=jNQXAC9IVRw',
			mode: 'captions',
			wait: 30,
			speakerLabels: true,
			speakersExpected: 2,
		});
		expect(parsed.wait).toBe(30);
		expect(() =>
			ImportlyEndpointInputSchemas.transcriptStart.parse({
				url: 'https://youtu.be/jNQXAC9IVRw',
				wait: 61,
			}),
		).toThrow();
		expect(() =>
			ImportlyEndpointInputSchemas.transcriptStart.parse({
				url: 'https://youtu.be/jNQXAC9IVRw',
				mode: 'turbo',
			}),
		).toThrow();
	});

	it('collection.start bounds limit to 1-200', () => {
		const url =
			'https://www.youtube.com/playlist?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI';
		expect(
			ImportlyEndpointInputSchemas.collectionStart.parse({ url, limit: 5 })
				.limit,
		).toBe(5);
		expect(() =>
			ImportlyEndpointInputSchemas.collectionStart.parse({ url, limit: 0 }),
		).toThrow();
		expect(() =>
			ImportlyEndpointInputSchemas.collectionStart.parse({ url, limit: 201 }),
		).toThrow();
	});

	it('every get operation requires a non-empty job id', () => {
		for (const key of [
			'mediaGetImport',
			'transcriptGet',
			'metadataGet',
			'metadataGetBasic',
			'collectionGet',
		] as const) {
			expect(ImportlyEndpointInputSchemas[key].parse({ jobId: 'abc' })).toEqual(
				{ jobId: 'abc' },
			);
			expect(() => ImportlyEndpointInputSchemas[key].parse({})).toThrow();
			expect(() =>
				ImportlyEndpointInputSchemas[key].parse({ jobId: '' }),
			).toThrow();
		}
	});
});

describe('Importly output schemas', () => {
	it('parses a balance (live)', () => {
		const parsed = ImportlyEndpointOutputSchemas.accountBalance.parse({
			balance: 2.05,
			currency: 'USD',
		});
		expect(parsed.currency).toBe('USD');
	});

	it('parses a queued job handle (live)', () => {
		const parsed = ImportlyEndpointOutputSchemas.metadataStartBasic.parse({
			jobId: 'b4285983-b23e-4c6a-996b-28d68f0b91ce',
			status: 'queued',
			message: 'Basic metadata request queued.',
		});
		expect(parsed.status).toBe('queued');
	});

	it('parses a completed basic metadata job (live)', () => {
		const parsed = ImportlyEndpointOutputSchemas.metadataGetBasic.parse({
			jobId: 'b4285983-b23e-4c6a-996b-28d68f0b91ce',
			status: 'completed',
			result: {
				title: 'Me at the zoo',
				isLive: false,
				duration: 19,
				thumbnail: 'https://i.ytimg.com/vi/jNQXAC9IVRw/hqdefault.jpg',
			},
		});
		expect(parsed.result?.title).toBe('Me at the zoo');
	});

	it('parses a completed collection page (live, trimmed to two items)', () => {
		const parsed = ImportlyEndpointOutputSchemas.collectionGet.parse({
			jobId: 'b81e0a18-ad5a-4103-bd19-9a659c2ff554',
			status: 'completed',
			result: {
				items: [
					{
						id: 'fOT0BUpITw8',
						url: 'https://www.youtube.com/watch?v=fOT0BUpITw8',
						title: 'BELLAKEO (Video Oficial) - Peso Pluma, Anitta',
						isLive: false,
						duration: 235,
						isCollection: false,
					},
					{
						id: 'NFvDHYMzj9U',
						url: 'https://www.youtube.com/watch?v=NFvDHYMzj9U',
						title: 'Arcángel - FN8 ( Video Lyric )',
						isLive: false,
						duration: 650,
						isCollection: false,
					},
				],
				truncated: false,
				collection: {
					id: 'PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
					url: 'https://www.youtube.com/playlist?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
					title: 'Popular Music Videos',
					uploader: 'Music',
					itemCount: 182,
				},
				nextCursor: 'eyJ2IjoyLCJo',
				costInDollars: 0.003,
			},
		});
		expect(parsed.result?.items).toHaveLength(2);
		expect(parsed.result?.collection.itemCount).toBe(182);
	});

	it('parses a transcript that finished within wait (live)', () => {
		const parsed = ImportlyEndpointOutputSchemas.transcriptStart.parse({
			jobId: '9932f73d-a198-49c1-93e5-3725b1c235b6',
			status: 'completed',
			result: {
				text: 'All right, so here we are, in front of the elephants',
				source: 'platform_captions',
				captionKind: 'manual',
				language: 'en',
				duration: 19,
				data: {
					segments: [
						{
							start: 1.2,
							end: 3.36,
							text: 'All right, so here we are, in front of the elephants',
						},
					],
				},
				costInDollars: 0.003,
			},
		});
		expect(parsed.result?.source).toBe('platform_captions');
		expect(parsed.result?.data.segments[0]?.start).toBe(1.2);
	});

	it('parses a queued transcript, which has no result yet', () => {
		const parsed = ImportlyEndpointOutputSchemas.transcriptStart.parse({
			jobId: '95be812f-4a2c-410a-9fcb-3ca5b445cc44',
			status: 'queued',
			message: 'Transcription has been queued for processing.',
		});
		expect(parsed.result).toBeUndefined();
	});

	it('parses a completed import with a download link (spec example)', () => {
		const parsed = ImportlyEndpointOutputSchemas.mediaGetImport.parse({
			jobId: 'a824760e-ece1-4415-8838-ce2a7785ea6b',
			status: 'completed',
			result: {
				mediaUrl: 'https://storage.example.com/imports/Me%20at%20the%20zoo.mp3',
				title: 'Me at the zoo',
				duration: 19,
				thumbnailUrl: 'https://i.ytimg.com/vi/jNQXAC9IVRw/hqdefault.jpg',
				filename: 'Me at the zoo.mp3',
				fileSizeBytes: 120621,
				downloadedBytes: 252182,
				audioCodec: 'mp3',
				mimeType: 'audio/mpeg',
				costInDollars: 0.01,
				totalCostInDollars: 0.01,
			},
			startedAt: '2026-11-16T14:36:05.491+00:00',
			completedAt: '2026-11-16T14:37:36.956+00:00',
		});
		expect(parsed.result?.mediaUrl).toContain('https://');
		expect(parsed.result?.mimeType).toBe('audio/mpeg');
	});

	it('parses an import that carries a transcript (spec shapes)', () => {
		const base = {
			jobId: 'a824760e-ece1-4415-8838-ce2a7785ea6b',
			status: 'completed',
		};
		const skipped = ImportlyEndpointOutputSchemas.mediaGetImport.parse({
			...base,
			result: {
				mediaUrl: 'https://storage.example.com/x.mp4',
				transcript: {
					status: 'skipped',
					reason: 'No captions.',
					costInDollars: 0,
				},
			},
		});
		expect(skipped.result?.transcript?.status).toBe('skipped');
		const done = ImportlyEndpointOutputSchemas.mediaGetImport.parse({
			...base,
			result: {
				mediaUrl: 'https://storage.example.com/x.mp4',
				transcript: {
					status: 'completed',
					text: 'hello',
					source: 'importly',
					language: 'en',
					duration: 3,
					data: {
						segments: [{ start: 0, end: 1, text: 'hello', speaker: 'A' }],
					},
				},
			},
		});
		expect(done.result?.transcript?.data?.segments[0]?.speaker).toBe('A');
	});

	it('parses a failed job: failure is a 200 with status failed (spec example)', () => {
		const parsed = ImportlyEndpointOutputSchemas.mediaGetImport.parse({
			jobId: 'a824760e-ece1-4415-8838-ce2a7785ea6b',
			status: 'failed',
			message: 'Source video is unavailable.',
			code: 'VIDEO_UNAVAILABLE',
			documentationUrl: 'https://www.importly.io/docs/errors/media-unavailable',
			startedAt: '2026-11-16T14:36:05.491+00:00',
			completedAt: '2026-11-16T14:36:20.102+00:00',
			retryable: false,
		});
		expect(parsed.status).toBe('failed');
		expect(parsed.code).toBe('VIDEO_UNAVAILABLE');
		expect(parsed.retryable).toBe(false);
	});

	it('keeps fields Importly adds later (loose objects)', () => {
		const parsed = ImportlyEndpointOutputSchemas.accountBalance.parse({
			balance: 1,
			currency: 'USD',
			somethingNew: true,
		});
		expect(parsed).toHaveProperty('somethingNew', true);
	});

	it('rejects a job with an unknown status', () => {
		expect(() =>
			ImportlyEndpointOutputSchemas.metadataGet.parse({
				jobId: 'x',
				status: 'paused',
			}),
		).toThrow();
	});
});

describe('Importly database schema', () => {
	it('declares one entity per job kind plus balances', () => {
		expect(Object.keys(ImportlySchema.entities).sort()).toEqual([
			'balances',
			'basicMetadata',
			'collections',
			'imports',
			'metadata',
			'transcripts',
		]);
	});
});
