import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import anyapi from '../plugin-catalogs/anyapi.mjs';
import apify from '../plugin-catalogs/apify.mjs';
import fal from '../plugin-catalogs/fal.mjs';
import replicate from '../plugin-catalogs/replicate.mjs';
import {
	catalogPlugins,
	cleanEntries,
	readSnapshot,
	refreshCatalogs,
} from './plugin-catalogs.mjs';

const quiet = { log: () => {}, warn: () => {} };

/** A plugin-catalogs/ dir with one source per id (and a stray file); `load` hands back the source by name. */
function tree(sources, snapshots = {}) {
	const root = mkdtempSync(join(tmpdir(), 'plugin-catalogs-'));
	const dir = join(root, 'plugin-catalogs');
	mkdirSync(dir, { recursive: true });
	writeFileSync(join(dir, 'README.md'), '');
	for (const id of Object.keys(sources)) {
		writeFileSync(join(dir, `${id}.mjs`), '');
	}
	for (const [id, snap] of Object.entries(snapshots)) {
		writeFileSync(join(dir, `${id}.json`), JSON.stringify(snap));
	}
	const load = async (path) =>
		sources[path.split('/').at(-1).slice(0, -'.mjs'.length)];
	return { root, load };
}

const source = (entries, extra = {}) => ({
	via: 'run',
	hint: 'Run one.',
	read: async () => entries,
	...extra,
});

test('each .mjs in plugin-catalogs/ is a source, named by its plugin id', () => {
	const { root } = tree({ a: source([]), b: source([]) });
	assert.deepEqual(catalogPlugins(root), ['a', 'b']);
});

test('writes each snapshot, and a source that fails or lacks its key keeps the last one', async () => {
	const kept = {
		via: 'run',
		hint: 'old',
		entries: [{ args: { id: 'old' }, description: 'old' }],
	};
	const { root, load } = tree(
		{
			ok: source([{ args: { id: '1' }, description: 'one' }]),
			keyed: source([], {
				needs: 'KEY',
				read: async () => assert.fail('read without its key'),
			}),
			broken: source([], {
				read: async () => {
					throw new Error('HTTP 503');
				},
			}),
			empty: source([]),
		},
		{ keyed: kept, broken: kept, empty: kept },
	);
	const results = await refreshCatalogs({
		root,
		load,
		env: {},
		now: () => 'T',
		log: quiet,
	});
	assert.deepEqual(results, {
		broken: 'failed',
		empty: 'failed',
		keyed: 'skipped',
		ok: 'written',
	});
	assert.deepEqual(readSnapshot(root, 'ok'), {
		via: 'run',
		hint: 'Run one.',
		entries: [{ args: { id: '1' }, description: 'one' }],
		refreshedAt: 'T',
	});
	for (const id of ['keyed', 'broken', 'empty']) {
		assert.deepEqual(readSnapshot(root, id), kept, id);
	}
});

test('an unchanged listing leaves the file as it was, refreshedAt included', async () => {
	const entries = [
		{ args: { id: '1' }, description: 'one' },
		{ args: { id: '2' }, description: 'two' },
	];
	const { root, load } = tree(
		{ a: source(entries.toReversed()) },
		{ a: { via: 'run', hint: 'Run one.', entries, refreshedAt: 'before' } },
	);
	const path = join(root, 'plugin-catalogs', 'a.json');
	const before = readFileSync(path, 'utf8');
	assert.deepEqual(
		await refreshCatalogs({ root, load, now: () => 'after', log: quiet }),
		{ a: 'unchanged' },
	);
	assert.equal(readFileSync(path, 'utf8'), before);
});

test('--only limits the run to the plugins named', async () => {
	const { root, load } = tree({
		a: source([{ args: { id: '1' }, description: 'x' }]),
		b: source([]),
	});
	assert.deepEqual(
		await refreshCatalogs({ root, load, only: ['a'], log: quiet }),
		{ a: 'written' },
	);
});

test('invalid --only selections fail before contacting any provider', async () => {
	const { root, load } = tree({ a: source([]) });
	for (const only of [[], [''], ['a', 'unknown']]) {
		await assert.rejects(
			refreshCatalogs({ root, load, only, log: quiet }),
			/--only expects/,
		);
	}
});

test('entries keep args, a cut description and their own action, once each', () => {
	assert.deepEqual(
		cleanEntries([
			{ args: { id: '1' }, description: 'x'.repeat(300) },
			{ args: { id: '1' }, description: 'again' },
			{
				via: 'other',
				args: { id: '1' },
				description: 'same args, other action',
			},
			{ description: 'no args' },
		]),
		[
			{ args: { id: '1' }, description: 'x'.repeat(240) },
			{
				via: 'other',
				args: { id: '1' },
				description: 'same args, other action',
			},
		],
	);
});

