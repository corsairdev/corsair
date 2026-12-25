import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

const WORDS: Record<string, string> = {
	permission_denied:
		'this key or app may not do that. A standard Open App cannot use this operation, or lacks a scope or connector for it',
	failed_precondition:
		'something it needs is not ready, such as a connector that is not signed in, or an action that is no longer waiting',
	already_exists: 'it already exists',
	resource_exhausted:
		'a rate limit or a storage limit was reached, so wait a minute and try again',
	rate_limited: 'too many requests this minute, so wait before the next one',
};

// The body of a failed reply can be anything.
function problem(_status: number, body: unknown): Problem {
	const { code } = Object(Object(body).error);
	return { code, text: WORDS[code] };
}

/** Sends one operation, and hides the values in the addresses of webhooks. */
export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	if (!id.startsWith('webhooks.')) return request(resolved, id, args);
	refuseHidden(args.url);
	const reply = Object(await request(resolved, id, args));
	// Anything but a record goes on as it is, for the output schema to refuse.
	const shown = (hook: Loose | null) =>
		hook && typeof hook === 'object'
			? { ...hook, url: hidden(hook.url) }
			: hook;
	return {
		...reply,
		...(Array.isArray(reply.data) && { data: reply.data.map(shown) }),
		...(reply.webhook && { webhook: shown(reply.webhook) }),
	};
}

/** The same with the whole addresses, to find a webhook by its own. */
export async function request(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	const { key, oauth } = JSON.parse(resolved);
	const target: Target = {
		base: 'https://api.manus.ai',
		headers: oauth
			? { Authorization: `Bearer ${key}` }
			: { 'x-manus-api-key': key },
		secrets: [key],
	};
	const ask = (name: keyof typeof routes, values: Loose) =>
		run(name, routes[name], target, values, problem);
	if (id === 'files.upload') return upload(args, ask);
	const reply = await ask(id, args);
	// Manus documents for this list that it is left out when it is empty.
	// https://open.manus.ai/docs/v2/project.listFiles
	if (id !== 'projects.listFiles' || Object(reply).ok !== true) return reply;
	return { data: [], ...Object(reply) };
}

async function upload(
	{ file: input, filename }: Loose,
	// Replies are read field by field below, as nothing has checked them yet.
	ask: (name: keyof typeof routes, values: Loose) => Promise<unknown>,
) {
	// The input schema of this operation is FileInputSchema.
	const { file, bytes } = await resolveFileInput(input as FileInput, {
		maxBytes: 100 * 1024 * 1024,
		httpsOnly: true,
	});
	const made = Object(
		await ask('files.upload', { filename: filename ?? file.name }),
	);
	const address = URL.canParse(made.upload_url)
		? new URL(made.upload_url)
		: undefined;
	if (!made.file?.id || address?.protocol !== 'https:')
		throw new Error(
			'Manus files.upload: there was no address to send the file to.',
		);
	// The address is signed, so the key stays out of this request.
	const sent = await fetch(address, {
		method: 'PUT',
		body: new Uint8Array(bytes),
		redirect: 'error',
		signal: AbortSignal.timeout(170_000),
	}).catch(() => undefined);
	if (!sent?.ok) {
		const id = /^[\w-]{1,80}$/.test(made.file.id) ? ` ${made.file.id}` : '';
		throw new Error(
			sent && sent.status < 500
				? `Manus files.upload: the storage refused the file (${sent.status}), so file${id} is empty. Try again.`
				: `Manus files.upload: the storage did not confirm file${id}. Look at it with files.get before you upload it again.`,
		);
	}
	// The file is there by now, so a failed look at its status is no failure.
	const now = Object(
		await ask('files.get', { file_id: made.file.id }).catch(() => undefined),
	);
	return { file: { ...made.file, ...now.file, id: made.file.id } };
}
