import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { KINDS, Loose } from './shapes';
import {
	allAreas,
	attributes,
	camera,
	cameraDetails,
	event,
	exported,
	FEATURES,
	fixedOff,
	folder,
	given,
	health,
	iso,
	list,
	logLine,
	record,
	review,
	reviewCounts,
	seconds,
	stats,
	step,
	strings,
	switches,
	tidy,
} from './shapes';
import type { Problem, Raw, Route, Target } from './transport';
import { FrigateAPIError, fault, retryAfter, run } from './transport';
import { inTurn } from './turns';

/** Accepts the address as people copy it, and returns it without a trailing slash or the page they were on. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	return (
		url.origin +
		url.pathname
			.replace(
				/\/(api(\/.*)?|login|review|explore|export|replay|system|settings|config|logs|playground|faces|classification|chat|profiles)\/?$/,
				'',
			)
			.replace(/\/+$/, '')
	);
}

type Id = keyof typeof routes;
type Account = { base: string; username: string; key: string };

type Token = { value: string; until: number };
type Slot = { promise: Promise<Token>; ready?: Token };
/** One sign-in for each account. Calls at the same time wait for the same one. */
export const tokens = new Map<string, Slot>();
const MOST = 500;

/** Old sign-ins go, and the oldest ones when there are too many. An account without one signs in again. */
function clear() {
	for (const [name, { ready }] of tokens)
		if (ready && ready.until <= Date.now()) tokens.delete(name);
	// A Map keeps the order in which its entries came in.
	for (const name of tokens.keys()) {
		if (tokens.size < MOST) return;
		tokens.delete(name);
	}
}

const TOKEN = /^[\w-]+\.([\w-]+)\.[\w-]+$/;

/** When the sign-in ends. Its middle part says so. */
function until(token: string) {
	try {
		const { exp } = JSON.parse(
			Buffer.from(TOKEN.exec(token)?.[1] ?? '', 'base64url').toString('utf8'),
		);
		if (typeof exp === 'number') return exp * 1000 - 60_000;
	} catch {
		// It cannot be read. Then it is taken for a short one.
	}
	return Date.now() + 600_000;
}

async function signIn(
	id: Id,
	{ base, username, key }: Account,
): Promise<Token> {
	// Nothing has been changed yet when one of these comes.
	const no = (status: number, words: string, wait?: number) =>
		fault(id, routes[id].method, status, words, { wait });
	const response = await fetch(`${base}/api/login`, {
		method: 'POST',
		headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
		body: JSON.stringify({ user: username, password: key }),
		redirect: 'error',
		signal: AbortSignal.timeout(30_000),
	}).catch(() => {
		// The cause can hold the request.
		throw no(
			504,
			'no answer from the server at the sign-in. Nothing was changed.',
		);
	});
	const { status } = response;
	if (status === 429 || status >= 500)
		throw no(
			status,
			'the sign-in was refused for now. Nothing was changed, so try again later.',
			retryAfter(response),
		);
	const said = String(
		record(await response.json().catch(() => undefined)).message ?? '',
	);
	if (/disabled/i.test(said))
		throw no(
			400,
			'the sign-in is switched off in this Frigate, so everybody who finds the address gets in. Switch it on under auth in its configuration, and connect again.',
		);
	if (status === 401 && said)
		throw no(401, 'the username or the password was refused.');
	if (status === 401 || status === 403)
		throw no(
			401,
			'something in front of Frigate asks for a sign-in of its own. Give the address where Frigate asks for it.',
		);
	// The name of the cookie can be changed, but not what it looks like.
	const token = response.headers
		.getSetCookie()
		.map((cookie) => cookie.split(';')[0]!.replace(/^[^=]*=/, ''))
		.find((value) => TOKEN.test(value));
	if (!response.ok || !token)
		throw no(
			400,
			'there is no sign-in of Frigate at this address. Check the server address. Nothing was changed.',
		);
	return { value: token, until: until(token) };
}

const place = ({ base, username, key }: Account) =>
	JSON.stringify([base, username, key]);

async function tokenFor(id: Id, account: Account) {
	const name = place(account);
	const now = tokens.get(name);
	if (now && (!now.ready || now.ready.until > Date.now()))
		return (await now.promise).value;
	// Nothing waits between here and the new entry, so only one call signs in.
	clear();
	const slot: Slot = { promise: signIn(id, account) };
	tokens.set(name, slot);
	try {
		slot.ready = await slot.promise;
		return slot.ready.value;
	} catch (error) {
		if (tokens.get(name) === slot) tokens.delete(name);
		throw error;
	}
}

/** Forgets a refused sign-in, unless another call has replaced it already. */
function forget(account: Account, value: string) {
	const name = place(account);
	if (tokens.get(name)?.ready?.value === value) tokens.delete(name);
}

const NOT_KNOWN = 'nobody that Frigate knows is in this picture';
// Frigate says what is wrong in a sentence, which can repeat names or paths. So it is told in our own words.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/Semantic Search and Generative AI|GenAI must be configured|Generative AI/i,
		'this Frigate has no AI model, or descriptions are off for this camera. even_if_off true does it all the same if there is a model',
	],
	[
		/Semantic search is not enabled/i,
		'semantic search is off in this Frigate. An admin can switch it on in its settings',
	],
	[
		/Face recognition is not enabled/i,
		'face recognition is off in this Frigate. An admin can switch it on in its settings',
	],
	[/No face was detected/i, 'no face was found in the picture'],
	[/No face was recognized/i, NOT_KNOWN],
	[
		/Could not process request/i,
		'the picture could not be read, or face recognition does not run',
	],
	[/No recordings found/i, 'there is no recording from that time'],
	[
		/queue is full/i,
		'too many exports are waiting. Try again when some are done',
	],
	[
		/No matching attributes/i,
		'no custom classification model knows these values for this kind of object',
	],
	[
		/Only admins can attach/i,
		'only a user with the role admin can put an export into a case',
	],
	[
		/not a valid camera|Camera .*not found/i,
		'there is no such camera. cameras.list shows them',
	],
	[/is not enabled\.?$/i, 'this camera is switched off'],
	[
		/currently updating the config/i,
		'the configuration is being changed by someone else right now. Try again in a few seconds',
	],
	[/write permission/i, 'Frigate may not write its configuration file'],
	[/case not found/i, 'there is no such case. cases.list shows them'],
	[/in-progress export/i, 'an export is still being made'],
	[/exports? not found/i, 'there is no such export. exports.list shows them'],
	[
		/Snapshot not available|clean snapshot/i,
		'there is no snapshot of this detection',
	],
	[/Clip not available/i, 'there is no recording of this detection'],
	[
		/Recording not found|parse frame/i,
		'there is no recording from that moment',
	],
	[/Live frame|valid frame/i, 'the camera gives no picture now'],
	[/Review.*not found/i, 'there is no such item. reviews.list shows them'],
	[/Event.*not found/i, 'there is no such detection. events.list shows them'],
	[
		/Job not found/i,
		'there is no such search. After a restart of Frigate they are gone',
	],
	[/must be one of/i, 'there is no such role in this Frigate'],
];

