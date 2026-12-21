import type { CorsairEndpoint } from 'corsair/core';
import { change, me, request } from '../client';
import type { WikipediaContext } from '../index';
import type {
	WikipediaEndpointInputs as Inputs,
	WikipediaEndpointOutputs as Outputs,
	WikipediaOperation,
} from './types';
import {
	WikipediaEndpointInputSchemas as inputs,
	WikipediaEndpointOutputSchemas as outputs,
} from './types';

type Endpoint<K extends WikipediaOperation> = CorsairEndpoint<
	WikipediaContext,
	Inputs[K],
	Outputs[K]
>;
function operation<K extends WikipediaOperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (input: Inputs[K], key: string) => Promise<unknown>,
): Endpoint<K> {
	return async (ctx, args) => {
		const parsed = inputs[id].safeParse(args);
		if (!parsed.success) throw new Error('Invalid Wikipedia input for ' + id);
		const response = await run(parsed.data as Inputs[K], ctx.key);
		const result = outputs[id].safeParse(response);
		if (!result.success)
			throw new Error('Unexpected Wikipedia response for ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return result.data as Outputs[K];
	};
}

export const wikipediaEndpoints = {
	watchlist: {
		watch: operation('watchlist.watch', (a, k) =>
			change(k, a.lang, { action: 'watch', titles: a.title }),
		),
		unwatch: operation('watchlist.unwatch', (a, k) =>
			change(k, a.lang, { action: 'watch', titles: a.title, unwatch: 1 }),
		),
	},
	editing: {
		create: operation('editing.create', (a, k) =>
			change(k, a.lang, {
				action: 'edit',
				title: a.title,
				summary: a.summary,
				text: a.text,
				createonly: 1,
			}),
		),
		replace: operation('editing.replace', (a, k) =>
			change(k, a.lang, {
				action: 'edit',
				title: a.title,
				summary: a.summary,
				text: a.text,
				nocreate: 1,
				baserevid: a.baserevid,
			}),
		),
		append: operation('editing.append', (a, k) =>
			change(k, a.lang, {
				action: 'edit',
				title: a.title,
				summary: a.summary,
				appendtext: a.text,
				nocreate: 1,
				baserevid: a.baserevid,
			}),
		),
		prepend: operation('editing.prepend', (a, k) =>
			change(k, a.lang, {
				action: 'edit',
				title: a.title,
				summary: a.summary,
				prependtext: a.text,
				nocreate: 1,
				baserevid: a.baserevid,
			}),
		),
		addSection: operation('editing.addSection', (a, k) =>
			change(k, a.lang, {
				action: 'edit',
				title: a.title,
				summary: a.summary,
				section: 'new',
				sectiontitle: a.heading,
				text: a.text,
				nocreate: 1,
				baserevid: a.baserevid,
			}),
		),
		replaceSection: operation('editing.replaceSection', (a, k) =>
			change(k, a.lang, {
				action: 'edit',
				title: a.title,
				summary: a.summary,
				section: a.section,
				text: a.text,
				nocreate: 1,
				baserevid: a.baserevid,
			}),
		),
		undo: operation('editing.undo', (a, k) =>
			change(k, a.lang, {
				action: 'edit',
				title: a.title,
				summary: a.summary,
				undo: a.revision,
				nocreate: 1,
				baserevid: a.baserevid,
			}),
		),
		move: operation('editing.move', (a, k) =>
			change(k, a.lang, {
				action: 'move',
				from: a.from,
				to: a.to,
				reason: a.reason,
			}),
		),
	},
	account: {
		me: operation('account.me', (a, k) => me(k, a.lang)),
	},
	search: {
		fullText: operation('search.fullText', (a) =>
			request(
				a.lang,
				{
					list: 'search',
					srsearch: a.query,
					srwhat: a.mode,
					srnamespace: a.namespace,
					srlimit: a.limit ?? 10,
				},
				a.cursor,
			),
		),
		prefix: operation('search.prefix', (a) =>
			request(
				a.lang,
				{
					list: 'prefixsearch',
					pssearch: a.prefix,
					psnamespace: a.namespace,
					pslimit: a.limit ?? 10,
				},
				a.cursor,
			),
		),
		nearby: operation('search.nearby', (a) =>
			request(
				a.lang,
				{
					list: 'geosearch',
					gscoord: a.latitude + '|' + a.longitude,
					gsradius: a.radius ?? 1000,
					gslimit: a.limit ?? 10,
				},
				a.cursor,
			),
		),
	},
	pages: {
		list: operation('pages.list', (a) =>
			request(
				a.lang,
				{
					list: 'allpages',
					apprefix: a.prefix,
					apnamespace: a.namespace,
					aplimit: a.limit ?? 10,
				},
				a.cursor,
			),
		),
		random: operation('pages.random', (a) =>
			request(
				a.lang,
				{
					list: 'random',
					rnnamespace: a.namespace ?? 0,
					rnlimit: a.limit ?? 1,
				},
				a.cursor,
			),
		),
		info: operation('pages.info', (a) =>
			request(a.lang, {
				titles: a.title,
				redirects: 1,
				prop: 'info',
				inprop: 'url|protection|displaytitle',
			}),
		),
		summary: operation('pages.summary', (a) =>
			request(a.lang, {
				titles: a.title,
				redirects: 1,
				prop: 'extracts|description|pageimages',
				exintro: 1,
				explaintext: 1,
				pithumbsize: a.width ?? 320,
			}),
		),
		extract: operation('pages.extract', (a) =>
			request(a.lang, {
				titles: a.title,
				redirects: 1,
				prop: 'extracts',
				explaintext: 1,
				exchars: a.characters,
			}),
		),
		properties: operation('pages.properties', (a) =>
			request(a.lang, { titles: a.title, redirects: 1, prop: 'pageprops' }),
		),
		coordinates: operation('pages.coordinates', (a) =>
			request(a.lang, { titles: a.title, redirects: 1, prop: 'coordinates' }),
		),
		links: operation('pages.links', (a) =>
			request(
				a.lang,
				{
					prop: 'links',
					titles: a.title,
					redirects: 1,
					pllimit: a.limit ?? 10,
				},
				a.cursor,
			),
		),
		references: operation('pages.references', (a) =>
			request(
				a.lang,
				{
					prop: 'extlinks',
					titles: a.title,
					redirects: 1,
					ellimit: a.limit ?? 10,
				},
				a.cursor,
			),
		),
		languages: operation('pages.languages', (a) =>
			request(
				a.lang,
				{
					prop: 'langlinks',
					titles: a.title,
					redirects: 1,
					lllimit: a.limit ?? 10,
					llprop: 'url',
				},
				a.cursor,
			),
		),
		categories: operation('pages.categories', (a) =>
			request(
				a.lang,
				{
					prop: 'categories',
					titles: a.title,
					redirects: 1,
					cllimit: a.limit ?? 10,
				},
				a.cursor,
			),
		),
		templates: operation('pages.templates', (a) =>
			request(
				a.lang,
				{
					prop: 'templates',
					titles: a.title,
					redirects: 1,
					tllimit: a.limit ?? 10,
				},
				a.cursor,
			),
		),
		images: operation('pages.images', (a) =>
			request(
				a.lang,
				{
					prop: 'images',
					titles: a.title,
					redirects: 1,
					imlimit: a.limit ?? 10,
				},
				a.cursor,
			),
		),
		redirects: operation('pages.redirects', (a) =>
			request(
				a.lang,
				{
					prop: 'redirects',
					titles: a.title,
					redirects: 1,
					rdlimit: a.limit ?? 10,
				},
				a.cursor,
			),
		),
		revisions: operation('pages.revisions', (a) =>
			request(
				a.lang,
				{
					prop: 'revisions',
					titles: a.title,
					redirects: 1,
					rvlimit: a.limit ?? 10,
					rvprop: 'ids|timestamp|size|comment',
					rvstart: a.start,
					rvend: a.end,
				},
				a.cursor,
			),
		),
		fileHistory: operation('pages.fileHistory', (a) =>
			request(
				a.lang,
				{
					prop: 'imageinfo',
					titles: a.title,
					redirects: 1,
					iilimit: a.limit ?? 10,
					iiprop: 'timestamp|url|size|mime|mediatype',
				},
				a.cursor,
			),
		),
		backlinks: operation('pages.backlinks', (a) =>
			request(
				a.lang,
				{
					list: 'backlinks',
					bltitle: a.title,
					blnamespace: a.namespace,
					bllimit: a.limit ?? 10,
				},
				a.cursor,
			),
		),
		sections: operation('pages.sections', (a) =>
			request(a.lang, {
				action: 'parse',
				page: a.title,
				prop: 'sections|revid',
				redirects: 1,
			}),
		),
		source: operation('pages.source', (a) =>
			request(a.lang, {
				action: 'parse',
				page: a.title,
				prop: 'wikitext',
				section: a.section,
				redirects: 1,
			}),
		),
	},
	categories: {
		info: operation('categories.info', (a) =>
			request(a.lang, { titles: a.title, redirects: 1, prop: 'categoryinfo' }),
		),
		members: operation('categories.members', (a) =>
			request(
				a.lang,
				{
					list: 'categorymembers',
					cmtitle: a.title,
					cmtype: a.kind,
					cmlimit: a.limit ?? 10,
				},
				a.cursor,
			),
		),
	},
	activity: {
		changes: operation('activity.changes', (a) =>
			request(
				a.lang,
				{
					list: 'recentchanges',
					rcprop: 'title|ids|timestamp|sizes|flags',
					rcnamespace: a.namespace,
					rcstart: a.start,
					rcend: a.end,
					rclimit: a.limit ?? 10,
				},
				a.cursor,
			),
		),
		logs: operation('activity.logs', (a) =>
			request(
				a.lang,
				{
					list: 'logevents',
					letitle: a.title,
					leprop: 'title|type|timestamp|ids',
					lestart: a.start,
					leend: a.end,
					lelimit: a.limit ?? 10,
				},
				a.cursor,
			),
		),
	},
	site: {
		info: operation('site.info', (a) =>
			request(a.lang, {
				meta: 'siteinfo',
				siprop: 'general|statistics|namespaces',
			}),
		),
	},
};
