import { routes } from './endpoints/routes';
import type { Problem, Route, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

/** RunSignup answers most refusals with status 200 and a code: https://runsignup.com/API/ErrorCodes */
const SIGN_IN = [6, 13, 102, 151, 152];
const CODES: Record<string, Problem> = {
	7: { status: 403, text: 'your account may not do this for this race' },
	14: { status: 429, text: 'too many requests, wait before the next one' },
	16: { text: 'the search took too long, so ask for less at a time' },
	17: {
		status: 403,
		text: 'the API caller token or password was not accepted, so check callerToken and callerSecret',
	},
	18: { text: 'the RunSignup API is switched off for the moment' },
	201: { status: 404, text: 'there is no such race' },
	414: {
		status: 403,
		text: 'the event is older than a year, and only people who manage the race get its results',
	},
	520: { text: 'that giveaway option has run out' },
};

// The body of a refusal can be anything. Its message can hold what was sent, so only codes and field names go on.
function problem(_status: number, body: unknown): Problem {
	const { error, details } = Object(body);
	const code = Object(error).error_code;
	if (code !== undefined)
		return SIGN_IN.includes(Number(code))
			? { status: 401, text: 'the sign-in was not accepted' }
			: { code, ...CODES[String(code)] };
	// The newer methods give a list of details, each with a code and a sentence.
	const first = Object(Array.isArray(details) ? details[0] : undefined);
	if (first.code === 'auth_failure')
		return { status: 401, text: 'the sign-in was not accepted' };
	return {
		code: first.code,
		fields: (Array.isArray(details) ? details : []).map(
			(detail) =>
				/field [“"]([\w.]+)[”"]/.exec(String(Object(detail).message))?.[1],
		),
	};
}

/** RunSignup allows two calls at a time for an account, and may suspend one that sends more. */
const LIMIT = 2;
const lanes = new Map<string, { busy: number; waiting: (() => void)[] }>();
async function queued<T>(account: string, work: () => Promise<T>) {
	const lane = lanes.get(account) ?? { busy: 0, waiting: [] };
	lanes.set(account, lane);
	if (lane.busy >= LIMIT)
		await new Promise<void>((resolve) => lane.waiting.push(resolve));
	else lane.busy++;
	try {
		return await work();
	} finally {
		const next = lane.waiting.shift();
		// The place goes straight to the next call, so nobody can slip in between.
		if (next) next();
		else if (--lane.busy === 0) lanes.delete(account);
	}
}

/** Sends one operation with the token of an OAuth sign-in, and returns the reply as it came. */
export async function send(resolved: string, id: Id, args: Loose) {
	const account: {
		token: string;
		/** Whose calls wait for each other. It stays the same when the token is renewed. */
		lane?: string;
		callerToken?: string;
		callerSecret?: string;
	} = JSON.parse(resolved);
	const { token, lane = token, callerToken, callerSecret } = account;
	const route: Route = routes[id];
	const target: Target = {
		base: 'https://api.runsignup.com/rest',
		headers: {
			Authorization: `Bearer ${token}`,
			...(callerSecret && { 'X-RSU-API-REG-SECRET': callerSecret }),
		},
		query: {
			...(callerToken && { rsu_api_reg: callerToken }),
			// The older methods answer in XML unless they are asked for JSON.
			...(!route.path.endsWith('.json') && { format: 'json' }),
			...(route.nonbinary && { supports_nb: 'T' }),
		},
		secrets: [token, callerToken ?? '', callerSecret ?? ''],
	};
	return queued(lane, () => run(id, route, target, args, problem));
}
