import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);
// Any JSON: the account's own settings and values, or a part the reference names without its fields.
// It differs per account, so a stricter type would refuse real records.
const openValue = z.json();
const openList = z.array(openValue);
// An ID in a reply can be empty.
const replyId = z.union([z.string(), z.number()]);
// Your own ID can hold a slash, such as customer/42. It is encoded in the address.
const ownId = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\\x00-\x1f\x7f]/.test(String(value)),
);
const when = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\d(T\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d))?$/,
		'Use a date such as 2026-12-31, or a time with its zone such as 2026-12-31T17:00:00Z',
	)
	.refine(
		(v) =>
			new Date(v.slice(0, 10) + 'T00:00:00Z').toJSON()?.slice(0, 10) ===
				v.slice(0, 10) && !Number.isNaN(Date.parse(v)),
		'Not a date on the calendar',
	);
// A trait can be text, a number, a date, a list or empty. The workspace decides.
const traits = z.record(z.string().min(1), openValue);
const participant = z.strictObject({
	type: z.enum(['admin', 'user']),
	id: identifier.describe('Vitally ID.'),
});
const message = z.strictObject({
	externalId: z.string().min(1).optional(),
	message: z.string().min(1).describe('HTML.'),
	from: participant,
	to: z.array(participant),
	timestamp: when.optional(),
	cc: z.array(participant).optional(),
	bcc: z.array(participant).optional(),
});
const oneIdentity = (v: {
	userId?: string;
	vitallyUserId?: string | number;
	email?: string;
}) =>
	[v.userId, v.vitallyUserId, v.email].filter((x) => x !== undefined).length ===
	1;
const meetingParticipant = z
	.strictObject({
		userId: z
			.string()
			.min(1)
			.optional()
			.describe('Your externalId of the user.'),
		vitallyUserId: identifier
			.optional()
			.describe('Vitally ID of a team member.'),
		email: z
			.string()
			.min(1)
			.optional()
			.describe('Address of someone who is not in Vitally.'),
		type: z.enum(['organizer', 'attendee']),
		responseStatus: z
			.enum(['needsAction', 'accepted', 'tentative', 'declined'])
			.optional(),
		isOrganizer: z.boolean().optional(),
	})
	.refine(oneIdentity, 'Send one of userId, vitallyUserId or email');
const monologue = z.strictObject({
	speaker: z.strictObject({
		externalId: z
			.string()
			.min(1)
			.describe('Any fixed name for this speaker in this transcript.'),
		email: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
	}),
	sentences: z.array(
		z.strictObject({
			text: z.string(),
			startTime: z.number().min(0).describe('Milliseconds from the start.'),
			endTime: z.number().min(0),
		}),
	),
});
const hasHint = (v: {
	calendarEventId?: string;
	iCalUID?: string;
	recorderCallId?: string;
	startDateTime?: string;
}) =>
	[v.calendarEventId, v.iCalUID, v.recorderCallId, v.startDateTime].some(
		(x) => x !== undefined,
	);
