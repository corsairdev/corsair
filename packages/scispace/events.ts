import type { Raw } from './client';
import { parse, refusal, send } from './client';

type Event = {
	id: number;
	at?: string;
	type:
		| 'text'
		| 'tool_started'
		| 'tool_finished'
		| 'tool_failed'
		| 'subagent_started'
		| 'subagent_finished'
		| 'subagent_failed';
	tool?: string;
	text?: string;
};

const LIMIT = 500;
const MOST = 100;
/** Anything as short text: a tool can be sent a whole program, and answer with a whole table. */
function short(value: Raw) {
	if (value === undefined || value === null) return undefined;
	const text = typeof value === 'string' ? value : JSON.stringify(value);
	return text.length > LIMIT ? `${text.slice(0, LIMIT)}…` : text;
}

/** What one event means, or nothing for the many that only carry a piece of something that comes whole later. */
function meaning(method: Raw, data: Raw, main: boolean) {
	const found = Object(data);
	const tool =
		typeof found.tool_name === 'string' ? found.tool_name : undefined;
	switch (`${method} ${found.event}`) {
		case 'messages content-block-finish': {
			// Below the main agent, a finished text is the result of a tool, which "tools" has as well.
			const { type, text } = Object(found.content);
			return main && type === 'text'
				? ({ type: 'text', text: short(text) } as const)
				: undefined;
		}
		case 'tools tool-started':
			return {
				type: 'tool_started',
				tool,
				text: short(Object(found.input).description ?? found.input),
			} as const;
		case 'tools tool-finished': {
			const { name, content } = Object(found.output);
			return {
				type: 'tool_finished',
				tool: typeof name === 'string' ? name : tool,
				text: short(content),
			} as const;
		}
		case 'tools tool-error':
			return { type: 'tool_failed', tool, text: short(found.message) } as const;
		case 'lifecycle started':
			return {
				type: 'subagent_started',
				text: short(found.graph_name),
			} as const;
		case 'lifecycle completed':
			return {
				type: 'subagent_finished',
				text: short(found.graph_name),
			} as const;
		case 'lifecycle failed':
			return { type: 'subagent_failed', text: short(found.error) } as const;
	}
	return undefined;
}

/** As much as any other answer can have. The last event brings the whole run, so a lower limit could hide its end. */
const LONGEST = 100 * 1024 * 1024;
/**
 * Cuts a stream into lines. A line can arrive in thousands of pieces, so they are joined once, when its end is there.
 * One that is too long comes out empty.
 */
export function lines(longest = LONGEST) {
	let pieces: string[] = [];
	let size = 0;
	const keep = (piece: string) => {
		size += piece.length;
		if (size > longest) pieces = [];
		else pieces.push(piece);
	};
	return (chunk: string) => {
		const [first = '', ...rest] = chunk.split('\n');
		keep(first);
		return rest.map((next) => {
			const line = pieces.join('');
			pieces = [];
			size = 0;
			keep(next);
			return line;
		});
	};
}

/** Listens to a run until it ends or the wait is over. Closing the stream does not stop the run. */
export async function listen(
	key: string,
	args: { task_id: string; last_event_id?: number; wait_seconds?: number },
) {
	const id = 'tasks.listEvents';
	const wait = (args.wait_seconds ?? 10) * 1000;
	const events: Event[] = [];
	let last = args.last_event_id;
	const soFar = () => ({ events, last_event_id: last, finished: false });
	let timer: NodeJS.Timeout | undefined;
	const over = new Promise<'over'>((resolve) => {
		timer = setTimeout(() => resolve('over'), wait);
	});
	let reader: ReadableStreamDefaultReader<string> | undefined;
	try {
		const response = await Promise.race([
			send({
				id,
				key,
				method: 'GET',
				path: `/tasks/${args.task_id}/events`,
				headers: {
					Accept: 'text/event-stream',
					...(last && { 'Last-Event-ID': String(last) }),
				},
				// Closes the connection when it comes too late for the wait.
				timeout: wait + 1000,
			}),
			over,
		]);
		if (response === 'over') return soFar();
		// SciSpace answers 204 when the event given was the last one of a run that has ended.
		if (response.status === 204 || !response.body)
			return { events, last_event_id: last, finished: true };
		reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
		const cut = lines();
		while (true) {
			const next = await Promise.race([
				// The run goes on when the connection breaks, and the next call picks up from the last event.
				reader
					.read()
					.catch(() => 'broken' as const),
				over,
			]);
			if (next === 'broken' && last === args.last_event_id)
				throw refusal(id, 502, 'the events broke off. Call it again.');
			if (typeof next === 'string' || next.done) return soFar();
			for (const line of cut(next.value)) {
				// SciSpace puts all of an event in one line of data.
				if (!line.startsWith('data:')) continue;
				const { seq, method, params } = Object(parse(line.slice(5)));
				const { namespace, timestamp, data } = Object(params);
				if (!Number.isInteger(seq)) continue;
				last = seq as number;
				const main = !Array.isArray(namespace) || namespace.length === 0;
				// The main agent's own lifecycle events are about the run, and the last one brings all of it.
				if (main && method === 'lifecycle') {
					const { event, run } = Object(data);
					if (['completed', 'failed', 'interrupted'].includes(event))
						return { events, last_event_id: last, finished: true, run };
					continue;
				}
				const found = meaning(method, data, main);
				if (!found) continue;
				events.push({
					id: seq as number,
					...(Number.isFinite(timestamp) && {
						at: new Date(timestamp).toISOString(),
					}),
					...found,
				});
				// A long run has more than one answer should carry.
				if (events.length === MOST) return soFar();
			}
		}
	} finally {
		clearTimeout(timer);
		// Nothing depends on how the stream closes.
		reader?.cancel().catch(() => undefined);
	}
}
