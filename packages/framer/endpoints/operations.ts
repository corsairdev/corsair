import { logEventFromContext } from 'corsair/core';
import { resolveFileInput } from 'corsair/http';
import type { z } from 'zod';
import type { Change, Project, Run } from '../client';
import {
	callFramer,
	FramerUnconfirmedError,
	inProject,
	isObject,
	openProject,
	refused,
	runProgram,
	sendFile,
} from '../client';
import type { FramerContext, FramerEndpoints } from '../index';
import { addressOf, toBlocks, toMarkdown } from '../markdown';
import type { Framer } from '../programs';
import * as programs from '../programs';
import type { FramerTool } from '../tools';
import { refusals } from './reply';
import type {
	FramerEndpointInputs,
	FramerEndpointOutputs,
	FramerOperation,
} from './types';
import {
	FramerEndpointInputSchemas,
	FramerEndpointOutputSchemas,
} from './types';

// unknown in this file: replies of Framer's server. `operation` checks each one
// against its output schema before it returns it.
type Reply = Record<string, unknown>;
type Input<K extends FramerOperation> = z.output<
	(typeof FramerEndpointInputSchemas)[K]
>;

type Api = {
	token: string;
	/** Runs one of ./programs, and gives what it returned. */
	run<I>(
		project: Project,
		body: Parameters<typeof programs.source<I>>[0],
		input: I,
		options?: { change?: Change; asChange?: boolean },
	): Promise<Reply>;
	tool(tool: FramerTool, args: Reply, change?: Change): Promise<Reply>;
	/** A change went out, so a reply that can't be read is not a failure. */
	sent(change: Change): void;
};

/** What Framer said about a change beside its result. */
const remarks = ({ problems, notes, branch }: Run): Reply => ({
	...(problems.length > 0 ? { problems } : {}),
	...(notes.length > 0 ? { notes } : {}),
	...(branch ? { branch } : {}),
});

function operation<K extends FramerOperation>(
	name: K,
	act: (api: Api, input: Input<K>) => Promise<Reply>,
): FramerEndpoints[K] {
	const endpoint = async (
		ctx: FramerContext,
		raw: FramerEndpointInputs[K],
	): Promise<FramerEndpointOutputs[K]> => {
		const input = FramerEndpointInputSchemas[name].parse(raw ?? {}) as Input<K>;
		let change: Change | undefined;
		const token = ctx.key;
		const api: Api = {
			token,
			sent: (made) => {
				change = made;
			},
			async tool(tool, args, made) {
				const { data } = await callFramer(token, tool, args, made);
				change = made;
				return data ?? {};
			},
			async run(project, body, values, options = {}) {
				const run = await runProgram(
					token,
					project,
					programs.source(body, values),
					options,
				);
				const returned = isObject(run.result) ? run.result : {};
				if (isObject(returned.refused)) {
					const { status, message } = returned.refused;
					// The programs refuse before their first change. Should one not, it says so.
					if (run.changed > 0 && options.change)
						throw new FramerUnconfirmedError(
							options.change,
							String(message),
							run.changed,
						);
					throw refused(Number(status) || 400, String(message));
				}
				const done = isObject(returned.done) ? returned.done : {};
				// Framer makes a thing without the part it refuses. The program took it back.
				if (done.undone === true)
					throw refused(
						400,
						run.problems.join(' ') || 'Framer did not accept the values.',
					);
				change = options.change;
				return change ? { ...done, ...remarks(run) } : done;
			},
		};
		const reply = await act(api, input);
		const lacks = refusals(FramerEndpointOutputSchemas[name], reply);
		if (lacks.length > 0)
			// A change that went out is not reported as failed: it may be in place.
			throw change
				? new FramerUnconfirmedError(change)
				: refused(503, `Framer's answer had no ${lacks.join(', ')}.`);
		// Event history keeps what was called, and nothing of the user's site.
		await logEventFromContext(ctx, `framer.${name}`, {}, 'completed');
		// Safe: the reply has every part its output schema requires.
		return reply as FramerEndpointOutputs[K];
	};
	return endpoint as FramerEndpoints[K];
}

