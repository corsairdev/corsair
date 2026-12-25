import type { routes } from './endpoints/routes';
import { routes as table } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// What Smallest AI says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/creator-left|creator-lacks-key-access/i,
		'the person who made this API key left, or may not hold keys any more. Make a new key',
	],
	[/Do Not Call/i, 'this number is on the do-not-call list'],
	[
		/not one of your outbound numbers|No caller ID|at least one number to call from/i,
		'fromNumber has to be one of your numbers, exactly as numbers.list shows it',
	],
	[/Invalid phone number/i, 'the phone number is not valid'],
	[/is archived/i, 'the agent is archived. agents.restore brings it back'],
	[/already (archived|active)/i, 'the agent is in this state already'],
	[
		/associated with the .*campaign|campaign with this audience|live campaign/i,
		'a campaign still uses it. Finish or delete the campaign first',
	],
	[
		/connected to an agent|answers on it or dials from it|references? it/i,
		'an agent still uses it. Take it out of the agent first',
	],
	[
		/Already answered by another agent/i,
		'another agent answers there. Use numbers.detach on that agent first',
	],
	[
		/already in use|already exists?|branch_name_exists/i,
		'there is one like this already',
	],
	[
		/insufficient credits|limit reached|quota/i,
		'your credits or the limits of your plan are used up',
	],
	[
		/draft ?conflict|base_revision_unavailable/i,
		'somebody changed the draft in the meantime. Read drafts.get again',
	],
	[/scan(ning)?\b/i, 'a security check still runs. Try again in a moment'],
	[
		/scope-denied|full-access API key/i,
		'the API key is restricted and may not do this',
	],
	[
		/permission-denied|don't have permission/i,
		'the person who made the API key may not do this. An Owner or Admin may',
	],
	[
		/not found|does not exist/i,
		'there is no such record, or this key cannot see it',
	],
];

// The body of a failed reply can be anything: {errors: ["..."], error_type, message} or {errors: [{path, message}]}.
function problem(_status: number, body: unknown): Problem {
	const { errors, error_type, error_code, message, error } = Object(body);
	const list = Array.isArray(errors) ? errors : [];
	const said = [error_type, message, error, ...list]
		.filter((part) => typeof part === 'string')
		.join(' ');
	return {
		code: error_type ?? error_code,
		text: SAYS.find(([says]) => says.test(said))?.[1],
		fields: list
			.map((issue) => Object(issue).path)
			.map((path) => (Array.isArray(path) ? path.join('.') : path)),
	};
}

