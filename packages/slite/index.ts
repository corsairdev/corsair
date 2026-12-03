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
import type { SliteContext } from './context';
import {
	accountMe,
	askQuestion,
	groupsSearch,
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
	usersSearch,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SliteSchema } from './schema';

export type { SliteContext };

const endpointsNested = {
	ask: {
		question: askQuestion,
	},
	notes: {
		create: notesCreate,
		delete: notesDelete,
		flagOutdated: notesFlagOutdated,
		get: notesGet,
		children: notesChildren,
		list: notesList,
		search: notesSearch,
		update: notesUpdate,
		archive: notesArchive,
		owner: notesOwner,
		tile: notesTile,
		verify: notesVerify,
	},
	account: {
		me: accountMe,
	},
	groups: {
		search: groupsSearch,
	},
	users: {
		search: usersSearch,
	},
} as const;

const webhooksNested = {} as const;

export const endpointSchemas = {
	'ask.question': {
		input: EndpointInputSchemas['ask.question'],
		output: EndpointOutputSchemas['ask.question'],
	},
	'notes.create': {
		input: EndpointInputSchemas['notes.create'],
		output: EndpointOutputSchemas['notes.create'],
	},
	'notes.delete': {
		input: EndpointInputSchemas['notes.delete'],
		output: EndpointOutputSchemas['notes.delete'],
	},
	'notes.flagOutdated': {
		input: EndpointInputSchemas['notes.flagOutdated'],
		output: EndpointOutputSchemas['notes.flagOutdated'],
	},
	'notes.get': {
		input: EndpointInputSchemas['notes.get'],
		output: EndpointOutputSchemas['notes.get'],
	},
	'notes.children': {
		input: EndpointInputSchemas['notes.children'],
		output: EndpointOutputSchemas['notes.children'],
	},
	'account.me': {
		input: EndpointInputSchemas['account.me'],
		output: EndpointOutputSchemas['account.me'],
	},
	'notes.list': {
		input: EndpointInputSchemas['notes.list'],
		output: EndpointOutputSchemas['notes.list'],
	},
	'groups.search': {
		input: EndpointInputSchemas['groups.search'],
		output: EndpointOutputSchemas['groups.search'],
	},
	'notes.search': {
		input: EndpointInputSchemas['notes.search'],
		output: EndpointOutputSchemas['notes.search'],
	},
	'users.search': {
		input: EndpointInputSchemas['users.search'],
		output: EndpointOutputSchemas['users.search'],
	},
	'notes.update': {
		input: EndpointInputSchemas['notes.update'],
		output: EndpointOutputSchemas['notes.update'],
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
	'notes.verify': {
		input: EndpointInputSchemas['notes.verify'],
		output: EndpointOutputSchemas['notes.verify'],
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof endpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

const endpointMeta = {
	'ask.question': read('Ask a question. The answer is not stored.'),
	'notes.create': write('Create a note. Note content is not stored.'),
	'notes.delete': destructive('Delete a note and its children.'),
	'notes.flagOutdated': write('Flag a note as outdated.'),
	'notes.get': read('Get a note by id. Note content is not stored.'),
	'notes.children': read('List child notes.'),
	'account.me': read(
		'Get the authenticated user. Email addresses are not stored.',
	),
	'notes.list': read('List notes.'),
	'groups.search': read('Search groups by name.'),
	'notes.search': read('Search notes. Note content is not stored.'),
	'users.search': read('Search users. Email addresses are not stored.'),
	'notes.update': write('Update a note. Note content is not stored.'),
	'notes.archive': write('Archive or unarchive a note.'),
	'notes.owner': write('Change the owner of a note.'),
	'notes.tile': write('Update a tile. Tile content is not stored.'),
	'notes.verify': write('Verify a note.'),
} as const satisfies RequiredPluginEndpointMeta<typeof endpointsNested>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const authConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type SlitePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalSlitePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpointsNested>;
};

export type SliteKeyBuilderContext = KeyBuilderContext<SlitePluginOptions>;

export type BaseSlitePlugin<T extends SlitePluginOptions> = CorsairPlugin<
	'slite',
	typeof SliteSchema,
	typeof endpointsNested,
	typeof webhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalSlitePlugin = BaseSlitePlugin<SlitePluginOptions>;
export type ExternalSlitePlugin<T extends SlitePluginOptions> =
	BaseSlitePlugin<T>;

export function slite<const T extends SlitePluginOptions>(
	incomingOptions: SlitePluginOptions & T = {} as SlitePluginOptions & T,
): ExternalSlitePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'slite',
		authConfig,
		schema: SliteSchema,
		options,
		hooks: options.hooks,
		endpoints: endpointsNested,
		webhooks: webhooksNested,
		endpointMeta,
		endpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: SliteKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('slite', 'api_key');
				return key;
			}
			if (source === 'endpoint') throw new AuthMissingError('slite', 'api_key');
			return '';
		},
	} satisfies InternalSlitePlugin;
}
