import { lines } from './events';
import { answer, api, failure, sent } from './mock';

const TASK = 'task_8f3c1a5d2b7e4c9a8d6f0e1b3a5c7d9e';
const run = {
	object: 'task_run',
	id: 'run_2w7k4q9m1x5c',
	task_id: TASK,
	index: 1,
	status: 'completed',
	stop_reason: 'end_turn',
	error: null,
	warnings: [],
	output: { text: 'Three targets stand out [1]', artifacts: [], citations: [] },
};
/** One event as SciSpace sends it. */
const event = (
	seq: number,
	method: string,
	data: object,
	namespace: string[] = [],
) =>
	`event: ${method}\nid: ${seq}\ndata: ${JSON.stringify({
		type: 'event',
		seq,
		method,
		params: { namespace, timestamp: 1_793_079_117_125 + seq, data },
	})}\n\n`;
const wrote = (seq: number, text: string, namespace?: string[]) =>
	event(
		seq,
		'messages',
		{
			event: 'content-block-finish',
			index: 0,
			content: { type: 'text', text },
		},
		namespace,
	);
const started = event(1, 'lifecycle', {
	event: 'running',
	run: { ...run, status: 'running' },
});
const ended = (seq: number) =>
	event(seq, 'lifecycle', { event: 'completed', run });

/** A stream that sends these pieces and then closes, breaks or stays open. */
function stream(
	pieces: (string | Uint8Array)[],
	end: 'close' | 'break' | 'open',
) {
	const encoder = new TextEncoder();
	const state = { cancelled: false };
	const queue = [...pieces];
	const body = new ReadableStream<Uint8Array>({
		pull(controller) {
			const piece = queue.shift();
			if (piece !== undefined)
				controller.enqueue(
					typeof piece === 'string' ? encoder.encode(piece) : piece,
				);
			else if (end === 'close') controller.close();
			else if (end === 'break') controller.error(new Error('private'));
			// Left open, the next piece never comes.
			else return new Promise(() => undefined);
		},
		cancel() {
			state.cancelled = true;
		},
	});
	answer(
		new Response(body, { headers: { 'Content-Type': 'text/event-stream' } }),
	);
	return state;
}

it('tells what the agent does and leaves out the pieces', async () => {
	stream(
		[
			'retry: 3000\n\n',
			started,
			event(2, 'messages', { event: 'message-start', role: 'ai', id: 'a' }),
			event(3, 'messages', {
				event: 'content-block-delta',
				index: 0,
				delta: { type: 'text-delta', text: 'I start' },
			}),
			wrote(4, 'I start with recent papers.'.repeat(30)),
			event(5, 'messages', {
				event: 'content-block-finish',
				index: 1,
				content: { type: 'reasoning', reasoning: 'hm' },
			}),
			': ping\n\n',
			event(6, 'tools', {
				event: 'tool-started',
				tool_call_id: 't',
				tool_name: 'execute',
				input: { command: 'python3 search.py', description: 'Search papers' },
			}),
			event(7, 'tools', {
				event: 'tool-finished',
				tool_call_id: 't',
				output: { name: 'execute', content: 'x'.repeat(600) },
			}),
			wrote(8, 'the same result again', ['tools:t']),
			event(9, 'tools', {
				event: 'tool-started',
				tool_name: 'load_skill',
				input: { skill_name: 'paper-search' },
			}),
			event(10, 'tools', {
				event: 'tool-error',
				tool_call_id: 't2',
				message: 'no such skill',
			}),
			event(11, 'lifecycle', { event: 'started', graph_name: 'reader' }, [
				'tools:s',
			]),
			event(12, 'lifecycle', { event: 'completed', graph_name: 'reader' }, [
				'tools:s',
			]),
			event(13, 'lifecycle', { event: 'failed', error: 'too long' }, [
				'tools:s2',
			]),
			event(14, 'something', { event: 'new' }),
			ended(15),
		],
		'close',
	);
	const seen = await api.tasks.listEvents({ task_id: TASK });
	expect(seen).toMatchObject({ finished: true, last_event_id: 15, run });
	expect(
		seen.events.map(({ id, type, tool, text }) => [id, type, tool, text]),
	).toEqual([
		[
			4,
			'text',
			undefined,
			`${'I start with recent papers.'.repeat(30).slice(0, 500)}…`,
		],
		[6, 'tool_started', 'execute', 'Search papers'],
		[7, 'tool_finished', 'execute', `${'x'.repeat(500)}…`],
		[9, 'tool_started', 'load_skill', '{"skill_name":"paper-search"}'],
		[10, 'tool_failed', undefined, 'no such skill'],
		[11, 'subagent_started', undefined, 'reader'],
		[12, 'subagent_finished', undefined, 'reader'],
		[13, 'subagent_failed', undefined, 'too long'],
	]);
	expect(seen.events[0]!.at).toBe('2026-10-27T05:31:57.129Z');
	expect(sent[0]!.url).toBe(`https://api.scispace.com/v1/tasks/${TASK}/events`);
	expect(sent[0]!.headers.get('Last-Event-ID')).toBeNull();
	expect(sent[0]!.headers.get('Accept')).toBe('text/event-stream');
});

