import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

const WORDS: Record<number, string> = {
	401: 'the access token was not accepted. Copy it again from Account Settings > API',
	403: 'Metricool does not allow this. The API needs an Advanced or Custom plan, and the brand must belong to this user ID',
	429: 'too many requests, or the monthly API calls of the plan are used up',
};

// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { code, error, title } = Object(body);
	return { text: WORDS[status], code: code ?? Object(error).code ?? title };
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	// The arguments passed the schema of this operation.
	args: Record<string, unknown>,
) {
	const { key, userId } = JSON.parse(resolved);
	if (!/^\d+$/.test(userId))
		throw new Error('The Metricool user ID must be a number.');
	const route: Route = routes[id];
	const outside = new Set([
		...route.path.split(/[{}]/),
		...(route.query ?? []),
	]);
	const reply = await run(
		id,
		{ ...route, path: route.path.replace('{userId}', userId) },
		{
			base: 'https://app.metricool.com/api',
			headers: { 'X-Mc-Auth': key },
			query: {
				userId,
				// Metricool wants the brand in the query even when the path has it.
				...(route.path.includes('{blogId}') && { blogId: String(args.blogId) }),
				// A partial update names the fields it changes.
				...(route.method === 'PATCH' && {
					fields: Object.keys(args)
						.filter((name) => !outside.has(name))
						.join(),
				}),
			},
			secrets: [key],
		},
		id === 'posts.createDraft' ? { ...args, draft: true } : args,
		problem,
	);
	if (id !== 'media.normalizeUrl') return reply;
	// Metricool answers with the bare link, with or without quotes.
	const url = String(reply).trim().replace(/^"|"$/g, '');
	if (!URL.canParse(url))
		throw new Error(
			'Metricool media.normalizeUrl: the link could not be copied.',
		);
	return { url };
}
