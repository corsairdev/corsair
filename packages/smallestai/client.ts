import type { routes } from './endpoints/routes';
import { routes as table } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// What Smallest AI says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	// First, as its error_type can say rate limit as well.
	[
		/(daily|monthly|per (day|month))[^.]{0,40}(quota|limit)|(quota|limit)[^.]{0,40}(daily|monthly|per (day|month))/i,
		'your credits or the limits of your plan are used up',
	],
	// A short wait helps here, unlike with the limits of a plan.
	[
		/rate.?limit|too many requests|per (second|minute)/i,
		'too many requests, wait before the next one',
	],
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
/** The server of an address. Its path can hold a secret as well as its values, as in the webhooks of Slack. */
function address(raw: string) {
	const [, scheme, server, rest] =
		/^([a-z][a-z0-9+.-]*:\/\/)(?:[^/?#]*@)?([^/?#]*)(.*)$/is.exec(raw) ?? [];
	if (!scheme) return HIDDEN;
	return `${scheme}${server}${rest && rest !== '/' ? `/${HIDDEN}` : rest}`;
}
/** Stars or a mark in place of a value. */
const MASK = /(\*|•|%2a){3}|redacted|(\[|%5b)hidden(\]|%5d)/i;
/** What a read hides would break a live tool if it was saved. Three stars in a prompt are fine, in what a tool sends they are not. */
function refuseHidden(value: unknown, name = ''): void {
	if (Array.isArray(value))
		for (const entry of value) refuseHidden(entry, name);
	else if (value && typeof value === 'object')
		for (const [key, part] of Object.entries(value))
			refuseHidden(part, name === 'queryParams' ? name : key);
	else if (
		typeof value === 'string' &&
		(/(\[|%5b)hidden(\]|%5d)/i.test(value) ||
			(/^(url|queryParams|requestBody)$/.test(name) &&
				/(\*|%2a){3}/i.test(value)))
	)
		throw new Error(
			'A value holds [hidden] or ***, which stands for something the reply left out. Nothing was sent. Give the real value or leave the field out.',
		);
}
/** Header and address values of tools, and signing secrets, are keys more often than not. Their names stay. With `calls`, every address is one that Smallest AI calls. */
// A reply can have any shape here, before its schema has seen it.
function clean(value: unknown, part_of = '', calls = false): unknown {
	if (Array.isArray(value))
		return value.map((entry) => clean(entry, part_of, calls));
	if (typeof value !== 'object' || value === null) return value;
	// Elsewhere a request has a method beside its address, and a webhook its events.
	const request = calls || 'method' in value || 'subscriptions' in value;
	const { path, key, section } = value as Loose;
	// The changes that branches.compare shows stand below the name of their section.
	const inside = typeof section === 'string' ? section : part_of;
	const place = [inside, path, key].flat().join('.');
	const secret =
		/headers|queryParams|requestBody|pre_?call|url|(^|\.)body(\.|$)/i.test(
			place,
		);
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
			return [name, clean(part, inside, calls || name === 'preCallAPI')];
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

// Replies differ per operation, and their schemas check them later.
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
	refuseHidden(args);
	return id === 'speech.create' || id === 'campaigns.exportCalls'
		? ask(call, id, args)
		: clean(await ask(call, id, args), '', /^(webhooks|tools)\./.test(id));
}

/** Smallest AI knows no calling hours, so the start is checked here. */
function withinHours(hours: unknown, start: Date) {
	const { from, to, timeZone } = Object(hours);
	let time: string;
	try {
		time = start.toLocaleTimeString('en-GB', {
			timeZone,
			hour: '2-digit',
			minute: '2-digit',
		});
	} catch {
		throw new Error(
			'callingHours.timeZone is not a time zone. Nothing was started. Write it as America/New_York.',
		);
	}
	if (time < from || time > to)
		throw new Error(
			`It would be ${time} there, outside of callingHours. Nothing was started.`,
		);
}

// A part of a reply or of the arguments, which are loose here.
const plain = (value: unknown): value is Loose =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

// What Smallest AI uses when nothing else is set. It takes only the whole object.
const SWITCHING = {
	isEnabled: false,
	minWordsForDetection: 2,
	strongSignalThreshold: 0.7,
	weakSignalThreshold: 0.3,
	minConsecutiveForWeakThresholdSwitch: 2,
};
/** The parts of a draft that Smallest AI may replace as a whole. */
const WHOLE = ['synthesizer', 'smartTurnConfig', 'llmIdleTimeoutConfig'];

/** The settings a branch has now: those of its draft, or of its newest revision. */
async function settings(call: Call, { agentId, branchId }: Loose) {
	const { data } = Object(await call('branches.get', { agentId, branchId }));
	const { openDraftId, headRevisionId } = Object(Object(data).branch);
	const which = openDraftId
		? { draftId: openDraftId }
		: headRevisionId
			? { versionId: headRevisionId }
			: undefined;
	const agent =
		which && Object(await call('agents.get', { agentId, ...which })).data;
	const saved = Object(agent)._resolvedConfig;
	if (!plain(saved))
		throw new Error(
			'The saved settings could not be read, and the ones you left out might be lost. Nothing was changed.',
		);
	return saved;
}

/** Fills up what the caller changes with what is saved. */
async function draft(call: Call, args: Loose) {
	const { prompt, toolRefs, dispositionMetrics, ...rest } = args;
	const body: Loose = {
		...rest,
		singlePromptConfig: prompt ? { prompt, toolRefs } : undefined,
	};
	const parts = WHOLE.filter((name) => plain(rest[name]));
	if (!parts.length && !rest.language && !dispositionMetrics) return body;
	const saved = await settings(call, args);
	for (const name of parts) {
		const given = Object(rest[name]);
		// The API reference does not promise the voice in this reply.
		if (
			name === 'synthesizer' &&
			!plain(saved[name]) &&
			!(given.voiceConfig && given.speed !== undefined)
		)
			throw new Error(
				'The saved voice could not be read, so a part of it might be lost. Nothing was changed. Give voiceConfig and speed together.',
			);
		body[name] = { ...Object(saved[name]), ...given };
	}
	if (rest.language) {
		const { switching, ...language } = Object(rest.language);
		body.language = {
			...language,
			switching: {
				...SWITCHING,
				...Object(saved.languageSwitching),
				...switching,
			},
		};
	}
	if (dispositionMetrics)
		body.postCallAnalyticsConfig = {
			...Object(saved.postCallAnalyticsConfig),
			dispositionMetrics,
		};
	return body;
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
		case 'drafts.save':
			return call(id, await draft(call, args));
		// These give only 5 records when nothing is said.
		case 'calls.list':
			return call(id, { ...args, limit: args.limit ?? 100 });
		case 'campaigns.list':
		case 'audiences.listMembers':
			return call(id, { ...args, offset: args.offset ?? 100 });
		case 'campaigns.start': {
			withinHours(args.callingHours, new Date());
			return call(id, { campaignId: args.campaignId });
		}
		case 'campaigns.createScheduled': {
			const { consentConfirmed, callingHours, ...campaign } = args;
			withinHours(callingHours, new Date(String(campaign.scheduledAt)));
			return call(id, campaign);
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
			const next = { ...old, ...changes };
			// Saving a masked value would break the tool.
			if (
				['url', 'headers', 'headersArray', 'queryParams', 'requestBody'].some(
					(name) => MASK.test(JSON.stringify(next[name]) ?? ''),
				)
			)
				throw new Error(
					'Smallest AI hides values of this tool, so they would be lost. Nothing was changed. Give queryParams, requestBody or url again if they hold them, or change the tool in Smallest AI.',
				);
			if (changes.url && host(changes.url) !== host(old.url)) {
				const holds = (name: string) =>
					Object.keys(Object(old[name])).length > 0;
				if (holds('headers') || holds('headersArray'))
					throw new Error(
						'This tool sends headers, which would go to another server. Nothing was changed. Make a new tool for it.',
					);
				// Nothing that was meant for the old server goes to the new one, unless it is given again.
				const again = [
					holds('queryParams') && !changes.queryParams && 'queryParams',
					old.requestBody && changes.requestBody === undefined && 'requestBody',
					![undefined, 'none'].includes(Object(old.auth).type) &&
						!changes.auth &&
						'auth',
				].filter(Boolean);
				if (again.length)
					throw new Error(
						`This tool sends values that would go to another server. Nothing was changed. Give ${again.join(' and ')} again with the new url.`,
					);
			}
			return call(id, { toolId, definition: next });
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
