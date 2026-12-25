import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Credentials } from './signin';
import { forget, tokenFor } from './signin';
import type { Problem, Route } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// A failed reply can repeat customer data, so only its fixed code goes on.
function problem(status: number, body: unknown): Problem {
	const { error } = Object(body);
	const code = Object(error).name ?? Object(body).code;
	return {
		code: typeof code === 'string' && code !== 'Error' ? code : undefined,
		text:
			status === 403
				? 'the API client or its practice does not allow this'
				: status === 409
					? 'it exists already, or something still uses it'
					: status === 429
						? 'too many requests. A report can be read once in 5 minutes for each client'
						: undefined,
	};
}

/** Sends one request with a token, and once more with a new one when the token was refused. */
async function call(
	credentials: Credentials,
	id: Id,
	route: Route,
	args: Loose,
) {
	const once = (token: string) =>
		run(
			id,
			route,
			{
				base: 'https://api.doublehq.com',
				headers: { Authorization: `Bearer ${token}` },
				secrets: [token, credentials.clientSecret],
			},
			args,
			problem,
		);
	const token = await tokenFor(id, credentials);
	try {
		return await once(token);
	} catch (error) {
		if (!(error instanceof ApiError) || error.status !== 401) throw error;
		// A refused token ran nothing.
		forget(credentials, token);
		return once(await tokenFor(id, credentials));
	}
}

const MB = 1024 * 1024;
const places = z
	.array(
		z.looseObject({
			uploadUrl: z.url({
				protocol: /^https$/,
				hostname: /(^|\.)amazonaws\.com$/,
			}),
			quarantineKey: z.string().min(1),
		}),
	)
	.length(1);

/** Double takes a file in three steps: ask for a place, put the file there, then add it to the client. */
async function upload(credentials: Credentials, args: Loose) {
	const id = 'files.upload';
	const { clientId, parentId, file: input } = args;
	// The input schema for this field is FileInputSchema.
	const file = await resolveFileInput(input as FileInput, {
		maxBytes: 100 * MB,
		httpsOnly: true,
	});
	const place = places.safeParse(
		await call(
			credentials,
			id,
			{
				method: 'POST',
				path: '/api/files/upload-urls',
				body: 'json',
				riskLevel: 'read',
				description: '',
			},
			{ files: [{ fileName: file.filename }] },
		),
	);
	if (!place.success)
		throw new Error(
			`Double ${id}: no place for the file was given. Nothing was added.`,
		);
	const [{ uploadUrl, quarantineKey }] = place.data as [
		(typeof place.data)[number],
	];
	const sent = await fetch(uploadUrl, {
		method: 'PUT',
		body: new Uint8Array(file.bytes),
		redirect: 'error',
		signal: AbortSignal.timeout(120_000),
	}).catch(() => undefined);
	await sent?.body?.cancel();
	// The address is a key to the store, so it is not repeated.
	if (!sent?.ok)
		throw new Error(
			`Double ${id}: the file could not be stored. Nothing was added.`,
		);
	return call(credentials, id, routes[id], {
		clientId,
		type: 'file',
		...(parentId !== undefined && { parentId }),
		files: [{ fileName: file.filename, quarantineKey }],
	});
}

/** The address of a webhook can hold a key of the system it goes to. */
// Replies have passed no schema yet, so anything can come in.
const shown = (row: unknown) =>
	'url' in Object(row) ? { ...Object(row), url: hidden(Object(row).url) } : row;

export async function send(resolved: string, id: Id, args: Loose) {
	const credentials: Credentials = JSON.parse(resolved);
	if (id === 'files.upload') return upload(credentials, args);
	if (id === 'webhooks.create') refuseHidden(args.url);
	const reply = await call(credentials, id, routes[id], args);
	if (id.startsWith('webhooks.'))
		return Array.isArray(reply) ? reply.map(shown) : shown(reply);
	// The details of a client are HTML. The reference shows them as a JSON text, so both are read.
	if (id === 'clients.getDetails' && typeof reply === 'string') {
		try {
			const text: unknown = JSON.parse(reply);
			return typeof text === 'string' ? text : reply;
		} catch {
			return reply;
		}
	}
	return reply;
}
