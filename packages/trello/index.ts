import type {
	BindEndpoints,
	BindWebhooks,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	CorsairWebhook,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { trelloKey } from './client';
import {
	Boards,
	Cards,
	Checklists,
	Labels,
	Lists,
	Members,
	Webhooks,
} from './endpoints';
import type {
	TrelloEndpointInputs,
	TrelloEndpointOutputs,
} from './endpoints/types';
import {
	TrelloEndpointInputSchemas,
	TrelloEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TrelloSchema } from './schema';
import {
	CardWebhooks,
	CommentWebhooks,
	ListWebhooks,
	MemberWebhooks,
} from './webhooks';
import { matchTrelloTenantWebhook } from './webhooks/tenant-matcher';
import type {
	TrelloCardCreatedEvent,
	TrelloCardUpdatedEvent,
	TrelloCommentCreatedEvent,
	TrelloListCreatedEvent,
	TrelloListUpdatedEvent,
	TrelloMemberAddedToCardEvent,
	TrelloWebhookOutputs,
} from './webhooks/types';
import {
	TrelloCardCreatedPayloadSchema,
	TrelloCardUpdatedPayloadSchema,
	TrelloCommentCreatedPayloadSchema,
	TrelloListCreatedPayloadSchema,
	TrelloListUpdatedPayloadSchema,
	TrelloMemberAddedToCardPayloadSchema,
} from './webhooks/types';

export { TrelloWebhookRegistrationError } from './endpoints/webhooks';

export type TrelloPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	trelloApiKey?: string;
	webhookSecret?: string;
	webhookCallbackUrl?: string;
	hooks?: InternalTrelloPlugin['hooks'];
	webhookHooks?: InternalTrelloPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof trelloEndpointsNested>;
};

export type TrelloContext = CorsairPluginContext<
	typeof TrelloSchema,
	TrelloPluginOptions,
	undefined,
	typeof trelloAuthConfig
>;

export type TrelloKeyBuilderContext = KeyBuilderContext<
	TrelloPluginOptions,
	typeof trelloAuthConfig
>;

export type TrelloBoundEndpoints = BindEndpoints<typeof trelloEndpointsNested>;

type TrelloEndpoint<K extends keyof TrelloEndpointOutputs> = CorsairEndpoint<
	TrelloContext,
	TrelloEndpointInputs[K],
	TrelloEndpointOutputs[K]
>;

export type TrelloEndpoints = {
	boardsGet: TrelloEndpoint<'boardsGet'>;
	boardsList: TrelloEndpoint<'boardsList'>;
	boardsCreate: TrelloEndpoint<'boardsCreate'>;
	boardsUpdate: TrelloEndpoint<'boardsUpdate'>;
	boardsDelete: TrelloEndpoint<'boardsDelete'>;
	listsGet: TrelloEndpoint<'listsGet'>;
	listsList: TrelloEndpoint<'listsList'>;
	listsCreate: TrelloEndpoint<'listsCreate'>;
	listsUpdate: TrelloEndpoint<'listsUpdate'>;
	listsArchive: TrelloEndpoint<'listsArchive'>;
	cardsGet: TrelloEndpoint<'cardsGet'>;
	cardsList: TrelloEndpoint<'cardsList'>;
	cardsListOnBoard: TrelloEndpoint<'cardsListOnBoard'>;
	cardsCreate: TrelloEndpoint<'cardsCreate'>;
	cardsUpdate: TrelloEndpoint<'cardsUpdate'>;
	cardsDelete: TrelloEndpoint<'cardsDelete'>;
	cardsMove: TrelloEndpoint<'cardsMove'>;
	membersGet: TrelloEndpoint<'membersGet'>;
	membersList: TrelloEndpoint<'membersList'>;
	labelsList: TrelloEndpoint<'labelsList'>;
	labelsCreate: TrelloEndpoint<'labelsCreate'>;
	labelsUpdate: TrelloEndpoint<'labelsUpdate'>;
	labelsDelete: TrelloEndpoint<'labelsDelete'>;
	checklistsGet: TrelloEndpoint<'checklistsGet'>;
	checklistsCreate: TrelloEndpoint<'checklistsCreate'>;
	checklistsDelete: TrelloEndpoint<'checklistsDelete'>;
	webhooksCreate: TrelloEndpoint<'webhooksCreate'>;
};

