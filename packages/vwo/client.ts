import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

// The body of a refusal can be anything.
function problem(_status: number, body: unknown): Problem {
	const list = Object(body)._errors;
	return { code: Object(Array.isArray(list) ? list[0] : undefined).code };
}

const MARK = '[set]';
/** Whether a value anywhere in it is the mark. A name that looks like the mark is fine. */
// Drafts and flags hold any JSON.
const marked = (value: unknown): boolean =>
	value === MARK ||
	(typeof value === 'object' &&
		value !== null &&
		Object.values(value).some(marked));
/** The name VWO wraps the values of a change in. */
const WRAP: Partial<Record<Id, string>> = {
	'campaigns.update': 'campaigns',
	'goals.create': 'goals',
	'goals.update': 'goals',
	'variations.create': 'variations',
	'variations.update': 'variations',
	'sections.create': 'sections',
	'sections.rename': 'sections',
	'websites.updateCodeSettings': 'settingsData',
};

function prepare(id: Id, args: Loose): Loose {
	if (routes[id].method !== 'GET' && marked(args))
		throw new Error(
			`VWO ${id}: ${MARK} stands for a value this plugin does not show, so saving it would replace the real one. Nothing was changed.`,
		);
	const name = WRAP[id];
	if (name) {
		const inPath = new Set(
			[...routes[id].path.matchAll(/\{(\w+)\}/g)].map((part) => part[1]),
		);
		const given = Object.entries(args);
		return {
			...Object.fromEntries(given.filter(([key]) => inPath.has(key))),
			[name]: Object.fromEntries(given.filter(([key]) => !inPath.has(key))),
		};
	}
	if (id === 'widgets.create') return { ...args, type: 'custom' };
	if (id === 'widgets.createMany')
		return {
			...args,
			// The input schema holds a list of widgets here.
			widgets: (args.widgets as Loose[]).map((one) => ({
				...one,
				type: 'custom',
			})),
		};
	if (id.startsWith('attributeLists.')) {
		const { values, ...rest } = args;
		return {
			...rest,
			body: {
				// The input schema holds a list of texts here.
				base64: Buffer.from((values as string[]).join('\n')).toString('base64'),
				filename: 'values.txt',
				contentType: 'text/plain',
			},
		};
	}
	return args;
}

// A reply can be anything.
/** SDK keys of environments let an app read every flag, so they stay out. */
function closed(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(closed);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, inner]) => [
			name,
			/^(token|sdk_?key|api_?key|password|secret)$/i.test(name) &&
			typeof inner === 'string' &&
			inner
				? MARK
				: closed(inner),
		]),
	);
}

const SECRET = /key|secret|token|pass|credential|auth|hook|signature/i;
// VWO does not document what a connection holds, so it can be anything.
/** The settings of other tools, without what opens them: anything named like a secret and every web address. */
function connections(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(connections);
	if (typeof value === 'string')
		return /^https?:\/\//i.test(value) ? MARK : value;
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, inner]) => [
			name,
			SECRET.test(name) && inner && typeof inner !== 'boolean'
				? MARK
				: connections(inner),
		]),
	);
}

// A reply has passed no schema yet.
const plain = (value: unknown): value is Loose =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

export async function send(resolved: string, id: Id, args: Loose) {
	const { key } = JSON.parse(resolved);
	const route: Route = routes[id];
	const reply = await run(
		id,
		route,
		{
			base: 'https://app.wingify.com/api/v2',
			headers: { token: key },
			secrets: [key],
		},
		prepare(id, args),
		problem,
	);
	if (route.reply === 'file') return reply;
	if (id === 'billing.get' && plain(reply) && plain(reply._data)) {
		// This address opens the payment settings.
		const { changeBillingUrl: _, ...shown } = reply._data;
		return { ...reply, _data: shown };
	}
	return id.startsWith('integrations.') ? connections(reply) : closed(reply);
}