const HIDDEN = '[hidden]';
/** An address without a login, and without the values behind its question mark. */
function address(raw: string) {
	return raw
		.replace(/^([a-z]+:\/\/)[^/?#]*@/i, '$1')
		.replace(/([?&][^=&#]+)=[^&#]*/g, `$1=${HIDDEN}`);
}
/** Header and address values of tools, and signing secrets, are keys more often than not. Their names stay. */
// A reply can have any shape here, before its schema has seen it.
function clean(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(clean);
	if (typeof value !== 'object' || value === null) return value;
	// A request that a tool or an agent makes has a method beside its address, a webhook its events.
	const request = 'method' in value || 'subscriptions' in value;
	const { path, key, section } = value as Loose;
	const place = [section, path, key].flat().join('.');
	const secret = /headers|queryParams|requestBody|preCallAPI|url/i.test(place);
	return Object.fromEntries(
		Object.entries(value).map(([name, part]) => {
			if (
				/^(decryptedSecretKey|secretKey|signingSecret|authPassword|sipPassword)$/.test(
					name,
				)
			)
				return [name, part && HIDDEN];
			// What the caller saved about a person or a call, under names of their own.
			if (/^(variables|defaultVariables|members)$/.test(name))
				return [name, part];
			if (/^(headers|headersArray|queryParams)$/.test(name))
				return [name, names(part)];
			if (/^(requestBody|body)$/.test(name) && request)
				return [name, names(part)];
			if (name === 'url' && request && typeof part === 'string')
				return [name, address(part)];
			// What branches.compare shows of one setting.
			if (secret && /^(before|after|from|to|old|new|a|b)(Value)?$/.test(name))
				return [name, part && HIDDEN];
			return [name, clean(part)];
		}),
	);
}
/** Keeps the names and hides the values. */
function names(part: unknown) {
	if (Array.isArray(part))
		return part.map((entry) => ({ ...Object(entry), value: HIDDEN }));
	return part && typeof part === 'object'
		? Object.fromEntries(Object.keys(part).map((name) => [name, HIDDEN]))
		: part && HIDDEN;
}

/** The server of an address. A placeholder in it makes it differ from every other. */
function host(address: unknown) {
	try {
		return new URL(String(address)).host;
	} catch {
		return address;
	}
}

const AUDIO: Record<string, string> = {
	mp3: 'audio/mpeg',
	wav: 'audio/wav',
	pcm: 'audio/pcm',
	ulaw: 'audio/basic',
	alaw: 'audio/x-alaw',
};

type Call = (
	name: Id,
	sent: Loose,
	more?: Pick<Target, 'query' | 'file'>,
) => Promise<unknown>;

export async function send(resolved: string, id: Id, args: Loose) {
	const { key } = JSON.parse(resolved);
	const target = {
		base: 'https://api.smallest.ai',
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	const call: Call = (name, sent, more) =>
		run(id, table[name], { ...target, ...more }, sent, problem);
	return id === 'speech.create' || id === 'campaigns.exportCalls'
		? ask(call, id, args)
		: clean(await ask(call, id, args));
}

async function ask(call: Call, id: Id, args: Loose) {
	switch (id) {
		case 'agents.duplicate': {
			const { data } = Object(await call('account.get', {}));
			const { organizationId } = Object(data);
			if (typeof organizationId !== 'string')
				throw new Error(
					'Your organization could not be read, so nothing was copied.',
				);
			return call(id, { ...args, targetOrganizationId: organizationId });
		}
		case 'agents.archive':
			return call(id, args, { query: { on: 'true' } });
		case 'agents.restore':
			return call(id, args, { query: { on: 'false' } });
		case 'campaigns.exportPeople':
			return call(id, args, { query: { format: 'json' } });
		case 'calls.startTest':
			return call(id, { ...args, mode: 'telephony' });
		case 'drafts.save': {
			const { prompt, toolRefs, dispositionMetrics, ...rest } = args;
			return call(id, {
				...rest,
				singlePromptConfig: prompt ? { prompt, toolRefs } : undefined,
				postCallAnalyticsConfig: dispositionMetrics && { dispositionMetrics },
			});
		}
		case 'knowledge.update': {
			// The API wants the name each time, and does not say what happens to a description left out.
			const { knowledgeBaseId } = args;
			const { data } = Object(await call('knowledge.get', { knowledgeBaseId }));
			const { name, description } = Object(data);
			if (typeof name !== 'string')
				throw new Error(
					'The knowledge base could not be read, so nothing was changed.',
				);
			return call(id, { name, description, ...args });
		}
		case 'tools.create':
			return call(id, { definition: args });
		case 'tools.update': {
			// The API takes the whole tool, so what is left out has to be sent again.
			const { toolId, ...changes } = args;
			const { data } = Object(await call('tools.list', {}));
			const tool = (Array.isArray(data) ? data : []).find(
				(entry) => Object(entry).toolId === toolId,
			);
			const old = Object(Object(tool).definition);
			if (typeof old.type !== 'string')
				throw new Error(
					'There is no such tool, or it could not be read, so nothing was changed.',
				);
			// Saving a masked value would break the tool.
			if (
				/[*•]{3}|redacted|\[hidden\]/i.test(
					JSON.stringify([old.headers, old.headersArray, old.queryParams]),
				)
			)
				throw new Error(
					'Smallest AI hides header values of this tool, so they would be lost. Nothing was changed. Change it in Smallest AI.',
				);
			const holds = [old.headers, old.headersArray, old.queryParams].some(
				(part) => Object.keys(Object(part)).length,
			);
			const signs =
				![undefined, 'none'].includes(Object(old.auth).type) && !changes.auth;
			if (
				changes.url &&
				host(changes.url) !== host(old.url) &&
				(holds || signs)
			)
				throw new Error(
					'This tool sends a sign-in, headers or address values, which would go to another server. Nothing was changed. Make a new tool for it.',
				);
			return call(id, { toolId, definition: { ...old, ...changes } });
		}
		case 'voices.clone':
			return call(id, { ...args, model: 'lightning-v3.1-pro' });
		case 'speech.transcribe': {
			const { file, ...rest } = args;
			return call(id, { ...rest, body: file });
		}
		case 'speech.create': {
			// The reply does not name its file, and Smallest AI makes raw pcm if no format is asked for.
			const { output_format = 'mp3' } = args;
			const file = {
				contentType: AUDIO[String(output_format)] ?? 'application/octet-stream',
				filename: `speech.${output_format}`,
			};
			return call(
				id,
				{ model: 'lightning_v3.1_pro', ...args, output_format },
				{ file },
			);
		}
	}
	return call(id, args);
}
