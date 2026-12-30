// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'amplifyLinks.get': define(
		'GET',
		'/amplify-links/{id}',
		{ id: z.uuid().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			state: z.string().nullish(),
			publishedAt: z.string().nullish(),
			endAt: z.string().nullish(),
			createdAt: z.string().nullish(),
			createdBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			labels: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			shortLink: z.string().nullish(),
			actionCount: z.number().nullish(),
			actions: z
				.array(
					z.looseObject({
						actionType: z.string().nullish(),
						allowComment: z.boolean().nullish(),
						allowLike: z.boolean().nullish(),
						allowRepost: z.boolean().nullish(),
						id: z.string().nullish(),
						targetPost: z
							.looseObject({
								linkedInContent: z.unknown().nullish(),
								linkedInUrl: z.unknown().nullish(),
								ordinalPostId: z.unknown().nullish(),
							})
							.nullish(),
						variants: z.array(z.unknown()).nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'amplifyEngagers.list': define(
		'GET',
		'/amplify-links/{id}/engagers',
		{
			id: z.uuid().min(1),
			action: z.enum(['Like', 'Comment', 'Repost', 'Post']).optional(),
			limit: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		z.looseObject({
			engagers: z
				.array(
					z.looseObject({
						actions: z.array(z.unknown()).nullish(),
						person: z
							.looseObject({
								headline: z.unknown().nullish(),
								linkedInProfileUrl: z.unknown().nullish(),
								name: z.unknown().nullish(),
								profileImageUrl: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			nextCursor: z.unknown().nullish(),
			hasMore: z.boolean().nullish(),
		}),
		{ query: ['action', 'limit', 'cursor'] },
	),
	'amplifyLinks.list': define(
		'GET',
		'/amplify-links',
		{
			states: z.string().optional(),
			labelIds: z.string().optional(),
			createdById: z.uuid().optional(),
			limit: z.int().min(1).max(100).optional(),
			cursor: z.uuid().optional(),
		},
		z.looseObject({
			amplifyLinks: z
				.array(
					z.looseObject({
						actionCount: z.number().nullish(),
						createdAt: z.string().nullish(),
						createdBy: z
							.looseObject({
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
						endAt: z.string().nullish(),
						id: z.string().nullish(),
						labels: z.array(z.unknown()).nullish(),
						publishedAt: z.string().nullish(),
						shortLink: z.string().nullish(),
						state: z.string().nullish(),
						title: z.string().nullish(),
					}),
				)
				.nullish(),
			nextCursor: z.unknown().nullish(),
		}),
		{ query: ['states', 'labelIds', 'createdById', 'limit', 'cursor'] },
	),
	'analytics.getCpm': define(
		'GET',
		'/analytics/cpm',
		{},
		z.looseObject({
			linkedIn: z.number().nullish(),
			x: z.number().nullish(),
			instagram: z.number().nullish(),
			facebook: z.number().nullish(),
			threads: z.number().nullish(),
		}),
		{},
	),
	'analytics.updateCpm': define(
		'PUT',
		'/analytics/cpm',
		{
			body: z.strictObject({
				linkedIn: z.number().min(0).optional(),
				x: z.number().min(0).optional(),
				instagram: z.number().min(0).optional(),
				facebook: z.number().min(0).optional(),
				threads: z.number().min(0).optional(),
			}),
		},
		z.looseObject({
			linkedIn: z.number().nullish(),
			x: z.number().nullish(),
			instagram: z.number().nullish(),
			facebook: z.number().nullish(),
			threads: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'linkedinAnalytics.listFollowers': define(
		'GET',
		'/analytics/linkedin/{profileId}/followers',
		{
			profileId: z.uuid().min(1),
			startDate: z.iso.date().optional(),
			endDate: z.iso.date().optional(),
		},
		z.array(
			z.looseObject({
				followerCount: z.number().nullish(),
				recordedAt: z.string().nullish(),
			}),
		),
		{ query: ['startDate', 'endDate'] },
	),
	'linkedinAnalytics.listPosts': define(
		'GET',
		'/analytics/linkedin/{profileId}/posts',
		{
			profileId: z.uuid().min(1),
			startDate: z.iso.date().optional(),
			endDate: z.iso.date().optional(),
		},
		z.array(
			z.union([
				z.looseObject({
					clickCount: z.number().nullish(),
					commentCount: z.number().nullish(),
					commentary: z.string().nullish(),
					emv: z.number().nullish(),
					engagement: z.number().nullish(),
					followerGainedFromContentCount: z.unknown().nullish(),
					id: z.string().nullish(),
					impressionCount: z.number().nullish(),
					likeCount: z.number().nullish(),
					linkClickCount: z.unknown().nullish(),
					ordinalPost: z
						.looseObject({
							campaign: z
								.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
								})
								.nullish(),
							id: z.string().nullish(),
							labels: z.array(z.unknown()).nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					premiumCtaClickCount: z.unknown().nullish(),
					profileViewFromContentCount: z.unknown().nullish(),
					publishedAt: z.string().nullish(),
					saveCount: z.number().nullish(),
					sendCount: z.number().nullish(),
					shareCount: z.number().nullish(),
					type: z.string().nullish(),
					url: z.string().nullish(),
				}),
				z.looseObject({
					clickCount: z.unknown().nullish(),
					commentCount: z.number().nullish(),
					commentary: z.string().nullish(),
					emv: z.number().nullish(),
					engagement: z.number().nullish(),
					followerGainedFromContentCount: z.number().nullish(),
					id: z.string().nullish(),
					impressionCount: z.number().nullish(),
					likeCount: z.number().nullish(),
					linkClickCount: z.number().nullish(),
					ordinalPost: z.unknown().nullish(),
					premiumCtaClickCount: z.number().nullish(),
					profileViewFromContentCount: z.number().nullish(),
					publishedAt: z.string().nullish(),
					saveCount: z.number().nullish(),
					sendCount: z.number().nullish(),
					shareCount: z.number().nullish(),
					type: z.string().nullish(),
					url: z.string().nullish(),
					videoViewCount: z.number().nullish(),
					videoViewerCount: z.number().nullish(),
					videoWatchTimeSeconds: z.number().nullish(),
				}),
			]),
		),
		{ query: ['startDate', 'endDate'] },
	),
	'xAnalytics.listFollowers': define(
		'GET',
		'/analytics/x/{profileId}/followers',
		{
			profileId: z.uuid().min(1),
			startDate: z.iso.date().optional(),
			endDate: z.iso.date().optional(),
		},
		z.array(
			z.looseObject({
				followerCount: z.number().nullish(),
				recordedAt: z.string().nullish(),
			}),
		),
		{ query: ['startDate', 'endDate'] },
	),
	'xAnalytics.listPosts': define(
		'GET',
		'/analytics/x/{profileId}/posts',
		{
			profileId: z.uuid().min(1),
			startDate: z.iso.date().optional(),
			endDate: z.iso.date().optional(),
		},
		z.array(
			z.union([
				z.looseObject({
					bookmarkCount: z.number().nullish(),
					emv: z.number().nullish(),
					engagement: z.number().nullish(),
					id: z.string().nullish(),
					impressionCount: z.number().nullish(),
					likeCount: z.number().nullish(),
					ordinalPost: z
						.looseObject({
							campaign: z
								.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
								})
								.nullish(),
							id: z.string().nullish(),
							labels: z.array(z.unknown()).nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					publishedAt: z.string().nullish(),
					quoteCount: z.number().nullish(),
					replyCount: z.number().nullish(),
					retweetCount: z.number().nullish(),
					text: z.string().nullish(),
					url: z.string().nullish(),
				}),
				z.looseObject({
					bookmarkCount: z.number().nullish(),
					emv: z.number().nullish(),
					engagement: z.number().nullish(),
					id: z.string().nullish(),
					impressionCount: z.number().nullish(),
					likeCount: z.number().nullish(),
					ordinalPost: z.unknown().nullish(),
					publishedAt: z.string().nullish(),
					quoteCount: z.number().nullish(),
					replyCount: z.number().nullish(),
					retweetCount: z.number().nullish(),
					text: z.string().nullish(),
					url: z.string().nullish(),
				}),
			]),
		),
		{ query: ['startDate', 'endDate'] },
	),
	'approvals.create': define(
		'POST',
		'/approvals',
		{
			body: z.strictObject({
				postId: z.uuid(),
				approvals: z.array(
					z.strictObject({
						userId: z.uuid(),
						message: z.string().optional(),
						dueDate: z.iso.datetime({ offset: true }).optional(),
						isBlocking: z.boolean().optional(),
					}),
				),
			}),
		},
		z.looseObject({
			createdApprovals: z
				.array(
					z.looseObject({
						approvedAt: z.string().nullish(),
						createdAt: z.string().nullish(),
						dueDate: z.string().nullish(),
						id: z.string().nullish(),
						isBlocking: z.boolean().nullish(),
						message: z.string().nullish(),
						requestedBy: z
							.looseObject({
								createdAt: z.unknown().nullish(),
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
						status: z.string().nullish(),
						user: z
							.looseObject({
								createdAt: z.unknown().nullish(),
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			existingApprovals: z
				.array(
					z.looseObject({
						approvedAt: z.string().nullish(),
						createdAt: z.string().nullish(),
						dueDate: z.string().nullish(),
						id: z.string().nullish(),
						isBlocking: z.boolean().nullish(),
						message: z.string().nullish(),
						requestedBy: z
							.looseObject({
								createdAt: z.unknown().nullish(),
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
						status: z.string().nullish(),
						user: z
							.looseObject({
								createdAt: z.unknown().nullish(),
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: 'body' },
	),
	'approvals.delete': define(
		'DELETE',
		'/approvals/{id}',
		{ id: z.uuid().min(1) },
		z.looseObject({
			deletedApproval: z
				.looseObject({
					id: z.string().nullish(),
					status: z.string().nullish(),
					isBlocking: z.boolean().nullish(),
					message: z.string().nullish(),
					dueDate: z.string().nullish(),
					approvedAt: z.string().nullish(),
					createdAt: z.string().nullish(),
					user: z
						.looseObject({
							id: z.string().nullish(),
							firstName: z.string().nullish(),
							lastName: z.string().nullish(),
							createdAt: z.string().nullish(),
						})
						.nullish(),
					requestedBy: z
						.looseObject({
							id: z.string().nullish(),
							firstName: z.string().nullish(),
							lastName: z.string().nullish(),
							createdAt: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'approvals.list': define(
		'GET',
		'/approvals',
		{
			limit: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
			sortBy: z.enum(['createdAt', 'updatedAt']).optional(),
			sortOrder: z.enum(['asc', 'desc']).optional(),
			updatedAtMin: z.iso.datetime({ offset: true }).optional(),
			updatedAtMax: z.iso.datetime({ offset: true }).optional(),
			createdAtMin: z.iso.datetime({ offset: true }).optional(),
			createdAtMax: z.iso.datetime({ offset: true }).optional(),
			statuses: z.array(z.string()).optional(),
			postIds: z.array(z.uuid()).optional(),
			approverIds: z.array(z.uuid()).optional(),
			requestedByIds: z.array(z.uuid()).optional(),
		},
		z.looseObject({
			approvals: z
				.array(
					z.looseObject({
						approvedAt: z.unknown().nullish(),
						approver: z
							.looseObject({
								createdAt: z.unknown().nullish(),
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
						createdAt: z.string().nullish(),
						dueDate: z.string().nullish(),
						id: z.string().nullish(),
						isBlocking: z.boolean().nullish(),
						message: z.string().nullish(),
						post: z
							.looseObject({
								archivedAt: z.unknown().nullish(),
								channels: z.unknown().nullish(),
								id: z.unknown().nullish(),
								isIdea: z.unknown().nullish(),
								publishAt: z.unknown().nullish(),
								publishDate: z.unknown().nullish(),
								status: z.unknown().nullish(),
								title: z.unknown().nullish(),
								url: z.unknown().nullish(),
							})
							.nullish(),
						postId: z.string().nullish(),
						requestedBy: z
							.looseObject({
								createdAt: z.unknown().nullish(),
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
						status: z.string().nullish(),
						updatedAt: z.string().nullish(),
					}),
				)
				.nullish(),
			nextCursor: z.string().nullish(),
			hasMore: z.boolean().nullish(),
		}),
		{
			query: [
				'limit',
				'cursor',
				'sortBy',
				'sortOrder',
				'updatedAtMin',
				'updatedAtMax',
				'createdAtMin',
				'createdAtMax',
				'statuses',
				'postIds',
				'approverIds',
				'requestedByIds',
			],
			repeatQuery: ['statuses', 'postIds', 'approverIds', 'requestedByIds'],
		},
	),
	'approvals.listByPost': define(
		'GET',
		'/posts/{postId}/approvals',
		{ postId: z.uuid().min(1) },
		z.looseObject({
			approvals: z
				.array(
					z.looseObject({
						approvedAt: z.unknown().nullish(),
						createdAt: z.string().nullish(),
						dueDate: z.string().nullish(),
						id: z.string().nullish(),
						isBlocking: z.boolean().nullish(),
						message: z.string().nullish(),
						requestedBy: z
							.looseObject({
								createdAt: z.unknown().nullish(),
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
						status: z.string().nullish(),
						user: z
							.looseObject({
								createdAt: z.unknown().nullish(),
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'comments.create': define(
		'POST',
		'/posts/{postId}/comments',
		{
			postId: z.uuid().min(1),
			body: z.strictObject({ message: z.string().min(1) }),
		},
		z.looseObject({
			id: z.string().nullish(),
			message: z.string().nullish(),
			postId: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			user: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'comments.delete': define(
		'DELETE',
		'/comments/{commentId}',
		{ commentId: z.uuid().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			message: z.string().nullish(),
			postId: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			user: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'comments.list': define(
		'GET',
		'/posts/{postId}/comments',
		{ postId: z.uuid().min(1) },
		z.looseObject({
			comments: z
				.array(
					z.looseObject({
						createdAt: z.string().nullish(),
						id: z.string().nullish(),
						message: z.string().nullish(),
						postId: z.string().nullish(),
						updatedAt: z.string().nullish(),
						user: z
							.looseObject({
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'engagements.create': define(
		'POST',
		'/posts/{postId}/engagements',
		{
			postId: z.uuid().min(1),
			body: z.strictObject({
				channel: z.enum(['LinkedIn', 'Twitter']),
				engagements: z
					.array(
						z.strictObject({
							type: z.enum(['Like', 'Comment', 'Repost']),
							profileId: z.uuid(),
							copy: z.string().min(1).optional(),
							delaySeconds: z.int().min(0).max(86400).optional(),
							reactionType: z
								.enum([
									'Like',
									'Celebrate',
									'Love',
									'Insightful',
									'Support',
									'Funny',
								])
								.optional(),
						}),
					)
					.min(1),
			}),
		},
		z.looseObject({
			engagements: z
				.array(
					z.union([
						z.looseObject({
							copy: z.string().nullish(),
							delaySeconds: z.number().nullish(),
							id: z.string().nullish(),
							profileId: z.string().nullish(),
							type: z.string().nullish(),
						}),
						z.looseObject({
							copy: z.unknown().nullish(),
							delaySeconds: z.number().nullish(),
							id: z.string().nullish(),
							profileId: z.string().nullish(),
							reactionType: z.string().nullish(),
							type: z.string().nullish(),
						}),
						z.looseObject({
							copy: z.unknown().nullish(),
							delaySeconds: z.number().nullish(),
							id: z.string().nullish(),
							profileId: z.string().nullish(),
							type: z.string().nullish(),
						}),
					]),
				)
				.nullish(),
		}),
		{ body: 'body' },
	),
	'engagements.delete': define(
		'DELETE',
		'/engagements/{id}',
		{ id: z.uuid().min(1) },
		z.looseObject({ success: z.boolean().nullish() }),
		{},
	),
	'engagements.list': define(
		'GET',
		'/posts/{postId}/engagements',
		{ postId: z.uuid().min(1) },
		z.looseObject({
			engagements: z
				.array(
					z.union([
						z.looseObject({
							channel: z.string().nullish(),
							copy: z.string().nullish(),
							delaySeconds: z.number().nullish(),
							id: z.string().nullish(),
							profileId: z.string().nullish(),
							type: z.string().nullish(),
						}),
						z.looseObject({
							channel: z.string().nullish(),
							copy: z.unknown().nullish(),
							delaySeconds: z.number().nullish(),
							id: z.string().nullish(),
							profileId: z.string().nullish(),
							reactionType: z.string().nullish(),
							type: z.string().nullish(),
						}),
					]),
				)
				.nullish(),
		}),
		{},
	),
	'engagements.update': define(
		'PATCH',
		'/engagements/{id}',
		{
			id: z.uuid().min(1),
			body: z.strictObject({
				copy: z.union([z.string(), z.null()]).optional(),
				delaySeconds: z.union([z.int(), z.null()]).optional(),
				profileId: z.uuid().optional(),
				reactionType: z
					.enum(['Like', 'Celebrate', 'Love', 'Insightful', 'Support', 'Funny'])
					.optional(),
			}),
		},
		z.looseObject({
			engagement: z
				.looseObject({
					id: z.string().nullish(),
					type: z.string().nullish(),
					profileId: z.string().nullish(),
					copy: z.string().nullish(),
					delaySeconds: z.number().nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'uploads.createFromUrl': define(
		'POST',
		'/uploads',
		{ body: z.strictObject({ url: z.url({ protocol: /^https?$/ }) }) },
		z.looseObject({
			id: z.string().nullish(),
			status: z.string().nullish(),
			createdAt: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'uploads.get': define(
		'GET',
		'/uploads/{id}',
		{ id: z.uuid().min(1) },
		z.union([
			z.looseObject({
				id: z.string().nullish(),
				status: z.string().nullish(),
				createdAt: z.string().nullish(),
			}),
			z.looseObject({
				id: z.string().nullish(),
				status: z.string().nullish(),
				assetId: z.string().nullish(),
				filename: z.string().nullish(),
				mimetype: z.string().nullish(),
				size: z.number().nullish(),
				width: z.number().nullish(),
				height: z.number().nullish(),
				duration: z.unknown().nullish(),
				expiresAt: z.string().nullish(),
				createdAt: z.string().nullish(),
				readyAt: z.string().nullish(),
			}),
			z.looseObject({
				id: z.string().nullish(),
				status: z.string().nullish(),
				error: z.string().nullish(),
				createdAt: z.string().nullish(),
			}),
			z.looseObject({
				id: z.string().nullish(),
				status: z.string().nullish(),
				expiredAt: z.string().nullish(),
				createdAt: z.string().nullish(),
			}),
		]),
		{},
	),
	'ideas.addToCalendar': define(
		'POST',
		'/ideas/{id}/add-to-calendar',
		{
			id: z.uuid().min(1),
			body: z.strictObject({ publishDate: z.iso.date() }),
		},
		z.looseObject({ id: z.string().nullish() }),
		{ body: 'body' },
	),
	'ideas.archive': define(
		'POST',
		'/ideas/{id}/archive',
		{ id: z.uuid().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			workspaceId: z.string().nullish(),
			archivedAt: z.string().nullish(),
		}),
		{},
	),
	'ideas.create': define(
		'POST',
		'/ideas',
		{
			body: z
				.strictObject({
					title: z.string(),
					labelIds: z.array(z.uuid()).optional(),
					campaignId: z.uuid().optional(),
					linkedIn: z
						.strictObject({
							profileId: z.uuid().optional(),
							copy: z.string().optional(),
							documentTitle: z.string().min(1).optional(),
							assets: z
								.array(z.strictObject({ assetId: z.uuid() }))
								.max(20)
								.optional(),
							poll: z
								.strictObject({
									question: z.string().optional(),
									duration: z
										.enum(['ONE_DAY', 'THREE_DAYS', 'ONE_WEEK', 'TWO_WEEKS'])
										.optional(),
									options: z
										.array(
											z.strictObject({
												id: z.string().optional(),
												text: z.string().optional(),
											}),
										)
										.optional(),
								})
								.optional(),
							linkPreview: z
								.strictObject({
									url: z.url({ protocol: /^https?$/ }).optional(),
									title: z.string().optional(),
									description: z.string().optional(),
									thumbnailId: z.string().optional(),
								})
								.optional(),
						})
						.optional(),
					x: z
						.strictObject({
							profileId: z.uuid(),
							tweets: z
								.array(
									z.strictObject({
										copy: z.string().min(1),
										assets: z
											.array(z.strictObject({ assetId: z.uuid() }))
											.max(20)
											.optional(),
									}),
								)
								.min(1),
						})
						.optional(),
					tikTok: z
						.strictObject({
							profileId: z.uuid(),
							copy: z.string().max(2200),
							assets: z
								.array(z.strictObject({ assetId: z.uuid() }))
								.min(1)
								.max(1),
							privacyLevel: z
								.enum([
									'PUBLIC_TO_EVERYONE',
									'FOLLOWER_OF_CREATOR',
									'MUTUAL_FOLLOW_FRIENDS',
									'SELF_ONLY',
								])
								.optional(),
							isCommentDisabled: z.boolean().optional(),
							isDuetDisabled: z.boolean().optional(),
							isStitchDisabled: z.boolean().optional(),
							isPromotingBusiness: z.boolean().optional(),
							isPaidPartnership: z.boolean().optional(),
							videoCoverTimestampMs: z.union([z.json(), z.null()]).optional(),
						})
						.optional(),
					youTubeShorts: z
						.strictObject({
							profileId: z.uuid(),
							title: z.string().max(100),
							description: z.string().max(5000).optional(),
							assets: z
								.array(z.strictObject({ assetId: z.uuid() }))
								.min(1)
								.max(1),
							privacyStatus: z
								.enum(['public', 'private', 'unlisted'])
								.optional(),
							categoryId: z.string().optional(),
							notifySubscribers: z.boolean().optional(),
							isEmbeddable: z.boolean().optional(),
							isSelfDeclaredMadeForKids: z.boolean().optional(),
						})
						.optional(),
					notes: z.string().optional(),
				})
				.refine(
					(post) =>
						Boolean(
							post.linkedIn || post.x || post.tikTok || post.youTubeShorts,
						),
					{ message: 'Select at least one social channel.' },
				),
		},
		z.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			title: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			status: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			linkedIn: z
				.looseObject({
					copy: z.string().nullish(),
					assets: z.array(z.unknown()).nullish(),
				})
				.nullish(),
			x: z.unknown().nullish(),
		}),
		{ body: 'body' },
	),
	'ideas.get': define(
		'GET',
		'/ideas/{id}',
		{ id: z.uuid().min(1) },
		z.looseObject({
			idea: z
				.looseObject({
					id: z.string().nullish(),
					url: z.string().nullish(),
					title: z.string().nullish(),
					channels: z.array(z.string()).nullish(),
					status: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					linkedIn: z
						.looseObject({
							profile: z
								.looseObject({
									id: z.string().nullish(),
									name: z.string().nullish(),
									detail: z.string().nullish(),
								})
								.nullish(),
							copy: z.string().nullish(),
							assets: z.array(z.unknown()).nullish(),
						})
						.nullish(),
					x: z.unknown().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'ideas.list': define(
		'GET',
		'/ideas',
		{
			limit: z.int().min(1).max(100).optional(),
			cursor: z.uuid().optional(),
			ids: z.union([z.array(z.uuid()), z.uuid()]).optional(),
			channel: z
				.enum(['LinkedIn', 'Twitter', 'TikTok', 'YouTubeShorts'])
				.optional(),
			linkedInProfileId: z.uuid().optional(),
			xProfileId: z.uuid().optional(),
			tikTokProfileId: z.uuid().optional(),
			youTubeProfileId: z.uuid().optional(),
			labelIds: z.union([z.array(z.uuid()), z.uuid()]).optional(),
			createdAtMin: z.iso.datetime({ offset: true }).optional(),
			createdAtMax: z.iso.datetime({ offset: true }).optional(),
			sortBy: z.enum(['createdAt']).optional(),
			sortOrder: z.enum(['asc', 'desc']).optional(),
		},
		z.looseObject({
			ideas: z
				.array(
					z.looseObject({
						channels: z.array(z.unknown()).nullish(),
						createdAt: z.string().nullish(),
						id: z.string().nullish(),
						linkedIn: z
							.looseObject({
								assets: z.unknown().nullish(),
								copy: z.unknown().nullish(),
								documentTitle: z.unknown().nullish(),
								profile: z.unknown().nullish(),
							})
							.nullish(),
						status: z.string().nullish(),
						tikTok: z
							.looseObject({
								assets: z.unknown().nullish(),
								copy: z.unknown().nullish(),
								isCommentDisabled: z.unknown().nullish(),
								isDuetDisabled: z.unknown().nullish(),
								isPaidPartnership: z.unknown().nullish(),
								isPromotingBusiness: z.unknown().nullish(),
								isStitchDisabled: z.unknown().nullish(),
								privacyLevel: z.unknown().nullish(),
								profile: z.unknown().nullish(),
								videoCoverTimestampMs: z.unknown().nullish(),
							})
							.nullish(),
						title: z.string().nullish(),
						updatedAt: z.string().nullish(),
						url: z.string().nullish(),
						x: z
							.looseObject({
								profile: z.unknown().nullish(),
								tweets: z.unknown().nullish(),
							})
							.nullish(),
						youTubeShorts: z
							.looseObject({
								assets: z.unknown().nullish(),
								categoryId: z.unknown().nullish(),
								description: z.unknown().nullish(),
								isEmbeddable: z.unknown().nullish(),
								isSelfDeclaredMadeForKids: z.unknown().nullish(),
								notifySubscribers: z.unknown().nullish(),
								privacyStatus: z.unknown().nullish(),
								profile: z.unknown().nullish(),
								title: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			nextCursor: z.string().nullish(),
			hasMore: z.boolean().nullish(),
		}),
		{
			query: [
				'limit',
				'cursor',
				'ids',
				'channel',
				'linkedInProfileId',
				'xProfileId',
				'tikTokProfileId',
				'youTubeProfileId',
				'labelIds',
				'createdAtMin',
				'createdAtMax',
				'sortBy',
				'sortOrder',
			],
		},
	),
	'ideas.unarchive': define(
		'POST',
		'/ideas/{id}/unarchive',
		{ id: z.uuid().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			workspaceId: z.string().nullish(),
			archivedAt: z.unknown().nullish(),
		}),
		{},
	),
	'ideas.update': define(
		'PATCH',
		'/ideas/{id}',
		{
			id: z.uuid().min(1),
			body: z.strictObject({
				title: z.string().min(1).optional(),
				labelIds: z.array(z.uuid()).optional(),
				campaignId: z.union([z.uuid(), z.null()]).optional(),
				linkedIn: z
					.strictObject({
						copy: z.string().optional(),
						documentTitle: z.string().min(1).optional(),
						assets: z.array(z.strictObject({ assetId: z.uuid() })).optional(),
					})
					.optional(),
				x: z
					.strictObject({
						tweets: z
							.array(
								z.strictObject({
									copy: z.string().optional(),
									assets: z
										.array(z.strictObject({ assetId: z.uuid() }))
										.optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				tikTok: z
					.strictObject({
						profileId: z.uuid(),
						copy: z.string().max(2200),
						assets: z
							.array(z.strictObject({ assetId: z.uuid() }))
							.min(1)
							.max(1),
						privacyLevel: z
							.enum([
								'PUBLIC_TO_EVERYONE',
								'FOLLOWER_OF_CREATOR',
								'MUTUAL_FOLLOW_FRIENDS',
								'SELF_ONLY',
							])
							.optional(),
						isCommentDisabled: z.boolean().optional(),
						isDuetDisabled: z.boolean().optional(),
						isStitchDisabled: z.boolean().optional(),
						isPromotingBusiness: z.boolean().optional(),
						isPaidPartnership: z.boolean().optional(),
						videoCoverTimestampMs: z.union([z.json(), z.null()]).optional(),
					})
					.optional(),
				youTubeShorts: z
					.strictObject({
						profileId: z.uuid(),
						title: z.string().max(100),
						description: z.string().max(5000).optional(),
						assets: z
							.array(z.strictObject({ assetId: z.uuid() }))
							.min(1)
							.max(1),
						privacyStatus: z.enum(['public', 'private', 'unlisted']).optional(),
						categoryId: z.string().optional(),
						notifySubscribers: z.boolean().optional(),
						isEmbeddable: z.boolean().optional(),
						isSelfDeclaredMadeForKids: z.boolean().optional(),
					})
					.optional(),
				notes: z.union([z.string(), z.null()]).optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			title: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			status: z.string().nullish(),
			updatedAt: z.string().nullish(),
			linkedIn: z
				.looseObject({
					copy: z.string().nullish(),
					assets: z.array(z.unknown()).nullish(),
				})
				.nullish(),
			x: z.unknown().nullish(),
		}),
		{ body: 'body' },
	),
	'inlineComments.list': define(
		'GET',
		'/posts/{postId}/inline-comments',
		{
			postId: z.uuid().min(1),
			channel: z
				.enum([
					'LinkedIn',
					'Twitter',
					'Instagram',
					'Facebook',
					'Threads',
					'TikTok',
					'Discord',
					'Slack',
					'Webflow',
					'YouTubeShorts',
				])
				.optional(),
			resolved: z.boolean().optional(),
		},
		z.looseObject({
			inlineComments: z
				.array(
					z.looseObject({
						channel: z.string().nullish(),
						createdAt: z.string().nullish(),
						highlightedText: z.string().nullish(),
						id: z.string().nullish(),
						replies: z.array(z.unknown()).nullish(),
						resolved: z.boolean().nullish(),
						updatedAt: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['channel', 'resolved'] },
	),
	'instagramLocations.search': define(
		'GET',
		'/instagram/locations',
		{ query: z.string() },
		z.looseObject({
			locations: z
				.array(
					z.looseObject({
						address: z
							.looseObject({
								city: z.unknown().nullish(),
								country: z.unknown().nullish(),
								state: z.unknown().nullish(),
								street: z.unknown().nullish(),
								zip: z.unknown().nullish(),
							})
							.nullish(),
						coordinates: z
							.looseObject({
								latitude: z.unknown().nullish(),
								longitude: z.unknown().nullish(),
							})
							.nullish(),
						isVerified: z.boolean().nullish(),
						link: z.string().nullish(),
						name: z.string().nullish(),
						pageId: z.string().nullish(),
						profileImageUrl: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['query'] },
	),
	'invites.create': define(
		'POST',
		'/invites',
		{ body: z.strictObject({ email: z.email() }) },
		z.looseObject({
			invite: z
				.looseObject({
					id: z.string().nullish(),
					createdAt: z.string().nullish(),
				})
				.nullish(),
			sentEmail: z.boolean().nullish(),
		}),
		{ body: 'body' },
	),
	'invites.delete': define(
		'DELETE',
		'/invites/{id}',
		{ id: z.uuid().min(1) },
		z.looseObject({ deleted: z.boolean().nullish() }),
		{},
	),
	'invites.list': define(
		'GET',
		'/invites',
		{},
		z.array(
			z.looseObject({
				createdAt: z.string().nullish(),
				id: z.string().nullish(),
			}),
		),
		{},
	),
	'labels.create': define(
		'POST',
		'/labels',
		{
			body: z.strictObject({
				name: z.string().min(1),
				color: z.enum(['yellow', 'purple', 'orange', 'red', 'brown', 'green']),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
			backgroundColor: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'labels.delete': define(
		'DELETE',
		'/labels/{id}',
		{ id: z.uuid().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
			backgroundColor: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		{},
	),
	'labels.list': define(
		'GET',
		'/labels',
		{},
		z.looseObject({
			labels: z
				.array(
					z.looseObject({
						backgroundColor: z.string().nullish(),
						color: z.string().nullish(),
						createdAt: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
						updatedAt: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'linkedinMentions.get': define(
		'GET',
		'/linkedin/{username}/mentions',
		{ username: z.string().min(1) },
		z.looseObject({
			user: z
				.looseObject({
					username: z.string().nullish(),
					urn: z.string().nullish(),
					type: z.string().nullish(),
					displayName: z.string().nullish(),
					firstName: z.string().nullish(),
					mentionFormat: z.string().nullish(),
					firstNameMentionFormat: z.string().nullish(),
				})
				.nullish(),
			organization: z
				.looseObject({
					username: z.string().nullish(),
					urn: z.string().nullish(),
					type: z.string().nullish(),
					displayName: z.string().nullish(),
					mentionFormat: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'linkedinProfiles.get': define(
		'GET',
		'/linkedin/profile/{urn}',
		{ urn: z.string().min(1) },
		z.looseObject({
			urn: z.string().nullish(),
			username: z.string().nullish(),
			name: z.string().nullish(),
			profileImageUrl: z.string().nullish(),
			type: z.string().nullish(),
		}),
		{},
	),
	'linkedinLeads.listByPost': define(
		'GET',
		'/linkedin/leads/{profileId}/posts/{postId}',
		{
			profileId: z.uuid().min(1),
			postId: z.uuid().min(1),
			types: z.string().optional(),
			minFollowerCount: z.int().optional(),
			limit: z.int().min(1).max(250).optional(),
			cursor: z.string().optional(),
		},
		z.looseObject({
			leads: z
				.array(
					z.looseObject({
						author: z
							.looseObject({
								currentJob: z.unknown().nullish(),
								firstName: z.unknown().nullish(),
								followerCount: z.unknown().nullish(),
								headline: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
								profileImageUrl: z.unknown().nullish(),
								profileUrl: z.unknown().nullish(),
								vanityName: z.unknown().nullish(),
							})
							.nullish(),
						createdAt: z.string().nullish(),
						id: z.string().nullish(),
						text: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			nextCursor: z.string().nullish(),
			hasMore: z.boolean().nullish(),
		}),
		{ query: ['types', 'minFollowerCount', 'limit', 'cursor'] },
	),
	'linkedinLeads.listPosts': define(
		'GET',
		'/linkedin/leads/{profileId}/posts',
		{
			profileId: z.uuid().min(1),
			startDate: z.iso.datetime({ offset: true }).optional(),
			endDate: z.iso.datetime({ offset: true }).optional(),
			limit: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		z.looseObject({
			posts: z
				.array(
					z.looseObject({
						commentCount: z.number().nullish(),
						commentary: z.string().nullish(),
						id: z.string().nullish(),
						likeCount: z.number().nullish(),
						publishedAt: z.string().nullish(),
						scrapedLeadsCount: z
							.looseObject({
								comments: z.unknown().nullish(),
								reactions: z.unknown().nullish(),
								reshares: z.unknown().nullish(),
							})
							.nullish(),
						shareCount: z.number().nullish(),
						url: z.string().nullish(),
					}),
				)
				.nullish(),
			nextCursor: z.string().nullish(),
			hasMore: z.boolean().nullish(),
		}),
		{ query: ['startDate', 'endDate', 'limit', 'cursor'] },
	),
	'posts.archive': define(
		'POST',
		'/posts/{id}/archive',
		{ id: z.uuid().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			workspaceId: z.string().nullish(),
			archivedAt: z.string().nullish(),
		}),
		{},
	),
	'posts.create': define(
		'POST',
		'/posts',
		{
			body: z
				.strictObject({
					title: z.string(),
					publishAt: z.iso.datetime({ offset: true }),
					status: z.enum([
						'Tentative',
						'ToDo',
						'InProgress',
						'ForReview',
						'Blocked',
						'Finalized',
						'Scheduled',
						'Posted',
					]),
					labelIds: z.array(z.uuid()).optional(),
					campaignId: z.uuid().optional(),
					notes: z.string().optional(),
					linkedIn: z
						.strictObject({
							profileId: z.uuid().optional(),
							copy: z.string().optional(),
							documentTitle: z.string().min(1).optional(),
							assets: z
								.array(z.strictObject({ assetId: z.uuid() }))
								.max(20)
								.optional(),
							poll: z
								.strictObject({
									question: z.string().optional(),
									duration: z
										.enum(['ONE_DAY', 'THREE_DAYS', 'ONE_WEEK', 'TWO_WEEKS'])
										.optional(),
									options: z
										.array(
											z.strictObject({
												id: z.string().optional(),
												text: z.string().optional(),
											}),
										)
										.optional(),
								})
								.optional(),
							linkPreview: z
								.strictObject({
									url: z.url({ protocol: /^https?$/ }).optional(),
									title: z.string().optional(),
									description: z.string().optional(),
									thumbnailId: z.string().optional(),
								})
								.optional(),
						})
						.optional(),
					x: z
						.strictObject({
							profileId: z.uuid(),
							tweets: z
								.array(
									z.strictObject({
										copy: z.string().min(1),
										assets: z
											.array(z.strictObject({ assetId: z.uuid() }))
											.max(20)
											.optional(),
									}),
								)
								.min(1),
						})
						.optional(),
					instagram: z
						.union([
							z.strictObject({
								profileId: z.uuid().optional(),
								type: z.enum(['Feed']),
								copy: z.string().max(2200).optional(),
								assets: z
									.array(
										z.strictObject({
											assetId: z.uuid(),
											tags: z
												.array(
													z.strictObject({
														username: z.string(),
														x: z.number().min(0).max(1).optional(),
														y: z.number().min(0).max(1).optional(),
													}),
												)
												.optional(),
										}),
									)
									.max(10)
									.optional(),
								collaborators: z.array(z.string()).max(3).optional(),
								location: z
									.strictObject({ pageId: z.string(), name: z.string() })
									.nullable()
									.optional(),
							}),
							z.strictObject({
								profileId: z.uuid().optional(),
								type: z.enum(['Reel']),
								copy: z.string().max(2200).optional(),
								assets: z
									.array(
										z.strictObject({
											assetId: z.uuid(),
											tags: z
												.array(
													z.strictObject({
														username: z.string(),
														x: z.number().optional(),
														y: z.number().optional(),
													}),
												)
												.optional(),
										}),
									)
									.max(1)
									.optional(),
								coverPhotoId: z.uuid().optional(),
								shareToFeed: z.boolean().optional(),
								trialReelGraduationStrategy: z
									.enum(['MANUAL', 'SS_PERFORMANCE'])
									.optional(),
								collaborators: z.array(z.string()).max(3).optional(),
								location: z
									.union([
										z.strictObject({ pageId: z.string(), name: z.string() }),
										z.null(),
									])
									.optional(),
							}),
							z.strictObject({
								profileId: z.uuid().optional(),
								type: z.enum(['Story']),
								assets: z
									.array(
										z.strictObject({
											assetId: z.uuid(),
											tags: z
												.array(
													z.strictObject({
														username: z.string(),
														x: z.number().optional(),
														y: z.number().optional(),
													}),
												)
												.optional(),
										}),
									)
									.max(10)
									.optional(),
							}),
						])
						.optional(),
					tikTok: z
						.strictObject({
							profileId: z.uuid(),
							copy: z.string().max(2200),
							assets: z
								.array(z.strictObject({ assetId: z.uuid() }))
								.min(1)
								.max(1),
							privacyLevel: z
								.enum([
									'PUBLIC_TO_EVERYONE',
									'FOLLOWER_OF_CREATOR',
									'MUTUAL_FOLLOW_FRIENDS',
									'SELF_ONLY',
								])
								.optional(),
							isCommentDisabled: z.boolean().optional(),
							isDuetDisabled: z.boolean().optional(),
							isStitchDisabled: z.boolean().optional(),
							isPromotingBusiness: z.boolean().optional(),
							isPaidPartnership: z.boolean().optional(),
							videoCoverTimestampMs: z.union([z.json(), z.null()]).optional(),
						})
						.optional(),
					youTubeShorts: z
						.strictObject({
							profileId: z.uuid(),
							title: z.string().max(100),
							description: z.string().max(5000).optional(),
							assets: z
								.array(z.strictObject({ assetId: z.uuid() }))
								.min(1)
								.max(1),
							privacyStatus: z
								.enum(['public', 'private', 'unlisted'])
								.optional(),
							categoryId: z.string().optional(),
							notifySubscribers: z.boolean().optional(),
							isEmbeddable: z.boolean().optional(),
							isSelfDeclaredMadeForKids: z.boolean().optional(),
						})
						.optional(),
				})
				.refine(
					(post) =>
						Boolean(
							post.linkedIn ||
								post.x ||
								post.instagram ||
								post.tikTok ||
								post.youTubeShorts,
						),
					{ message: 'Select at least one social channel.' },
				),
		},
		z.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			title: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			status: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			linkedIn: z
				.looseObject({
					copy: z.string().nullish(),
					assets: z
						.array(
							z.looseObject({
								duration: z.unknown().nullish(),
								height: z.unknown().nullish(),
								id: z.unknown().nullish(),
								mimetype: z.unknown().nullish(),
								name: z.unknown().nullish(),
								size: z.unknown().nullish(),
								url: z.unknown().nullish(),
								width: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			x: z
				.looseObject({
					tweets: z
						.array(
							z.looseObject({
								assets: z.unknown().nullish(),
								copy: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			instagram: z
				.looseObject({
					type: z.string().nullish(),
					copy: z.string().nullish(),
					assets: z
						.array(
							z.looseObject({
								duration: z.unknown().nullish(),
								height: z.unknown().nullish(),
								id: z.unknown().nullish(),
								mimetype: z.unknown().nullish(),
								name: z.unknown().nullish(),
								size: z.unknown().nullish(),
								tags: z.unknown().nullish(),
								url: z.unknown().nullish(),
								width: z.unknown().nullish(),
							}),
						)
						.nullish(),
					shareToFeed: z.boolean().nullish(),
					collaborators: z.array(z.string()).nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'postVersions.get': define(
		'GET',
		'/posts/{id}/channels/{channel}/versions/{versionId}',
		{
			id: z.uuid().min(1),
			channel: z.enum([
				'LinkedIn',
				'Facebook',
				'Instagram',
				'TikTok',
				'Discord',
				'Slack',
				'Webflow',
				'YouTubeShorts',
			]),
			versionId: z.string().min(1),
		},
		z.looseObject({
			postId: z.string().nullish(),
			channel: z.string().nullish(),
			versionId: z.string().nullish(),
			copy: z.string().nullish(),
		}),
		{},
	),
	'posts.get': define(
		'GET',
		'/posts/{id}',
		{ id: z.uuid().min(1) },
		z.looseObject({
			post: z
				.looseObject({
					id: z.string().nullish(),
					url: z.string().nullish(),
					title: z.string().nullish(),
					channels: z.array(z.string()).nullish(),
					status: z.string().nullish(),
					publishDate: z.string().nullish(),
					publishAt: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					labels: z
						.array(
							z.looseObject({
								backgroundColor: z.unknown().nullish(),
								color: z.unknown().nullish(),
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
							}),
						)
						.nullish(),
					linkedIn: z
						.looseObject({
							profile: z
								.looseObject({
									id: z.string().nullish(),
									name: z.string().nullish(),
									detail: z.string().nullish(),
								})
								.nullish(),
							copy: z.string().nullish(),
							assets: z.array(z.unknown()).nullish(),
						})
						.nullish(),
					x: z
						.looseObject({
							profile: z
								.looseObject({
									id: z.string().nullish(),
									name: z.string().nullish(),
									detail: z.string().nullish(),
								})
								.nullish(),
							tweets: z.array(z.unknown()).nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'postVersions.list': define(
		'GET',
		'/posts/{id}/versions',
		{
			id: z.uuid().min(1),
			channel: z
				.enum([
					'LinkedIn',
					'Facebook',
					'Instagram',
					'TikTok',
					'Discord',
					'Slack',
					'Webflow',
					'YouTubeShorts',
				])
				.optional(),
			limit: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		z.looseObject({
			postId: z.string().nullish(),
			channels: z
				.array(
					z.looseObject({
						channel: z.string().nullish(),
						nextCursor: z.string().nullish(),
						versions: z.array(z.unknown()).nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['channel', 'limit', 'cursor'] },
	),
	'posts.list': define(
		'GET',
		'/posts',
		{
			limit: z.int().min(1).max(100).optional(),
			cursor: z.uuid().optional(),
			ids: z.array(z.uuid()).optional(),
			status: z
				.enum([
					'Tentative',
					'ToDo',
					'InProgress',
					'ForReview',
					'Blocked',
					'Finalized',
					'Scheduled',
					'Posted',
				])
				.optional(),
			channel: z
				.enum(['LinkedIn', 'Twitter', 'Instagram', 'TikTok', 'YouTubeShorts'])
				.optional(),
			linkedInProfileId: z.uuid().optional(),
			xProfileId: z.uuid().optional(),
			instagramProfileId: z.uuid().optional(),
			tikTokProfileId: z.uuid().optional(),
			youTubeProfileId: z.uuid().optional(),
			labelIds: z.array(z.uuid()).optional(),
			publishDateMin: z.iso.datetime({ offset: true }).optional(),
			publishDateMax: z.iso.datetime({ offset: true }).optional(),
			createdAtMin: z.iso.datetime({ offset: true }).optional(),
			createdAtMax: z.iso.datetime({ offset: true }).optional(),
			sortBy: z.enum(['createdAt', 'publishAt']).optional(),
			sortOrder: z.enum(['asc', 'desc']).optional(),
		},
		z.looseObject({
			posts: z
				.array(
					z.looseObject({
						channels: z.array(z.unknown()).nullish(),
						createdAt: z.string().nullish(),
						id: z.string().nullish(),
						labels: z.array(z.unknown()).nullish(),
						linkedIn: z
							.looseObject({
								assets: z.unknown().nullish(),
								copy: z.unknown().nullish(),
								profile: z.unknown().nullish(),
							})
							.nullish(),
						publishAt: z.string().nullish(),
						publishDate: z.string().nullish(),
						status: z.string().nullish(),
						title: z.string().nullish(),
						updatedAt: z.string().nullish(),
						url: z.string().nullish(),
						x: z
							.looseObject({
								profile: z.unknown().nullish(),
								tweets: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			nextCursor: z.string().nullish(),
			hasMore: z.boolean().nullish(),
		}),
		{
			query: [
				'limit',
				'cursor',
				'ids',
				'status',
				'channel',
				'linkedInProfileId',
				'xProfileId',
				'instagramProfileId',
				'tikTokProfileId',
				'youTubeProfileId',
				'labelIds',
				'publishDateMin',
				'publishDateMax',
				'createdAtMin',
				'createdAtMax',
				'sortBy',
				'sortOrder',
			],
		},
	),
	'posts.schedule': define(
		'POST',
		'/posts/{id}/schedule',
		{
			id: z.uuid().min(1),
			body: z
				.strictObject({
					publishAt: z.iso.datetime({ offset: true }).optional(),
				})
				.optional(),
		},
		z.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			title: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			status: z.string().nullish(),
			publishDate: z.string().nullish(),
			publishAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'posts.unarchive': define(
		'POST',
		'/posts/{id}/unarchive',
		{ id: z.uuid().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			workspaceId: z.string().nullish(),
			archivedAt: z.unknown().nullish(),
		}),
		{},
	),
	'posts.unschedule': define(
		'POST',
		'/posts/{id}/unschedule',
		{ id: z.uuid().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			title: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			status: z.string().nullish(),
			publishDate: z.string().nullish(),
			publishAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		{},
	),
	'posts.update': define(
		'PATCH',
		'/posts/{id}',
		{
			id: z.uuid().min(1),
			body: z.strictObject({
				title: z.string().optional(),
				publishAt: z.iso.datetime({ offset: true }).optional(),
				status: z
					.enum([
						'Tentative',
						'ToDo',
						'InProgress',
						'ForReview',
						'Blocked',
						'Finalized',
						'Scheduled',
						'Posted',
					])
					.optional(),
				labelIds: z.array(z.uuid()).optional(),
				campaignId: z.union([z.uuid(), z.null()]).optional(),
				notes: z.union([z.string(), z.null()]).optional(),
				linkedIn: z
					.strictObject({
						profileId: z.uuid().optional(),
						copy: z.string().optional(),
						documentTitle: z.string().min(1).optional(),
						assets: z
							.array(z.strictObject({ assetId: z.uuid() }))
							.max(20)
							.optional(),
						poll: z
							.strictObject({
								question: z.string().optional(),
								duration: z
									.enum(['ONE_DAY', 'THREE_DAYS', 'ONE_WEEK', 'TWO_WEEKS'])
									.optional(),
								options: z
									.array(
										z.strictObject({
											id: z.string().optional(),
											text: z.string().optional(),
										}),
									)
									.optional(),
							})
							.optional(),
						linkPreview: z
							.strictObject({
								url: z.url({ protocol: /^https?$/ }).optional(),
								title: z.string().optional(),
								description: z.string().optional(),
								thumbnailId: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				x: z
					.strictObject({
						profileId: z.uuid().optional(),
						tweets: z
							.array(
								z.strictObject({
									copy: z.string().min(1),
									assets: z
										.array(z.strictObject({ assetId: z.uuid() }))
										.max(20)
										.optional(),
								}),
							)
							.min(1),
					})
					.optional(),
				instagram: z
					.union([
						z.strictObject({
							profileId: z.uuid().optional(),
							type: z.enum(['Feed']),
							copy: z.string().max(2200).optional(),
							assets: z
								.array(
									z.strictObject({
										assetId: z.uuid(),
										tags: z
											.array(
												z.strictObject({
													username: z.string(),
													x: z.number().min(0).max(1).optional(),
													y: z.number().min(0).max(1).optional(),
												}),
											)
											.optional(),
									}),
								)
								.max(10)
								.optional(),
							collaborators: z.array(z.string()).max(3).optional(),
							location: z
								.strictObject({ pageId: z.string(), name: z.string() })
								.nullable()
								.optional(),
						}),
						z.strictObject({
							profileId: z.uuid().optional(),
							type: z.enum(['Reel']),
							copy: z.string().max(2200).optional(),
							assets: z
								.array(
									z.strictObject({
										assetId: z.uuid(),
										tags: z
											.array(
												z.strictObject({
													username: z.string(),
													x: z.number().optional(),
													y: z.number().optional(),
												}),
											)
											.optional(),
									}),
								)
								.max(1)
								.optional(),
							coverPhotoId: z.uuid().optional(),
							shareToFeed: z.boolean().optional(),
							trialReelGraduationStrategy: z
								.enum(['MANUAL', 'SS_PERFORMANCE'])
								.optional(),
							collaborators: z.array(z.string()).max(3).optional(),
							location: z
								.union([
									z.strictObject({ pageId: z.string(), name: z.string() }),
									z.null(),
								])
								.optional(),
						}),
						z.strictObject({
							profileId: z.uuid().optional(),
							type: z.enum(['Story']),
							assets: z
								.array(
									z.strictObject({
										assetId: z.uuid(),
										tags: z
											.array(
												z.strictObject({
													username: z.string(),
													x: z.number().optional(),
													y: z.number().optional(),
												}),
											)
											.optional(),
									}),
								)
								.max(10)
								.optional(),
						}),
					])
					.optional(),
				tikTok: z
					.strictObject({
						profileId: z.uuid(),
						copy: z.string().max(2200),
						assets: z
							.array(z.strictObject({ assetId: z.uuid() }))
							.min(1)
							.max(1),
						privacyLevel: z
							.enum([
								'PUBLIC_TO_EVERYONE',
								'FOLLOWER_OF_CREATOR',
								'MUTUAL_FOLLOW_FRIENDS',
								'SELF_ONLY',
							])
							.optional(),
						isCommentDisabled: z.boolean().optional(),
						isDuetDisabled: z.boolean().optional(),
						isStitchDisabled: z.boolean().optional(),
						isPromotingBusiness: z.boolean().optional(),
						isPaidPartnership: z.boolean().optional(),
						videoCoverTimestampMs: z.union([z.json(), z.null()]).optional(),
					})
					.optional(),
				youTubeShorts: z
					.strictObject({
						profileId: z.uuid(),
						title: z.string().max(100),
						description: z.string().max(5000).optional(),
						assets: z
							.array(z.strictObject({ assetId: z.uuid() }))
							.min(1)
							.max(1),
						privacyStatus: z.enum(['public', 'private', 'unlisted']).optional(),
						categoryId: z.string().optional(),
						notifySubscribers: z.boolean().optional(),
						isEmbeddable: z.boolean().optional(),
						isSelfDeclaredMadeForKids: z.boolean().optional(),
					})
					.optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			title: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			status: z.string().nullish(),
			publishDate: z.string().nullish(),
			publishAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			linkedIn: z.looseObject({ copy: z.string().nullish() }).nullish(),
			x: z
				.looseObject({
					tweets: z
						.array(z.looseObject({ copy: z.unknown().nullish() }))
						.nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'engagementProfiles.list': define(
		'GET',
		'/profiles/engagement',
		{},
		z.array(
			z.looseObject({
				channel: z.string().nullish(),
				createdAt: z.string().nullish(),
				createdBy: z
					.looseObject({
						firstName: z.string().nullish(),
						id: z.string().nullish(),
						lastName: z.string().nullish(),
					})
					.nullish(),
				detail: z.string().nullish(),
				id: z.string().nullish(),
				isReintegrationRequired: z.boolean().nullish(),
				name: z.string().nullish(),
				profileImageUrl: z.string().nullish(),
			}),
		),
		{},
	),
	'schedulingProfiles.list': define(
		'GET',
		'/profiles/scheduling',
		{},
		z.array(
			z.looseObject({
				channel: z.string().nullish(),
				createdAt: z.string().nullish(),
				createdBy: z
					.looseObject({
						firstName: z.string().nullish(),
						id: z.string().nullish(),
						lastName: z.string().nullish(),
					})
					.nullish(),
				detail: z.string().nullish(),
				id: z.string().nullish(),
				isLeadsScrapingEnabled: z.boolean().nullish(),
				isReintegrationRequired: z.boolean().nullish(),
				name: z.string().nullish(),
				profileImageUrl: z.string().nullish(),
			}),
		),
		{},
	),
	'slackBoosts.create': define(
		'POST',
		'/slack-boosts',
		{
			body: z.strictObject({
				postId: z.uuid(),
				slackWebhookId: z.uuid(),
				copy: z.string().optional(),
			}),
		},
		z.looseObject({
			slackBoost: z
				.looseObject({
					id: z.string().nullish(),
					copy: z.string().nullish(),
					isAutoCreated: z.boolean().nullish(),
					postId: z.string().nullish(),
					slackWebhook: z
						.looseObject({
							id: z.string().nullish(),
							channelName: z.string().nullish(),
							teamName: z.string().nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'slackBoosts.delete': define(
		'DELETE',
		'/slack-boosts/{id}',
		{ id: z.uuid().min(1) },
		z.looseObject({ success: z.boolean().nullish() }),
		{},
	),
	'slackBoosts.get': define(
		'GET',
		'/slack-boosts/{id}',
		{ id: z.uuid().min(1) },
		z.looseObject({
			slackBoost: z
				.looseObject({
					id: z.string().nullish(),
					copy: z.string().nullish(),
					isAutoCreated: z.boolean().nullish(),
					postId: z.string().nullish(),
					slackWebhook: z
						.looseObject({
							id: z.string().nullish(),
							channelName: z.string().nullish(),
							teamName: z.string().nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'slackBoosts.list': define(
		'GET',
		'/posts/{postId}/slack-boosts',
		{ postId: z.uuid().min(1) },
		z.looseObject({
			slackBoosts: z
				.array(
					z.looseObject({
						copy: z.string().nullish(),
						createdAt: z.string().nullish(),
						id: z.string().nullish(),
						isAutoCreated: z.boolean().nullish(),
						postId: z.string().nullish(),
						slackWebhook: z
							.looseObject({
								channelName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								teamName: z.unknown().nullish(),
							})
							.nullish(),
						updatedAt: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'slackBoosts.update': define(
		'PATCH',
		'/slack-boosts/{id}',
		{
			id: z.uuid().min(1),
			body: z
				.strictObject({
					copy: z.union([z.string(), z.null()]).optional(),
					slackWebhookId: z.uuid().optional(),
				})
				.optional(),
		},
		z.looseObject({
			slackBoost: z
				.looseObject({
					id: z.string().nullish(),
					copy: z.string().nullish(),
					isAutoCreated: z.boolean().nullish(),
					postId: z.string().nullish(),
					slackWebhook: z
						.looseObject({
							id: z.string().nullish(),
							channelName: z.string().nullish(),
							teamName: z.string().nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'slackChannels.list': define(
		'GET',
		'/slack-webhooks',
		{},
		z.looseObject({
			slackWebhooks: z
				.array(
					z.looseObject({
						channelName: z.string().nullish(),
						createdAt: z.string().nullish(),
						id: z.string().nullish(),
						notifyByDefault: z.boolean().nullish(),
						teamIconUrl: z.string().nullish(),
						teamName: z.string().nullish(),
						updatedAt: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'subscribers.create': define(
		'POST',
		'/subscribers',
		{ body: z.strictObject({ postId: z.uuid(), userIds: z.array(z.uuid()) }) },
		z.looseObject({
			createdSubscribers: z
				.array(
					z.looseObject({
						createdAt: z.string().nullish(),
						createdBy: z
							.looseObject({
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
						id: z.string().nullish(),
						user: z
							.looseObject({
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			existingSubscribers: z
				.array(
					z.looseObject({
						createdAt: z.string().nullish(),
						createdBy: z
							.looseObject({
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
						id: z.string().nullish(),
						user: z
							.looseObject({
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: 'body' },
	),
	'subscribers.delete': define(
		'DELETE',
		'/subscribers/{id}',
		{ id: z.uuid().min(1) },
		z.looseObject({
			deletedSubscriber: z
				.looseObject({
					id: z.string().nullish(),
					user: z
						.looseObject({
							id: z.string().nullish(),
							firstName: z.string().nullish(),
							lastName: z.string().nullish(),
						})
						.nullish(),
					createdBy: z
						.looseObject({
							id: z.string().nullish(),
							firstName: z.string().nullish(),
							lastName: z.string().nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'subscribers.list': define(
		'GET',
		'/posts/{postId}/subscribers',
		{ postId: z.uuid().min(1) },
		z.looseObject({
			subscribers: z
				.array(
					z.looseObject({
						createdAt: z.string().nullish(),
						createdBy: z
							.looseObject({
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
						id: z.string().nullish(),
						user: z
							.looseObject({
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'users.list': define(
		'GET',
		'/users',
		{},
		z.array(
			z.looseObject({
				firstName: z.string().nullish(),
				id: z.string().nullish(),
				lastName: z.string().nullish(),
			}),
		),
		{},
	),
	'webhooks.create': define(
		'POST',
		'/webhooks',
		{
			body: z.strictObject({
				name: z.string(),
				url: z.url({ protocol: /^https?$/ }),
				description: z.string().optional(),
				topics: z.array(z.string()).min(1),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			topics: z.array(z.string()).nullish(),
			createdAt: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'webhooks.delete': define(
		'DELETE',
		'/webhooks/{id}',
		{ id: z.uuid().min(1) },
		z.looseObject({ success: z.boolean().nullish() }),
		{},
	),
	'webhooks.get': define(
		'GET',
		'/webhooks/{id}',
		{ id: z.uuid().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			description: z.string().nullish(),
			topics: z.array(z.string()).nullish(),
			createdAt: z.string().nullish(),
			createdBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'webhooks.list': define(
		'GET',
		'/webhooks',
		{},
		z.array(
			z.looseObject({
				createdAt: z.string().nullish(),
				createdBy: z
					.looseObject({
						firstName: z.string().nullish(),
						id: z.string().nullish(),
						lastName: z.string().nullish(),
					})
					.nullish(),
				description: z.string().nullish(),
				id: z.string().nullish(),
				name: z.string().nullish(),
				topics: z.array(z.unknown()).nullish(),
				url: z.string().nullish(),
			}),
		),
		{},
	),
	'webhooks.update': define(
		'PATCH',
		'/webhooks/{id}',
		{
			id: z.uuid().min(1),
			body: z
				.strictObject({
					name: z.string().min(1).optional(),
					url: z.url({ protocol: /^https?$/ }).optional(),
					description: z.string().optional(),
					topics: z.array(z.string()).min(1).optional(),
				})
				.optional(),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			description: z.string().nullish(),
			topics: z.array(z.string()).nullish(),
			createdAt: z.string().nullish(),
			createdBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'workspace.get': define(
		'GET',
		'/workspace',
		{},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			slug: z.string().nullish(),
			timezone: z.string().nullish(),
			createdAt: z.string().nullish(),
		}),
		{},
	),
	'amplifyLinks.downloadAsset': define(
		'GET',
		'/amplify-links/{id}',
		{ id: z.uuid(), assetId: z.uuid() },
		FileOutputSchema,
		{ asset: true },
	),
} as const;
export const endpoints = {
	amplifyLinks: {
		get: operations['amplifyLinks.get'].endpoint,
		list: operations['amplifyLinks.list'].endpoint,
		downloadAsset: operations['amplifyLinks.downloadAsset'].endpoint,
	},
	amplifyEngagers: {
		list: operations['amplifyEngagers.list'].endpoint,
	},
	analytics: {
		getCpm: operations['analytics.getCpm'].endpoint,
		updateCpm: operations['analytics.updateCpm'].endpoint,
	},
	linkedinAnalytics: {
		listFollowers: operations['linkedinAnalytics.listFollowers'].endpoint,
		listPosts: operations['linkedinAnalytics.listPosts'].endpoint,
	},
	xAnalytics: {
		listFollowers: operations['xAnalytics.listFollowers'].endpoint,
		listPosts: operations['xAnalytics.listPosts'].endpoint,
	},
	approvals: {
		create: operations['approvals.create'].endpoint,
		delete: operations['approvals.delete'].endpoint,
		list: operations['approvals.list'].endpoint,
		listByPost: operations['approvals.listByPost'].endpoint,
	},
	comments: {
		create: operations['comments.create'].endpoint,
		delete: operations['comments.delete'].endpoint,
		list: operations['comments.list'].endpoint,
	},
	engagements: {
		create: operations['engagements.create'].endpoint,
		delete: operations['engagements.delete'].endpoint,
		list: operations['engagements.list'].endpoint,
		update: operations['engagements.update'].endpoint,
	},
	uploads: {
		createFromUrl: operations['uploads.createFromUrl'].endpoint,
		get: operations['uploads.get'].endpoint,
	},
	ideas: {
		addToCalendar: operations['ideas.addToCalendar'].endpoint,
		archive: operations['ideas.archive'].endpoint,
		create: operations['ideas.create'].endpoint,
		get: operations['ideas.get'].endpoint,
		list: operations['ideas.list'].endpoint,
		unarchive: operations['ideas.unarchive'].endpoint,
		update: operations['ideas.update'].endpoint,
	},
	inlineComments: {
		list: operations['inlineComments.list'].endpoint,
	},
	instagramLocations: {
		search: operations['instagramLocations.search'].endpoint,
	},
	invites: {
		create: operations['invites.create'].endpoint,
		delete: operations['invites.delete'].endpoint,
		list: operations['invites.list'].endpoint,
	},
	labels: {
		create: operations['labels.create'].endpoint,
		delete: operations['labels.delete'].endpoint,
		list: operations['labels.list'].endpoint,
	},
	linkedinMentions: {
		get: operations['linkedinMentions.get'].endpoint,
	},
	linkedinProfiles: {
		get: operations['linkedinProfiles.get'].endpoint,
	},
	linkedinLeads: {
		listByPost: operations['linkedinLeads.listByPost'].endpoint,
		listPosts: operations['linkedinLeads.listPosts'].endpoint,
	},
	posts: {
		archive: operations['posts.archive'].endpoint,
		create: operations['posts.create'].endpoint,
		get: operations['posts.get'].endpoint,
		list: operations['posts.list'].endpoint,
		schedule: operations['posts.schedule'].endpoint,
		unarchive: operations['posts.unarchive'].endpoint,
		unschedule: operations['posts.unschedule'].endpoint,
		update: operations['posts.update'].endpoint,
	},
	postVersions: {
		get: operations['postVersions.get'].endpoint,
		list: operations['postVersions.list'].endpoint,
	},
	engagementProfiles: {
		list: operations['engagementProfiles.list'].endpoint,
	},
	schedulingProfiles: {
		list: operations['schedulingProfiles.list'].endpoint,
	},
	slackBoosts: {
		create: operations['slackBoosts.create'].endpoint,
		delete: operations['slackBoosts.delete'].endpoint,
		get: operations['slackBoosts.get'].endpoint,
		list: operations['slackBoosts.list'].endpoint,
		update: operations['slackBoosts.update'].endpoint,
	},
	slackChannels: {
		list: operations['slackChannels.list'].endpoint,
	},
	subscribers: {
		create: operations['subscribers.create'].endpoint,
		delete: operations['subscribers.delete'].endpoint,
		list: operations['subscribers.list'].endpoint,
	},
	users: {
		list: operations['users.list'].endpoint,
	},
	webhooks: {
		create: operations['webhooks.create'].endpoint,
		delete: operations['webhooks.delete'].endpoint,
		get: operations['webhooks.get'].endpoint,
		list: operations['webhooks.list'].endpoint,
		update: operations['webhooks.update'].endpoint,
	},
	workspace: {
		get: operations['workspace.get'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'amplifyLinks.get': {
		input: operations['amplifyLinks.get'].input,
		output: operations['amplifyLinks.get'].output,
	},
	'amplifyEngagers.list': {
		input: operations['amplifyEngagers.list'].input,
		output: operations['amplifyEngagers.list'].output,
	},
	'amplifyLinks.list': {
		input: operations['amplifyLinks.list'].input,
		output: operations['amplifyLinks.list'].output,
	},
	'analytics.getCpm': {
		input: operations['analytics.getCpm'].input,
		output: operations['analytics.getCpm'].output,
	},
	'analytics.updateCpm': {
		input: operations['analytics.updateCpm'].input,
		output: operations['analytics.updateCpm'].output,
	},
	'linkedinAnalytics.listFollowers': {
		input: operations['linkedinAnalytics.listFollowers'].input,
		output: operations['linkedinAnalytics.listFollowers'].output,
	},
	'linkedinAnalytics.listPosts': {
		input: operations['linkedinAnalytics.listPosts'].input,
		output: operations['linkedinAnalytics.listPosts'].output,
	},
	'xAnalytics.listFollowers': {
		input: operations['xAnalytics.listFollowers'].input,
		output: operations['xAnalytics.listFollowers'].output,
	},
	'xAnalytics.listPosts': {
		input: operations['xAnalytics.listPosts'].input,
		output: operations['xAnalytics.listPosts'].output,
	},
	'approvals.create': {
		input: operations['approvals.create'].input,
		output: operations['approvals.create'].output,
	},
	'approvals.delete': {
		input: operations['approvals.delete'].input,
		output: operations['approvals.delete'].output,
	},
	'approvals.list': {
		input: operations['approvals.list'].input,
		output: operations['approvals.list'].output,
	},
	'approvals.listByPost': {
		input: operations['approvals.listByPost'].input,
		output: operations['approvals.listByPost'].output,
	},
	'comments.create': {
		input: operations['comments.create'].input,
		output: operations['comments.create'].output,
	},
	'comments.delete': {
		input: operations['comments.delete'].input,
		output: operations['comments.delete'].output,
	},
	'comments.list': {
		input: operations['comments.list'].input,
		output: operations['comments.list'].output,
	},
	'engagements.create': {
		input: operations['engagements.create'].input,
		output: operations['engagements.create'].output,
	},
	'engagements.delete': {
		input: operations['engagements.delete'].input,
		output: operations['engagements.delete'].output,
	},
	'engagements.list': {
		input: operations['engagements.list'].input,
		output: operations['engagements.list'].output,
	},
	'engagements.update': {
		input: operations['engagements.update'].input,
		output: operations['engagements.update'].output,
	},
	'uploads.createFromUrl': {
		input: operations['uploads.createFromUrl'].input,
		output: operations['uploads.createFromUrl'].output,
	},
	'uploads.get': {
		input: operations['uploads.get'].input,
		output: operations['uploads.get'].output,
	},
	'ideas.addToCalendar': {
		input: operations['ideas.addToCalendar'].input,
		output: operations['ideas.addToCalendar'].output,
	},
	'ideas.archive': {
		input: operations['ideas.archive'].input,
		output: operations['ideas.archive'].output,
	},
	'ideas.create': {
		input: operations['ideas.create'].input,
		output: operations['ideas.create'].output,
	},
	'ideas.get': {
		input: operations['ideas.get'].input,
		output: operations['ideas.get'].output,
	},
	'ideas.list': {
		input: operations['ideas.list'].input,
		output: operations['ideas.list'].output,
	},
	'ideas.unarchive': {
		input: operations['ideas.unarchive'].input,
		output: operations['ideas.unarchive'].output,
	},
	'ideas.update': {
		input: operations['ideas.update'].input,
		output: operations['ideas.update'].output,
	},
	'inlineComments.list': {
		input: operations['inlineComments.list'].input,
		output: operations['inlineComments.list'].output,
	},
	'instagramLocations.search': {
		input: operations['instagramLocations.search'].input,
		output: operations['instagramLocations.search'].output,
	},
	'invites.create': {
		input: operations['invites.create'].input,
		output: operations['invites.create'].output,
	},
	'invites.delete': {
		input: operations['invites.delete'].input,
		output: operations['invites.delete'].output,
	},
	'invites.list': {
		input: operations['invites.list'].input,
		output: operations['invites.list'].output,
	},
	'labels.create': {
		input: operations['labels.create'].input,
		output: operations['labels.create'].output,
	},
	'labels.delete': {
		input: operations['labels.delete'].input,
		output: operations['labels.delete'].output,
	},
	'labels.list': {
		input: operations['labels.list'].input,
		output: operations['labels.list'].output,
	},
	'linkedinMentions.get': {
		input: operations['linkedinMentions.get'].input,
		output: operations['linkedinMentions.get'].output,
	},
	'linkedinProfiles.get': {
		input: operations['linkedinProfiles.get'].input,
		output: operations['linkedinProfiles.get'].output,
	},
	'linkedinLeads.listByPost': {
		input: operations['linkedinLeads.listByPost'].input,
		output: operations['linkedinLeads.listByPost'].output,
	},
	'linkedinLeads.listPosts': {
		input: operations['linkedinLeads.listPosts'].input,
		output: operations['linkedinLeads.listPosts'].output,
	},
	'posts.archive': {
		input: operations['posts.archive'].input,
		output: operations['posts.archive'].output,
	},
	'posts.create': {
		input: operations['posts.create'].input,
		output: operations['posts.create'].output,
	},
	'postVersions.get': {
		input: operations['postVersions.get'].input,
		output: operations['postVersions.get'].output,
	},
	'posts.get': {
		input: operations['posts.get'].input,
		output: operations['posts.get'].output,
	},
	'postVersions.list': {
		input: operations['postVersions.list'].input,
		output: operations['postVersions.list'].output,
	},
	'posts.list': {
		input: operations['posts.list'].input,
		output: operations['posts.list'].output,
	},
	'posts.schedule': {
		input: operations['posts.schedule'].input,
		output: operations['posts.schedule'].output,
	},
	'posts.unarchive': {
		input: operations['posts.unarchive'].input,
		output: operations['posts.unarchive'].output,
	},
	'posts.unschedule': {
		input: operations['posts.unschedule'].input,
		output: operations['posts.unschedule'].output,
	},
	'posts.update': {
		input: operations['posts.update'].input,
		output: operations['posts.update'].output,
	},
	'engagementProfiles.list': {
		input: operations['engagementProfiles.list'].input,
		output: operations['engagementProfiles.list'].output,
	},
	'schedulingProfiles.list': {
		input: operations['schedulingProfiles.list'].input,
		output: operations['schedulingProfiles.list'].output,
	},
	'slackBoosts.create': {
		input: operations['slackBoosts.create'].input,
		output: operations['slackBoosts.create'].output,
	},
	'slackBoosts.delete': {
		input: operations['slackBoosts.delete'].input,
		output: operations['slackBoosts.delete'].output,
	},
	'slackBoosts.get': {
		input: operations['slackBoosts.get'].input,
		output: operations['slackBoosts.get'].output,
	},
	'slackBoosts.list': {
		input: operations['slackBoosts.list'].input,
		output: operations['slackBoosts.list'].output,
	},
	'slackBoosts.update': {
		input: operations['slackBoosts.update'].input,
		output: operations['slackBoosts.update'].output,
	},
	'slackChannels.list': {
		input: operations['slackChannels.list'].input,
		output: operations['slackChannels.list'].output,
	},
	'subscribers.create': {
		input: operations['subscribers.create'].input,
		output: operations['subscribers.create'].output,
	},
	'subscribers.delete': {
		input: operations['subscribers.delete'].input,
		output: operations['subscribers.delete'].output,
	},
	'subscribers.list': {
		input: operations['subscribers.list'].input,
		output: operations['subscribers.list'].output,
	},
	'users.list': {
		input: operations['users.list'].input,
		output: operations['users.list'].output,
	},
	'webhooks.create': {
		input: operations['webhooks.create'].input,
		output: operations['webhooks.create'].output,
	},
	'webhooks.delete': {
		input: operations['webhooks.delete'].input,
		output: operations['webhooks.delete'].output,
	},
	'webhooks.get': {
		input: operations['webhooks.get'].input,
		output: operations['webhooks.get'].output,
	},
	'webhooks.list': {
		input: operations['webhooks.list'].input,
		output: operations['webhooks.list'].output,
	},
	'webhooks.update': {
		input: operations['webhooks.update'].input,
		output: operations['webhooks.update'].output,
	},
	'workspace.get': {
		input: operations['workspace.get'].input,
		output: operations['workspace.get'].output,
	},
	'amplifyLinks.downloadAsset': {
		input: operations['amplifyLinks.downloadAsset'].input,
		output: operations['amplifyLinks.downloadAsset'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'amplifyLinks.get': {
		riskLevel: 'read',
		description:
			'Get an Amplify link with its actions, target posts, variant copy, and media IDs. Use amplifyLinks.downloadAsset to retrieve media.',
	},
	'amplifyEngagers.list': {
		riskLevel: 'read',
		description:
			'List people who completed likes, comments, reposts, or posts on a published Amplify link, with links to each action and stats for reposts and posts. Returns 400 for a link that is not published yet.',
	},
	'amplifyLinks.list': {
		riskLevel: 'read',
		description:
			'List Amplify links in the workspace, newest first. Returns summaries; get a link by ID for its actions, post copy, and media.',
	},
	'analytics.getCpm': {
		riskLevel: 'read',
		description:
			'Retrieve the current CPM (Cost Per Mille) values used for EMV (Earned Media Value) calculations across all platforms. CPM values represent the cost per 1,000 impressions for each social media platform.',
	},
	'analytics.updateCpm': {
		riskLevel: 'destructive',
		description:
			'Update the CPM (Cost Per Mille) values used for EMV (Earned Media Value) calculations. You can update one or more platform CPM values in a single request. Only provide the platforms you want to update.',
	},
	'linkedinAnalytics.listFollowers': {
		riskLevel: 'read',
		description: 'Retrieve follower count history for a LinkedIn profile',
	},
	'linkedinAnalytics.listPosts': {
		riskLevel: 'read',
		description:
			"Retrieve post analytics for a LinkedIn profile within a date range. When a post was published from Ordinal, the response includes an ordinalPost object with the linked post's id, title, labels, and campaign.",
	},
	'xAnalytics.listFollowers': {
		riskLevel: 'read',
		description: 'Retrieve follower count history for an X profile',
	},
	'xAnalytics.listPosts': {
		riskLevel: 'read',
		description:
			"Retrieve post analytics for an X profile within a date range. When a post was published from Ordinal, the response includes an ordinalPost object with the linked post's id, title, labels, and campaign.",
	},
	'approvals.create': {
		riskLevel: 'destructive',
		description: 'Create one or more approval requests for a post',
	},
	'approvals.delete': {
		riskLevel: 'destructive',
		description: 'Delete an approval request',
	},
	'approvals.list': {
		riskLevel: 'read',
		description:
			'List all approval requests across the workspace in one paginated stream. Use for incremental sync by external integrations instead of polling each post individually. Supports keyset pagination and filters by status, post, approver, requester, and date range. Approvals on archived posts are included; filter client-side with post.archivedAt. Soft-deleted approvals are omitted from results.',
	},
	'approvals.listByPost': {
		riskLevel: 'read',
		description: 'List all approval requests for a specific post',
	},
	'comments.create': {
		riskLevel: 'destructive',
		description:
			'Add a comment to a post. Supports @mentions using the format @Display Name. Tagged users must be workspace members. The commenter and any tagged users are automatically subscribed to the post.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a comment from a post. Only the author of the comment can delete it.',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'List all comments on a post, ordered by creation time (oldest first)',
	},
	'engagements.create': {
		riskLevel: 'destructive',
		description:
			'Add engagements (likes, comments, reposts) to a post. Engagements will be executed automatically when the post is published.',
	},
	'engagements.delete': {
		riskLevel: 'destructive',
		description: 'Remove a team engagement from a post',
	},
	'engagements.list': {
		riskLevel: 'read',
		description:
			'List all engagements (likes, comments, reposts) configured for a specific post',
	},
	'engagements.update': {
		riskLevel: 'destructive',
		description:
			"Update an existing engagement's copy, delay, profile, or reaction type.",
	},
	'uploads.createFromUrl': {
		riskLevel: 'destructive',
		description:
			"Uploads a file by downloading it from the provided URL. The file will be processed asynchronously. Poll the GET endpoint to check when it's ready, then use the returned assetId in post creation.",
	},
	'uploads.get': {
		riskLevel: 'read',
		description:
			"Returns the current status and metadata of an upload. Poll this endpoint until status is 'ready', then use the returned assetId when creating posts.",
	},
	'ideas.addToCalendar': {
		riskLevel: 'destructive',
		description:
			'Convert an idea to a calendar post by assigning it a publish date. The idea becomes a regular post that can be scheduled.',
	},
	'ideas.archive': {
		riskLevel: 'destructive',
		description:
			'Archive an idea by ID. The idea is moved to Trash and will be permanently deleted after 30 days. Use the unarchive endpoint to restore it.',
	},
	'ideas.create': {
		riskLevel: 'write',
		description:
			'Create a new idea in the workspace. At least one channel (linkedIn, x, or tikTok) is required.',
	},
	'ideas.get': { riskLevel: 'read', description: 'Get a single idea by ID.' },
	'ideas.list': {
		riskLevel: 'read',
		description:
			'List all ideas in the workspace with pagination and filtering. Archived ideas are excluded from results.',
	},
	'ideas.unarchive': {
		riskLevel: 'write',
		description:
			'Restore an archived idea from Trash. The idea will no longer be scheduled for permanent deletion.',
	},
	'ideas.update': {
		riskLevel: 'write',
		description:
			'Update an existing idea by ID. All fields are optional - only include the fields you want to update. Archived ideas cannot be updated; unarchive them first.',
	},
	'inlineComments.list': {
		riskLevel: 'read',
		description:
			'Returns inline comments (text-anchored comments) from all channels on a post. Optionally filter by channel or resolution status.',
	},
	'instagramLocations.search': {
		riskLevel: 'read',
		description:
			'Search for locations to tag in Instagram posts. Requires at least one Instagram profile connected to the workspace.',
	},
	'invites.create': {
		riskLevel: 'destructive',
		description:
			'Invite a user to the workspace by email. If the user already has an Ordinal account, they will be added to the workspace immediately. Otherwise, an invite email will be sent.',
	},
	'invites.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a pending invite. This will prevent the invited user from joining the workspace using this invite.',
	},
	'invites.list': {
		riskLevel: 'read',
		description: 'List all pending invites for the workspace',
	},
	'labels.create': {
		riskLevel: 'write',
		description: 'Create a new label in the workspace',
	},
	'labels.delete': {
		riskLevel: 'destructive',
		description: 'Delete a label from the workspace',
	},
	'labels.list': {
		riskLevel: 'read',
		description: 'List all labels in the workspace',
	},
	'linkedinMentions.get': {
		riskLevel: 'read',
		description:
			'Look up the mention format for a LinkedIn user or organization by their username to use in posts or comments.',
	},
	'linkedinProfiles.get': {
		riskLevel: 'read',
		description:
			'Look up a LinkedIn user or organization by their URN (e.g. urn:li:person:xyz or urn:li:organization:xyz) to get the username, name, and profile picture.',
	},
	'linkedinLeads.listByPost': {
		riskLevel: 'read',
		description:
			'Returns leads (reactions, comments, reshares) for a specific LinkedIn post. Supports filtering by engagement type and minimum follower count.',
	},
	'linkedinLeads.listPosts': {
		riskLevel: 'read',
		description:
			'Returns all LinkedIn posts for a profile with scraped lead counts (reactions, comments, reshares). Supports pagination and filtering by date range. Requires leads scraping to be enabled for the profile.',
	},
	'posts.archive': {
		riskLevel: 'destructive',
		description:
			'Archive a post by ID. The post is moved to Trash and will be permanently deleted after 30 days. Use the unarchive endpoint to restore it.',
	},
	'posts.create': {
		riskLevel: 'destructive',
		description:
			'Create a new post in the workspace. At least one channel (linkedIn, x, instagram, or tikTok) is required.',
	},
	'postVersions.get': {
		riskLevel: 'read',
		description:
			"Read the plain-text copy of a single saved draft version for one channel's editor. Get version IDs from GET /posts/{id}/versions.",
	},
	'posts.get': { riskLevel: 'read', description: 'Get a specific post by ID' },
	'postVersions.list': {
		riskLevel: 'read',
		description:
			"List saved draft versions for a post's channel editors, newest first. Each channel with an editor is returned as its own entry with its own versions array, nextCursor, and optional error.",
	},
	'posts.list': {
		riskLevel: 'read',
		description:
			'List all posts in the workspace with pagination and filtering. Archived posts are excluded from results.',
	},
	'posts.schedule': {
		riskLevel: 'destructive',
		description:
			'Schedule a post for publishing, or reschedule an already scheduled post to a new time. The post must have at least one channel with a connected profile. Archived posts cannot be scheduled; unarchive them first.',
	},
	'posts.unarchive': {
		riskLevel: 'destructive',
		description:
			'Restore an archived post from Trash. The post will no longer be scheduled for permanent deletion.',
	},
	'posts.unschedule': {
		riskLevel: 'destructive',
		description:
			'Cancel a scheduled post. The post status will be changed to Finalized and any pending scheduled publishes will be cancelled.',
	},
	'posts.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing post by ID. All fields are optional - only include the fields you want to update. Archived posts cannot be updated; unarchive them first.',
	},
	'engagementProfiles.list': {
		riskLevel: 'read',
		description:
			'List all engagement-only profiles in the workspace. Engagement profiles can only be used for team engagements.',
	},
	'schedulingProfiles.list': {
		riskLevel: 'read',
		description:
			'List all scheduling profiles in the workspace. Scheduling profiles support scheduling, team engagements, and analytics capabilities.',
	},
	'slackBoosts.create': {
		riskLevel: 'destructive',
		description:
			'Create a slack boost for a post. When the post publishes, Ordinal sends a notification to the selected Slack channel. Each post can have at most one slack boost. Use a slackWebhookId from a connected Slack marketing boost channel.',
	},
	'slackBoosts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a slack boost. The Slack notification will no longer be sent when the post is published.',
	},
	'slackBoosts.get': {
		riskLevel: 'read',
		description: 'Get a slack boost by ID for the current workspace.',
	},
	'slackBoosts.list': {
		riskLevel: 'read',
		description:
			'List all slack boosts for a specific post in the current workspace.',
	},
	'slackBoosts.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing slack boost. Only include fields you want to change. Set copy to null to clear the custom message.',
	},
	'slackChannels.list': {
		riskLevel: 'read',
		description:
			'List all Slack webhooks (connected marketing boost channels) for the current workspace. Use an id from this list as slackWebhookId when creating a slack boost.',
	},
	'subscribers.create': {
		riskLevel: 'destructive',
		description: 'Add one or more subscribers to a post',
	},
	'subscribers.delete': {
		riskLevel: 'destructive',
		description: 'Remove a subscriber from a post',
	},
	'subscribers.list': {
		riskLevel: 'read',
		description: 'List all subscribers for a specific post',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List all users in the workspace',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a webhook for the current workspace. The webhook will receive events for the specified topics. The signing secret is included in this response and omitted from later reads.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a webhook from the current workspace. The webhook will no longer receive events.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get a webhook by ID for the current workspace.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List all webhooks for the current workspace.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing webhook for the current workspace. All fields are optional—only include the fields you want to update.',
	},
	'workspace.get': {
		riskLevel: 'read',
		description: 'Get details about the current workspace',
	},
	'amplifyLinks.downloadAsset': {
		riskLevel: 'read',
		description:
			'Download one media asset attached to an Amplify link. Use the asset ID from amplifyLinks.get.',
	},
} as const;
