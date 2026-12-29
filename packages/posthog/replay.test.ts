import { gzipSync } from 'node:zlib';
import { packPostHogCredentials, resetPostHogClientCache } from './client';

jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn(async () => null),
}));

import {
	sessionRecordingsList,
	sessionRecordingsSnapshots,
	sessionRecordingsSummaries,
	sessionRecordingsSummarize,
	sessionRecordingsTimeline,
} from './endpoints/recordings';
import { ReplayTimeline, readReplayPart } from './replay';

// The endpoints only read `ctx.key`; the rest of the context is stubbed.
const ctx = {
	key: packPostHogCredentials({
		key: 'phx_test',
		projectId: '5',
		host: 'https://us.posthog.com',
	}),
} as never;

const START = Date.parse('2026-12-26T23:32:00.000Z');
const TAB = 'tab-a';

let nextId = 1;
beforeEach(() => {
	nextId = 1;
	resetPostHogClientCache();
});
afterEach(() => jest.restoreAllMocks());

type TestNode = {
	id: number;
	type: number;
	tagName?: string;
	attributes?: Record<string, string>;
	textContent?: string;
	childNodes?: TestNode[];
};
const el = (
	tagName: string,
	attributes: Record<string, string> = {},
	...childNodes: TestNode[]
): TestNode => ({ id: nextId++, type: 2, tagName, attributes, childNodes });
const text = (textContent: string): TestNode => ({
	id: nextId++,
	type: 3,
	textContent,
});

/** PostHog's packing: gzipped bytes, one character per byte. */
const pack = (value: unknown) =>
	gzipSync(JSON.stringify(value)).toString('latin1');
const line = (event: object, tab = TAB) => JSON.stringify([tab, event]);
const at = (seconds: number) => START + seconds * 1000;

function timelineOf(events: object[]) {
	const timeline = new ReplayTimeline(START);
	for (const event of events) timeline.add(TAB, event as never);
	return timeline;
}

function mockPostHog(answer: (url: URL) => Response) {
	const urls: URL[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		const url = new URL(String(input));
		urls.push(url);
		return answer(url);
	});
	return urls;
}
const json = (body: unknown) =>
	new Response(JSON.stringify(body), {
		headers: { 'Content-Type': 'application/json' },
	});
// The content type PostHog sends; it starts with "application/json", and must
// still be read line by line.
const jsonl = (lines: string[]) =>
	new Response(Buffer.from(lines.join('\n')), {
		headers: { 'Content-Type': 'application/jsonl' },
	});

describe('readReplayPart', () => {
	it('unpacks a packed snapshot and packed fields of a change', () => {
		const snapshot = { node: el('html', {}, el('body', {}, text('héllo'))) };
		const part = readReplayPart(
			Buffer.from(
				[
					line({ type: 2, timestamp: 1, cv: '2024-10', data: pack(snapshot) }),
					line({
						type: 3,
						timestamp: 2,
						cv: '2024-10',
						data: { source: 0, adds: pack([{ parentId: 1 }]), removes: [] },
					}),
					'',
				].join('\n'),
			),
		);
		expect(part.skipped).toBe(0);
		expect(part.events[0]).toEqual({
			window_id: TAB,
			event: { type: 2, timestamp: 1, data: snapshot },
		});
		expect(part.events[1]?.event.data).toEqual({
			source: 0,
			adds: [{ parentId: 1 }],
			removes: [],
		});
	});

	it('counts what it cannot read instead of dropping it in silence', () => {
		const part = readReplayPart(
			Buffer.from(
				[
					'not json',
					// No timestamp, no tab, and no event.
					line({ type: 4, data: { href: 'https://a.test/' } }),
					JSON.stringify([null, { type: 4, timestamp: 1 }]),
					JSON.stringify([TAB]),
					line({
						type: 2,
						timestamp: 1,
						cv: '2024-10',
						data: '\u001f\u008bbroken',
					}),
					line({ type: 4, timestamp: 2, data: { href: 'https://a.test/' } }),
				].join('\n'),
			),
		);
		expect(part.skipped).toBe(5);
		expect(part.events).toHaveLength(1);
	});
});