// The body of a failed reply can be anything.
function problem(status: number, body: Raw): Problem {
	const { message, detail, status: state } = record(body);
	const said = [body, message, detail].find((one) => typeof one === 'string');
	const known =
		typeof said === 'string'
			? SAYS.find(([says]) => says.test(said))?.[1]
			: undefined;
	return {
		text:
			known ??
			(state === 'failed'
				? 'the search failed. Start it again'
				: status === 401
					? 'the username or the password was refused'
					: status === 403
						? 'the role of this user does not allow it. Most changes need the role admin'
						: undefined),
		// A refused value is named by its place, such as ["query", "min_score"].
		fields: list(detail).map(({ loc }) => strings(loc).at(-1)),
	};
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, username, key } = JSON.parse(resolved);
	const account: Account = { base: server(baseUrl), username, key };
	const tools = new Tools(id, async (sent, route) => {
		const once = (token: string) => {
			const target: Target = {
				base: account.base,
				// The web server of Frigate keeps answers for five seconds, so a change would not show at once.
				headers: { Authorization: `Bearer ${token}`, 'X-Cache-Bypass': '1' },
				secrets: [key, token],
			};
			return run(id, { ...routes[id], ...route }, target, sent, problem);
		};
		const token = await tokenFor(id, account);
		try {
			return await once(token);
		} catch (error) {
			// The web server refuses an old sign-in before Frigate sees the request, so it can go out again.
			if (!(error instanceof ApiError) || error.status !== 401) throw error;
			forget(account, token);
			return once(await tokenFor(id, account));
		}
	});
	const work = async () => {
		try {
			return tidy(await perform(id, args, tools));
		} catch (error) {
			throw tools.told(error);
		}
	};
	if (routes[id].riskLevel === 'read') return work();
	return inTurn(
		about(id, args).map((name) => JSON.stringify([account.base, name])),
		work,
	);
}

