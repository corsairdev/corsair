// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'users.getCurrent': define(
		'GET',
		'/me',
		{},
		z.looseObject({
			accounts: z.array(z.unknown()).nullish(),
			email: z.string().nullish(),
			lastModified: z.string().nullish(),
			name: z.string().nullish(),
			_id: z.string().nullish(),
			createdAt: z.string().nullish(),
		}),
		{},
	),
	'accounts.list': define(
		'GET',
		'/accounts',
		{},
		z.array(
			z.looseObject({
				_id: z.string().nullish(),
				createdAt: z.string().nullish(),
				title: z.string().nullish(),
				isShopify: z.boolean().nullish(),
				plan: z
					.looseObject({
						label: z.string().nullish(),
						id: z.string().nullish(),
						key: z.string().nullish(),
						price: z.number().nullish(),
						submissionLimit: z.number().nullish(),
						accountLimit: z.number().nullish(),
						forceBranding: z.boolean().nullish(),
						emailLimit: z.number().nullish(),
						smsLimit: z.number().nullish(),
						syntheticSubmissionLimit: z.number().nullish(),
						manualInsightsLimit: z.number().nullish(),
						allowApiAccess: z.boolean().nullish(),
					})
					.nullish(),
				owner: z.string().nullish(),
				admin: z.array(z.string()).nullish(),
				polls: z.array(z.string()).nullish(),
				lastModified: z.string().nullish(),
				submissionCount: z.number().nullish(),
				surveyResponseCount: z.number().nullish(),
				totalSurveyResponseCount: z.number().nullish(),
				emailCampaignCount: z.number().nullish(),
				smsCount: z.number().nullish(),
				responseCount: z.number().nullish(),
				participantCount: z.number().nullish(),
				emailCount: z.number().nullish(),
				voteCount: z.number().nullish(),
				isSynthetic: z.boolean().nullish(),
			}),
		),
		{},
	),
	'accounts.get': define(
		'GET',
		'/account',
		{ accountId: z.string() },
		z.looseObject({
			_id: z.string().nullish(),
			createdAt: z.string().nullish(),
			title: z.string().nullish(),
			isShopify: z.boolean().nullish(),
			plan: z
				.looseObject({
					label: z.string().nullish(),
					id: z.string().nullish(),
					key: z.string().nullish(),
					price: z.number().nullish(),
					submissionLimit: z.number().nullish(),
					accountLimit: z.number().nullish(),
					forceBranding: z.boolean().nullish(),
					emailLimit: z.number().nullish(),
					smsLimit: z.number().nullish(),
					syntheticSubmissionLimit: z.number().nullish(),
					manualInsightsLimit: z.number().nullish(),
					allowApiAccess: z.boolean().nullish(),
				})
				.nullish(),
			owner: z.string().nullish(),
			admin: z.array(z.string()).nullish(),
			polls: z.array(z.string()).nullish(),
			lastModified: z.string().nullish(),
			submissionCount: z.number().nullish(),
			surveyResponseCount: z.number().nullish(),
			totalSurveyResponseCount: z.number().nullish(),
			emailCampaignCount: z.number().nullish(),
			smsCount: z.number().nullish(),
			responseCount: z.number().nullish(),
			participantCount: z.number().nullish(),
			emailCount: z.number().nullish(),
			voteCount: z.number().nullish(),
			isSynthetic: z.boolean().nullish(),
		}),
		{ query: ['accountId'] },
	),
	'surveys.list': define(
		'GET',
		'/polls',
		{ accountId: z.string() },
		z.array(
			z.looseObject({
				_id: z.string().nullish(),
				createdAt: z.string().nullish(),
				title: z.string().nullish(),
				status: z.string().nullish(),
				isVisible: z.boolean().nullish(),
				isArchived: z.boolean().nullish(),
				pageRules: z.array(z.string()).nullish(),
				accountId: z.string().nullish(),
				slides: z.array(z.string()).nullish(),
				lastModified: z.string().nullish(),
				renderCount: z.number().nullish(),
				presentationCount: z.number().nullish(),
				openCount: z.number().nullish(),
				engagementCount: z.number().nullish(),
				voteCount: z.number().nullish(),
				submissionCount: z.number().nullish(),
				surveyResponseCount: z.number().nullish(),
				participantCount: z.number().nullish(),
				responseCount: z.number().nullish(),
				completeCount: z.number().nullish(),
				closeCount: z.number().nullish(),
				emailCount: z.number().nullish(),
				outboundEmailCount: z.number().nullish(),
				isSynthetic: z.boolean().nullish(),
			}),
		),
		{ query: ['accountId'] },
	),
	'surveys.get': define(
		'GET',
		'/poll',
		{ pollId: z.string() },
		z.looseObject({
			_id: z.string().nullish(),
			createdAt: z.string().nullish(),
			createdVia: z.string().nullish(),
			title: z.string().nullish(),
			status: z.string().nullish(),
			isVisible: z.boolean().nullish(),
			isArchived: z.boolean().nullish(),
			pageRules: z.array(z.string()).nullish(),
			accountId: z.string().nullish(),
			slides: z.array(z.string()).nullish(),
			lastModified: z.string().nullish(),
			renderCount: z.number().nullish(),
			presentationCount: z.number().nullish(),
			openCount: z.number().nullish(),
			engagementCount: z.number().nullish(),
			voteCount: z.number().nullish(),
			submissionCount: z.number().nullish(),
			surveyResponseCount: z.number().nullish(),
			participantCount: z.number().nullish(),
			responseCount: z.number().nullish(),
			completeCount: z.number().nullish(),
			closeCount: z.number().nullish(),
			emailCount: z.number().nullish(),
			outboundEmailCount: z.number().nullish(),
			isSynthetic: z.boolean().nullish(),
		}),
		{ query: ['pollId'] },
	),
	'surveys.create': define(
		'POST',
		'/poll',
		{
			body: z.strictObject({
				accountId: z.string().min(1),
				title: z.string(),
				dryRun: z.boolean().optional(),
				isSynthetic: z.boolean().optional(),
				pageRules: z.array(z.string()).optional(),
				pageExcludeRules: z.array(z.string()).optional(),
				settings: z.record(z.string(), z.json()).optional(),
				displaySettings: z.record(z.string(), z.json()).optional(),
				emailDisplaySettings: z.record(z.string(), z.json()).optional(),
				smsDisplaySettings: z.record(z.string(), z.json()).optional(),
				pageDisplaySettings: z.record(z.string(), z.json()).optional(),
				visibilitySettings: z.record(z.string(), z.json()).optional(),
				targetingSettings: z.record(z.string(), z.json()).optional(),
				schedule: z.record(z.string(), z.json()).optional(),
				languageSettings: z.record(z.string(), z.json()).optional(),
			}),
		},
		z.looseObject({
			_id: z.string().nullish(),
			createdAt: z.string().nullish(),
			createdVia: z.string().nullish(),
			title: z.string().nullish(),
			status: z.string().nullish(),
			isVisible: z.boolean().nullish(),
			isArchived: z.boolean().nullish(),
			pageRules: z.array(z.string()).nullish(),
			accountId: z.string().nullish(),
			slides: z.array(z.unknown()).nullish(),
			lastModified: z.unknown().nullish(),
			renderCount: z.number().nullish(),
			presentationCount: z.number().nullish(),
			openCount: z.number().nullish(),
			engagementCount: z.number().nullish(),
			voteCount: z.number().nullish(),
			submissionCount: z.number().nullish(),
			surveyResponseCount: z.number().nullish(),
			participantCount: z.number().nullish(),
			responseCount: z.number().nullish(),
			completeCount: z.number().nullish(),
			closeCount: z.number().nullish(),
			emailCount: z.number().nullish(),
			outboundEmailCount: z.number().nullish(),
			isSynthetic: z.boolean().nullish(),
		}),
		{ body: 'body' },
	),
	'questions.list': define(
		'GET',
		'/slides',
		{
			pollId: z.string(),
			createdAfter: z.string().optional(),
			createdBefore: z.string().optional(),
		},
		z.array(
			z.looseObject({
				_id: z.string().nullish(),
				createdAt: z.string().nullish(),
				title: z.string().nullish(),
				handle: z.string().nullish(),
				answers: z
					.array(
						z.looseObject({
							title: z.string().nullish(),
							handle: z.string().nullish(),
							votes: z.number().nullish(),
						}),
					)
					.nullish(),
				copy: z.string().nullish(),
				type: z.string().nullish(),
				optional: z.boolean().nullish(),
				pollId: z.string().nullish(),
				lastModified: z.string().nullish(),
				viewCount: z.number().nullish(),
				presentationCount: z.number().nullish(),
				engagementCount: z.number().nullish(),
			}),
		),
		{ query: ['pollId', 'createdAfter', 'createdBefore'] },
	),
	'questions.get': define(
		'GET',
		'/slide',
		{ slideId: z.string() },
		z.looseObject({
			_id: z.string().nullish(),
			createdAt: z.string().nullish(),
			title: z.string().nullish(),
			handle: z.string().nullish(),
			answers: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						handle: z.string().nullish(),
						votes: z.number().nullish(),
					}),
				)
				.nullish(),
			copy: z.string().nullish(),
			type: z.string().nullish(),
			optional: z.boolean().nullish(),
			pollId: z.string().nullish(),
			lastModified: z.string().nullish(),
			viewCount: z.number().nullish(),
			presentationCount: z.number().nullish(),
			engagementCount: z.number().nullish(),
		}),
		{ query: ['slideId'] },
	),
	'questions.create': define(
		'POST',
		'/slide',
		{
			body: z
				.strictObject({
					pollId: z.string().min(1).optional(),
					type: z.enum([
						'question',
						'checkbox',
						'dropdown',
						'autocomplete',
						'image-choice',
						'binary',
						'legal-consent',
						'inline-multiple-choice',
						'star-rating',
						'range',
						'satisfaction',
						'slider',
						'short-answer',
						'long-answer',
						'email-capture',
						'phone-capture',
						'date',
						'file-upload',
						'country',
						'rank',
						'form',
						'copy',
						'thank-you',
						'reward',
						'action',
						'matrix',
					]),
					dryRun: z.boolean().optional(),
					title: z.string().optional(),
					subtitle: z.string().optional(),
					copy: z.string().optional(),
					placeholder: z.string().optional(),
					answers: z
						.array(z.strictObject({ title: z.string().optional() }))
						.optional(),
					rows: z
						.array(z.strictObject({ title: z.string().optional() }))
						.optional(),
					actions: z
						.array(
							z.strictObject({
								title: z.string().optional(),
								color: z.string().optional(),
								icon: z.string().optional(),
								link: z.string().optional(),
							}),
						)
						.optional(),
					formInputs: z
						.array(
							z.strictObject({
								label: z.string().optional(),
								type: z
									.enum([
										'short-answer',
										'long-answer',
										'email-capture',
										'radio',
										'checkbox',
										'select',
										'inline-multiple-choice',
										'file-upload',
									])
									.optional(),
								optional: z.boolean().optional(),
								attached: z.boolean().optional(),
								options: z.array(z.string()).optional(),
							}),
						)
						.optional(),
					settings: z.record(z.string(), z.json()).optional(),
					logic: z.array(z.record(z.string(), z.json())).optional(),
					displayLogic: z.array(z.record(z.string(), z.json())).optional(),
					leftLabel: z.string().optional(),
					rightLabel: z.string().optional(),
					multi: z.boolean().optional(),
					rewardCode: z.string().optional(),
					rewardCodeType: z
						.enum(['static', 'dynamic', 'free-shipping'])
						.optional(),
					rewardBanner: z.string().optional(),
					customCTA: z.json().optional(),
					nextSlide: z.string().optional(),
					idx: z.int().optional(),
					responseLimit: z.int().min(1).optional(),
					responseLimitType: z
						.enum(['at-least', 'exactly', 'at-most'])
						.optional(),
					allowedFileTypes: z.array(z.string()).optional(),
				})
				.refine(
					(value) => value.dryRun === true || Boolean(value.pollId),
					'pollId is required unless dryRun is true.',
				),
		},
		z.looseObject({
			_id: z.string().nullish(),
			createdAt: z.string().nullish(),
			title: z.string().nullish(),
			handle: z.string().nullish(),
			answers: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						handle: z.string().nullish(),
					}),
				)
				.nullish(),
			copy: z.unknown().nullish(),
			type: z.string().nullish(),
			optional: z.boolean().nullish(),
			pollId: z.string().nullish(),
			lastModified: z.unknown().nullish(),
			viewCount: z.number().nullish(),
			presentationCount: z.number().nullish(),
			engagementCount: z.number().nullish(),
			responseCount: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'responses.list': define(
		'GET',
		'/responses',
		{
			startCursor: z.string().optional(),
			limit: z.int().min(1).max(5000).optional(),
			createdAfter: z.string().optional(),
			createdBefore: z.string().optional(),
			filter: z.enum(['fixed-choice', 'open-ended']).optional(),
			order: z.enum(['newest', 'oldest']).optional(),
			accountId: z.string().min(1).optional(),
			pollId: z.string().min(1).optional(),
			slideId: z.string().min(1).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						_id: z.string().nullish(),
						createdAt: z.string().nullish(),
						accountId: z.string().nullish(),
						pollId: z.string().nullish(),
						slideId: z.string().nullish(),
						participantId: z.string().nullish(),
						orderValue: z.number().nullish(),
						metadata: z
							.looseObject({
								'browser-language': z.string().nullish(),
								'original-referrer': z.string().nullish(),
								'landing-page': z.string().nullish(),
								url: z.string().nullish(),
								utm_source: z.string().nullish(),
								utm_medium: z.string().nullish(),
								utm_campaign: z.string().nullish(),
								utm_content: z.string().nullish(),
								utm_term: z.string().nullish(),
								ad_id: z.string().nullish(),
								campaign_id: z.string().nullish(),
							})
							.nullish(),
						response: z.string().nullish(),
						answers: z
							.array(
								z.looseObject({
									handle: z.unknown().nullish(),
									title: z.unknown().nullish(),
								}),
							)
							.nullish(),
						userAgent: z.string().nullish(),
						valueType: z.string().nullish(),
					}),
				)
				.nullish(),
			hasNextPage: z.boolean().nullish(),
			endCursor: z.string().nullish(),
		}),
		{
			query: [
				'startCursor',
				'limit',
				'createdAfter',
				'createdBefore',
				'filter',
				'order',
				'accountId',
				'pollId',
				'slideId',
			],
			scope: true,
		},
	),
	'participants.list': define(
		'GET',
		'/participants',
		{
			startCursor: z.string().optional(),
			limit: z.string().optional(),
			createdAfter: z.string().optional(),
			createdBefore: z.string().optional(),
			accountId: z.string().min(1).optional(),
			pollId: z.string().min(1).optional(),
			slideId: z.string().min(1).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						_id: z.string().nullish(),
						createdAt: z.string().nullish(),
						customId: z.boolean().nullish(),
						id: z.string().nullish(),
						ipAddress: z.string().nullish(),
						ipDetails: z
							.looseObject({
								ip: z.string().nullish(),
								continent_code: z.string().nullish(),
								continent_name: z.string().nullish(),
								country_code: z.string().nullish(),
								country_name: z.string().nullish(),
								region_code: z.string().nullish(),
								region_name: z.string().nullish(),
								city: z.string().nullish(),
								zip: z.string().nullish(),
								latitude: z.string().nullish(),
								longitude: z.string().nullish(),
							})
							.nullish(),
						polls: z.array(z.string()).nullish(),
						responses: z
							.array(
								z.looseObject({
									response: z.unknown().nullish(),
									pollId: z.unknown().nullish(),
									slideId: z.unknown().nullish(),
								}),
							)
							.nullish(),
						slides: z.array(z.string()).nullish(),
						trackedEmails: z.array(z.unknown()).nullish(),
						updatedAt: z.string().nullish(),
						userAgent: z.string().nullish(),
					}),
				)
				.nullish(),
			hasNextPage: z.boolean().nullish(),
			endCursor: z.string().nullish(),
		}),
		{
			query: [
				'startCursor',
				'limit',
				'createdAfter',
				'createdBefore',
				'accountId',
				'pollId',
				'slideId',
			],
			scope: true,
		},
	),
	'emails.list': define(
		'GET',
		'/emails',
		{
			startCursor: z.string().optional(),
			limit: z.string().optional(),
			createdAfter: z.string().optional(),
			createdBefore: z.string().optional(),
			accountId: z.string().min(1).optional(),
			pollId: z.string().min(1).optional(),
			slideId: z.string().min(1).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						_id: z.string().nullish(),
						createdAt: z.string().nullish(),
						email: z.string().nullish(),
						pollId: z.string().nullish(),
						slideId: z.string().nullish(),
						accountId: z.string().nullish(),
						participantId: z.string().nullish(),
					}),
				)
				.nullish(),
			hasNextPage: z.boolean().nullish(),
			endCursor: z.string().nullish(),
		}),
		{
			query: [
				'startCursor',
				'limit',
				'createdAfter',
				'createdBefore',
				'accountId',
				'pollId',
				'slideId',
			],
			scope: true,
		},
	),
	'insights.list': define(
		'GET',
		'/insights',
		{
			startCursor: z.string().optional(),
			limit: z.string().optional(),
			accountId: z.string().min(1).optional(),
			pollId: z.string().min(1).optional(),
			slideId: z.string().min(1).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						_id: z.string().nullish(),
						slideId: z.string().nullish(),
						content: z.unknown().nullish(),
						items: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									title: z.unknown().nullish(),
									description: z.unknown().nullish(),
								}),
							)
							.nullish(),
						accountId: z.string().nullish(),
						pollId: z.string().nullish(),
					}),
				)
				.nullish(),
			hasNextPage: z.boolean().nullish(),
			endCursor: z.string().nullish(),
		}),
		{
			query: ['startCursor', 'limit', 'accountId', 'pollId', 'slideId'],
			scope: true,
		},
	),
	'surveys.update': define(
		'POST',
		'/poll/update',
		{
			body: z.strictObject({
				pollId: z.string().min(1),
				title: z.string().optional(),
				isVisible: z.boolean().optional(),
				isArchived: z.boolean().optional(),
				pageRules: z.array(z.string()).optional(),
				pageExcludeRules: z.array(z.string()).optional(),
				settings: z.record(z.string(), z.json()).optional(),
				displaySettings: z.record(z.string(), z.json()).optional(),
				emailDisplaySettings: z.record(z.string(), z.json()).optional(),
				smsDisplaySettings: z.record(z.string(), z.json()).optional(),
				pageDisplaySettings: z.record(z.string(), z.json()).optional(),
				visibilitySettings: z.record(z.string(), z.json()).optional(),
				targetingSettings: z.record(z.string(), z.json()).optional(),
				schedule: z.record(z.string(), z.json()).optional(),
				languageSettings: z.record(z.string(), z.json()).optional(),
			}),
		},
		z.looseObject({
			_id: z.string().nullish(),
			createdAt: z.string().nullish(),
			title: z.string().nullish(),
			status: z.string().nullish(),
			isVisible: z.boolean().nullish(),
			isArchived: z.boolean().nullish(),
			pageRules: z.array(z.unknown()).nullish(),
			accountId: z.string().nullish(),
			slides: z.array(z.string()).nullish(),
			lastModified: z.string().nullish(),
			renderCount: z.number().nullish(),
			presentationCount: z.number().nullish(),
			openCount: z.number().nullish(),
			engagementCount: z.number().nullish(),
			voteCount: z.number().nullish(),
			submissionCount: z.number().nullish(),
			surveyResponseCount: z.number().nullish(),
			participantCount: z.number().nullish(),
			responseCount: z.number().nullish(),
			completeCount: z.number().nullish(),
			closeCount: z.number().nullish(),
			emailCount: z.number().nullish(),
			outboundEmailCount: z.number().nullish(),
			isSynthetic: z.boolean().nullish(),
		}),
		{ body: 'body' },
	),
	'questions.update': define(
		'POST',
		'/slide/update',
		{
			body: z.strictObject({
				slideId: z.string().min(1),
				pollId: z.string().min(1).optional(),
				type: z
					.union([
						z.enum([
							'question',
							'checkbox',
							'dropdown',
							'autocomplete',
							'image-choice',
							'binary',
							'legal-consent',
							'inline-multiple-choice',
							'star-rating',
							'range',
							'satisfaction',
							'slider',
							'short-answer',
							'long-answer',
							'email-capture',
							'phone-capture',
							'date',
							'file-upload',
							'country',
							'rank',
							'form',
							'copy',
							'thank-you',
							'reward',
							'action',
							'matrix',
						]),
						z.literal(-1),
					])
					.optional(),
				title: z.union([z.string(), z.literal(-1)]).optional(),
				subtitle: z.union([z.string(), z.literal(-1)]).optional(),
				copy: z.union([z.string(), z.literal(-1)]).optional(),
				placeholder: z.union([z.string(), z.literal(-1)]).optional(),
				answers: z
					.union([
						z.array(z.strictObject({ title: z.string().optional() })),
						z.literal(-1),
					])
					.optional(),
				rows: z
					.union([
						z.array(z.strictObject({ title: z.string().optional() })),
						z.literal(-1),
					])
					.optional(),
				actions: z
					.union([
						z.array(
							z.strictObject({
								title: z.string().optional(),
								color: z.string().optional(),
								icon: z.string().optional(),
								link: z.string().optional(),
							}),
						),
						z.literal(-1),
					])
					.optional(),
				formInputs: z
					.union([
						z.array(
							z.strictObject({
								label: z.string().optional(),
								type: z.string().optional(),
								optional: z.boolean().optional(),
								attached: z.boolean().optional(),
								options: z.array(z.string()).optional(),
							}),
						),
						z.literal(-1),
					])
					.optional(),
				settings: z
					.union([z.record(z.string(), z.json()), z.literal(-1)])
					.optional(),
				logic: z
					.union([z.array(z.record(z.string(), z.json())), z.literal(-1)])
					.optional(),
				displayLogic: z
					.union([z.array(z.record(z.string(), z.json())), z.literal(-1)])
					.optional(),
				leftLabel: z.union([z.string(), z.literal(-1)]).optional(),
				rightLabel: z.union([z.string(), z.literal(-1)]).optional(),
				multi: z.union([z.boolean(), z.literal(-1)]).optional(),
				rewardCode: z.union([z.string(), z.literal(-1)]).optional(),
				rewardCodeType: z
					.union([
						z.enum(['static', 'dynamic', 'free-shipping']),
						z.literal(-1),
					])
					.optional(),
				rewardBanner: z.union([z.string(), z.literal(-1)]).optional(),
				customCTA: z.union([z.json(), z.literal(-1)]).optional(),
				nextSlide: z.union([z.string(), z.literal(-1)]).optional(),
				responseLimit: z.union([z.int().min(1), z.literal(-1)]).optional(),
				responseLimitType: z
					.union([z.enum(['at-least', 'exactly', 'at-most']), z.literal(-1)])
					.optional(),
				allowedFileTypes: z
					.union([z.array(z.string()), z.literal(-1)])
					.optional(),
			}),
		},
		z.looseObject({
			_id: z.string().nullish(),
			createdAt: z.string().nullish(),
			title: z.string().nullish(),
			handle: z.string().nullish(),
			answers: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						handle: z.string().nullish(),
						votes: z.number().nullish(),
					}),
				)
				.nullish(),
			copy: z.unknown().nullish(),
			type: z.string().nullish(),
			optional: z.boolean().nullish(),
			pollId: z.string().nullish(),
			lastModified: z.string().nullish(),
			viewCount: z.number().nullish(),
			presentationCount: z.number().nullish(),
			engagementCount: z.number().nullish(),
			responseCount: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'surveys.commitDraft': define(
		'POST',
		'/commit',
		{
			body: z.strictObject({
				type: z.enum(['poll', 'slide']),
				data: z.record(z.string(), z.json()),
				idx: z.int().optional(),
			}),
		},
		z.looseObject({ _id: z.string().nullish(), title: z.string().nullish() }),
		{ body: 'body' },
	),
	'research.cancel': define(
		'POST',
		'/research/cancel',
		{ body: z.strictObject({ pollId: z.string().min(1) }) },
		z.looseObject({
			status: z.string().nullish(),
			pollId: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'research.duplicateSurvey': define(
		'POST',
		'/research/duplicate',
		{
			body: z.strictObject({
				pollId: z.string().min(1),
				title: z.string().optional(),
			}),
		},
		z.looseObject({
			_id: z.string().nullish(),
			title: z.string().nullish(),
			accountId: z.string().nullish(),
			slides: z.array(z.unknown()).nullish(),
		}),
		{ body: 'body' },
	),
	'research.start': define(
		'POST',
		'/research/start',
		{
			body: z.strictObject({
				pollId: z.string().min(1),
				profiles: z.array(
					z.strictObject({
						name: z.string(),
						percentage: z.number(),
						attributes: z.record(z.string(), z.json()),
					}),
				),
				completionCount: z.int().min(1).max(500),
				goalDescription: z.string().optional(),
				businessDescription: z.string().optional(),
				language: z.string().optional(),
				languageName: z.string().optional(),
			}),
		},
		z.looseObject({
			status: z.string().nullish(),
			pollId: z.string().nullish(),
			completionCount: z.number().nullish(),
			completedCount: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'research.getStatus': define(
		'GET',
		'/research/status',
		{ pollId: z.string() },
		z.looseObject({
			status: z.string().nullish(),
			completionCount: z.number().nullish(),
			completedCount: z.number().nullish(),
			startedAt: z.string().nullish(),
			completedAt: z.unknown().nullish(),
			reason: z.unknown().nullish(),
			error: z.unknown().nullish(),
		}),
		{ query: ['pollId'] },
	),
	'invitations.sendEmail': define(
		'POST',
		'/send-email',
		{
			body: z.strictObject({
				pollId: z.string().min(1),
				recipients: z.union([z.string(), z.array(z.string())]),
				emailDisplaySettings: z.record(z.string(), z.json()).optional(),
			}),
		},
		z.looseObject({
			success: z.boolean().nullish(),
			sent: z.number().nullish(),
			skipped: z.array(z.string()).nullish(),
		}),
		{ body: 'body' },
	),
	'invitations.sendSms': define(
		'POST',
		'/send-sms',
		{
			body: z.strictObject({
				pollId: z.string().min(1),
				recipients: z.union([z.string(), z.array(z.string())]),
				message: z.string().optional(),
			}),
		},
		z.looseObject({ success: z.boolean().nullish() }),
		{ body: 'body' },
	),
	'invitations.createLink': define(
		'POST',
		'/generate-survey-link',
		{
			body: z.strictObject({
				pollId: z.string().min(1),
				metadata: z.record(z.string(), z.json()).optional(),
				expiresAt: z.iso.datetime({ offset: true }).optional(),
			}),
		},
		z.looseObject({
			url: z.string().nullish(),
			activityId: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'translations.get': define(
		'GET',
		'/poll/translations',
		{ pollId: z.string(), language: z.string().optional() },
		z.looseObject({
			pollId: z.string().nullish(),
			title: z.string().nullish(),
			languages: z
				.array(
					z.looseObject({
						language: z.string().nullish(),
						slides: z.number().nullish(),
						ctas: z.number().nullish(),
					}),
				)
				.nullish(),
			defaultCtaOverrides: z.number().nullish(),
			translatableCtaKeys: z.array(z.string()).nullish(),
			source: z
				.array(
					z.looseObject({
						_id: z.string().nullish(),
						type: z.string().nullish(),
						handle: z.string().nullish(),
						title: z.string().nullish(),
						answers: z
							.array(
								z.looseObject({
									handle: z.unknown().nullish(),
									title: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			language: z.string().nullish(),
			translations: z
				.looseObject({
					slide1: z
						.looseObject({
							title: z.string().nullish(),
							answers: z
								.looseObject({ 'google-search': z.string().nullish() })
								.nullish(),
						})
						.nullish(),
					submit: z.string().nullish(),
				})
				.nullish(),
		}),
		{ query: ['pollId', 'language'] },
	),
	'translations.update': define(
		'POST',
		'/poll/translations/update',
		{
			body: z.strictObject({
				pollId: z.string().min(1),
				language: z.string(),
				translations: z.record(z.string(), z.json()).optional(),
				replace: z.boolean().optional(),
				remove: z.boolean().optional(),
			}),
		},
		z.looseObject({
			pollId: z.string().nullish(),
			language: z.string().nullish(),
			slidesTranslated: z.number().nullish(),
			ctaKeysTranslated: z.number().nullish(),
			languages: z
				.array(
					z.looseObject({
						language: z.string().nullish(),
						slides: z.number().nullish(),
						ctas: z.number().nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: 'body' },
	),
	'automations.get': define(
		'GET',
		'/poll/action-logic',
		{ pollId: z.string().min(1) },
		z.looseObject({
			data: z
				.looseObject({
					actionLogic: z
						.array(
							z.looseObject({
								rules: z.array(z.unknown()).nullish(),
								actions: z.array(z.unknown()).nullish(),
							}),
						)
						.nullish(),
					availableActions: z
						.array(
							z.looseObject({
								value: z.string().nullish(),
								title: z.string().nullish(),
								valueType: z.string().nullish(),
								valueDescription: z.string().nullish(),
							}),
						)
						.nullish(),
					unavailableActions: z
						.array(
							z.looseObject({
								value: z.string().nullish(),
								title: z.string().nullish(),
								integration: z.string().nullish(),
							}),
						)
						.nullish(),
					surveyRules: z
						.array(
							z.looseObject({
								value: z.string().nullish(),
								title: z.string().nullish(),
								description: z.string().nullish(),
							}),
						)
						.nullish(),
					slides: z
						.array(
							z.looseObject({
								_id: z.string().nullish(),
								title: z.string().nullish(),
								type: z.string().nullish(),
								operators: z.array(z.unknown()).nullish(),
								answers: z.array(z.unknown()).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		{ query: ['pollId'] },
	),
	'automations.replace': define(
		'POST',
		'/poll/action-logic',
		{
			body: z.strictObject({
				pollId: z.string().min(1),
				actionLogic: z.array(
					z.strictObject({
						rules: z.array(
							z.strictObject({
								ruleSlideId: z.string(),
								rule: z.string(),
								ruleValue: z.string().optional(),
							}),
						),
						actions: z.array(
							z.strictObject({
								action: z.string(),
								actionValue: z.json().optional(),
							}),
						),
					}),
				),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					actionLogic: z
						.array(
							z.looseObject({
								rules: z.array(z.unknown()).nullish(),
								actions: z.array(z.unknown()).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'questions.reorder': define(
		'POST',
		'/poll/slides/reorder',
		{
			body: z.strictObject({
				pollId: z.string().min(1),
				slideIds: z.array(z.string()),
			}),
		},
		z.looseObject({
			data: z.looseObject({ slides: z.array(z.string()).nullish() }).nullish(),
		}),
		{ body: 'body' },
	),
	'webhookSubscriptions.list': define(
		'GET',
		'/webhooks',
		{ pollId: z.string().min(1) },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						pollId: z.string().nullish(),
						endpoint: z.string().nullish(),
						notificationRules: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['pollId'] },
	),
	'webhookSubscriptions.create': define(
		'POST',
		'/webhooks',
		{
			body: z.strictObject({
				pollId: z.string().min(1),
				endpoint: z.url({ protocol: /^https$/ }),
				notificationRules: z.enum(['always', 'strict']).optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					key: z.string().nullish(),
					pollId: z.string().nullish(),
					endpoint: z.string().nullish(),
					notificationRules: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'webhookSubscriptions.delete': define(
		'DELETE',
		'/webhooks',
		{
			body: z.strictObject({
				pollId: z.string().min(1),
				key: z.string().min(1),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					deleted: z.string().nullish(),
					webhooks: z.array(z.unknown()).nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'analytics.getDevices': define(
		'GET',
		'/poll/devices',
		{
			accountId: z.string().optional(),
			pollId: z.string().optional(),
			slideId: z.string().optional(),
		},
		z.looseObject({
			totalParticipants: z.number().nullish(),
			deviceTypes: z
				.array(
					z.looseObject({
						value: z.string().nullish(),
						participants: z.number().nullish(),
						percentage: z.number().nullish(),
					}),
				)
				.nullish(),
			browsers: z.array(z.unknown()).nullish(),
			operatingSystems: z.array(z.unknown()).nullish(),
			truncated: z.boolean().nullish(),
			distinctUserAgentLimit: z.number().nullish(),
		}),
		{ query: ['accountId', 'pollId', 'slideId'] },
	),
	'analytics.getLocations': define(
		'GET',
		'/poll/locations',
		{
			accountId: z.string().optional(),
			pollId: z.string().optional(),
			slideId: z.string().optional(),
		},
		z.looseObject({
			totalParticipants: z.number().nullish(),
			countries: z
				.array(
					z.looseObject({
						value: z.string().nullish(),
						participants: z.number().nullish(),
						percentage: z.number().nullish(),
					}),
				)
				.nullish(),
			regions: z.array(z.unknown()).nullish(),
			cities: z.array(z.unknown()).nullish(),
			limit: z.number().nullish(),
			truncated: z
				.looseObject({
					countries: z.boolean().nullish(),
					regions: z.boolean().nullish(),
					cities: z.boolean().nullish(),
				})
				.nullish(),
		}),
		{ query: ['accountId', 'pollId', 'slideId'] },
	),
	'analytics.getMetadata': define(
		'GET',
		'/poll/metadata',
		{
			accountId: z.string().optional(),
			pollId: z.string().optional(),
			slideId: z.string().optional(),
			key: z.string().optional(),
			createdAfter: z.string().optional(),
			createdBefore: z.string().optional(),
		},
		z.looseObject({
			key: z.string().nullish(),
			values: z
				.array(
					z.looseObject({
						value: z.string().nullish(),
						responses: z.number().nullish(),
						answers: z
							.array(
								z.looseObject({
									answer: z.unknown().nullish(),
									count: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			truncated: z.boolean().nullish(),
			limit: z.number().nullish(),
		}),
		{
			query: [
				'accountId',
				'pollId',
				'slideId',
				'key',
				'createdAfter',
				'createdBefore',
			],
		},
	),
	'analytics.getTrends': define(
		'GET',
		'/poll/trends',
		{
			accountId: z.string().optional(),
			pollId: z.string().optional(),
			slideId: z.string().optional(),
			createdAfter: z.string().optional(),
			createdBefore: z.string().optional(),
			timezoneOffset: z.string().optional(),
		},
		z.looseObject({
			pollId: z.string().nullish(),
			unit: z.string().nullish(),
			trends: z
				.array(
					z.looseObject({
						day: z.string().nullish(),
						count: z.number().nullish(),
					}),
				)
				.nullish(),
		}),
		{
			query: [
				'accountId',
				'pollId',
				'slideId',
				'createdAfter',
				'createdBefore',
				'timezoneOffset',
			],
		},
	),
	'analytics.getAttribution': define(
		'GET',
		'/poll/attribution',
		{
			accountId: z.string().optional(),
			slideId: z.string(),
			createdAfter: z.string().optional(),
			createdBefore: z.string().optional(),
			granularity: z.enum(['day', 'week', 'month']).optional(),
			groupBy: z
				.enum([
					'attribution_channel',
					'attribution_source',
					'source',
					'utm_source',
					'utm_medium',
					'utm_campaign',
					'original-referrer',
					'landing-page',
					'sourceType',
					'utm_content',
					'utm_term',
					'campaign_name',
					'adset_name',
					'ad_name',
					'placement',
					'site_source_name',
					'gad_source',
					'utm_source_platform',
					'utm_creative_format',
					'utm_marketing_tactic',
					'landingPage',
					'referrerUrl',
					'shopify_order_discount_codes',
				])
				.optional(),
			timezoneOffset: z.string().optional(),
		},
		z.looseObject({
			slideId: z.string().nullish(),
			question: z.string().nullish(),
			granularity: z.string().nullish(),
			window: z
				.looseObject({
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
				})
				.nullish(),
			previousWindow: z
				.looseObject({
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
				})
				.nullish(),
			currency: z.string().nullish(),
			presentations: z.number().nullish(),
			previousPresentations: z.number().nullish(),
			responseRate: z.number().nullish(),
			previousResponseRate: z.number().nullish(),
			projectionBlocker: z.unknown().nullish(),
			totals: z
				.looseObject({
					count: z.number().nullish(),
					revenue: z.number().nullish(),
					orders: z.number().nullish(),
					aov: z.number().nullish(),
					projected: z
						.looseObject({
							count: z.number().nullish(),
							revenue: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			previousTotals: z
				.looseObject({
					count: z.number().nullish(),
					revenue: z.number().nullish(),
					orders: z.number().nullish(),
					aov: z.number().nullish(),
				})
				.nullish(),
			byAnswer: z
				.array(
					z.looseObject({
						handle: z.string().nullish(),
						title: z.string().nullish(),
						count: z.number().nullish(),
						share: z.number().nullish(),
						revenue: z.number().nullish(),
						revenueShare: z.number().nullish(),
						orders: z.number().nullish(),
						aov: z.number().nullish(),
						previous: z
							.looseObject({
								count: z.number().nullish(),
								revenue: z.number().nullish(),
								orders: z.number().nullish(),
								aov: z.number().nullish(),
								share: z.number().nullish(),
							})
							.nullish(),
						change: z
							.looseObject({
								count: z.number().nullish(),
								revenue: z.number().nullish(),
								aov: z.number().nullish(),
								share: z.number().nullish(),
							})
							.nullish(),
						projected: z
							.looseObject({
								count: z.number().nullish(),
								revenue: z.number().nullish(),
								previous: z
									.looseObject({
										count: z.unknown().nullish(),
										revenue: z.unknown().nullish(),
									})
									.nullish(),
								change: z
									.looseObject({
										count: z.unknown().nullish(),
										revenue: z.unknown().nullish(),
									})
									.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			byPeriod: z
				.array(
					z.looseObject({
						period: z.string().nullish(),
						count: z.number().nullish(),
						revenue: z.number().nullish(),
						orders: z.number().nullish(),
						aov: z.number().nullish(),
						answers: z
							.array(
								z.looseObject({
									handle: z.unknown().nullish(),
									title: z.unknown().nullish(),
									count: z.unknown().nullish(),
									revenue: z.unknown().nullish(),
									orders: z.unknown().nullish(),
									aov: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			groupBy: z.string().nullish(),
			groupByOptions: z.array(z.string()).nullish(),
			truncated: z.boolean().nullish(),
			filledAtRead: z.number().nullish(),
			unreadWriteIns: z.number().nullish(),
			limit: z.number().nullish(),
			bySource: z
				.array(
					z.looseObject({
						value: z.string().nullish(),
						raw: z.array(z.string()).nullish(),
						count: z.number().nullish(),
						share: z.number().nullish(),
						revenue: z.number().nullish(),
						revenueShare: z.number().nullish(),
						orders: z.number().nullish(),
						aov: z.number().nullish(),
						answers: z
							.array(
								z.looseObject({
									handle: z.unknown().nullish(),
									title: z.unknown().nullish(),
									count: z.unknown().nullish(),
									revenue: z.unknown().nullish(),
									orders: z.unknown().nullish(),
									aov: z.unknown().nullish(),
									share: z.unknown().nullish(),
								}),
							)
							.nullish(),
						projected: z
							.looseObject({
								count: z.number().nullish(),
								revenue: z.number().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			unattributed: z
				.looseObject({
					value: z.string().nullish(),
					count: z.number().nullish(),
					share: z.number().nullish(),
					revenue: z.number().nullish(),
					orders: z.number().nullish(),
					aov: z.number().nullish(),
				})
				.nullish(),
			notes: z.array(z.string()).nullish(),
		}),
		{
			query: [
				'accountId',
				'slideId',
				'createdAfter',
				'createdBefore',
				'granularity',
				'groupBy',
				'timezoneOffset',
			],
		},
	),
	'analytics.getPatterns': define(
		'GET',
		'/poll/patterns',
		{
			accountId: z.string().optional(),
			pollId: z.string().optional(),
			slideId: z.string().optional(),
			limit: z.int().min(1).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						_id: z.string().nullish(),
						pollId: z.string().nullish(),
						accountId: z.string().nullish(),
						slideId: z.string().nullish(),
						kind: z.string().nullish(),
						family: z.string().nullish(),
						source: z.string().nullish(),
						status: z.string().nullish(),
						headline: z.string().nullish(),
						meaning: z.string().nullish(),
						why: z.string().nullish(),
						action: z.string().nullish(),
						language: z.string().nullish(),
						finding: z
							.looseObject({
								kind: z.string().nullish(),
								segment: z.string().nullish(),
								segment_n: z.number().nullish(),
								outcome: z.string().nullish(),
								share_in_segment: z.number().nullish(),
								share_overall: z.number().nullish(),
								lift: z.number().nullish(),
								n: z.number().nullish(),
								effect: z.number().nullish(),
							})
							.nullish(),
						effect: z.number().nullish(),
						n: z.number().nullish(),
						lift: z.number().nullish(),
						fallback: z.boolean().nullish(),
						firstSeenAt: z.string().nullish(),
						lastSeenAt: z.string().nullish(),
						narratedAt: z.string().nullish(),
					}),
				)
				.nullish(),
			runs: z
				.array(
					z.looseObject({
						pollId: z.string().nullish(),
						accountId: z.string().nullish(),
						title: z.string().nullish(),
						lastRunAt: z.string().nullish(),
						lastStatus: z.string().nullish(),
						message: z.string().nullish(),
						windowN: z.number().nullish(),
						language: z.string().nullish(),
						counts: z
							.looseObject({
								total: z.number().nullish(),
								fresh: z.number().nullish(),
								moved: z.number().nullish(),
								stable: z.number().nullish(),
								reworded: z.number().nullish(),
								gone: z.number().nullish(),
								rejected: z.number().nullish(),
								fallback: z.number().nullish(),
							})
							.nullish(),
						narrated: z.number().nullish(),
					}),
				)
				.nullish(),
			limit: z.number().nullish(),
		}),
		{ query: ['accountId', 'pollId', 'slideId', 'limit'] },
	),
} as const;
export const endpoints = {
	users: {
		getCurrent: operations['users.getCurrent'].endpoint,
	},
	accounts: {
		list: operations['accounts.list'].endpoint,
		get: operations['accounts.get'].endpoint,
	},
	surveys: {
		list: operations['surveys.list'].endpoint,
		get: operations['surveys.get'].endpoint,
		create: operations['surveys.create'].endpoint,
		update: operations['surveys.update'].endpoint,
		commitDraft: operations['surveys.commitDraft'].endpoint,
	},
	questions: {
		list: operations['questions.list'].endpoint,
		get: operations['questions.get'].endpoint,
		create: operations['questions.create'].endpoint,
		update: operations['questions.update'].endpoint,
		reorder: operations['questions.reorder'].endpoint,
	},
	responses: {
		list: operations['responses.list'].endpoint,
	},
	participants: {
		list: operations['participants.list'].endpoint,
	},
	emails: {
		list: operations['emails.list'].endpoint,
	},
	insights: {
		list: operations['insights.list'].endpoint,
	},
	research: {
		cancel: operations['research.cancel'].endpoint,
		duplicateSurvey: operations['research.duplicateSurvey'].endpoint,
		start: operations['research.start'].endpoint,
		getStatus: operations['research.getStatus'].endpoint,
	},
	invitations: {
		sendEmail: operations['invitations.sendEmail'].endpoint,
		sendSms: operations['invitations.sendSms'].endpoint,
		createLink: operations['invitations.createLink'].endpoint,
	},
	translations: {
		get: operations['translations.get'].endpoint,
		update: operations['translations.update'].endpoint,
	},
	automations: {
		get: operations['automations.get'].endpoint,
		replace: operations['automations.replace'].endpoint,
	},
	webhookSubscriptions: {
		list: operations['webhookSubscriptions.list'].endpoint,
		create: operations['webhookSubscriptions.create'].endpoint,
		delete: operations['webhookSubscriptions.delete'].endpoint,
	},
	analytics: {
		getDevices: operations['analytics.getDevices'].endpoint,
		getLocations: operations['analytics.getLocations'].endpoint,
		getMetadata: operations['analytics.getMetadata'].endpoint,
		getTrends: operations['analytics.getTrends'].endpoint,
		getAttribution: operations['analytics.getAttribution'].endpoint,
		getPatterns: operations['analytics.getPatterns'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'users.getCurrent': {
		input: operations['users.getCurrent'].input,
		output: operations['users.getCurrent'].output,
	},
	'accounts.list': {
		input: operations['accounts.list'].input,
		output: operations['accounts.list'].output,
	},
	'accounts.get': {
		input: operations['accounts.get'].input,
		output: operations['accounts.get'].output,
	},
	'surveys.list': {
		input: operations['surveys.list'].input,
		output: operations['surveys.list'].output,
	},
	'surveys.get': {
		input: operations['surveys.get'].input,
		output: operations['surveys.get'].output,
	},
	'surveys.create': {
		input: operations['surveys.create'].input,
		output: operations['surveys.create'].output,
	},
	'questions.list': {
		input: operations['questions.list'].input,
		output: operations['questions.list'].output,
	},
	'questions.get': {
		input: operations['questions.get'].input,
		output: operations['questions.get'].output,
	},
	'questions.create': {
		input: operations['questions.create'].input,
		output: operations['questions.create'].output,
	},
	'responses.list': {
		input: operations['responses.list'].input,
		output: operations['responses.list'].output,
	},
	'participants.list': {
		input: operations['participants.list'].input,
		output: operations['participants.list'].output,
	},
	'emails.list': {
		input: operations['emails.list'].input,
		output: operations['emails.list'].output,
	},
	'insights.list': {
		input: operations['insights.list'].input,
		output: operations['insights.list'].output,
	},
	'surveys.update': {
		input: operations['surveys.update'].input,
		output: operations['surveys.update'].output,
	},
	'questions.update': {
		input: operations['questions.update'].input,
		output: operations['questions.update'].output,
	},
	'surveys.commitDraft': {
		input: operations['surveys.commitDraft'].input,
		output: operations['surveys.commitDraft'].output,
	},
	'research.cancel': {
		input: operations['research.cancel'].input,
		output: operations['research.cancel'].output,
	},
	'research.duplicateSurvey': {
		input: operations['research.duplicateSurvey'].input,
		output: operations['research.duplicateSurvey'].output,
	},
	'research.start': {
		input: operations['research.start'].input,
		output: operations['research.start'].output,
	},
	'research.getStatus': {
		input: operations['research.getStatus'].input,
		output: operations['research.getStatus'].output,
	},
	'invitations.sendEmail': {
		input: operations['invitations.sendEmail'].input,
		output: operations['invitations.sendEmail'].output,
	},
	'invitations.sendSms': {
		input: operations['invitations.sendSms'].input,
		output: operations['invitations.sendSms'].output,
	},
	'invitations.createLink': {
		input: operations['invitations.createLink'].input,
		output: operations['invitations.createLink'].output,
	},
	'translations.get': {
		input: operations['translations.get'].input,
		output: operations['translations.get'].output,
	},
	'translations.update': {
		input: operations['translations.update'].input,
		output: operations['translations.update'].output,
	},
	'automations.get': {
		input: operations['automations.get'].input,
		output: operations['automations.get'].output,
	},
	'automations.replace': {
		input: operations['automations.replace'].input,
		output: operations['automations.replace'].output,
	},
	'questions.reorder': {
		input: operations['questions.reorder'].input,
		output: operations['questions.reorder'].output,
	},
	'webhookSubscriptions.list': {
		input: operations['webhookSubscriptions.list'].input,
		output: operations['webhookSubscriptions.list'].output,
	},
	'webhookSubscriptions.create': {
		input: operations['webhookSubscriptions.create'].input,
		output: operations['webhookSubscriptions.create'].output,
	},
	'webhookSubscriptions.delete': {
		input: operations['webhookSubscriptions.delete'].input,
		output: operations['webhookSubscriptions.delete'].output,
	},
	'analytics.getDevices': {
		input: operations['analytics.getDevices'].input,
		output: operations['analytics.getDevices'].output,
	},
	'analytics.getLocations': {
		input: operations['analytics.getLocations'].input,
		output: operations['analytics.getLocations'].output,
	},
	'analytics.getMetadata': {
		input: operations['analytics.getMetadata'].input,
		output: operations['analytics.getMetadata'].output,
	},
	'analytics.getTrends': {
		input: operations['analytics.getTrends'].input,
		output: operations['analytics.getTrends'].output,
	},
	'analytics.getAttribution': {
		input: operations['analytics.getAttribution'].input,
		output: operations['analytics.getAttribution'].output,
	},
	'analytics.getPatterns': {
		input: operations['analytics.getPatterns'].input,
		output: operations['analytics.getPatterns'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'users.getCurrent': { riskLevel: 'read', description: 'Get current user.' },
	'accounts.list': { riskLevel: 'read', description: 'Get all accounts.' },
	'accounts.get': { riskLevel: 'read', description: 'Get account.' },
	'surveys.list': { riskLevel: 'read', description: 'Get all polls.' },
	'surveys.get': { riskLevel: 'read', description: 'Get poll.' },
	'surveys.create': { riskLevel: 'write', description: 'Create poll.' },
	'questions.list': { riskLevel: 'read', description: 'Get all slides.' },
	'questions.get': { riskLevel: 'read', description: 'Get slide.' },
	'questions.create': { riskLevel: 'write', description: 'Create slide.' },
	'responses.list': {
		riskLevel: 'read',
		description:
			'Get all responses. Select one account, survey or question. Pass the last response ID as startCursor to continue.',
	},
	'participants.list': {
		riskLevel: 'read',
		description:
			'Get all participants. Select one account, survey or question.',
	},
	'emails.list': {
		riskLevel: 'read',
		description: 'Get all emails. Select one account, survey or question.',
	},
	'insights.list': {
		riskLevel: 'read',
		description: 'Get all insights. Select one account, survey or question.',
	},
	'surveys.update': { riskLevel: 'destructive', description: 'Update poll.' },
	'questions.update': {
		riskLevel: 'destructive',
		description: 'Update slide.',
	},
	'surveys.commitDraft': {
		riskLevel: 'destructive',
		description: 'Commit a staged object.',
	},
	'research.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel synthetic research.',
	},
	'research.duplicateSurvey': {
		riskLevel: 'write',
		description: 'Duplicate a poll.',
	},
	'research.start': {
		riskLevel: 'destructive',
		description:
			'Start synthetic research. Starts asynchronous synthetic response generation.',
	},
	'research.getStatus': {
		riskLevel: 'read',
		description: 'Get synthetic research status.',
	},
	'invitations.sendEmail': {
		riskLevel: 'destructive',
		description: 'Send email campaign.',
	},
	'invitations.sendSms': {
		riskLevel: 'destructive',
		description: 'Send SMS campaign.',
	},
	'invitations.createLink': {
		riskLevel: 'write',
		description: 'Generate a unique survey link.',
	},
	'translations.get': {
		riskLevel: 'read',
		description: 'Get poll translations.',
	},
	'translations.update': {
		riskLevel: 'destructive',
		description: 'Update poll translations.',
	},
	'automations.get': {
		riskLevel: 'read',
		description: "Get a survey's Action Logic and the options available to it.",
	},
	'automations.replace': {
		riskLevel: 'destructive',
		description: "Replace a survey's Action Logic.",
	},
	'questions.reorder': {
		riskLevel: 'destructive',
		description: "Reorder a survey's slides.",
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description: "List a survey's signed webhooks.",
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Register a signed webhook on a survey. Configure the account signing secret in the dashboard first. The plugin omits the secret returned by this route.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		description: 'Remove a signed webhook from a survey.',
	},
	'analytics.getDevices': {
		riskLevel: 'read',
		description: 'Device, browser and OS breakdown.',
	},
	'analytics.getLocations': {
		riskLevel: 'read',
		description: 'Geographic breakdown.',
	},
	'analytics.getMetadata': {
		riskLevel: 'read',
		description: 'Response metadata breakdown.',
	},
	'analytics.getTrends': {
		riskLevel: 'read',
		description: 'Responses over time.',
	},
	'analytics.getAttribution': {
		riskLevel: 'read',
		description: 'Attribution report for one question.',
	},
	'analytics.getPatterns': {
		riskLevel: 'read',
		description: 'Precomputed patterns.',
	},
} as const;
