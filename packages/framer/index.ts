import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { framerEndpointsNested } from './endpoints';
import type {
	FramerEndpointInputs,
	FramerEndpointOutputs,
	FramerOperation,
} from './endpoints/types';
import {
	FramerEndpointInputSchemas,
	FramerEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FramerSchema } from './schema';

export { FramerUnconfirmedError } from './client';
export type {
	FramerEndpointInputs,
	FramerEndpointOutputs,
	FramerOperation,
} from './endpoints/types';

export type FramerPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** An access token of Framer's MCP server, for the default tenant. It lasts 10 minutes. */
	key?: string;
	hooks?: InternalFramerPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof framerEndpointsNested>;
};

export type FramerContext = CorsairPluginContext<
	typeof FramerSchema,
	FramerPluginOptions
>;
export type FramerKeyBuilderContext = KeyBuilderContext<FramerPluginOptions>;
export type FramerBoundEndpoints = BindEndpoints<typeof framerEndpointsNested>;
export type FramerEndpoints = {
	[K in FramerOperation]: CorsairEndpoint<
		FramerContext,
		FramerEndpointInputs[K],
		FramerEndpointOutputs[K]
	>;
};

const schemas = <K extends FramerOperation>(operation: K) =>
	({
		input: FramerEndpointInputSchemas[operation],
		output: FramerEndpointOutputSchemas[operation],
	}) as const;