type InProject = Project & Reply;
const split = (input: unknown) => {
	// Safe: every operation that uses it has projectId and branch in its input schema.
	const { projectId, branch, ...rest } = input as InProject;
	return { project: { projectId, branch }, rest };
};

type Body<I> = Parameters<typeof programs.source<I>>[0];

/** An operation that is one program which only reads. */
const reads = <K extends FramerOperation, I>(
	name: K,
	body: Body<I>,
	options: { asChange?: boolean; shape?: (reply: Reply) => Reply } = {},
) =>
	operation(name, async (api, input) => {
		const { project, rest } = split(input);
		// Safe: the input schema of the operation has what its program takes.
		const reply = await api.run(project, body, rest as I, options);
		return options.shape ? options.shape(reply) : reply;
	});

/** An operation that is one program which changes something. */
const changes = <K extends FramerOperation, I>(
	name: K,
	body: Body<I>,
	change: Change,
	shape: {
		input?: (rest: Reply) => I;
		reply?: (reply: Reply) => Reply;
	} = {},
) =>
	operation(name, async (api, input) => {
		const { project, rest } = split(input);
		const reply = await api.run(
			project,
			body,
			// Safe: the input schema of the operation has what its program takes.
			shape.input ? shape.input(rest) : (rest as I),
			{ change },
		);
		return shape.reply ? shape.reply(reply) : reply;
	});

// ── Workspaces, projects and site ───────────────────────────────────────────

export const workspacesList = operation('workspaces.list', (api) =>
	api.tool('list_workspaces', {}),
);
export const projectsList = operation('projects.list', (api, input) =>
	api.tool('list_projects', input),
);
export const projectsCreate = operation(
	'projects.create',
	(api, { copyOf, ...input }) =>
		api.tool(
			'create_project',
			{ ...input, ...(copyOf ? { projectId: copyOf } : {}) },
			{ lookAt: 'projects.list' },
		),
);
export const projectsGet = reads('projects.get', programs.projectGet);
export const projectsRename = changes(
	'projects.rename',
	programs.projectRename,
	{ lookAt: 'projects.get', uncounted: true },
);

/** Pictures as addresses, where Framer has a reference of its own. */
const withAddresses = (values: unknown): Reply =>
	Object.fromEntries(
		Object.entries(isObject(values) ? values : {}).map(([key, value]) => [
			key,
			typeof value === 'string' ? addressOf(value) : value,
		]),
	);

export const siteUpdate = changes(
	'site.update',
	programs.siteUpdate,
	{ lookAt: 'projects.get' },
	{ reply: (reply) => ({ ...reply, site: withAddresses(reply.site) }) },
);

// ── Pages and text ──────────────────────────────────────────────────────────

const pageShown = (page: Reply): Reply => ({
	...page,
	...(page.socialImage ? { socialImage: addressOf(page.socialImage) } : {}),
});

export const pagesList = reads('pages.list', programs.pagesList, {
	shape: (reply) => ({
		...reply,
		pages: (reply.pages as Reply[] | undefined)?.map(pageShown),
	}),
});
export const pagesGet = reads('pages.get', programs.pagesGet, {
	shape: pageShown,
});
export const pagesCreate = changes('pages.create', programs.pagesCreate, {
	lookAt: 'pages.list',
});
export const pagesUpdate = changes(
	'pages.update',
	programs.pagesUpdate,
	{ lookAt: 'pages.get' },
	{ reply: pageShown },
);
export const pagesDelete = changes('pages.delete', programs.pagesDelete, {
	lookAt: 'pages.list',
});
export const pagesScreenshot = reads(
	'pages.screenshot',
	programs.pagesScreenshot,
);
export const textSearch = reads('text.search', programs.textSearch);
export const textReplace = changes('text.replace', programs.textReplace, {
	lookAt: 'text.search',
});

// ── CMS ─────────────────────────────────────────────────────────────────────

