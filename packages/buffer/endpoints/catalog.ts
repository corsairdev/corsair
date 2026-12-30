// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';
import {
	AggregatedPostMetricsInput,
	AssetsInput,
	ChannelInput,
	ChannelsInput,
	CreateIdeaInput,
	CreatePostInput,
	CreatePostTemplateInput,
	CreateTagInput,
	DailyPostingLimitsInput,
	DeletePostInput,
	DeletePostTemplateInput,
	DeleteTagInput,
	EditPostInput,
	IdeaGroupsInput,
	IdeasInput,
	MovePostInQueueInput,
	PostInput,
	PostsInput,
	PostTemplateCatalogEntryInput,
	PostTemplateCatalogInput,
	PostTemplateInput,
	PostTemplatesInput,
	PostTemplateTaxonomyInput,
	PublishPostNowInput,
	ShortenLinkInput,
	TagByIdInput,
	TagsInput,
	UpdatePostTemplateInput,
	UpdateTagInput,
} from './inputs';

const operations = {
	'account.get': define(
		'POST',
		'account',
		{},
		z.object({
			id: z.string(),
			name: z.string().nullable(),
			timezone: z.string().nullable(),
			organizations: z.array(
				z.object({
					id: z.string(),
					name: z.string(),
					channelCount: z.number().int().min(-2147483648).max(2147483647),
				}),
			),
		}),
		{
			query:
				'query Account { account { id name timezone organizations { id name channelCount } } }',
			operationName: 'Account',
			read: true,
		},
	),
	'channels.get': define(
		'POST',
		'channel',
		{ input: ChannelInput },
		z.object({
			id: z.string(),
			name: z.string(),
			displayName: z.string().nullable(),
			service: z.string(),
			organizationId: z.string(),
			timezone: z.string(),
			isQueuePaused: z.boolean(),
			isDisconnected: z.boolean(),
			externalLink: z.string().nullable(),
		}),
		{
			query:
				'query Channel($input: ChannelInput!) { channel(input: $input) { id name displayName service organizationId timezone isQueuePaused isDisconnected externalLink } }',
			operationName: 'Channel',
			read: true,
		},
	),
	'channels.list': define(
		'POST',
		'channels',
		{ input: ChannelsInput },
		z.array(
			z.object({
				id: z.string(),
				name: z.string(),
				displayName: z.string().nullable(),
				service: z.string(),
				organizationId: z.string(),
				timezone: z.string(),
				isQueuePaused: z.boolean(),
				isDisconnected: z.boolean(),
				externalLink: z.string().nullable(),
			}),
		),
		{
			query:
				'query Channels($input: ChannelsInput!) { channels(input: $input) { id name displayName service organizationId timezone isQueuePaused isDisconnected externalLink } }',
			operationName: 'Channels',
			read: true,
		},
	),
	'tags.get': define(
		'POST',
		'tag',
		{ input: TagByIdInput },
		z
			.object({
				id: z.string(),
				name: z.string(),
				color: z.string(),
				colorName: z.string().nullable(),
			})
			.nullable(),
		{
			query:
				'query Tag($input: TagByIdInput!) { tag(input: $input) { id name color colorName } }',
			operationName: 'Tag',
			read: true,
		},
	),
	'tags.list': define(
		'POST',
		'tagsV2',
		{
			after: z.string().nullish(),
			first: z.number().int().min(-2147483648).max(2147483647).nullish(),
			input: TagsInput,
		},
		z.object({
			edges: z.array(
				z.object({
					cursor: z.string(),
					node: z.object({
						id: z.string(),
						name: z.string(),
						color: z.string(),
						colorName: z.string().nullable(),
					}),
				}),
			),
			pageInfo: z.object({
				startCursor: z.string().nullable(),
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
			}),
		}),
		{
			query:
				'query TagsV2($after: String, $first: Int, $input: TagsInput!) { tagsV2(after: $after, first: $first, input: $input) { edges { cursor node { id name color colorName } } pageInfo { startCursor endCursor hasNextPage hasPreviousPage } } }',
			operationName: 'TagsV2',
			read: true,
		},
	),
	'tags.create': define(
		'POST',
		'createTag',
		{ input: CreateTagInput },
		z.discriminatedUnion('__typename', [
			z.object({
				__typename: z.literal('TagActionSuccess'),
				tag: z.object({
					id: z.string(),
					name: z.string(),
					color: z.string(),
					colorName: z.string().nullable(),
				}),
			}),
			z.object({
				__typename: z.literal('InvalidInputError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('DuplicateError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('LimitReachedError'),
				message: z.string(),
			}),
			z.object({ __typename: z.literal('NotFoundError'), message: z.string() }),
			z.object({
				__typename: z.literal('UnauthorizedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('UnexpectedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('RestProxyError'),
				message: z.string(),
			}),
		]),
		{
			query:
				'mutation CreateTag($input: CreateTagInput!) { createTag(input: $input) { __typename ... on TagActionSuccess { tag { id name color colorName } } ... on InvalidInputError { message } ... on DuplicateError { message } ... on LimitReachedError { message } ... on NotFoundError { message } ... on UnauthorizedError { message } ... on UnexpectedError { message } ... on RestProxyError { message } } }',
			operationName: 'CreateTag',
			read: false,
		},
	),
	'tags.update': define(
		'POST',
		'updateTag',
		{ input: UpdateTagInput },
		z.discriminatedUnion('__typename', [
			z.object({
				__typename: z.literal('TagActionSuccess'),
				tag: z.object({
					id: z.string(),
					name: z.string(),
					color: z.string(),
					colorName: z.string().nullable(),
				}),
			}),
			z.object({
				__typename: z.literal('InvalidInputError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('DuplicateError'),
				message: z.string(),
			}),
			z.object({ __typename: z.literal('NotFoundError'), message: z.string() }),
			z.object({
				__typename: z.literal('UnauthorizedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('UnexpectedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('RestProxyError'),
				message: z.string(),
			}),
		]),
		{
			query:
				'mutation UpdateTag($input: UpdateTagInput!) { updateTag(input: $input) { __typename ... on TagActionSuccess { tag { id name color colorName } } ... on InvalidInputError { message } ... on DuplicateError { message } ... on NotFoundError { message } ... on UnauthorizedError { message } ... on UnexpectedError { message } ... on RestProxyError { message } } }',
			operationName: 'UpdateTag',
			read: false,
		},
	),
	'tags.delete': define(
		'POST',
		'deleteTag',
		{ input: DeleteTagInput },
		z.discriminatedUnion('__typename', [
			z.object({
				__typename: z.literal('DeleteTagActionSuccess'),
				id: z.string(),
			}),
			z.object({
				__typename: z.literal('InvalidInputError'),
				message: z.string(),
			}),
			z.object({ __typename: z.literal('NotFoundError'), message: z.string() }),
			z.object({
				__typename: z.literal('UnauthorizedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('UnexpectedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('RestProxyError'),
				message: z.string(),
			}),
		]),
		{
			query:
				'mutation DeleteTag($input: DeleteTagInput!) { deleteTag(input: $input) { __typename ... on DeleteTagActionSuccess { id } ... on InvalidInputError { message } ... on NotFoundError { message } ... on UnauthorizedError { message } ... on UnexpectedError { message } ... on RestProxyError { message } } }',
			operationName: 'DeleteTag',
			read: false,
		},
	),
	'posts.get': define(
		'POST',
		'post',
		{ input: PostInput },
		z.object({
			id: z.string(),
			text: z.string(),
			status: z.string(),
			dueAt: z.string().nullable(),
			sentAt: z.string().nullable(),
			createdAt: z.string(),
			updatedAt: z.string(),
			channelId: z.string(),
			channelService: z.string(),
			externalLink: z.string().nullable(),
			schedulingType: z.string().nullable(),
			shareMode: z.string(),
			assets: z.array(
				z.object({
					id: z.string().nullable(),
					source: z.string(),
					mimeType: z.string(),
					type: z.string(),
					status: z.string(),
					thumbnail: z.string(),
				}),
			),
			error: z
				.object({ message: z.string(), supportUrl: z.string().nullable() })
				.nullable(),
			tags: z.array(
				z.object({ id: z.string(), name: z.string(), color: z.string() }),
			),
		}),
		{
			query:
				'query Post($input: PostInput!) { post(input: $input) { id text status dueAt sentAt createdAt updatedAt channelId channelService externalLink schedulingType shareMode assets { id source mimeType type status thumbnail } error { message supportUrl } tags { id name color } } }',
			operationName: 'Post',
			read: true,
		},
	),
	'posts.list': define(
		'POST',
		'posts',
		{
			after: z.string().nullish(),
			first: z.number().int().min(-2147483648).max(2147483647).nullish(),
			input: PostsInput,
		},
		z.object({
			edges: z
				.array(
					z.object({
						cursor: z.string(),
						node: z.object({
							id: z.string(),
							text: z.string(),
							status: z.string(),
							dueAt: z.string().nullable(),
							sentAt: z.string().nullable(),
							createdAt: z.string(),
							updatedAt: z.string(),
							channelId: z.string(),
							channelService: z.string(),
							externalLink: z.string().nullable(),
							schedulingType: z.string().nullable(),
							shareMode: z.string(),
							assets: z.array(
								z.object({
									id: z.string().nullable(),
									source: z.string(),
									mimeType: z.string(),
									type: z.string(),
									status: z.string(),
									thumbnail: z.string(),
								}),
							),
							error: z
								.object({
									message: z.string(),
									supportUrl: z.string().nullable(),
								})
								.nullable(),
							tags: z.array(
								z.object({
									id: z.string(),
									name: z.string(),
									color: z.string(),
								}),
							),
						}),
					}),
				)
				.nullable(),
			pageInfo: z.object({
				startCursor: z.string().nullable(),
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
			}),
		}),
		{
			query:
				'query Posts($after: String, $first: Int, $input: PostsInput!) { posts(after: $after, first: $first, input: $input) { edges { cursor node { id text status dueAt sentAt createdAt updatedAt channelId channelService externalLink schedulingType shareMode assets { id source mimeType type status thumbnail } error { message supportUrl } tags { id name color } } } pageInfo { startCursor endCursor hasNextPage hasPreviousPage } } }',
			operationName: 'Posts',
			read: true,
		},
	),
	'posts.metrics': define(
		'POST',
		'aggregatedPostMetrics',
		{ input: AggregatedPostMetricsInput },
		z.object({
			metrics: z.array(
				z.object({
					name: z.string(),
					description: z.string(),
					type: z.string(),
					unit: z.string(),
					value: z.number(),
				}),
			),
			metricsUpdatedAt: z.string().nullable(),
		}),
		{
			query:
				'query AggregatedPostMetrics($input: AggregatedPostMetricsInput!) { aggregatedPostMetrics(input: $input) { metrics { name description type unit value } metricsUpdatedAt } }',
			operationName: 'AggregatedPostMetrics',
			read: true,
		},
	),
	'posts.dailyLimits': define(
		'POST',
		'dailyPostingLimits',
		{ input: DailyPostingLimitsInput },
		z.array(
			z.object({
				channelId: z.string(),
				isAtLimit: z.boolean(),
				limit: z.number().int().min(-2147483648).max(2147483647).nullable(),
				scheduled: z.number().int().min(-2147483648).max(2147483647),
				sent: z.number().int().min(-2147483648).max(2147483647),
			}),
		),
		{
			query:
				'query DailyPostingLimits($input: DailyPostingLimitsInput!) { dailyPostingLimits(input: $input) { channelId isAtLimit limit scheduled sent } }',
			operationName: 'DailyPostingLimits',
			read: true,
		},
	),
	'posts.create': define(
		'POST',
		'createPost',
		{ input: CreatePostInput },
		z.discriminatedUnion('__typename', [
			z.object({
				__typename: z.literal('PostActionSuccess'),
				post: z.object({
					id: z.string(),
					text: z.string(),
					status: z.string(),
					dueAt: z.string().nullable(),
					sentAt: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					channelId: z.string(),
					channelService: z.string(),
					externalLink: z.string().nullable(),
					schedulingType: z.string().nullable(),
					shareMode: z.string(),
					assets: z.array(
						z.object({
							id: z.string().nullable(),
							source: z.string(),
							mimeType: z.string(),
							type: z.string(),
							status: z.string(),
							thumbnail: z.string(),
						}),
					),
					error: z
						.object({ message: z.string(), supportUrl: z.string().nullable() })
						.nullable(),
					tags: z.array(
						z.object({ id: z.string(), name: z.string(), color: z.string() }),
					),
				}),
			}),
			z.object({ __typename: z.literal('NotFoundError'), message: z.string() }),
			z.object({
				__typename: z.literal('UnauthorizedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('UnexpectedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('RestProxyError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('LimitReachedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('InvalidInputError'),
				message: z.string(),
			}),
		]),
		{
			query:
				'mutation CreatePost($input: CreatePostInput!) { createPost(input: $input) { __typename ... on PostActionSuccess { post { id text status dueAt sentAt createdAt updatedAt channelId channelService externalLink schedulingType shareMode assets { id source mimeType type status thumbnail } error { message supportUrl } tags { id name color } } } ... on NotFoundError { message } ... on UnauthorizedError { message } ... on UnexpectedError { message } ... on RestProxyError { message } ... on LimitReachedError { message } ... on InvalidInputError { message } } }',
			operationName: 'CreatePost',
			read: false,
		},
	),
	'posts.update': define(
		'POST',
		'editPost',
		{ input: EditPostInput },
		z.discriminatedUnion('__typename', [
			z.object({
				__typename: z.literal('PostActionSuccess'),
				post: z.object({
					id: z.string(),
					text: z.string(),
					status: z.string(),
					dueAt: z.string().nullable(),
					sentAt: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					channelId: z.string(),
					channelService: z.string(),
					externalLink: z.string().nullable(),
					schedulingType: z.string().nullable(),
					shareMode: z.string(),
					assets: z.array(
						z.object({
							id: z.string().nullable(),
							source: z.string(),
							mimeType: z.string(),
							type: z.string(),
							status: z.string(),
							thumbnail: z.string(),
						}),
					),
					error: z
						.object({ message: z.string(), supportUrl: z.string().nullable() })
						.nullable(),
					tags: z.array(
						z.object({ id: z.string(), name: z.string(), color: z.string() }),
					),
				}),
			}),
			z.object({ __typename: z.literal('NotFoundError'), message: z.string() }),
			z.object({
				__typename: z.literal('UnauthorizedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('UnexpectedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('RestProxyError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('LimitReachedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('InvalidInputError'),
				message: z.string(),
			}),
		]),
		{
			query:
				'mutation EditPost($input: EditPostInput!) { editPost(input: $input) { __typename ... on PostActionSuccess { post { id text status dueAt sentAt createdAt updatedAt channelId channelService externalLink schedulingType shareMode assets { id source mimeType type status thumbnail } error { message supportUrl } tags { id name color } } } ... on NotFoundError { message } ... on UnauthorizedError { message } ... on UnexpectedError { message } ... on RestProxyError { message } ... on LimitReachedError { message } ... on InvalidInputError { message } } }',
			operationName: 'EditPost',
			read: false,
		},
	),
	'posts.delete': define(
		'POST',
		'deletePost',
		{ input: DeletePostInput },
		z.discriminatedUnion('__typename', [
			z.object({ __typename: z.literal('DeletePostSuccess'), id: z.string() }),
			z.object({
				__typename: z.literal('VoidMutationError'),
				message: z.string(),
			}),
		]),
		{
			query:
				'mutation DeletePost($input: DeletePostInput!) { deletePost(input: $input) { __typename ... on DeletePostSuccess { id } ... on VoidMutationError { message } } }',
			operationName: 'DeletePost',
			read: false,
		},
	),
	'posts.moveInQueue': define(
		'POST',
		'movePostInQueue',
		{ input: MovePostInQueueInput },
		z.discriminatedUnion('__typename', [
			z.object({
				__typename: z.literal('PostActionSuccess'),
				post: z.object({
					id: z.string(),
					text: z.string(),
					status: z.string(),
					dueAt: z.string().nullable(),
					sentAt: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					channelId: z.string(),
					channelService: z.string(),
					externalLink: z.string().nullable(),
					schedulingType: z.string().nullable(),
					shareMode: z.string(),
					assets: z.array(
						z.object({
							id: z.string().nullable(),
							source: z.string(),
							mimeType: z.string(),
							type: z.string(),
							status: z.string(),
							thumbnail: z.string(),
						}),
					),
					error: z
						.object({ message: z.string(), supportUrl: z.string().nullable() })
						.nullable(),
					tags: z.array(
						z.object({ id: z.string(), name: z.string(), color: z.string() }),
					),
				}),
			}),
			z.object({
				__typename: z.literal('VoidMutationError'),
				message: z.string(),
			}),
		]),
		{
			query:
				'mutation MovePostInQueue($input: MovePostInQueueInput!) { movePostInQueue(input: $input) { __typename ... on PostActionSuccess { post { id text status dueAt sentAt createdAt updatedAt channelId channelService externalLink schedulingType shareMode assets { id source mimeType type status thumbnail } error { message supportUrl } tags { id name color } } } ... on VoidMutationError { message } } }',
			operationName: 'MovePostInQueue',
			read: false,
		},
	),
	'posts.publishNow': define(
		'POST',
		'publishPostNow',
		{ input: PublishPostNowInput },
		z.discriminatedUnion('__typename', [
			z.object({
				__typename: z.literal('PostActionSuccess'),
				post: z.object({
					id: z.string(),
					text: z.string(),
					status: z.string(),
					dueAt: z.string().nullable(),
					sentAt: z.string().nullable(),
					createdAt: z.string(),
					updatedAt: z.string(),
					channelId: z.string(),
					channelService: z.string(),
					externalLink: z.string().nullable(),
					schedulingType: z.string().nullable(),
					shareMode: z.string(),
					assets: z.array(
						z.object({
							id: z.string().nullable(),
							source: z.string(),
							mimeType: z.string(),
							type: z.string(),
							status: z.string(),
							thumbnail: z.string(),
						}),
					),
					error: z
						.object({ message: z.string(), supportUrl: z.string().nullable() })
						.nullable(),
					tags: z.array(
						z.object({ id: z.string(), name: z.string(), color: z.string() }),
					),
				}),
			}),
			z.object({ __typename: z.literal('NotFoundError'), message: z.string() }),
			z.object({
				__typename: z.literal('UnauthorizedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('UnexpectedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('RestProxyError'),
				message: z.string(),
			}),
		]),
		{
			query:
				'mutation PublishPostNow($input: PublishPostNowInput!) { publishPostNow(input: $input) { __typename ... on PostActionSuccess { post { id text status dueAt sentAt createdAt updatedAt channelId channelService externalLink schedulingType shareMode assets { id source mimeType type status thumbnail } error { message supportUrl } tags { id name color } } } ... on NotFoundError { message } ... on UnauthorizedError { message } ... on UnexpectedError { message } ... on RestProxyError { message } } }',
			operationName: 'PublishPostNow',
			read: false,
		},
	),
	'ideas.listGroups': define(
		'POST',
		'ideaGroups',
		{ input: IdeaGroupsInput },
		z.array(
			z.object({ id: z.string(), name: z.string(), isLocked: z.boolean() }),
		),
		{
			query:
				'query IdeaGroups($input: IdeaGroupsInput!) { ideaGroups(input: $input) { id name isLocked } }',
			operationName: 'IdeaGroups',
			read: true,
		},
	),
	'ideas.list': define(
		'POST',
		'ideas',
		{
			after: z.string().nullish(),
			first: z.number().int().min(-2147483648).max(2147483647).nullish(),
			input: IdeasInput,
		},
		z.object({
			edges: z.array(
				z.object({
					cursor: z.string(),
					node: z.object({
						id: z.string(),
						organizationId: z.string(),
						groupId: z.string().nullable(),
						position: z.number().nullable(),
						createdAt: z.number().int().min(-2147483648).max(2147483647),
						updatedAt: z.number().int().min(-2147483648).max(2147483647),
						content: z.object({
							title: z.string().nullable(),
							text: z.string().nullable(),
							aiAssisted: z.boolean(),
							date: z.string().nullable(),
							services: z.array(z.string()),
						}),
					}),
				}),
			),
			pageInfo: z.object({
				startCursor: z.string().nullable(),
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
			}),
		}),
		{
			query:
				'query Ideas($after: String, $first: Int, $input: IdeasInput!) { ideas(after: $after, first: $first, input: $input) { edges { cursor node { id organizationId groupId position createdAt updatedAt content { title text aiAssisted date services } } } pageInfo { startCursor endCursor hasNextPage hasPreviousPage } } }',
			operationName: 'Ideas',
			read: true,
		},
	),
	'ideas.create': define(
		'POST',
		'createIdea',
		{ input: CreateIdeaInput },
		z.discriminatedUnion('__typename', [
			z.object({
				__typename: z.literal('Idea'),
				id: z.string(),
				organizationId: z.string(),
				groupId: z.string().nullable(),
				position: z.number().nullable(),
				createdAt: z.number().int().min(-2147483648).max(2147483647),
				updatedAt: z.number().int().min(-2147483648).max(2147483647),
				content: z.object({
					title: z.string().nullable(),
					text: z.string().nullable(),
					aiAssisted: z.boolean(),
					date: z.string().nullable(),
					services: z.array(z.string()),
				}),
			}),
			z.object({
				__typename: z.literal('IdeaResponse'),
				idea: z
					.object({
						id: z.string(),
						organizationId: z.string(),
						groupId: z.string().nullable(),
						position: z.number().nullable(),
						createdAt: z.number().int().min(-2147483648).max(2147483647),
						updatedAt: z.number().int().min(-2147483648).max(2147483647),
						content: z.object({
							title: z.string().nullable(),
							text: z.string().nullable(),
							aiAssisted: z.boolean(),
							date: z.string().nullable(),
							services: z.array(z.string()),
						}),
					})
					.nullable(),
				refreshIdeas: z.boolean(),
			}),
			z.object({
				__typename: z.literal('InvalidInputError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('UnauthorizedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('UnexpectedError'),
				message: z.string(),
			}),
			z.object({
				__typename: z.literal('LimitReachedError'),
				message: z.string(),
			}),
		]),
		{
			query:
				'mutation CreateIdea($input: CreateIdeaInput!) { createIdea(input: $input) { __typename ... on Idea { id organizationId groupId position createdAt updatedAt content { title text aiAssisted date services } } ... on IdeaResponse { idea { id organizationId groupId position createdAt updatedAt content { title text aiAssisted date services } } refreshIdeas } ... on InvalidInputError { message } ... on UnauthorizedError { message } ... on UnexpectedError { message } ... on LimitReachedError { message } } }',
			operationName: 'CreateIdea',
			read: false,
		},
	),
	'assets.list': define(
		'POST',
		'assets',
		{
			after: z.string().nullish(),
			first: z.number().int().min(-2147483648).max(2147483647).nullish(),
			input: AssetsInput,
		},
		z.object({
			edges: z.array(
				z.object({
					cursor: z.string(),
					node: z.object({
						id: z.string().nullable(),
						source: z.string(),
						mimeType: z.string(),
						type: z.string(),
						status: z.string(),
						thumbnail: z.string(),
					}),
				}),
			),
			pageInfo: z.object({
				startCursor: z.string().nullable(),
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
			}),
		}),
		{
			query:
				'query Assets($after: String, $first: Int, $input: AssetsInput!) { assets(after: $after, first: $first, input: $input) { edges { cursor node { id source mimeType type status thumbnail } } pageInfo { startCursor endCursor hasNextPage hasPreviousPage } } }',
			operationName: 'Assets',
			read: true,
		},
	),
	'templates.get': define(
		'POST',
		'postTemplate',
		{ input: PostTemplateInput },
		z
			.object({
				id: z.string(),
				title: z.string(),
				body: z.string(),
				description: z.string(),
				emoji: z.string(),
				organizationId: z.string(),
				visibility: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.nullable(),
		{
			query:
				'query PostTemplate($input: PostTemplateInput!) { postTemplate(input: $input) { id title body description emoji organizationId visibility createdAt updatedAt } }',
			operationName: 'PostTemplate',
			read: true,
		},
	),
	'templates.list': define(
		'POST',
		'postTemplates',
		{
			after: z.string().nullish(),
			first: z.number().int().min(-2147483648).max(2147483647).nullish(),
			input: PostTemplatesInput,
		},
		z.object({
			edges: z.array(
				z.object({
					cursor: z.string(),
					node: z.object({
						id: z.string(),
						title: z.string(),
						body: z.string(),
						description: z.string(),
						emoji: z.string(),
						organizationId: z.string(),
						visibility: z.string(),
						createdAt: z.string(),
						updatedAt: z.string(),
					}),
				}),
			),
			pageInfo: z.object({
				startCursor: z.string().nullable(),
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
			}),
		}),
		{
			query:
				'query PostTemplates($after: String, $first: Int, $input: PostTemplatesInput!) { postTemplates(after: $after, first: $first, input: $input) { edges { cursor node { id title body description emoji organizationId visibility createdAt updatedAt } } pageInfo { startCursor endCursor hasNextPage hasPreviousPage } } }',
			operationName: 'PostTemplates',
			read: true,
		},
	),
	'templates.catalog': define(
		'POST',
		'postTemplateCatalog',
		{
			after: z.string().nullish(),
			first: z.number().int().min(-2147483648).max(2147483647).nullish(),
			input: PostTemplateCatalogInput,
		},
		z.object({
			edges: z.array(
				z.object({
					cursor: z.string(),
					node: z.object({
						id: z.string(),
						slug: z.string(),
						title: z.string(),
						body: z.string(),
						description: z.string(),
						emoji: z.string(),
						categories: z.array(z.string()),
						channels: z.array(z.string()),
						format: z.string(),
						intent: z.string(),
						madeFor: z.array(z.string()),
					}),
				}),
			),
			pageInfo: z.object({
				startCursor: z.string().nullable(),
				endCursor: z.string().nullable(),
				hasNextPage: z.boolean(),
				hasPreviousPage: z.boolean(),
			}),
			totalCount: z.number().int().min(-2147483648).max(2147483647),
		}),
		{
			query:
				'query PostTemplateCatalog($after: String, $first: Int, $input: PostTemplateCatalogInput!) { postTemplateCatalog(after: $after, first: $first, input: $input) { edges { cursor node { id slug title body description emoji categories channels format intent madeFor } } pageInfo { startCursor endCursor hasNextPage hasPreviousPage } totalCount } }',
			operationName: 'PostTemplateCatalog',
			read: true,
		},
	),
	'templates.catalogEntry': define(
		'POST',
		'postTemplateCatalogEntry',
		{ input: PostTemplateCatalogEntryInput },
		z.object({
			id: z.string(),
			slug: z.string(),
			title: z.string(),
			body: z.string(),
			description: z.string(),
			emoji: z.string(),
			categories: z.array(z.string()),
			channels: z.array(z.string()),
			format: z.string(),
			intent: z.string(),
			madeFor: z.array(z.string()),
		}),
		{
			query:
				'query PostTemplateCatalogEntry($input: PostTemplateCatalogEntryInput!) { postTemplateCatalogEntry(input: $input) { id slug title body description emoji categories channels format intent madeFor } }',
			operationName: 'PostTemplateCatalogEntry',
			read: true,
		},
	),
	'templates.taxonomy': define(
		'POST',
		'postTemplateTaxonomy',
		{ input: PostTemplateTaxonomyInput },
		z.object({
			categories: z.array(
				z.object({
					slug: z.string(),
					label: z.string(),
					value: z.string(),
					description: z.string().nullable(),
				}),
			),
			channels: z.array(
				z.object({
					slug: z.string(),
					label: z.string(),
					value: z.string(),
					description: z.string().nullable(),
				}),
			),
			formats: z.array(
				z.object({
					slug: z.string(),
					label: z.string(),
					value: z.string(),
					description: z.string().nullable(),
				}),
			),
			intents: z.array(
				z.object({
					slug: z.string(),
					label: z.string(),
					value: z.string(),
					description: z.string().nullable(),
				}),
			),
			madeFor: z.array(
				z.object({
					slug: z.string(),
					label: z.string(),
					value: z.string(),
					description: z.string().nullable(),
				}),
			),
		}),
		{
			query:
				'query PostTemplateTaxonomy($input: PostTemplateTaxonomyInput!) { postTemplateTaxonomy(input: $input) { categories { slug label value description } channels { slug label value description } formats { slug label value description } intents { slug label value description } madeFor { slug label value description } } }',
			operationName: 'PostTemplateTaxonomy',
			read: true,
		},
	),
	'templates.create': define(
		'POST',
		'createPostTemplate',
		{ input: CreatePostTemplateInput },
		z.discriminatedUnion('__typename', [
			z.object({
				__typename: z.literal('CreatePostTemplateSuccess'),
				postTemplate: z.object({
					id: z.string(),
					title: z.string(),
					body: z.string(),
					description: z.string(),
					emoji: z.string(),
					organizationId: z.string(),
					visibility: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			}),
			z.object({
				__typename: z.literal('VoidMutationError'),
				message: z.string(),
			}),
		]),
		{
			query:
				'mutation CreatePostTemplate($input: CreatePostTemplateInput!) { createPostTemplate(input: $input) { __typename ... on CreatePostTemplateSuccess { postTemplate { id title body description emoji organizationId visibility createdAt updatedAt } } ... on VoidMutationError { message } } }',
			operationName: 'CreatePostTemplate',
			read: false,
		},
	),
	'templates.update': define(
		'POST',
		'updatePostTemplate',
		{ input: UpdatePostTemplateInput },
		z.discriminatedUnion('__typename', [
			z.object({
				__typename: z.literal('UpdatePostTemplateSuccess'),
				postTemplate: z.object({
					id: z.string(),
					title: z.string(),
					body: z.string(),
					description: z.string(),
					emoji: z.string(),
					organizationId: z.string(),
					visibility: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			}),
			z.object({
				__typename: z.literal('VoidMutationError'),
				message: z.string(),
			}),
		]),
		{
			query:
				'mutation UpdatePostTemplate($input: UpdatePostTemplateInput!) { updatePostTemplate(input: $input) { __typename ... on UpdatePostTemplateSuccess { postTemplate { id title body description emoji organizationId visibility createdAt updatedAt } } ... on VoidMutationError { message } } }',
			operationName: 'UpdatePostTemplate',
			read: false,
		},
	),
	'templates.delete': define(
		'POST',
		'deletePostTemplate',
		{ input: DeletePostTemplateInput },
		z.discriminatedUnion('__typename', [
			z.object({ __typename: z.literal('EmptySuccess'), _empty: z.string() }),
			z.object({
				__typename: z.literal('VoidMutationError'),
				message: z.string(),
			}),
		]),
		{
			query:
				'mutation DeletePostTemplate($input: DeletePostTemplateInput!) { deletePostTemplate(input: $input) { __typename ... on EmptySuccess { _empty } ... on VoidMutationError { message } } }',
			operationName: 'DeletePostTemplate',
			read: false,
		},
	),
	'links.shorten': define(
		'POST',
		'shortenLink',
		{ input: ShortenLinkInput },
		z.discriminatedUnion('__typename', [
			z.object({
				__typename: z.literal('ShortenLinkSuccess'),
				longUrl: z.string(),
				url: z.string(),
			}),
			z.object({
				__typename: z.literal('VoidMutationError'),
				message: z.string(),
			}),
		]),
		{
			query:
				'mutation ShortenLink($input: ShortenLinkInput!) { shortenLink(input: $input) { __typename ... on ShortenLinkSuccess { longUrl url } ... on VoidMutationError { message } } }',
			operationName: 'ShortenLink',
			read: false,
		},
	),
} as const;
export const endpoints = {
	account: {
		get: operations['account.get'].endpoint,
	},
	channels: {
		get: operations['channels.get'].endpoint,
		list: operations['channels.list'].endpoint,
	},
	tags: {
		get: operations['tags.get'].endpoint,
		list: operations['tags.list'].endpoint,
		create: operations['tags.create'].endpoint,
		update: operations['tags.update'].endpoint,
		delete: operations['tags.delete'].endpoint,
	},
	posts: {
		get: operations['posts.get'].endpoint,
		list: operations['posts.list'].endpoint,
		metrics: operations['posts.metrics'].endpoint,
		dailyLimits: operations['posts.dailyLimits'].endpoint,
		create: operations['posts.create'].endpoint,
		update: operations['posts.update'].endpoint,
		delete: operations['posts.delete'].endpoint,
		moveInQueue: operations['posts.moveInQueue'].endpoint,
		publishNow: operations['posts.publishNow'].endpoint,
	},
	ideas: {
		listGroups: operations['ideas.listGroups'].endpoint,
		list: operations['ideas.list'].endpoint,
		create: operations['ideas.create'].endpoint,
	},
	assets: {
		list: operations['assets.list'].endpoint,
	},
	templates: {
		get: operations['templates.get'].endpoint,
		list: operations['templates.list'].endpoint,
		catalog: operations['templates.catalog'].endpoint,
		catalogEntry: operations['templates.catalogEntry'].endpoint,
		taxonomy: operations['templates.taxonomy'].endpoint,
		create: operations['templates.create'].endpoint,
		update: operations['templates.update'].endpoint,
		delete: operations['templates.delete'].endpoint,
	},
	links: {
		shorten: operations['links.shorten'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'account.get': {
		input: operations['account.get'].input,
		output: operations['account.get'].output,
	},
	'channels.get': {
		input: operations['channels.get'].input,
		output: operations['channels.get'].output,
	},
	'channels.list': {
		input: operations['channels.list'].input,
		output: operations['channels.list'].output,
	},
	'tags.get': {
		input: operations['tags.get'].input,
		output: operations['tags.get'].output,
	},
	'tags.list': {
		input: operations['tags.list'].input,
		output: operations['tags.list'].output,
	},
	'tags.create': {
		input: operations['tags.create'].input,
		output: operations['tags.create'].output,
	},
	'tags.update': {
		input: operations['tags.update'].input,
		output: operations['tags.update'].output,
	},
	'tags.delete': {
		input: operations['tags.delete'].input,
		output: operations['tags.delete'].output,
	},
	'posts.get': {
		input: operations['posts.get'].input,
		output: operations['posts.get'].output,
	},
	'posts.list': {
		input: operations['posts.list'].input,
		output: operations['posts.list'].output,
	},
	'posts.metrics': {
		input: operations['posts.metrics'].input,
		output: operations['posts.metrics'].output,
	},
	'posts.dailyLimits': {
		input: operations['posts.dailyLimits'].input,
		output: operations['posts.dailyLimits'].output,
	},
	'posts.create': {
		input: operations['posts.create'].input,
		output: operations['posts.create'].output,
	},
	'posts.update': {
		input: operations['posts.update'].input,
		output: operations['posts.update'].output,
	},
	'posts.delete': {
		input: operations['posts.delete'].input,
		output: operations['posts.delete'].output,
	},
	'posts.moveInQueue': {
		input: operations['posts.moveInQueue'].input,
		output: operations['posts.moveInQueue'].output,
	},
	'posts.publishNow': {
		input: operations['posts.publishNow'].input,
		output: operations['posts.publishNow'].output,
	},
	'ideas.listGroups': {
		input: operations['ideas.listGroups'].input,
		output: operations['ideas.listGroups'].output,
	},
	'ideas.list': {
		input: operations['ideas.list'].input,
		output: operations['ideas.list'].output,
	},
	'ideas.create': {
		input: operations['ideas.create'].input,
		output: operations['ideas.create'].output,
	},
	'assets.list': {
		input: operations['assets.list'].input,
		output: operations['assets.list'].output,
	},
	'templates.get': {
		input: operations['templates.get'].input,
		output: operations['templates.get'].output,
	},
	'templates.list': {
		input: operations['templates.list'].input,
		output: operations['templates.list'].output,
	},
	'templates.catalog': {
		input: operations['templates.catalog'].input,
		output: operations['templates.catalog'].output,
	},
	'templates.catalogEntry': {
		input: operations['templates.catalogEntry'].input,
		output: operations['templates.catalogEntry'].output,
	},
	'templates.taxonomy': {
		input: operations['templates.taxonomy'].input,
		output: operations['templates.taxonomy'].output,
	},
	'templates.create': {
		input: operations['templates.create'].input,
		output: operations['templates.create'].output,
	},
	'templates.update': {
		input: operations['templates.update'].input,
		output: operations['templates.update'].output,
	},
	'templates.delete': {
		input: operations['templates.delete'].input,
		output: operations['templates.delete'].output,
	},
	'links.shorten': {
		input: operations['links.shorten'].input,
		output: operations['links.shorten'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Read the authenticated Buffer account and its organizations.',
	},
	'channels.get': {
		riskLevel: 'read',
		description: 'Read a connected social channel.',
	},
	'channels.list': {
		riskLevel: 'read',
		description: 'List connected channels for an organization.',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Read an organization tag. Experimental.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'List organization tags with pagination. Experimental.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Create an organization tag. Experimental.',
	},
	'tags.update': {
		riskLevel: 'write',
		description: 'Update an organization tag. Experimental.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		description: 'Delete an organization tag. Experimental.',
	},
	'posts.get': {
		riskLevel: 'read',
		description: 'Read a Buffer post and its publication state.',
	},
	'posts.list': {
		riskLevel: 'read',
		description: 'List Buffer posts with filters and cursor pagination.',
	},
	'posts.metrics': {
		riskLevel: 'read',
		description: 'Read aggregate metrics for eligible posts.',
	},
	'posts.dailyLimits': {
		riskLevel: 'read',
		description: 'Read the daily publishing limits for social channels.',
	},
	'posts.create': {
		riskLevel: 'destructive',
		description: 'Create a Buffer draft, schedule a post, or publish it.',
	},
	'posts.update': {
		riskLevel: 'destructive',
		description: 'Edit a Buffer post and its schedule.',
	},
	'posts.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Buffer post.',
	},
	'posts.moveInQueue': {
		riskLevel: 'write',
		description: 'Move a queued post to the top or bottom. Experimental.',
	},
	'posts.publishNow': {
		riskLevel: 'destructive',
		description:
			'Send an eligible post for immediate publishing. Experimental.',
	},
	'ideas.listGroups': {
		riskLevel: 'read',
		description: 'List idea groups for an organization.',
	},
	'ideas.list': {
		riskLevel: 'read',
		description: 'List ideas for an organization with cursor pagination.',
	},
	'ideas.create': {
		riskLevel: 'write',
		description: 'Save a content idea for an organization.',
	},
	'assets.list': {
		riskLevel: 'read',
		description: 'List media assets with cursor pagination.',
	},
	'templates.get': {
		riskLevel: 'read',
		description: 'Read an organization post template.',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'List organization post templates.',
	},
	'templates.catalog': {
		riskLevel: 'read',
		description: 'List entries in the public template catalog.',
	},
	'templates.catalogEntry': {
		riskLevel: 'read',
		description: 'Read a post template catalog entry.',
	},
	'templates.taxonomy': {
		riskLevel: 'read',
		description: 'Read available template catalog filters.',
	},
	'templates.create': {
		riskLevel: 'write',
		description: 'Create a reusable post template.',
	},
	'templates.update': {
		riskLevel: 'write',
		description: 'Update a reusable post template.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		description: 'Delete a reusable post template.',
	},
	'links.shorten': {
		riskLevel: 'write',
		description: 'Create a shortened link.',
	},
} as const;
