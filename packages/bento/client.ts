import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;
type Account = { publishableKey: string; secretKey: string; siteUuid: string };

// The body of a failed reply can be anything. Its text can hold customer data, so only field names are used.
function problem(status: number, body: unknown): Problem {
	const { errors, field_errors, details } = Object(body);
	const named = field_errors ?? details;
	return {
		text:
			status === 401
				? 'the keys were not accepted, or they cannot open this site'
				: status === 402
					? 'the team has to finish its billing setup in Bento'
					: undefined,
		fields: Array.isArray(errors)
			? errors.map((error) => Object(error).field)
			: named && typeof named === 'object'
				? Object.keys(named)
				: undefined,
	};
}

/** One call takes commands of every kind, so each operation writes its own. */
const COMMANDS: Partial<Record<Id, string>> = {
	'subscribers.addTag': 'add_tag',
	'subscribers.addTagWithEvent': 'add_tag_via_event',
	'subscribers.removeTag': 'remove_tag',
	'subscribers.setField': 'add_field',
	'subscribers.removeField': 'remove_field',
	'subscribers.subscribe': 'subscribe',
	'subscribers.unsubscribe': 'unsubscribe',
	'subscribers.changeEmail': 'change_email',
};

function prepare(id: Id, args: Loose): Loose {
	const command = COMMANDS[id];
	if (command) {
		const { email, uuid, tag, key, value, new_email } = args;
		return {
			command: {
				command,
				email,
				uuid,
				query: value === undefined ? (tag ?? key ?? new_email) : { key, value },
			},
		};
	}
	if (id === 'broadcasts.schedule' && Array.isArray(args.broadcasts))
		return {
			// `everyone` is a question of this plugin. Bento sends to everyone when nothing narrows the audience.
			broadcasts: args.broadcasts.map(({ everyone: _, ...one }) => ({
				...one,
				approved: true,
			})),
		};
	// A new procedure is off until someone switches it on.
	if (id === 'procedures.create') return { ...args, enabled: false };
	return args;
}

/** An address that gets messages can hold a token in its path, so only its host is shown. */
// Replies have passed no schema yet, so anything can come in.
function hostOnly(value: unknown) {
	if (typeof value !== 'string' || !value) return value;
	try {
		return `${new URL(value).origin}/***`;
	} catch {
		return '***';
	}
}

// Replies have passed no schema yet, so anything can come in.
function clean(id: Id, reply: unknown): unknown {
	const tools = id === 'agents.listTools' || id === 'agents.updateTool';
	if (!tools && !id.startsWith('sites.')) return reply;
	return JSON.parse(JSON.stringify(reply), (name, value) => {
		// It connects a chat widget to the account.
		if (name === 'chat_website_token') return undefined;
		if (!tools || !value || typeof value !== 'object' || !value.config)
			return value;
		const { config } = value;
		return {
			...value,
			config: {
				...config,
				...('webhook_url' in config && {
					webhook_url: hostOnly(config.webhook_url),
				}),
				...(value.kind === 'send_webhook' &&
					'url' in config && { url: hostOnly(config.url) }),
			},
		};
	});
}

/** Sends one operation with the keys, and names the site where the call needs one. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { publishableKey, secretKey, siteUuid }: Account = JSON.parse(resolved);
	const { webhook_url, url } = Object(args.config);
	if (`${webhook_url} ${url}`.includes('***'))
		throw new Error(
			'*** stands for a part of an address that this plugin does not show. Give the whole address, or leave it out to keep it.',
		);
	const call = (id: Id, args: Loose) => {
		const route: Route = routes[id];
		return run(
			id,
			route,
			{
				base: 'https://app.bentonow.com',
				headers: {
					Authorization: `Basic ${Buffer.from(`${publishableKey}:${secretKey}`).toString('base64')}`,
					// Bento turns away calls that do not say what sends them.
					'User-Agent': 'corsair-bento',
				},
				query: route.site ? { site_uuid: siteUuid } : undefined,
				secrets: [publishableKey, secretKey],
			},
			prepare(id, args),
			problem,
		);
	};
	if (id === 'broadcasts.updateContent') {
		// Someone approved the text of a scheduled broadcast, so this call may not change it.
		const { data } = Object(await call('broadcasts.get', { id: args.id }));
		if (Object(Object(data).attributes).status !== 'draft')
			throw new Error(
				'Bento broadcasts.updateContent: this broadcast is not a draft. Nothing was changed. Use broadcasts.update for a scheduled one.',
			);
	}
	return clean(id, await call(id, args));
}