type TrelloWebhook<
	K extends keyof TrelloWebhookOutputs,
	TEvent,
> = CorsairWebhook<TrelloContext, TEvent, TrelloWebhookOutputs[K]>;

export type TrelloWebhooks = {
	cardCreated: TrelloWebhook<'cardCreated', TrelloCardCreatedEvent>;
	cardUpdated: TrelloWebhook<'cardUpdated', TrelloCardUpdatedEvent>;
	memberAddedToCard: TrelloWebhook<
		'memberAddedToCard',
		TrelloMemberAddedToCardEvent
	>;
	listCreated: TrelloWebhook<'listCreated', TrelloListCreatedEvent>;
	listUpdated: TrelloWebhook<'listUpdated', TrelloListUpdatedEvent>;
	commentCreated: TrelloWebhook<'commentCreated', TrelloCommentCreatedEvent>;
};

export type TrelloBoundWebhooks = BindWebhooks<TrelloWebhooks>;

const trelloEndpointsNested = {
	webhooks: { create: Webhooks.create },
	boards: {
		get: Boards.get,
		list: Boards.list,
		create: Boards.create,
		update: Boards.update,
		delete: Boards.del,
	},
	lists: {
		get: Lists.get,
		list: Lists.list,
		create: Lists.create,
		update: Lists.update,
		archive: Lists.archive,
	},
	cards: {
		get: Cards.get,
		list: Cards.list,
		listOnBoard: Cards.listOnBoard,
		create: Cards.create,
		update: Cards.update,
		delete: Cards.del,
		move: Cards.move,
	},
	members: {
		get: Members.get,
		list: Members.list,
	},
	labels: {
		list: Labels.list,
		create: Labels.create,
		update: Labels.update,
		delete: Labels.del,
	},
	checklists: {
		get: Checklists.get,
		create: Checklists.create,
		delete: Checklists.del,
	},
} as const;

const trelloWebhooksNested = {
	cards: {
		cardCreated: CardWebhooks.cardCreated,
		cardUpdated: CardWebhooks.cardUpdated,
	},
	members: {
		memberAddedToCard: MemberWebhooks.memberAddedToCard,
	},
	lists: {
		listCreated: ListWebhooks.listCreated,
		listUpdated: ListWebhooks.listUpdated,
	},
	comments: {
		commentCreated: CommentWebhooks.commentCreated,
	},
} as const;