it('goes on from the last event, and stops listening when the wait is over', async () => {
	const half = wrote(9, 'not whole yet');
	const state = stream(
		[wrote(8, 'More.'), half.slice(0, half.length - 9)],
		'open',
	);
	const before = Date.now();
	expect(
		await api.tasks.listEvents({
			task_id: TASK,
			last_event_id: 7,
			wait_seconds: 1,
		}),
	).toMatchObject({
		events: [{ id: 8, text: 'More.' }],
		// Event 9 comes whole the next time.
		last_event_id: 8,
		finished: false,
	});
	expect(Date.now() - before).toBeLessThan(5000);
	expect(sent[0]!.headers.get('Last-Event-ID')).toBe('7');
	expect(state.cancelled).toBe(true);
});

it('reads letters and events that arrive in halves', async () => {
	const bytes = new TextEncoder().encode(
		started + wrote(2, 'β-blockers') + ended(3),
	);
	stream(
		Array.from({ length: Math.ceil(bytes.length / 7) }, (_, i) =>
			bytes.slice(i * 7, i * 7 + 7),
		),
		'close',
	);
	expect(await api.tasks.listEvents({ task_id: TASK })).toMatchObject({
		events: [{ text: 'β-blockers' }],
		finished: true,
	});
});

it('does not wait longer for a slow answer than it was told', async () => {
	answer(
		(request) =>
			// Like the real thing, it never answers a request that was given up.
			new Promise((_, reject) =>
				request.signal.addEventListener('abort', () =>
					reject(new Error('given up')),
				),
			),
	);
	const before = Date.now();
	expect(
		await api.tasks.listEvents({
			task_id: TASK,
			last_event_id: 7,
			wait_seconds: 1,
		}),
	).toEqual({ events: [], last_event_id: 7, finished: false });
	expect(Date.now() - before).toBeLessThan(5000);
});

it('reads a huge event in small pieces, also when it is the last one', async () => {
	const pieces = (text: string) =>
		Array.from({ length: Math.ceil(text.length / 16_384) }, (_, i) =>
			text.slice(i * 16_384, (i + 1) * 16_384),
		);
	stream(
		[
			...pieces(wrote(1, 'x'.repeat(4_000_000))),
			...pieces(
				event(2, 'lifecycle', {
					event: 'completed',
					run: { ...run, output: { text: 'y'.repeat(17_000_000) } },
				}),
			),
		],
		'close',
	);
	const seen = await api.tasks.listEvents({ task_id: TASK, wait_seconds: 20 });
	expect(seen.events.map(({ id }) => id)).toEqual([1]);
	expect(seen).toMatchObject({ last_event_id: 2, finished: true });
	expect(seen.run?.output?.text).toHaveLength(17_000_000);
});

it('drops a line without an end, and goes on with the next one', () => {
	const cut = lines(10);
	expect(cut('one\ntwo')).toEqual(['one']);
	expect(cut('2\n')).toEqual(['two2']);
	expect(cut('123456')).toEqual([]);
	expect(cut('789012')).toEqual([]);
	expect(cut('345\nthree\n')).toEqual(['', 'three']);
});

it('gives at most 100 events at a time', async () => {
	stream(
		[Array.from({ length: 130 }, (_, i) => wrote(i + 1, 'a')).join('')],
		'close',
	);
	const seen = await api.tasks.listEvents({ task_id: TASK });
	expect(seen.events).toHaveLength(100);
	expect(seen).toMatchObject({ last_event_id: 100, finished: false });
});

it('keeps what it has when the connection breaks', async () => {
	stream([started, wrote(2, 'One.')], 'break');
	expect(await api.tasks.listEvents({ task_id: TASK })).toMatchObject({
		events: [{ text: 'One.' }],
		last_event_id: 2,
		finished: false,
	});
	stream([], 'break');
	await expect(
		api.tasks.listEvents({ task_id: TASK, last_event_id: 2 }),
	).rejects.toMatchObject({
		status: 502,
		message: expect.not.stringContaining('private'),
	});
});

it('knows a run that has ended, and one whose events are gone', async () => {
	answer(
		new Response(null, { status: 204 }),
		failure(410, 'events_expired', 'Last-Event-ID'),
	);
	const args = { task_id: TASK, last_event_id: 15 };
	expect(await api.tasks.listEvents(args)).toEqual({
		events: [],
		last_event_id: 15,
		finished: true,
	});
	await expect(api.tasks.listEvents(args)).rejects.toMatchObject({
		status: 410,
		message: expect.stringContaining('tasks.get'),
	});
});
