// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'users.me': define(
		'GET',
		'/api/v2/me',
		{},
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					role: z.string().nullish(),
					locale: z.string().nullish(),
					timeZone: z.string().nullish(),
					groups: z
						.array(
							z.looseObject({
								groupId: z.string().nullish(),
								groupName: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'users.list': define(
		'GET',
		'/api/v2/users',
		{
			search: z.string().optional(),
			cursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						firstName: z.string().nullish(),
						lastName: z.string().nullish(),
						email: z.string().nullish(),
						role: z.string().nullish(),
						locale: z.string().nullish(),
						timeZone: z.string().nullish(),
					}),
				)
				.nullish(),
			meta: z
				.looseObject({
					hasNext: z.boolean().nullish(),
					limit: z.number().nullish(),
					nextCursor: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{ query: ['search', 'cursor', 'limit'] },
	),
	'seats.getMine': define(
		'GET',
		'/api/v2/me/feature-access',
		{ feature: z.string().optional() },
		z.looseObject({
			data: z
				.looseObject({
					userId: z.string().nullish(),
					role: z.string().nullish(),
					seats: z.array(z.string()).nullish(),
					features: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								enabled: z.boolean().nullish(),
								reason: z.string().nullish(),
								decidingSeat: z.string().nullish(),
								seatsIncludingIt: z.array(z.unknown()).nullish(),
							}),
						)
						.nullish(),
					matchCount: z.number().nullish(),
				})
				.nullish(),
		}),
		{ query: ['feature'] },
	),
	'seats.getForUser': define(
		'GET',
		'/api/v2/users/{userId}/feature-access',
		{ userId: z.string().min(1), feature: z.string().optional() },
		z.looseObject({
			data: z
				.looseObject({
					userId: z.string().nullish(),
					role: z.string().nullish(),
					seats: z.array(z.string()).nullish(),
					features: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								enabled: z.boolean().nullish(),
								reason: z.string().nullish(),
								decidingSeat: z.string().nullish(),
								seatsIncludingIt: z.array(z.unknown()).nullish(),
							}),
						)
						.nullish(),
					matchCount: z.number().nullish(),
				})
				.nullish(),
		}),
		{ query: ['feature'] },
	),
	'users.lookup': define(
		'GET',
		'/api/v2/users/lookup',
		{ email: z.email() },
		z.looseObject({
			data: z
				.looseObject({
					status: z.string().nullish(),
					user: z
						.union([
							z.looseObject({
								id: z.string().nullish(),
								firstName: z.string().nullish(),
								lastName: z.string().nullish(),
								role: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
				})
				.nullish(),
		}),
		{ query: ['email'] },
	),
	'userSettings.getMine': define(
		'GET',
		'/api/v2/me/settings',
		{},
		z.looseObject({
			data: z
				.looseObject({
					customVocabulary: z.array(z.string()).nullish(),
					recordInternalMeetings: z.boolean().nullish(),
					recordExternalMeetings: z.boolean().nullish(),
					recordPrivateMeetings: z.boolean().nullish(),
					recordMeetingsWithoutAttendees: z.boolean().nullish(),
					onlyImportMeetingsWhereUserIsHost: z.boolean().nullish(),
					skipCancelledMeetings: z.boolean().nullish(),
					excludedMeetingKeywords: z.array(z.string()).nullish(),
					audioOnly: z.boolean().nullish(),
					sendSummaryEmails: z.boolean().nullish(),
					sendSummaryEmailsForDialers: z.boolean().nullish(),
					sendScorecardEmails: z.boolean().nullish(),
					sendScorecardEmailsForDialers: z.boolean().nullish(),
					sendTeamRecordingsDailyDigest: z.boolean().nullish(),
					sendReportResultEmails: z.boolean().nullish(),
					sendAutoCrmSyncReadyForAcceptanceNotification: z.boolean().nullish(),
					sendHandoverNotificationEmails: z.boolean().nullish(),
					sendAutoSignupApprovalNotifications: z.boolean().nullish(),
					allowAiEmails: z.boolean().nullish(),
					locale: z.string().nullish(),
					timeZone: z.string().nullish(),
					availableForScheduling: z.boolean().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'userSettings.updateMine': define(
		'PATCH',
		'/api/v2/me/settings',
		{
			body: z.strictObject({
				customVocabulary: z.array(z.string().min(1)).optional(),
				recordInternalMeetings: z.boolean().optional(),
				recordExternalMeetings: z.boolean().optional(),
				recordPrivateMeetings: z.boolean().optional(),
				recordMeetingsWithoutAttendees: z.boolean().optional(),
				onlyImportMeetingsWhereUserIsHost: z.boolean().optional(),
				skipCancelledMeetings: z.boolean().optional(),
				excludedMeetingKeywords: z.array(z.string().min(1)).optional(),
				audioOnly: z.boolean().optional(),
				sendSummaryEmails: z.boolean().optional(),
				sendSummaryEmailsForDialers: z.boolean().optional(),
				sendScorecardEmails: z.boolean().optional(),
				sendScorecardEmailsForDialers: z.boolean().optional(),
				sendTeamRecordingsDailyDigest: z.boolean().optional(),
				sendReportResultEmails: z.boolean().optional(),
				sendAutoCrmSyncReadyForAcceptanceNotification: z.boolean().optional(),
				sendHandoverNotificationEmails: z.boolean().optional(),
				sendAutoSignupApprovalNotifications: z.boolean().optional(),
				allowAiEmails: z.boolean().optional(),
				locale: z
					.enum([
						'da',
						'de',
						'el',
						'en',
						'es',
						'fr',
						'he',
						'it',
						'ja',
						'nb',
						'nl',
						'pl',
						'pt',
						'sv',
					])
					.optional(),
				timeZone: z.string().min(1).optional(),
				availableForScheduling: z.boolean().optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					customVocabulary: z.array(z.string()).nullish(),
					recordInternalMeetings: z.boolean().nullish(),
					recordExternalMeetings: z.boolean().nullish(),
					recordPrivateMeetings: z.boolean().nullish(),
					recordMeetingsWithoutAttendees: z.boolean().nullish(),
					onlyImportMeetingsWhereUserIsHost: z.boolean().nullish(),
					skipCancelledMeetings: z.boolean().nullish(),
					excludedMeetingKeywords: z.array(z.string()).nullish(),
					audioOnly: z.boolean().nullish(),
					sendSummaryEmails: z.boolean().nullish(),
					sendSummaryEmailsForDialers: z.boolean().nullish(),
					sendScorecardEmails: z.boolean().nullish(),
					sendScorecardEmailsForDialers: z.boolean().nullish(),
					sendTeamRecordingsDailyDigest: z.boolean().nullish(),
					sendReportResultEmails: z.boolean().nullish(),
					sendAutoCrmSyncReadyForAcceptanceNotification: z.boolean().nullish(),
					sendHandoverNotificationEmails: z.boolean().nullish(),
					sendAutoSignupApprovalNotifications: z.boolean().nullish(),
					allowAiEmails: z.boolean().nullish(),
					locale: z.string().nullish(),
					timeZone: z.string().nullish(),
					availableForScheduling: z.boolean().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'userSettings.get': define(
		'GET',
		'/api/v2/users/{userId}/settings',
		{ userId: z.string().min(1) },
		z.looseObject({
			data: z
				.looseObject({
					customVocabulary: z.array(z.string()).nullish(),
					recordInternalMeetings: z.boolean().nullish(),
					recordExternalMeetings: z.boolean().nullish(),
					recordPrivateMeetings: z.boolean().nullish(),
					recordMeetingsWithoutAttendees: z.boolean().nullish(),
					onlyImportMeetingsWhereUserIsHost: z.boolean().nullish(),
					skipCancelledMeetings: z.boolean().nullish(),
					excludedMeetingKeywords: z.array(z.string()).nullish(),
					audioOnly: z.boolean().nullish(),
					sendSummaryEmails: z.boolean().nullish(),
					sendSummaryEmailsForDialers: z.boolean().nullish(),
					sendScorecardEmails: z.boolean().nullish(),
					sendScorecardEmailsForDialers: z.boolean().nullish(),
					sendTeamRecordingsDailyDigest: z.boolean().nullish(),
					sendReportResultEmails: z.boolean().nullish(),
					sendAutoCrmSyncReadyForAcceptanceNotification: z.boolean().nullish(),
					sendHandoverNotificationEmails: z.boolean().nullish(),
					sendAutoSignupApprovalNotifications: z.boolean().nullish(),
					allowAiEmails: z.boolean().nullish(),
					locale: z.string().nullish(),
					timeZone: z.string().nullish(),
					availableForScheduling: z.boolean().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'userSettings.update': define(
		'PATCH',
		'/api/v2/users/{userId}/settings',
		{
			userId: z.string().min(1),
			body: z.strictObject({
				customVocabulary: z.array(z.string().min(1)).optional(),
				recordInternalMeetings: z.boolean().optional(),
				recordExternalMeetings: z.boolean().optional(),
				recordPrivateMeetings: z.boolean().optional(),
				recordMeetingsWithoutAttendees: z.boolean().optional(),
				onlyImportMeetingsWhereUserIsHost: z.boolean().optional(),
				skipCancelledMeetings: z.boolean().optional(),
				excludedMeetingKeywords: z.array(z.string().min(1)).optional(),
				audioOnly: z.boolean().optional(),
				sendSummaryEmails: z.boolean().optional(),
				sendSummaryEmailsForDialers: z.boolean().optional(),
				sendScorecardEmails: z.boolean().optional(),
				sendScorecardEmailsForDialers: z.boolean().optional(),
				sendTeamRecordingsDailyDigest: z.boolean().optional(),
				sendReportResultEmails: z.boolean().optional(),
				sendAutoCrmSyncReadyForAcceptanceNotification: z.boolean().optional(),
				sendHandoverNotificationEmails: z.boolean().optional(),
				sendAutoSignupApprovalNotifications: z.boolean().optional(),
				allowAiEmails: z.boolean().optional(),
				locale: z
					.enum([
						'da',
						'de',
						'el',
						'en',
						'es',
						'fr',
						'he',
						'it',
						'ja',
						'nb',
						'nl',
						'pl',
						'pt',
						'sv',
					])
					.optional(),
				timeZone: z.string().min(1).optional(),
				availableForScheduling: z.boolean().optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					customVocabulary: z.array(z.string()).nullish(),
					recordInternalMeetings: z.boolean().nullish(),
					recordExternalMeetings: z.boolean().nullish(),
					recordPrivateMeetings: z.boolean().nullish(),
					recordMeetingsWithoutAttendees: z.boolean().nullish(),
					onlyImportMeetingsWhereUserIsHost: z.boolean().nullish(),
					skipCancelledMeetings: z.boolean().nullish(),
					excludedMeetingKeywords: z.array(z.string()).nullish(),
					audioOnly: z.boolean().nullish(),
					sendSummaryEmails: z.boolean().nullish(),
					sendSummaryEmailsForDialers: z.boolean().nullish(),
					sendScorecardEmails: z.boolean().nullish(),
					sendScorecardEmailsForDialers: z.boolean().nullish(),
					sendTeamRecordingsDailyDigest: z.boolean().nullish(),
					sendReportResultEmails: z.boolean().nullish(),
					sendAutoCrmSyncReadyForAcceptanceNotification: z.boolean().nullish(),
					sendHandoverNotificationEmails: z.boolean().nullish(),
					sendAutoSignupApprovalNotifications: z.boolean().nullish(),
					allowAiEmails: z.boolean().nullish(),
					locale: z.string().nullish(),
					timeZone: z.string().nullish(),
					availableForScheduling: z.boolean().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'companySettings.get': define(
		'GET',
		'/api/v2/company/settings',
		{},
		z.looseObject({
			data: z
				.looseObject({ customVocabulary: z.array(z.string()).nullish() })
				.nullish(),
		}),
		{},
	),
	'companySettings.update': define(
		'PATCH',
		'/api/v2/company/settings',
		{
			body: z.strictObject({
				customVocabulary: z.array(z.string().min(1)).optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({ customVocabulary: z.array(z.string()).nullish() })
				.nullish(),
		}),
		{ body: true },
	),
	'groups.list': define(
		'GET',
		'/api/v2/groups',
		{
			search: z.string().optional(),
			cursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						visibility: z.string().nullish(),
						default: z.boolean().nullish(),
						recordingAccess: z.union([z.string(), z.null()]).nullish(),
						recordingAccessGroupIds: z.array(z.string()).nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					}),
				)
				.nullish(),
			meta: z
				.looseObject({
					hasNext: z.boolean().nullish(),
					limit: z.number().nullish(),
					nextCursor: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{ query: ['search', 'cursor', 'limit'] },
	),
	'groups.create': define(
		'POST',
		'/api/v2/groups',
		{
			body: z.strictObject({
				name: z.string().max(255),
				visibility: z.enum(['restricted', 'shared']).optional(),
				recordingAccess: z
					.enum(['own_group', 'selected_groups', 'all_groups'])
					.optional(),
				recordingAccessGroupIds: z.array(z.string()).max(100).optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					visibility: z.string().nullish(),
					default: z.boolean().nullish(),
					recordingAccess: z.union([z.string(), z.null()]).nullish(),
					recordingAccessGroupIds: z.array(z.string()).nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'groups.get': define(
		'GET',
		'/api/v2/groups/{groupId}',
		{ groupId: z.string().min(1) },
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					visibility: z.string().nullish(),
					default: z.boolean().nullish(),
					recordingAccess: z.union([z.string(), z.null()]).nullish(),
					recordingAccessGroupIds: z.array(z.string()).nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'groups.update': define(
		'PATCH',
		'/api/v2/groups/{groupId}',
		{
			groupId: z.string().min(1),
			body: z.strictObject({
				name: z.string().max(255).optional(),
				visibility: z.enum(['restricted', 'shared']).optional(),
				recordingAccess: z
					.enum(['own_group', 'selected_groups', 'all_groups'])
					.optional(),
				recordingAccessGroupIds: z.array(z.string()).max(100).optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					visibility: z.string().nullish(),
					default: z.boolean().nullish(),
					recordingAccess: z.union([z.string(), z.null()]).nullish(),
					recordingAccessGroupIds: z.array(z.string()).nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'groups.delete': define(
		'DELETE',
		'/api/v2/groups/{groupId}',
		{ groupId: z.string().min(1) },
		z.never(),
		{ allow204: true },
	),
	'groups.addMember': define(
		'PUT',
		'/api/v2/groups/{groupId}/members/{userId}',
		{ groupId: z.string().min(1), userId: z.string().min(1) },
		z.looseObject({
			data: z
				.looseObject({
					groupId: z.string().nullish(),
					userId: z.string().nullish(),
					createdAt: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'groups.removeMember': define(
		'DELETE',
		'/api/v2/groups/{groupId}/members/{userId}',
		{ groupId: z.string().min(1), userId: z.string().min(1) },
		z.never(),
		{ allow204: true },
	),
	'groups.updateRecordingSettings': define(
		'PATCH',
		'/api/v2/groups/{groupId}/recording-settings',
		{
			groupId: z.string().min(1),
			body: z.strictObject({
				recordInternalMeetings: z.boolean().optional(),
				recordExternalMeetings: z.boolean().optional(),
				dryRun: z.boolean().optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					dryRun: z.boolean().nullish(),
					users: z
						.array(
							z.looseObject({
								user: z
									.looseObject({
										id: z.unknown().nullish(),
										firstName: z.unknown().nullish(),
										lastName: z.unknown().nullish(),
										email: z.unknown().nullish(),
										role: z.unknown().nullish(),
										locale: z.unknown().nullish(),
										timeZone: z.unknown().nullish(),
									})
									.nullish(),
								before: z
									.looseObject({
										recordInternalMeetings: z.unknown().nullish(),
										recordExternalMeetings: z.unknown().nullish(),
									})
									.nullish(),
								after: z
									.looseObject({
										recordInternalMeetings: z.unknown().nullish(),
										recordExternalMeetings: z.unknown().nullish(),
									})
									.nullish(),
								changed: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'feedback.create': define(
		'POST',
		'/api/v2/feedback_submissions',
		{
			body: z.strictObject({
				kind: z.enum(['problem', 'request', 'friction']),
				body: z.string().min(1).max(5000),
				pageUrl: z.string().max(2000).optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					kind: z.string().nullish(),
					source: z.string().nullish(),
					body: z.string().nullish(),
					pageUrl: z.union([z.string(), z.null()]).nullish(),
					sentToSupportAt: z.union([z.string(), z.null()]).nullish(),
					createdAt: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'meetings.list': define(
		'GET',
		'/api/v2/meetings',
		{
			filter: z
				.strictObject({
					start_date_gt: z.iso.datetime({ offset: true }).optional(),
					start_date_gteq: z.iso.datetime({ offset: true }).optional(),
					start_date_lt: z.iso.datetime({ offset: true }).optional(),
					start_date_lteq: z.iso.datetime({ offset: true }).optional(),
					host_eq: z.string().optional(),
					host_in: z.union([z.string(), z.array(z.string())]).optional(),
					hide_deleted_hosts: z.boolean().optional(),
					status_eq: z
						.enum(['scheduled', 'in_progress', 'ended', 'canceled'])
						.optional(),
					status_in: z
						.union([
							z.enum(['scheduled', 'in_progress', 'ended', 'canceled']),
							z.array(
								z.enum(['scheduled', 'in_progress', 'ended', 'canceled']),
							),
						])
						.optional(),
				})
				.optional(),
			cursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						demoId: z.string().nullish(),
						name: z.unknown().nullish(),
						status: z.string().nullish(),
						host: z
							.union([
								z.looseObject({
									userId: z.unknown().nullish(),
									displayName: z.unknown().nullish(),
									email: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						startDate: z.string().nullish(),
						endDate: z.unknown().nullish(),
						access: z.string().nullish(),
						recordingTokens: z.array(z.string()).nullish(),
						recordingIds: z.array(z.string()).nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					}),
				)
				.nullish(),
			meta: z
				.looseObject({
					hasNext: z.boolean().nullish(),
					limit: z.number().nullish(),
					nextCursor: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{ query: ['filter', 'cursor', 'limit'] },
	),
	'recordings.list': define(
		'GET',
		'/api/v2/recordings',
		{
			filter: z
				.strictObject({
					created_at_eq: z.string().optional(),
					created_at_not_eq: z.string().optional(),
					created_at_lt: z.string().optional(),
					created_at_lteq: z.string().optional(),
					created_at_gt: z.string().optional(),
					created_at_gteq: z.string().optional(),
					created_at_in: z.union([z.string(), z.array(z.string())]).optional(),
					created_at_not_in: z
						.union([z.string(), z.array(z.string())])
						.optional(),
					created_at_cont: z.string().optional(),
					updated_at_eq: z.string().optional(),
					updated_at_not_eq: z.string().optional(),
					updated_at_lt: z.string().optional(),
					updated_at_lteq: z.string().optional(),
					updated_at_gt: z.string().optional(),
					updated_at_gteq: z.string().optional(),
					updated_at_in: z.union([z.string(), z.array(z.string())]).optional(),
					updated_at_not_in: z
						.union([z.string(), z.array(z.string())])
						.optional(),
					updated_at_cont: z.string().optional(),
					demo_start_date_eq: z.string().optional(),
					demo_start_date_not_eq: z.string().optional(),
					demo_start_date_lt: z.string().optional(),
					demo_start_date_lteq: z.string().optional(),
					demo_start_date_gt: z.string().optional(),
					demo_start_date_gteq: z.string().optional(),
					demo_start_date_in: z
						.union([z.string(), z.array(z.string())])
						.optional(),
					demo_start_date_not_in: z
						.union([z.string(), z.array(z.string())])
						.optional(),
					demo_start_date_cont: z.string().optional(),
					duration_eq: z.string().optional(),
					duration_not_eq: z.string().optional(),
					duration_lt: z.string().optional(),
					duration_lteq: z.string().optional(),
					duration_gt: z.string().optional(),
					duration_gteq: z.string().optional(),
					duration_in: z.union([z.string(), z.array(z.string())]).optional(),
					duration_not_in: z
						.union([z.string(), z.array(z.string())])
						.optional(),
					duration_cont: z.string().optional(),
					demo_id_eq: z.string().optional(),
					demo_id_not_eq: z.string().optional(),
					demo_id_lt: z.string().optional(),
					demo_id_lteq: z.string().optional(),
					demo_id_gt: z.string().optional(),
					demo_id_gteq: z.string().optional(),
					demo_id_in: z.union([z.string(), z.array(z.string())]).optional(),
					demo_id_not_in: z.union([z.string(), z.array(z.string())]).optional(),
					demo_id_cont: z.string().optional(),
					host_eq: z.string().optional(),
					host_in: z.union([z.string(), z.array(z.string())]).optional(),
					hide_deleted_hosts: z.boolean().optional(),
					attendee_eq: z.string().optional(),
					attendee_in: z.union([z.string(), z.array(z.string())]).optional(),
					attendee_domain_eq: z.string().optional(),
					attendee_domain_in: z
						.union([z.string(), z.array(z.string())])
						.optional(),
					status_eq: z
						.enum(['pending', 'ready', 'failure', 'cancelled', 'expired'])
						.optional(),
					status_not_eq: z
						.enum(['pending', 'ready', 'failure', 'cancelled', 'expired'])
						.optional(),
					status_in: z
						.union([
							z.enum(['pending', 'ready', 'failure', 'cancelled', 'expired']),
							z.array(
								z.enum(['pending', 'ready', 'failure', 'cancelled', 'expired']),
							),
						])
						.optional(),
					status_not_in: z
						.union([
							z.enum(['pending', 'ready', 'failure', 'cancelled', 'expired']),
							z.array(
								z.enum(['pending', 'ready', 'failure', 'cancelled', 'expired']),
							),
						])
						.optional(),
					postprocessing_status_eq: z
						.enum(['pending', 'done', 'too_short', 'failed'])
						.optional(),
					postprocessing_status_not_eq: z
						.enum(['pending', 'done', 'too_short', 'failed'])
						.optional(),
					postprocessing_status_in: z
						.union([
							z.enum(['pending', 'done', 'too_short', 'failed']),
							z.array(z.enum(['pending', 'done', 'too_short', 'failed'])),
						])
						.optional(),
					postprocessing_status_not_in: z
						.union([
							z.enum(['pending', 'done', 'too_short', 'failed']),
							z.array(z.enum(['pending', 'done', 'too_short', 'failed'])),
						])
						.optional(),
					group_id_eq: z.string().optional(),
					group_id_in: z.union([z.string(), z.array(z.string())]).optional(),
					access_eq: z
						.enum(['company_wide', 'selected_groups', 'host_only'])
						.optional(),
					access_not_eq: z
						.enum(['company_wide', 'selected_groups', 'host_only'])
						.optional(),
					access_in: z
						.union([
							z.enum(['company_wide', 'selected_groups', 'host_only']),
							z.array(z.enum(['company_wide', 'selected_groups', 'host_only'])),
						])
						.optional(),
					access_not_in: z
						.union([
							z.enum(['company_wide', 'selected_groups', 'host_only']),
							z.array(z.enum(['company_wide', 'selected_groups', 'host_only'])),
						])
						.optional(),
				})
				.optional(),
			cursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						recordingToken: z.string().nullish(),
						recordingId: z.string().nullish(),
						demoId: z.string().nullish(),
						userId: z.number().nullish(),
						name: z.unknown().nullish(),
						recordingWebUrl: z.string().nullish(),
						temporaryDirectUrl: z.unknown().nullish(),
						status: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						demoStartDate: z.unknown().nullish(),
						durationMs: z.unknown().nullish(),
						postprocessingStatus: z.unknown().nullish(),
						access: z.string().nullish(),
						crmLinks: z
							.array(
								z.looseObject({
									provider: z.unknown().nullish(),
									objectType: z.unknown().nullish(),
									externalId: z.unknown().nullish(),
								}),
							)
							.nullish(),
						groupIds: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
			meta: z
				.looseObject({
					hasNext: z.boolean().nullish(),
					limit: z.number().nullish(),
					nextCursor: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{ query: ['filter', 'cursor', 'limit'] },
	),
	'recordings.get': define(
		'GET',
		'/api/v2/recordings/{token}',
		{ token: z.string().min(1) },
		z.looseObject({
			data: z
				.looseObject({
					recordingToken: z.string().nullish(),
					recordingId: z.string().nullish(),
					demoId: z.string().nullish(),
					userId: z.number().nullish(),
					name: z.unknown().nullish(),
					recordingWebUrl: z.string().nullish(),
					temporaryDirectUrl: z.unknown().nullish(),
					status: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					demoStartDate: z.unknown().nullish(),
					durationMs: z.unknown().nullish(),
					postprocessingStatus: z.unknown().nullish(),
					access: z.string().nullish(),
					crmLinks: z
						.array(
							z.looseObject({
								provider: z.unknown().nullish(),
								objectType: z.unknown().nullish(),
								externalId: z.unknown().nullish(),
							}),
						)
						.nullish(),
					groupIds: z.array(z.string()).nullish(),
					host: z
						.union([
							z.looseObject({
								userId: z.unknown().nullish(),
								displayName: z.unknown().nullish(),
								email: z.unknown().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					audioOnly: z.boolean().nullish(),
					attendeeClassification: z.unknown().nullish(),
					meetingLocation: z
						.looseObject({
							kind: z.unknown().nullish(),
							value: z.unknown().nullish(),
						})
						.nullish(),
					participants: z
						.array(
							z.looseObject({
								participantId: z.unknown().nullish(),
								displayName: z.unknown().nullish(),
								email: z.unknown().nullish(),
								permission: z.unknown().nullish(),
								attended: z.unknown().nullish(),
								crmLinks: z.unknown().nullish(),
							}),
						)
						.nullish(),
					groups: z
						.array(
							z.looseObject({
								groupId: z.unknown().nullish(),
								groupName: z.unknown().nullish(),
							}),
						)
						.nullish(),
					statistics: z
						.looseObject({
							engagementScore: z.unknown().nullish(),
							feedbackScore: z.unknown().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'recordings.delete': define(
		'DELETE',
		'/api/v2/recordings/{token}',
		{ token: z.string().min(1) },
		z.never(),
		{ allow204: true },
	),
	'transcripts.get': define(
		'GET',
		'/api/v2/recordings/{token}/transcript',
		{
			token: z.string().min(1),
			lang: z.string().regex(new RegExp('^[a-z]{2}(-[A-Z]{2})?$')).optional(),
			format: z.enum(['json', 'plaintext']).optional(),
		},
		z.union([
			z.looseObject({
				data: z
					.looseObject({
						language: z.string().nullish(),
						paragraphs: z
							.array(
								z.looseObject({
									startInSeconds: z.number().nullish(),
									endInSeconds: z.number().nullish(),
									speaker: z.unknown().nullish(),
									sentences: z.array(z.unknown()).nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
			z.string(),
			z.looseObject({
				error: z
					.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
						requestId: z.string().nullish(),
					})
					.nullish(),
			}),
		]),
		{ query: ['lang', 'format'], allow204: true, plaintext: true },
	),
	'transcripts.getMany': define(
		'POST',
		'/api/v2/transcripts/batch',
		{
			body: z
				.strictObject({
					recordingTokens: z.array(z.string()).min(1).max(100),
					lang: z.string().optional(),
					format: z.enum(['json', 'plaintext']).optional(),
				})
				.refine(
					(body) =>
						body.recordingTokens.length > 0 &&
						body.recordingTokens.length <= 100,
					'Pass 1 to 100 recording tokens.',
				),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						recordingToken: z.string().nullish(),
						status: z.string().nullish(),
						transcript: z
							.union([
								z.looseObject({
									language: z.unknown().nullish(),
									paragraphs: z.unknown().nullish(),
								}),
								z.looseObject({
									language: z.unknown().nullish(),
									text: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
					}),
				)
				.nullish(),
			meta: z.looseObject({ requestedCount: z.number().nullish() }).nullish(),
		}),
		{ body: true, read: true },
	),
	'summaries.list': define(
		'GET',
		'/api/v2/recordings/{token}/summaries',
		{ token: z.string().min(1) },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						summaryId: z.string().nullish(),
						promptId: z.unknown().nullish(),
						promptName: z.unknown().nullish(),
						languageCode: z.string().nullish(),
						content: z.string().nullish(),
						htmlContent: z.unknown().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'scorecards.list': define(
		'GET',
		'/api/v2/recordings/{token}/scorecards',
		{ token: z.string().min(1) },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						scorecardId: z.string().nullish(),
						templateId: z.unknown().nullish(),
						templateName: z.string().nullish(),
						score: z.unknown().nullish(),
						comment: z.unknown().nullish(),
						languageCode: z.unknown().nullish(),
						giverUserId: z.unknown().nullish(),
						receiverUserId: z.number().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						questions: z
							.array(
								z.looseObject({
									questionId: z.unknown().nullish(),
									position: z.unknown().nullish(),
									name: z.unknown().nullish(),
									text: z.unknown().nullish(),
									criteria: z.unknown().nullish(),
									weight: z.unknown().nullish(),
									score: z.unknown().nullish(),
									comment: z.unknown().nullish(),
									rawTimestamps: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'clips.list': define(
		'GET',
		'/api/v2/recordings/{token}/clips',
		{ token: z.string().min(1) },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						recordingToken: z.string().nullish(),
						title: z.union([z.string(), z.null()]).nullish(),
						displayTitle: z.string().nullish(),
						note: z.union([z.string(), z.null()]).nullish(),
						startSeconds: z.number().nullish(),
						endSeconds: z.number().nullish(),
						lines: z
							.array(
								z.looseObject({
									participantId: z.unknown().nullish(),
									speakerName: z.unknown().nullish(),
									startSeconds: z.unknown().nullish(),
									text: z.unknown().nullish(),
								}),
							)
							.nullish(),
						url: z.string().nullish(),
						externalAccess: z.boolean().nullish(),
						shareUrl: z.union([z.string(), z.null()]).nullish(),
						renderStatus: z.string().nullish(),
						downloadUrl: z.union([z.string(), z.null()]).nullish(),
						userId: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'clips.create': define(
		'POST',
		'/api/v2/recordings/{token}/clips',
		{
			token: z.string().min(1),
			body: z
				.strictObject({
					startSeconds: z.number().min(0),
					endSeconds: z.number().min(0),
					title: z.string().max(200).optional(),
					note: z.string().optional(),
				})
				.refine(
					(body) => body.endSeconds > body.startSeconds,
					'The end must come after the start.',
				),
		},
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					recordingToken: z.string().nullish(),
					title: z.union([z.string(), z.null()]).nullish(),
					displayTitle: z.string().nullish(),
					note: z.union([z.string(), z.null()]).nullish(),
					startSeconds: z.number().nullish(),
					endSeconds: z.number().nullish(),
					lines: z
						.array(
							z.looseObject({
								participantId: z.unknown().nullish(),
								speakerName: z.unknown().nullish(),
								startSeconds: z.number().nullish(),
								text: z.string().nullish(),
							}),
						)
						.nullish(),
					url: z.string().nullish(),
					externalAccess: z.boolean().nullish(),
					shareUrl: z.union([z.string(), z.null()]).nullish(),
					renderStatus: z.string().nullish(),
					downloadUrl: z.union([z.string(), z.null()]).nullish(),
					userId: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'clips.get': define(
		'GET',
		'/api/v2/recording_clips/{clipId}',
		{ clipId: z.string().regex(new RegExp('^[0-9]+$')) },
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					recordingToken: z.string().nullish(),
					title: z.union([z.string(), z.null()]).nullish(),
					displayTitle: z.string().nullish(),
					note: z.union([z.string(), z.null()]).nullish(),
					startSeconds: z.number().nullish(),
					endSeconds: z.number().nullish(),
					lines: z
						.array(
							z.looseObject({
								participantId: z.unknown().nullish(),
								speakerName: z.unknown().nullish(),
								startSeconds: z.number().nullish(),
								text: z.string().nullish(),
							}),
						)
						.nullish(),
					url: z.string().nullish(),
					externalAccess: z.boolean().nullish(),
					shareUrl: z.union([z.string(), z.null()]).nullish(),
					renderStatus: z.string().nullish(),
					downloadUrl: z.union([z.string(), z.null()]).nullish(),
					userId: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'clips.getShareLink': define(
		'GET',
		'/api/v2/recording_clips/{clipId}',
		{ clipId: z.string().regex(new RegExp('^[0-9]+$')) },
		z.object({
			renderStatus: z.string().nullish(),
			shareUrl: z.url({ protocol: /^https$/ }).nullish(),
		}),
		{ share: true, shareStatus: true },
	),
	'clips.update': define(
		'PATCH',
		'/api/v2/recording_clips/{clipId}',
		{
			clipId: z.string().regex(new RegExp('^[0-9]+$')),
			body: z.strictObject({
				startSeconds: z.number().min(0).optional(),
				endSeconds: z.number().min(0).optional(),
				title: z.union([z.string().max(200), z.null()]).optional(),
				note: z.union([z.string(), z.null()]).optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					recordingToken: z.string().nullish(),
					title: z.union([z.string(), z.null()]).nullish(),
					displayTitle: z.string().nullish(),
					note: z.union([z.string(), z.null()]).nullish(),
					startSeconds: z.number().nullish(),
					endSeconds: z.number().nullish(),
					lines: z
						.array(
							z.looseObject({
								participantId: z.unknown().nullish(),
								speakerName: z.unknown().nullish(),
								startSeconds: z.number().nullish(),
								text: z.string().nullish(),
							}),
						)
						.nullish(),
					url: z.string().nullish(),
					externalAccess: z.boolean().nullish(),
					shareUrl: z.union([z.string(), z.null()]).nullish(),
					renderStatus: z.string().nullish(),
					downloadUrl: z.union([z.string(), z.null()]).nullish(),
					userId: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'clips.delete': define(
		'DELETE',
		'/api/v2/recording_clips/{clipId}',
		{ clipId: z.string().regex(new RegExp('^[0-9]+$')) },
		z.never(),
		{ allow204: true },
	),
	'clips.render': define(
		'POST',
		'/api/v2/recording_clips/{clipId}/render',
		{ clipId: z.string().regex(new RegExp('^[0-9]+$')) },
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					recordingToken: z.string().nullish(),
					title: z.union([z.string(), z.null()]).nullish(),
					displayTitle: z.string().nullish(),
					note: z.union([z.string(), z.null()]).nullish(),
					startSeconds: z.number().nullish(),
					endSeconds: z.number().nullish(),
					lines: z
						.array(
							z.looseObject({
								participantId: z.unknown().nullish(),
								speakerName: z.unknown().nullish(),
								startSeconds: z.number().nullish(),
								text: z.string().nullish(),
							}),
						)
						.nullish(),
					url: z.string().nullish(),
					externalAccess: z.boolean().nullish(),
					shareUrl: z.union([z.string(), z.null()]).nullish(),
					renderStatus: z.string().nullish(),
					downloadUrl: z.union([z.string(), z.null()]).nullish(),
					userId: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'clips.share': define(
		'POST',
		'/api/v2/recording_clips/{clipId}/share_externally',
		{ clipId: z.string().regex(new RegExp('^[0-9]+$')) },
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					recordingToken: z.string().nullish(),
					title: z.union([z.string(), z.null()]).nullish(),
					displayTitle: z.string().nullish(),
					note: z.union([z.string(), z.null()]).nullish(),
					startSeconds: z.number().nullish(),
					endSeconds: z.number().nullish(),
					lines: z
						.array(
							z.looseObject({
								participantId: z.unknown().nullish(),
								speakerName: z.unknown().nullish(),
								startSeconds: z.number().nullish(),
								text: z.string().nullish(),
							}),
						)
						.nullish(),
					url: z.string().nullish(),
					externalAccess: z.boolean().nullish(),
					shareUrl: z.union([z.string(), z.null()]).nullish(),
					renderStatus: z.string().nullish(),
					downloadUrl: z.union([z.string(), z.null()]).nullish(),
					userId: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
		}),
		{ share: true },
	),
	'clips.stopSharing': define(
		'POST',
		'/api/v2/recording_clips/{clipId}/stop_sharing_externally',
		{ clipId: z.string().regex(new RegExp('^[0-9]+$')) },
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					recordingToken: z.string().nullish(),
					title: z.union([z.string(), z.null()]).nullish(),
					displayTitle: z.string().nullish(),
					note: z.union([z.string(), z.null()]).nullish(),
					startSeconds: z.number().nullish(),
					endSeconds: z.number().nullish(),
					lines: z
						.array(
							z.looseObject({
								participantId: z.unknown().nullish(),
								speakerName: z.unknown().nullish(),
								startSeconds: z.number().nullish(),
								text: z.string().nullish(),
							}),
						)
						.nullish(),
					url: z.string().nullish(),
					externalAccess: z.boolean().nullish(),
					shareUrl: z.union([z.string(), z.null()]).nullish(),
					renderStatus: z.string().nullish(),
					downloadUrl: z.union([z.string(), z.null()]).nullish(),
					userId: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'recordings.download': define(
		'GET',
		'/api/v2/recordings/{token}',
		{ token: z.string().min(1) },
		FileOutputSchema,
		{ download: 'temporaryDirectUrl' },
	),
	'clips.download': define(
		'GET',
		'/api/v2/recording_clips/{clipId}',
		{ clipId: z.string().min(1) },
		FileOutputSchema,
		{ download: 'downloadUrl' },
	),
} as const;
export const endpoints = {
	users: {
		me: operations['users.me'].endpoint,
		list: operations['users.list'].endpoint,
		lookup: operations['users.lookup'].endpoint,
	},
	seats: {
		getMine: operations['seats.getMine'].endpoint,
		getForUser: operations['seats.getForUser'].endpoint,
	},
	userSettings: {
		getMine: operations['userSettings.getMine'].endpoint,
		updateMine: operations['userSettings.updateMine'].endpoint,
		get: operations['userSettings.get'].endpoint,
		update: operations['userSettings.update'].endpoint,
	},
	companySettings: {
		get: operations['companySettings.get'].endpoint,
		update: operations['companySettings.update'].endpoint,
	},
	groups: {
		list: operations['groups.list'].endpoint,
		create: operations['groups.create'].endpoint,
		get: operations['groups.get'].endpoint,
		update: operations['groups.update'].endpoint,
		delete: operations['groups.delete'].endpoint,
		addMember: operations['groups.addMember'].endpoint,
		removeMember: operations['groups.removeMember'].endpoint,
		updateRecordingSettings:
			operations['groups.updateRecordingSettings'].endpoint,
	},
	feedback: {
		create: operations['feedback.create'].endpoint,
	},
	meetings: {
		list: operations['meetings.list'].endpoint,
	},
	recordings: {
		list: operations['recordings.list'].endpoint,
		get: operations['recordings.get'].endpoint,
		delete: operations['recordings.delete'].endpoint,
		download: operations['recordings.download'].endpoint,
	},
	transcripts: {
		get: operations['transcripts.get'].endpoint,
		getMany: operations['transcripts.getMany'].endpoint,
	},
	summaries: {
		list: operations['summaries.list'].endpoint,
	},
	scorecards: {
		list: operations['scorecards.list'].endpoint,
	},
	clips: {
		list: operations['clips.list'].endpoint,
		create: operations['clips.create'].endpoint,
		get: operations['clips.get'].endpoint,
		getShareLink: operations['clips.getShareLink'].endpoint,
		update: operations['clips.update'].endpoint,
		delete: operations['clips.delete'].endpoint,
		render: operations['clips.render'].endpoint,
		share: operations['clips.share'].endpoint,
		stopSharing: operations['clips.stopSharing'].endpoint,
		download: operations['clips.download'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'users.me': {
		input: operations['users.me'].input,
		output: operations['users.me'].output,
	},
	'users.list': {
		input: operations['users.list'].input,
		output: operations['users.list'].output,
	},
	'seats.getMine': {
		input: operations['seats.getMine'].input,
		output: operations['seats.getMine'].output,
	},
	'seats.getForUser': {
		input: operations['seats.getForUser'].input,
		output: operations['seats.getForUser'].output,
	},
	'users.lookup': {
		input: operations['users.lookup'].input,
		output: operations['users.lookup'].output,
	},
	'userSettings.getMine': {
		input: operations['userSettings.getMine'].input,
		output: operations['userSettings.getMine'].output,
	},
	'userSettings.updateMine': {
		input: operations['userSettings.updateMine'].input,
		output: operations['userSettings.updateMine'].output,
	},
	'userSettings.get': {
		input: operations['userSettings.get'].input,
		output: operations['userSettings.get'].output,
	},
	'userSettings.update': {
		input: operations['userSettings.update'].input,
		output: operations['userSettings.update'].output,
	},
	'companySettings.get': {
		input: operations['companySettings.get'].input,
		output: operations['companySettings.get'].output,
	},
	'companySettings.update': {
		input: operations['companySettings.update'].input,
		output: operations['companySettings.update'].output,
	},
	'groups.list': {
		input: operations['groups.list'].input,
		output: operations['groups.list'].output,
	},
	'groups.create': {
		input: operations['groups.create'].input,
		output: operations['groups.create'].output,
	},
	'groups.get': {
		input: operations['groups.get'].input,
		output: operations['groups.get'].output,
	},
	'groups.update': {
		input: operations['groups.update'].input,
		output: operations['groups.update'].output,
	},
	'groups.delete': {
		input: operations['groups.delete'].input,
		output: operations['groups.delete'].output,
	},
	'groups.addMember': {
		input: operations['groups.addMember'].input,
		output: operations['groups.addMember'].output,
	},
	'groups.removeMember': {
		input: operations['groups.removeMember'].input,
		output: operations['groups.removeMember'].output,
	},
	'groups.updateRecordingSettings': {
		input: operations['groups.updateRecordingSettings'].input,
		output: operations['groups.updateRecordingSettings'].output,
	},
	'feedback.create': {
		input: operations['feedback.create'].input,
		output: operations['feedback.create'].output,
	},
	'meetings.list': {
		input: operations['meetings.list'].input,
		output: operations['meetings.list'].output,
	},
	'recordings.list': {
		input: operations['recordings.list'].input,
		output: operations['recordings.list'].output,
	},
	'recordings.get': {
		input: operations['recordings.get'].input,
		output: operations['recordings.get'].output,
	},
	'recordings.delete': {
		input: operations['recordings.delete'].input,
		output: operations['recordings.delete'].output,
	},
	'transcripts.get': {
		input: operations['transcripts.get'].input,
		output: operations['transcripts.get'].output,
	},
	'transcripts.getMany': {
		input: operations['transcripts.getMany'].input,
		output: operations['transcripts.getMany'].output,
	},
	'summaries.list': {
		input: operations['summaries.list'].input,
		output: operations['summaries.list'].output,
	},
	'scorecards.list': {
		input: operations['scorecards.list'].input,
		output: operations['scorecards.list'].output,
	},
	'clips.list': {
		input: operations['clips.list'].input,
		output: operations['clips.list'].output,
	},
	'clips.create': {
		input: operations['clips.create'].input,
		output: operations['clips.create'].output,
	},
	'clips.get': {
		input: operations['clips.get'].input,
		output: operations['clips.get'].output,
	},
	'clips.getShareLink': {
		input: operations['clips.getShareLink'].input,
		output: operations['clips.getShareLink'].output,
	},
	'clips.update': {
		input: operations['clips.update'].input,
		output: operations['clips.update'].output,
	},
	'clips.delete': {
		input: operations['clips.delete'].input,
		output: operations['clips.delete'].output,
	},
	'clips.render': {
		input: operations['clips.render'].input,
		output: operations['clips.render'].output,
	},
	'clips.share': {
		input: operations['clips.share'].input,
		output: operations['clips.share'].output,
	},
	'clips.stopSharing': {
		input: operations['clips.stopSharing'].input,
		output: operations['clips.stopSharing'].output,
	},
	'recordings.download': {
		input: operations['recordings.download'].input,
		output: operations['recordings.download'].output,
	},
	'clips.download': {
		input: operations['clips.download'].input,
		output: operations['clips.download'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'users.me': {
		riskLevel: 'read',
		description:
			'Returns the user represented by the provided API key or OAuth token.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Returns active users visible to the authenticated user.',
	},
	'seats.getMine': {
		riskLevel: 'read',
		description:
			"Returns the seats and role of the user represented by the API key or OAuth token and, when `feature` is\ngiven, whether each product area whose name contains it is on for the user, and why. Only customer-facing\nproduct areas are matched, never internal switches. The decision is the\nsame the web app makes: a setting for the user wins over a setting for the company, which wins over the\nuser's seats (any seat that turns it on is enough), which win over Demodesk's default.",
	},
	'seats.getForUser': {
		riskLevel: 'read',
		description:
			'Returns the same as `GET /me/feature-access`, for a user of the company of the API key owner.',
	},
	'users.lookup': {
		riskLevel: 'read',
		description:
			"Returns the status of the user of the API key owner's company with the given email, including users who\nwere deactivated (deleted from the company) or have not finished onboarding. Emails of other companies\nreturn `not_found`, the same as unknown ones.",
	},
	'userSettings.getMine': {
		riskLevel: 'read',
		description:
			'Returns the personal settings of the user represented by the API key or OAuth token, the same as\n*Settings > Personal* in the web app.',
	},
	'userSettings.updateMine': {
		riskLevel: 'destructive',
		description:
			'Changes the personal settings of the user represented by the API key or OAuth token. Only the fields in\nthe body are changed, and an empty body changes nothing. `null` is never a valid value: omit a field\ninstead of sending `null`. All changes of one request are saved together or not at all.',
	},
	'userSettings.get': {
		riskLevel: 'read',
		description:
			"Returns the personal settings of a user of the company of the API key owner, the same as\n`GET /me/settings` returns for the API key owner. This includes the user's keyword list and which of\ntheir meetings the notetaker records.",
	},
	'userSettings.update': {
		riskLevel: 'destructive',
		description:
			'Changes the personal settings of a user of the company of the API key owner, with the same fields,\nvalidation and effects as `PATCH /me/settings`.',
	},
	'companySettings.get': {
		riskLevel: 'read',
		description:
			'Returns the settings of the company of the API key owner, as in *Settings > Company* in the web app.\nEvery member of the company can read them. Only company admins can change them.',
	},
	'companySettings.update': {
		riskLevel: 'destructive',
		description:
			'Changes the settings of the company of the API key owner. Only company admins can change them; other\nusers get `403`. Only the fields in the body are changed, and an empty body changes nothing. `null` is\nnever a valid value: omit a field instead of sending `null`. All changes of one request are saved\ntogether or not at all.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'Returns the company groups readable by the owner of the API key.',
	},
	'groups.create': {
		riskLevel: 'destructive',
		description: 'Creates a group of the company. Requires a company admin.',
	},
	'groups.get': {
		riskLevel: 'read',
		description:
			'Returns one company group the owner of the API key can read, with its settings.',
	},
	'groups.update': {
		riskLevel: 'destructive',
		description:
			'Changes the settings of a group. Only the fields in the body are changed, and an empty body changes\nnothing. `null` is never a valid value: omit a field instead of sending `null`. The rules are checked\nagainst the group as it will look after the change, so a shared group can become restricted with its\nrecording access in a single request.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a group of the company, the same as deleting it in Settings > Groups.',
	},
	'groups.addMember': {
		riskLevel: 'destructive',
		description:
			'Adds a user to a restricted group of the company. The request has no body.',
	},
	'groups.removeMember': {
		riskLevel: 'destructive',
		description: 'Removes a user from a restricted group of the company.',
	},
	'groups.updateRecordingSettings': {
		riskLevel: 'destructive',
		description:
			"Changes whether the notetaker records the internal and external calendar meetings of every active member\nof a group, the same as changing each member's `recordInternalMeetings` and `recordExternalMeetings` with\n`PATCH /users/{userId}/settings`. Groups have no recording setting of their own, so users who\njoin the group later keep their own settings. Meetings hosted in Demodesk are recorded according to the\nsetting of their meeting type, not this one.",
	},
	'feedback.create': {
		riskLevel: 'destructive',
		description:
			'Records feedback about Demodesk from the owner of the API key. Any user can send feedback.',
	},
	'meetings.list': {
		riskLevel: 'read',
		description:
			'Returns meetings **visible to the owner of the API key**, whether or not they were recorded, ordered by start date (oldest first).',
	},
	'recordings.list': {
		riskLevel: 'read',
		description: 'Returns recordings **visible to the owner of the API key**.',
	},
	'recordings.get': {
		riskLevel: 'read',
		description:
			'Returns a single recording with detailed metadata and derived stats. Use recordings.download for the temporary media.',
	},
	'recordings.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a recording and everything derived from it.',
	},
	'transcripts.get': {
		riskLevel: 'read',
		description:
			'Returns the full transcript grouped into paragraphs and sentences.',
	},
	'transcripts.getMany': {
		riskLevel: 'read',
		description:
			'Returns transcripts for `n` recordings (`n` <= 100).\nResults are returned with a per-recording status.',
	},
	'summaries.list': {
		riskLevel: 'read',
		description: 'Returns generated summaries associated with the recording.',
	},
	'scorecards.list': {
		riskLevel: 'read',
		description:
			'Returns non-deleted scorecards associated with the recording.',
	},
	'clips.list': {
		riskLevel: 'read',
		description:
			'Returns the clips of a recording, sorted by start time. A recording has at most 100 clips, so the list\nis never paginated.',
	},
	'clips.create': {
		riskLevel: 'write',
		description:
			'Saves a passage of a recording as a clip, created by the owner of the API key.',
	},
	'clips.get': {
		riskLevel: 'read',
		description:
			'Returns one clip of a recording the owner of the API key can view.',
	},
	'clips.getShareLink': {
		riskLevel: 'destructive',
		description:
			'Get the public link for a clip with external access after its render is ready.',
	},
	'clips.update': {
		riskLevel: 'write',
		description:
			"Changes a clip. Only the fields in the body are changed, and an empty body changes nothing.\nA changed range snaps to whole transcript sentences and takes new lines from the transcript. It also\nremoves the clip's video. Call clips.render, poll clips.get until renderStatus is ready, and then call clips.download.",
	},
	'clips.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a clip and its video. The recording is not changed.',
	},
	'clips.render': {
		riskLevel: 'destructive',
		description:
			'Request a video render. Poll clips.get for renderStatus. Call clips.download only when it is ready. A failed render has no file to download.',
	},
	'clips.share': {
		riskLevel: 'destructive',
		description:
			"Shares the clip outside the company: `externalAccess` becomes `true`, and the clip's video is rendered\nlike with `POST /recording_clips/{clipId}/render`. `shareUrl` is `null` until `renderStatus` is\n`ready`. Poll clips.get for the status and use clips.getShareLink once ready. The recording itself stays private.",
	},
	'clips.stopSharing': {
		riskLevel: 'destructive',
		description:
			"Stops sharing the clip outside the company: `externalAccess` becomes `false` and `shareUrl` `null`, and\nthe clip's public link stops working. The clip's video is kept.",
	},
	'recordings.download': {
		riskLevel: 'read',
		description:
			'Download media as a file. The file must be ready and fit within the 25 MiB download limit.',
	},
	'clips.download': {
		riskLevel: 'read',
		description:
			'Download media as a file. The file must be ready and fit within the 25 MiB download limit.',
	},
} as const;
