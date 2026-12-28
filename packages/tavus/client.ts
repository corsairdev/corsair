import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import type { routes } from './endpoints/routes';
import { routes as table } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// What Tavus says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	// First, as such a text can speak of a rate limit as well.
	[
		/(daily|monthly|per (day|month))[^.]{0,40}(quota|limit)|(quota|limit)[^.]{0,40}(daily|monthly|per (day|month))/i,
		'the minutes or limits of your plan are used up, or it does not have this',
	],
	// A short wait helps here, unlike with the limits of a plan.
	[
		/rate.?limit|too many requests|per (second|minute)/i,
		'too many requests, wait before the next one',
	],
	[
		/changes in PAL Maker|maker_changes/i,
		'somebody changed this PAL in the PAL Maker and has not saved it yet. Save or drop that there first',
	],
	[
		/maximum concurrent|concurren/i,
		'as many conversations run already as your plan allows. End one first',
	],
	[
		/out of .*(credit|minute)|insufficient|quota|usage limit|payment|billing|upgrade/i,
		'the minutes or limits of your plan are used up, or it does not have this',
	],
	[/voice.*(in use|referenced)|used_by/i, 'a PAL or a face still uses it'],
	[
		/username.*(taken|not available|reserved)|already taken/i,
		'the name is taken',
	],
	[
		/conferencing/i,
		'the PAL has no meeting email, or no face. Use pals.setMeetingEmail',
	],
	[
		/already exists?|duplicate|must be unique/i,
		'there is one like this already',
	],
	[
		/room is no longer available|already ended|not active/i,
		'the conversation is over',
	],
	[/raven-2/i, 'this needs the perception_model raven-2'],
	[
		/not found|does not exist|^Invalid \w+_id$|Unknown skill/i,
		'there is no such record, or this key cannot see it',
	],
];