const pictureShown = (value: unknown): unknown => {
	if (typeof value === 'string') return { url: addressOf(value) };
	if (!isObject(value)) return value;
	const { src, alt } = value;
	return { url: addressOf(src), ...(alt ? { alt } : {}) };
};

function valueShown(type: string, value: unknown): unknown {
	if (value === null || value === undefined) return null;
	switch (type) {
		case 'richtext':
			return Array.isArray(value) ? toMarkdown(value as Reply[]) : value;
		case 'image':
			return pictureShown(value);
		case 'file':
			return addressOf(value);
		case 'link':
			return isObject(value) ? (value.href ?? value) : value;
		case 'array':
			return Array.isArray(value)
				? value.map((entry) =>
						typeof entry === 'string' || (isObject(entry) && 'src' in entry)
							? pictureShown(entry)
							: entry,
					)
				: value;
		default:
			return value;
	}
}

const itemShown = (item: Reply): Reply => ({
	...item,
	fields: Object.fromEntries(
		Object.entries(isObject(item.fields) ? item.fields : {}).map(
			([name, field]) => [
				name,
				isObject(field)
					? valueShown(String(field.type), field.value)
					: undefined,
			],
		),
	),
});
/** Items as the user knows them: what Framer says about a field gets the field's name. */
const itemsShown = ({ names, ...reply }: Reply): Reply => {
	const named = (said: unknown) =>
		(said as string[]).map((text) =>
			((names ?? []) as { id: string; name: string }[]).reduce(
				(all, { id, name }) => all.replaceAll(`$control__${id}`, name),
				text,
			),
		);
	return {
		...reply,
		items: (reply.items as Reply[] | undefined)?.map(itemShown),
		...(reply.problems ? { problems: named(reply.problems) } : {}),
		...(reply.notes ? { notes: named(reply.notes) } : {}),
	};
};

/** Every text is sent as Markdown too: only the project knows which fields are formatted. */
const itemsSent = <T>(rest: Reply): T =>
	({
		...rest,
		items: (rest.items as { fields: Reply }[]).map((item) => ({
			...item,
			markdown: Object.fromEntries(
				Object.entries(item.fields).flatMap(([name, value]) =>
					typeof value === 'string' ? [[name, toBlocks(value)]] : [],
				),
			),
		})),
		// Safe: the input schema has the rest of what the program takes.
	}) as T;

export const collectionsList = reads(
	'collections.list',
	programs.collectionsList,
);
export const collectionsGet = reads('collections.get', programs.collectionsGet);
export const collectionsCreate = changes(
	'collections.create',
	programs.collectionsCreate,
	{ lookAt: 'collections.list' },
);
export const collectionsAddFields = changes(
	'collections.addFields',
	programs.collectionsAddFields,
	{ lookAt: 'collections.get' },
);
export const collectionsDelete = changes(
	'collections.delete',
	programs.collectionsDelete,
	{ lookAt: 'collections.list' },
);
export const itemsList = reads('items.list', programs.itemsList, {
	shape: itemsShown,
});
export const itemsGet = reads('items.get', programs.itemsGet, {
	shape: itemShown,
});
export const itemsCreate = changes(
	'items.create',
	programs.itemsCreate,
	{ lookAt: 'items.list' },
	{ input: itemsSent, reply: itemsShown },
);
export const itemsUpdate = changes(
	'items.update',
	programs.itemsUpdate,
	{ lookAt: 'items.get' },
	{ input: itemsSent, reply: itemsShown },
);
export const itemsDelete = changes('items.delete', programs.itemsDelete, {
	lookAt: 'items.list',
});

// ── Publishing and branches ─────────────────────────────────────────────────

/** Framer asks the person in its own editor: nothing has changed until they say yes there. */
const confirmed = ({ url, ...reply }: Reply): Reply => ({
	...reply,
	...(url ? { confirmUrl: url } : {}),
});

