import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { agent37Error, callApi } from '../client';

export type Agent37Operation<
	I extends z.ZodType = z.ZodType,
	O extends z.ZodType = z.ZodType,
	G extends string = string,
	N extends string = string,
> = {
	readonly group: G;
	readonly name: N;
	readonly description: string;
	readonly riskLevel: 'read' | 'write' | 'destructive';
	readonly irreversible?: boolean;
	readonly input: I;
	readonly output: O;
	/** unknown: the raw answer, which `output` checks. */
	readonly run: (key: string, input: z.output<I>) => Promise<unknown>;
};

/** Keeps `group` and `name` as literals, so operation keys stay checked. */
export function defineOperation<
	I extends z.ZodType,
	O extends z.ZodType,
	G extends string,
	N extends string,
>(operation: Agent37Operation<I, O, G, N>): Agent37Operation<I, O, G, N> {
	return operation;
}

export const idField = z
	.string()
	.regex(
		/^[a-z0-9]{1,64}$/,
		'A sandbox id has only lowercase letters and digits',
	)
	.describe('Sandbox id, as returned by sandboxes.create or sandboxes.list.');

export const IdInput = z.object({ id: idField });

export const userField = z
	.literal('root')
	.optional()
	.describe("Set to root to run as root. Defaults to the image's own user.");

export function waitField(seconds: number) {
	return z
		.number()
		.int()
		.min(0)
		.max(600)
		.default(seconds)
		.describe(
			`How long to wait until it is ready, in seconds (0-600, default ${seconds}). 0 returns at once.`,
		);
}

/**
 * Checks an answer. The id stays in the error: after a create the sandbox
 * exists, whatever else is wrong with the answer.
 * unknown: `raw` is what the API sent, before any check.
 */
export function parseAnswer<S extends z.ZodType>(
	schema: S,
	raw: unknown,
): z.output<S> {
	const parsed = schema.safeParse(raw);
	if (parsed.success) return parsed.data;
	const id = (raw as { id?: unknown } | null | undefined)?.id;
	const known = typeof id === 'string' && idField.safeParse(id).success;
	const fields = parsed.error.issues.map((i) => i.path.join('.') || 'answer');
	throw agent37Error({
		status: 502,
		code: 'unexpected_answer',
		message: `the answer${known ? ` for sandbox ${id}` : ''} does not match the API reference at: ${fields.slice(0, 5).join(', ')}`,
		details: known ? { id } : undefined,
	});
}

const TRANSIENT = [429, 500, 502, 503, 504];
const POLL_MS = 2_000;

type Wait<S extends z.ZodType> = {
	path: string;
	schema: S;
	/** What the first answer said. */
	first: z.output<S>;
	seconds: number;
	/** True when ready, a reason when it can't get ready any more, else false. */
	check: (value: z.output<S>) => boolean | string;
	/** Names what exists, for the message and the error body. */
	label: string;
	/** unknown: it goes into the error's JSON body, and nothing here reads it. */
	details: Record<string, unknown>;
};

/**
 * Reads until ready. What was made exists and is billed whatever happens here,
 * so every error names it.
 */
export async function waitUntilReady<S extends z.ZodType>(
	key: string,
	wait: Wait<S>,
): Promise<z.output<S>> {
	if (wait.seconds === 0) return wait.first;
	const fail = (status: number, code: string, what: string) =>
		agent37Error({
			status,
			code,
			message: `${wait.label} exists but ${what}`,
			details: wait.details,
		});
	const deadline = Date.now() + wait.seconds * 1000;
	let value = wait.first;
	let retryAfter = 0;
	for (;;) {
		const state = wait.check(value);
		if (state === true) return value;
		if (state) throw fail(502, 'not_ready', `did not get ready: ${state}`);
		const left = deadline - Date.now();
		// At most half of what is left, so that one more read fits into the wait.
		const pause = Math.max(retryAfter, Math.min(POLL_MS, left / 2));
		if (pause >= left) {
			throw fail(
				504,
				'wait_timeout',
				`was not ready within ${wait.seconds} seconds`,
			);
		}
		await new Promise((done) => setTimeout(done, pause));
		retryAfter = 0;
		try {
			value = parseAnswer(
				wait.schema,
				await callApi(key, {
					method: 'GET',
					path: wait.path,
					once: true,
					timeoutMs: Math.max(1, Math.min(30_000, deadline - Date.now())),
				}),
			);
		} catch (error) {
			if (!(error instanceof ApiError)) throw error;
			const { code } = error.body;
			if (TRANSIENT.includes(error.status) && code !== 'unexpected_answer') {
				retryAfter = error.retryAfter ?? 0;
				continue;
			}
			// Never the 4xx itself: it would say that the first call did nothing.
			throw fail(502, code, 'its status could not be read');
		}
	}
}