export const trelloEndpointSchemas = {
	'boards.get': {
		input: TrelloEndpointInputSchemas.boardsGet,
		output: TrelloEndpointOutputSchemas.boardsGet,
	},
	'boards.list': {
		input: TrelloEndpointInputSchemas.boardsList,
		output: TrelloEndpointOutputSchemas.boardsList,
	},
	'boards.create': {
		input: TrelloEndpointInputSchemas.boardsCreate,
		output: TrelloEndpointOutputSchemas.boardsCreate,
	},
	'boards.update': {
		input: TrelloEndpointInputSchemas.boardsUpdate,
		output: TrelloEndpointOutputSchemas.boardsUpdate,
	},
	'boards.delete': {
		input: TrelloEndpointInputSchemas.boardsDelete,
		output: TrelloEndpointOutputSchemas.boardsDelete,
	},
	'lists.get': {
		input: TrelloEndpointInputSchemas.listsGet,
		output: TrelloEndpointOutputSchemas.listsGet,
	},
	'lists.list': {
		input: TrelloEndpointInputSchemas.listsList,
		output: TrelloEndpointOutputSchemas.listsList,
	},
	'lists.create': {
		input: TrelloEndpointInputSchemas.listsCreate,
		output: TrelloEndpointOutputSchemas.listsCreate,
	},
	'lists.update': {
		input: TrelloEndpointInputSchemas.listsUpdate,
		output: TrelloEndpointOutputSchemas.listsUpdate,
	},
	'lists.archive': {
		input: TrelloEndpointInputSchemas.listsArchive,
		output: TrelloEndpointOutputSchemas.listsArchive,
	},
	'cards.get': {
		input: TrelloEndpointInputSchemas.cardsGet,
		output: TrelloEndpointOutputSchemas.cardsGet,
	},
	'cards.list': {
		input: TrelloEndpointInputSchemas.cardsList,
		output: TrelloEndpointOutputSchemas.cardsList,
	},
	'cards.listOnBoard': {
		input: TrelloEndpointInputSchemas.cardsListOnBoard,
		output: TrelloEndpointOutputSchemas.cardsListOnBoard,
	},
	'cards.create': {
		input: TrelloEndpointInputSchemas.cardsCreate,
		output: TrelloEndpointOutputSchemas.cardsCreate,
	},
	'cards.update': {
		input: TrelloEndpointInputSchemas.cardsUpdate,
		output: TrelloEndpointOutputSchemas.cardsUpdate,
	},
	'cards.delete': {
		input: TrelloEndpointInputSchemas.cardsDelete,
		output: TrelloEndpointOutputSchemas.cardsDelete,
	},
	'cards.move': {
		input: TrelloEndpointInputSchemas.cardsMove,
		output: TrelloEndpointOutputSchemas.cardsMove,
	},
	'members.get': {
		input: TrelloEndpointInputSchemas.membersGet,
		output: TrelloEndpointOutputSchemas.membersGet,
	},
	'members.list': {
		input: TrelloEndpointInputSchemas.membersList,
		output: TrelloEndpointOutputSchemas.membersList,
	},
	'labels.list': {
		input: TrelloEndpointInputSchemas.labelsList,
		output: TrelloEndpointOutputSchemas.labelsList,
	},
	'labels.create': {
		input: TrelloEndpointInputSchemas.labelsCreate,
		output: TrelloEndpointOutputSchemas.labelsCreate,
	},
	'labels.update': {
		input: TrelloEndpointInputSchemas.labelsUpdate,
		output: TrelloEndpointOutputSchemas.labelsUpdate,
	},
	'labels.delete': {
		input: TrelloEndpointInputSchemas.labelsDelete,
		output: TrelloEndpointOutputSchemas.labelsDelete,
	},
	'webhooks.create': {
		input: TrelloEndpointInputSchemas.webhooksCreate,
		output: TrelloEndpointOutputSchemas.webhooksCreate,
	},
	'checklists.get': {
		input: TrelloEndpointInputSchemas.checklistsGet,
		output: TrelloEndpointOutputSchemas.checklistsGet,
	},
	'checklists.create': {
		input: TrelloEndpointInputSchemas.checklistsCreate,
		output: TrelloEndpointOutputSchemas.checklistsCreate,
	},
	'checklists.delete': {
		input: TrelloEndpointInputSchemas.checklistsDelete,
		output: TrelloEndpointOutputSchemas.checklistsDelete,
	},
} as const;

const trelloWebhookSchemas = {
	'cards.cardCreated': {
		description: 'A card was created on a board',
		payload: TrelloCardCreatedPayloadSchema,
		response: TrelloCardCreatedPayloadSchema,
	},
	'cards.cardUpdated': {
		description: 'A card was updated (name, desc, due date, labels, etc.)',
		payload: TrelloCardUpdatedPayloadSchema,
		response: TrelloCardUpdatedPayloadSchema,
	},
	'members.memberAddedToCard': {
		description: 'A member was added to a card',
		payload: TrelloMemberAddedToCardPayloadSchema,
		response: TrelloMemberAddedToCardPayloadSchema,
	},
	'lists.listCreated': {
		description: 'A new list was created on a board',
		payload: TrelloListCreatedPayloadSchema,
		response: TrelloListCreatedPayloadSchema,
	},
	'lists.listUpdated': {
		description: 'A list was updated (name, closed status, etc.)',
		payload: TrelloListUpdatedPayloadSchema,
		response: TrelloListUpdatedPayloadSchema,
	},
	'comments.commentCreated': {
		description: 'A comment was added to a card',
		payload: TrelloCommentCreatedPayloadSchema,
		response: TrelloCommentCreatedPayloadSchema,
	},
} as const;

