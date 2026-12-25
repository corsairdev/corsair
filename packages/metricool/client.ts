import { ApiError } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

const WORDS: Record<number, string> = {
	401: 'the access token was not accepted. Copy it again from Account Settings > API',
	403: 'Metricool does not allow this. The API needs an Advanced or Custom plan, and the brand must belong to this user ID',
	429: 'too many requests, or the monthly API calls of the plan are used up. account.getApiUsage shows the count',
};

// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { code, detail, error, title } = Object(body);
	// Only names that look like error names: other text could hold customer data.
	const named = [title, code, Object(error).code].find((name) =>
		/^([A-Z][A-Za-z]{2,60}(Exception|Error)|[A-Z]{2,}(_[A-Z]+)+)$/.test(
			String(name),
		),
	);
	const rules = Object.keys(Object(detail)).filter((name) =>
		/^[A-Z]{2,}(_[A-Z]+)+$/.test(name),
	);
	return { text: WORDS[status], code: named, fields: rules };
}

// A change of a dashboard names these fields in another way than the body does.
const MASK: Record<string, string> = {
	viewsGoal: 'views_goal',
	interactionsGoal: 'interactions_goal',
	clicksGoal: 'clicks_goal',
	from: 'from_date',
	to: 'to_date',
	tagIds: 'tag_ids',
	tagMatch: 'tag_match',
	rollingDays: 'rolling_days',
};

// These replace the whole record, so what the caller leaves out is read first.
const CURRENT: Partial<Record<keyof typeof routes, keyof typeof routes>> = {
	'posts.update': 'posts.get',
	'library.updatePost': 'library.getPost',
	'smartLinks.update': 'smartLinks.get',
};

/** Marks a post and every post of its thread as a draft. */
function drafted(post: Record<string, unknown>): Record<string, unknown> {
	const { descendants } = post;
	return {
		...post,
		draft: true,
		...(Array.isArray(descendants) && {
			descendants: descendants.map((next) => drafted(Object(next))),
		}),
	};
}

/** The address of a private calendar opens it. Google, Outlook and iCloud put the key in the path. */
// The reply is checked by the schema of its operation afterwards.
function calendars(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(calendars);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => [
			name,
			name === 'url' && typeof item === 'string'
				? hidden(item)
				: calendars(item),
		]),
	);
}

/** The number alone, or an address of Metricool with userId= in it. */
function user(raw: string, id: string) {
	const found = /^(\d+)$/.exec(raw) ?? /[?&]userId=(\d+)(?![^&#])/.exec(raw);
	if (found) return found[1]!;
	// The same error as for a wrong token, so that connecting an account shows it.
	throw new ApiError(
		{ method: routes[id as keyof typeof routes].method, url: id },
		{
			url: id,
			ok: false,
			status: 401,
			statusText: 'Request failed',
			body: undefined,
		},
		`Metricool ${id} failed (401): the user ID is a number. It is the part after userId= in the address of any Metricool page.`,
	);
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	// The arguments passed the schema of this operation.
	args: Record<string, unknown>,
	// The reply is checked by the schema of this operation afterwards.
): Promise<unknown> {
	const { key, userId: given } = JSON.parse(resolved);
	const userId = user(given, id);
	// An argument given as undefined is one that was left out.
	args = Object.fromEntries(
		Object.entries(args).filter(([, value]) => value !== undefined),
	);
	if (id === 'calendars.create') refuseHidden(args.url);
	const before = CURRENT[id];
	if (before) {
		const { id: record, blogId } = args;
		const { data } = Object(
			await send(resolved, before, { id: record, blogId }),
		);
		if (String(Object(data).id) !== String(record))
			throw new Error(
				`Metricool ${id}: the record could not be read first, so nothing was changed.`,
			);
		args = { ...data, ...args };
	}
	const route: Route = routes[id];
	const outside = new Set([
		...route.path.split(/[{}]/),
		...(route.query ?? []),
	]);
	// A partial update names the fields it changes, each in its own `fields`.
	const patch = route.method === 'PATCH';
	const fields = Object.keys(args)
		.filter((name) => !outside.has(name))
		.map((name) => (id === 'dashboards.update' ? (MASK[name] ?? name) : name));
	const values = patch ? { ...args, fields } : args;
	const reply = await run(
		id,
		{
			...route,
			path: route.path.replace('{userId}', userId),
			query: [...(route.query ?? []), ...(patch ? ['fields'] : [])],
		},
		{
			base: 'https://app.metricool.com/api',
			headers: { 'X-Mc-Auth': key },
			query: {
				userId,
				// Metricool wants the brand in the query even when the path has it.
				...(route.path.includes('{blogId}') && { blogId: String(args.blogId) }),
				// Metricool marks this one as required.
				...(id === 'media.normalizeUrl' && { detailedErrors: 'false' }),
			},
			secrets: [key],
		},
		id === 'posts.createDraft' ? drafted(args) : values,
		problem,
	);
	if (id.startsWith('calendars.')) return calendars(reply);
	if (id !== 'media.normalizeUrl') return reply;
	// Metricool answers with the bare link, with or without quotes.
	const url = String(reply).trim().replace(/^"|"$/g, '');
	if (!URL.canParse(url))
		throw new Error(
			'Metricool media.normalizeUrl: the link could not be copied.',
		);
	return { url };
}