export const framerEndpointSchemas = {
	'workspaces.list': schemas('workspaces.list'),
	'projects.list': schemas('projects.list'),
	'projects.get': schemas('projects.get'),
	'projects.create': schemas('projects.create'),
	'projects.rename': schemas('projects.rename'),
	'site.update': schemas('site.update'),
	'pages.list': schemas('pages.list'),
	'pages.get': schemas('pages.get'),
	'pages.create': schemas('pages.create'),
	'pages.update': schemas('pages.update'),
	'pages.delete': schemas('pages.delete'),
	'pages.screenshot': schemas('pages.screenshot'),
	'text.search': schemas('text.search'),
	'text.replace': schemas('text.replace'),
	'collections.list': schemas('collections.list'),
	'collections.get': schemas('collections.get'),
	'collections.create': schemas('collections.create'),
	'collections.addFields': schemas('collections.addFields'),
	'collections.delete': schemas('collections.delete'),
	'items.list': schemas('items.list'),
	'items.get': schemas('items.get'),
	'items.create': schemas('items.create'),
	'items.update': schemas('items.update'),
	'items.delete': schemas('items.delete'),
	'publishing.status': schemas('publishing.status'),
	'publishing.getVersion': schemas('publishing.getVersion'),
	'publishing.publish': schemas('publishing.publish'),
	'publishing.deploy': schemas('publishing.deploy'),
	'publishing.unpublish': schemas('publishing.unpublish'),
	'publishing.setStaging': schemas('publishing.setStaging'),
	'branches.list': schemas('branches.list'),
	'branches.getChanges': schemas('branches.getChanges'),
	'branches.create': schemas('branches.create'),
	'branches.merge': schemas('branches.merge'),
	'branches.delete': schemas('branches.delete'),
	'redirects.list': schemas('redirects.list'),
	'redirects.create': schemas('redirects.create'),
	'redirects.update': schemas('redirects.update'),
	'redirects.delete': schemas('redirects.delete'),
	'customCode.list': schemas('customCode.list'),
	'customCode.create': schemas('customCode.create'),
	'customCode.update': schemas('customCode.update'),
	'customCode.delete': schemas('customCode.delete'),
	'code.list': schemas('code.list'),
	'code.read': schemas('code.read'),
	'code.search': schemas('code.search'),
	'code.create': schemas('code.create'),
	'code.update': schemas('code.update'),
	'code.delete': schemas('code.delete'),
	'comments.list': schemas('comments.list'),
	'comments.resolve': schemas('comments.resolve'),
	'members.list': schemas('members.list'),
	'members.add': schemas('members.add'),
	'members.update': schemas('members.update'),
	'members.remove': schemas('members.remove'),
	'domains.list': schemas('domains.list'),
	'domains.add': schemas('domains.add'),
	'domains.remove': schemas('domains.remove'),
	'analytics.overview': schemas('analytics.overview'),
	'analytics.query': schemas('analytics.query'),
	'analytics.listFunnels': schemas('analytics.listFunnels'),
	'analytics.getFunnel': schemas('analytics.getFunnel'),
	'analytics.getAbTest': schemas('analytics.getAbTest'),
	'assets.upload': schemas('assets.upload'),
	'docs.read': schemas('docs.read'),
	'programs.read': schemas('programs.read'),
	'programs.run': schemas('programs.run'),
} as const satisfies RequiredPluginEndpointSchemas<
	typeof framerEndpointsNested
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
// Shows something to other people, gives them access, or can't be taken back.
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const framerEndpointMeta = {
	'workspaces.list': read(
		"The user's workspaces, with their plan and whether they can create projects there.",
	),
	'projects.list': read(
		'Framer projects the user can open, most recently opened first.',
	),
	'projects.get': read(
		"One project: its title, its site's search settings, domains, CMS collections, languages, the branch, and what the user may do in it.",
	),
	'projects.create': write(
		'Create a project: empty, as a copy of one of the user, or from a remix link. Nothing of it is public until it is published.',
	),
	'projects.rename': write(
		'Change the title of a project in the dashboard. The title in search results is site.update.',
	),
	'site.update': write(
		"Change the whole site's title, description, sharing picture, icon or Google Analytics id. It is public after the next publish.",
	),
	'pages.list': read(
		'The pages of a site, with their path, title, description and whether search engines may list them.',
	),
	'pages.get': read(
		'One page: its settings and the text on it, layer by layer.',
	),
	'pages.create': write(
		'Add an empty page to a site. programs.run puts layers on it.',
	),
	'pages.update': write(
		"Change a page's name, path, title, description or sharing picture, keep it out of search engines, or make it a draft. It is public after the next publish.",
	),
	'pages.delete': destructive('Delete a page with everything on it.'),
	'pages.screenshot': read(
		'A picture of a page or a layer as it is in the project now, published or not. The reply has its address.',
	),
	'text.search': read(
		'Find text on the pages and components of a site. CMS items have items.list.',
	),
	'text.replace': write(
		'Replace a piece of text on a page, in a layer or everywhere on the site. Styles and links stay. It is public after the next publish.',
	),
	'collections.list': read('The CMS collections of a site, with their fields.'),
	'collections.get': read(
		'One CMS collection: its fields with their options, and the pages that show its items.',
	),
	'collections.create': write(
		'Create a CMS collection with its fields. It gets a slug field by itself.',
	),
	'collections.addFields': write('Add fields to a CMS collection.'),
	'collections.delete': destructive(
		'Delete a CMS collection with all of its items.',
	),
	'items.list': read(
		'Items of a CMS collection, in their order, with their values by field name.',
	),
	'items.get': read(
		'One CMS item with all of its values. Formatted text is Markdown.',
	),
	'items.create': write(
		'Add up to 50 items to a CMS collection, such as blog posts. Formatted text takes Markdown. They are public after the next publish, drafts are not.',
	),
	'items.update': write(
		'Change CMS items. Fields that are left out stay, and formatted text is replaced as a whole. It is public after the next publish.',
	),
	'items.delete': destructive('Delete CMS items.'),
	'publishing.status': read(
		'Whether a project can be published, where it would go, what has changed since, and the latest versions.',
	),
	'publishing.getVersion': read(
		'Where one published version stands: pending, optimizing, ready or failed.',
	),
	'publishing.publish': destructive(
		'Publish a project, so that everyone sees its changes. It goes to the live site, to staging when that is on, or to a preview for a branch. publishing.status says where.',
	),
	'publishing.deploy': destructive(
		'Put a version that is on staging on the live site.',
	),
	'publishing.unpublish': destructive(
		'Take a site offline. Framer asks the user to confirm it on a page of its own.',
	),
	'publishing.setStaging': destructive(
		'Turn the staging address on or off, which changes where publishing goes.',
	),
	'branches.list': read('The branches of a project.'),
	'branches.getChanges': read(
		'What a branch changes, compared with the one it goes back into.',
	),
	'branches.create': write(
		'Create a branch, to work without touching main. Needs a plan with branches.',
	),
	'branches.merge': destructive(
		'Merge a branch into the one it came from. It is public after the next publish.',
	),
	'branches.delete': destructive('Delete a branch with the changes on it.'),
	'redirects.list': read('The redirects of a site.'),
	'redirects.create': write(
		'Send visitors from old paths to new ones, permanently. Needs a plan with redirects.',
	),
	'redirects.update': write('Change a redirect.'),
	'redirects.delete': destructive(
		'Delete redirects. Their old paths stop working.',
	),
	'customCode.list': read(
		'Custom code of a site: the HTML it adds to its pages, such as scripts and structured data.',
	),
	'customCode.create': write(
		'Add HTML to all pages or to some, such as an analytics script or structured data. It runs after the next publish.',
	),
	'customCode.update': write('Change a piece of custom code, or turn it off.'),
	'customCode.delete': destructive('Delete pieces of custom code.'),
	'code.list': read(
		'The code files of a project: its own React components and overrides.',
	),
	'code.read': read('One code file.'),
	'code.search': read('Find a pattern in the code files.'),
	'code.create': write(
		'Create a code file, such as a React component. diagnostics has the errors Framer finds in it.',
	),
	'code.update': write(
		'Change a code file: give the whole file, or one piece of it to replace.',
	),
	'code.delete': destructive(
		'Delete a code file. Places that use its component lose it.',
	),
	'comments.list': read(
		'Comments people left in the project, with their replies and the layers they are about.',
	),
	'comments.resolve': write('Mark a comment thread as done.'),
	'members.list': read(
		'Who can open the project, who is invited and who asked for access.',
	),
	'members.add': destructive(
		'Give someone access to the project, or invite them by mail. Framer can ask the user to confirm it on a page of its own.',
	),
	'members.update': destructive('Change what a member or an invite may do.'),
	'members.remove': destructive(
		'Take away access from someone, cancel an invite or decline a request.',
	),
	'domains.list': read(
		'The domains of a site, whether they work, and the DNS records that are missing.',
	),
	'domains.add': destructive(
		'Connect a domain of the user, or claim a free Framer one. The reply has the DNS records to set.',
	),
	'domains.remove': destructive(
		'Take a domain off the site, which is then offline there.',
	),
	'analytics.overview': read(
		'How a site does: visitors and page views in total and by day, and the top pages, sources, countries and devices.',
	),
	'analytics.query': read(
		'Ask the analytics of a site something of your own, as a SELECT over its events.',
	),
	'analytics.listFunnels': read(
		'The conversion funnels and A/B tests of a site.',
	),
	'analytics.getFunnel': read(
		'How many visitors get from step to step of a funnel.',
	),
	'analytics.getAbTest': read(
		'How the versions of a page do in an A/B test, and which one is ahead.',
	),
	'assets.upload': write(
		'Upload a picture, video or other file to a project, and get its address for a CMS field or a page.',
	),
	'docs.read': read(
		"Framer's own manual for programs.read and programs.run. Start with README.md, then read the parts it names for the task.",
	),
	'programs.read': read(
		'Run a program that reads a project in ways the other operations do not, such as the layout of a page. Framer refuses any change in it. Read docs.read first.',
	),
	'programs.run': destructive(
		'Run a program that changes a project in ways the other operations do not, such as designing a section, styles, components, translations and forms. It can also publish and delete. Read docs.read first.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof framerEndpointsNested>;

const defaultAuthType = 'oauth_2' as const;

export const framerAuthConfig = {
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type BaseFramerPlugin<T extends FramerPluginOptions> = CorsairPlugin<
	'framer',
	typeof FramerSchema,
	typeof framerEndpointsNested,
	Record<string, never>,
	T,
	typeof defaultAuthType
>;
export type InternalFramerPlugin = BaseFramerPlugin<FramerPluginOptions>;
export type ExternalFramerPlugin<T extends FramerPluginOptions> =
	BaseFramerPlugin<T>;

const OAUTH = 'https://api.framer.com/auth/oauth';
const AUTHORIZE_URL = `${OAUTH}/authorize`;
const TOKEN_URL = `${OAUTH}/token`;
const RESOURCE = 'https://mcp.framer.com/mcp';
const SCOPES = ['mcp:project'];

export function framer<const T extends FramerPluginOptions>(
	// Safe: every option is optional, so an empty object satisfies the type.
	incomingOptions: FramerPluginOptions & T = {} as FramerPluginOptions & T,
): ExternalFramerPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'framer',
		authConfig: framerAuthConfig,
		// Clients register themselves at `${OAUTH}/register` with their redirect
		// addresses. An access token lasts 10 minutes, and each renewal gives a new
		// refresh token.
		oauthConfig: {
			providerName: 'Framer',
			authUrl: AUTHORIZE_URL,
			tokenUrl: TOKEN_URL,
			scopes: SCOPES,
			pkce: true,
			requiresRegisteredRedirect: true,
			authParams: { resource: RESOURCE },
		},
		schema: FramerSchema,
		options,
		hooks: options.hooks,
		webhookHooks: undefined,
		endpoints: framerEndpointsNested,
		webhooks: {} as const,
		endpointMeta: framerEndpointMeta,
		endpointSchemas: framerEndpointSchemas,
		webhookSchemas: {} as const,
		pluginWebhookMatcher: undefined,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
			DEFAULT: options.errorHandlers?.DEFAULT ?? errorHandlers.DEFAULT,
		},
		keyBuilder: async (ctx: FramerKeyBuilderContext, source) => {
			if (source !== 'endpoint')
				throw new AuthMissingError('framer', 'oauth_2');
			if (
				options.key &&
				ctx.tenantId === 'default' &&
				ctx.hasExplicitAccount === false
			)
				return options.key;
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, {
					plugin: 'framer',
					tokenUrl: TOKEN_URL,
				});
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'framer');
			throw new AuthMissingError('framer', 'oauth_2');
		},
	} satisfies InternalFramerPlugin;
}