describe('ReplayTimeline', () => {
	it('names a click by the button around it', () => {
		const icon = el('svg');
		const page = el(
			'html',
			{},
			el('head', {}, el('style', {}, text('.a{}'))),
			el('body', {}, el('button', {}, icon, text('Sign in  to WHOOP'))),
		);
		const { steps } = timelineOf([
			{ type: 4, timestamp: at(1), data: { href: 'https://a.test/me' } },
			{ type: 2, timestamp: at(1), data: { node: page } },
			{
				type: 3,
				timestamp: at(15.13),
				data: { source: 2, type: 2, id: icon.id, x: 1351.4, y: 353 },
			},
		]);
		expect(steps).toEqual([
			expect.objectContaining({ type: 'page', text: 'https://a.test/me' }),
			expect.objectContaining({ type: 'screen', text: 'Sign in to WHOOP' }),
			{
				at: '2026-12-26T23:32:15.130Z',
				seconds: 15.1,
				tab: 1,
				type: 'click',
				text: 'Sign in to WHOOP',
				element: 'button',
				x: 1351,
				y: 353,
			},
		]);
	});

	it('reads added text once, in page order', () => {
		const body = el('body');
		const card = el('div');
		const last = text('WHOOP');
		const first = text('Connect');
		const { steps } = timelineOf([
			{ type: 2, timestamp: at(0), data: { node: el('html', {}, body) } },
			{
				type: 3,
				timestamp: at(1),
				data: {
					source: 0,
					// rrweb sends the last child first and points the others at it.
					adds: [
						{ parentId: body.id, nextId: null, node: card },
						{ parentId: card.id, nextId: null, node: last },
						{ parentId: card.id, nextId: last.id, node: first },
					],
				},
			},
		]);
		expect(steps.map((step) => step.text)).toEqual(['Connect WHOOP']);
	});

	it("keeps an extension panel apart from the page's text and reports it", () => {
		const html = el('html', {}, el('head'), el('body', {}, text('Our page')));
		const { steps, foreignElements } = timelineOf([
			{ type: 2, timestamp: at(0), data: { node: html } },
			{
				type: 3,
				timestamp: at(1),
				data: {
					source: 0,
					adds: [
						{
							parentId: html.id,
							nextId: null,
							node: el('div', { id: 'panel' }, text('Upgrade Now')),
						},
					],
				},
			},
		]);
		expect(steps.map(({ text, element }) => [text, element])).toEqual([
			['Our page', undefined],
			['Upgrade Now', 'div#panel'],
		]);
		expect([...foreignElements]).toEqual(['div#panel']);
	});

	it("names a click in the site's own overlay outside <body>", () => {
		const close = el('button', {}, text('Close'));
		const { steps } = timelineOf([
			{
				type: 2,
				timestamp: at(0),
				data: {
					node: el('html', {}, el('body'), el('div', { class: 'menu' }, close)),
				},
			},
			{ type: 3, timestamp: at(1), data: { source: 2, type: 2, id: close.id } },
		]);
		expect(steps.at(-1)).toMatchObject({ type: 'click', text: 'Close' });
	});

	it('counts page changes that no snapshot came before', () => {
		const timeline = timelineOf([
			{
				type: 3,
				timestamp: at(1),
				data: { source: 0, texts: [{ id: 5, value: 'Connected' }] },
			},
		]);
		expect(timeline.steps).toEqual([]);
		expect(timeline.unreadChanges).toBe(1);
	});

	it('keeps typing in one field as one step', () => {
		const field = el('input', { placeholder: 'you@example.com' });
		const type = (seconds: number, value: string) => ({
			type: 3,
			timestamp: at(seconds),
			data: { source: 5, id: field.id, text: value },
		});
		const { steps } = timelineOf([
			{
				type: 2,
				timestamp: at(0),
				data: { node: el('html', {}, el('body', {}, field)) },
			},
			type(1, '*'),
			type(2, '**'),
			type(3, '***'),
		]);
		expect(steps).toEqual([
			expect.objectContaining({
				type: 'input',
				// When the text shown was complete.
				seconds: 3,
				text: '***',
				element: 'input: you@example.com',
			}),
		]);
	});

	it('leaves out a click position that is not complete', () => {
		const go = el('button', {}, text('Go'));
		const page = el('html', {}, el('body', {}, go));
		const { steps } = timelineOf([
			{ type: 2, timestamp: at(0), data: { node: page } },
			{
				type: 3,
				timestamp: at(1),
				data: { source: 2, type: 2, id: go.id, x: 10 },
			},
		]);
		expect(steps.at(-1)).toEqual({
			at: '2026-12-26T23:32:01.000Z',
			seconds: 1,
			tab: 1,
			type: 'click',
			text: 'Go',
			element: 'button',
		});
	});

	it('cannot be made to loop by a node inside itself', () => {
		const body = el('body', {}, text('Our page'));
		const html = el('html', {}, body);
		// Damaged: a child with its parent's id, in a snapshot and in a change.
		body.childNodes!.push({ ...el('p'), id: body.id });
		const timeline = timelineOf([
			{ type: 2, timestamp: at(0), data: { node: html } },
			{
				type: 3,
				timestamp: at(1),
				data: {
					source: 0,
					adds: [{ parentId: html.id, nextId: null, node: { ...html } }],
				},
			},
			{ type: 3, timestamp: at(2), data: { source: 2, type: 2, id: body.id } },
		]);
		expect(timeline.steps.at(-1)?.type).toBe('click');
		// Once for the snapshot that lost its body, once for the change.
		expect(timeline.unreadChanges).toBe(2);
	});

	it('places a node that is listed before its parent', () => {
		const body = el('body');
		const card = el('div');
		const label = text('Connected');
		const timeline = timelineOf([
			{ type: 2, timestamp: at(0), data: { node: el('html', {}, body) } },
			{
				type: 3,
				timestamp: at(1),
				data: {
					source: 0,
					adds: [
						{ parentId: card.id, nextId: null, node: label },
						{ parentId: body.id, nextId: null, node: card },
					],
				},
			},
		]);
		expect(timeline.steps.map((step) => step.text)).toEqual(['Connected']);
		expect(timeline.unreadChanges).toBe(0);
	});

	it('goes on after a text node that holds no text', () => {
		const body = el('body');
		const broken = { ...text(''), textContent: {} };
		const { steps } = timelineOf([
			{ type: 2, timestamp: at(0), data: { node: el('html', {}, body) } },
			{
				type: 3,
				timestamp: at(1),
				data: {
					source: 0,
					adds: [{ parentId: body.id, nextId: null, node: broken }],
				},
			},
			{
				type: 2,
				timestamp: at(2),
				data: { node: el('html', {}, el('body', {}, text('Next page'))) },
			},
		]);
		expect(steps.map((step) => step.text)).toEqual(['Next page']);
	});

	it('drops a number it cannot use, not the step', () => {
		const { steps } = timelineOf([
			{
				type: 6,
				timestamp: at(1),
				data: {
					plugin: 'rrweb/network@1',
					payload: {
						requests: [
							{ name: '/broken', responseStatus: 500, duration: 'abc' },
							{ name: '/ok', responseStatus: 200, duration: 'abc' },
						],
					},
				},
			},
		]);
		expect(steps).toEqual([
			expect.objectContaining({ text: '/broken', status: 500, ms: 0 }),
		]);
	});

	it('keeps typing that goes on after the part before was read quietly', () => {
		const field = el('input', { name: 'email' });
		const timeline = new ReplayTimeline(START);
		const type = (seconds: number, value: string) =>
			({
				type: 3,
				timestamp: at(seconds),
				data: { source: 5, id: field.id, text: value },
			}) as never;
		timeline.add(
			TAB,
			{
				type: 2,
				timestamp: at(0),
				data: { node: el('html', {}, el('body', {}, field)) },
			} as never,
			true,
		);
		timeline.add(TAB, type(1, '*'), true);
		timeline.add(TAB, type(2, '**'));
		timeline.add(TAB, type(3, '***'));
		expect(timeline.steps).toEqual([
			expect.objectContaining({ type: 'input', seconds: 3, text: '***' }),
		]);
	});

	it('reports failed and slow requests, console errors and tab switches', () => {
		const request = (name: string, status: number, duration: number) => ({
			name,
			responseStatus: status,
			duration,
			timestamp: at(2),
		});
		const { steps } = timelineOf([
			{
				type: 6,
				timestamp: at(9),
				data: {
					plugin: 'rrweb/network@1',
					payload: {
						requests: [
							request('/ok', 200, 80),
							request('/broken', 500, 80),
							request('/slow', 200, 4595),
						],
					},
				},
			},
			{
				type: 6,
				timestamp: at(3),
				data: {
					plugin: 'rrweb/console@1',
					payload: { level: 'error', payload: ['Boom'] },
				},
			},
			{ type: 5, timestamp: at(4), data: { tag: 'window hidden' } },
		]);
		expect(steps.map(({ type, text, status }) => [type, text, status])).toEqual(
			[
				['request_failed', '/broken', 500],
				['request_slow', '/slow', 200],
				['console', 'error: Boom', undefined],
				['tab_hidden', undefined, undefined],
			],
		);
	});
});