const trelloEndpointMeta = {
	'boards.get': { riskLevel: 'read', description: 'Get a board by ID' },
	'boards.list': { riskLevel: 'read', description: 'List boards for a member' },
	'boards.create': { riskLevel: 'write', description: 'Create a new board' },
	'boards.update': { riskLevel: 'write', description: 'Update a board' },
	'boards.delete': {
		riskLevel: 'destructive',
		description: 'Delete a board',
	},
	'lists.get': { riskLevel: 'read', description: 'Get a list by ID' },
	'lists.list': {
		riskLevel: 'read',
		description:
			"List a board's lists (its columns) by board id. Use it to find a list id before creating or moving a card. For the cards themselves, use cards.listOnBoard or cards.list.",
	},
	'lists.create': {
		riskLevel: 'write',
		description: 'Create a new list on a board',
	},
	'lists.update': { riskLevel: 'write', description: 'Update a list' },
	'lists.archive': {
		riskLevel: 'write',
		description: 'Archive (close) a list',
	},
	'cards.get': { riskLevel: 'read', description: 'Get a card by ID' },
	'cards.list': {
		riskLevel: 'read',
		description:
			'List the cards in one list by list id. For every card on a board, use cards.listOnBoard.',
	},
	'cards.listOnBoard': {
		riskLevel: 'read',
		description:
			"List the cards on a whole board by board id, across all its lists (each card's idList says which list). Defaults to visible cards; up to 1000 per call, page with before/since.",
	},
	'cards.create': { riskLevel: 'write', description: 'Create a new card' },
	'cards.update': { riskLevel: 'write', description: 'Update a card' },
	'cards.delete': {
		riskLevel: 'destructive',
		description: 'Delete a card',
	},
	'cards.move': {
		riskLevel: 'write',
		description: 'Move a card to a different list or board',
	},
	'members.get': {
		riskLevel: 'read',
		description: 'Get a member by ID or username',
	},
	'members.list': { riskLevel: 'read', description: 'List members of a board' },
	'labels.list': { riskLevel: 'read', description: 'List labels on a board' },
	'labels.create': {
		riskLevel: 'write',
		description: 'Create a label on a board',
	},
	'labels.update': { riskLevel: 'write', description: 'Update a label' },
	'labels.delete': {
		riskLevel: 'destructive',
		description: 'Delete a label',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description: 'Send future Trello events for a model to a callback URL',
	},
	'checklists.get': { riskLevel: 'read', description: 'Get a checklist by ID' },
	'checklists.create': {
		riskLevel: 'write',
		description: 'Create a checklist on a card',
	},
	'checklists.delete': {
		riskLevel: 'destructive',
		description: 'Delete a checklist',
	},
} satisfies RequiredPluginEndpointMeta<typeof trelloEndpointsNested>;

const tokenUrl = 'https://auth.atlassian.com/oauth/token';
const defaultAuthType = 'api_key' as const;

export const trelloAuthConfig = {
	api_key: { account: ['trello_token', 'idModel'] },
	oauth_2: { account: ['idModel'] },
	managed: { account: ['idModel'] },
} as const satisfies PluginAuthConfig;

export type BaseTrelloPlugin<T extends TrelloPluginOptions> = CorsairPlugin<
	'trello',
	typeof TrelloSchema,
	typeof trelloEndpointsNested,
	typeof trelloWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof trelloAuthConfig
>;

export type InternalTrelloPlugin = BaseTrelloPlugin<TrelloPluginOptions>;

export type ExternalTrelloPlugin<T extends TrelloPluginOptions> =
	BaseTrelloPlugin<T>;

