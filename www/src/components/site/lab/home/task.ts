import { apps } from './catalog.json';

// Disabled managed APIs, per the Cloud price list on 17 Dec 2026. They can
// have SDK packages without being offered through the hosted gateway.
export const unavailable = new Set(
	'hunterio cohere voyage crawl4ai youcom perplexityai tomba icypeas findymail leadmagic blitzapi cloro mrscraper brightdata elevenlabs'.split(
		' ',
	),
);
const familiar = [
	'slack',
	'gmail',
	'github',
	'linear',
	'stripe',
	'notion',
	'googlecalendar',
	'googledrive',
	'hubspot',
	'jira',
	'outlook',
];
const aliases = new Map(
	Object.entries({
		send: ['post', 'create'],
		post: ['send', 'create'],
		email: ['message', 'mail'],
		find: ['search', 'list', 'get'],
		show: ['list', 'get'],
		fetch: ['get', 'list'],
		add: ['create'],
		open: ['create'],
		make: ['create'],
		edit: ['update'],
		change: ['update'],
		ticket: ['issue'],
		meeting: ['event'],
		pr: ['pull', 'request'],
		write: ['create', 'send', 'post'],
		list: ['get'],
	}),
);
const ignore = new Set(
	'for on in a the an with from of to into my and then all please me via using about your'.split(
		' ',
	),
);
function words(text: string) {
	return text
		.replace(/([a-z])([A-Z])/g, '$1 $2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter(Boolean)
		.map((w) => w.replace(/([^s])s$/, '$1'));
}
export type Match = { id: string; name: string; path: string; score: number };
export async function searchTasks(text: string) {
	const { default: index }: { default: Record<string, string> } = await import(
		'./operations.json'
	);
	const query = text.toLowerCase();
	const tokens = new Set(query.split(/[^a-z0-9]+/));
	const named = apps.filter(
		({ id, name }) =>
			(!ignore.has(id) && tokens.has(id)) ||
			(name.includes(' ') && query.includes(name.toLowerCase())),
	);
	const terms = words(text).filter(
		(word) =>
			!ignore.has(word) &&
			!named.some((a) => words(a.name + ' ' + a.id).includes(word)),
	);
	if (!named.length && !terms.length) return [];
	const actions = terms.filter((t) =>
		[
			'send',
			'create',
			'write',
			'post',
			'update',
			'edit',
			'delete',
			'remove',
			'list',
			'show',
			'fetch',
			'get',
			'add',
			'merge',
			'change',
			'find',
			'search',
		].includes(t),
	);
	const matches: Match[] = [];
	for (const { id, name } of named.length ? named : apps) {
		if (unavailable.has(id) || !index[id]) continue;
		const popular = familiar.indexOf(id);
		const best: Match[] = [];
		for (const path of index[id].split(' ')) {
			const pieces = words(path);
			if (
				actions.length &&
				!actions.some(
					(a) =>
						pieces.includes(a) ||
						aliases.get(a)?.some((v) => pieces.includes(v)),
				)
			)
				continue;
			let score = 0;
			for (const term of terms) {
				if (pieces.includes(term)) score += 10;
				else if (aliases.get(term)?.some((a) => pieces.includes(a))) score += 7;
				else if (term.length >= 4 && pieces.some((w) => w.startsWith(term)))
					score += 5;
			}
			if (
				terms.length &&
				(!score ||
					(terms.length > 1 &&
						score < 12 &&
						(!named.length || actions.length > 0)))
			)
				continue;
			// Prefer the shortest matching operation over a specialized sub-action.
			score -= pieces.length * 0.35;
			if (popular >= 0) score += 1 - popular * 0.07;
			if (terms.includes('refund') && path === 'refunds.create') score += 2;
			if (terms.includes('email') && ['gmail', 'outlook'].includes(id))
				score += 4;
			if (terms.includes('find') && pieces.includes('search')) score += 1;
			best.push({ id, name, path, score });
		}
		matches.push(
			...best
				.sort((a, b) => b.score - a.score)
				.slice(0, named.length === 1 ? 6 : 1),
		);
	}
	return matches.sort((a, b) => b.score - a.score).slice(0, 6);
}
