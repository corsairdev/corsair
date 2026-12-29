// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'organizations.get': define(
		'GET',
		'/customer/api/v1/me',
		{},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			photoUrl: z.string().nullable().nullish(),
			transparentPhotoUrl: z.string().nullable().nullish(),
			hasApiKey: z.boolean().nullish(),
			calendarProvider: z.string().nullable().nullish(),
			currencyCode: z.string().nullable().nullish(),
			timezone: z.string().nullable().nullish(),
			createdAt: z.string().nullable().nullish(),
			ownerId: z.string().nullable().nullish(),
		}),
		{},
	),
	'webhooks.list': define(
		'GET',
		'/customer/api/v1/webhooks',
		{},
		z.array(
			z.looseObject({
				id: z.string().nullish(),
				url: z.string().nullish(),
				trigger: z.string().nullish(),
				origin: z.string().nullish(),
				externalId: z.string().nullable().nullish(),
				configuration: z.record(z.string(), z.json()).nullable().nullish(),
				createdAt: z.string().nullish(),
			}),
		),
		{},
	),
	'webhooks.create': define(
		'POST',
		'/customer/api/v1/webhooks',
		{
			body: z.strictObject({
				trigger: z.enum([
					'ai_scorecard_completed',
					'coaching_feedback_completed',
					'conversation_shared',
					'conversation_exported',
					'conversation_processed',
					'conversation_played',
					'crm_tasks_created',
				]),
				url: z.url({ protocol: /^https?$/ }).max(191),
				external_id: z.string().max(191).nullable().optional(),
				origin: z.enum(['jiminny', 'zapier', 'customer']).optional(),
				configuration: z
					.union([z.record(z.string(), z.json()), z.array(z.json()), z.null()])
					.optional(),
			}),
		},
		z.looseObject({ id: z.string().nullish() }),
		{ body: true },
	),
	'webhooks.delete': define(
		'DELETE',
		'/customer/api/v1/webhooks',
		{ id: z.uuid() },
		z.never(),
		{ query: ['id'], allowEmpty: true },
	),
	'webhooks.sample': define(
		'GET',
		'/customer/api/v1/webhookSample',
		{
			trigger: z.enum([
				'ai_scorecard_completed',
				'coaching_feedback_completed',
				'conversation_shared',
				'conversation_exported',
				'conversation_processed',
				'conversation_played',
				'crm_tasks_created',
			]),
		},
		z.array(z.record(z.string(), z.json())),
		{ query: ['trigger'] },
	),
	'transcripts.get': define(
		'GET',
		'/customer/api/v1/getTranscription',
		{ activityId: z.uuid() },
		z.array(
			z.looseObject({
				startsAt: z.number().nullish(),
				endsAt: z.number().nullish(),
				transcript: z.string().nullish(),
				participantId: z.string().nullable().nullish(),
				username: z.string().nullable().nullish(),
			}),
		),
		{ query: ['activityId'] },
	),
	'summaries.get': define(
		'GET',
		'/customer/api/v1/getSummary',
		{ activityId: z.uuid(), format: z.enum(['text', 'html']).optional() },
		z.looseObject({
			summary: z.looseObject({ content: z.string().nullish() }).nullish(),
		}),
		{ query: ['activityId', 'format'], allow204: true },
	),
	'triggers.list': define(
		'GET',
		'/customer/api/v1/getTriggers',
		{},
		z.array(
			z.looseObject({
				title: z.string().nullish(),
				uuid: z.string().nullish(),
				color: z.string().nullish(),
				orderIndex: z.number().nullish(),
				children: z
					.array(
						z.looseObject({
							title: z.string().nullish(),
							uuid: z.string().nullish(),
							orderIndex: z.number().nullish(),
							children: z.array(z.unknown()).nullish(),
						}),
					)
					.nullish(),
			}),
		),
		{},
	),
	'triggers.listMatches': define(
		'GET',
		'/customer/api/v1/getMatchedTriggers',
		{ activityId: z.uuid() },
		z.array(
			z.looseObject({
				theme: z
					.looseObject({
						id: z.string().nullish(),
						color: z.string().nullish(),
						title: z.string().nullish(),
					})
					.nullish(),
				topic: z
					.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
					})
					.nullish(),
				trigger: z
					.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
					})
					.nullish(),
				startsAt: z.number().nullish(),
				endsAt: z.number().nullish(),
				participantId: z.string().nullish(),
				text: z.string().nullish(),
			}),
		),
		{ query: ['activityId'] },
	),
	'users.list': define(
		'GET',
		'/customer/api/v1/getUsers',
		{},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						status: z.number().nullish(),
						teamName: z.string().nullish(),
						teamID: z.string().nullish(),
						crmID: z.string().nullable().nullish(),
						roles: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
			links: z.looseObject({ self: z.string().nullish() }).nullish(),
		}),
		{},
	),
	'activities.list': define(
		'GET',
		'/customer/api/v1/getActivities',
		{
			fromDate: z.iso.datetime({ offset: true }).optional(),
			toDate: z.iso.datetime({ offset: true }).optional(),
			updatedFrom: z.iso.datetime({ offset: true }).optional(),
			updatedTo: z.iso.datetime({ offset: true }).optional(),
			status: z
				.enum(['received', 'sent', 'delivered', 'in-progress', 'completed'])
				.optional(),
			page: z.int().min(1).optional(),
			pageSize: z.int().min(1).max(500).optional(),
			accountId: z.string().max(255).optional(),
			opportunityId: z.string().max(255).optional(),
		},
		z.looseObject({
			results: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						activityType: z.string().nullish(),
						externalProviderId: z.string().nullable().nullish(),
						providerDisplayName: z.string().nullish(),
						title: z.string().nullish(),
						value: z.number().nullable().nullish(),
						formattedValue: z.string().nullable().nullish(),
						duration: z.number().nullish(),
						durationForHumans: z.string().nullish(),
						createdAt: z.string().nullish(),
						sentAt: z.string().nullish(),
						receivedAt: z.string().nullish(),
						actualEndTimeForHumans: z.string().nullish(),
						scheduledStartTime: z.string().nullish(),
						scheduledEndTime: z.string().nullish(),
						actualStartTime: z.string().nullish(),
						actualEndTime: z.string().nullish(),
						updatedAt: z.string().nullish(),
						status: z.string().nullish(),
						averageScore: z.number().nullable().nullish(),
						participantCount: z.number().nullish(),
						fromParticipantId: z.string().nullish(),
						toParticipantId: z.string().nullish(),
						stats: z
							.looseObject({
								favorites: z.unknown().nullish(),
								plays: z.unknown().nullish(),
								comments: z.unknown().nullish(),
								shares: z.unknown().nullish(),
								duration: z.unknown().nullish(),
								talkDuration: z.unknown().nullish(),
								customerTalkDuration: z.unknown().nullish(),
								longestUserMonologue: z.unknown().nullish(),
								longestCustomerMonologue: z.unknown().nullish(),
								interactions: z.unknown().nullish(),
								patienceTime: z.unknown().nullish(),
								talkingSpeed: z.unknown().nullish(),
								talkTimeRatio: z.unknown().nullish(),
								conversationSwitch: z.unknown().nullish(),
								userQuestionsCount: z.unknown().nullish(),
								customerQuestionsCount: z.unknown().nullish(),
								engagingQuestionsCount: z.unknown().nullish(),
								insightfulQuestionsCount: z.unknown().nullish(),
								participantStats: z.unknown().nullish(),
							})
							.nullish(),
						isLogged: z.boolean().nullish(),
						crmUrl: z.string().nullable().nullish(),
						account: z
							.looseObject({
								id: z.unknown().nullish(),
								crmId: z.unknown().nullish(),
								photoUrl: z.unknown().nullish(),
								name: z.unknown().nullish(),
								phone: z.unknown().nullish(),
								formattedPhone: z.unknown().nullish(),
								countryCode: z.unknown().nullish(),
								type: z.unknown().nullish(),
								crmUrl: z.unknown().nullish(),
							})
							.nullish(),
						opportunity: z
							.looseObject({
								id: z.unknown().nullish(),
								crmId: z.unknown().nullish(),
								value: z.unknown().nullish(),
								name: z.unknown().nullish(),
								currency: z.unknown().nullish(),
								formattedCurrency: z.unknown().nullish(),
								won: z.unknown().nullish(),
								closed: z.unknown().nullish(),
								closeDate: z.unknown().nullish(),
								stageUpdatedAt: z.unknown().nullish(),
							})
							.nullish(),
						stage: z
							.looseObject({
								id: z.unknown().nullish(),
								label: z.unknown().nullish(),
								name: z.unknown().nullish(),
								type: z.unknown().nullish(),
							})
							.nullish(),
						tracks: z.array(z.unknown()).nullish(),
						comments: z.array(z.unknown()).nullish(),
						organizer: z
							.looseObject({
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
								email: z.unknown().nullish(),
								title: z.unknown().nullish(),
								teamName: z.unknown().nullish(),
							})
							.nullish(),
						notes: z
							.looseObject({
								summary: z.unknown().nullish(),
								coaching: z.unknown().nullish(),
								meeting: z.unknown().nullish(),
							})
							.nullish(),
						coachingFeedback: z.array(z.unknown()).nullish(),
						participants: z.array(z.unknown()).nullish(),
						topicTriggers: z.array(z.unknown()).nullish(),
						category: z
							.looseObject({
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
					}),
				)
				.nullish(),
			metadata: z
				.looseObject({
					page: z.number().nullish(),
					pageSize: z.number().nullish(),
					maxPage: z.number().nullish(),
					nextPage: z.string().nullish(),
				})
				.nullish(),
			failed: z.array(z.string()).nullish(),
		}),
		{
			query: [
				'fromDate',
				'toDate',
				'updatedFrom',
				'updatedTo',
				'status',
				'page',
				'pageSize',
				'accountId',
				'opportunityId',
			],
		},
	),
	'actionItems.get': define(
		'GET',
		'/customer/api/v1/getActionItems',
		{ activityId: z.uuid() },
		z.looseObject({
			actionItems: z
				.looseObject({ content: z.array(z.string()).nullish() })
				.nullish(),
		}),
		{ query: ['activityId'], allow204: true },
	),
	'questions.list': define(
		'GET',
		'/customer/api/v1/getQuestions',
		{ activityId: z.uuid() },
		z.array(
			z.looseObject({
				startsAt: z.number().nullish(),
				endsAt: z.number().nullish(),
				participantId: z.string().nullish(),
				text: z.string().nullish(),
				isEngaging: z.boolean().nullish(),
				isInsightful: z.boolean().nullish(),
			}),
		),
		{ query: ['activityId'] },
	),
	'listens.list': define(
		'GET',
		'/customer/api/v1/listens',
		{
			fromDate: z.iso.datetime({ offset: true }),
			toDate: z.iso.datetime({ offset: true }),
			userId: z.uuid().optional(),
			page: z.int().min(1).max(10000).optional(),
		},
		z.looseObject({
			results: z
				.array(
					z.looseObject({
						activityId: z.string().nullish(),
						userId: z.string().nullish(),
						listenedAt: z.string().nullish(),
					}),
				)
				.nullish(),
			metadata: z
				.looseObject({
					page: z.number().nullish(),
					pageSize: z.number().nullish(),
					maxPage: z.number().nullish(),
					nextPage: z.string().nullish(),
				})
				.nullish(),
			failed: z.array(z.string()).nullish(),
		}),
		{ query: ['fromDate', 'toDate', 'userId', 'page'] },
	),
	'callScoring.list': define(
		'GET',
		'/customer/api/v1/automated-call-scoring',
		{
			userId: z.uuid().optional(),
			fromDate: z.iso.datetime({ offset: true }).optional(),
			toDate: z.iso.datetime({ offset: true }).optional(),
			page: z.int().min(1).max(10000).optional(),
		},
		z.looseObject({
			results: z
				.array(
					z.looseObject({
						activityId: z.string().nullish(),
						activityType: z.string().nullish(),
						score: z.number().nullish(),
						date: z.string().nullish(),
						userId: z.string().nullish(),
						userName: z.string().nullish(),
					}),
				)
				.nullish(),
			metadata: z
				.looseObject({
					page: z.number().nullish(),
					pageSize: z.number().nullish(),
					maxPage: z.number().nullish(),
				})
				.nullish(),
			failed: z.array(z.string()).nullish(),
		}),
		{ query: ['userId', 'fromDate', 'toDate', 'page'] },
	),
	'comments.list': define(
		'GET',
		'/customer/api/v1/comments',
		{
			userId: z.uuid().optional(),
			fromDate: z.iso.datetime({ offset: true }).optional(),
			toDate: z.iso.datetime({ offset: true }).optional(),
			page: z.int().min(1).max(10000).optional(),
		},
		z.looseObject({
			results: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						activityId: z.string().nullish(),
						userId: z.string().nullish(),
						createdAt: z.string().nullish(),
					}),
				)
				.nullish(),
			metadata: z
				.looseObject({
					page: z.number().nullish(),
					pageSize: z.number().nullish(),
					maxPage: z.number().nullish(),
				})
				.nullish(),
			failed: z.array(z.string()).nullish(),
		}),
		{ query: ['userId', 'fromDate', 'toDate', 'page'] },
	),
	'coaching.list': define(
		'GET',
		'/customer/api/v1/coaching-feedback',
		{
			fromDate: z.iso.datetime({ offset: true }),
			toDate: z.iso.datetime({ offset: true }),
			coachId: z.uuid().optional(),
			coacheeId: z.uuid().optional(),
			page: z.int().min(1).max(10000).optional(),
		},
		z.looseObject({
			results: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						activityId: z.string().nullish(),
						coachId: z.string().nullish(),
						coacheeId: z.string().nullish(),
						averageScore: z.number().nullish(),
						createdAt: z.string().nullish(),
					}),
				)
				.nullish(),
			metadata: z
				.looseObject({
					page: z.number().nullish(),
					pageSize: z.number().nullish(),
					maxPage: z.number().nullish(),
					nextPage: z.string().nullish(),
				})
				.nullish(),
			failed: z.array(z.string()).nullish(),
		}),
		{ query: ['fromDate', 'toDate', 'coachId', 'coacheeId', 'page'] },
	),
	'activities.upload': define(
		'POST',
		'/customer/api/v1/uploadActivity',
		{
			body: z.strictObject({
				file: FileInputSchema,
				hostUserEmail: z.email(),
				language: z.string(),
				notifyForUploadCompletionByEmail: z.boolean().optional(),
				skipFullAnalysis: z.boolean().optional(),
				title: z.string().max(250),
				completedAt: z.iso.datetime({ offset: true }).optional(),
				opportunityId: z.string().max(100).optional(),
				accountId: z.string().max(100).optional(),
				leadId: z.string().max(180).optional(),
				externalId: z.string().max(191).optional(),
			}),
		},
		z.looseObject({ activityId: z.string().nullish() }),
		{ multipart: true, body: true, long: true },
	),
	'activities.get': define(
		'GET',
		'/customer/api/v1/getActivity',
		{ activityId: z.uuid() },
		z.looseObject({
			id: z.string().nullish(),
			type: z.string().nullish(),
			activityType: z.string().nullish(),
			externalProviderId: z.string().nullable().nullish(),
			providerDisplayName: z.string().nullish(),
			title: z.string().nullish(),
			value: z.number().nullable().nullish(),
			formattedValue: z.string().nullable().nullish(),
			duration: z.number().nullish(),
			durationForHumans: z.string().nullish(),
			createdAt: z.string().nullish(),
			sentAt: z.string().nullish(),
			receivedAt: z.string().nullish(),
			actualEndTimeForHumans: z.string().nullish(),
			scheduledStartTime: z.string().nullish(),
			scheduledEndTime: z.string().nullish(),
			actualStartTime: z.string().nullish(),
			actualEndTime: z.string().nullish(),
			updatedAt: z.string().nullish(),
			status: z.string().nullish(),
			averageScore: z.number().nullable().nullish(),
			participantCount: z.number().nullish(),
			fromParticipantId: z.string().nullish(),
			toParticipantId: z.string().nullish(),
			stats: z
				.looseObject({
					favorites: z.number().nullish(),
					plays: z.number().nullish(),
					comments: z.number().nullish(),
					shares: z.number().nullish(),
					duration: z.number().nullish(),
					talkDuration: z.number().nullish(),
					customerTalkDuration: z.number().nullish(),
					longestUserMonologue: z.number().nullish(),
					longestCustomerMonologue: z.number().nullish(),
					interactions: z.number().nullish(),
					patienceTime: z.number().nullish(),
					talkingSpeed: z.number().nullish(),
					talkTimeRatio: z.number().nullish(),
					conversationSwitch: z.number().nullish(),
					userQuestionsCount: z.number().nullish(),
					customerQuestionsCount: z.number().nullish(),
					engagingQuestionsCount: z.number().nullish(),
					insightfulQuestionsCount: z.number().nullish(),
					participantStats: z
						.looseObject({ talkTimeRatio: z.looseObject({}).nullish() })
						.nullish(),
				})
				.nullish(),
			isLogged: z.boolean().nullish(),
			crmUrl: z.string().nullable().nullish(),
			account: z
				.looseObject({
					id: z.string().nullish(),
					crmId: z.string().nullish(),
					photoUrl: z.string().nullish(),
					name: z.string().nullish(),
					phone: z.string().nullish(),
					formattedPhone: z.string().nullish(),
					countryCode: z.string().nullish(),
					type: z.string().nullish(),
					crmUrl: z.string().nullish(),
				})
				.nullish(),
			opportunity: z
				.looseObject({
					id: z.string().nullish(),
					crmId: z.string().nullish(),
					value: z.number().nullish(),
					name: z.string().nullish(),
					currency: z.string().nullish(),
					formattedCurrency: z.string().nullish(),
					won: z.boolean().nullish(),
					closed: z.boolean().nullish(),
					closeDate: z.string().nullish(),
					stageUpdatedAt: z.string().nullish(),
				})
				.nullish(),
			stage: z
				.looseObject({
					id: z.string().nullish(),
					label: z.string().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			tracks: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						format: z.string().nullish(),
						size: z.number().nullish(),
						resolution: z.number().nullable().nullish(),
						startTime: z.string().nullish(),
						endTime: z.string().nullish(),
						duration: z.number().nullish(),
						file: z
							.looseObject({
								downloadUrl: z.string().nullish(),
								urlValidUntil: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			comments: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						createdAt: z.string().nullish(),
						message: z.string().nullish(),
						startTime: z.number().nullish(),
						user: z
							.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								email: z.string().nullish(),
								title: z.string().nullish(),
								teamName: z.string().nullish(),
							})
							.nullish(),
						endTime: z.number().nullish(),
						children: z.array(z.looseObject({})).nullish(),
					}),
				)
				.nullish(),
			organizer: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
					title: z.string().nullish(),
					teamName: z.string().nullish(),
				})
				.nullish(),
			notes: z
				.looseObject({
					summary: z.string().nullable().nullish(),
					coaching: z
						.array(
							z.looseObject({
								message: z.string().nullish(),
								isPrivate: z.boolean().nullish(),
								time: z.number().nullish(),
								timeForHumans: z.string().nullish(),
							}),
						)
						.nullish(),
					meeting: z
						.array(
							z.looseObject({
								message: z.string().nullish(),
								isPrivate: z.boolean().nullish(),
								time: z.number().nullish(),
								timeForHumans: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			coachingFeedback: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						frameworkName: z.string().nullish(),
						averageScore: z.number().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						sectionFeedbacks: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									sectionDefinition: z.unknown().nullish(),
									score: z.unknown().nullish(),
									summary: z.unknown().nullish(),
									createdAt: z.unknown().nullish(),
									updatedAt: z.unknown().nullish(),
									sectionCriteriaFeedback: z.unknown().nullish(),
								}),
							)
							.nullish(),
						coach: z
							.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								email: z.string().nullish(),
								title: z.string().nullish(),
								teamName: z.string().nullish(),
							})
							.nullish(),
						coachee: z
							.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								email: z.string().nullish(),
								title: z.string().nullish(),
								teamName: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			participants: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						transcriptionId: z.number().nullish(),
						providerId: z.string().nullable().nullish(),
						name: z.string().nullish(),
						phone: z.string().nullish(),
						email: z.string().nullish(),
						enterTime: z.string().nullish(),
						exitTime: z.string().nullish(),
						user: z
							.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								email: z.string().nullish(),
								title: z.string().nullish(),
								teamName: z.string().nullish(),
							})
							.nullish(),
						contact: z
							.looseObject({
								id: z.string().nullish(),
								crmId: z.string().nullable().nullish(),
								title: z.string().nullish(),
								email: z.string().nullish(),
								phone: z.string().nullish(),
								mobile: z.string().nullish(),
								countryCode: z.string().nullable().nullish(),
							})
							.nullable()
							.nullish(),
						lead: z
							.looseObject({
								id: z.string().nullish(),
								crmId: z.string().nullish(),
								name: z.string().nullish(),
								company: z.string().nullish(),
								title: z.string().nullish(),
								email: z.string().nullish(),
								formattedPhone: z.string().nullish(),
								formattedMobile: z.string().nullish(),
								countryCode: z.string().nullable().nullish(),
								stageUpdatedAt: z.string().nullish(),
								crmUrl: z.string().nullish(),
								stage: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										label: z.unknown().nullish(),
										type: z.unknown().nullish(),
										sequence: z.unknown().nullish(),
										probability: z.unknown().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						isOrganizer: z.boolean().nullish(),
						durationForHumans: z.string().nullish(),
					}),
				)
				.nullish(),
			topicTriggers: z
				.array(
					z.looseObject({
						theme: z.string().nullish(),
						topic: z.string().nullish(),
						word: z.string().nullish(),
						count: z.number().nullish(),
					}),
				)
				.nullish(),
			category: z
				.looseObject({ id: z.string().nullish(), name: z.string().nullish() })
				.nullable()
				.nullish(),
		}),
		{ query: ['activityId'] },
	),
	'activities.import': define(
		'POST',
		'/customer/api/v1/zapier/uploadActivity',
		{
			body: z.strictObject({
				recordingUrl: z.url({ protocol: /^https?$/ }),
				hostUserEmail: z.email(),
				language: z.string(),
				title: z.string().max(250),
				completedAt: z.iso.datetime({ offset: true }).optional(),
				opportunityId: z.string().max(100).optional(),
				accountId: z.string().max(100).optional(),
				leadId: z.string().max(180).optional(),
				externalId: z.string().max(191).optional(),
				notifyForUploadCompletionByEmail: z.boolean().optional(),
			}),
		},
		z.looseObject({ activityId: z.string().nullish() }),
		{ body: true, long: true },
	),
	'scorecards.get': define(
		'GET',
		'/customer/api/v1/getAiScorecard',
		{ activityId: z.uuid() },
		z.looseObject({
			activity: z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					type: z.string().nullish(),
					activityType: z.string().nullable().nullish(),
					startTime: z.string().nullable().nullish(),
					organizer: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullable()
						.nullish(),
				})
				.nullish(),
			scorecards: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						totalScore: z.number().nullish(),
						scoredAt: z.string().nullish(),
						aiScorecardRuleRuns: z
							.array(
								z.looseObject({
									title: z.unknown().nullish(),
									score: z.unknown().nullish(),
									justification: z.unknown().nullish(),
									justificationTimestamps: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['activityId'], allow204: true },
	),
	'scorecards.list': define(
		'GET',
		'/customer/api/v1/getAiScorecards',
		{
			fromDate: z.string(),
			toDate: z.string(),
			page: z.int().min(1).max(10000).optional(),
		},
		z.looseObject({
			results: z
				.array(
					z.looseObject({
						activity: z
							.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								type: z.string().nullish(),
								activityType: z.string().nullable().nullish(),
								startTime: z.string().nullable().nullish(),
								organizer: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										email: z.unknown().nullish(),
									})
									.nullable()
									.nullish(),
							})
							.nullish(),
						scorecards: z
							.array(
								z.looseObject({
									name: z.unknown().nullish(),
									totalScore: z.unknown().nullish(),
									scoredAt: z.unknown().nullish(),
									aiScorecardRuleRuns: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			metadata: z
				.looseObject({
					page: z.number().nullish(),
					pageSize: z.number().nullish(),
					maxPage: z.number().nullish(),
				})
				.nullish(),
			failed: z.array(z.string()).nullish(),
		}),
		{ query: ['fromDate', 'toDate', 'page'] },
	),
	'reports.list': define(
		'GET',
		'/customer/api/v1/automated-reports',
		{
			page: z.int().min(1).max(10000).optional(),
			reportType: z.array(z.string()).optional(),
			frequency: z
				.enum([
					'daily',
					'weekly',
					'twice_monthly',
					'monthly',
					'quarterly',
					'one_off',
				])
				.optional(),
			fromDate: z.string().optional(),
			toDate: z.string().optional(),
		},
		z.looseObject({
			results: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullable().nullish(),
						type: z.string().nullish(),
						frequency: z.string().nullish(),
						dateFrom: z.string().nullable().nullish(),
						dateTo: z.string().nullable().nullish(),
						teamId: z.string().nullish(),
						active: z.boolean().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						latestResult: z
							.looseObject({
								id: z.unknown().nullish(),
								status: z.unknown().nullish(),
								requestedAt: z.unknown().nullish(),
								generatedAt: z.unknown().nullish(),
								sentAt: z.unknown().nullish(),
								formats: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
					}),
				)
				.nullish(),
			metadata: z
				.looseObject({
					page: z.number().nullish(),
					pageSize: z.number().nullish(),
					maxPage: z.number().nullish(),
				})
				.nullish(),
			failed: z.array(z.string()).nullish(),
		}),
		{ query: ['page', 'reportType', 'frequency', 'fromDate', 'toDate'] },
	),
	'reports.get': define(
		'GET',
		'/customer/api/v1/automated-reports/{uuid}',
		{ uuid: z.uuid() },
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullable().nullish(),
			type: z.string().nullish(),
			frequency: z.string().nullish(),
			dateFrom: z.string().nullable().nullish(),
			dateTo: z.string().nullable().nullish(),
			teamId: z.string().nullish(),
			active: z.boolean().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			latestResult: z
				.looseObject({
					id: z.string().nullish(),
					status: z.string().nullish(),
					requestedAt: z.string().nullable().nullish(),
					generatedAt: z.string().nullable().nullish(),
					sentAt: z.string().nullable().nullish(),
					formats: z
						.array(
							z.looseObject({
								format: z.unknown().nullish(),
								available: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullable()
				.nullish(),
		}),
		{},
	),
	'reports.getStatus': define(
		'GET',
		'/customer/api/v1/automated-reports/{uuid}/status',
		{ uuid: z.uuid() },
		z.looseObject({
			reportId: z.string().nullish(),
			status: z.string().nullish(),
			generatedAt: z.string().nullable().nullish(),
		}),
		{},
	),
	'reports.download': define(
		'GET',
		'/customer/api/v1/automated-reports/{uuid}/download',
		{ uuid: z.uuid(), format: z.enum(['pdf', 'audio']).optional() },
		FileOutputSchema,
		{ query: ['format'], download: 'report' },
	),
	'activities.downloadTrack': define(
		'GET',
		'/customer/api/v1/getActivity',
		{ activityId: z.uuid(), trackId: z.uuid() },
		FileOutputSchema,
		{ query: ['activityId'], download: 'track' },
	),
} as const;
export const endpoints = {
	organizations: {
		get: operations['organizations.get'].endpoint,
	},
	webhooks: {
		list: operations['webhooks.list'].endpoint,
		create: operations['webhooks.create'].endpoint,
		delete: operations['webhooks.delete'].endpoint,
		sample: operations['webhooks.sample'].endpoint,
	},
	transcripts: {
		get: operations['transcripts.get'].endpoint,
	},
	summaries: {
		get: operations['summaries.get'].endpoint,
	},
	triggers: {
		list: operations['triggers.list'].endpoint,
		listMatches: operations['triggers.listMatches'].endpoint,
	},
	users: {
		list: operations['users.list'].endpoint,
	},
	activities: {
		list: operations['activities.list'].endpoint,
		upload: operations['activities.upload'].endpoint,
		get: operations['activities.get'].endpoint,
		import: operations['activities.import'].endpoint,
		downloadTrack: operations['activities.downloadTrack'].endpoint,
	},
	actionItems: {
		get: operations['actionItems.get'].endpoint,
	},
	questions: {
		list: operations['questions.list'].endpoint,
	},
	listens: {
		list: operations['listens.list'].endpoint,
	},
	callScoring: {
		list: operations['callScoring.list'].endpoint,
	},
	comments: {
		list: operations['comments.list'].endpoint,
	},
	coaching: {
		list: operations['coaching.list'].endpoint,
	},
	scorecards: {
		get: operations['scorecards.get'].endpoint,
		list: operations['scorecards.list'].endpoint,
	},
	reports: {
		list: operations['reports.list'].endpoint,
		get: operations['reports.get'].endpoint,
		getStatus: operations['reports.getStatus'].endpoint,
		download: operations['reports.download'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'organizations.get': {
		input: operations['organizations.get'].input,
		output: operations['organizations.get'].output,
	},
	'webhooks.list': {
		input: operations['webhooks.list'].input,
		output: operations['webhooks.list'].output,
	},
	'webhooks.create': {
		input: operations['webhooks.create'].input,
		output: operations['webhooks.create'].output,
	},
	'webhooks.delete': {
		input: operations['webhooks.delete'].input,
		output: operations['webhooks.delete'].output,
	},
	'webhooks.sample': {
		input: operations['webhooks.sample'].input,
		output: operations['webhooks.sample'].output,
	},
	'transcripts.get': {
		input: operations['transcripts.get'].input,
		output: operations['transcripts.get'].output,
	},
	'summaries.get': {
		input: operations['summaries.get'].input,
		output: operations['summaries.get'].output,
	},
	'triggers.list': {
		input: operations['triggers.list'].input,
		output: operations['triggers.list'].output,
	},
	'triggers.listMatches': {
		input: operations['triggers.listMatches'].input,
		output: operations['triggers.listMatches'].output,
	},
	'users.list': {
		input: operations['users.list'].input,
		output: operations['users.list'].output,
	},
	'activities.list': {
		input: operations['activities.list'].input,
		output: operations['activities.list'].output,
	},
	'actionItems.get': {
		input: operations['actionItems.get'].input,
		output: operations['actionItems.get'].output,
	},
	'questions.list': {
		input: operations['questions.list'].input,
		output: operations['questions.list'].output,
	},
	'listens.list': {
		input: operations['listens.list'].input,
		output: operations['listens.list'].output,
	},
	'callScoring.list': {
		input: operations['callScoring.list'].input,
		output: operations['callScoring.list'].output,
	},
	'comments.list': {
		input: operations['comments.list'].input,
		output: operations['comments.list'].output,
	},
	'coaching.list': {
		input: operations['coaching.list'].input,
		output: operations['coaching.list'].output,
	},
	'activities.upload': {
		input: operations['activities.upload'].input,
		output: operations['activities.upload'].output,
	},
	'activities.get': {
		input: operations['activities.get'].input,
		output: operations['activities.get'].output,
	},
	'activities.import': {
		input: operations['activities.import'].input,
		output: operations['activities.import'].output,
	},
	'scorecards.get': {
		input: operations['scorecards.get'].input,
		output: operations['scorecards.get'].output,
	},
	'scorecards.list': {
		input: operations['scorecards.list'].input,
		output: operations['scorecards.list'].output,
	},
	'reports.list': {
		input: operations['reports.list'].input,
		output: operations['reports.list'].output,
	},
	'reports.get': {
		input: operations['reports.get'].input,
		output: operations['reports.get'].output,
	},
	'reports.getStatus': {
		input: operations['reports.getStatus'].input,
		output: operations['reports.getStatus'].output,
	},
	'reports.download': {
		input: operations['reports.download'].input,
		output: operations['reports.download'].output,
	},
	'activities.downloadTrack': {
		input: operations['activities.downloadTrack'].input,
		output: operations['activities.downloadTrack'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'organizations.get': {
		riskLevel: 'read',
		description: 'Return the current authenticated Organization',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List the webhooks registered for your team',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'No webhook is sent about a private conversation, whatever the trigger.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a webhook',
	},
	'webhooks.sample': {
		riskLevel: 'read',
		description:
			"Built from your organization's most recent public conversation; a private one is never used.",
	},
	'transcripts.get': {
		riskLevel: 'read',
		description: 'Get transcription segments for a given activity.',
	},
	'summaries.get': {
		riskLevel: 'read',
		description:
			'Gets summary data based on activityId. In the `text` format an ampersand surrounded by spaces is returned as the word "and", so that consumers which HTML-escape the text before displaying it do not show "&amp;". Ampersands inside abbreviations such as "R&D" are returned unchanged.',
	},
	'triggers.list': {
		riskLevel: 'read',
		description:
			'Gets topic triggers data based on team. Team is taken from authentication.',
	},
	'triggers.listMatches': {
		riskLevel: 'read',
		description: 'Gets topic triggers data based on activity.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Gets users data based on team. Responses are cached for up to one hour — very recent user or team changes may take up to an hour to appear. Team is taken from authentication.',
	},
	'activities.list': {
		riskLevel: 'read',
		description:
			'Get activities data based on filters. Returns only completed and processed activities. All date-time values are UTC. Time range shall be less than six months. You must provide either from & to date range or updated date range. updatedFrom default to current time if not provided.',
	},
	'actionItems.get': {
		riskLevel: 'read',
		description: 'Get action items for a given activity.',
	},
	'questions.list': {
		riskLevel: 'read',
		description: 'Gets questions based on activityId.',
	},
	'listens.list': {
		riskLevel: 'read',
		description: 'Gets listened activities data.',
	},
	'callScoring.list': {
		riskLevel: 'read',
		description: 'Gets automated call scoring data.',
	},
	'comments.list': { riskLevel: 'read', description: 'Gets comment data.' },
	'coaching.list': {
		riskLevel: 'read',
		description: 'Gets coaching feedback bulk data.',
	},
	'activities.upload': {
		riskLevel: 'destructive',
		description:
			'Upload an audio or video file for a conversation. The plugin accepts files up to 25 MiB. Jiminny may analyze the recording and notify the host.',
	},
	'activities.get': {
		riskLevel: 'read',
		description:
			'Same representation as one item of /getActivities (fixed include set — tracks, comments, coaching feedback, notes, participants, stats, topic triggers, CRM data).',
	},
	'activities.import': {
		riskLevel: 'destructive',
		description:
			'Unlike /uploadActivity this takes no file — the recording is fetched from a publicly reachable recordingUrl. Full analysis is always skipped for this variant. Idempotent on externalId — re-sending the same externalId for the same host returns the existing activityId with HTTP 200 (whereas /uploadActivity rejects externalId reuse with a 422).',
	},
	'scorecards.get': {
		riskLevel: 'read',
		description: 'Return the AI scorecards for one activity',
	},
	'scorecards.list': {
		riskLevel: 'read',
		description:
			'Filtered by the date the scoring was completed (`created_at`), not the call date. `fromDate` and `toDate` are both required.',
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			'Only reports shared with at least one TEAM are exposed — reports shared solely with individual team members, or not shared at all, are never returned. Each item includes the latest generation result. Report results can include private conversations visible to the report creator.',
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			'Returns 404 for reports outside your organization, soft-deleted reports, or reports not shared with any team. Report results can include private conversations visible to the report creator.',
	},
	'reports.getStatus': {
		riskLevel: 'read',
		description:
			"Return the generation status of a report's latest result (poll endpoint)",
	},
	'reports.download': {
		riskLevel: 'read',
		description:
			'Download the requested report artifact as a file. The report can include private conversations available to its creator.',
	},
	'activities.downloadTrack': {
		riskLevel: 'read',
		description:
			'Download one recorded media track using its activity and track IDs. The file must fit within 25 MiB.',
	},
} as const;