export function trello<const T extends TrelloPluginOptions>(
	// {} as TrelloPluginOptions & T: TypeScript cannot prove {} satisfies generic T without the
	// assertion; safe because every field in TrelloPluginOptions is optional
	incomingOptions: TrelloPluginOptions & T = {} as TrelloPluginOptions & T,
): ExternalTrelloPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'trello',
		oauthConfig: {
			providerName: 'Trello',
			authUrl: 'https://auth.atlassian.com/authorize',
			tokenUrl,
			scopes: [
				'read:board:trello',
				'write:board:trello',
				'read:organization:trello',
				'read:member:trello',
				'offline_access',
			],
			pkce: true,
			requiresRegisteredRedirect: true,
			authParams: { prompt: 'consent' },
		},
		authConfig: trelloAuthConfig,
		schema: TrelloSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: trelloEndpointsNested,
		webhooks: trelloWebhooksNested,
		endpointMeta: trelloEndpointMeta,
		endpointSchemas: trelloEndpointSchemas,
		webhookSchemas: trelloWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			return 'x-trello-webhook' in headers;
		},
		pluginTenantWebhookMatcher: matchTrelloTenantWebhook,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: TrelloKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (ctx.authType === 'oauth_2') {
					const { client_secret } =
						await ctx.keys.get_integration_credentials();
					if (client_secret) return client_secret;
				}
				const secret =
					options.webhookSecret ?? (await ctx.keys?.get_webhook_signature());
				if (!secret)
					throw new AuthMissingError(
						'trello',
						options.authType,
						'Trello webhook signing secret is missing',
					);
				return secret;
			}

			// Core omits authType without a key manager. Legacy direct credentials
			// apply across tenants, but never to a selected account or OAuth grant.
			if (
				options.authType === 'api_key' &&
				(ctx.authType === undefined || ctx.authType === 'api_key') &&
				!ctx.hasExplicitAccount &&
				options.key &&
				options.trelloApiKey
			) {
				return trelloKey(options.trelloApiKey, options.key);
			}
			if (!ctx.keys) throw new AuthMissingError('trello', options.authType);
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'trello');
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'trello',
					tokenUrl,
					bodyFormat: 'json',
				});
			}

			const [key, token] = await Promise.all([
				ctx.keys.get_api_key(),
				ctx.keys.get_trello_token(),
			]);
			// Older self-hosted accounts kept the member token in api_key
			// and supplied the application key in plugin options.
			if (!token && options.trelloApiKey)
				return trelloKey(options.trelloApiKey, key);
			return trelloKey(key, token);
		},
	} satisfies InternalTrelloPlugin;
}

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	CardCreatedData,
	CardUpdatedData,
	CommentCreatedData,
	ListCreatedData,
	ListUpdatedData,
	MemberAddedToCardData,
	TrelloCardCreatedEvent,
	TrelloCardUpdatedEvent,
	TrelloCommentCreatedEvent,
	TrelloListCreatedEvent,
	TrelloListUpdatedEvent,
	TrelloMemberAddedToCardEvent,
	TrelloMemberCreator,
	TrelloWebhookOutputs,
} from './webhooks/types';

export { createTrelloActionMatch } from './webhooks/types';

// ─────────────────────────────────────────────────────────────────────────────
// Endpoint Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	BoardsCreateInput,
	BoardsCreateResponse,
	BoardsDeleteInput,
	BoardsDeleteResponse,
	BoardsGetInput,
	BoardsGetResponse,
	BoardsListInput,
	BoardsListResponse,
	BoardsUpdateInput,
	BoardsUpdateResponse,
	CardsCreateInput,
	CardsCreateResponse,
	CardsDeleteInput,
	CardsDeleteResponse,
	CardsGetInput,
	CardsGetResponse,
	CardsListInput,
	CardsListOnBoardInput,
	CardsListOnBoardResponse,
	CardsListResponse,
	CardsMoveInput,
	CardsMoveResponse,
	CardsUpdateInput,
	CardsUpdateResponse,
	ChecklistsCreateInput,
	ChecklistsCreateResponse,
	ChecklistsDeleteInput,
	ChecklistsDeleteResponse,
	ChecklistsGetInput,
	ChecklistsGetResponse,
	LabelsCreateInput,
	LabelsCreateResponse,
	LabelsDeleteInput,
	LabelsDeleteResponse,
	LabelsListInput,
	LabelsListResponse,
	LabelsUpdateInput,
	LabelsUpdateResponse,
	ListsArchiveInput,
	ListsArchiveResponse,
	ListsCreateInput,
	ListsCreateResponse,
	ListsGetInput,
	ListsGetResponse,
	ListsListInput,
	ListsListResponse,
	ListsUpdateInput,
	ListsUpdateResponse,
	MembersGetInput,
	MembersGetResponse,
	MembersListInput,
	MembersListResponse,
	TrelloEndpointInputs,
	TrelloEndpointOutputs,
} from './endpoints/types';