// Replies. Which fields come along depends on the record and the rights of the key, so all of them can be missing.
const adminReply = z.looseObject({
	id: replyId.nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	licenseStatus: z.string().nullish(),
	role: z.string().nullish(),
});
const refReply = z.looseObject({
	id: replyId.nullish(),
	name: z.string().nullish(),
});
const segmentReply = z.looseObject({
	id: replyId.nullish(),
	name: z.string().nullish(),
});
const keyroleReply = z.looseObject({
	vitallyUser: adminReply.nullish(),
	keyRole: openValue.nullish(),
});
const accountReply = z.looseObject({
	id: replyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	externalId: replyId.nullish(),
	name: z.string().nullish(),
	traits: openValue.nullish(),
	organizationId: replyId.nullish(),
	accountOwnerId: replyId.nullish(),
	mrr: z.union([z.number(), z.string()]).nullish(),
	nextRenewalDate: z.string().nullish(),
	churnedAt: z.string().nullish(),
	firstSeenTimestamp: z.string().nullish(),
	lastSeenTimestamp: z.string().nullish(),
	lastInboundMessageTimestamp: z.string().nullish(),
	lastOutboundMessageTimestamp: z.string().nullish(),
	trialEndDate: z.string().nullish(),
	usersCount: z.union([z.number(), z.string()]).nullish(),
	npsDetractorCount: z.union([z.number(), z.string()]).nullish(),
	npsPassiveCount: z.union([z.number(), z.string()]).nullish(),
	npsPromoterCount: z.union([z.number(), z.string()]).nullish(),
	npsScore: z.union([z.number(), z.string()]).nullish(),
	healthScore: z.union([z.number(), z.string()]).nullish(),
	csmId: replyId.nullish(),
	accountExecutiveId: replyId.nullish(),
	keyRoles: z.array(keyroleReply).nullish(),
	segments: z.array(segmentReply).nullish(),
});
const organizationReply = z.looseObject({
	id: replyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	externalId: replyId.nullish(),
	name: z.string().nullish(),
	traits: openValue.nullish(),
	organizationOwnerId: replyId.nullish(),
	mrr: z.union([z.number(), z.string()]).nullish(),
	firstPaidDate: z.string().nullish(),
	nextRenewalDate: z.string().nullish(),
	churnedAt: z.string().nullish(),
	trialEndDate: z.string().nullish(),
	usersCount: z.union([z.number(), z.string()]).nullish(),
	accountsCount: z.union([z.number(), z.string()]).nullish(),
	healthScore: z.union([z.number(), z.string()]).nullish(),
	csmId: replyId.nullish(),
	accountExecutiveId: replyId.nullish(),
	keyRoles: z.array(keyroleReply).nullish(),
	segments: z.array(segmentReply).nullish(),
	npsDetractorCount: z.union([z.number(), z.string()]).nullish(),
	npsPassiveCount: z.union([z.number(), z.string()]).nullish(),
	npsPromoterCount: z.union([z.number(), z.string()]).nullish(),
	npsScore: z.union([z.number(), z.string()]).nullish(),
});
const userReply = z.looseObject({
	id: replyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	externalId: replyId.nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	avatar: z.string().nullish(),
	traits: openValue.nullish(),
	firstKnown: z.string().nullish(),
	joinDate: z.string().nullish(),
	lastSeenTimestamp: z.string().nullish(),
	lastInboundMessageTimestamp: z.string().nullish(),
	lastOutboundMessageTimestamp: z.string().nullish(),
	npsLastScore: z.union([z.number(), z.string()]).nullish(),
	npsLastFeedback: z.string().nullish(),
	npsLastRespondedAt: z.string().nullish(),
	unsubscribedFromConversations: z.boolean().nullish(),
	unsubscribedFromConversationsAt: z.string().nullish(),
	deactivatedAt: z.string().nullish(),
	isPermanentlyBounced: z.boolean().nullish(),
	segments: z.array(segmentReply).nullish(),
	accounts: z.array(refReply).nullish(),
	organizations: z.array(refReply).nullish(),
});
const mpersonReply = z.looseObject({
	id: replyId.nullish(),
	email: z.string().nullish(),
	type: z.string().nullish(),
	responseStatus: z.string().nullish(),
	vitallyUser: adminReply.nullish(),
	user: refReply.nullish(),
});
const meetingReply = z.looseObject({
	id: replyId.nullish(),
	externalId: replyId.nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	location: z.string().nullish(),
	startDate: z.string().nullish(),
	startDateTime: z.string().nullish(),
	startTimeZone: z.string().nullish(),
	endDate: z.string().nullish(),
	endDateTime: z.string().nullish(),
	endTimeZone: z.string().nullish(),
	externalStatus: z.string().nullish(),
	recordingUrl: z.string().nullish(),
	recordingUrlFormatted: z.string().nullish(),
	joiningInstructionsUri: z.string().nullish(),
	videoConferenceUri: z.string().nullish(),
	phoneConferenceNumbers: openList.nullish(),
	conferenceSolution: openValue.nullish(),
	summary: z.string().nullish(),
	keyPoints: openList.nullish(),
	riskAssessment: z.string().nullish(),
	source: z.string().nullish(),
	participants: z.array(mpersonReply).nullish(),
	accounts: z.array(refReply).nullish(),
	organizations: z.array(refReply).nullish(),
	notes: z.array(refReply).nullish(),
	tasks: z.array(refReply).nullish(),
	traits: openValue.nullish(),
	archivedAt: z.string().nullish(),
});
const speakerReply = z.looseObject({
	externalId: replyId.nullish(),
	email: z.string().nullish(),
	name: z.string().nullish(),
});
const sentenceReply = z.looseObject({
	text: z.string().nullish(),
	startTime: z.union([z.number(), z.string()]).nullish(),
	endTime: z.union([z.number(), z.string()]).nullish(),
});
const monoReply = z.looseObject({
	speaker: speakerReply.nullish(),
	sentences: z.array(sentenceReply).nullish(),
});
const transcriptReply = z.looseObject({
	id: replyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	meetingId: replyId.nullish(),
	transcript: z.array(monoReply).nullish(),
	source: z.string().nullish(),
});
const matchReply = z.looseObject({
	meeting: refReply.nullish(),
	confidence: z.string().nullish(),
	matchReasons: openList.nullish(),
});
const uploadReply = z.looseObject({
	meeting: refReply.nullish(),
	transcript: refReply.nullish(),
	meetingCreated: z.boolean().nullish(),
	transcriptCreated: z.boolean().nullish(),
	confidence: z.string().nullish(),
	matchReasons: openList.nullish(),
});
const partyReply = z.looseObject({
	type: z.string().nullish(),
	id: replyId.nullish(),
});
const messageReply = z.looseObject({
	id: replyId.nullish(),
	type: z.string().nullish(),
	externalId: replyId.nullish(),
	externalUrl: z.string().nullish(),
	conversationId: replyId.nullish(),
	message: z.string().nullish(),
	timestamp: z.string().nullish(),
	from: partyReply.nullish(),
	to: z.array(partyReply).nullish(),
	cc: z.array(partyReply).nullish(),
	bcc: z.array(partyReply).nullish(),
});
const conversationReply = z.looseObject({
	id: replyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	externalId: replyId.nullish(),
	externalUrl: z.string().nullish(),
	subject: z.string().nullish(),
	status: z.string().nullish(),
	rating: openValue.nullish(),
	source: z.string().nullish(),
	playbookId: replyId.nullish(),
	messages: z.array(messageReply).nullish(),
	traits: openValue.nullish(),
	accounts: z.array(refReply).nullish(),
	users: z.array(refReply).nullish(),
	admins: z.array(refReply).nullish(),
});
const categoryReply = z.looseObject({
	id: replyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	name: z.string().nullish(),
});
const noteReply = z.looseObject({
	id: replyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	externalId: replyId.nullish(),
	accountId: replyId.nullish(),
	organizationId: replyId.nullish(),
	categoryId: replyId.nullish(),
	authorId: replyId.nullish(),
	subject: z.string().nullish(),
	note: z.string().nullish(),
	noteDate: z.string().nullish(),
	meetingDescription: z.string().nullish(),
	tags: openList.nullish(),
	users: z.array(refReply).nullish(),
	account: refReply.nullish(),
	organization: refReply.nullish(),
	author: adminReply.nullish(),
	category: categoryReply.nullish(),
	archivedAt: z.string().nullish(),
	source: z.string().nullish(),
	traits: openValue.nullish(),
});
const projectReply = z.looseObject({
	id: replyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	name: z.string().nullish(),
	accountId: replyId.nullish(),
	organizationId: replyId.nullish(),
	templateId: replyId.nullish(),
	durationInDays: z.union([z.number(), z.string()]).nullish(),
	targetStartDate: z.string().nullish(),
	actualStartDate: z.string().nullish(),
	targetCompletionDate: z.string().nullish(),
	actualCompletionDate: z.string().nullish(),
	ownedByVitallyUserId: replyId.nullish(),
	projectCategoryId: replyId.nullish(),
	projectStatusId: replyId.nullish(),
	archivedAt: z.string().nullish(),
	traits: openValue.nullish(),
});
const templateReply = z.looseObject({
	id: replyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	name: z.string().nullish(),
	projectName: z.string().nullish(),
	description: z.string().nullish(),
	projectCategoryId: replyId.nullish(),
	traits: openValue.nullish(),
});
const taskReply = z.looseObject({
	id: replyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	externalId: replyId.nullish(),
	accountId: replyId.nullish(),
	organizationId: replyId.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	externalDescription: z.string().nullish(),
	completedAt: z.string().nullish(),
	dueDate: z.string().nullish(),
	tags: openList.nullish(),
	archivedAt: z.string().nullish(),
	meetingId: replyId.nullish(),
	source: z.string().nullish(),
	categoryId: replyId.nullish(),
	assignedToId: replyId.nullish(),
	completedById: replyId.nullish(),
	account: refReply.nullish(),
	organization: refReply.nullish(),
	assignedTo: adminReply.nullish(),
	completedBy: adminReply.nullish(),
	category: categoryReply.nullish(),
	projects: z.array(projectReply).nullish(),
	traits: openValue.nullish(),
});
const npsReply = z.looseObject({
	id: replyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	externalId: replyId.nullish(),
	userId: replyId.nullish(),
	user: refReply.nullish(),
	score: z.union([z.number(), z.string()]).nullish(),
	feedback: z.string().nullish(),
	respondedAt: z.string().nullish(),
	dismissedAt: z.string().nullish(),
	createdByService: z.string().nullish(),
	surveyResponseId: replyId.nullish(),
	outboundMessageId: replyId.nullish(),
	source: z.string().nullish(),
});
const fieldReply = z.looseObject({
	id: replyId.nullish(),
	createdAt: z.string().nullish(),
	label: z.string().nullish(),
	path: z.string().nullish(),
	type: z.string().nullish(),
	options: openList.nullish(),
});
const objectReply = z.looseObject({
	id: replyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	name: z.string().nullish(),
	label: z.string().nullish(),
	syncActive: z.boolean().nullish(),
	writeMode: z.string().nullish(),
	customFields: z.array(fieldReply).nullish(),
});
const instanceReply = z.looseObject({
	id: replyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	name: z.string().nullish(),
	externalId: replyId.nullish(),
	customObjectId: replyId.nullish(),
	createdByVitallyUserId: replyId.nullish(),
	ownedByVitallyUserId: replyId.nullish(),
	customerId: replyId.nullish(),
	customer: refReply.nullish(),
	customers: z.array(refReply).nullish(),
	organizationId: replyId.nullish(),
	organization: refReply.nullish(),
	organizations: z.array(refReply).nullish(),
	traits: openValue.nullish(),
	archivedAt: z.string().nullish(),
	descriptionBody: openValue.nullish(),
	timestamp: z.string().nullish(),
});
const answerReply = z.looseObject({
	id: replyId.nullish(),
	questionId: replyId.nullish(),
	data: openValue.nullish(),
});
const responseReply = z.looseObject({
	id: replyId.nullish(),
	surveyId: replyId.nullish(),
	organizationId: replyId.nullish(),
	userId: replyId.nullish(),
	title: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	respondedAt: z.string().nullish(),
	questionResponses: z.array(answerReply).nullish(),
});
const optionReply = z.looseObject({
	id: replyId.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	textValue: z.string().nullish(),
	emojiValue: z.string().nullish(),
});
const questionReply = z.looseObject({
	id: replyId.nullish(),
	surveyId: replyId.nullish(),
	title: z.string().nullish(),
	body: z.string().nullish(),
	isRequired: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	type: z.string().nullish(),
	options: z.array(optionReply).nullish(),
});
// The reference shows no reply for these.
const done = z
	.union([z.looseObject({ id: replyId.nullish() }), openList])
	.nullable();