describe('sessionRecordings.timeline', () => {
	const sources = (count: number, source = 'blob_v2') =>
		Array.from({ length: count }, (_, key) => ({
			source,
			blob_key: String(key),
			start_timestamp: new Date(at(key)).toISOString(),
		}));
	const pagePerPart = (url: URL) => {
		const first = Number(url.searchParams.get('start_blob_key'));
		const last = Number(url.searchParams.get('end_blob_key'));
		return jsonl(
			Array.from({ length: last - first + 1 }, (_, i) =>
				line({
					type: 4,
					timestamp: at(first + i),
					data: { href: `https://a.test/${first + i}` },
				}),
			),
		);
	};

	it('reads every part, in ranges PostHog accepts', async () => {
		const urls = mockPostHog((url) =>
			url.searchParams.has('blob_v2')
				? json({ sources: sources(10) })
				: pagePerPart(url),
		);
		const result = await sessionRecordingsTimeline(ctx, { id: 'r1' });
		expect(
			urls
				.slice(1)
				.map((url) => [
					url.searchParams.get('start_blob_key'),
					url.searchParams.get('end_blob_key'),
				]),
		).toEqual([
			['0', '7'],
			['8', '9'],
		]);
		expect(result.steps).toHaveLength(10);
		expect(result.next_blob_key).toBeNull();
	});

	it('stops at max_steps and says where to go on', async () => {
		mockPostHog((url) =>
			url.searchParams.has('blob_v2')
				? json({ sources: sources(10) })
				: pagePerPart(url),
		);
		const first = await sessionRecordingsTimeline(ctx, {
			id: 'r1',
			max_steps: 5,
		});
		expect(first.next_blob_key).toBe(8);
		const rest = await sessionRecordingsTimeline(ctx, {
			id: 'r1',
			start_blob_key: 8,
		});
		expect(rest.steps.map((step) => step.text)).toEqual([
			'https://a.test/8',
			'https://a.test/9',
		]);
		expect(rest.next_blob_key).toBeNull();
	});

	it('reads the page a later piece starts in the middle of', async () => {
		const status = text('Not connected');
		const button = el('button', {}, text('Sign in to WHOOP'));
		const lines: Record<number, string[]> = {
			// The tab's page, 11 parts before the piece that is asked for.
			1: [
				line({
					type: 4,
					timestamp: at(1),
					data: { href: 'https://a.test/me' },
				}),
				line({
					type: 2,
					timestamp: at(1),
					data: {
						node: el('html', {}, el('body', {}, el('p', {}, status), button)),
					},
				}),
			],
			12: [
				line({
					type: 3,
					timestamp: at(12),
					data: { source: 0, texts: [{ id: status.id, value: 'Connected' }] },
				}),
				line({
					type: 3,
					timestamp: at(13),
					data: { source: 2, type: 2, id: button.id },
				}),
			],
		};
		const urls = mockPostHog((url) => {
			if (url.searchParams.has('blob_v2'))
				return json({ sources: sources(13) });
			const [first, last] = ['start_blob_key', 'end_blob_key'].map((key) =>
				Number(url.searchParams.get(key)),
			) as [number, number];
			return jsonl(
				Object.entries(lines)
					.filter(([key]) => Number(key) >= first && Number(key) <= last)
					.flatMap(([, part]) => part),
			);
		});
		const result = await sessionRecordingsTimeline(ctx, {
			id: 'r1',
			start_blob_key: 12,
		});
		// Only what happened in the piece itself, read with the page it needs.
		expect(result.steps.map(({ type, text }) => [type, text])).toEqual([
			['screen', 'Connected'],
			['click', 'Sign in to WHOOP'],
		]);
		expect(result.skipped_events).toBe(0);
		expect(
			urls.slice(1).map((url) => url.searchParams.get('start_blob_key')),
		).toEqual(['12', '4', '0']);
	});

	it('counts a damaged earlier event once, however often it is read', async () => {
		const change = (tab: string) =>
			line(
				{
					type: 3,
					timestamp: at(9),
					data: { source: 0, texts: [{ id: 5, value: tab }] },
				},
				tab,
			);
		mockPostHog((url) => {
			if (url.searchParams.has('blob_v2'))
				return json({ sources: sources(24) });
			const first = Number(url.searchParams.get('start_blob_key'));
			// Two tabs, met in different ranges, both with their page in part 0.
			const page = (tab: string) =>
				line(
					{
						type: 2,
						timestamp: at(0),
						data: { node: el('html', {}, el('body')) },
					},
					tab,
				);
			if (first === 0) return jsonl([page('a'), page('b'), 'not json']);
			return jsonl([change(first === 8 ? 'a' : 'b')]);
		});
		const result = await sessionRecordingsTimeline(ctx, {
			id: 'r1',
			start_blob_key: 8,
		});
		expect(result.skipped_events).toBe(1);
	});

	it('counts a damaged earlier snapshot once', async () => {
		const urls = mockPostHog((url) => {
			if (url.searchParams.has('blob_v2'))
				return json({ sources: sources(24) });
			return Number(url.searchParams.get('start_blob_key')) === 0
				? jsonl([line({ type: 2, timestamp: at(0), data: { node: {} } })])
				: jsonl([
						line({ type: 3, timestamp: at(9), data: { source: 0, texts: [] } }),
					]);
		});
		const result = await sessionRecordingsTimeline(ctx, {
			id: 'r1',
			start_blob_key: 8,
		});
		// The snapshot, and the two changes that needed it.
		expect(result.skipped_events).toBe(3);
		expect(
			urls.slice(1).map((url) => url.searchParams.get('start_blob_key')),
		).toEqual(['8', '0', '16']);
	});

	it('looks back over 48 parts at most, however many tabs need a page', async () => {
		const urls = mockPostHog((url) => {
			if (url.searchParams.has('blob_v2'))
				return json({ sources: sources(144) });
			const first = Number(url.searchParams.get('start_blob_key'));
			return first < 96
				? jsonl([])
				: jsonl([
						line(
							{ type: 3, timestamp: at(first), data: { source: 0, texts: [] } },
							`tab-${first}`,
						),
					]);
		});
		await sessionRecordingsTimeline(ctx, { id: 'r1', start_blob_key: 96 });
		const starts = urls
			.slice(1)
			.map((url) => Number(url.searchParams.get('start_blob_key')));
		expect(starts.filter((key) => key < 96)).toHaveLength(6);
		expect(starts.filter((key) => key >= 96)).toHaveLength(6);
	});

	it('looks back for a page once, not again for every range', async () => {
		const change = (key: number) =>
			line({
				type: 3,
				timestamp: at(key),
				data: { source: 0, texts: [{ id: 5, value: `v${key}` }] },
			});
		const urls = mockPostHog((url) =>
			url.searchParams.has('blob_v2')
				? json({ sources: sources(32) })
				: jsonl([change(Number(url.searchParams.get('start_blob_key')))]),
		);
		const result = await sessionRecordingsTimeline(ctx, {
			id: 'r1',
			start_blob_key: 16,
		});
		expect(
			urls.slice(1).map((url) => url.searchParams.get('start_blob_key')),
		).toEqual(['16', '8', '0', '24']);
		expect(result.steps).toEqual([]);
		expect(result.skipped_events).toBe(2);
	});

	it('orders steps by their exact time', async () => {
		mockPostHog((url) =>
			url.searchParams.has('blob_v2')
				? json({ sources: sources(1) })
				: jsonl([
						line({
							type: 5,
							timestamp: at(1.049),
							data: { tag: 'window hidden' },
						}),
						line(
							{
								type: 5,
								timestamp: at(1.001),
								data: { tag: 'window visible' },
							},
							'tab-b',
						),
					]),
		);
		const { steps } = await sessionRecordingsTimeline(ctx, { id: 'r1' });
		expect(steps.map((step) => [step.seconds, step.type])).toEqual([
			[1, 'tab_visible'],
			[1, 'tab_hidden'],
		]);
	});

	it('goes on past an event it cannot follow', async () => {
		mockPostHog((url) =>
			url.searchParams.has('blob_v2')
				? json({ sources: sources(1) })
				: jsonl([
						line({ type: 2, timestamp: at(0), data: { node: el('html') } }),
						line({ type: 3, timestamp: at(1), data: { source: 0, adds: 5 } }),
						line({ type: 4, timestamp: at(1), data: { href: 42 } }),
						line({ type: 2, timestamp: at(1), data: {} }),
						line({ type: 4, timestamp: at(1) }),
						line({ type: 2, timestamp: at(1), data: null }),
						line({ type: 5, timestamp: at(2), data: { tag: 'window hidden' } }),
					]),
		);
		const result = await sessionRecordingsTimeline(ctx, { id: 'r1' });
		expect(result.steps.map((step) => step.type)).toEqual(['tab_hidden']);
		expect(result.skipped_events).toBe(5);
	});

	describe("at PostHog's limit", () => {
		const limited = () =>
			new Response(
				JSON.stringify({ detail: 'Expected available in 427 seconds.' }),
				{
					status: 429,
					headers: { 'Content-Type': 'application/json', 'Retry-After': '427' },
				},
			);

		it('says how long to wait instead of waiting', async () => {
			const urls = mockPostHog(limited);
			await expect(
				sessionRecordingsTimeline(ctx, { id: 'r1' }),
			).rejects.toMatchObject({
				status: 429,
				message: expect.stringContaining('available in 427 seconds'),
			});
			expect(urls).toHaveLength(1);
		});

		it('does not wait to look up the project of a sign-in either', async () => {
			const urls = mockPostHog(limited);
			const signedIn = {
				key: packPostHogCredentials({
					key: 'pha_test',
					host: 'https://us.posthog.com',
				}),
			} as never;
			await expect(
				sessionRecordingsTimeline(signedIn, { id: 'r1' }),
			).rejects.toMatchObject({ status: 429 });
			expect(urls.map((url) => url.pathname)).toEqual(['/api/users/@me/']);
		});

		it('returns what it has read, and where to go on', async () => {
			mockPostHog((url) => {
				if (url.searchParams.has('blob_v2'))
					return json({ sources: sources(10) });
				return url.searchParams.get('start_blob_key') === '0'
					? pagePerPart(url)
					: limited();
			});
			const result = await sessionRecordingsTimeline(ctx, { id: 'r1' });
			expect(result.steps).toHaveLength(8);
			expect(result.next_blob_key).toBe(8);
		});
	});

	it('says so when the recording is stored in a form it cannot read', async () => {
		mockPostHog(() => json({ sources: sources(1, 'blob_v2_lts') }));
		await expect(sessionRecordingsTimeline(ctx, { id: 'r1' })).rejects.toThrow(
			'blob_v2_lts',
		);
	});
});

