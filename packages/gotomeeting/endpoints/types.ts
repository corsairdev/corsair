import { z } from 'zod';

const segment = z
	.string()
	.trim()
	.min(1)
	.refine((x) => !['.', '..'].includes(x) && !/[\\/\x00-\x1f\x7f]/.test(x));
// Opaque vendor metadata can hold any JSON value. Route-specific fields are typed separately.
const json = z.json();
const identifier = z.union([z.string().min(1), z.number().int()]);
// GoTo sends an empty text for a key it has none for.
const reportedKey = z.union([z.string(), z.number().int()]);
const longKey = z.union([
	z.number().int().nonnegative(),
	z
		.string()
		.regex(/^(?:0|[1-9][0-9]{0,18})$/)
		.refine((v) => BigInt(v) <= 9223372036854775807n),
]);
const pathId = segment.or(z.number().int());

const slot = z.strictObject({ startTime: z.string(), endTime: z.string() });
// A sequence replaces times with the first slot, a last date and a pattern.
const recurrence = {
	recurrenceStart: slot.optional(),
	recurrenceEnd: z.string().optional(),
	recurrencePattern: z.enum(['daily', 'weekly', 'monthly']).optional(),
};
function scheduled(v: {
	type?: string;
	times?: unknown[];
	recurrenceStart?: object;
	recurrenceEnd?: string;
	recurrencePattern?: string;
}) {
	const rule = [v.recurrenceStart, v.recurrenceEnd, v.recurrencePattern];
	return v.type === 'sequence'
		? !v.times && rule.every(Boolean)
		: !!v.times?.length && !rule.some(Boolean);
}
export const gotomeetingEndpointInputSchemas = {
	'identity.me': z.strictObject({}),
	'meetingReports.organizerAttendees': z.strictObject({
		organizerKey: pathId,
		startDate: z.string(),
		endDate: z.string(),
	}),
	'meetingReports.organizerHistory': z.strictObject({
		organizerKey: pathId,
		startDate: z.string(),
		endDate: z.string(),
	}),
	'meetingReports.organizerUpcoming': z.strictObject({ organizerKey: pathId }),
	'meetingSessions.remove': z.strictObject({
		organizerKey: pathId,
		sessionId: pathId,
	}),
	'meetingSessions.removeAttendees': z.strictObject({
		organizerKey: pathId,
		sessionId: pathId,
	}),
	'meetingSessions.deleteRecordings': z.strictObject({
		organizerKey: pathId,
		sessionId: pathId,
	}),
	'meetingReports.groupAttendees': z.strictObject({
		groupKey: pathId,
		startDate: z.string(),
		endDate: z.string(),
	}),
	'meetingReports.groupHistory': z.strictObject({
		groupKey: pathId,
		startDate: z.string(),
		endDate: z.string(),
	}),
	'meetingReports.groupUpcoming': z.strictObject({ groupKey: pathId }),
	'meetings.history': z.strictObject({
		startDate: z.string(),
		endDate: z.string(),
	}),
	'meetings.historyById': z.strictObject({
		meetingId: pathId,
		startDate: z.string().optional(),
		endDate: z.string().optional(),
		firstResult: z.number().int().nonnegative().optional(),
		maxResults: z.number().int().positive().optional(),
	}),
	'meetings.upcoming': z.strictObject({}),
	'meetings.create': z.strictObject({
		body: z
			.strictObject({
				subject: z.string(),
				starttime: z.string(),
				endtime: z.string(),
				passwordrequired: z.boolean(),
				conferencecallinfo: z.string(),
				timezonekey: identifier.optional(),
				meetingtype: z.enum(['immediate', 'recurring', 'scheduled']),
				coorganizerKeys: z.array(identifier.transform(String)).optional(),
			})
			.omit({ coorganizerKeys: true }),
	}),
	'meetings.createWithCoorganizers': z.strictObject({
		body: z.strictObject({
			subject: z.string(),
			starttime: z.string(),
			endtime: z.string(),
			passwordrequired: z.boolean(),
			conferencecallinfo: z.string(),
			timezonekey: identifier.optional(),
			meetingtype: z.enum(['immediate', 'recurring', 'scheduled']),
			coorganizerKeys: z.array(identifier.transform(String)).optional(),
		}),
	}),
	'meetings.get': z.strictObject({ meetingId: pathId }),
	'meetings.cancel': z.strictObject({ meetingId: pathId }),
	'meetings.replace': z.strictObject({
		meetingId: pathId,
		body: z.strictObject({
			subject: z.string(),
			starttime: z.string(),
			endtime: z.string(),
			passwordrequired: z.boolean(),
			conferencecallinfo: z.string(),
			timezonekey: identifier.optional(),
			meetingtype: z.enum(['immediate', 'recurring', 'scheduled']),
			coorganizerKeys: z.array(identifier.transform(String)).optional(),
		}),
	}),
	'meetings.getHostUrl': z.strictObject({ meetingId: pathId }),
	'meetings.attendees': z.strictObject({ meetingId: pathId }),
	'meetings.profile': z.strictObject({ userKey: identifier }),
	'webinars.listForAccount': z.strictObject({
		accountKey: pathId,
		fromTime: z.string(),
		toTime: z.string(),
		page: z.number().int().nonnegative().optional(),
		size: z.number().int().positive().max(200).optional(),
	}),
	'webinarSessions.listForOrganizer': z.strictObject({
		organizerKey: pathId,
		fromTime: z.string(),
		toTime: z.string(),
		page: z.number().int().nonnegative().optional(),
		size: z.number().int().positive().max(200).optional(),
	}),
	'webinars.list': z.strictObject({
		organizerKey: pathId,
		fromTime: z.string(),
		toTime: z.string(),
		page: z.number().int().nonnegative().optional(),
		size: z.number().int().positive().max(200).optional(),
	}),
	'webinars.create': z.strictObject({
		organizerKey: pathId,
		body: z
			.strictObject({
				subject: z.string(),
				description: z.string().optional(),
				times: z.array(slot).optional(),
				...recurrence,
				timeZone: z.string().optional(),
				type: z.string().optional(),
				locale: z
					.enum(['en_US', 'de_DE', 'es_ES', 'fr_FR', 'it_IT', 'zh_CN'])
					.optional(),
				isPasswordProtected: z.boolean().optional(),
				recordingAssetKey: identifier.optional(),
				isOndemand: z.boolean().optional(),
				isBreakout: z.boolean().optional(),
				experienceType: z.string().optional(),
				emailSettings: z
					.strictObject({
						confirmationEmail: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
						reminderEmail: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
						absenteeFollowUpEmail: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
						attendeeFollowUpEmail: z
							.strictObject({
								includeCertificate: z.boolean().optional(),
								enabled: z.boolean().optional(),
							})
							.optional(),
					})
					.optional(),
			})
			.refine(scheduled, { path: ['times'] }),
	}),
	'webinars.schedule': z.strictObject({
		organizerKey: pathId,
		body: z
			.strictObject({
				subject: z.string(),
				description: z.string().optional(),
				times: z.array(slot).optional(),
				...recurrence,
				timeZone: z.string().optional(),
				type: z.string().optional(),
				locale: z
					.enum(['en_US', 'de_DE', 'es_ES', 'fr_FR', 'it_IT', 'zh_CN'])
					.optional(),
				isPasswordProtected: z.boolean().optional(),
				recordingAssetKey: identifier.optional(),
				isOndemand: z.boolean().optional(),
				isBreakout: z.boolean().optional(),
				experienceType: z.string().optional(),
				emailSettings: z
					.strictObject({
						confirmationEmail: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
						reminderEmail: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
						absenteeFollowUpEmail: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
						attendeeFollowUpEmail: z
							.strictObject({
								includeCertificate: z.boolean().optional(),
								enabled: z.boolean().optional(),
							})
							.optional(),
					})
					.optional(),
			})
			.omit({ emailSettings: true })
			.refine(scheduled, { path: ['times'] }),
	}),
	'webinars.inSession': z.strictObject({
		organizerKey: pathId,
		fromTime: z.string().optional(),
		toTime: z.string(),
	}),
	'webinars.get': z.strictObject({ organizerKey: pathId, webinarKey: pathId }),
	'webinars.replace': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		notifyParticipants: z.boolean().optional(),
		body: z
			.strictObject({
				subject: z.string().optional(),
				description: z.string().optional(),
				times: z
					.array(z.strictObject({ startTime: z.string(), endTime: z.string() }))
					.optional(),
				timeZone: z.string().optional(),
				locale: z
					.enum(['en_US', 'de_DE', 'es_ES', 'fr_FR', 'it_IT', 'zh_CN'])
					.optional(),
				emailSettings: z
					.strictObject({
						confirmationEmail: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
						reminderEmail: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
						absenteeFollowUpEmail: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
						attendeeFollowUpEmail: z
							.strictObject({
								includeCertificate: z.boolean().optional(),
								enabled: z.boolean().optional(),
							})
							.optional(),
					})
					.optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'webinars.cancel': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		sendCancellationEmails: z.boolean().optional(),
		deleteAll: z.boolean().optional(),
	}),
	'webinars.attendees': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		page: z.number().int().nonnegative().optional(),
		size: z.number().int().positive().max(200).optional(),
	}),
	'coorganizers.list': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
	}),
	'coorganizers.invite': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		body: z
			.array(
				z.strictObject({
					external: z.boolean(),
					organizerKey: identifier.optional(),
					givenName: z.string().optional(),
					email: z.string().optional(),
				}),
			)
			.min(1)
			.refine((v) =>
				v.every((o) =>
					o.external ? Boolean(o.email && o.givenName) : !!o.organizerKey,
				),
			),
	}),
	'coorganizers.remove': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		coorganizerKey: pathId,
		external: z.boolean().optional(),
	}),
	'coorganizers.resendInvitation': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		coorganizerKey: pathId,
		external: z.boolean().optional(),
	}),
	'webinars.times': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
	}),
	'panelists.list': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
	}),
	'panelists.invite': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		body: z
			.array(z.strictObject({ email: z.string(), name: z.string() }))
			.min(1),
	}),
	'webinars.getAudio': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
	}),
	'webinars.updateAudio': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		notifyParticipants: z.boolean().optional(),
		body: z.strictObject({
			type: z.enum(['PSTN', 'VOIP', 'Hybrid', 'Private']),
			pstnInfo: z
				.strictObject({
					tollFreeCountries: z
						.array(
							z.enum([
								'AE',
								'AR',
								'AT',
								'AU',
								'BE',
								'BG',
								'BH',
								'BR',
								'BY',
								'CA',
								'CH',
								'CL',
								'CN',
								'CO',
								'CZ',
								'DE',
								'DK',
								'ES',
								'FI',
								'FR',
								'GB',
								'GR',
								'HK',
								'HU',
								'ID',
								'IE',
								'IL',
								'IN',
								'IS',
								'IT',
								'JP',
								'KR',
								'LU',
								'MX',
								'MY',
								'NL',
								'NO',
								'NZ',
								'PA',
								'PE',
								'PH',
								'PL',
								'PT',
								'RO',
								'RU',
								'SA',
								'SE',
								'SG',
								'TH',
								'TR',
								'TW',
								'UA',
								'US',
								'UY',
								'VN',
								'ZA',
							]),
						)
						.optional(),
					tollCountries: z
						.array(
							z.enum([
								'AT',
								'AU',
								'BE',
								'CA',
								'CH',
								'DE',
								'DK',
								'ES',
								'FI',
								'FR',
								'GB',
								'IE',
								'IT',
								'NL',
								'NO',
								'NZ',
								'SE',
								'US',
							]),
						)
						.optional(),
				})
				.optional(),
			privateInfo: z
				.strictObject({
					attendee: z.string(),
					organizer: z.string().optional(),
					panelist: z.string().optional(),
				})
				.optional(),
		}),
	}),
	'webinars.performance': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
	}),
	'webinars.getStartUrl': z.strictObject({ webinarKey: pathId }),
	'webinars.copy': z.strictObject({
		webinarKey: pathId,
		body: z.strictObject({
			subject: z.string().optional(),
			description: z.string().optional(),
			type: z.string().optional(),
			recordingAssetKey: identifier.optional(),
			isOndemand: z.boolean().optional(),
			locale: z
				.enum(['en_US', 'de_DE', 'es_ES', 'fr_FR', 'it_IT', 'zh_CN'])
				.optional(),
			emailSettings: z
				.strictObject({
					confirmationEmail: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
					reminderEmail: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
					absenteeFollowUpEmail: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
					attendeeFollowUpEmail: z
						.strictObject({
							includeCertificate: z.boolean().optional(),
							enabled: z.boolean().optional(),
						})
						.optional(),
				})
				.optional(),
			times: z
				.array(z.strictObject({ startTime: z.string(), endTime: z.string() }))
				.optional(),
			timeZone: z.string().optional(),
		}),
	}),
	'registrants.register': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		resendConfirmation: z.boolean().optional(),
		body: z.strictObject({
			firstName: z.string(),
			lastName: z.string(),
			email: z.string(),
			source: z.string().optional(),
			address: z.string().optional(),
			city: z.string().optional(),
			state: z.string().optional(),
			zipCode: z.string().optional(),
			country: z.string().optional(),
			phone: z.string().optional(),
			organization: z.string().optional(),
			jobTitle: z.string().optional(),
			questionsAndComments: z.string().optional(),
			industry: z.string().optional(),
			numberOfEmployees: z.string().optional(),
			purchasingTimeFrame: z.string().optional(),
			purchasingRole: z.string().optional(),
			responses: z
				.array(
					z.strictObject({
						questionKey: longKey,
						responseText: z.string().optional(),
						answerKey: longKey.optional(),
					}),
				)
				.optional(),
		}),
	}),
	'registrants.list': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		page: z.number().int().nonnegative().optional(),
		limit: z.number().int().positive().max(200).optional(),
	}),
	'registrants.cancel': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		registrantKey: pathId,
	}),
	'registrants.get': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		registrantKey: pathId,
	}),
	'registrants.fields': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
	}),
	'webinarSessions.list': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		page: z.number().int().nonnegative().optional(),
		size: z.number().int().positive().max(200).optional(),
	}),
	'webinarSessions.get': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		sessionKey: pathId,
	}),
	'webinarSessions.attendees': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		sessionKey: pathId,
	}),
	'webinarSessions.attendee': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		sessionKey: pathId,
		registrantKey: pathId,
	}),
	'webinarSessions.pollAnswers': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		sessionKey: pathId,
		registrantKey: pathId,
	}),
	'webinarSessions.questionsByAttendee': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		sessionKey: pathId,
		registrantKey: pathId,
	}),
	'webinarSessions.surveyAnswers': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		sessionKey: pathId,
		registrantKey: pathId,
	}),
	'webinarSessions.performance': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		sessionKey: pathId,
	}),
	'webinarSessions.polls': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		sessionKey: pathId,
	}),
	'webinarSessions.questions': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		sessionKey: pathId,
	}),
	'webinarSessions.surveys': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		sessionKey: pathId,
	}),
	'panelists.resendInvitation': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		panelistKey: pathId,
	}),
	'panelists.remove': z.strictObject({
		organizerKey: pathId,
		webinarKey: pathId,
		panelistKey: pathId,
	}),
	'recordings.search': z.strictObject({
		page: z.number().int().nonnegative().optional(),
		size: z.number().int().positive().max(200).optional(),
		includes: z.array(z.enum(['recordingShareUrl', 'webinarKey'])).optional(),
		body: z.strictObject({
			accountKey: identifier,
			name: z.string().optional(),
			sortField: z.string().optional(),
			sortOrder: z.string().optional(),
		}),
	}),
	'recordings.searchForAccount': z.strictObject({
		accountKey: pathId,
		page: z.number().int().nonnegative().optional(),
		size: z.number().int().positive().max(200).optional(),
		includes: z.array(z.enum(['recordingShareUrl', 'webinarKey'])).optional(),
		body: z.strictObject({
			organizerKey: identifier,
			name: z.string().optional(),
			sortField: z.string().optional(),
			sortOrder: z.string().optional(),
			fromTime: z.string().optional(),
			toTime: z.string().optional(),
		}),
	}),
	'recordings.list': z.strictObject({
		webinarKey: pathId,
		page: z.number().int().nonnegative().optional(),
		limit: z.number().int().positive().max(200).optional(),
	}),
	'webinarHooks.createSigningKey': z.strictObject({
		body: z.strictObject({ validFrom: z.string().optional() }).optional(),
	}),
	'webinarHooks.list': z.strictObject({ product: z.enum(['g2w']) }),
	'webinarHooks.get': z.strictObject({ webhookKey: pathId }),
	'webinarHooks.listSubscriptions': z.strictObject({
		product: z.enum(['g2w']),
	}),
	'webinarHooks.getSubscription': z.strictObject({
		userSubscriptionsKey: pathId,
	}),
	'trainings.create': z.strictObject({
		organizerKey: pathId,
		body: z
			.strictObject({
				name: z.string(),
				description: z.string().optional(),
				timeZone: z.string(),
				times: z.array(
					z.strictObject({ startDate: z.string(), endDate: z.string() }),
				),
				registrationSettings: z
					.strictObject({
						disableConfirmationEmail: z.boolean(),
						disableWebRegistration: z.boolean(),
					})
					.optional(),
				organizers: z.array(longKey).optional(),
			})
			.refine((v) => v.times.length > 0, { path: ['times'] }),
	}),
	'trainings.schedule': z.strictObject({
		organizerKey: pathId,
		body: z
			.strictObject({
				name: z.string(),
				description: z.string().optional(),
				timeZone: z.string(),
				times: z.array(
					z.strictObject({ startDate: z.string(), endDate: z.string() }),
				),
				registrationSettings: z
					.strictObject({
						disableConfirmationEmail: z.boolean(),
						disableWebRegistration: z.boolean(),
					})
					.optional(),
				organizers: z.array(longKey).optional(),
			})
			.omit({ organizers: true, registrationSettings: true })
			.refine((v) => v.times.length > 0, { path: ['times'] }),
	}),
	'trainings.list': z.strictObject({ organizerKey: pathId }),
	'trainings.get': z.strictObject({
		organizerKey: pathId,
		trainingKey: pathId,
	}),
	'trainings.cancel': z.strictObject({
		organizerKey: pathId,
		trainingKey: pathId,
	}),
	'trainings.getManageUrl': z.strictObject({
		organizerKey: pathId,
		trainingKey: pathId,
	}),
	'trainings.updateDetails': z.strictObject({
		organizerKey: pathId,
		trainingKey: pathId,
		body: z.strictObject({
			name: z.string(),
			description: z.string().optional(),
		}),
	}),
	'trainings.organizers': z.strictObject({
		organizerKey: pathId,
		trainingKey: pathId,
	}),
	'trainings.replaceOrganizers': z.strictObject({
		organizerKey: pathId,
		trainingKey: pathId,
		body: z.strictObject({
			organizers: z.array(longKey),
			notifyOrganizers: z.boolean().optional(),
		}),
	}),
	'trainingRecordings.list': z.strictObject({ trainingKey: pathId }),
	'trainingRecordings.downloadUrl': z.strictObject({
		trainingKey: pathId,
		recordingId: pathId,
	}),
	'trainingRegistrants.register': z.strictObject({
		organizerKey: pathId,
		trainingKey: pathId,
		body: z.strictObject({
			email: z.string(),
			givenName: z.string(),
			surname: z.string(),
		}),
	}),
	'trainingRegistrants.list': z.strictObject({
		organizerKey: pathId,
		trainingKey: pathId,
	}),
	'trainingRegistrants.get': z.strictObject({
		organizerKey: pathId,
		trainingKey: pathId,
		registrantKey: pathId,
	}),
	'trainingRegistrants.cancel': z.strictObject({
		organizerKey: pathId,
		trainingKey: pathId,
		registrantKey: pathId,
	}),
	'trainings.updateRegistration': z.strictObject({
		organizerKey: pathId,
		trainingKey: pathId,
		body: z.strictObject({
			disableConfirmationEmail: z.boolean(),
			disableWebRegistration: z.boolean(),
		}),
	}),
	'trainings.getStartUrl': z.strictObject({
		organizerKey: pathId,
		trainingKey: pathId,
	}),
	'trainings.getHostUrl': z.strictObject({ trainingKey: pathId }),
	'trainings.updateTimes': z.strictObject({
		organizerKey: pathId,
		trainingKey: pathId,
		body: z
			.strictObject({
				timeZone: z.string(),
				times: z.array(
					z.strictObject({ startDate: z.string(), endDate: z.string() }),
				),
				notifyRegistrants: z.boolean().optional(),
				notifyTrainers: z.boolean().optional(),
			})
			.refine((v) => v.times.length > 0, { path: ['times'] }),
	}),
	'trainingReports.sessions': z.strictObject({
		organizerKey: pathId,
		body: z.strictObject({ startDate: z.string(), endDate: z.string() }),
	}),
	'trainingReports.attendees': z.strictObject({
		organizerKey: pathId,
		sessionKey: pathId,
	}),
	'trainingReports.sessionsByTraining': z.strictObject({
		organizerKey: pathId,
		trainingKey: pathId,
	}),
	'trainingReports.tests': z.strictObject({
		trainingKey: pathId,
		sessionKey: identifier.optional(),
		page: z.number().int().nonnegative().optional(),
		size: z.number().int().positive().max(200).optional(),
		sort: z
			.array(z.enum(['questionnaireKey', 'questionnaireVersion']))
			.optional(),
	}),
	'trainingReports.polls': z.strictObject({
		trainingKey: pathId,
		sessionKey: identifier.optional(),
		page: z.number().int().nonnegative().optional(),
		size: z.number().int().positive().max(200).optional(),
		sort: z
			.array(z.enum(['questionnaireKey', 'questionnaireVersion']))
			.optional(),
	}),
	'trainingReports.surveys': z.strictObject({
		trainingKey: pathId,
		sessionKey: identifier.optional(),
		page: z.number().int().nonnegative().optional(),
		size: z.number().int().positive().max(200).optional(),
		sort: z
			.array(z.enum(['questionnaireKey', 'questionnaireVersion']))
			.optional(),
	}),
	'trainingReports.testSubmissions': z.strictObject({
		trainingKey: pathId,
		sessionKey: identifier.optional(),
		questionnaireKey: identifier.optional(),
		questionnaireVersion: z.string().optional(),
		page: z.number().int().nonnegative().optional(),
		size: z.number().int().positive().max(200).optional(),
		sort: z
			.array(
				z.enum([
					'questionnaireKey',
					'questionnaireVersion',
					'questionVersion',
					'deliveryTime',
					'questionKey',
					'questionType',
					'userKey',
				]),
			)
			.optional(),
	}),
	'trainingReports.pollSubmissions': z.strictObject({
		trainingKey: pathId,
		sessionKey: identifier.optional(),
		questionnaireKey: identifier.optional(),
		questionnaireVersion: z.string().optional(),
		page: z.number().int().nonnegative().optional(),
		size: z.number().int().positive().max(200).optional(),
		sort: z
			.array(
				z.enum([
					'questionnaireKey',
					'questionnaireVersion',
					'questionVersion',
					'deliveryTime',
					'questionKey',
					'questionType',
					'userKey',
				]),
			)
			.optional(),
	}),
	'trainingReports.surveySubmissions': z.strictObject({
		trainingKey: pathId,
		sessionKey: identifier.optional(),
		questionnaireKey: identifier.optional(),
		questionnaireVersion: z.string().optional(),
		page: z.number().int().nonnegative().optional(),
		size: z.number().int().positive().max(200).optional(),
		sort: z
			.array(
				z.enum([
					'questionnaireKey',
					'questionnaireVersion',
					'questionVersion',
					'deliveryTime',
					'questionKey',
					'questionType',
					'userKey',
				]),
			)
			.optional(),
	}),
};
export const gotomeetingEndpointOutputSchemas = {
	'identity.me': z.looseObject({
		id: identifier,
		userName: z.string().nullish(),
		name: z
			.looseObject({
				givenName: z.string().nullish(),
				familyName: z.string().nullish(),
			})
			.nullish(),
		accounts: z
			.array(
				z.looseObject({
					id: reportedKey.nullish(),
					key: reportedKey.nullish(),
				}),
			)
			.nullish(),
	}),
	'meetingReports.organizerAttendees': z.array(
		z.looseObject({
			lastName: z.string().nullish(),
			groupName: z.string().nullish(),
			numAttendees: z.number().nullish(),
			attendeeName: z.string().nullish(),
			subject: z.string().nullish(),
			endTime: z.string().nullish(),
			conferenceCallInfo: z.string().nullish(),
			organizerkey: reportedKey.nullish(),
			startTime: z.string().nullish(),
			meetingInstanceKey: reportedKey.nullish(),
			duration: z.number().nullish(),
			newMeetingId: reportedKey.nullish(),
			email: z.string().nullish(),
			joinTime: z.string().nullish(),
			name: z.string().nullish(),
			leaveTime: z.string().nullish(),
			attendeeEmail: z.string().nullish(),
			meetingId: reportedKey.nullish(),
			meetingType: z.string().nullish(),
			firstName: z.string().nullish(),
			newStartTime: z.array(z.string()).nullish(),
			newEndTime: z.array(z.string()).nullish(),
		}),
	),
	'meetingReports.organizerHistory': z.array(
		z.looseObject({
			startTime: z.string().nullish(),
			lastName: z.string().nullish(),
			duration: z.string().nullish(),
			numAttendees: z.string().nullish(),
			accountKey: reportedKey.nullish(),
			email: z.string().nullish(),
			sessionId: reportedKey.nullish(),
			subject: z.string().nullish(),
			locale: z.string().nullish(),
			organizerKey: reportedKey.nullish(),
			meetingId: reportedKey.nullish(),
			meetingType: z.string().nullish(),
			firstName: z.string().nullish(),
			endTime: z.string().nullish(),
			conferenceCallInfo: z.string().nullish(),
			recording: z
				.looseObject({
					transcriptUrl: z.string().nullish(),
					aiSummaryUrl: z.string().nullish(),
					recordingName: z.string().nullish(),
					recordingId: reportedKey.nullish(),
					downloadUrl: z.string().nullish(),
					fileSize: z.number().nullish(),
					shareUrl: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'meetingReports.organizerUpcoming': z.array(
		z.looseObject({
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
			lastName: z.string().nullish(),
			accountKey: reportedKey.nullish(),
			passwordRequired: z.string().nullish(),
			email: z.string().nullish(),
			status: z.string().nullish(),
			subject: z.string().nullish(),
			locale: z.string().nullish(),
			organizerKey: reportedKey.nullish(),
			meetingId: reportedKey.nullish(),
			meetingType: z.string().nullish(),
			firstName: z.string().nullish(),
			conferenceCallInfo: z.string().nullish(),
			joinURL: z.string().nullish(),
		}),
	),
	'meetingSessions.remove': z.null(),
	'meetingSessions.removeAttendees': z.null(),
	'meetingSessions.deleteRecordings': z.null(),
	'meetingReports.groupAttendees': z.array(
		z.looseObject({
			lastName: z.string().nullish(),
			groupName: z.string().nullish(),
			numAttendees: z.number().nullish(),
			attendeeName: z.string().nullish(),
			subject: z.string().nullish(),
			endTime: z.string().nullish(),
			conferenceCallInfo: z.string().nullish(),
			organizerkey: reportedKey.nullish(),
			startTime: z.string().nullish(),
			meetingInstanceKey: reportedKey.nullish(),
			duration: z.number().nullish(),
			joinTime: z.string().nullish(),
			email: z.string().nullish(),
			leaveTime: z.string().nullish(),
			attendeeEmail: z.string().nullish(),
			organizerKey: reportedKey.nullish(),
			meetingId: reportedKey.nullish(),
			meetingType: z.string().nullish(),
			firstName: z.string().nullish(),
		}),
	),
	'meetingReports.groupHistory': z.array(
		z.looseObject({
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
			lastName: z.string().nullish(),
			duration: z.string().nullish(),
			numAttendees: z.string().nullish(),
			accountKey: reportedKey.nullish(),
			email: z.string().nullish(),
			subject: z.string().nullish(),
			locale: z.string().nullish(),
			organizerKey: reportedKey.nullish(),
			meetingId: reportedKey.nullish(),
			meetingType: z.string().nullish(),
			firstName: z.string().nullish(),
			groupName: z.string().nullish(),
		}),
	),
	'meetingReports.groupUpcoming': z.array(
		z.looseObject({
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
			lastName: z.string().nullish(),
			accountKey: reportedKey.nullish(),
			passwordRequired: z.string().nullish(),
			email: z.string().nullish(),
			status: z.string().nullish(),
			subject: z.string().nullish(),
			locale: z.string().nullish(),
			organizerKey: reportedKey.nullish(),
			meetingId: reportedKey.nullish(),
			meetingType: z.string().nullish(),
			firstName: z.string().nullish(),
			groupName: z.string().nullish(),
			joinURL: z.string().nullish(),
		}),
	),
	'meetings.history': z.array(
		z.looseObject({
			startTime: z.string().nullish(),
			lastName: z.string().nullish(),
			duration: z.string().nullish(),
			numAttendees: z.string().nullish(),
			accountKey: reportedKey.nullish(),
			email: z.string().nullish(),
			sessionId: reportedKey.nullish(),
			subject: z.string().nullish(),
			locale: z.string().nullish(),
			organizerKey: reportedKey.nullish(),
			meetingId: reportedKey.nullish(),
			meetingType: z.string().nullish(),
			firstName: z.string().nullish(),
			endTime: z.string().nullish(),
			conferenceCallInfo: z.string().nullish(),
			recording: z
				.looseObject({
					transcriptUrl: z.string().nullish(),
					aiSummaryUrl: z.string().nullish(),
					recordingName: z.string().nullish(),
					recordingId: reportedKey.nullish(),
					downloadUrl: z.string().nullish(),
					fileSize: z.number().nullish(),
					shareUrl: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'meetings.historyById': z.array(
		z.looseObject({
			startTime: z.string().nullish(),
			lastName: z.string().nullish(),
			duration: z.string().nullish(),
			numAttendees: z.string().nullish(),
			accountKey: reportedKey.nullish(),
			email: z.string().nullish(),
			sessionId: reportedKey.nullish(),
			subject: z.string().nullish(),
			locale: z.string().nullish(),
			organizerKey: reportedKey.nullish(),
			meetingId: reportedKey.nullish(),
			meetingType: z.string().nullish(),
			firstName: z.string().nullish(),
			endTime: z.string().nullish(),
			conferenceCallInfo: z.string().nullish(),
			recording: z
				.looseObject({
					transcriptUrl: z.string().nullish(),
					aiSummaryUrl: z.string().nullish(),
					recordingName: z.string().nullish(),
					recordingId: reportedKey.nullish(),
					downloadUrl: z.string().nullish(),
					fileSize: z.number().nullish(),
					shareUrl: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'meetings.upcoming': z.array(
		z.looseObject({
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
			lastName: z.string().nullish(),
			accountKey: reportedKey.nullish(),
			passwordRequired: z.string().nullish(),
			email: z.string().nullish(),
			status: z.string().nullish(),
			subject: z.string().nullish(),
			locale: z.string().nullish(),
			organizerKey: reportedKey.nullish(),
			meetingId: reportedKey.nullish(),
			meetingType: z.string().nullish(),
			firstName: z.string().nullish(),
			conferenceCallInfo: z.string().nullish(),
			joinURL: z.string().nullish(),
		}),
	),
	'meetings.create': z
		.array(
			z.looseObject({
				joinURL: z.string().nullish(),
				meetingid: reportedKey.nullish(),
				maxParticipants: z.number().nullish(),
				uniqueMeetingId: reportedKey.nullish(),
				conferenceCallInfo: z.string().nullish(),
			}),
		)
		.nullable(),
	'meetings.createWithCoorganizers': z
		.array(
			z.looseObject({
				joinURL: z.string().nullish(),
				meetingid: reportedKey.nullish(),
				maxParticipants: z.number().nullish(),
				uniqueMeetingId: reportedKey.nullish(),
				conferenceCallInfo: z.string().nullish(),
			}),
		)
		.nullable(),
	'meetings.get': z.array(
		z.union([
			z.looseObject({
				startTime: z.string().nullish(),
				endTime: z.string().nullish(),
				duration: z.number().nullish(),
				createTime: z.string().nullish(),
				passwordRequired: z.string().nullish(),
				status: z.string().nullish(),
				subject: z.string().nullish(),
				conferenceCallInfo: z.string().nullish(),
				maxParticipants: z.number().nullish(),
				meetingId: reportedKey.nullish(),
				meetingKey: reportedKey.nullish(),
				meetingType: z.string().nullish(),
				uniqueMeetingId: reportedKey.nullish(),
				coorganizerKeys: z.array(identifier).nullish(),
				joinURL: z.string().nullish(),
			}),
			z.looseObject({
				startTime: z.string().nullish(),
				endTime: z.string().nullish(),
				duration: z.string().nullish(),
				createTime: z.string().nullish(),
				passwordRequired: z.string().nullish(),
				status: z.string().nullish(),
				subject: z.string().nullish(),
				conferenceCallInfo: z.string().nullish(),
				maxParticipants: z.number().nullish(),
				meetingId: reportedKey.nullish(),
				meetingKey: reportedKey.nullish(),
				meetingType: z.string().nullish(),
				uniqueMeetingId: reportedKey.nullish(),
				coorganizerKeys: z.array(identifier).nullish(),
				joinURL: z.string().nullish(),
			}),
		]),
	),
	'meetings.cancel': z.null(),
	'meetings.replace': z.null(),
	'meetings.getHostUrl': z
		.looseObject({ hostURL: z.string().nullish() })
		.refine((value) => Object.keys(value).length > 0),
	'meetings.attendees': z.array(
		z.looseObject({
			lastName: z.string().nullish(),
			groupName: z.string().nullish(),
			numAttendees: z.number().nullish(),
			attendeeName: z.string().nullish(),
			subject: z.string().nullish(),
			endTime: z.string().nullish(),
			conferenceCallInfo: z.string().nullish(),
			organizerkey: reportedKey.nullish(),
			startTime: z.string().nullish(),
			meetingInstanceKey: reportedKey.nullish(),
			duration: z.number().nullish(),
			email: z.string().nullish(),
			joinTime: z.string().nullish(),
			name: z.string().nullish(),
			leaveTime: z.string().nullish(),
			attendeeEmail: z.string().nullish(),
			meetingId: reportedKey.nullish(),
			meetingType: z.string().nullish(),
			firstName: z.string().nullish(),
		}),
	),
	'meetings.profile': z.array(
		z.looseObject({
			userKey: reportedKey.nullish(),
			meetingId: reportedKey.nullish(),
			profileId: reportedKey.nullish(),
			theme: z.string().nullish(),
			showMeetMePage: z.boolean().nullish(),
		}),
	),
	'webinars.listForAccount': z
		.looseObject({
			_embedded: z.looseObject({
				webinars: z.array(
					z.looseObject({
						webinarKey: reportedKey.nullish(),
						webinarID: reportedKey.nullish(),
						organizerKey: reportedKey.nullish(),
						accountKey: reportedKey.nullish(),
						subject: z.string().nullish(),
						description: z.string().nullish(),
						times: z
							.array(
								z.looseObject({
									startTime: z.string().nullish(),
									endTime: z.string().nullish(),
								}),
							)
							.nullish(),
						timeZone: z.string().nullish(),
						locale: z.string().nullish(),
						approvalType: z.string().nullish(),
						registrationUrl: z.string().nullish(),
						impromptu: z.boolean().nullish(),
						isPasswordProtected: z.boolean().nullish(),
						recurrenceType: z.string().nullish(),
						experienceType: z.string().nullish(),
					}),
				),
			}),
			page: z
				.looseObject({
					size: z.number().nullish(),
					totalElements: z.number().nullish(),
					totalPages: z.number().nullish(),
					number: z.number().nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'webinarSessions.listForOrganizer': z
		.looseObject({
			_embedded: z.looseObject({
				sessionInfoResources: z.array(
					z.looseObject({
						sessionKey: reportedKey.nullish(),
						webinarKey: reportedKey.nullish(),
						webinarName: z.string().nullish(),
						startTime: z.string().nullish(),
						endTime: z.string().nullish(),
						registrantsAttended: z.number().nullish(),
						registrantCount: z.number().nullish(),
						accountKey: reportedKey.nullish(),
						creatingOrganizerKey: reportedKey.nullish(),
						creatingOrganizerName: z.string().nullish(),
						startingOrganizerKey: reportedKey.nullish(),
						startingOrganizerName: z.string().nullish(),
						totalPollCount: z.number().nullish(),
						timeZone: z.string().nullish(),
						experienceType: z.string().nullish(),
						webinarID: reportedKey.nullish(),
						webinarType: z.number().nullish(),
						numRegLinkClicks: z.number().nullish(),
						numOpenedInvitations: z.number().nullish(),
						includeCertificate: z.boolean().nullish(),
						followupEmailTriggered: z.boolean().nullish(),
					}),
				),
			}),
			page: z
				.looseObject({
					size: z.number().nullish(),
					totalElements: z.number().nullish(),
					totalPages: z.number().nullish(),
					number: z.number().nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'webinars.list': z
		.looseObject({
			_embedded: z.looseObject({
				webinars: z.array(
					z.looseObject({
						webinarKey: reportedKey.nullish(),
						webinarID: reportedKey.nullish(),
						organizerKey: reportedKey.nullish(),
						accountKey: reportedKey.nullish(),
						subject: z.string().nullish(),
						description: z.string().nullish(),
						times: z
							.array(
								z.looseObject({
									startTime: z.string().nullish(),
									endTime: z.string().nullish(),
								}),
							)
							.nullish(),
						timeZone: z.string().nullish(),
						locale: z.string().nullish(),
						approvalType: z.string().nullish(),
						registrationUrl: z.string().nullish(),
						impromptu: z.boolean().nullish(),
						isPasswordProtected: z.boolean().nullish(),
						recurrenceType: z.string().nullish(),
						experienceType: z.string().nullish(),
					}),
				),
			}),
			page: z
				.looseObject({
					size: z.number().nullish(),
					totalElements: z.number().nullish(),
					totalPages: z.number().nullish(),
					number: z.number().nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'webinars.create': z
		.looseObject({
			webinarKey: reportedKey.nullish(),
			recurrenceKey: reportedKey.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'webinars.schedule': z
		.looseObject({
			webinarKey: reportedKey.nullish(),
			recurrenceKey: reportedKey.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'webinars.inSession': z.array(
		z.looseObject({
			numberOfRegistrants: z.number().nullish(),
			times: z
				.array(
					z.looseObject({
						startTime: z.string().nullish(),
						endTime: z.string().nullish(),
					}),
				)
				.nullish(),
			description: z.string().nullish(),
			subject: z.string().nullish(),
			inSession: z.boolean().nullish(),
			organizerKey: reportedKey.nullish(),
			webinarKey: reportedKey.nullish(),
			webinarID: reportedKey.nullish(),
			timeZone: z.string().nullish(),
			registrationUrl: z.string().nullish(),
			experienceType: z.string().nullish(),
			coorganizers: z
				.array(
					z.looseObject({
						email: z.string().nullish(),
						organizerKey: reportedKey.nullish(),
					}),
				)
				.nullish(),
			organizerEmail: z.string().nullish(),
			organizerName: z.string().nullish(),
			impromptu: z.boolean().nullish(),
			isOndemand: z.boolean().nullish(),
		}),
	),
	'webinars.get': z
		.looseObject({
			webinarKey: reportedKey.nullish(),
			webinarID: reportedKey.nullish(),
			subject: z.string().nullish(),
			description: z.string().nullish(),
			organizerKey: reportedKey.nullish(),
			organizerEmail: z.string().nullish(),
			organizerName: z.string().nullish(),
			times: z
				.array(
					z.looseObject({
						startTime: z.string().nullish(),
						endTime: z.string().nullish(),
					}),
				)
				.nullish(),
			registrationUrl: z.string().nullish(),
			inSession: z.boolean().nullish(),
			impromptu: z.boolean().nullish(),
			type: z.string().nullish(),
			timeZone: z.string().nullish(),
			numberOfRegistrants: z.number().nullish(),
			registrationLimit: z.number().nullish(),
			locale: z.string().nullish(),
			accountKey: reportedKey.nullish(),
			recurrencePeriod: z.string().nullish(),
			experienceType: z.string().nullish(),
			isPasswordProtected: z.boolean().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'webinars.replace': z.null(),
	'webinars.cancel': z.null(),
	'webinars.attendees': z
		.looseObject({
			_embedded: z.looseObject({
				attendeeParticipationResponses: z.array(
					z.looseObject({
						registrantKey: reportedKey.nullish(),
						sessionKey: reportedKey.nullish(),
						email: z.string().nullish(),
						attendanceTimeInSeconds: z.number().nullish(),
						attendance: json.nullish(),
						firstName: z.string().nullish(),
						lastName: z.string().nullish(),
					}),
				),
			}),
			page: z
				.looseObject({
					size: z.number().nullish(),
					totalElements: z.number().nullish(),
					totalPages: z.number().nullish(),
					number: z.number().nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'coorganizers.list': z.array(
		z.looseObject({
			joinLink: z.string().nullish(),
			email: z.string().nullish(),
			memberKey: reportedKey.nullish(),
			external: z.boolean().nullish(),
			surname: z.string().nullish(),
			givenName: z.string().nullish(),
		}),
	),
	'coorganizers.invite': z
		.array(
			z.looseObject({
				joinLink: z.string().nullish(),
				email: z.string().nullish(),
				memberKey: reportedKey.nullish(),
				external: z.boolean().nullish(),
				surname: z.string().nullish(),
				givenName: z.string().nullish(),
			}),
		)
		.nullable(),
	'coorganizers.remove': z.null(),
	'coorganizers.resendInvitation': z.null(),
	'webinars.times': z.array(
		z.looseObject({
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
		}),
	),
	'panelists.list': z.array(
		z.looseObject({
			joinLink: z.string().nullish(),
			lastName: z.string().nullish(),
			email: z.string().nullish(),
			name: z.string().nullish(),
			panelistId: reportedKey.nullish(),
			firstName: z.string().nullish(),
		}),
	),
	'panelists.invite': z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				email: z.string().nullish(),
				joinLink: z.string().nullish(),
				panelistKey: reportedKey.nullish(),
			}),
		)
		.nullable(),
	'webinars.getAudio': z
		.looseObject({
			type: z.string().nullish(),
			confCallNumbers: z
				.record(
					z.string(),
					z.looseObject({
						accessCodes: z
							.looseObject({
								organizer: z.string().nullish(),
								panelist: z.string().nullish(),
								attendee: z.string().nullish(),
							})
							.nullish(),
						toll: z.string().nullish(),
						tollFree: z.string().nullish(),
					}),
				)
				.nullish(),
			privateInfo: z
				.looseObject({
					attendee: z.string().nullish(),
					organizer: z.string().nullish(),
					panelist: z.string().nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'webinars.updateAudio': z.null(),
	'webinars.performance': z.record(
		z.string(),
		z.looseObject({
			sessionInfo: z
				.looseObject({
					webinarName: z.string().nullish(),
					webinarId: reportedKey.nullish(),
					sessionKey: reportedKey.nullish(),
					timeZone: z.string().nullish(),
					experienceType: z.string().nullish(),
					recurrencePeriod: z.string().nullish(),
					startTime: z.string().nullish(),
					endTime: z.string().nullish(),
					registrationEmailOpenedCount: z.string().nullish(),
					registrationLinkClickedCount: z.string().nullish(),
				})
				.nullish(),
			attendance: z
				.looseObject({
					registrantCount: z.number().nullish(),
					percentageAttendance: z.number().nullish(),
					averageInterestRating: z.number().nullish(),
					averageAttentiveness: z.number().nullish(),
					averageAttendanceTimeSeconds: z.number().nullish(),
				})
				.nullish(),
			pollsAndSurveys: z
				.looseObject({
					pollCount: z.number().nullish(),
					surveyCount: z.number().nullish(),
					questionsAsked: z.number().nullish(),
					percentagePollsCompleted: z.number().nullish(),
					percentageSurveysCompleted: z.number().nullish(),
				})
				.nullish(),
		}),
	),
	'webinars.getStartUrl': z
		.looseObject({ startUrl: z.string().nullish() })
		.refine((value) => Object.keys(value).length > 0),
	'webinars.copy': z
		.looseObject({ webinarKey: reportedKey.nullish() })
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'registrants.register': z
		.looseObject({
			registrantKey: reportedKey.nullish(),
			joinUrl: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'registrants.list': z.union([
		z.array(
			z.looseObject({
				lastName: z.string().nullish(),
				email: z.string().nullish(),
				firstName: z.string().nullish(),
				registrantKey: reportedKey.nullish(),
				registrationDate: z.string().nullish(),
				status: z.string().nullish(),
				joinUrl: z.string().nullish(),
				timeZone: z.string().nullish(),
			}),
		),
		z.looseObject({
			data: z.array(
				z.looseObject({
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					firstName: z.string().nullish(),
					registrantKey: reportedKey.nullish(),
					registrationDate: z.string().nullish(),
					status: z.string().nullish(),
					joinUrl: z.string().nullish(),
					timeZone: z.string().nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z.number().nullish(),
			limit: z.number().nullish(),
			pageSize: z.number().nullish(),
		}),
	]),
	'registrants.cancel': z.null(),
	'registrants.get': z
		.looseObject({
			lastName: z.string().nullish(),
			email: z.string().nullish(),
			firstName: z.string().nullish(),
			registrantKey: reportedKey.nullish(),
			registrationDate: z.string().nullish(),
			source: z.string().nullish(),
			status: z.string().nullish(),
			joinUrl: z.string().nullish(),
			timeZone: z.string().nullish(),
			phone: z.string().nullish(),
			state: z.string().nullish(),
			city: z.string().nullish(),
			organization: z.string().nullish(),
			zipCode: z.string().nullish(),
			numberOfEmployees: z.string().nullish(),
			industry: z.string().nullish(),
			jobTitle: z.string().nullish(),
			purchasingRole: z.string().nullish(),
			implementationTimeFrame: z.string().nullish(),
			purchasingTimeFrame: z.string().nullish(),
			questionsAndComments: z.string().nullish(),
			employeeCount: z.string().nullish(),
			country: z.string().nullish(),
			address: z.string().nullish(),
			type: z.string().nullish(),
			unsubscribed: z.boolean().nullish(),
			responses: z
				.array(
					z.looseObject({
						answer: z.string().nullish(),
						question: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'registrants.fields': z
		.looseObject({
			questions: z
				.array(
					z.looseObject({
						questionKey: reportedKey.nullish(),
						question: z.string().nullish(),
						required: z.boolean().nullish(),
						type: z.string().nullish(),
						maxSize: z.number().nullish(),
						answers: z.array(json).nullish(),
					}),
				)
				.nullish(),
			fields: z
				.array(
					z.looseObject({
						field: z.string().nullish(),
						answers: z.array(json).nullish(),
						required: z.boolean().nullish(),
						maxSize: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'webinarSessions.list': z
		.looseObject({
			_embedded: z.looseObject({
				sessionInfoResources: z.array(
					z.looseObject({
						sessionKey: reportedKey.nullish(),
						webinarKey: reportedKey.nullish(),
						webinarName: z.string().nullish(),
						startTime: z.string().nullish(),
						endTime: z.string().nullish(),
						registrantsAttended: z.number().nullish(),
						registrantCount: z.number().nullish(),
						accountKey: reportedKey.nullish(),
						creatingOrganizerKey: reportedKey.nullish(),
						creatingOrganizerName: z.string().nullish(),
						startingOrganizerKey: reportedKey.nullish(),
						startingOrganizerName: z.string().nullish(),
						totalPollCount: z.number().nullish(),
						timeZone: z.string().nullish(),
						experienceType: z.string().nullish(),
						webinarID: reportedKey.nullish(),
						webinarType: z.number().nullish(),
						numRegLinkClicks: z.number().nullish(),
						numOpenedInvitations: z.number().nullish(),
						includeCertificate: z.boolean().nullish(),
						followupEmailTriggered: z.boolean().nullish(),
					}),
				),
			}),
			page: z
				.looseObject({
					size: z.number().nullish(),
					totalElements: z.number().nullish(),
					totalPages: z.number().nullish(),
					number: z.number().nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'webinarSessions.get': z.array(
		z.looseObject({
			registrantKey: reportedKey.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			email: z.string().nullish(),
			attendanceTimeInSeconds: z.number().nullish(),
			sessionKey: reportedKey.nullish(),
			attendance: z
				.array(
					z.looseObject({
						joinTime: z.string().nullish(),
						leaveTime: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'webinarSessions.attendees': z.array(
		z.looseObject({
			registrantKey: reportedKey.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			email: z.string().nullish(),
			attendanceTimeInSeconds: z.number().nullish(),
			sessionKey: reportedKey.nullish(),
			attendance: z
				.array(
					z.looseObject({
						joinTime: z.string().nullish(),
						leaveTime: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'webinarSessions.attendee': z
		.looseObject({
			lastName: z.string().nullish(),
			email: z.string().nullish(),
			firstName: z.string().nullish(),
			registrantKey: reportedKey.nullish(),
			registrationDate: z.string().nullish(),
			status: z.string().nullish(),
			joinUrl: z.string().nullish(),
			timeZone: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'webinarSessions.pollAnswers': z.array(
		z.looseObject({
			answer: z.string().nullish(),
			answers: z.array(z.string()).nullish(),
			question: z.string().nullish(),
		}),
	),
	'webinarSessions.questionsByAttendee': z.array(
		z.looseObject({
			answers: z
				.array(
					z.looseObject({
						answer: json.nullish(),
						answeredBy: z.string().nullish(),
						answererRole: z.string().nullish(),
						answerTime: z.string().nullish(),
						answererEmail: z.string().nullish(),
					}),
				)
				.nullish(),
			question: z.string().nullish(),
			askedBy: z.string().nullish(),
			askerKey: reportedKey.nullish(),
			dateAsked: z.string().nullish(),
		}),
	),
	'webinarSessions.surveyAnswers': z.array(
		z.looseObject({
			answer: z.string().nullish(),
			answers: z.array(z.string()).nullish(),
			question: z.string().nullish(),
		}),
	),
	'webinarSessions.performance': z
		.looseObject({
			sessionInfo: z
				.looseObject({
					webinarName: z.string().nullish(),
					webinarId: reportedKey.nullish(),
					sessionKey: reportedKey.nullish(),
					timeZone: z.string().nullish(),
					experienceType: z.string().nullish(),
					recurrencePeriod: z.string().nullish(),
					startTime: z.string().nullish(),
					endTime: z.string().nullish(),
					registrationEmailOpenedCount: z.string().nullish(),
					registrationLinkClickedCount: z.string().nullish(),
				})
				.nullish(),
			attendance: z
				.looseObject({
					registrantCount: z.number().nullish(),
					percentageAttendance: z.number().nullish(),
					averageInterestRating: z.number().nullish(),
					averageAttentiveness: z.number().nullish(),
					averageAttendanceTimeSeconds: z.number().nullish(),
				})
				.nullish(),
			pollsAndSurveys: z
				.looseObject({
					pollCount: z.number().nullish(),
					surveyCount: z.number().nullish(),
					questionsAsked: z.number().nullish(),
					percentagePollsCompleted: z.number().nullish(),
					percentageSurveysCompleted: z.number().nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'webinarSessions.polls': z.array(
		z.looseObject({
			responses: z
				.array(
					z.looseObject({
						text: z.string().nullish(),
						percentage: z.number().nullish(),
					}),
				)
				.nullish(),
			question: z.string().nullish(),
			numberOfResponses: z.number().nullish(),
		}),
	),
	'webinarSessions.questions': z.array(
		z.looseObject({
			answers: z
				.array(
					z.looseObject({
						answer: json.nullish(),
						answeredBy: z.string().nullish(),
						answererRole: z.string().nullish(),
						answerTime: z.string().nullish(),
						answererEmail: z.string().nullish(),
					}),
				)
				.nullish(),
			question: z.string().nullish(),
			askedBy: z.string().nullish(),
			askerKey: reportedKey.nullish(),
			dateAsked: z.string().nullish(),
		}),
	),
	'webinarSessions.surveys': z.array(
		z.looseObject({
			responses: z
				.array(
					z.looseObject({
						text: z.string().nullish(),
						percentage: z.number().nullish(),
					}),
				)
				.nullish(),
			question: z.string().nullish(),
			numberOfResponses: z.number().nullish(),
		}),
	),
	'panelists.resendInvitation': z.null(),
	'panelists.remove': z.null(),
	'recordings.search': z
		.looseObject({
			_embedded: z.looseObject({
				recordingAssets: z.array(
					z.looseObject({
						name: z.string().nullish(),
						recordingAssetKey: reportedKey.nullish(),
						productName: z.string().nullish(),
						createTime: z.string().nullish(),
						creatorKey: reportedKey.nullish(),
						accountKey: reportedKey.nullish(),
						totalReferenceCount: z.number().nullish(),
						mp4DownloadUrl: z.string().nullish(),
						transcriptDownloadUrl: z.string().nullish(),
						recordingShareUrl: z.string().nullish(),
						webinarKey: reportedKey.nullish(),
					}),
				),
			}),
			page: z
				.looseObject({
					size: z.number().nullish(),
					totalElements: z.number().nullish(),
					totalPages: z.number().nullish(),
					number: z.number().nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'recordings.searchForAccount': z
		.looseObject({
			_embedded: z.looseObject({
				recordingAssets: z.array(
					z.looseObject({
						name: z.string().nullish(),
						recordingAssetKey: reportedKey.nullish(),
						productName: z.string().nullish(),
						createTime: z.string().nullish(),
						creatorKey: reportedKey.nullish(),
						accountKey: reportedKey.nullish(),
						totalReferenceCount: z.number().nullish(),
						mp4DownloadUrl: z.string().nullish(),
						transcriptDownloadUrl: z.string().nullish(),
						recordingShareUrl: z.string().nullish(),
						webinarKey: reportedKey.nullish(),
					}),
				),
			}),
			page: z
				.looseObject({
					size: z.number().nullish(),
					totalElements: z.number().nullish(),
					totalPages: z.number().nullish(),
					number: z.number().nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'recordings.list': z
		.looseObject({
			data: z.array(
				z.looseObject({
					name: z.string().nullish(),
					recordingAssetKey: reportedKey.nullish(),
					productName: z.string().nullish(),
					createTime: z.string().nullish(),
					creatorKey: reportedKey.nullish(),
					accountKey: reportedKey.nullish(),
					totalReferenceCount: z.number().nullish(),
					mp4DownloadUrl: z.string().nullish(),
					transcriptDownloadUrl: z.string().nullish(),
					recordingShareUrl: z.string().nullish(),
					webinarKey: reportedKey.nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z.number().nullish(),
			pageSize: z.number().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'webinarHooks.createSigningKey': z
		.looseObject({
			id: reportedKey.nullish(),
			value: z.string().nullish(),
			validFrom: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'webinarHooks.list': z
		.looseObject({
			_embedded: z.looseObject({
				webhooks: z.array(
					z.looseObject({
						callbackUrl: z.string().nullish(),
						eventName: z.string().nullish(),
						eventVersion: z.string().nullish(),
						product: z.string().nullish(),
						webhookKey: reportedKey.nullish(),
						state: z.string().nullish(),
						createTime: z.string().nullish(),
					}),
				),
			}),
		})
		.refine((value) => Object.keys(value).length > 0),
	'webinarHooks.get': z
		.looseObject({
			callbackUrl: z.string().nullish(),
			eventName: z.string().nullish(),
			eventVersion: z.string().nullish(),
			product: z.string().nullish(),
			webhookKey: reportedKey.nullish(),
			state: z.string().nullish(),
			createTime: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'webinarHooks.listSubscriptions': z
		.looseObject({
			_embedded: z.looseObject({
				userSubscriptions: z.array(
					z.looseObject({
						callbackUrl: z.string().nullish(),
						eventName: z.string().nullish(),
						eventVersion: z.string().nullish(),
						product: z.string().nullish(),
						webhookKey: reportedKey.nullish(),
						userSubscriptionKey: reportedKey.nullish(),
						userSubscriptionState: z.string().nullish(),
						activationState: z.string().nullish(),
						createTime: z.string().nullish(),
					}),
				),
			}),
		})
		.refine((value) => Object.keys(value).length > 0),
	'webinarHooks.getSubscription': z
		.looseObject({
			callbackUrl: z.string().nullish(),
			eventName: z.string().nullish(),
			eventVersion: z.string().nullish(),
			product: z.string().nullish(),
			webhookKey: reportedKey.nullish(),
			userSubscriptionKey: reportedKey.nullish(),
			userSubscriptionState: z.string().nullish(),
			activationState: z.string().nullish(),
			createTime: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'trainings.create': reportedKey.nullable(),
	'trainings.schedule': reportedKey.nullable(),
	'trainings.list': z.array(
		z.looseObject({
			trainingId: reportedKey.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			timeZone: z.string().nullish(),
			times: z
				.array(
					z.looseObject({
						startDate: z.string().nullish(),
						endDate: z.string().nullish(),
					}),
				)
				.nullish(),
			organizers: z
				.array(
					z.looseObject({
						organizerKey: reportedKey.nullish(),
						email: z.string().nullish(),
						givenName: z.string().nullish(),
						surname: z.string().nullish(),
					}),
				)
				.nullish(),
			creatorKey: reportedKey.nullish(),
			registrationSettings: z
				.looseObject({
					disableConfirmationEmail: z
						.union([z.boolean(), z.string()])
						.nullish(),
					disableWebRegistration: z.union([z.boolean(), z.string()]).nullish(),
				})
				.nullish(),
			trainingKey: reportedKey.nullish(),
		}),
	),
	'trainings.get': z
		.looseObject({
			trainingId: reportedKey.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			timeZone: z.string().nullish(),
			times: z
				.array(
					z.looseObject({
						startDate: z.string().nullish(),
						endDate: z.string().nullish(),
					}),
				)
				.nullish(),
			organizers: z
				.array(
					z.looseObject({
						organizerKey: reportedKey.nullish(),
						email: z.string().nullish(),
						givenName: z.string().nullish(),
						surname: z.string().nullish(),
					}),
				)
				.nullish(),
			creatorKey: reportedKey.nullish(),
			registrationSettings: z
				.looseObject({
					disableConfirmationEmail: z
						.union([z.boolean(), z.string()])
						.nullish(),
					disableWebRegistration: z.union([z.boolean(), z.string()]).nullish(),
				})
				.nullish(),
			trainingKey: reportedKey.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'trainings.cancel': z.null(),
	'trainings.getManageUrl': z.string(),
	'trainings.updateDetails': z.null(),
	'trainings.organizers': z.array(
		z.looseObject({
			organizerKey: reportedKey.nullish(),
			email: z.string().nullish(),
			givenName: z.string().nullish(),
			surname: z.string().nullish(),
		}),
	),
	'trainings.replaceOrganizers': z.null(),
	'trainingRecordings.list': z
		.looseObject({
			recordingList: z
				.array(
					z.looseObject({
						recordingId: reportedKey.nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						registrationUrl: z.string().nullish(),
						downloadUrl: z.string().nullish(),
						startDate: z.string().nullish(),
						endDate: z.string().nullish(),
					}),
				)
				.nullish(),
			trainingKey: reportedKey.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'trainingRecordings.downloadUrl': z.url({ protocol: /^https$/ }),
	'trainingRegistrants.register': z
		.looseObject({
			joinUrl: z.string().nullish(),
			confirmationUrl: z.string().nullish(),
			registrantKey: reportedKey.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'trainingRegistrants.list': z.array(
		z.looseObject({
			email: z.string().nullish(),
			givenName: z.string().nullish(),
			surname: z.string().nullish(),
			status: z.string().nullish(),
			registrationDate: z.string().nullish(),
			joinUrl: z.string().nullish(),
			confirmationUrl: z.string().nullish(),
			registrantKey: reportedKey.nullish(),
			timeZone: z.string().nullish(),
			address: z.string().nullish(),
			city: z.string().nullish(),
			state: z.string().nullish(),
			zipCode: z.string().nullish(),
			country: z.string().nullish(),
			phone: z.string().nullish(),
			organization: z.string().nullish(),
			jobTitle: z.string().nullish(),
			questionsAndComments: z.string().nullish(),
			responses: z
				.array(
					z.looseObject({
						question: z.string().nullish(),
						answer: json.nullish(),
						text: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'trainingRegistrants.get': z
		.looseObject({
			email: z.string().nullish(),
			givenName: z.string().nullish(),
			surname: z.string().nullish(),
			status: z.string().nullish(),
			registrationDate: z.string().nullish(),
			joinUrl: z.string().nullish(),
			confirmationUrl: z.string().nullish(),
			registrantKey: reportedKey.nullish(),
			timeZone: z.string().nullish(),
			address: z.string().nullish(),
			city: z.string().nullish(),
			state: z.string().nullish(),
			zipCode: z.string().nullish(),
			country: z.string().nullish(),
			phone: z.string().nullish(),
			organization: z.string().nullish(),
			jobTitle: z.string().nullish(),
			questionsAndComments: z.string().nullish(),
			responses: z
				.array(
					z.looseObject({
						question: z.string().nullish(),
						answer: z.array(json).nullish(),
						text: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'trainingRegistrants.cancel': z.null(),
	'trainings.updateRegistration': z.null(),
	'trainings.getStartUrl': z.string(),
	'trainings.getHostUrl': z
		.looseObject({ hostURL: z.string().nullish() })
		.refine((value) => Object.keys(value).length > 0),
	'trainings.updateTimes': z
		.looseObject({
			notifiedRegistrants: z.number().nullish(),
			notifiedTrainers: z.number().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'trainingReports.sessions': z.array(
		z.looseObject({
			sessionKey: reportedKey.nullish(),
			trainingName: z.string().nullish(),
			sessionStartTime: z.string().nullish(),
			sessionEndTime: z.string().nullish(),
			attendanceCount: z.number().nullish(),
			duration: z.number().nullish(),
			organizers: z
				.array(
					z.looseObject({
						organizerKey: reportedKey.nullish(),
						email: z.string().nullish(),
						givenName: z.string().nullish(),
						surname: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'trainingReports.attendees': z.array(
		z.looseObject({
			givenName: z.string().nullish(),
			surname: z.string().nullish(),
			email: z.string().nullish(),
			timeInSession: z.number().nullish(),
			inSessionTimes: z
				.array(
					z.looseObject({
						joinTime: z.string().nullish(),
						leaveTime: z.string().nullish(),
						timeInPartOfSession: z.number().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'trainingReports.sessionsByTraining': z.array(
		z.looseObject({
			sessionKey: reportedKey.nullish(),
			trainingName: z.string().nullish(),
			sessionStartTime: z.string().nullish(),
			sessionEndTime: z.string().nullish(),
			attendanceCount: z.number().nullish(),
			duration: z.number().nullish(),
			organizers: z
				.array(
					z.looseObject({
						organizerKey: reportedKey.nullish(),
						email: z.string().nullish(),
						givenName: z.string().nullish(),
						surname: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'trainingReports.tests': z
		.looseObject({
			items: z.array(
				z.looseObject({
					questionnaireKey: reportedKey.nullish(),
					questionnaireValue: z.string().nullish(),
					questionnaireName: z.string().nullish(),
					createdBy: z.string().nullish(),
				}),
			),
			currentPage: z.number().nullish(),
			pageSize: z.number().nullish(),
			totalPages: z.number().nullish(),
			totalItems: z.number().nullish(),
			sort: z.array(z.string()).nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'trainingReports.polls': z
		.looseObject({
			items: z.array(
				z.looseObject({
					questionnaireKey: reportedKey.nullish(),
					questionnaireValue: z.string().nullish(),
					questionnaireName: z.string().nullish(),
					createdBy: z.string().nullish(),
				}),
			),
			currentPage: z.number().nullish(),
			pageSize: z.number().nullish(),
			totalPages: z.number().nullish(),
			totalItems: z.number().nullish(),
			sort: z.array(z.string()).nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'trainingReports.surveys': z
		.looseObject({
			items: z.array(
				z.looseObject({
					questionnaireKey: reportedKey.nullish(),
					questionnaireValue: z.string().nullish(),
					questionnaireName: z.string().nullish(),
					createdBy: z.string().nullish(),
				}),
			),
			currentPage: z.number().nullish(),
			pageSize: z.number().nullish(),
			totalPages: z.number().nullish(),
			totalItems: z.number().nullish(),
			sort: z.array(z.string()).nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'trainingReports.testSubmissions': z
		.looseObject({
			items: z.array(
				z.looseObject({
					questionKey: reportedKey.nullish(),
					questionVersion: z.string().nullish(),
					questionText: z.string().nullish(),
					questionType: z.string().nullish(),
					userKey: reportedKey.nullish(),
					deliveryTime: z.string().nullish(),
					answer: z
						.looseObject({
							answerText: z.string().nullish(),
							selectedOptions: json.nullish(),
							isCorrect: z.boolean().nullish(),
						})
						.nullish(),
				}),
			),
			currentPage: z.number().nullish(),
			pageSize: z.number().nullish(),
			totalPages: z.number().nullish(),
			totalItems: z.number().nullish(),
			sort: z.array(z.string()).nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'trainingReports.pollSubmissions': z
		.looseObject({
			items: z.array(
				z.looseObject({
					questionKey: reportedKey.nullish(),
					questionVersion: z.string().nullish(),
					questionText: z.string().nullish(),
					questionType: z.string().nullish(),
					userKey: reportedKey.nullish(),
					deliveryTime: z.string().nullish(),
					answer: z.looseObject({ selectedOptions: json.nullish() }).nullish(),
				}),
			),
			currentPage: z.number().nullish(),
			pageSize: z.number().nullish(),
			totalPages: z.number().nullish(),
			totalItems: z.number().nullish(),
			sort: z.array(z.string()).nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'trainingReports.surveySubmissions': z
		.looseObject({
			items: z.array(
				z.looseObject({
					questionKey: reportedKey.nullish(),
					questionVersion: z.string().nullish(),
					questionText: z.string().nullish(),
					questionType: z.string().nullish(),
					userKey: reportedKey.nullish(),
					deliveryTime: z.string().nullish(),
					answer: z
						.looseObject({
							answerText: z.string().nullish(),
							selectedOptions: json.nullish(),
						})
						.nullish(),
				}),
			),
			currentPage: z.number().nullish(),
			pageSize: z.number().nullish(),
			totalPages: z.number().nullish(),
			totalItems: z.number().nullish(),
			sort: z.array(z.string()).nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
};
