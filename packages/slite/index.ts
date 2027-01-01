import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import type { OperationSet, WayOf } from 'corsair/mcp-tools';
import { mcpOperations, pickWay } from 'corsair/mcp-tools';
import type { SliteContext } from './context';
import {
	accountMe,
	askDeleteContent,
	askGetThread,
	askIndexContent,
	askListContent,
	askQuestion,
	changeRequestsCreate,
	changeRequestsGet,
	groupsGet,
	groupsSearch,
	knowledgeManagementEmptyNotes,
	knowledgeManagementInactiveNotes,
	knowledgeManagementNotes,
	knowledgeManagementPublicNotes,
	notesArchive,
	notesChildren,
	notesCreate,
	notesDelete,
	notesFlagOutdated,
	notesGet,
	notesList,
	notesOwner,
	notesSearch,
	notesTile,
	notesUpdate,
	notesVerify,
	tagsCreate,
	tagsDelete,
	tagsList,
	tagsMerge,
	tagsUpdate,
	usersGet,
	usersSearch,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { sliteMcpTools } from './mcp/tools';
import { SliteSchema, SliteSignInSchema } from './schema';

export type { SliteContext };
export type {
	SliteEndpointInputs,
	SliteEndpointOutputs,
	SliteOperationId,
} from './endpoints/types';
export { SliteSchema } from './schema';

const sliteEndpointsNested = {
	ask: {
		question: askQuestion,
		indexContent: askIndexContent,
		deleteContent: askDeleteContent,
		listContent: askListContent,
		getThread: askGetThread,
	},
	changeRequests: {
		create: changeRequestsCreate,
		get: changeRequestsGet,
	},
	knowledgeManagement: {
		notes: knowledgeManagementNotes,
		publicNotes: knowledgeManagementPublicNotes,
		inactiveNotes: knowledgeManagementInactiveNotes,
		emptyNotes: knowledgeManagementEmptyNotes,
	},
	account: {
		me: accountMe,
	},
	notes: {
		list: notesList,
		create: notesCreate,
		get: notesGet,
		delete: notesDelete,
		update: notesUpdate,
		children: notesChildren,
		verify: notesVerify,
		flagOutdated: notesFlagOutdated,
		archive: notesArchive,
		owner: notesOwner,
		tile: notesTile,
		search: notesSearch,
	},
	tags: {
		list: tagsList,
		create: tagsCreate,
		update: tagsUpdate,
		delete: tagsDelete,
		merge: tagsMerge,
	},
	users: {
		get: usersGet,
		search: usersSearch,
	},
	groups: {
		get: groupsGet,
		search: groupsSearch,
	},
} as const;

const sliteWebhooksNested = {} as const;

export const sliteEndpointSchemas = {
	'ask.question': {
		input: EndpointInputSchemas['ask.question'],
		output: EndpointOutputSchemas['ask.question'],
	},
	'ask.indexContent': {
		input: EndpointInputSchemas['ask.indexContent'],
		output: EndpointOutputSchemas['ask.indexContent'],
	},
	'ask.deleteContent': {
		input: EndpointInputSchemas['ask.deleteContent'],
		output: EndpointOutputSchemas['ask.deleteContent'],
	},
	'ask.listContent': {
		input: EndpointInputSchemas['ask.listContent'],
		output: EndpointOutputSchemas['ask.listContent'],
	},
	'ask.getThread': {
		input: EndpointInputSchemas['ask.getThread'],
		output: EndpointOutputSchemas['ask.getThread'],
	},
	'changeRequests.create': {
		input: EndpointInputSchemas['changeRequests.create'],
		output: EndpointOutputSchemas['changeRequests.create'],
	},
	'changeRequests.get': {
		input: EndpointInputSchemas['changeRequests.get'],
		output: EndpointOutputSchemas['changeRequests.get'],
	},
	'knowledgeManagement.notes': {
		input: EndpointInputSchemas['knowledgeManagement.notes'],
		output: EndpointOutputSchemas['knowledgeManagement.notes'],
	},
	'knowledgeManagement.publicNotes': {
		input: EndpointInputSchemas['knowledgeManagement.publicNotes'],
		output: EndpointOutputSchemas['knowledgeManagement.publicNotes'],
	},
	'knowledgeManagement.inactiveNotes': {
		input: EndpointInputSchemas['knowledgeManagement.inactiveNotes'],
		output: EndpointOutputSchemas['knowledgeManagement.inactiveNotes'],
	},
	'knowledgeManagement.emptyNotes': {
		input: EndpointInputSchemas['knowledgeManagement.emptyNotes'],
		output: EndpointOutputSchemas['knowledgeManagement.emptyNotes'],
	},
	'account.me': {
		input: EndpointInputSchemas['account.me'],
		output: EndpointOutputSchemas['account.me'],
	},
	'notes.list': {
		input: EndpointInputSchemas['notes.list'],
		output: EndpointOutputSchemas['notes.list'],
	},
	'notes.create': {
		input: EndpointInputSchemas['notes.create'],
		output: EndpointOutputSchemas['notes.create'],
	},
	'notes.get': {
		input: EndpointInputSchemas['notes.get'],
		output: EndpointOutputSchemas['notes.get'],
	},
	'notes.delete': {
		input: EndpointInputSchemas['notes.delete'],
		output: EndpointOutputSchemas['notes.delete'],
	},
	'notes.update': {
		input: EndpointInputSchemas['notes.update'],
		output: EndpointOutputSchemas['notes.update'],
	},
	'notes.children': {
		input: EndpointInputSchemas['notes.children'],
		output: EndpointOutputSchemas['notes.children'],
	},
	'notes.verify': {
		input: EndpointInputSchemas['notes.verify'],
		output: EndpointOutputSchemas['notes.verify'],
	},
	'notes.flagOutdated': {
		input: EndpointInputSchemas['notes.flagOutdated'],
		output: EndpointOutputSchemas['notes.flagOutdated'],
	},
	'notes.archive': {
		input: EndpointInputSchemas['notes.archive'],
		output: EndpointOutputSchemas['notes.archive'],
	},
	'notes.owner': {
		input: EndpointInputSchemas['notes.owner'],
		output: EndpointOutputSchemas['notes.owner'],
	},
	'notes.tile': {
		input: EndpointInputSchemas['notes.tile'],
		output: EndpointOutputSchemas['notes.tile'],
	},
	'notes.search': {
		input: EndpointInputSchemas['notes.search'],
		output: EndpointOutputSchemas['notes.search'],
	},
	'tags.list': {
		input: EndpointInputSchemas['tags.list'],
		output: EndpointOutputSchemas['tags.list'],
	},
	'tags.create': {
		input: EndpointInputSchemas['tags.create'],
		output: EndpointOutputSchemas['tags.create'],
	},
	'tags.update': {
		input: EndpointInputSchemas['tags.update'],
		output: EndpointOutputSchemas['tags.update'],
	},
	'tags.delete': {
		input: EndpointInputSchemas['tags.delete'],
		output: EndpointOutputSchemas['tags.delete'],
	},
	'tags.merge': {
		input: EndpointInputSchemas['tags.merge'],
		output: EndpointOutputSchemas['tags.merge'],
	},
	'users.get': {
		input: EndpointInputSchemas['users.get'],
		output: EndpointOutputSchemas['users.get'],
	},
	'users.search': {
		input: EndpointInputSchemas['users.search'],
		output: EndpointOutputSchemas['users.search'],
	},
	'groups.get': {
		input: EndpointInputSchemas['groups.get'],
		output: EndpointOutputSchemas['groups.get'],
	},
	'groups.search': {
		input: EndpointInputSchemas['groups.search'],
		output: EndpointOutputSchemas['groups.search'],
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof sliteEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const sliteEndpointMeta = {
	'ask.question': read(
		"Ask a question in natural language; Slite answers from the notes the key's user can see, with sources. With wait=false a long answer returns a threadId to poll with ask.getThread. Uses the workspace's AI quota.",
	),
	'ask.indexContent': write(
		'Add or replace a custom document (markdown or HTML) that ask.question can answer from, under a root id you choose.',
	),
	'ask.deleteContent': destructive('Delete a custom content from AskX usage.'),
	'ask.listContent': read('List custom content ids from AskX usage.'),
	'ask.getThread': read(
		'Read an ask/agent thread back as question / answer rounds. This is both the poll endpoint for a `processing` answer (`GET /ask` returns the `threadId` to poll) and a general way to read a past conversation: it returns every round\'s question and answer, without the intermediate events. While the run is still working the response is `202` with `status: "processing"` — poll again after `retryAfter...',
	),
	'changeRequests.create': write(
		'Open a change request: an agent reads the docs you name, turns your command into proposed changes, and leaves them for review. Nothing is applied until a reviewer approves it in Slite. The response comes back as soon as the request is queued, with `status: "processing"` and the `url` to hand to the reviewers. **Beta:** change requests are not yet available to every workspace. Where they are not...',
	),
	'changeRequests.get': read(
		'Read a change request you opened or review. While the agent is still working the response is `202` with `status: "processing"` — check again after `retryAfterSeconds` / the `Retry-After` header. `status: "completed"` means no change waits for review, whether the reviewers approved or rejected them. To learn what they decided, read `changes`: one entry per proposed change, with its `outcome` and...',
	),
	'knowledgeManagement.notes': read('List notes for knowledge management.'),
	'knowledgeManagement.publicNotes': read(
		'List public notes for knowledge management.',
	),
	'knowledgeManagement.inactiveNotes': read(
		'List inactive notes for knowledge management.',
	),
	'knowledgeManagement.emptyNotes': read(
		'List empty notes for knowledge management.',
	),
	'account.me': read('The user the API key belongs to and their workspace.'),
	'notes.list': read(
		'List notes, optionally by owner or parent, 50 at a time with a cursor.',
	),
	'notes.create': write(
		'Create a note from markdown, html, or sliteml content, with a templateId or just an empty one. If no parentNoteId is specified, it will be created in your personal channel.',
	),
	'notes.get': read(
		'Get a note with its content as Markdown, HTML or SliteML.',
	),
	'notes.delete': destructive(
		'Delete a note and all its child notes. Cannot be undone.',
	),
	'notes.update': write(
		'Update note content with markdown, html, or sliteml, its title, and/or its tags',
	),
	'notes.children': read('Return note children by parent note id'),
	'notes.verify': write(
		'Set Verified status on a note with optional verification expiration',
	),
	'notes.flagOutdated': write(
		'Set Outdated status on a note with optional reason',
	),
	'notes.archive': write('Update the archived state of a note'),
	'notes.owner': write(
		'Update the owner of a note, it can be a user or a group',
	),
	'notes.tile': write(
		'Update or create tile. A tile is rendered with a structured header and a markdown content. You can create a tile by copying a tile id from Slite by clicking on `Copy block id` on an empty line setting in the editor.',
	),
	'notes.search': read(
		'Search notes based on a query. The scope of the notes is restricted to the authenticated user. Various optional filters are available to restrict the scope of the search even more.',
	),
	'tags.list': read("List the workspace's tags"),
	'tags.create': write(
		'Create a tag in the workspace. Members can, unless an admin allowed only admins to.',
	),
	'tags.update': write(
		'Update a tag. Members can, unless an admin allowed only admins to.',
	),
	'tags.delete': destructive('Delete a tag; it is removed from every note.'),
	'tags.merge': destructive(
		'Merge tags into one: notes get the target tag and the merged tags are deleted.',
	),
	'users.get': read('Get a user by ID'),
	'users.search': read('Search for users by email, name, or username'),
	'groups.get': read('Get a group by ID'),
	'groups.search': read('Search for groups by name'),
} as const satisfies RequiredPluginEndpointMeta<typeof sliteEndpointsNested>;

/**
 * A sign-in's token works only on Slite's MCP server, not on the REST API the
 * operations above call. Signed in, the plugin has these in their place.
 */
export const sliteSignIn = mcpOperations(
	{ plugin: 'slite', appName: 'Slite', url: 'https://api.slite.com/mcp' },
	sliteMcpTools,
);

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const sliteAuthConfig = {
	api_key: { account: [] as const },
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type SlitePluginOptions = {
	/** `managed` signs in with Slite through Corsair Hub; see `sliteSignIn`. */
	authType?: PickAuth<'api_key' | 'managed'>;
	/** A Slite personal API key (Settings > API), sent in the x-slite-api-key header. It acts as the user who made it. */
	key?: string;
	hooks?: InternalSlitePlugin['hooks'] &
		BaseSlitePlugin<{ authType: 'managed' }>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<
		typeof sliteEndpointsNested & typeof sliteSignIn.endpoints
	>;
};

export type SliteKeyBuilderContext = KeyBuilderContext<SlitePluginOptions>;

export type BaseSlitePlugin<T extends SlitePluginOptions> = CorsairPlugin<
	'slite',
	WayOf<T, typeof SliteSchema, typeof SliteSignInSchema>,
	WayOf<T, typeof sliteEndpointsNested, typeof sliteSignIn.endpoints>,
	typeof sliteWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalSlitePlugin = BaseSlitePlugin<SlitePluginOptions>;
export type ExternalSlitePlugin<T extends SlitePluginOptions> =
	BaseSlitePlugin<T>;

export function slite<const T extends SlitePluginOptions>(
	// Safe: every option is optional, so an empty object satisfies the type.
	incomingOptions: SlitePluginOptions & T = {} as SlitePluginOptions & T,
): ExternalSlitePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const plugin = {
		id: 'slite',
		authConfig: sliteAuthConfig,
		// Only the REST operations save records locally.
		schema: options.authType === 'managed' ? SliteSignInSchema : SliteSchema,
		options,
		hooks: options.hooks,
		...pickWay(options.authType, {
			appName: 'Slite',
			key: {
				endpoints: sliteEndpointsNested,
				endpointMeta: sliteEndpointMeta,
				endpointSchemas: sliteEndpointSchemas,
			},
			signIn: sliteSignIn,
		}),
		webhooks: sliteWebhooksNested,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error and
			// DEFAULT matches everything, so DEFAULT stays last.
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: SliteKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key && options.authType !== 'managed') return options.key;
			if (ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('slite', 'api_key');
				return key;
			}
			if (ctx.authType === 'managed') {
				return resolveManagedAccessToken(ctx, 'slite');
			}
			throw new AuthMissingError('slite', options.authType);
		},
	} satisfies Omit<
		InternalSlitePlugin,
		'schema' | 'endpoints' | 'endpointMeta'
	> &
		OperationSet & { schema: unknown };
	// The operations and the schema depend on the auth type in T, which
	// TypeScript can't work out inside the function.
	return plugin as unknown as ExternalSlitePlugin<T>;
}
