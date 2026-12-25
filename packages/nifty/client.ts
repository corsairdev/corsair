import { createHash } from 'node:crypto';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Route, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

const MB = 1024 * 1024;

/** The codes a person can do something about: https://developers.niftypm.com/docs/errors */
const CODES: Record<string, string> = {
	token_expired: 'the token has expired, create a new one',
	token_owner_inactive:
		'the owner of the token is no longer active in the workspace',
	permission_denied:
		'the token lacks a scope for this, or your role does not allow it',
	project_access_denied: 'you have no access to that project',
	workspace_expired: 'the subscription of the workspace has ended',
	stale_write: 'someone else changed the record, so read it again first',
	idempotency_key_reuse:
		'this idempotencyKey was used for another request, so give a new one',
	idempotency_in_progress:
		'the first call with this idempotencyKey is still running',
	create_not_durable:
		'the record may be missing, so try again with the same idempotencyKey',
	cursor_invalid: 'the cursor is not valid here, so start without one',
	cursor_sort_mismatch: 'keep the same sort on every page',
	search_query_invalid:
		'the search text may not hold an address, email or HTML',
	free_plan_write_cap_exceeded: 'the free plan allows no more of these today',
	quota_exceeded: 'the workspace has used up its monthly allowance',
	team_storage_quota_exceeded:
		'the workspace has no storage left for this file',
	request_confirm_in_app: 'this has to be confirmed in the Nifty app',
	request_already_answered: 'someone else answered first',
	request_revision_stale: 'the request was edited, so read it again first',
	task_dependency_incomplete: 'the task it waits on is not complete',
	identity_rejected: 'this kind of sign-in may not do that',
	role_in_use: 'a member still has this role',
};

// The body of a failed reply can be anything.
function problem(_status: number, body: unknown): Problem {
	const { code, errors } = Object(body);
	return {
		code,
		text: CODES[String(code)],
		fields: Array.isArray(errors)
			? errors.map((error) => Object(error).field)
			: undefined,
	};
}

const ticketReply = z.object({
	uploadKey: z.string().min(1),
	uploadUrl: z.url({ protocol: /^https$/ }),
	headers: z.record(z.string(), z.string()),
});
const ticket: Route = {
	method: 'POST',
	path: '/files/create-upload-url',
	body: 'json',
	riskLevel: 'write',
	description: 'Get an address for the bytes of a file.',
};

/** Stores the bytes at the address Nifty gives for them, then adds the file. */
async function upload(
	target: Target,
	id: Id,
	args: Loose,
	once: Record<string, string>,
) {
	const { file: input, name, ...place } = args;
	// The input schema of this field is FileInputSchema.
	const file = await resolveFileInput(input as FileInput, {
		maxBytes: 100 * MB,
		httpsOnly: true,
	});
	const called = name ?? file.filename;
	const key = once['Idempotency-Key'];
	// The address is part of the second request, so a repeat has to get the same one again. A key is refused on a different request, so this call has its own.
	const again: Record<string, string> = key
		? {
				'Idempotency-Key': createHash('sha256')
					.update(`address ${key}`)
					.digest('hex'),
			}
		: {};
	const granted = ticketReply.safeParse(
		await run(
			id,
			ticket,
			{ ...target, headers: { ...target.headers, ...again } },
			{ name: called, contentType: file.contentType },
			problem,
		),
	);
	if (!granted.success)
		throw new Error(
			`Nifty ${id}: Nifty gave no address for the file. Nothing was added.`,
		);
	const { uploadKey, uploadUrl, headers } = granted.data;
	// The address is signed, so the token stays out of this request.
	const stored = await fetch(uploadUrl, {
		method: 'PUT',
		headers,
		body: new Uint8Array(file.bytes),
		redirect: 'error',
		signal: AbortSignal.timeout(300_000),
	}).catch(() => undefined);
	if (!stored?.ok)
		throw new Error(
			`Nifty ${id}: the file could not be stored. Nothing was added, so it is safe to try again.`,
		);
	return run(
		id,
		routes[id],
		{ ...target, headers: { ...target.headers, ...once } },
		{ name: called, size: file.bytes.length, uploadKey, ...place },
		problem,
	);
}

/** A slot of a request takes the bytes in the request itself, so the limit is small. */
async function inline(args: Loose) {
	const { file: input, name, ...rest } = args;
	// The input schema of this field is FileInputSchema.
	const file = await resolveFileInput(input as FileInput, {
		maxBytes: 3 * MB,
		httpsOnly: true,
	});
	return {
		...rest,
		name: name ?? file.filename,
		contentType: file.contentType,
		contentBase64: Buffer.from(file.bytes).toString('base64'),
	};
}

/** Sends one operation with a personal access token or the token of an OAuth sign-in, and returns the reply as it came. */
export async function request(resolved: string, id: Id, args: Loose) {
	const account: { token: string } | { key: string } = JSON.parse(resolved);
	const token = 'token' in account ? account.token : account.key;
	const { idempotencyKey, ...rest } = args;
	const once: Record<string, string> =
		typeof idempotencyKey === 'string'
			? { 'Idempotency-Key': idempotencyKey }
			: {};
	const target: Target = {
		base: 'https://openapi.niftypm.com/api/v3',
		headers: { Authorization: `Bearer ${token}` },
		secrets: [token],
	};
	if (id === 'files.upload') return upload(target, id, rest, once);
	return run(
		id,
		routes[id],
		{ ...target, headers: { ...target.headers, ...once } },
		id === 'taskRequests.stageUpload' ? await inline(rest) : rest,
		problem,
	);
}

export async function send(resolved: string, id: Id, args: Loose) {
	if (!id.startsWith('webhooks.')) return request(resolved, id, args);
	refuseHidden(args.url);
	// The address that gets the events can have a token in its query.
	return JSON.parse(
		JSON.stringify(await request(resolved, id, args)),
		(name, value) => (name === 'url' ? hidden(value) : value),
	);
}