export const publishingStatus = reads(
	'publishing.status',
	programs.publishingStatus,
	{ asChange: true },
);
export const publishingGetVersion = reads(
	'publishing.getVersion',
	programs.publishingGetVersion,
	{ asChange: true },
);
const PUBLISHED = { lookAt: 'publishing.status', uncounted: true };
export const publishingPublish = changes(
	'publishing.publish',
	programs.publishingPublish,
	PUBLISHED,
);
export const publishingDeploy = changes(
	'publishing.deploy',
	programs.publishingDeploy,
	PUBLISHED,
);
export const publishingUnpublish = changes(
	'publishing.unpublish',
	programs.publishingUnpublish,
	PUBLISHED,
	{ reply: confirmed },
);
export const publishingSetStaging = changes(
	'publishing.setStaging',
	programs.publishingSetStaging,
	PUBLISHED,
	{ reply: confirmed },
);

/** The branch is what the program is about, so it runs from main. */
const aboutBranch = <K extends FramerOperation, I>(
	name: K,
	body: Body<I>,
	change?: Change,
) =>
	operation(name, (api, input) => {
		const { projectId, ...rest } = input as InProject;
		// Safe: the input schema of the operation has what its program takes.
		return api.run({ projectId }, body, rest as unknown as I, { change });
	});
const BRANCHES = { lookAt: 'branches.list', uncounted: true };
export const branchesList = aboutBranch('branches.list', programs.branchesList);
export const branchesGetChanges = aboutBranch(
	'branches.getChanges',
	programs.branchesGetChanges,
);
export const branchesCreate = aboutBranch(
	'branches.create',
	programs.branchesCreate,
	BRANCHES,
);
export const branchesMerge = aboutBranch(
	'branches.merge',
	programs.branchesMerge,
	BRANCHES,
);
export const branchesDelete = aboutBranch(
	'branches.delete',
	programs.branchesDelete,
	BRANCHES,
);

// ── Redirects and custom code ───────────────────────────────────────────────

type Kind = Parameters<typeof programs.settingOf>[0];
const setting = <K extends FramerOperation>(
	name: K,
	kind: Kind,
	change: Change,
) =>
	operation(name, (api, input) => {
		const { project, rest } = split(input);
		const { id, ...values } = rest;
		return api.run(
			project,
			programs.settingUpdate,
			{ ...programs.settingOf(kind), id: String(id), changes: values },
			{ change },
		);
	});
const without = <K extends FramerOperation>(
	name: K,
	kind: Kind,
	change: Change,
) =>
	operation(name, (api, input) => {
		const { project, rest } = split(input);
		return api.run(
			project,
			programs.settingsDelete,
			{ ...programs.settingOf(kind), ids: rest.ids as string[] },
			{ change },
		);
	});

const REDIRECTS = { lookAt: 'redirects.list' };
export const redirectsList = reads('redirects.list', programs.redirectsList);
export const redirectsCreate = changes(
	'redirects.create',
	programs.redirectsCreate,
	REDIRECTS,
);
export const redirectsUpdate = setting(
	'redirects.update',
	'RedirectNode',
	REDIRECTS,
);
export const redirectsDelete = without(
	'redirects.delete',
	'RedirectNode',
	REDIRECTS,
);

const SNIPPETS = { lookAt: 'customCode.list' };
export const customCodeList = reads('customCode.list', programs.customCodeList);
export const customCodeCreate = changes(
	'customCode.create',
	programs.customCodeCreate,
	SNIPPETS,
);
export const customCodeUpdate = setting(
	'customCode.update',
	'CustomCodeNode',
	SNIPPETS,
);
export const customCodeDelete = without(
	'customCode.delete',
	'CustomCodeNode',
	SNIPPETS,
);

// ── Code files ──────────────────────────────────────────────────────────────

const FILES = { lookAt: 'code.list', uncounted: true };
export const codeList = reads('code.list', programs.codeList);
export const codeRead = reads('code.read', programs.codeRead);
export const codeSearch = reads('code.search', programs.codeSearch);
export const codeCreate = changes('code.create', programs.codeCreate, FILES);
export const codeUpdate = changes('code.update', programs.codeUpdate, {
	lookAt: 'code.read',
	uncounted: true,
});
export const codeDelete = changes('code.delete', programs.codeDelete, FILES);