/** What a change is about. Changes of the same thing wait for each other, and no others do. */
function about(id: Id, args: Loose) {
	const ids = [args.event_id, ...strings(args.event_ids)].filter(
		(one) => one !== undefined,
	);
	if (ids.length) return ids.map((one) => `event ${one}`);
	const group = id.split('.')[0]!;
	// An export that begins now would be lost with a restart.
	if (group === 'server') return ['cameras', 'exports'];
	if (group === 'profiles') return ['cameras'];
	// With its last camera a role goes, so nobody may get one meanwhile.
	if (id === 'cameras.delete') return ['cameras', 'users'];
	return [group === 'cases' ? 'exports' : group];
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Calls of one operation, and the checks that several of them need. */
class Tools {
	/** Whether something was changed already. From then on, no error may look as if nothing was. */
	private changed = false;
	constructor(
		readonly id: Id,
		private readonly send: (sent: Loose, route: Partial<Route>) => Promise<Raw>,
	) {}

	/** Sends the operation itself, or another request for it. The reply is checked by the output schema after `send`. */
	call = async (sent: Loose, route: Partial<Route> = {}) => {
		const reply = await this.send(sent, route);
		if ((route.riskLevel ?? routes[this.id].riskLevel) !== 'read')
			this.changed = true;
		return reply;
	};

	/** What comes out of the operation when it fails: a status only while nothing was changed. */
	told(error: unknown) {
		if (!this.changed || !(error instanceof ApiError)) return error;
		return new FrigateAPIError(
			this.id,
			`this was accepted, but the new values could not be read: ${this.why(error)}. Check the outcome before retrying.`,
		);
	}

	/** The words of an error, to go on with. */
	why(error: unknown) {
		return String(record(record(error).body).message).replace(
			/\.( (Nothing was changed|Check the outcome before retrying)\.)*$/,
			'',
		);
	}

	/** Refuses, or says what is wrong when the change went out already. */
	stop(why: string): never {
		if (this.changed) this.unsure(why);
		const { method, riskLevel } = routes[this.id];
		throw fault(
			this.id,
			method,
			400,
			`${why}.${riskLevel === 'read' ? '' : ' Nothing was changed.'}`,
		);
	}

	/** The change went out, and nobody knows how it ended. */
	unsure(why: string): never {
		throw new FrigateAPIError(
			this.id,
			`this was accepted, but ${why}. Check the outcome before retrying.`,
		);
	}

	/** Reads something that a change depends on, or that the reply needs. */
	read(path: string, query: Loose = {}) {
		const sent = given(query);
		return this.call(sent, {
			method: 'GET',
			path: `/api${path}`,
			body: undefined,
			query: Object.keys(sent),
			reply: 'json',
			accept: undefined,
			riskLevel: 'read',
		});
	}

	/** Reads a list. */
	async rows(path: string, query: Loose = {}) {
		const found = await this.read(path, query);
		if (
			!Array.isArray(found) ||
			found.some((one) => !one || typeof one !== 'object' || Array.isArray(one))
		)
			this.stop('the list could not be read');
		return list(found);
	}

	/** Reads a list of words. */
	async words(path: string, query: Loose = {}) {
		const found = await this.read(path, query);
		if (!Array.isArray(found)) this.stop('the list could not be read');
		return strings(found);
	}

	/** Reads something that may not be there. */
	async find(path: string) {
		try {
			return record(await this.read(path));
		} catch (error) {
			if (error instanceof ApiError && error.status === 404) return undefined;
			throw error;
		}
	}

	/** Gives the file of this operation. */
	file(path: string, query: Loose = {}) {
		const sent = given(query);
		return this.call(sent, { path, query: Object.keys(sent) });
	}

	/** Sends a change. Frigate says success true, also when it did nothing. */
	async change(path: string, body?: Loose, route: Partial<Route> = {}) {
		const reply = record(
			await this.call(body === undefined ? {} : { body }, {
				path: `/api${path}`,
				body: body && 'json',
				whole: true,
				query: [],
				...route,
			}),
		);
		if (reply.success !== true) this.unsure('its reply could not be read');
		return reply;
	}

	/** Looks first, sends a change only when it is needed, and looks again. */
	async settle<T extends Loose>(
		look: () => Promise<T>,
		isSo: (now: T) => boolean,
		change: (now: T) => Promise<Raw>,
	): Promise<T & { changed: boolean }> {
		const now = await look();
		if (isSo(now)) return { ...now, changed: false };
		await change(now);
		const after = await this.shows(look, isSo);
		return after
			? { ...after, changed: true }
			: this.unsure('it shows other values than those sent');
	}

	/** Looks again after a change until it shows. Other parts of Frigate do some changes a moment later. */
	async shows<T>(
		look: () => Promise<T>,
		isSo: (now: T) => boolean,
		times = 12,
	) {
		for (let left = times; left; left--) {
			const now = await look();
			if (isSo(now)) return now;
			if (left > 1) await wait(250);
		}
		return undefined;
	}

	/** Makes sure that the cameras are there. For one that is not, Frigate gives nothing, or does nothing. */
	async cameras(...names: Raw[]) {
		const wanted = names.flatMap((one) =>
			Array.isArray(one)
				? strings(one)
				: one === undefined
					? []
					: [String(one)],
		);
		if (!wanted.length) return;
		const { allowed_cameras } = record(await this.read('/profile'));
		if (!Array.isArray(allowed_cameras))
			this.stop('the cameras could not be read');
		const missing = wanted.find(
			(name) => !strings(allowed_cameras).includes(name),
		);
		if (missing !== undefined)
			this.stop(
				`there is no camera ${missing}, or this user may not see it. cameras.list shows them`,
			);
	}

	/** The configuration of the cameras that this user may see. */
	async configuration() {
		const [{ cameras, auth }, { allowed_cameras }] = (
			await Promise.all([this.read('/config'), this.read('/profile')])
		).map(record) as [Loose, Loose];
		const all = record(cameras);
		if (!cameras || !Array.isArray(allowed_cameras))
			this.stop('the cameras could not be read');
		return {
			auth: record(auth),
			cameras: strings(allowed_cameras)
				.filter((name) => name in all)
				.map((name) => [name, record(all[name])] as const),
		};
	}

	async camera(name: Raw, all?: { cameras: (readonly [string, Loose])[] }) {
		const { cameras } = all ?? (await this.configuration());
		return (
			cameras.find(([one]) => one === name)?.[1] ??
			this.stop(
				`there is no camera ${name}, or this user may not see it. cameras.list shows them`,
			)
		);
	}

	/** Taken from the list, because Frigate fails on a single export that is in a case. */
	async export(export_id: Raw) {
		return (await this.rows('/exports')).find((one) => one.id === export_id);
	}

	async event(event_id: Raw) {
		const found = record(await this.read(`/events/${event_id}`));
		if (found.id !== event_id) this.stop('the detection could not be read');
		return found;
	}
}

const joined = (value: Raw) =>
	Array.isArray(value) ? value.join(',') : undefined;
const flag = (value: Raw) => (value === undefined ? undefined : value ? 1 : 0);
const path = (value: Raw) => encodeURIComponent(String(value));
/** One page, and whether there is more. One item too many is asked for. */
const page = <T>(items: T[], limit: number) => ({
	items: items.slice(0, limit),
	has_more: items.length > limit,
});

/** The filters of detections, as Frigate names them. */
const filters = (args: Loose): Loose => ({
	cameras: joined(args.cameras),
	labels: joined(args.labels),
	sub_labels: joined(args.sub_labels),
	attributes: joined(args.attributes),
	zones: joined(args.zones),
	recognized_license_plate: joined(args.license_plates),
	after: seconds(args.after),
	before: seconds(args.before),
	time_range:
		args.daily_from === undefined
			? undefined
			: `${args.daily_from},${args.daily_to}`,
	timezone:
		args.daily_from === undefined ? undefined : (args.time_zone ?? 'UTC'),
	has_clip: flag(args.has_clip),
	has_snapshot: flag(args.has_snapshot),
	min_score: args.min_score,
	max_score: args.max_score,
	min_speed: args.min_speed,
	max_speed: args.max_speed,
});

async function readEvents(id: Id, args: Loose, tools: Tools) {
	await tools.cameras(args.cameras);
	if (id === 'events.list') {
		const limit = Number(args.limit ?? 50);
		const found = await tools.rows('/events', {
			...filters(args),
			in_progress: flag(args.in_progress),
			favorites: flag(args.kept),
			min_length: args.min_length,
			max_length: args.max_length,
			sort: args.sort,
			offset: args.offset,
			include_thumbnails: 0,
			limit: limit + 1,
		});
		const { items, has_more } = page(found, limit);
		return { events: items.map(event), has_more };
	}
	if (id === 'events.search') {
		const limit = Number(args.limit ?? 20);
		const { similar_to, query } = args;
		const found = await tools.rows('/events/search', {
			...filters(args),
			...(similar_to === undefined
				? {
						query,
						search_type: joined(args.search_in ?? ['thumbnail', 'description']),
					}
				: { event_id: similar_to, search_type: 'similarity' }),
			include_thumbnails: 0,
			// The one that is given can be among them.
			limit: limit + 1,
		});
		return {
			events: found
				.filter((one) => one.id !== similar_to)
				.slice(0, limit)
				.map((one) => ({ ...event(one), found_by: one.search_source })),
		};
	}
	if (id === 'events.listLatest') {
		const found = await tools.rows('/events/explore', {
			limit: args.per_label ?? 5,
		});
		return {
			labels: [...new Set(found.map(({ label }) => label))].map((label) => {
				const mine = found.filter((one) => one.label === label);
				return { label, total: mine[0]?.event_count, events: mine.map(event) };
			}),
		};
	}
	// Frigate gives a line for nearly each detection.
	const zone = String(args.time_zone ?? 'UTC');
	const first = new Date(
		Date.now() - (Number(args.days ?? 30) - 1) * 86_400_000,
	).toLocaleDateString('sv-SE', { timeZone: zone });
	const rows = (await tools.rows('/events/summary', { timezone: zone })).filter(
		({ day, camera, label }) =>
			String(day) >= first &&
			(!args.cameras || strings(args.cameras).includes(String(camera))) &&
			(!args.labels || strings(args.labels).includes(String(label))),
	);
	const sums = new Map<string, Loose & { count: number }>();
	for (const { day, camera, label, sub_label, count } of rows) {
		const name = JSON.stringify([day, camera, label, sub_label]);
		const sum = sums.get(name) ?? { day, camera, label, sub_label, count: 0 };
		sum.count += Number(count);
		sums.set(name, sum);
	}
	const counts = [...sums.values()].sort((a, b) =>
		a.day === b.day
			? b.count - a.count
			: String(a.day) < String(b.day)
				? 1
				: -1,
	);
	return { total: counts.reduce((sum, { count }) => sum + count, 0), counts };
}

async function createEvent(args: Loose, tools: Tools) {
	await tools.cameras(args.camera);
	const { event_id } = await tools.change(
		`/events/${args.camera}/${args.label}/create`,
		given({
			duration: args.duration_seconds,
			sub_label: args.sub_label,
			score: args.score ?? 0,
			include_recording: args.include_recording ?? true,
			pre_capture: args.pre_capture_seconds,
		}),
	);
	if (typeof event_id !== 'string') return tools.unsure('it gave no id');
	const made = await tools.shows(
		() => tools.find(`/events/${path(event_id)}`),
		(now) => now !== undefined,
	);
	return made
		? event(made)
		: tools.unsure(`the detection ${event_id} does not show up`);
}

/** The values of each custom classification model that looks at this kind of object. */
async function models(label: Raw, tools: Tools) {
	const found = record(
		await tools.read('/classification/attributes', {
			object_type: label,
			group_by_model: 'true',
		}),
	);
	return Object.entries(found).map(([name, values]) => ({
		name,
		values: strings(values),
	}));
}

async function setAttributes(args: Loose, tools: Tools) {
	const now = await tools.event(args.event_id);
	const known = await models(now.label, tools);
	const wanted = record(args.attributes);
	for (const [name, value] of Object.entries(wanted)) {
		const model = known.find((one) => one.name === name);
		if (!model)
			return tools.stop(
				`there is no model ${name} for this kind of object. labels.listAttributes shows them`,
			);
		if (value !== null && !model.values.includes(String(value)))
			tools.stop(
				`the model ${name} does not know this value. It knows ${model.values.join(', ')}`,
			);
	}
	const next = (one: Loose) =>
		Object.fromEntries(
			Object.entries({ ...attributes(one.data), ...wanted }).filter(
				([, value]) => value !== null,
			),
		);
	// Frigate gets the values alone, and gives each to all models that know it. It clears the models that get none.
	const values = Object.values(next(now)).map(String);
	const after = Object.fromEntries(
		known.flatMap(({ name, values: own }) =>
			own
				.filter((one) => values.includes(one))
				.slice(0, 1)
				.map((one) => [name, one]),
		),
	);
	const same = (a: Loose, b: Loose) =>
		JSON.stringify(Object.entries(a).sort()) ===
		JSON.stringify(Object.entries(b).sort());
	if (!same(after, next(now)))
		tools.stop(
			'two models know the same value, or a model that sorts this detection is no longer there, so Frigate would change another one too. Change it on the page of Frigate',
		);
	const { changed, ...one } = await tools.settle(
		() => tools.event(args.event_id),
		(present) => same(attributes(present.data), after),
		() =>
			tools.change(`/events/${args.event_id}/attributes`, {
				attributes: values,
			}),
	);
	return { ...event(one), changed };
}

async function changeEvent(id: Id, args: Loose, tools: Tools) {
	const { event_id } = args;
	const look = () => tools.event(event_id);
	const settle = async (
		isSo: (now: Loose) => boolean,
		change: () => Promise<Raw>,
	) => {
		const { changed, ...one } = await tools.settle(look, isSo, change);
		return { ...event(one), changed };
	};
	const data = (one: Loose) => record(one.data);
	if (id === 'events.keep' || id === 'events.unkeep') {
		const kept = id === 'events.keep';
		return settle(
			(now) => now.retain_indefinitely === kept,
			() => tools.change(`/events/${event_id}/retain`),
		);
	}
	if (id === 'events.end') {
		const now = await look();
		if (data(now).type !== 'api')
			tools.stop(
				'this detection was made by a camera, which ends it by itself. Only one from events.create can be ended',
			);
		return settle(
			(one) => typeof one.end_time === 'number',
			() => tools.change(`/events/${event_id}/end`, {}),
		);
	}
	if (id === 'events.setSubLabel') {
		const { sub_label } = args;
		// Without a score, the one of the old name would stay.
		const isSo = (now: Loose) => (now.sub_label || null) === sub_label;
		return settle(isSo, () =>
			tools.change(`/events/${event_id}/sub_label`, {
				subLabel: sub_label ?? '',
				...(sub_label !== null && { subLabelScore: 1 }),
			}),
		);
	}
	if (id === 'events.setPlate') {
		const { license_plate } = args;
		const isSo = (now: Loose) =>
			(data(now).recognized_license_plate || null) === license_plate;
		return settle(isSo, () =>
			tools.change(`/events/${event_id}/recognized_license_plate`, {
				recognizedLicensePlate: license_plate ?? '',
				...(license_plate !== null && { recognizedLicensePlateScore: 1 }),
			}),
		);
	}
	if (id === 'events.setDescription') {
		const isSo = (now: Loose) =>
			(data(now).description || null) === args.description;
		return settle(isSo, () =>
			tools.change(`/events/${event_id}/description`, {
				description: args.description ?? '',
			}),
		);
	}
	const before = data(await look()).description;
	await tools.call(
		given({
			source: args.source ?? 'thumbnails',
			force: args.even_if_off ? 'true' : undefined,
		}),
		{
			path: `/api/events/${event_id}/description/regenerate`,
			query: args.even_if_off ? ['source', 'force'] : ['source'],
		},
	);
	// The model takes some seconds. When it writes the same as before, that cannot be told from waiting.
	const after = await tools.shows(
		look,
		(now) => data(now).description !== before,
		60,
	);
	return { ...event(after ?? (await look())), written: after !== undefined };
}

const chunks = (ids: string[], size: number) =>
	Array.from({ length: Math.ceil(ids.length / size) }, (_, at) =>
		ids.slice(at * size, (at + 1) * size),
	);

async function deleteEvents(args: Loose, tools: Tools) {
	const ids = [...new Set(strings(args.event_ids))];
	const present = async () =>
		(
			await Promise.all(
				chunks(ids, 50).map((some) =>
					tools.rows('/event_ids', { ids: some.join(',') }),
				),
			)
		).flat();
	const now = await present();
	const missing = ids.findIndex(
		(one) => !now.some((known) => known.id === one),
	);
	if (missing >= 0) tools.stop(`there is no detection with id ${ids[missing]}`);
	const open = now.find((one) => typeof one.end_time !== 'number');
	if (open)
		tools.stop(
			`the detection ${open.id} is still going on, and would come back. Wait until it is over, or use events.end`,
		);
	const reply = await tools.change('/events/', { event_ids: ids });
	if (
		strings(reply.deleted_events).length !== ids.length ||
		strings(reply.not_found_events).length
	)
		tools.unsure('not all of them were deleted');
	if (!(await tools.shows(present, (left) => !left.length)))
		tools.unsure('some are still there');
	return null;
}

/** Whether each of these items is there, with the time that all of them span. */
async function reviewItems(args: Loose, tools: Tools) {
	const ids = [...new Set(strings(args.review_ids))];
	const now = (
		await Promise.all(
			chunks(ids, 50).map((some) =>
				tools.rows('/review_ids', { ids: some.join(',') }),
			),
		)
	).flat();
	const missing = ids.find((one) => !now.some((known) => known.id === one));
	if (missing !== undefined) tools.stop(`there is no item with id ${missing}`);
	const starts = now.map(({ start_time }) => Number(start_time));
	const span = {
		after: Math.min(...starts) - 1,
		before: Math.max(...starts) + 1,
		limit: 100_000,
	};
	// Only this list tells what the connected user has looked at.
	const mine = async () =>
		(await tools.rows('/review', span)).filter((one) =>
			ids.includes(String(one.id)),
		);
	return { ids, now, mine };
}

async function changeReviews(id: Id, args: Loose, tools: Tools) {
	const { ids, now, mine } = await reviewItems(args, tools);
	if (id === 'reviews.delete') {
		if (now.some(({ end_time }) => typeof end_time !== 'number'))
			tools.stop('one of the items is still going on. Wait until it is over');
		await tools.change('/reviews/delete', { ids });
		if (!(await tools.shows(mine, (left) => !left.length)))
			tools.unsure('some are still there');
		return null;
	}
	const isSo = (items: Loose[]) =>
		items.length === ids.length &&
		items.every((one) => Boolean(one.has_been_reviewed) === args.reviewed);
	const before = await mine();
	if (isSo(before)) return { reviews: before.map(review), changed: false };
	await tools.change('/reviews/viewed', { ids, reviewed: args.reviewed });
	const after = await tools.shows(mine, isSo);
	return after
		? { reviews: after.map(review), changed: true }
		: tools.unsure('not all items show it');
}

async function readRecordings(id: Id, args: Loose, tools: Tools) {
	const span = {
		after: seconds(args.start_time),
		before: seconds(args.end_time),
	};
	const { camera, cameras } = args;
	if (id !== 'recordings.getStorage') await tools.cameras(camera, cameras);
	const timezone = args.time_zone ?? 'UTC';
	if (id === 'recordings.listDays') {
		const found = record(
			await tools.read('/recordings/summary', {
				timezone,
				cameras: joined(cameras),
			}),
		);
		return {
			days: Object.keys(found)
				.filter((day) => found[day])
				.sort()
				.reverse(),
		};
	}
	if (id === 'recordings.listHours') {
		const found = await tools.rows(`/${camera}/recordings/summary`, {
			timezone,
		});
		return {
			days: found
				.sort((a, b) => (String(a.day) < String(b.day) ? 1 : -1))
				.slice(0, Number(args.days ?? 7))
				.map(({ day, events, hours }) => ({
					day,
					events,
					hours: list(hours).map(
						({ hour, events: seen, motion, objects, duration }) => ({
							hour: Number(hour),
							events: seen,
							motion,
							objects,
							recorded_seconds: duration,
						}),
					),
				})),
		};
	}
	if (id === 'recordings.list') {
		const found = await tools.rows(`/${camera}/recordings`, span);
		const offset = Number(args.offset ?? 0);
		return {
			total: found.length,
			recordings: found
				.slice(offset, offset + Number(args.limit ?? 100))
				.map((one) => ({
					start_time: iso(one.start_time),
					end_time: iso(one.end_time),
					size_mb: one.segment_size,
					motion: one.motion,
					objects: one.objects,
					loudness_dbfs: one.dBFS,
				})),
		};
	}
	if (id === 'recordings.listGaps') {
		const least = Number(args.min_seconds ?? 30);
		const found = await tools.rows('/recordings/unavailable', {
			...span,
			cameras: joined(cameras),
			scale: least,
		});
		return {
			gaps: found.map(({ start_time, end_time }) => ({
				start_time: iso(start_time),
				end_time: iso(end_time),
				seconds: Number(end_time) - Number(start_time),
			})),
		};
	}
	// The names here are those that people see.
	const [found, all] = await Promise.all([
		tools.read('/recordings/storage'),
		tools.configuration(),
	]);
	return {
		cameras: all.cameras.flatMap(([name, config]) => {
			const one = record(found)[String(config.friendly_name || name)];
			if (one === undefined) return [];
			const { usage, bandwidth, usage_percent } = record(one);
			return [
				{
					name,
					used_mb: usage ?? 0,
					mb_per_hour: bandwidth,
					percent_of_disk: usage_percent,
				},
			];
		}),
	};
}

async function deleteRecordings(args: Loose, tools: Tools) {
	const { start_time, end_time, cameras, keep } = args;
	await tools.cameras(cameras);
	const names = [...new Set(strings(cameras))];
	if (names.join() === 'all')
		tools.stop(
			'Frigate takes the name all for every camera, so the recordings of the others would go too',
		);
	const sent = given({ cameras: names.join(','), keep: joined(keep) });
	const reply = await tools.call(sent, {
		path: `/api/recordings/start/${seconds(start_time)}/end/${seconds(end_time)}`,
		query: Object.keys(sent),
	});
	const { success, message } = record(reply);
	const [, deleted, failed] =
		/deleted (\d+) recording\(s\)(?:.*?(\d+) error)?/.exec(String(message)) ??
		[];
	if (
		success !== true ||
		(deleted === undefined && !/No recordings found/i.test(String(message)))
	)
		tools.unsure('its reply could not be read');
	if (Number(failed ?? 0) > 0)
		tools.unsure(`${failed} of the pieces could not be deleted`);
	return { deleted: Number(deleted ?? 0) };
}

async function readExports(id: Id, args: Loose, tools: Tools) {
	if (id === 'exports.list') {
		await tools.cameras(args.cameras);
		const found = await tools.rows('/exports', {
			export_case_id: args.case_id === null ? 'unassigned' : args.case_id,
			cameras: joined(args.cameras),
			start_date: seconds(args.after),
			end_date: seconds(args.before),
		});
		const offset = Number(args.offset ?? 0);
		return {
			total: found.length,
			exports: found
				.slice(offset, offset + Number(args.limit ?? 50))
				.map(exported),
		};
	}
	const { export_id } = args;
	const [found, job] = await Promise.all([
		tools.export(export_id),
		tools.find(`/jobs/export/${export_id}`),
	]);
	const {
		status,
		progress_percent,
		name,
		camera,
		request_start_time,
		export_case_id,
	} = record(job);
	const active = ['pending', 'queued', 'running'].includes(String(status));
	const failed = status === 'failed' || status === 'cancelled';
	// A job that is done stays for some seconds, also when its export has been deleted.
	if (!found && !active && !failed)
		return tools.stop('there is no such export. One that failed is gone too');
	if (id === 'exports.getVideo') {
		const name = String(found?.video_path ?? '')
			.split('/')
			.at(-1);
		if (!found || found.in_progress || active || !name)
			return tools.stop(
				'the video is still being made. exports.get tells when it is ready',
			);
		return tools.file(`/exports/${path(name)}`);
	}
	return {
		...exported(
			found ?? {
				id: export_id,
				name,
				camera,
				date: request_start_time,
				export_case: export_case_id,
			},
		),
		in_progress: undefined,
		status: active
			? status === 'running'
				? 'running'
				: 'queued'
			: failed
				? 'failed'
				: found?.in_progress
					? 'running'
					: 'done',
		progress_percent: active ? progress_percent : undefined,
	};
}

async function changeExports(id: Id, args: Loose, tools: Tools) {
	const { export_id, case_id, camera } = args;
	const known = async () => {
		if (
			case_id !== undefined &&
			case_id !== null &&
			!(await tools.rows('/cases')).some((one) => one.id === case_id)
		)
			tools.stop('there is no such case. cases.list shows them');
	};
	if (id === 'exports.create') {
		await tools.cameras(camera);
		await known();
		const reply = await tools.change(
			`/export/${camera}/start/${seconds(args.start_time)}/end/${seconds(args.end_time)}`,
			given({
				source: args.source ?? 'recordings',
				name: args.name,
				export_case_id: case_id,
			}),
		);
		if (typeof reply.export_id !== 'string')
			tools.unsure('it gave no id. exports.list shows whether it is there');
		return { export_id: reply.export_id, status: 'queued' };
	}
	if (id === 'exports.rename') {
		const { changed, ...one } = await tools.settle(
			async () =>
				(await tools.export(export_id)) ??
				tools.stop('there is no such export. exports.list shows them'),
			(now) => now.name === args.name,
			() => tools.change(`/export/${export_id}/rename`, { name: args.name }),
		);
		return { ...exported(one), changed };
	}
	const ids = [...new Set(strings(args.export_ids))];
	const look = async () =>
		(await tools.rows('/exports')).filter((one) =>
			ids.includes(String(one.id)),
		);
	const now = await look();
	const missing = ids.find((one) => !now.some((known) => known.id === one));
	if (missing !== undefined)
		tools.stop(`there is no export with id ${missing}`);
	if (id === 'exports.delete') {
		if (now.some((one) => one.in_progress))
			tools.stop('one of them is still being made. Wait until it is ready');
		await tools.change('/exports/delete', { ids });
		if (!(await tools.shows(look, (left) => !left.length)))
			tools.unsure('some are still there');
		return null;
	}
	await known();
	const isSo = (all: Loose[]) =>
		all.length === ids.length &&
		all.every((one) => (one.export_case ?? null) === case_id);
	if (isSo(now)) return { exports: now.map(exported), changed: false };
	await tools.change('/exports/reassign', { ids, export_case_id: case_id });
	const after = await tools.shows(look, isSo);
	return after
		? { exports: after.map(exported), changed: true }
		: tools.unsure('not all of them are there');
}

async function changeCases(id: Id, args: Loose, tools: Tools) {
	if (id === 'cases.create') {
		const made = record(
			await tools.call(
				{ body: given({ name: args.name, description: args.description }) },
				{ whole: true },
			),
		);
		return typeof made.id === 'string'
			? folder(made)
			: tools.unsure('it gave no id. cases.list shows whether it is there');
	}
	const { case_id, delete_exports, ...rest } = args;
	const look = () => tools.find(`/cases/${case_id}`);
	const now =
		(await look()) ??
		tools.stop('there is no such case. cases.list shows them');
	if (id === 'cases.delete') {
		// Frigate gives up the exports that wait to be made for a case that goes.
		if (
			(await tools.rows('/jobs/export')).some(
				(one) => one.export_case_id === case_id,
			)
		)
			tools.stop(
				'an export for it is still being made. Wait until it is ready',
			);
		const { success } = record(
			await tools.call(
				{ delete_exports: String(delete_exports) },
				{ path: `/api/cases/${case_id}`, query: ['delete_exports'] },
			),
		);
		if (success !== true) tools.unsure('its reply could not be read');
		if (!(await tools.shows(async () => (await look()) === undefined, Boolean)))
			tools.unsure('the case is still there');
		return null;
	}
	const wanted = given(rest);
	const isSo = (one: Loose) =>
		Object.entries(wanted).every(
			([name, value]) => (one[name] ?? '') === value,
		);
	if (isSo(now)) return { ...folder(now), changed: false };
	await tools.change(`/cases/${case_id}`, wanted);
	const after = await tools.shows(
		look,
		(one) => one !== undefined && isSo(one),
	);
	return after
		? { ...folder(after), changed: true }
		: tools.unsure('it shows other values than those sent');
}

const PICTURE = { body: 'multipart', files: ['file'], whole: false } as const;

/** Frigate learns the faces again after each change of them, and knows nobody meanwhile. */
async function recognize(
	args: Loose,
	tools: Tools,
	look: () => Promise<Map<string, string[]>>,
) {
	for (let left = 20; ; left--) {
		try {
			const { face_name, score } = record(
				await tools.call({ file: args.image }, PICTURE),
			);
			if (face_name === 'unknown') return { recognized: false, score };
			// It can go on with the faces from before a change.
			if (!(await look()).has(String(face_name)))
				tools.stop(
					'Frigate still goes by the faces from before the last change. It learns them again at the next change of a face, or after a restart',
				);
			return { recognized: true, name: face_name, score };
		} catch (error) {
			if (!(error instanceof ApiError && error.message.includes(NOT_KNOWN)))
				throw error;
			if (![...(await look()).keys()].some((name) => name !== 'train'))
				return { recognized: false };
			if (left <= 1)
				tools.stop(
					'Frigate is still learning the faces. Try again in a minute',
				);
			await wait(500);
		}
	}
}

async function useFaces(id: Id, args: Loose, tools: Tools) {
	const look = async () => {
		const found = await tools.read('/faces');
		if (!found || typeof found !== 'object' || Array.isArray(found))
			tools.stop('the faces could not be read');
		return new Map(
			Object.entries(record(found)).map(([name, images]) => [
				name,
				strings(images),
			]),
		);
	};
	if (id === 'faces.recognize') return recognize(args, tools, look);
	const now = await look();
	const { name, new_name } = args as { name: string; new_name: string };
	const mine = now.get(name);
	if (id === 'faces.list')
		return {
			people: [...now]
				.filter(([one]) => one !== 'train')
				.map(([one, images]) => ({ name: one, images })),
			unsorted_images: now.get('train')?.length ?? 0,
		};
	if (id === 'faces.addImage') {
		const other = [...now.keys()].find(
			(one) => one !== name && one.toLowerCase() === name.toLowerCase(),
		);
		if (other !== undefined)
			tools.stop(
				'there is a person with this name already, written with other capitals. Write it as faces.list shows it',
			);
		const { success } = record(
			await tools.call(
				{ file: args.image },
				{ ...PICTURE, path: `/api/faces/${path(name)}/register` },
			),
		);
		if (success !== true) tools.unsure('its reply could not be read');
		const after = await tools.shows(
			look,
			(all) => (all.get(name)?.length ?? 0) > (mine?.length ?? 0),
		);
		return after
			? { name, images: after.get(name), new_person: mine === undefined }
			: tools.unsure('the picture does not show up');
	}
	if (!mine)
		return tools.stop(
			'there is no person with this name. faces.list shows them',
		);
	if (id === 'faces.rename') {
		if (name === new_name) return { name, images: mine, changed: false };
		const other = [...now.keys()].find(
			(one) => one !== name && one.toLowerCase() === new_name.toLowerCase(),
		);
		if (other !== undefined)
			tools.stop(
				'there is a person with the new name already, or with other capitals in it, and their pictures would be mixed. faces.list shows them',
			);
		await tools.change(`/faces/${path(name)}/rename`, { new_name });
		const after = await tools.shows(
			look,
			(all) => all.has(new_name) && !all.has(name),
		);
		return after
			? { name: new_name, images: after.get(new_name), changed: true }
			: tools.unsure('the new name does not show up');
	}
	const images = [...new Set(strings(args.images))];
	const missing = images.findIndex((one) => !mine.includes(one));
	if (missing >= 0)
		tools.stop(
			`picture ${missing + 1} of ${images.length} is not one of this person. faces.list shows them`,
		);
	await tools.change(`/faces/${path(name)}/delete`, { ids: images });
	if (
		!(await tools.shows(
			look,
			(all) => !images.some((one) => all.get(name)?.includes(one)),
		))
	)
		tools.unsure('some are still there');
	return null;
}

async function searchMotion(id: Id, args: Loose, tools: Tools) {
	const { camera, job_id } = args;
	await tools.cameras(camera);
	if (id === 'motionSearch.start') {
		const reply = await tools.change(`/${camera}/search/motion`, {
			start_time: seconds(args.start_time),
			end_time: seconds(args.end_time),
			polygon_points: args.area,
			threshold: args.threshold ?? 30,
			min_area: args.min_area ?? 5,
			max_results: args.limit ?? 25,
		});
		return typeof reply.job_id === 'string'
			? { job_id: reply.job_id, status: 'queued' }
			: tools.unsure('it gave no id');
	}
	const look = async () => {
		// A search that failed says so with success false.
		const now = record(
			await tools.call(
				{},
				{
					method: 'GET',
					path: `/api/${camera}/search/motion/${job_id}`,
					body: undefined,
					query: [],
					riskLevel: 'read',
				},
			),
		);
		if (typeof now.status !== 'string')
			tools.stop('its state could not be read');
		return now;
	};
	const shown = (now: Loose) => ({
		status: now.status === 'success' ? 'done' : now.status,
		progress: now.progress,
		searched_until: iso(now.scanning_timestamp),
		found: list(now.results).map(({ timestamp, change_percentage }) => ({
			time: iso(timestamp),
			changed_percent: change_percentage,
		})),
	});
	if (id === 'motionSearch.get') return shown(await look());
	const { changed, ...now } = await tools.settle(
		look,
		({ status }) => !['pending', 'queued', 'running'].includes(String(status)),
		() => tools.change(`/${camera}/search/motion/${job_id}/cancel`),
	);
	return { ...shown(now), changed };
}

async function changeUsers(id: Id, args: Loose, tools: Tools) {
	const look = async () => tools.rows('/users');
	const shown = (all: Loose[]) =>
		all.map(({ username, role }) => ({ username, role }));
	if (id === 'users.list') return { users: shown(await look()) };
	const { username, role } = args;
	const [me, all] = await Promise.all([tools.read('/profile'), look()]);
	const own = record(me).username;
	if (typeof own !== 'string')
		tools.stop('it could not be read who is connected');
	if (username === own)
		tools.stop(
			'this is the user that Corsair signs in with, so it would shut itself out',
		);
	if (username === 'admin')
		tools.stop('Frigate does not change the user admin');
	const found =
		all.find((one) => one.username === username) ??
		tools.stop('there is no user with this name. users.list shows them');
	if (id === 'users.delete') {
		await tools.change(`/users/${path(username)}`);
		if (
			!(await tools.shows(
				look,
				(left) => !left.some((one) => one.username === username),
			))
		)
			tools.unsure('the user is still there');
		return null;
	}
	const roles = Object.keys(record((await tools.configuration()).auth.roles));
	if (!roles.includes(String(role)))
		tools.stop(`there is no such role. This Frigate has ${roles.join(', ')}`);
	if (found.role === role) return { username, role, changed: false };
	await tools.change(`/users/${path(username)}/role`, { role });
	const after = await tools.shows(look, (now) =>
		now.some((one) => one.username === username && one.role === role),
	);
	return after
		? { username, role, changed: true }
		: tools.unsure('the user has another role');
}

/** Frigate deletes a role together with its last camera. Whoever had it is a viewer from the next sign-in on, and sees every camera. */
async function deleteCamera({ camera, delete_exports }: Loose, tools: Tools) {
	const [config, users] = await Promise.all([
		tools.configuration(),
		tools.rows('/users'),
	]);
	await tools.camera(camera, config);
	if (!config.auth.roles)
		tools.stop('it could not be read which roles see this camera');
	const roles = Object.entries(record(config.auth.roles)).flatMap(
		([role, seen]) =>
			strings(seen).length && strings(seen).every((one) => one === camera)
				? [role]
				: [],
	);
	const held = users
		.map(({ role }) => String(role))
		.filter((role) => roles.includes(role));
	if (held.length)
		tools.stop(
			`${held.length === 1 ? '1 user has' : `${held.length} users have`} the role ${[...new Set(held)].join(' or ')}, which Frigate deletes with its last camera. They would then see every camera. Give them another role first`,
		);
	const { success } = record(
		await tools.call(
			{ delete_exports: String(delete_exports) },
			{ path: `/api/cameras/${camera}`, query: ['delete_exports'] },
		),
	);
	if (success !== true) tools.unsure('its reply could not be read');
	const gone = await tools.shows(
		async () =>
			(await tools.configuration()).cameras.every(([name]) => name !== camera),
		Boolean,
	);
	return gone ? null : tools.unsure('the camera is still there');
}

async function changeCamera(args: Loose, tools: Tools) {
	const { camera, ...rest } = args;
	const wanted = given(rest);
	const config = await tools.camera(camera);
	const now = switches(config);
	const names = FEATURES.filter(
		(name) => wanted[name] !== undefined && wanted[name] !== now[name],
	);
	const next = { ...now, ...wanted };
	const fixed = fixedOff(config).find(
		(name) => wanted[name] === true && names.includes(name),
	);
	if (fixed)
		tools.stop(
			`${fixed} is off in the configuration file, and Frigate only switches on what is on there. Change it in the settings of Frigate`,
		);
	if (next.detect === true && wanted.motion === false)
		tools.stop('motion can only be off while detect is off');
	if (wanted.birdseye_mode !== undefined && next.birdseye !== true)
		tools.stop('birdseye_mode only counts while birdseye is on');
	// Switching notifications ends a pause, which the values do not show.
	if (wanted.notifications !== undefined && !names.includes('notifications'))
		names.push('notifications');
	const sent: string[] = [];
	for (const name of names) {
		const value = wanted[name];
		try {
			await tools.change(`/camera/${camera}/set/${name}`, {
				value:
					typeof value === 'boolean'
						? value
							? 'ON'
							: 'OFF'
						: String(value).toUpperCase(),
			});
		} catch (error) {
			if (!sent.length) throw error;
			tools.unsure(
				`only for ${sent.join(', ')}. Then ${name} failed: ${tools.why(error)}`,
			);
		}
		sent.push(name);
	}
	const look = async () => switches(await tools.camera(camera));
	const isSo = (one: Loose) =>
		Object.entries(wanted).every(([name, value]) => one[name] === value);
	const after = names.length ? await tools.shows(look, isSo) : now;
	if (!after) return tools.unsure('it shows other values than those sent');
	return {
		name: camera,
		settings: after,
		changed: FEATURES.some((name) => after[name] !== now[name]),
	};
}

async function setArea(args: Loose, tools: Tools) {
	const { camera, area, enabled } = args;
	const kind = args.kind as keyof typeof KINDS;
	const look = async () =>
		allAreas(await tools.camera(camera))[kind].find(
			({ name }) => name === area,
		) ??
		tools.stop(
			`this camera has no ${kind.replace('_', ' ')} with this name. cameras.get shows them`,
		);
	const now = await look();
	if (enabled && !now.enabled && now.fixed)
		tools.stop(
			'it is off in the configuration file, and Frigate only switches on what is on there. Change it in the settings of Frigate',
		);
	const after = await tools.settle(
		look,
		(one) => one.enabled === enabled,
		() =>
			tools.change(`/camera/${camera}/set/${kind}/${area}`, {
				value: enabled ? 'ON' : 'OFF',
			}),
	);
	return { camera, kind, area, enabled: after.enabled, changed: after.changed };
}

async function useProfiles(id: Id, args: Loose, tools: Tools) {
	const look = async () => {
		const found = record(await tools.read('/profiles'));
		if (!Array.isArray(found.profiles))
			tools.stop('the profiles could not be read');
		const last = record(found.last_activated);
		return {
			active: found.active_profile ?? null,
			profiles: list(found.profiles).map(({ name, friendly_name }) => ({
				name,
				friendly_name,
				last_activated: iso(last[String(name)]),
			})),
		};
	};
	if (id === 'profiles.list') return look();
	const { profile } = args;
	const now = await look();
	if (profile !== null && !now.profiles.some(({ name }) => name === profile))
		tools.stop('there is no such profile. profiles.list shows them');
	// It goes out for the same profile too, because that takes back what cameras.updateSettings changed.
	const cameras = async () =>
		JSON.stringify(
			(await tools.configuration()).cameras.map(([name, config]) => [
				name,
				switches(config),
			]),
		);
	const before = await cameras();
	await tools.change('/camera/*/set/profile', { value: profile ?? 'none' });
	const after = await tools.shows(look, (one) => one.active === profile);
	if (!after) return tools.unsure('another profile is active');
	return {
		active: after.active,
		changed: now.active !== profile || before !== (await cameras()),
	};
}

async function perform(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const { event_id, review_id } = args;
	switch (id) {
		case 'account.get': {
			const { username, role, allowed_cameras } = record(
				await tools.read('/profile'),
			);
			return { username, role, cameras: strings(allowed_cameras) };
		}
		case 'server.getStats':
			return stats(await tools.read('/stats'));
		case 'server.getLogs': {
			const { totalLines, lines } = record(
				await tools.read(`/logs/${args.service}`, {
					start: -Number(args.lines ?? 100),
				}),
			);
			if (!Array.isArray(lines)) tools.stop('the log could not be read');
			return { total: totalLines, lines: strings(lines).map(logLine) };
		}
		case 'server.restart': {
			if ((await tools.rows('/jobs/export')).length)
				tools.stop(
					'an export is being made, and it would be lost. Wait until it is ready',
				);
			await tools.change('/restart');
			return { restarting: true };
		}
		case 'profiles.list':
		case 'profiles.activate':
			return useProfiles(id, args, tools);
		case 'labels.list':
			await tools.cameras(args.camera);
			return { labels: await tools.words('/labels', { camera: args.camera }) };
		case 'labels.listSubLabels':
			return {
				sub_labels: await tools.words('/sub_labels', { split_joined: 1 }),
			};
		case 'labels.listPlates':
			return {
				license_plates: await tools.words('/recognized_license_plates', {
					split_joined: 1,
				}),
			};
		case 'labels.listAttributes':
			return { models: await models(args.label, tools) };
		case 'cameras.list': {
			const [{ cameras }, now] = await Promise.all([
				tools.configuration(),
				tools.read('/stats'),
			]);
			return {
				cameras: cameras.map(([name, config]) =>
					camera(name, config, record(record(now).cameras)[name]),
				),
			};
		}
		case 'cameras.get': {
			const [config, now] = await Promise.all([
				tools.camera(args.camera),
				tools.read('/stats'),
			]);
			return cameraDetails(
				String(args.camera),
				config,
				record(record(now).cameras)[String(args.camera)],
			);
		}
		case 'cameras.getLatestImage': {
			await tools.cameras(args.camera);
			const { online } = health(
				record(record(await tools.read('/stats')).cameras)[String(args.camera)],
			);
			// Frigate would give an old picture, or one with the word error.
			if (!online)
				tools.stop(
					'the camera gives no picture now. cameras.get shows how it runs',
				);
			return tools.file(`/api/${args.camera}/latest.jpg`, {
				bbox: flag(args.boxes),
				timestamp: flag(args.timestamp),
				zones: flag(args.zones),
				mask: flag(args.masks),
				motion: flag(args.motion),
				height: args.height,
				quality: args.quality,
			});
		}
		case 'cameras.updateSettings':
			return changeCamera(args, tools);
		case 'cameras.setAreaEnabled':
			return setArea(args, tools);
		case 'cameras.delete':
			return deleteCamera(args, tools);
		case 'events.list':
		case 'events.search':
		case 'events.listLatest':
		case 'events.summary':
			return readEvents(id, args, tools);
		case 'events.get':
			return event(await tools.event(event_id));
		case 'events.getTimeline':
			return {
				steps: (
					await tools.rows('/timeline', {
						source_id: joined(args.event_ids),
						limit: 2000,
					})
				).map(step),
			};
		case 'events.getSnapshot':
			return tools.file(`/api/events/${event_id}/snapshot.jpg`, {
				bbox: flag(args.box),
				crop: flag(args.crop),
				timestamp: flag(args.timestamp),
				height: args.height,
				quality: args.quality,
			});
		case 'events.getThumbnail':
			return tools.file(`/api/events/${event_id}/thumbnail.jpg`);
		case 'events.getClip':
			return tools.file(`/api/events/${event_id}/clip.mp4`, {
				padding: args.padding_seconds,
			});
		case 'events.create':
			return createEvent(args, tools);
		case 'events.setAttributes':
			return setAttributes(args, tools);
		case 'events.delete':
			return deleteEvents(args, tools);
		case 'events.end':
		case 'events.keep':
		case 'events.unkeep':
		case 'events.setSubLabel':
		case 'events.setPlate':
		case 'events.setDescription':
		case 'events.writeDescription':
			return changeEvent(id, args, tools);
		case 'reviews.list': {
			await tools.cameras(args.cameras);
			const limit = Number(args.limit ?? 50);
			const found = await tools.rows('/review', {
				cameras: joined(args.cameras),
				labels: joined(args.labels),
				zones: joined(args.zones),
				severity: args.severity,
				reviewed: flag(args.reviewed),
				after: seconds(args.after),
				before: seconds(args.before),
				limit: limit + 1,
			});
			const { items, has_more } = page(found, limit);
			return { reviews: items.map(review), has_more };
		}
		case 'reviews.get':
			return review(await tools.read(`/review/${review_id}`));
		case 'reviews.getByEvent':
			return review(await tools.read(`/review/event/${event_id}`));
		case 'reviews.summary':
			await tools.cameras(args.cameras);
			return reviewCounts(
				await tools.read('/review/summary', {
					cameras: joined(args.cameras),
					labels: joined(args.labels),
					zones: joined(args.zones),
					timezone: args.time_zone ?? 'UTC',
				}),
			);
		case 'reviews.getClip':
			return tools.file(`/api/review/${review_id}/clip.mp4`, {
				padding: args.padding_seconds,
			});
		case 'reviews.setReviewed':
		case 'reviews.delete':
			return changeReviews(id, args, tools);
		case 'reviews.summarize': {
			const { summary } = await tools.change(
				`/review/summarize/start/${seconds(args.start_time)}/end/${seconds(args.end_time)}`,
			);
			return typeof summary === 'string'
				? { summary }
				: tools.unsure('it gave no summary');
		}
		case 'recordings.listDays':
		case 'recordings.listHours':
		case 'recordings.list':
		case 'recordings.listGaps':
		case 'recordings.getStorage':
			return readRecordings(id, args, tools);
		case 'recordings.getImage':
			await tools.cameras(args.camera);
			return tools.file(
				`/api/${args.camera}/recordings/${seconds(args.time)}/snapshot.jpg`,
				{ height: args.height },
			);
		case 'recordings.getClip':
			await tools.cameras(args.camera);
			return tools.file(
				`/api/${args.camera}/start/${seconds(args.start_time)}/end/${seconds(args.end_time)}/clip.mp4`,
			);
		case 'recordings.delete':
			return deleteRecordings(args, tools);
		case 'exports.list':
		case 'exports.get':
		case 'exports.getVideo':
			return readExports(id, args, tools);
		case 'exports.create':
		case 'exports.rename':
		case 'exports.move':
		case 'exports.delete':
			return changeExports(id, args, tools);
		case 'cases.list':
			return { cases: (await tools.rows('/cases')).map(folder) };
		case 'cases.create':
		case 'cases.update':
		case 'cases.delete':
			return changeCases(id, args, tools);
		case 'faces.list':
		case 'faces.recognize':
		case 'faces.addImage':
		case 'faces.rename':
		case 'faces.deleteImages':
			return useFaces(id, args, tools);
		case 'motionSearch.start':
		case 'motionSearch.get':
		case 'motionSearch.cancel':
			return searchMotion(id, args, tools);
		case 'users.list':
		case 'users.setRole':
		case 'users.delete':
			return changeUsers(id, args, tools);
	}
}
