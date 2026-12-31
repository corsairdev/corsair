import { createHash } from 'node:crypto';
import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;
/** A token from OAuth, or the Application ID and Token of an app. */
type Account = { token: string } | { key: string; appId: string };

const BASE = 'https://openapi.planday.com';

// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { errors, detail } = Object(body);
	return {
		text:
			status === 403
				? 'the app lacks the scope for this, or the administrator who authorized it has no access'
				: /could not be validated or is missing/.test(String(detail))
					? 'the sign-in is no longer valid'
					: undefined,
		// Problem details name the fields; what is said about them can hold data.
		fields: Object.keys(Object(errors)),
	};
}

/** What the sign-in page says about a wrong Application ID or Token. */
const SIGN_IN = new Set([
	'invalid_grant',
	'invalid_client',
	'unauthorized_client',
]);
// The body of a failed reply can be anything.
const signInProblem = (_status: number, body: unknown): Problem => {
	const { error } = Object(body);
	return {
		code: error,
		text: SIGN_IN.has(error)
			? 'the Application ID or Token is wrong, or the app was revoked in Planday'
			: undefined,
	};
};

type Entry = { until: number; token: Promise<string> };
/** Access tokens by what was saved. They last an hour. */
const tokens = new Map<string, Entry>();
const TOKEN: Route = {
	method: 'POST',
	path: '/connect/token',
	body: 'form',
	riskLevel: 'read',
	description: '',
};

/** A wrong Token is answered with 400 here. For a caller it is a refused sign-in like any other. */
// Anything can be thrown.
function refusedSignIn(error: unknown): never {
	if (
		error instanceof ApiError &&
		error.status === 400 &&
		[...SIGN_IN].some((code) => error.message.includes(code))
	)
		throw new ApiError(
			error.request,
			{ ...error, url: error.url, ok: false, status: 401, body: undefined },
			error.message.replace('(400', '(401'),
		);
	throw error;
}

function enter({ key, appId }: { key: string; appId: string }, id: string) {
	const have = tokens.get(id);
	if (have && have.until > Date.now()) return have.token;
	const entry: Entry = {
		// Until the reply says how long it lasts.
		until: Date.now() + 60_000,
		token: run(
			'sign-in',
			TOKEN,
			{ base: 'https://id.planday.com', headers: {}, secrets: [key, appId] },
			{ client_id: appId, grant_type: 'refresh_token', refresh_token: key },
			signInProblem,
		).then((reply) => {
			const { access_token, expires_in } = Object(reply);
			if (typeof access_token !== 'string' || !/^[!-~]+$/.test(access_token))
				throw new Error('Planday sign-in gave no token.');
			const seconds = Number(expires_in);
			if (seconds > 0) entry.until = Date.now() + (seconds - 60) * 1000;
			return access_token;
		}, refusedSignIn),
	};
	if (tokens.size >= 500) tokens.delete(tokens.keys().next().value ?? '');
	tokens.set(id, entry);
	entry.token.catch(() => {
		if (tokens.get(id) === entry) tokens.delete(id);
	});
	return entry.token;
}

/** The arguments that hold a whole list, which Planday takes as the body. */
const LISTS: Partial<Record<Id, string>> = {
	'absenceAccounts.listBalances': 'employees',
	'dataSets.replaceValues': 'values',
	'dataSets.setValues': 'values',
	'budgets.set': 'budgets',
};

async function prepare(id: Id, args: Loose): Promise<Loose> {
	const list = LISTS[id];
	if (list) {
		const { [list]: body, ...rest } = args;
		return { ...rest, body };
	}
	if (id === 'absenceAccounts.addTransaction' && args.externalId != null)
		return { ...args, externalId: String(args.externalId) };
	if (id === 'shifts.create') return { ...args, isDraft: false };
	if (id === 'shifts.createDraft') return { ...args, isDraft: true };
	const { image, customFields, ...rest } = args;
	if (id.startsWith('employees.')) return { ...rest, ...Object(customFields) };
	if (image === undefined) return args;
	// The input schema for a picture is FileInputSchema.
	const file = await resolveFileInput(image as FileInput, {
		maxBytes: 10 * 1024 * 1024,
		httpsOnly: true,
	});
	if (!/^image\/[\w.+-]+$/.test(file.contentType))
		throw new Error(`Planday ${id} takes a picture, not ${file.contentType}.`);
	const data = Buffer.from(file.bytes).toString('base64');
	return { ...rest, body: `data:${file.contentType};base64,${data}` };
}

/** Planday sends a picture as a data address inside JSON. */
// The reply has passed no schema yet.
function picture(reply: unknown) {
	const found = /^data:(image\/[\w.+-]+);base64,([\w+/=\s]+)$/.exec(
		String(reply),
	);
	if (!found)
		throw new Error('Planday employeeImages.get: the answer is not a picture.');
	const bytes = Buffer.from(found[2]!, 'base64');
	return toFileOutput(bytes, found[1]!, { maxBytes: 25 * 1024 * 1024 });
}

const prepared = new WeakMap<Loose, Promise<Loose>>();
/** Prepares the arguments once: when a change is sent again after a renewed sign-in, the link of a picture could hold another one by then. */
function once(id: Id, args: Loose) {
	const known = prepared.get(args) ?? prepare(id, args);
	prepared.set(args, known);
	return known;
}

/** Sends one operation. */
export async function send(resolved: string, id: Id, args: Loose) {
	const account: Account = JSON.parse(resolved);
	const input = await once(id, args);
	const call = (token: string) =>
		run(
			id,
			routes[id],
			{
				base: BASE,
				headers: { Authorization: `Bearer ${token}` },
				secrets: [token, 'key' in account ? account.key : ''],
			},
			input,
			problem,
		);
	const answer = async () => {
		if ('token' in account) return call(account.token);
		const place = createHash('sha256')
			.update(JSON.stringify([account.appId, account.key]))
			.digest('hex');
		const first = enter(account, place);
		const token = await first;
		try {
			return await call(token);
		} catch (error) {
			// Without a valid token nothing was done, so a change is safe to send again.
			if (!(error instanceof ApiError && error.status === 401)) throw error;
			// Another call may have renewed it by now.
			if (tokens.get(place)?.token === first) tokens.delete(place);
			return call(await enter(account, place));
		}
	};
	const reply = await answer();
	return id === 'employeeImages.get' ? picture(reply) : reply;
}
