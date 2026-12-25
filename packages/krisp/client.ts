import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

// Krisp explains a refusal only in a sentence, so known sentences pick our wording.
const REASONS: [RegExp, string][] = [
	[
		/plan no longer/i,
		'the Krisp plan no longer includes API access, so the key is paused until the plan is upgraded',
	],
	[/revoked/i, 'this API key was revoked, so create a new one'],
	[/expired/i, 'this API key has expired, so create a new one'],
	[/team \(read\)/i, 'this needs a key with Team (read) access'],
	[/team admin/i, 'the key needs a team admin, which its owner no longer is'],
	[
		/does not have this access/i,
		'the key lacks the Read or Write access this needs',
	],
	[/storage is full/i, 'the recording storage of this Krisp account is full'],
	[
		/still processing/i,
		'Krisp is still processing this meeting, so try again later',
	],
	[
		/still in process/i,
		'another import is starting, so try again in a few seconds',
	],
	[/not a member/i, 'the owner is not a member of this team'],
	[/ownership=team/i, 'owner can only be used with ownership set to team'],
];

// The body of a failed reply can be anything.
function problem(_status: number, body: unknown): Problem {
	const { error, error_code } = Object(body);
	const known =
		typeof error === 'string'
			? REASONS.find(([pattern]) => pattern.test(error))
			: undefined;
	return { text: known?.[1], code: error_code };
}

/** The import id and the upload address of a started import. Only Krisp's own storage may receive a recording. */
// The reply has passed no schema yet.
function upload(id: string, started: unknown) {
	const { import_id, url } = Object(started);
	if (typeof import_id !== 'string' || !/^\w[\w.:-]{0,199}$/.test(import_id))
		throw new Error(
			`Krisp ${id}: the answer has no usable import id, so nothing was uploaded. The import may be open and waiting for its file.`,
		);
	const address = URL.canParse(url) ? new URL(url) : undefined;
	if (
		address?.protocol !== 'https:' ||
		!address.hostname.endsWith('.amazonaws.com')
	)
		throw new Error(
			`Krisp ${id}: the answer has no address in Krisp's storage, so the recording was not uploaded. Import ${import_id} is still waiting for its file, so start a new one.`,
		);
	return { import_id, address };
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	// The arguments passed the schema of this operation.
	args: Record<string, unknown>,
) {
	const { key } = JSON.parse(resolved);
	const target = {
		base: 'https://meeting-api.krisp.ai/v1',
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	if (id !== 'recordings.import') {
		const reply = await run(id, routes[id], target, args, problem);
		if (id === 'recordings.createUpload') upload(id, reply);
		return reply;
	}

	// The file is read first, so a bad link never leaves an empty import behind.
	const { file: input, ...rest } = args;
	const { file, bytes } = await resolveFileInput(input as FileInput, {
		maxBytes: 100 * 1024 * 1024,
		// A recording is private, and its address can carry a signature.
		httpsOnly: true,
	});
	const started = await run(
		id,
		routes[id],
		target,
		{ title: file.name, ...rest, size: bytes.byteLength },
		problem,
	);
	const { import_id, address } = upload(id, started);
	// The storage never gets the API key.
	const uploaded = await fetch(address, {
		method: 'PUT',
		body: file,
		redirect: 'error',
		signal: AbortSignal.timeout(300_000),
	}).catch(() => undefined);
	// Without a clear answer the storage may hold the recording after all.
	if (!uploaded || uploaded.status >= 500)
		throw new Error(
			`Krisp recordings.import: no clear answer to the upload, so the recording may have arrived. Check import ${import_id} with recordings.getImportStatus before you start another one.`,
		);
	if (!uploaded.ok)
		throw new Error(
			`Krisp recordings.import: the storage refused the recording. Import ${import_id} is still waiting for its file, so start a new one.`,
		);
	return { import_id };
}