test("each plugin's source reads its provider's catalog into entries with the args that pick them", async () => {
	const pages = {
		'https://api.getanyapi.com/catalog': {
			apis: [
				{
					slug: 'instagram.reel_transcript',
					name: 'Instagram Reel Transcript',
					description: 'Speech',
				},
				{ name: 'no slug' },
			],
		},
		'https://api.apify.com/v2/store?limit=1000&sortBy=popularity': {
			data: {
				items: [
					{
						username: 'clockworks',
						name: 'tiktok-scraper',
						title: 'TikTok Scraper',
						description: 'Scrape TikTok',
					},
				],
			},
		},
		'https://api.fal.ai/v1/models?limit=1000': {
			models: [
				{
					endpoint_id: 'fal-ai/veo3',
					metadata: {
						display_name: 'Veo 3',
						category: 'text-to-video',
						description: 'Video',
						status: 'active',
					},
				},
				{ endpoint_id: 'vendor/tts/ws' },
				{ endpoint_id: 'vendor/stt/realtime_voice' },
				{ endpoint_id: 'vendor/live', metadata: { tags: ['websocket'] } },
				{
					endpoint_id: 'vendor/voice',
					metadata: { description: 'Live over WebRTC' },
				},
				{ endpoint_id: 'fal-ai/old', metadata: { status: 'deprecated' } },
			],
			has_more: false,
		},
		'https://api.replicate.com/v1/collections': {
			results: [{ slug: 'audio', name: 'Audio' }],
			next: 'https://api.replicate.com/v1/collections?cursor=2',
		},
		'https://api.replicate.com/v1/collections/audio': {
			models: [
				{ owner: 'm1guelpf', name: 'whisper-subtitles', is_official: false },
			],
		},
		'https://api.replicate.com/v1/collections?cursor=2': {
			results: [{ slug: 'speech-to-text', name: 'Speech to text' }],
			next: null,
		},
		'https://api.replicate.com/v1/collections/speech-to-text': {
			models: [
				{
					owner: 'openai',
					name: 'whisper',
					is_official: true,
					description: 'Transcribe',
				},
				{
					owner: 'm1guelpf',
					name: 'whisper-subtitles',
					is_official: false,
					latest_version: { id: 'v1' },
					description: 'Subtitles',
				},
				{ owner: 'x', name: 'no-version', is_official: false },
			],
		},
	};
	const tools = {
		get: async (url, headers) => {
			if (new URL(url).origin === 'https://api.replicate.com')
				assert.equal(headers?.Authorization, 'Bearer t');
			return pages[url] ?? assert.fail(`unexpected ${url}`);
		},
		env: { REPLICATE_API_TOKEN: 't' },
		sleep: async () => {},
	};
	assert.deepEqual(await anyapi.read(tools), [
		{
			args: { sku: 'instagram.reel_transcript' },
			description: 'Instagram Reel Transcript: Speech',
		},
	]);
	assert.equal(apify.via, 'acts.runActorSyncGetDatasetItemsItems');
	assert.match(apify.hint, /body: actorInput/);
	assert.deepEqual(await apify.read(tools), [
		{
			args: { actorId: 'clockworks~tiktok-scraper' },
			description: 'TikTok Scraper: Scrape TikTok',
		},
	]);
	assert.match(fal.hint, /endpointIds: \[endpointId\]/);
	assert.deepEqual(await fal.read(tools), [
		{
			args: { endpointId: 'fal-ai/veo3' },
			description: 'Veo 3: text-to-video: Video',
		},
	]);
	assert.equal(replicate.needs, 'REPLICATE_API_TOKEN');
	assert.deepEqual(await replicate.read(tools), [
		{
			args: { owner: 'openai', name: 'whisper' },
			description: 'openai/whisper: Speech to text: Transcribe',
		},
		{
			via: 'predictions.create',
			args: { version: 'v1' },
			description: 'm1guelpf/whisper-subtitles: Speech to text: Subtitles',
		},
	]);
});

test('fal identifies realtime session suffixes in the final path segment', async () => {
	const session = [
		'ws',
		'realtime',
		'Realtime-Voice',
		'realtime_voice_v2',
		'realtime-a_b-c',
	];
	const queued = [
		'realtime-',
		'realtime-a--b',
		'realtime-voice.v2',
		'realtime/queue',
	];
	const entries = await fal.read({
		get: async () => ({
			models: [...session, ...queued].map((id) => ({
				endpoint_id: `vendor/${id}`,
			})),
		}),
	});
	assert.deepEqual(
		entries.map((entry) => entry.args.endpointId),
		queued.map((id) => `vendor/${id}`),
	);
});

test('Replicate rejects off-origin and repeated page links before another authenticated request', async () => {
	for (const next of [
		'https://example.com/v1/collections?page=2',
		'https://api.replicate.com/v1/collections',
	]) {
		let calls = 0;
		await assert.rejects(
			replicate.read({
				env: { REPLICATE_API_TOKEN: 'fixture' },
				get: async () => {
					assert.equal(++calls, 1);
					return { results: [], next };
				},
			}),
			/Invalid Replicate collections page/,
		);
	}
});

test('every committed snapshot names its own via and has entries with args', async () => {
	const root = join(import.meta.dirname, '..');
	for (const id of catalogPlugins(root)) {
		const snap = readSnapshot(root, id);
		assert.ok(
			snap,
			`plugin-catalogs/${id}.mjs has no ${id}.json: run pnpm refresh:plugin-catalogs`,
		);
		assert.ok(snap.entries.length > 0, id);
		const { default: reader } = await import(`../plugin-catalogs/${id}.mjs`);
		assert.equal(snap.via, reader.via, id);
		assert.equal(snap.hint, reader.hint, id);
		assert.deepEqual(snap.entries, cleanEntries(snap.entries), id);
		assert.ok(
			snap.entries.every((e) => e.args && typeof e.description === 'string'),
			id,
		);
	}
});