// Comes with a read and can not be changed here. It is accepted, so a record can be sent back whole, and left out of the request.
const fromRead = openValue
	.optional()
	.describe("From the read. It can't be changed here, so it is not sent.");
export const vitallyEndpointInputSchemas = {
	'accounts.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		status: z.enum(['active', 'churned', 'activeOrChurned']).optional(),
	}),
	'accounts.listByOrganization': z.strictObject({
		organizationId: ownId.describe(
			'Vitally ID or your externalId of the organization.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
	}),
	'accounts.get': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
	}),
	'accounts.getHealthScores': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
	}),
	'accounts.create': z.strictObject({
		body: z.strictObject({
			externalId: z
				.string()
				.min(1)
				.describe("Your own ID. It can't change later."),
			name: z.string().min(1),
			organizationId: identifier
				.optional()
				.describe('Organization it belongs to.'),
			traits: traits
				.optional()
				.describe(
					'Trait names from customFields.list and their values. null clears one.',
				),
		}),
	}),
	'accounts.update': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				traits: traits
					.optional()
					.describe(
						'Trait names from customFields.list and their values. null clears one.',
					),
				organizationId: identifier
					.nullable()
					.optional()
					.describe('null takes it out of its organization.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'accounts.remove': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
	}),
	'organizations.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
	}),
	'organizations.get': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
	}),
	'organizations.create': z.strictObject({
		body: z.strictObject({
			externalId: z
				.string()
				.min(1)
				.describe("Your own ID. It can't change later."),
			name: z.string().min(1),
			traits: traits
				.optional()
				.describe(
					'Trait names from customFields.list and their values. null clears one.',
				),
		}),
	}),
	'organizations.update': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				traits: traits
					.optional()
					.describe(
						'Trait names from customFields.list and their values. null clears one.',
					),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'organizations.remove': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
	}),
	'users.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
	}),
	'users.listByAccount': z.strictObject({
		accountId: ownId.describe('Vitally ID or your externalId of the account.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
	}),
	'users.listByOrganization': z.strictObject({
		organizationId: ownId.describe(
			'Vitally ID or your externalId of the organization.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
	}),
	'users.get': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
	}),
	'users.search': z
		.strictObject({
			externalId: z
				.string()
				.min(1)
				.optional()
				.describe('Your own ID of the user.'),
			email: z.string().min(1).optional(),
			emailSubdomain: z
				.string()
				.min(1)
				.optional()
				.describe('Domain of the email address, such as example.org.'),
		})
		.refine(
			(v) =>
				[v.externalId, v.email, v.emailSubdomain].filter((x) => x !== undefined)
					.length === 1,
			'Send one of externalId, email or emailSubdomain',
		),
	'users.searchByAccount': z
		.strictObject({
			accountId: ownId.describe(
				'Vitally ID or your externalId of the account.',
			),
			externalId: z
				.string()
				.min(1)
				.optional()
				.describe('Your own ID of the user.'),
			email: z.string().min(1).optional(),
		})
		.refine(
			(v) => (v.externalId !== undefined) !== (v.email !== undefined),
			'Send externalId or email',
		),
	'users.create': z.strictObject({
		body: z
			.strictObject({
				externalId: z
					.string()
					.min(1)
					.describe("Your own ID. It can't change later."),
				accountIds: z
					.array(identifier)
					.min(1)
					.optional()
					.describe('Vitally IDs.'),
				organizationIds: z
					.array(identifier)
					.min(1)
					.optional()
					.describe('Vitally IDs.'),
				name: z.string().min(1).optional(),
				email: z.string().min(1).optional(),
				avatar: z.string().min(1).optional().describe('Link to a picture.'),
				traits: traits
					.optional()
					.describe(
						'Trait names from customFields.list and their values. null clears one.',
					),
				joinDate: when
					.optional()
					.describe('When they first used your product.'),
			})
			.refine(
				(v) => v.accountIds !== undefined || v.organizationIds !== undefined,
				'Send accountIds or organizationIds',
			),
	}),
	'users.update': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
		body: z
			.strictObject({
				accountIds: z
					.array(identifier)
					.min(1)
					.optional()
					.describe('Vitally IDs of accounts to add.'),
				organizationIds: z
					.array(identifier)
					.min(1)
					.optional()
					.describe('Vitally IDs of organizations to add.'),
				name: z.string().min(1).optional(),
				email: z.string().min(1).optional(),
				avatar: z.string().min(1).optional().describe('Link to a picture.'),
				traits: traits
					.optional()
					.describe(
						'Trait names from customFields.list and their values. null clears one.',
					),
				joinDate: when
					.optional()
					.describe('When they first used your product.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'users.setEmailStatus': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
		body: z
			.strictObject({
				unsubscribedFromConversations: z
					.boolean()
					.optional()
					.describe('true stops email to them.'),
				isPermanentlyBounced: z
					.boolean()
					.optional()
					.describe('true when their address does not work.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'users.remove': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
		deleteOn: when
			.optional()
			.describe('Day to delete them. Without it, they are deleted now.'),
	}),
	'admins.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
	}),
	'admins.search': z.strictObject({ email: z.string().min(1) }),
	'admins.get': z.strictObject({ id: segment.describe('Vitally ID.') }),
	'meetings.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		archived: z.boolean().optional().describe('true lists only archived ones.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only those an integration made, such as hubspot or salesforce.',
			),
	}),
	'meetings.listByAccount': z.strictObject({
		accountId: ownId.describe('Vitally ID or your externalId of the account.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only those an integration made, such as hubspot or salesforce.',
			),
	}),
	'meetings.listByOrganization': z.strictObject({
		organizationId: ownId.describe(
			'Vitally ID or your externalId of the organization.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only those an integration made, such as hubspot or salesforce.',
			),
	}),
	'meetings.get': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
	}),
	'meetings.find': z.strictObject({
		body: z
			.strictObject({
				calendarEventId: z
					.string()
					.min(1)
					.optional()
					.describe(
						'Event ID exactly as Google stores it, or the iCalUId of Outlook.',
					),
				iCalUID: z.string().min(1).optional(),
				recorderCallId: z
					.string()
					.min(1)
					.max(100)
					.optional()
					.describe('Call ID of the recorder.'),
				startDateTime: when
					.optional()
					.describe('Planned start. Needed without one of the IDs.'),
				endDateTime: when.optional(),
				title: z.string().min(1).optional(),
				participantEmails: z.array(z.string().min(1)).optional(),
				conferenceUrl: z.string().min(1).optional(),
				timeWindowMinutes: z
					.number()
					.int()
					.min(1)
					.max(60)
					.optional()
					.describe('Minutes around the start to look in. 15 without it.'),
			})
			.refine(
				hasHint,
				'Send calendarEventId, iCalUID, recorderCallId or startDateTime',
			),
	}),
	'meetings.save': z.strictObject({
		body: z.strictObject({
			externalId: z.string().min(1).describe('Your own ID.'),
			title: z.string().min(1),
			participants: z
				.array(meetingParticipant)
				.min(1)
				.describe(
					'At least one must be a userId that belongs to an account or organization.',
				),
			description: z.string().min(1).optional(),
			location: z.string().min(1).optional(),
			startDateTime: when.optional(),
			endDateTime: when.optional(),
			recordingUrl: z.string().min(1).optional(),
			summary: z.string().min(1).optional(),
			keyPoints: z.array(z.string().min(1)).optional(),
			riskAssessment: z.string().min(1).optional(),
			traits: traits
				.optional()
				.describe(
					'Trait names from customFields.list and their values. null clears one.',
				),
			source: z
				.string()
				.min(1)
				.optional()
				.describe('Integration name, such as gong.'),
			transcript: z.array(monologue).min(1).optional(),
		}),
	}),
	'meetings.update': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
		body: z
			.strictObject({
				title: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				location: z.string().min(1).optional(),
				startDateTime: when.optional(),
				endDateTime: when.optional(),
				recordingUrl: z.string().min(1).optional(),
				summary: z.string().min(1).optional(),
				keyPoints: z.array(z.string().min(1)).optional(),
				riskAssessment: z.string().min(1).optional(),
				traits: traits
					.optional()
					.describe(
						'Trait names from customFields.list and their values. null clears one.',
					),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'meetings.remove': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
	}),
	'meetings.addParticipant': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
		body: z
			.strictObject({
				userId: z
					.string()
					.min(1)
					.optional()
					.describe('Your externalId of the user.'),
				vitallyUserId: identifier
					.optional()
					.describe('Vitally ID of a team member.'),
				email: z
					.string()
					.min(1)
					.optional()
					.describe('Address of someone who is not in Vitally.'),
				type: z.enum(['organizer', 'attendee']),
				responseStatus: z
					.enum(['needsAction', 'accepted', 'tentative', 'declined'])
					.optional(),
				isOrganizer: z.boolean().optional(),
			})
			.refine(oneIdentity, 'Send one of userId, vitallyUserId or email'),
	}),
	'meetings.removeParticipant': z.strictObject({
		id: segment.describe('Vitally ID.'),
		participantId: segment.describe('The id in participants of meetings.get.'),
	}),
	'transcripts.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only those an integration made, such as hubspot or salesforce.',
			),
	}),
	'transcripts.get': z.strictObject({
		id: segment.describe('ID of the transcript, not of the meeting.'),
	}),
	'transcripts.getByMeeting': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
	}),
	'transcripts.setByMeeting': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
		body: z.strictObject({ transcript: z.array(monologue).min(1) }),
	}),
	'transcripts.upload': z.strictObject({
		body: z
			.strictObject({
				transcript: z.array(monologue).min(1),
				calendarEventId: z
					.string()
					.min(1)
					.optional()
					.describe(
						'Event ID exactly as Google stores it, or the iCalUId of Outlook.',
					),
				iCalUID: z.string().min(1).optional(),
				recorderCallId: z
					.string()
					.min(1)
					.max(100)
					.optional()
					.describe('Call ID of the recorder.'),
				startDateTime: when
					.optional()
					.describe('Planned start. Needed without one of the IDs.'),
				endDateTime: when.optional(),
				title: z.string().min(1).optional(),
				participantEmails: z.array(z.string().min(1)).optional(),
				conferenceUrl: z.string().min(1).optional(),
				timeWindowMinutes: z
					.number()
					.int()
					.min(1)
					.max(60)
					.optional()
					.describe('Minutes around the start to look in. 15 without it.'),
				meetingId: identifier
					.optional()
					.describe('Skip the search and use this meeting.'),
				createIfNotFound: z
					.boolean()
					.optional()
					.describe(
						'true makes a meeting when none fits. It needs startDateTime and the email of a user in participantEmails.',
					),
			})
			.refine(
				(v) => v.meetingId !== undefined || hasHint(v),
				'Send meetingId, calendarEventId, iCalUID, recorderCallId or startDateTime',
			)
			.refine(
				(v) =>
					!v.createIfNotFound ||
					(v.startDateTime !== undefined &&
						Boolean(v.participantEmails?.length)),
				'createIfNotFound needs startDateTime and participantEmails',
			),
	}),
	'conversations.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name, such as salesforce. The reply then has the externalId from there.',
			),
	}),
	'conversations.listByAccount': z.strictObject({
		accountId: ownId.describe('Vitally ID or your externalId of the account.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name, such as salesforce. The reply then has the externalId from there.',
			),
	}),
	'conversations.listByOrganization': z.strictObject({
		organizationId: ownId.describe(
			'Vitally ID or your externalId of the organization.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name, such as salesforce. The reply then has the externalId from there.',
			),
	}),
	'conversations.get': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name. Send it when the ID is an externalId from that integration.',
			),
	}),
	'conversations.create': z.strictObject({
		body: z.strictObject({
			subject: z.string().min(1),
			messages: z.array(message),
			externalId: z.string().min(1).optional().describe('Your own ID.'),
			traits: traits
				.optional()
				.describe(
					'Trait names from customFields.list and their values. null clears one.',
				),
		}),
	}),
	'conversations.update': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name. Send it when the ID is an externalId from that integration.',
			),
		body: z
			.strictObject({
				subject: z.string().min(1).optional(),
				messages: z.array(message).optional(),
				traits: traits
					.optional()
					.describe(
						'Trait names from customFields.list and their values. null clears one.',
					),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'conversations.remove': z.strictObject({
		id: segment.describe('Vitally ID.'),
	}),
	'messages.get': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
	}),
	'messages.create': z.strictObject({
		conversationId: segment,
		body: z.strictObject({
			externalId: z.string().min(1).describe('Your own ID.'),
			message: z.string().min(1).describe('HTML.'),
			from: participant,
			to: z.array(participant),
			timestamp: when.optional(),
			cc: z.array(participant).optional(),
			bcc: z.array(participant).optional(),
		}),
	}),
	'messages.remove': z.strictObject({ id: segment.describe('Vitally ID.') }),
	'notes.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		archived: z.boolean().optional().describe('true lists only archived ones.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only those an integration made, such as hubspot or salesforce.',
			),
	}),
	'notes.listByAccount': z.strictObject({
		accountId: ownId.describe('Vitally ID or your externalId of the account.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		archived: z.boolean().optional().describe('true lists only archived ones.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only those an integration made, such as hubspot or salesforce.',
			),
	}),
	'notes.listByOrganization': z.strictObject({
		organizationId: ownId.describe(
			'Vitally ID or your externalId of the organization.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		archived: z.boolean().optional().describe('true lists only archived ones.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only those an integration made, such as hubspot or salesforce.',
			),
	}),
	'notes.listCategories': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
	}),
	'notes.get': z.strictObject({
		id: ownId.describe('Vitally ID. An externalId works only with source.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name. Send it when the ID is an externalId from that integration.',
			),
	}),
	'notes.create': z.strictObject({
		body: z
			.strictObject({
				accountId: identifier.optional().describe('Vitally ID.'),
				organizationId: identifier.optional().describe('Vitally ID.'),
				note: z.string().min(1).describe('HTML.'),
				noteDate: when,
				subject: z.string().min(1).optional(),
				authorId: identifier.optional().describe('Team member who wrote it.'),
				categoryId: identifier
					.optional()
					.describe('From notes.listCategories.'),
				traits: traits
					.optional()
					.describe(
						'Trait names from customFields.list and their values. null clears one.',
					),
				tags: z.array(z.string().min(1)).optional(),
			})
			.refine(
				(v) => v.accountId !== undefined || v.organizationId !== undefined,
				'Send accountId or organizationId',
			),
	}),
	'notes.save': z.strictObject({
		body: z
			.strictObject({
				externalId: z.string().min(1).describe('Your own ID.'),
				accountId: identifier.optional().describe('Vitally ID.'),
				organizationId: identifier.optional().describe('Vitally ID.'),
				note: z.string().min(1).describe('HTML.'),
				noteDate: when,
				subject: z.string().min(1).optional(),
				authorId: identifier.optional().describe('Team member who wrote it.'),
				categoryId: identifier
					.optional()
					.describe('From notes.listCategories.'),
				traits: traits
					.optional()
					.describe(
						'Trait names from customFields.list and their values. null clears one.',
					),
				tags: z.array(z.string().min(1)).optional(),
			})
			.refine(
				(v) => v.accountId !== undefined || v.organizationId !== undefined,
				'Send accountId or organizationId',
			),
	}),
	'notes.update': z.strictObject({
		id: ownId.describe('Vitally ID. An externalId works only with source.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name. Send it when the ID is an externalId from that integration.',
			),
		body: z.strictObject({
			tags: z
				.array(z.string().min(1))
				.describe(
					'Every tag the note should have. An empty list removes them all.',
				),
			accountId: identifier.optional().describe('Vitally ID.'),
			organizationId: identifier.optional().describe('Vitally ID.'),
			note: z.string().min(1).optional().describe('HTML.'),
			noteDate: when.optional(),
			subject: z.string().min(1).optional(),
			authorId: identifier.optional().describe('Team member who wrote it.'),
			categoryId: identifier.optional().describe('From notes.listCategories.'),
			traits: traits
				.optional()
				.describe(
					'Trait names from customFields.list and their values. null clears one.',
				),
		}),
	}),
	'notes.remove': z.strictObject({ id: segment.describe('Vitally ID.') }),
	'tasks.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		archived: z.boolean().optional().describe('true lists only archived ones.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only those an integration made, such as hubspot or salesforce.',
			),
	}),
	'tasks.listByAccount': z.strictObject({
		accountId: ownId.describe('Vitally ID or your externalId of the account.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only those an integration made, such as hubspot or salesforce.',
			),
	}),
	'tasks.listByOrganization': z.strictObject({
		organizationId: ownId.describe(
			'Vitally ID or your externalId of the organization.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only those an integration made, such as hubspot or salesforce.',
			),
	}),
	'tasks.listCategories': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
	}),
	'tasks.get': z.strictObject({
		id: ownId.describe('Vitally ID. An externalId works only with source.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name. Send it when the ID is an externalId from that integration.',
			),
	}),
	'tasks.create': z.strictObject({
		body: z
			.strictObject({
				name: z.string().min(1),
				accountId: identifier.optional().describe('Vitally ID.'),
				organizationId: identifier.optional().describe('Vitally ID.'),
				description: z.string().min(1).optional().describe('HTML.'),
				assignedToId: identifier
					.optional()
					.describe('Team member who does it.'),
				completedById: identifier
					.optional()
					.describe('Team member who did it.'),
				dueDate: when.optional(),
				completedAt: when.optional(),
				categoryId: identifier
					.optional()
					.describe('From tasks.listCategories.'),
				tags: z.array(z.string().min(1)).optional(),
				traits: traits
					.optional()
					.describe(
						'Trait names from customFields.list and their values. null clears one.',
					),
			})
			.refine(
				(v) => v.accountId !== undefined || v.organizationId !== undefined,
				'Send accountId or organizationId',
			),
	}),
	'tasks.save': z.strictObject({
		body: z
			.strictObject({
				name: z.string().min(1),
				externalId: z.string().min(1).optional().describe('Your own ID.'),
				templateId: identifier
					.optional()
					.describe(
						'Task template to start from. Your values win over its own.',
					),
				externalDescription: z
					.string()
					.min(1)
					.optional()
					.describe(
						'HTML that the customer can read when the task is not hidden.',
					),
				accountId: identifier.optional().describe('Vitally ID.'),
				organizationId: identifier.optional().describe('Vitally ID.'),
				description: z.string().min(1).optional().describe('HTML.'),
				assignedToId: identifier
					.optional()
					.describe('Team member who does it.'),
				completedById: identifier
					.optional()
					.describe('Team member who did it.'),
				dueDate: when.optional(),
				completedAt: when.optional(),
				categoryId: identifier
					.optional()
					.describe('From tasks.listCategories.'),
				tags: z.array(z.string().min(1)).optional(),
				traits: traits
					.optional()
					.describe(
						'Trait names from customFields.list and their values. null clears one.',
					),
			})
			.refine(
				(v) => v.accountId !== undefined || v.organizationId !== undefined,
				'Send accountId or organizationId',
			),
	}),
	'tasks.update': z.strictObject({
		id: ownId.describe('Vitally ID. An externalId works only with source.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name. Send it when the ID is an externalId from that integration.',
			),
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				accountId: identifier.optional().describe('Vitally ID.'),
				organizationId: identifier.optional().describe('Vitally ID.'),
				description: z.string().min(1).optional().describe('HTML.'),
				assignedToId: identifier
					.optional()
					.describe('Team member who does it.'),
				completedById: identifier
					.optional()
					.describe('Team member who did it.'),
				dueDate: when.optional(),
				completedAt: when.optional(),
				categoryId: identifier
					.optional()
					.describe('From tasks.listCategories.'),
				tags: z.array(z.string().min(1)).optional(),
				traits: traits
					.optional()
					.describe(
						'Trait names from customFields.list and their values. null clears one.',
					),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'tasks.setCustomerText': z.strictObject({
		id: ownId.describe('Vitally ID. An externalId works only with source.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name. Send it when the ID is an externalId from that integration.',
			),
		body: z.strictObject({
			externalDescription: z
				.string()
				.min(1)
				.describe(
					'HTML that the customer can read when the task is not hidden.',
				),
		}),
	}),
	'tasks.remove': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
	}),
	'projects.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		archived: z.boolean().optional().describe('true lists only archived ones.'),
	}),
	'projects.listByAccount': z.strictObject({
		accountId: ownId.describe('Vitally ID or your externalId of the account.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
	}),
	'projects.listByOrganization': z.strictObject({
		organizationId: ownId.describe(
			'Vitally ID or your externalId of the organization.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
	}),
	'projects.get': z.strictObject({ id: segment.describe('Vitally ID.') }),
	'projects.create': z.strictObject({
		body: z
			.strictObject({
				templateId: identifier.describe('From projects.listTemplates.'),
				accountId: identifier.optional().describe('Vitally ID.'),
				organizationId: identifier.optional().describe('Vitally ID.'),
				name: z.string().min(1).optional(),
				targetStartDate: when.optional(),
				targetCompletionDate: when.optional(),
				projectStatusId: identifier.optional(),
				projectCategoryId: identifier
					.optional()
					.describe('From projects.listCategories.'),
				ownedByVitallyUserId: identifier
					.optional()
					.describe('Team member who owns it.'),
				traits: traits
					.optional()
					.describe(
						'Trait names from customFields.list and their values. null clears one.',
					),
			})
			.refine(
				(v) => (v.accountId !== undefined) !== (v.organizationId !== undefined),
				'Send accountId or organizationId, not both',
			),
	}),
	'projects.update': z.strictObject({
		id: segment.describe('Vitally ID.'),
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				targetStartDate: when.optional(),
				targetCompletionDate: when.optional(),
				projectStatusId: identifier.optional(),
				projectCategoryId: identifier
					.optional()
					.describe('From projects.listCategories.'),
				ownedByVitallyUserId: identifier
					.optional()
					.describe('Team member who owns it.'),
				traits: traits
					.optional()
					.describe(
						'Trait names from customFields.list and their values. null clears one.',
					),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'projects.moveFromAccount': z.strictObject({
		accountId: ownId.describe('Vitally ID or your externalId of the account.'),
		projectId: segment,
		body: z
			.strictObject({
				reparentTasks: z
					.literal(true)
					.describe('true, because its tasks always move along.'),
				accountId: identifier
					.optional()
					.describe('Vitally ID of the new account.'),
				organizationId: identifier
					.optional()
					.describe('Vitally ID of the new organization.'),
			})
			.refine(
				(v) => (v.accountId !== undefined) !== (v.organizationId !== undefined),
				'Send accountId or organizationId, not both',
			),
	}),
	'projects.moveFromOrganization': z.strictObject({
		organizationId: ownId.describe(
			'Vitally ID or your externalId of the organization.',
		),
		projectId: segment,
		body: z
			.strictObject({
				reparentTasks: z
					.literal(true)
					.describe('true, because its tasks always move along.'),
				accountId: identifier
					.optional()
					.describe('Vitally ID of the new account.'),
				organizationId: identifier
					.optional()
					.describe('Vitally ID of the new organization.'),
			})
			.refine(
				(v) => (v.accountId !== undefined) !== (v.organizationId !== undefined),
				'Send accountId or organizationId, not both',
			),
	}),
	'projects.remove': z.strictObject({ id: segment.describe('Vitally ID.') }),
	'projects.linkTask': z.strictObject({
		projectId: segment,
		taskId: ownId.describe('Vitally ID or your externalId of the task.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name. Send it when taskId is an externalId from that integration.',
			),
		body: z
			.strictObject({
				milestone: z
					.string()
					.min(1)
					.optional()
					.describe('Exact name. The default milestone is used without it.'),
			})
			.optional(),
	}),
	'projects.unlinkTask': z.strictObject({
		projectId: segment,
		taskId: ownId.describe('Vitally ID or your externalId of the task.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name. Send it when taskId is an externalId from that integration.',
			),
	}),
	'projects.listTemplates': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		categoryId: identifier.optional().describe('Only those of this category.'),
	}),
	'projects.listCategories': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
	}),
	'npsResponses.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		target: z
			.enum(['accounts', 'organizations'])
			.optional()
			.describe(
				'Answers from users of accounts or of organizations. accounts without it.',
			),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only those an integration made, such as hubspot or salesforce.',
			),
	}),
	'npsResponses.listByAccount': z.strictObject({
		accountId: ownId.describe('Vitally ID or your externalId of the account.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only those an integration made, such as hubspot or salesforce.',
			),
	}),
	'npsResponses.listByOrganization': z.strictObject({
		organizationId: ownId.describe(
			'Vitally ID or your externalId of the organization.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only those an integration made, such as hubspot or salesforce.',
			),
	}),
	'npsResponses.get': z.strictObject({ id: segment.describe('Vitally ID.') }),
	'npsResponses.create': z.strictObject({
		body: z.strictObject({
			userId: identifier.describe('Vitally ID of the user, not your own.'),
			score: z.number().int().min(0).max(10),
			respondedAt: when,
			feedback: z.string().min(1).optional(),
		}),
	}),
	'npsResponses.save': z.strictObject({
		body: z.strictObject({
			externalId: z.string().min(1).describe('Your own ID.'),
			userId: identifier.describe('Vitally ID of the user, not your own.'),
			score: z.number().int().min(0).max(10),
			respondedAt: when,
			feedback: z.string().min(1).optional(),
		}),
	}),
	'npsResponses.update': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
		body: z
			.strictObject({
				userId: identifier
					.optional()
					.describe('Vitally ID of the user, not your own.'),
				score: z.number().int().min(0).max(10).optional(),
				respondedAt: when.optional(),
				feedback: z.string().min(1).optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'npsResponses.remove': z.strictObject({
		id: ownId.describe('Vitally ID or your externalId.'),
	}),
	'customFields.list': z
		.strictObject({
			model: z.enum([
				'users',
				'accounts',
				'organizations',
				'customObjects',
				'tasks',
				'notes',
				'projects',
				'conversations',
				'team',
			]),
			customObjectId: identifier
				.optional()
				.describe('Needed when model is customObjects.'),
		})
		.refine(
			(v) => (v.model === 'customObjects') === (v.customObjectId !== undefined),
			'Send customObjectId with model customObjects, and only then',
		),
	'customObjects.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
	}),
	'customObjects.get': z.strictObject({ id: segment.describe('Vitally ID.') }),
	'customObjects.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			label: z.string().min(1),
			writeMode: z
				.enum(['writable', 'writableByAll', 'readonly'])
				.describe(
					'Who can add records in Vitally: writable for admins and leaders, writableByAll for everyone, readonly for nobody.',
				),
			customFields: z
				.array(
					z.strictObject({
						label: z.string().min(1),
						type: z.string().min(1).describe('Such as string.'),
						model: z.literal('CustomObject').optional(),
					}),
				)
				.optional(),
		}),
	}),
	'customObjects.update': z.strictObject({
		id: segment.describe('Vitally ID.'),
		body: z
			.strictObject({
				id: fromRead,
				createdAt: fromRead,
				updatedAt: fromRead,
				syncActive: fromRead,
				name: z.string().min(1).optional(),
				label: z.string().min(1).optional(),
				writeMode: z
					.enum(['writable', 'writableByAll', 'readonly'])
					.optional()
					.describe(
						'Who can add records in Vitally: writable for admins and leaders, writableByAll for everyone, readonly for nobody.',
					),
				customFields: z
					.array(
						z.strictObject({
							label: z.string().min(1),
							type: z.string().min(1).describe('Such as string.'),
							model: z.literal('CustomObject').optional(),
							id: fromRead,
							createdAt: fromRead,
							path: fromRead,
							options: fromRead,
						}),
					)
					.optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'customObjectRecords.list': z.strictObject({
		customObjectId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		archived: z.boolean().optional().describe('true lists only archived ones.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name, such as salesforce. The reply then has the externalId from there.',
			),
	}),
	'customObjectRecords.listByAccount': z.strictObject({
		accountId: ownId.describe('Vitally ID or your externalId of the account.'),
		customObjectId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		archived: z.boolean().optional().describe('true lists only archived ones.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name, such as salesforce. The reply then has the externalId from there.',
			),
	}),
	'customObjectRecords.listByOrganization': z.strictObject({
		organizationId: ownId.describe(
			'Vitally ID or your externalId of the organization.',
		),
		customObjectId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('Send the same value for every page.'),
		archived: z.boolean().optional().describe('true lists only archived ones.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name, such as salesforce. The reply then has the externalId from there.',
			),
	}),
	'customObjectRecords.search': z
		.strictObject({
			customObjectId: segment,
			id: identifier.optional(),
			externalId: z.string().min(1).optional(),
			customerId: identifier
				.optional()
				.describe('Account: Vitally ID or externalId.'),
			organizationId: identifier
				.optional()
				.describe('Vitally ID or externalId.'),
			customFieldId: identifier
				.optional()
				.describe(
					'ID of the field from customObjects.get. Send customFieldValue too.',
				),
			customFieldValue: z.string().min(1).optional(),
			source: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Integration name, such as salesforce. The reply then has the externalId from there.',
				),
		})
		.refine(
			(v) =>
				[
					v.id,
					v.externalId,
					v.customerId,
					v.organizationId,
					v.customFieldId,
				].some((x) => x !== undefined),
			'Send at least one thing to search for',
		)
		.refine(
			(v) =>
				(v.customFieldId !== undefined) === (v.customFieldValue !== undefined),
			'Send customFieldId and customFieldValue together',
		),
	'customObjectRecords.create': z.strictObject({
		customObjectId: segment,
		body: z
			.strictObject({
				name: z.string().min(1),
				customerId: identifier
					.optional()
					.describe('Account: Vitally ID or externalId.'),
				organizationId: identifier
					.optional()
					.describe('Vitally ID or externalId.'),
				externalId: z
					.string()
					.min(1)
					.optional()
					.describe("Your own ID. It can't change later."),
				createdByVitallyUserId: identifier
					.optional()
					.describe('Team member who made it.'),
				ownedByVitallyUserId: identifier
					.optional()
					.describe('Team member who owns it.'),
				traits: traits
					.optional()
					.describe(
						'Trait names from customFields.list and their values. null clears one.',
					),
				timestamp: when
					.optional()
					.describe('When it was made. Now without it.'),
				description: z.string().min(1).optional().describe('HTML.'),
			})
			.refine(
				(v) => v.customerId !== undefined || v.organizationId !== undefined,
				'Send customerId or organizationId',
			),
	}),
	'customObjectRecords.update': z.strictObject({
		customObjectId: segment,
		recordId: segment,
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				ownedByVitallyUserId: identifier
					.optional()
					.describe('Team member who owns it.'),
				traits: traits
					.optional()
					.describe(
						'Trait names from customFields.list and their values. null clears one.',
					),
				description: z
					.string()
					.min(1)
					.nullable()
					.optional()
					.describe('HTML. null clears it.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'customObjectRecords.archive': z.strictObject({
		customObjectId: segment,
		recordId: segment,
	}),
	'customObjectRecords.unarchive': z.strictObject({
		customObjectId: segment,
		recordId: segment,
	}),
	'customObjectRecords.linkAccount': z.strictObject({
		customObjectId: segment,
		recordId: ownId.describe('Vitally ID or your externalId of the record.'),
		accountId: ownId.describe('Vitally ID or your externalId of the account.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name. Send it when recordId is an externalId from that integration.',
			),
	}),
	'customObjectRecords.unlinkAccount': z.strictObject({
		customObjectId: segment,
		recordId: ownId.describe('Vitally ID or your externalId of the record.'),
		accountId: ownId.describe('Vitally ID or your externalId of the account.'),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name. Send it when recordId is an externalId from that integration.',
			),
	}),
	'customObjectRecords.linkOrganization': z.strictObject({
		customObjectId: segment,
		recordId: ownId.describe('Vitally ID or your externalId of the record.'),
		organizationId: ownId.describe(
			'Vitally ID or your externalId of the organization.',
		),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name. Send it when recordId is an externalId from that integration.',
			),
	}),
	'customObjectRecords.unlinkOrganization': z.strictObject({
		customObjectId: segment,
		recordId: ownId.describe('Vitally ID or your externalId of the record.'),
		organizationId: ownId.describe(
			'Vitally ID or your externalId of the organization.',
		),
		source: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Integration name. Send it when recordId is an externalId from that integration.',
			),
	}),
	'surveys.listResponses': z.strictObject({
		surveyId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, 100 at most.'),
		from: z
			.string()
			.min(1)
			.optional()
			.describe('The next value of the last reply.'),
	}),
	'surveys.getResponse': z.strictObject({ responseId: segment }),
	'surveys.getQuestion': z.strictObject({ questionId: segment }),
};
export const vitallyEndpointOutputSchemas = {
	'accounts.list': z.looseObject({
		results: z.array(accountReply),
		next: z.string().nullish(),
	}),
	'accounts.listByOrganization': z.looseObject({
		results: z.array(accountReply),
		next: z.string().nullish(),
	}),
	'accounts.get': accountReply.extend({ id: identifier }),
	'accounts.getHealthScores': z.union([
		z.looseObject({}).refine((v) => Object.keys(v).length > 0),
		openList,
	]),
	'accounts.create': accountReply.refine((v) => Object.keys(v).length > 0),
	'accounts.update': accountReply.refine((v) => Object.keys(v).length > 0),
	'accounts.remove': done,
	'organizations.list': z.looseObject({
		results: z.array(organizationReply),
		next: z.string().nullish(),
	}),
	'organizations.get': organizationReply.extend({ id: identifier }),
	'organizations.create': organizationReply.refine(
		(v) => Object.keys(v).length > 0,
	),
	'organizations.update': organizationReply.refine(
		(v) => Object.keys(v).length > 0,
	),
	'organizations.remove': done,
	'users.list': z.looseObject({
		results: z.array(userReply),
		next: z.string().nullish(),
	}),
	'users.listByAccount': z.looseObject({
		results: z.array(userReply),
		next: z.string().nullish(),
	}),
	'users.listByOrganization': z.looseObject({
		results: z.array(userReply),
		next: z.string().nullish(),
	}),
	'users.get': userReply.extend({ id: identifier }),
	'users.search': z.looseObject({
		results: z.array(userReply),
		next: z.string().nullish(),
	}),
	'users.searchByAccount': z.looseObject({
		results: z.array(userReply),
		next: z.string().nullish(),
	}),
	'users.create': userReply.refine((v) => Object.keys(v).length > 0),
	'users.update': userReply.refine((v) => Object.keys(v).length > 0),
	'users.setEmailStatus': userReply.refine((v) => Object.keys(v).length > 0),
	'users.remove': done,
	'admins.list': z.looseObject({
		results: z.array(adminReply),
		next: z.string().nullish(),
	}),
	'admins.search': adminReply.extend({ id: identifier }),
	'admins.get': adminReply.extend({ id: identifier }),
	'meetings.list': z.looseObject({
		results: z.array(meetingReply),
		next: z.string().nullish(),
	}),
	'meetings.listByAccount': z.looseObject({
		results: z.array(meetingReply),
		next: z.string().nullish(),
	}),
	'meetings.listByOrganization': z.looseObject({
		results: z.array(meetingReply),
		next: z.string().nullish(),
	}),
	'meetings.get': meetingReply.extend({ id: identifier }),
	'meetings.find': z.looseObject({ matches: z.array(matchReply) }),
	'meetings.save': meetingReply.refine((v) => Object.keys(v).length > 0),
	'meetings.update': meetingReply.refine((v) => Object.keys(v).length > 0),
	'meetings.remove': done,
	'meetings.addParticipant': done,
	'meetings.removeParticipant': done,
	'transcripts.list': z.looseObject({
		results: z.array(transcriptReply),
		next: z.string().nullish(),
	}),
	'transcripts.get': transcriptReply.extend({ id: identifier }),
	'transcripts.getByMeeting': transcriptReply.extend({ id: identifier }),
	'transcripts.setByMeeting': transcriptReply.refine(
		(v) => Object.keys(v).length > 0,
	),
	'transcripts.upload': uploadReply.refine((v) => Object.keys(v).length > 0),
	'conversations.list': z.looseObject({
		results: z.array(conversationReply),
		next: z.string().nullish(),
	}),
	'conversations.listByAccount': z.looseObject({
		results: z.array(conversationReply),
		next: z.string().nullish(),
	}),
	'conversations.listByOrganization': z.looseObject({
		results: z.array(conversationReply),
		next: z.string().nullish(),
	}),
	'conversations.get': conversationReply.extend({ id: identifier }),
	'conversations.create': conversationReply.refine(
		(v) => Object.keys(v).length > 0,
	),
	'conversations.update': conversationReply.refine(
		(v) => Object.keys(v).length > 0,
	),
	'conversations.remove': done,
	'messages.get': messageReply.extend({ id: identifier }),
	'messages.create': messageReply.refine((v) => Object.keys(v).length > 0),
	'messages.remove': done,
	'notes.list': z.looseObject({
		results: z.array(noteReply),
		next: z.string().nullish(),
	}),
	'notes.listByAccount': z.looseObject({
		results: z.array(noteReply),
		next: z.string().nullish(),
	}),
	'notes.listByOrganization': z.looseObject({
		results: z.array(noteReply),
		next: z.string().nullish(),
	}),
	'notes.listCategories': z.looseObject({
		results: z.array(categoryReply),
		next: z.string().nullish(),
	}),
	'notes.get': noteReply.extend({ id: identifier }),
	'notes.create': noteReply.refine((v) => Object.keys(v).length > 0),
	'notes.save': noteReply.refine((v) => Object.keys(v).length > 0),
	'notes.update': noteReply.refine((v) => Object.keys(v).length > 0),
	'notes.remove': done,
	'tasks.list': z.looseObject({
		results: z.array(taskReply),
		next: z.string().nullish(),
	}),
	'tasks.listByAccount': z.looseObject({
		results: z.array(taskReply),
		next: z.string().nullish(),
	}),
	'tasks.listByOrganization': z.looseObject({
		results: z.array(taskReply),
		next: z.string().nullish(),
	}),
	'tasks.listCategories': z.looseObject({
		results: z.array(categoryReply),
		next: z.string().nullish(),
	}),
	'tasks.get': taskReply.extend({ id: identifier }),
	'tasks.create': taskReply.refine((v) => Object.keys(v).length > 0),
	'tasks.save': taskReply.refine((v) => Object.keys(v).length > 0),
	'tasks.update': taskReply.refine((v) => Object.keys(v).length > 0),
	'tasks.setCustomerText': taskReply.refine((v) => Object.keys(v).length > 0),
	'tasks.remove': done,
	'projects.list': z.looseObject({
		results: z.array(projectReply),
		next: z.string().nullish(),
	}),
	'projects.listByAccount': z.looseObject({
		results: z.array(projectReply),
		next: z.string().nullish(),
	}),
	'projects.listByOrganization': z.looseObject({
		results: z.array(projectReply),
		next: z.string().nullish(),
	}),
	'projects.get': projectReply.extend({ id: identifier }),
	'projects.create': projectReply.refine((v) => Object.keys(v).length > 0),
	'projects.update': projectReply.refine((v) => Object.keys(v).length > 0),
	'projects.moveFromAccount': projectReply.refine(
		(v) => Object.keys(v).length > 0,
	),
	'projects.moveFromOrganization': projectReply.refine(
		(v) => Object.keys(v).length > 0,
	),
	'projects.remove': done,
	'projects.linkTask': z.looseObject({ created: z.boolean() }),
	'projects.unlinkTask': done,
	'projects.listTemplates': z.looseObject({
		results: z.array(templateReply),
		next: z.string().nullish(),
	}),
	'projects.listCategories': z.looseObject({
		results: z.array(categoryReply),
		next: z.string().nullish(),
	}),
	'npsResponses.list': z.looseObject({
		results: z.array(npsReply),
		next: z.string().nullish(),
	}),
	'npsResponses.listByAccount': z.looseObject({
		results: z.array(npsReply),
		next: z.string().nullish(),
	}),
	'npsResponses.listByOrganization': z.looseObject({
		results: z.array(npsReply),
		next: z.string().nullish(),
	}),
	'npsResponses.get': npsReply.extend({ id: identifier }),
	'npsResponses.create': npsReply.refine((v) => Object.keys(v).length > 0),
	'npsResponses.save': npsReply.refine((v) => Object.keys(v).length > 0),
	'npsResponses.update': npsReply.refine((v) => Object.keys(v).length > 0),
	'npsResponses.remove': done,
	'customFields.list': z.array(fieldReply),
	'customObjects.list': z.looseObject({
		results: z.array(objectReply),
		next: z.string().nullish(),
	}),
	'customObjects.get': objectReply.extend({ id: identifier }),
	'customObjects.create': objectReply.refine((v) => Object.keys(v).length > 0),
	'customObjects.update': objectReply.refine((v) => Object.keys(v).length > 0),
	'customObjectRecords.list': z.looseObject({
		results: z.array(instanceReply),
		next: z.string().nullish(),
	}),
	'customObjectRecords.listByAccount': z.looseObject({
		results: z.array(instanceReply),
		next: z.string().nullish(),
	}),
	'customObjectRecords.listByOrganization': z.looseObject({
		results: z.array(instanceReply),
		next: z.string().nullish(),
	}),
	'customObjectRecords.search': z.array(instanceReply),
	'customObjectRecords.create': instanceReply.refine(
		(v) => Object.keys(v).length > 0,
	),
	'customObjectRecords.update': instanceReply.refine(
		(v) => Object.keys(v).length > 0,
	),
	'customObjectRecords.archive': done,
	'customObjectRecords.unarchive': instanceReply.refine(
		(v) => Object.keys(v).length > 0,
	),
	'customObjectRecords.linkAccount': z.looseObject({ created: z.boolean() }),
	'customObjectRecords.unlinkAccount': done,
	'customObjectRecords.linkOrganization': z.looseObject({
		created: z.boolean(),
	}),
	'customObjectRecords.unlinkOrganization': done,
	'surveys.listResponses': z.looseObject({
		data: z.array(responseReply),
		next: z.string().nullish(),
	}),
	'surveys.getResponse': z.looseObject({
		data: responseReply.extend({ id: identifier }),
	}),
	'surveys.getQuestion': z.looseObject({
		data: questionReply.extend({ id: identifier }),
	}),
};