// The body of a failed reply can be anything: {message}, {error} or {error: "Bad Request. {'field': [...]}"}.
function problem(status: number, body: unknown): Problem {
	if (status === 412)
		return {
			text: 'somebody else changed it in the same moment, so nothing was changed. Read it again and repeat',
		};
	const { message, error, conflict, used_by } = Object(body);
	const said = [message, error, conflict, used_by && 'used_by']
		.filter((part) => typeof part === 'string')
		.join(' ');
	return {
		text: SAYS.find(([says]) => says.test(said))?.[1],
		// Field names stand in quotes before a colon.
		fields: [...said.matchAll(/'([a-z][a-z0-9_]{1,40})': ?[[{]/g)].map(
			([, name]) => name,
		),
	};
}

const HIDDEN = '[hidden]';
/** The server of an address. Its path can hold a secret as well as its values, as in the webhooks of Slack. */
function address(raw: string) {
	const [, scheme, server, rest] =
		/^([a-z][a-z0-9+.-]*:\/\/)(?:[^/?#]*@)?([^/?#]*)(.*)$/is.exec(raw) ?? [];
	if (!scheme) return HIDDEN;
	return `${scheme}${server}${rest && rest !== '/' ? `/${HIDDEN}` : rest}`;
}
/** What a read hides would break a live PAL or tool if it was saved. Three stars in a prompt are fine, in an address or a list of values they are not. */
function refuseHidden(value: unknown, name = ''): void {
	if (Array.isArray(value))
		for (const entry of value) refuseHidden(entry, name);
	else if (value && typeof value === 'object')
		for (const [key, part] of Object.entries(value))
			refuseHidden(
				part,
				/^(query_params|body_template)$/.test(name) ? name : key,
			);
	else if (
		typeof value === 'string' &&
		(/(\[|%5b)hidden(\]|%5d)/i.test(value) ||
			(/url$|^(query_params|body_template)$/.test(name) &&
				/(\*|%2a){3}/i.test(value)))
	)
		throw new Error(
			'A value holds [hidden] or ***, which stands for something the reply left out. Nothing was sent. Give the real value or leave the field out.',
		);
}
// A value in quotes, also in JSON inside a text, where backslashes stand before its quotes.
// It ends at a quote with as many of them as the first one, not at a quote inside it,
// or where the text is cut off. A backslash at its end is there more than once.
const QUOTED = String.raw`(?<b>\\*)(?<q>["'])[^]*?(?:(?<!\\)(?:(?:\k<b>){2}\\\\)*\k<b>\k<q>|(?<!\\)(?!\k<b>)(?=\\*\k<q>)|$)`;
// A value behind the name of a secret, in quotes or without. Letters right behind the last
// quote belong to it too, as in 'pa'ss'.
const NAMED = new RegExp(
	String.raw`((?:key|secret|token|password|passwd|credentials?|authorization|signature|sig|session[-_ ]?id)[\\"']*(?: (?:provided|given|value|is))?\s*[=:]\s*)(${QUOTED}(?:\\*[^\s,;:)}\]"'\\][^\s"',;]*)?|\[hidden\](?=[\s"',;)}\]\\]|$)|(?:(?:Basic|Bearer|Digest|Token)\s+)?(?:[^\s"',;\\]|[,;]+(?=\\*[^\s"',;\\])|\\+(?!["'\\]))+)`,
	'gi',
);
/** Words that say what is wrong with a key and are none themselves. */
const STATE =
	/^[\\"']*(expired|invalid|missing|required|revoked|rejected|denied|unknown|not|no|none|null)[\\"'.,;)}\]]*$/i;
/** What another service said, without keys and email addresses and without what stands behind its server in an address. */
const told = (text: string) =>
	text
		.slice(0, 500)
		.replace(/\b[a-z][a-z0-9+.-]*:\/\/[^\s"'<>]+/gi, address)
		.replace(/(cookie[\\"']*\s*[=:]\s*).+/gi, `$1${HIDDEN}`)
		.replace(/\b(Bearer )(?:[^\s"'\\]|\\+(?!["'\\]))+/gi, `$1${HIDDEN}`)
		.replace(NAMED, (part, name, value) =>
			STATE.test(value) ? part : name + HIDDEN,
		)
		.replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, HIDDEN)
		// Long mixes of letters and digits are keys or ids, also without a name.
		.replace(/\b(?=[\w-]*\d)(?=[\w-]*[a-z])[\w-]{20,}/gi, HIDDEN);
/** Keeps the names and hides the values. */
// A part of a reply, which can have any shape before its schema has seen it.
function names(part: unknown) {
	return part && typeof part === 'object'
		? Object.fromEntries(Object.keys(part).map((name) => [name, HIDDEN]))
		: part && HIDDEN;
}
/** PALs hold keys of models and voices, tools hold keys and headers of the addresses they call. */
// A reply can have any shape here, before its schema has seen it.
function clean(value: unknown, name = ''): unknown {
	if (Array.isArray(value)) return value.map((entry) => clean(entry));
	if (typeof value !== 'object' || value === null) return value;
	// What a tool or an action after a conversation calls has a method beside its address.
	const request = 'method' in value || name === 'api';
	return Object.fromEntries(
		Object.entries(value).map(([name, part]) => {
			if (
				/^(api_key|callback_secret|oauth_state|password|meeting_token)$/.test(
					name,
				)
			)
				return [name, part && HIDDEN];
			if (/^(headers|query_params)$/.test(name)) return [name, names(part)];
			if (/^(auth|auth_config)$/.test(name))
				// The kind of sign-in stays.
				return [name, part && { type: Object(part).type }];
			if (/^(body|body_template)$/.test(name) && request)
				return [name, names(part)];
			if (
				typeof part === 'string' &&
				(/^(callback_url|webhook_url|base_url|server_url)$/.test(name) ||
					(name === 'url' && request))
			)
				return [name, address(part)];
			return [name, clean(part, name)];
		}),
	);
}

export function target(resolved: string): Target {
	const { key } = JSON.parse(resolved);
	return {
		base: 'https://tavusapi.com',
		headers: { 'x-api-key': key },
		secrets: [key],
	};
}

type More = Pick<Target, 'query' | 'heard'> & {
	/** The version of the record that this change was made for. */
	match?: string;
};
// Replies differ per operation, and their schemas check them later.
type Call = (name: Id, sent: Loose, more?: More) => Promise<unknown>;

export async function send(resolved: string, id: Id, args: Loose) {
	const to = target(resolved);
	const call: Call = (name, sent, { match, ...more } = {}) =>
		run(
			id,
			table[name],
			{
				...to,
				...more,
				headers: { ...to.headers, ...(match && { 'If-Match': match }) },
			},
			sent,
			problem,
		);
	refuseHidden(args);
	const reply = await ask(call, id, args);
	const shown = clean(reply);
	// Whoever starts a private conversation needs the token to let people in.
	const { meeting_token } = Object(reply);
	return id === 'conversations.create' && meeting_token
		? { ...Object(shown), meeting_token }
		: shown;
}

// A step can set any field of a PAL or a deployment, and these are of every kind.
export type Step = {
	op: 'add' | 'remove' | 'test';
	path: string;
	value?: unknown;
};

/** Tavus answers 304 when a record has these values already. That is no failure. */
async function patch(
	call: Call,
	id: Id,
	record: Record<string, string>,
	body: Step[],
	key?: string,
	match?: string,
) {
	try {
		return await call(id, { ...record, body }, { match });
	} catch (error) {
		if (error instanceof ApiError && error.status === 304)
			return {
				...record,
				...(key && { [key]: Object.values(record)[0] }),
				message: 'It has these values already',
			};
		throw error;
	}
}

// The record as Tavus has it now, which may lack any part.
const plain = (value: unknown): value is Loose =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

/** `add` sets a field whether it is there or not, but the object around it has to be there. */
function steps(
	now: Loose,
	wanted: Loose,
	clear: readonly string[] = [],
): Step[] {
	const out: Step[] = [];
	const { layers, ...rest } = wanted;
	for (const [name, value] of Object.entries(rest))
		if (value !== undefined) out.push({ op: 'add', path: `/${name}`, value });
	if (plain(layers)) {
		if (!plain(now.layers))
			out.push({ op: 'add', path: '/layers', value: layers });
		else
			for (const [layer, fields] of Object.entries(layers)) {
				if (!plain(fields)) continue;
				if (!plain(now.layers[layer]))
					out.push({ op: 'add', path: `/layers/${layer}`, value: fields });
				else
					for (const [name, value] of Object.entries(fields))
						if (value !== undefined)
							out.push({ op: 'add', path: `/layers/${layer}/${name}`, value });
			}
	}
	// A PAL has a voice of Tavus or one of another service, so the new one takes the place of the other.
	const { voice_id, external_voice_id } = Object(Object(layers).tts);
	const other = voice_id
		? ['layers.tts.external_voice_id']
		: external_voice_id
			? ['layers.tts.voice_id']
			: [];
	for (const name of new Set([...other, ...clear])) {
		const parts = name.split('.');
		// What stands there can be of any kind.
		const old = parts.reduce<unknown>(
			(part, key) => (plain(part) ? part[key] : undefined),
			now,
		);
		// Removing what is not there would be refused.
		if (old !== undefined && old !== null)
			out.push({ op: 'remove', path: `/${parts.join('/')}` });
	}
	return out;
}

const PICTURES = [
	'image/jpeg',
	'image/png',
	'image/webp',
	'image/heic',
	'image/heif',
];
const MB = 1024 * 1024;

/** The server of an address. A placeholder in it makes it differ from every other. */
function host(address: unknown) {
	try {
		return new URL(String(address)).host;
	} catch {
		return address;
	}
}

// The schemas of tools.create and tools.update have checked both.
const delivery = (api: unknown, connectors: unknown) =>
	api
		? { app_message: false, api }
		: connectors
			? { app_message: false, connectors }
			: undefined;

/** Whether the conversations of a day are limited. A limit per visitor or at the same time doesn't stop a day from getting expensive. */
const capped = (limits: unknown) => Number(Object(limits).daily_call_limit) > 0;
const pause = () => new Promise((done) => setTimeout(done, 1000));

// Replies differ per operation, and their schemas check them later.
async function ask(call: Call, id: Id, args: Loose): Promise<unknown> {
	const message = (event: string, properties?: Loose) =>
		call(id, {
			conversation_id: args.conversation_id,
			message_type: 'conversation',
			event_type: `conversation.${event}`,
			properties,
		});
	switch (id) {
		case 'guardrails.list':
			// Without it Tavus lists the older sets of guardrails.
			return call(id, args, { query: { legacy: 'false' } });
		case 'conversations.erase':
		case 'videos.erase':
		case 'faces.erase':
			return call(id, args, { query: { hard: 'true' } });
		case 'videos.create': {
			// Only here Tavus still has the older name for a face.
			const { face_id, ...rest } = args;
			return call(id, { ...rest, replica_id: face_id });
		}
		case 'faces.validateImage': {
			const { image, model } = args;
			// The input schema of a picture is FileInputSchema.
			const { file, bytes } = await resolveFileInput(image as FileInput, {
				maxBytes: 20 * MB,
				httpsOnly: true,
			});
			const mimeType = file.type.split(';')[0];
			if (!mimeType || !PICTURES.includes(mimeType))
				throw new Error('Give a JPEG, PNG, WebP or HEIC picture.');
			return call(id, {
				imageBase64: Buffer.from(bytes).toString('base64'),
				mimeType,
				model,
			});
		}
		case 'conversations.end': {
			const { conversation_id } = args;
			const over = async () => {
				const { status } = Object(
					await call('conversations.get', { conversation_id }),
				);
				return status === 'ended';
			};
			await call(id, args);
			for (let turn = 0; turn < 4; turn++) {
				if (turn) await pause();
				if (await over()) return { conversation_id, status: 'ended' };
			}
			throw new Error(
				'Tavus took the request, but the conversation has not ended, so it still costs minutes. Look at conversations.get and try again.',
			);
		}
		case 'conversations.sendMessage':
			return message('respond', { text: args.text });
		case 'conversations.speak':
			return message('echo', { modality: 'text', text: args.text, done: true });
		case 'conversations.interrupt':
			return message('interrupt');
		case 'conversations.setContext':
			return message(
				args.mode === 'replace'
					? 'overwrite_llm_context'
					: 'append_llm_context',
				{ context: args.context },
			);
		case 'pals.update': {
			const { pal_id, clear, ...wanted } = args;
			const now = Object(await call('pals.get', { pal_id }));
			// Without it, what a PAL has is unknown and could be overwritten.
			if (now.pal_id !== pal_id)
				throw new Error('The PAL could not be read, so nothing was changed.');
			const body = steps(now, wanted, clear as string[] | undefined);
			return body.length
				? patch(call, id, { pal_id: String(pal_id) }, body)
				: { pal_id, message: 'It has these values already' };
		}
		case 'pals.setMeetingEmail': {
			const { pal_id, username, allowlist = [] } = args;
			const { pal_id: found, layers } = Object(
				await call('pals.get', { pal_id }),
			);
			if (found !== pal_id)
				throw new Error('The PAL could not be read, so nothing was changed.');
			const conferencing = { username, allowlist };
			return patch(call, id, { pal_id: String(pal_id) }, [
				plain(layers)
					? { op: 'add', path: '/layers/conferencing', value: conferencing }
					: { op: 'add', path: '/layers', value: { conferencing } },
			]);
		}
		case 'pals.removeMeetingEmail': {
			const { pal_id } = args;
			const read = async () => {
				const now = Object(await call('pals.get', { pal_id }));
				if (now.pal_id !== pal_id)
					throw new Error(
						'The PAL could not be read, so it is not known whether it has a meeting email. Look at pals.get.',
					);
				return Object(now.layers).conferencing;
			};
			if (!(await read()))
				return { pal_id, message: 'It has no meeting email' };
			await patch(call, id, { pal_id: String(pal_id) }, [
				{ op: 'remove', path: '/layers/conferencing' },
			]);
			if (await read())
				throw new Error(
					'Tavus took the request, but the PAL still has its meeting email. Take it away in the PAL Maker, or name only yourself with pals.setMeetingEmail.',
				);
			return { pal_id, message: 'The meeting email is gone' };
		}
		case 'objectives.update': {
			const { objectives_id, clear, ...wanted } = args;
			const { data } = clear
				? Object(await call('objectives.get', { objectives_id }))
				: { data: {} };
			if (!plain(data))
				throw new Error(
					'The objective could not be read, so nothing was changed.',
				);
			const body = steps(data, wanted, clear as string[] | undefined);
			return body.length
				? patch(call, id, { objectives_id: String(objectives_id) }, body)
				: { objectives_id, message: 'It has these values already' };
		}
		case 'guardrails.update': {
			const { guardrail_id, ...wanted } = args;
			return patch(
				call,
				id,
				{ guardrail_id: String(guardrail_id) },
				steps({}, wanted),
				'uuid',
			);
		}
		case 'pronunciations.update': {
			const { dictionary_id, ...wanted } = args;
			return patch(
				call,
				id,
				{ dictionary_id: String(dictionary_id) },
				steps({}, wanted),
				'pronunciation_dictionary_id',
			);
		}
		case 'deployments.create':
			return call(id, { ...args, status: 'draft' });
		case 'deployments.update':
		case 'deployments.setStatus': {
			const { deployment_id, ...wanted } = args;
			const body: Step[] = [];
			let tag: string | undefined;
			const now = Object(
				await call(
					'deployments.get',
					{ deployment_id },
					{
						heard: (headers) => {
							tag = headers.get('ETag') ?? undefined;
						},
					},
				),
			);
			if (now.deployment_id !== deployment_id)
				throw new Error(
					'The deployment could not be read, so nothing was changed.',
				);
			if (wanted.limits && plain(now.limits)) {
				// One by one, so that the other limits stay.
				for (const [name, value] of Object.entries(Object(wanted.limits)))
					if (value !== undefined)
						body.push({ op: 'add', path: `/limits/${name}`, value });
				wanted.limits = undefined;
			}
			if (wanted.status === 'active' && !capped(now.limits))
				throw new Error(
					'This deployment has no daily_call_limit, so its visitors could use up all your minutes. Nothing was changed. Give it one with deployments.update first. The other limits do not cap a day.',
				);
			// Tavus then refuses the change when somebody else was faster.
			return patch(
				call,
				id,
				{ deployment_id: String(deployment_id) },
				[...steps({}, wanted), ...body],
				undefined,
				tag,
			);
		}
		case 'objectives.create':
			return call(id, { data: args.objectives });
		case 'connectors.check': {
			const reply = Object(await call(id, args));
			const { message } = Object(reply.error);
			return typeof message === 'string'
				? { ...reply, error: { ...reply.error, message: told(message) } }
				: reply;
		}
		case 'connectors.create': {
			const { sign_in, ...rest } = args;
			return call(id, { ...rest, auth_config: { type: sign_in } });
		}
		case 'tools.create': {
			const { api, connectors, ...rest } = args;
			return call(id, { ...rest, delivery: delivery(api, connectors) });
		}
		case 'tools.update': {
			const { api, connectors, tool_id, ...rest } = args;
			if (!api && !connectors) return call(id, args);
			// Tavus replaces the whole delivery, and shows the keys in it as stars.
			const now = Object(await call('tools.get', { tool_id }));
			if (now.tool_id !== tool_id)
				throw new Error('The tool could not be read, so nothing was changed.');
			const { auth, headers, ...old } = Object(now.delivery?.api);
			if (
				![undefined, 'none'].includes(auth?.type) ||
				Object.keys(Object(headers)).length
			)
				throw new Error(
					'This tool holds a key or headers, which would be lost. Nothing was changed. Change where it calls in Tavus.',
				);
			const moved = plain(api) && api.url && host(api.url) !== host(old.url);
			const sent = ['query_params', 'body_template'].filter(
				(name) => Object.keys(Object(old[name])).length && !Object(api)[name],
			);
			if (moved && sent.length)
				throw new Error(
					`This tool sends values that would go to another server. Nothing was changed. Give ${sent.join(' and ')} again with the new url.`,
				);
			// What the tool does not have comes back as null.
			const kept = Object.fromEntries(
				Object.entries(old).filter(([, value]) => value !== null),
			);
			const next = plain(api) ? { ...kept, ...api } : undefined;
			if (next && !next.url)
				throw new Error(
					'This tool calls no address yet, so give the url of api. Nothing was changed.',
				);
			// Tavus takes one way at a time. If it has saved app_message beside an address all the same, that stays.
			const both = next && old.url && now.delivery.app_message === true;
			return call(id, {
				tool_id,
				...rest,
				delivery: {
					...delivery(next, connectors),
					...(both && { app_message: true }),
				},
			});
		}
	}
	return call(id, args);
}