describe('sessionRecordings.snapshots', () => {
	it('returns unpacked events for a range', async () => {
		mockPostHog(() =>
			jsonl([
				line({ type: 4, timestamp: 1, data: { href: 'https://a.test/' } }),
			]),
		);
		expect(
			await sessionRecordingsSnapshots(ctx, { id: 'r1', start_blob_key: 3 }),
		).toEqual({
			events: [
				{
					window_id: TAB,
					event: { type: 4, timestamp: 1, data: { href: 'https://a.test/' } },
				},
			],
			skipped_events: 0,
		});
	});

	it('refuses a range PostHog would refuse', async () => {
		const urls = mockPostHog(() => json({}));
		await expect(
			sessionRecordingsSnapshots(ctx, {
				id: 'r1',
				start_blob_key: 0,
				end_blob_key: 20,
			}),
		).rejects.toThrow('at most 20 parts');
		expect(urls).toHaveLength(0);
	});
});

describe('sessionRecordings.list', () => {
	it('sends lists as JSON text', async () => {
		const urls = mockPostHog(() => json({ results: [] }));
		await sessionRecordingsList(ctx, { session_ids: ['a', 'b'], limit: 2 });
		expect(urls[0]?.searchParams.get('session_ids')).toBe('["a","b"]');
		expect(urls[0]?.searchParams.get('limit')).toBe('2');
	});

	it('refuses a filter it does not know instead of listing everything', async () => {
		const urls = mockPostHog(() => json({ results: [] }));
		await expect(
			sessionRecordingsList(ctx, { session_id: 'a' } as never),
		).rejects.toThrow('session_id');
		expect(urls).toHaveLength(0);
	});
});

describe('sessionRecordings.summarize', () => {
	it("is sent once, also at PostHog's limit", async () => {
		const urls = mockPostHog(
			() =>
				new Response('{}', {
					status: 429,
					headers: { 'Content-Type': 'application/json', 'Retry-After': '1' },
				}),
		);
		await expect(
			sessionRecordingsSummarize(ctx, { id: 'r1' }),
		).rejects.toMatchObject({ status: 429 });
		expect(urls).toHaveLength(1);
	});
});

describe('sessionRecordings.summaries', () => {
	it('reads one scan when its id is given', async () => {
		const urls = mockPostHog(() => json({ results: [] }));
		await sessionRecordingsSummaries(ctx, { id: 'r1', scan_id: 's1' });
		expect(urls[0]?.pathname).toBe(
			'/api/projects/5/vision/scanners/s1/observations/',
		);
		expect(urls[0]?.searchParams.get('session_id')).toBe('r1');
	});
});