// ── Comments, members and domains ───────────────────────────────────────────

export const commentsList = reads('comments.list', programs.commentsList);
export const commentsResolve = changes(
	'comments.resolve',
	programs.commentsResolve,
	{ lookAt: 'comments.list', uncounted: true },
);

const MEMBERS = { lookAt: 'members.list', uncounted: true };
export const membersList = reads('members.list', programs.membersList);
export const membersAdd = changes('members.add', programs.membersAdd, MEMBERS, {
	reply: confirmed,
});
export const membersUpdate = changes(
	'members.update',
	programs.membersUpdate,
	MEMBERS,
	{ reply: confirmed },
);
export const membersRemove = changes(
	'members.remove',
	programs.membersRemove,
	MEMBERS,
	{ reply: confirmed },
);

const DOMAINS = { lookAt: 'domains.list', uncounted: true };
export const domainsList = reads('domains.list', programs.domainsList);
export const domainsAdd = changes('domains.add', programs.domainsAdd, DOMAINS);
export const domainsRemove = changes(
	'domains.remove',
	programs.domainsRemove,
	DOMAINS,
	{ reply: confirmed },
);

// ── Analytics ───────────────────────────────────────────────────────────────

export const analyticsOverview = reads(
	'analytics.overview',
	programs.analyticsOverview,
);
export const analyticsQuery = reads('analytics.query', programs.analyticsQuery);
export const analyticsListFunnels = reads(
	'analytics.listFunnels',
	programs.analyticsListFunnels,
);
export const analyticsGetFunnel = reads(
	'analytics.getFunnel',
	programs.analyticsGetFunnel,
);
export const analyticsGetAbTest = reads(
	'analytics.getAbTest',
	programs.analyticsGetAbTest,
);

// ── Files, documents and programs ───────────────────────────────────────────

const MAX_UPLOAD = 20 * 1024 * 1024;

export const assetsUpload = operation(
	'assets.upload',
	async (api, { projectId, branch, file, filename }) => {
		const opened = await resolveFileInput(file, {
			maxBytes: MAX_UPLOAD,
			fallbackName: 'Upload',
		}).catch((error) => {
			throw refused(
				400,
				error instanceof Error ? error.message : 'The file could not be read.',
			);
		});
		const name = filename ?? opened.filename;
		const project = await openProject(api.token, { projectId, branch });
		const { uploadUrl } = await api.tool('create_upload_url', {
			projectId: project.projectId,
			filename: name.slice(0, 200),
		});
		return {
			url: await sendFile(uploadUrl, new Uint8Array(opened.bytes)),
			filename: name,
		};
	},
);

export const docsRead = operation(
	'docs.read',
	async (api, { projectId, branch, path }) => {
		const { text } = await inProject(
			api.token,
			{ projectId, branch },
			({ session }) => callFramer(api.token, 'read_docs', { session, path }),
		);
		return { path, text };
	},
);

const ran = (run: Run): Reply => ({
	result: run.result ?? null,
	...(run.log ? { log: run.log } : {}),
	changed: run.changed,
	...(Object.keys(run.ids).length > 0 ? { ids: run.ids } : {}),
});

export const programsRead = operation(
	'programs.read',
	async (api, { projectId, branch, program }) =>
		ran(
			await runProgram(api.token, { projectId, branch }, program, {
				written: true,
			}),
		),
);

export const programsRun = operation(
	'programs.run',
	async (api, { projectId, branch, program, branchName }) => {
		const change = {
			lookAt: 'what it was to change, with programs.read,',
			uncounted: true,
		};
		const run = await runProgram(api.token, { projectId, branch }, program, {
			change,
			branchName,
			written: true,
		});
		api.sent(change);
		return { ...ran(run), ...remarks(run) };
	},
);

// Framer's own API is what the programs are written against, so its type is public.
export type { Framer };
