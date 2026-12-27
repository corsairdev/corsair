import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Left open: the reference gives several shapes or none, or the record is described elsewhere.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const day = z.iso.date({ error: 'Give a day such as 2027-06-01' });
/** Cvent reads times in UTC, so a time without a zone would move. */
const moment = z.iso.datetime({
	offset: true,
	error: 'Give a time with its zone, such as 2027-06-01T15:00:00Z',
});

const linkReply = z.looseObject({ href: text.nullish() });
const paginationLinksReply = z.looseObject({
	next: linkReply.nullish(),
	self: linkReply.nullish(),
	prev: linkReply.nullish(),
});
const pagingReply = z.looseObject({
	previousToken: text.nullish(),
	nextToken: text.nullish(),
	currentToken: text.nullish(),
	limit: count.nullish(),
	totalCount: count.nullish(),
	_links: paginationLinksReply.nullish(),
});
const uuidReply = z.looseObject({ id: text.nullish() });
const existingAdmissionItemReply = z.looseObject({
	name: text.nullish(),
	code: text.nullish(),
	description: text.nullish(),
	allowOptionalSessions: flag.nullish(),
	id: text.nullish(),
	event: uuidReply.nullish(),
});
const linkJsonReply = z.looseObject({ href: text.nullish() });
const paginationLinksJsonReply = z.looseObject({
	next: linkJsonReply.nullish(),
	self: linkJsonReply.nullish(),
	prev: linkJsonReply.nullish(),
});
const pagingJsonReply = z.looseObject({
	previousToken: text.nullish(),
	nextToken: text.nullish(),
	currentToken: text.nullish(),
	limit: count.nullish(),
	totalCount: count.nullish(),
	_links: paginationLinksJsonReply.nullish(),
});
const uuidJsonReply = z.looseObject({ id: text.nullish() });
const appointmentAttendeeReply = z.looseObject({
	id: text.nullish(),
	code: text.nullish(),
	appointmentEvent: uuidJsonReply.nullish(),
	contact: uuidJsonReply.nullish(),
	registration: uuidJsonReply.nullish(),
	created: text.nullish(),
	modified: text.nullish(),
	deleted: flag.nullish(),
});
const venueAddressJsonReply = z.looseObject({
	address1: text.nullish(),
	address2: text.nullish(),
	address3: text.nullish(),
	city: text.nullish(),
	countryCode: text.nullish(),
	postalCode: text.nullish(),
	region: text.nullish(),
	regionCode: text.nullish(),
	country: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
});
const venueJsonReply = z.looseObject({
	name: text.nullish(),
	address: venueAddressJsonReply.nullish(),
});
const plannerJsonReply = z.looseObject({
	firstName: text.nullish(),
	lastName: text.nullish(),
	email: text.nullish(),
	company: text.nullish(),
	title: text.nullish(),
	prefix: text.nullish(),
});
const appointmentEventReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	code: text.nullish(),
	event: uuidJsonReply.nullish(),
	apptEventType: text.nullish(),
	status: text.nullish(),
	deleted: flag.nullish(),
	archived: flag.nullish(),
	defaultLocale: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	timezone: text.nullish(),
	venues: z.array(venueJsonReply).nullish(),
	phone: text.nullish(),
	planners: z.array(plannerJsonReply).nullish(),
});
export interface AppointmentEventReply
	extends z.infer<typeof appointmentEventReplySchema> {}
const appointmentEventReply: z.ZodType<AppointmentEventReply> =
	appointmentEventReplySchema;
const availableTimeJsonReply = z.looseObject({
	id: text.nullish(),
	startTime: text.nullish(),
	endTime: text.nullish(),
	type: text.nullish(),
	appointmentType: uuidJsonReply.nullish(),
	location: uuidJsonReply.nullish(),
	availableAppointments: count.nullish(),
});
const appointmentTypeJsonReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	category: text.nullish(),
	timeRangeType: text.nullish(),
});
const appointmentParticipantJsonReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	attendee: z
		.looseObject({ id: text.nullish(), contact: uuidJsonReply.nullish() })
		.nullish(),
	type: text.nullish(),
	response: text.nullish(),
	participation: z.looseObject({ participated: flag.nullish() }).nullish(),
	questionViewer: flag.nullish(),
	privateNoteViewer: flag.nullish(),
	deleted: flag.nullish(),
	status: text.nullish(),
});
export interface AppointmentParticipantJsonReply
	extends z.infer<typeof appointmentParticipantJsonReplySchema> {}
const appointmentParticipantJsonReply: z.ZodType<AppointmentParticipantJsonReply> =
	appointmentParticipantJsonReplySchema;
const customFieldJsonReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	value: z.array(text).nullish(),
	order: count.nullish(),
});
const code0Reply = z.looseObject({ id: text.nullish(), name: text.nullish() });
const locationJsonReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	parentLocation: code0Reply.nullish(),
	capacity: count.nullish(),
});
const existingDurationReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	event: uuidJsonReply.nullish(),
	session: uuidJsonReply.nullish(),
	attendee: uuidJsonReply.nullish(),
	firstSeen: text.nullish(),
	lastSeen: text.nullish(),
	deleted: flag.nullish(),
	type: text.nullish(),
	durationType: text.nullish(),
	duration: count.nullish(),
	id: text.nullish(),
});
export interface ExistingDurationReply
	extends z.infer<typeof existingDurationReplySchema> {}
const existingDurationReply: z.ZodType<ExistingDurationReply> =
	existingDurationReplySchema;
const eventJsonReply = z.looseObject({ id: text.nullish() });
const attendeeInsightsReply = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	event: eventJsonReply.nullish(),
	default: flag.nullish(),
});
const attendeeContactTypeReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const attendeeContactMembershipReply = z.looseObject({
	type: text.nullish(),
	plan: text.nullish(),
	joined: text.nullish(),
	expiration: text.nullish(),
	lastRenewal: text.nullish(),
	amountDue: count.nullish(),
	listInDirectory: flag.nullish(),
});
const address4Reply = z.looseObject({
	address1: text.nullish(),
	address2: text.nullish(),
	address3: text.nullish(),
	city: text.nullish(),
	countryCode: text.nullish(),
	postalCode: text.nullish(),
	region: text.nullish(),
	regionCode: text.nullish(),
	country: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
});
const customFieldReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	value: z.array(text).nullish(),
	order: count.nullish(),
	type: text.nullish(),
});
const complianceReply = z.looseObject({
	creationTime: text.nullish(),
	complianceScope: text.nullish(),
	action: text.nullish(),
	createdBy: text.nullish(),
});
const contactLinksReply = z.looseObject({
	twitterUrl: linkReply.nullish(),
	facebookUrl: linkReply.nullish(),
	linkedInUrl: linkReply.nullish(),
	profilePicture: z.looseObject({ href: text.nullish() }).nullish(),
});
const attendeeContactInfoReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	middleName: text.nullish(),
	nickname: text.nullish(),
	email: text.nullish(),
	ccEmail: text.nullish(),
	gender: text.nullish(),
	company: text.nullish(),
	designation: text.nullish(),
	title: text.nullish(),
	type: attendeeContactTypeReply.nullish(),
	membership: attendeeContactMembershipReply.nullish(),
	primaryAddressType: text.nullish(),
	homeAddress: address4Reply.nullish(),
	homePhone: text.nullish(),
	homeFax: text.nullish(),
	workAddress: address4Reply.nullish(),
	workPhone: text.nullish(),
	workFax: text.nullish(),
	optOut: z.looseObject({ optedOut: flag.nullish() }).nullish(),
	customFields: z.array(customFieldReply).nullish(),
	sourceId: text.nullish(),
	mobilePhone: text.nullish(),
	compliance: z.array(complianceReply).nullish(),
	prefix: text.nullish(),
	pager: text.nullish(),
	deleted: flag.nullish(),
	headline: text.nullish(),
	personalWebsite: text.nullish(),
	biography: text.nullish(),
	pronoun: text.nullish(),
	pronouns: text.nullish(),
	_links: contactLinksReply.nullish(),
});
export interface AttendeeContactInfoReply
	extends z.infer<typeof attendeeContactInfoReplySchema> {}
const attendeeContactInfoReply: z.ZodType<AttendeeContactInfoReply> =
	attendeeContactInfoReplySchema;
const lookupReply = z.looseObject({
	id: text.nullish(),
	code: text.nullish(),
	name: text.nullish(),
});
const namedObjectReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const attendeeWebLinksReply = z.looseObject({
	acceptRegistration: text.nullish(),
	declineRegistration: text.nullish(),
});
const externalReferenceReply = z.looseObject({
	type: text.nullish(),
	id: text.nullish(),
	referenceId: text.nullish(),
});
const attendeeGroupReply = z.looseObject({
	id: text.nullish(),
	member: flag.nullish(),
	leader: flag.nullish(),
});
const attendeeAnswerReply = z.looseObject({
	question: z.looseObject({ id: text.nullish() }).nullish(),
	value: z.array(text).nullish(),
});
const appointmentGroupReply = z.looseObject({ id: text.nullish() });
const attendeeReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	event: z.looseObject({ id: text.nullish() }).nullish(),
	confirmationNumber: text.nullish(),
	contact: attendeeContactInfoReply.nullish(),
	checkedIn: flag.nullish(),
	checkin: text.nullish(),
	checkIn: text.nullish(),
	checkOut: text.nullish(),
	duration: count.nullish(),
	registrationPath: lookupReply.nullish(),
	invitationList: namedObjectReply.nullish(),
	webLinks: attendeeWebLinksReply.nullish(),
	registrationType: lookupReply.nullish(),
	referenceId: text.nullish(),
	externalReferences: z.array(externalReferenceReply).nullish(),
	note: text.nullish(),
	guest: flag.nullish(),
	deletedGuest: flag.nullish(),
	primaryId: text.nullish(),
	group: attendeeGroupReply.nullish(),
	administrator: uuidReply.nullish(),
	unsubscribed: flag.nullish(),
	status: text.nullish(),
	registeredAt: text.nullish(),
	registrationLastModified: text.nullish(),
	registrationCancelledAt: text.nullish(),
	invitedBy: text.nullish(),
	responseMethod: text.nullish(),
	questions: z.array(customFieldReply).nullish(),
	answers: z.array(attendeeAnswerReply).nullish(),
	admissionItem: z
		.looseObject({
			id: text.nullish(),
			code: text.nullish(),
			name: text.nullish(),
		})
		.nullish(),
	visibility: text.nullish(),
	bio: text.nullish(),
	showPopupNotification: flag.nullish(),
	websiteUrl: text.nullish(),
	allowPushNotifications: flag.nullish(),
	allowAppointmentPushNotifications: flag.nullish(),
	testRecord: flag.nullish(),
	attendeeLastModified: text.nullish(),
	appointmentGroups: z.array(appointmentGroupReply).nullish(),
	credit: count.nullish(),
});
export interface AttendeeReply extends z.infer<typeof attendeeReplySchema> {}
const attendeeReply: z.ZodType<AttendeeReply> = attendeeReplySchema;
const attendeeAddResponseReply = z.looseObject({ id: text.nullish() });
const errorResponseBase1Reply = z.looseObject({
	code: count.nullish(),
	message: text.nullish(),
	target: text.nullish(),
});
const errorResponse12Reply = z.looseObject({
	code: count.nullish(),
	message: text.nullish(),
	target: text.nullish(),
	details: z.array(errorResponseBase1Reply).nullish(),
});
const attendeeInvitesBulkResponseItemReply = z.looseObject({
	data: z.union([attendeeAddResponseReply, errorResponse12Reply]).nullish(),
	status: count.nullish(),
	message: text.nullish(),
	request: map.nullish(),
});
const eventActivityDetailReply = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	code: text.nullish(),
	timezone: text.nullish(),
});
const activityAppointmentReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	code: text.nullish(),
	appointmentEvent: z
		.looseObject({ title: text.nullish(), code: text.nullish() })
		.nullish(),
	start: text.nullish(),
	end: text.nullish(),
});
const activityContactReply = z.looseObject({
	firstName: text.nullish(),
	lastName: text.nullish(),
	email: text.nullish(),
});
const appointmentActivityReply = z.looseObject({
	appointment: activityAppointmentReply.nullish(),
	contact: activityContactReply.nullish(),
});
const appointmentCheckedInReply = z.looseObject({
	appointment: activityAppointmentReply.nullish(),
	contact: activityContactReply.nullish(),
	checkedIn: text.nullish(),
});
const appointmentCreatedReply = z.looseObject({
	appointment: activityAppointmentReply.nullish(),
	contact: activityContactReply.nullish(),
});
const activityBaseAppointmentReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	code: text.nullish(),
	appointmentEvent: z
		.looseObject({ title: text.nullish(), code: text.nullish() })
		.nullish(),
});
const appointmentDeniedReply = z.looseObject({
	appointment: activityBaseAppointmentReply.nullish(),
	contact: activityContactReply.nullish(),
});
const emailBouncedReply = z.looseObject({
	type: text.nullish(),
	reason: text.nullish(),
	contact: activityContactReply.nullish(),
	bounced: text.nullish(),
	smtpCode: count.nullish(),
	dsnDiagnostic: text.nullish(),
	optOut: flag.nullish(),
});
const emailClickedReply = z.looseObject({
	type: text.nullish(),
	clicked: text.nullish(),
	url: text.nullish(),
	urlText: text.nullish(),
});
const emailOpenedReply = z.looseObject({
	type: text.nullish(),
	opened: text.nullish(),
});
const emailSentReply = z.looseObject({
	type: text.nullish(),
	sent: text.nullish(),
});
const emailUndeliveredReply = z.looseObject({
	type: text.nullish(),
	contact: activityContactReply.nullish(),
	undelivered: text.nullish(),
});
const eventAttendeeHubVisitedReply = z.looseObject({
	browser: text.nullish(),
	operatingSystem: text.nullish(),
	pageName: text.nullish(),
	buttonText: text.nullish(),
});
const contactFieldsReply = z.looseObject({
	id: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	email: text.nullish(),
});
const eventAttendeeSubstitutedReply = z.looseObject({
	event: z.looseObject({ id: text.nullish() }).nullish(),
	oldContact: contactFieldsReply.nullish(),
	newContact: contactFieldsReply.nullish(),
});
const exhibitor1Reply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	featured: flag.nullish(),
	eventSponsor: flag.nullish(),
});
const bannerLinkTargetReply = z.looseObject({
	type: text.nullish(),
	details: text.nullish(),
});
const eventBannerLinkClickedReply = z.looseObject({
	exhibitor: exhibitor1Reply.nullish(),
	platform: text.nullish(),
	banner: z.looseObject({ id: text.nullish() }).nullish(),
	target: bannerLinkTargetReply.nullish(),
});
const eventCheckedInReply = z.looseObject({
	event: z.looseObject({ id: text.nullish() }).nullish(),
	checkedIn: text.nullish(),
});
const eventCheckedOutReply = z.looseObject({
	event: z.looseObject({ id: text.nullish() }).nullish(),
	checkOut: text.nullish(),
});
const eventCustomCardOpenedReply = z.looseObject({
	name: text.nullish(),
	url: text.nullish(),
	type: text.nullish(),
	multipleLinks: flag.nullish(),
});
const question4Reply = z.looseObject({
	id: text.nullish(),
	text: text.nullish(),
	code: text.nullish(),
});
const answer3Reply = z.looseObject({
	id: text.nullish(),
	text: text.nullish(),
	type: text.nullish(),
});
const questionResponseReply = z.looseObject({
	question: question4Reply.nullish(),
	answers: z.array(answer3Reply).nullish(),
});
const surveyResponseReply = z.looseObject({
	id: text.nullish(),
	responseMethod: text.nullish(),
	responses: z.array(questionResponseReply).nullish(),
});
const eventFeedbackSubmittedReply = z.looseObject({
	event: z.looseObject({ id: text.nullish() }).nullish(),
	survey: surveyResponseReply.nullish(),
});
const eventActivityReply = z.looseObject({
	event: z.looseObject({ id: text.nullish() }).nullish(),
});
const eventPageVisitTrackedReply = z.looseObject({
	event: z.looseObject({ id: text.nullish() }).nullish(),
	source: text.nullish(),
	medium: text.nullish(),
	campaign: text.nullish(),
	term: text.nullish(),
	content: text.nullish(),
	custom: text.nullish(),
	additional: z.record(z.string(), text).nullish(),
});
const eventRegisteredReply = z.looseObject({
	event: z.looseObject({ id: text.nullish() }).nullish(),
	status: text.nullish(),
});
const eventRegistrationAbandonedReply = z.looseObject({
	lastSavedRegistrationPageName: text.nullish(),
	lastActivity: text.nullish(),
	contact: activityContactReply.nullish(),
});
const eventVideoPlayedReply = z.looseObject({
	browser: text.nullish(),
	operatingSystem: text.nullish(),
	title: text.nullish(),
	pageName: text.nullish(),
});
const activityExhibitorDocumentReply = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	format: text.nullish(),
	downloaded: flag.nullish(),
});
const exhibitorDocumentOpenedReply = z.looseObject({
	exhibitor: exhibitor1Reply.nullish(),
	platform: text.nullish(),
	document: activityExhibitorDocumentReply.nullish(),
});
const activityExhibitorSponsorshipLevelReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const exhibitorSocialLinkOpenedReply = z.looseObject({
	exhibitor: exhibitor1Reply.nullish(),
	platform: text.nullish(),
	sponsorshipLevel: activityExhibitorSponsorshipLevelReply.nullish(),
	socialNetwork: text.nullish(),
	url: text.nullish(),
});
const activityExhibitorNavigationSourceReply = z.looseObject({
	type: text.nullish(),
	name: text.nullish(),
});
const exhibitorViewedReply = z.looseObject({
	exhibitor: exhibitor1Reply.nullish(),
	platform: text.nullish(),
	sponsorshipLevel: activityExhibitorSponsorshipLevelReply.nullish(),
	navigationSource: activityExhibitorNavigationSourceReply.nullish(),
});
const exhibitorVirtualBoothJoinedReply = z.looseObject({
	exhibitor: exhibitor1Reply.nullish(),
	platform: text.nullish(),
	sponsorshipLevel: activityExhibitorSponsorshipLevelReply.nullish(),
	solutionType: text.nullish(),
});
const activityExhibitorWeblinkReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const exhibitorWeblinkOpenedReply = z.looseObject({
	exhibitor: exhibitor1Reply.nullish(),
	platform: text.nullish(),
	weblink: activityExhibitorWeblinkReply.nullish(),
});
const activityExhibitorReply = z.looseObject({
	id: text.nullish(),
	code: text.nullish(),
	marketingCode: text.nullish(),
	name: text.nullish(),
});
const activityBoothStaffReply = z.looseObject({
	id: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	email: text.nullish(),
});
const leadObjectReply = z.looseObject({
	id: text.nullish(),
	deviceId: text.nullish(),
	deviceName: text.nullish(),
	boothStaff: activityBoothStaffReply.nullish(),
});
const leadInboundCreatedReply = z.looseObject({
	exhibitor: activityExhibitorReply.nullish(),
	lead: leadObjectReply.nullish(),
});
const activityLeadReply = z.looseObject({
	id: text.nullish(),
	deviceId: text.nullish(),
	deviceName: text.nullish(),
	boothStaff: activityBoothStaffReply.nullish(),
});
const leadQualifiedAnswerReply = z.looseObject({
	id: text.nullish(),
	text: text.nullish(),
	type: text.nullish(),
});
const leadQualifiedQuestionResponseReply = z.looseObject({
	question: question4Reply.nullish(),
	answers: z.array(leadQualifiedAnswerReply).nullish(),
});
const leadQualifiedReply = z.looseObject({
	exhibitor: activityExhibitorReply.nullish(),
	lead: activityLeadReply.nullish(),
	responses: z.array(leadQualifiedQuestionResponseReply).nullish(),
});
const leadActivityReply = z.looseObject({
	exhibitor: activityExhibitorReply.nullish(),
	lead: activityLeadReply.nullish(),
});
const sessionCheckedInReply = z.looseObject({
	session: z
		.looseObject({
			id: text.nullish(),
			title: text.nullish(),
			code: text.nullish(),
		})
		.nullish(),
	checkedIn: text.nullish(),
});
const sessionCheckedOutReply = z.looseObject({
	session: z
		.looseObject({
			id: text.nullish(),
			title: text.nullish(),
			code: text.nullish(),
		})
		.nullish(),
	checkOut: text.nullish(),
});
const sessionActivityReply = z.looseObject({
	session: z
		.looseObject({
			id: text.nullish(),
			title: text.nullish(),
			code: text.nullish(),
		})
		.nullish(),
});
const sessionFeedbackSubmittedReply = z.looseObject({
	session: z
		.looseObject({
			id: text.nullish(),
			title: text.nullish(),
			code: text.nullish(),
		})
		.nullish(),
	survey: surveyResponseReply.nullish(),
});
const baseQuestionReply = z.looseObject({
	id: text.nullish(),
	text: text.nullish(),
});
const baseAnswerReply = z.looseObject({
	id: text.nullish(),
	value: text.nullish(),
});
const baseQuestionResponseReply = z.looseObject({
	question: baseQuestionReply.nullish(),
	answers: z.array(baseAnswerReply).nullish(),
});
const pollResponseReply = z.looseObject({
	name: text.nullish(),
	responses: z.array(baseQuestionResponseReply).nullish(),
});
const sessionPollResponseSubmittedReply = z.looseObject({
	session: z
		.looseObject({
			id: text.nullish(),
			title: text.nullish(),
			code: text.nullish(),
		})
		.nullish(),
	poll: pollResponseReply.nullish(),
});
const questionDetailReply = z.looseObject({
	id: text.nullish(),
	text: text.nullish(),
});
const sessionQuestionAskedReply = z.looseObject({
	session: z
		.looseObject({
			id: text.nullish(),
			title: text.nullish(),
			code: text.nullish(),
		})
		.nullish(),
	question: questionDetailReply.nullish(),
	platform: text.nullish(),
	votes: count.nullish(),
	anonymous: flag.nullish(),
});
const sessionQuestionActivityReply = z.looseObject({
	session: z
		.looseObject({
			id: text.nullish(),
			title: text.nullish(),
			code: text.nullish(),
		})
		.nullish(),
	question: questionDetailReply.nullish(),
	platform: text.nullish(),
	votes: count.nullish(),
});
const speaker1Reply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const speakerFeedbackSubmittedReply = z.looseObject({
	session: z
		.looseObject({
			id: text.nullish(),
			title: text.nullish(),
			code: text.nullish(),
		})
		.nullish(),
	speaker: speaker1Reply.nullish(),
	survey: surveyResponseReply.nullish(),
});
const speakerFileDownloadedReply = z.looseObject({
	browser: text.nullish(),
	operatingSystem: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	speaker: speaker1Reply.nullish(),
});
const externalActivitiesAdditionalFieldsReply = z.looseObject({
	id: text.nullish(),
	externalActivityDate: text.nullish(),
	additionalFields: z.record(z.string(), text).nullish(),
});
const activityAdReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	product: text.nullish(),
	location: text.nullish(),
	attribution: z
		.looseObject({ id: text.nullish(), type: text.nullish() })
		.nullish(),
});
const eventAdViewedReply = z.looseObject({
	event: z.looseObject({ id: text.nullish() }).nullish(),
	platform: text.nullish(),
	ad: activityAdReply.nullish(),
});
const eventAdClickedReply = z.looseObject({
	event: z.looseObject({ id: text.nullish() }).nullish(),
	platform: text.nullish(),
	ad: activityAdReply.nullish(),
});
const attendeeActivityReply = z.looseObject({
	id: text.nullish(),
	attendee: uuidReply.nullish(),
	event: eventActivityDetailReply.nullish(),
	time: text.nullish(),
	created: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	data: z
		.union([
			appointmentActivityReply,
			appointmentCheckedInReply,
			appointmentCreatedReply,
			appointmentDeniedReply,
			emailBouncedReply,
			emailClickedReply,
			emailOpenedReply,
			emailSentReply,
			emailUndeliveredReply,
			eventAttendeeHubVisitedReply,
			eventAttendeeSubstitutedReply,
			eventBannerLinkClickedReply,
			eventCheckedInReply,
			eventCheckedOutReply,
			eventCustomCardOpenedReply,
			eventFeedbackSubmittedReply,
			eventActivityReply,
			eventPageVisitTrackedReply,
			eventRegisteredReply,
			eventRegistrationAbandonedReply,
			eventVideoPlayedReply,
			exhibitorDocumentOpenedReply,
			exhibitorSocialLinkOpenedReply,
			exhibitorViewedReply,
			exhibitorVirtualBoothJoinedReply,
			exhibitorWeblinkOpenedReply,
			leadInboundCreatedReply,
			leadQualifiedReply,
			leadActivityReply,
			sessionCheckedInReply,
			sessionCheckedOutReply,
			sessionActivityReply,
			sessionFeedbackSubmittedReply,
			sessionPollResponseSubmittedReply,
			sessionQuestionAskedReply,
			sessionQuestionActivityReply,
			speakerFeedbackSubmittedReply,
			speakerFileDownloadedReply,
			externalActivitiesAdditionalFieldsReply,
			eventAdViewedReply,
			eventAdClickedReply,
		])
		.nullish(),
});
const externalActivityAdditionalFieldsMetadataReply = z.looseObject({
	name: text.nullish(),
	description: text.nullish(),
});
const externalActivityMetadataReply = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	type: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	fields: z.array(externalActivityAdditionalFieldsMetadataReply).nullish(),
});
const optionalItemReply = z.looseObject({
	id: text.nullish(),
	event: z.looseObject({ id: text.nullish() }).nullish(),
	name: text.nullish(),
	code: text.nullish(),
	type: text.nullish(),
});
const quantityItemReply = z.looseObject({
	id: text.nullish(),
	event: z.looseObject({ id: text.nullish() }).nullish(),
	name: text.nullish(),
	code: text.nullish(),
	type: text.nullish(),
	quantity: count.nullish(),
});
const donationItemReply = z.looseObject({
	id: text.nullish(),
	event: z.looseObject({ id: text.nullish() }).nullish(),
	name: text.nullish(),
	code: text.nullish(),
	type: text.nullish(),
	amountPaid: count.nullish(),
});
const event3Reply = z.looseObject({ id: text.nullish() });
const audienceSegmentResponseReply = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	event: event3Reply.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	id: text.nullish(),
	creationType: text.nullish(),
	deleted: flag.nullish(),
});
const segmentReply = z.looseObject({ id: text.nullish() });
const segmentAttendeeReply = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	segment: segmentReply.nullish(),
	id: text.nullish(),
	disassociated: flag.nullish(),
});
const pagingNoTotalCountJsonReply = z.looseObject({
	previousToken: text.nullish(),
	nextToken: text.nullish(),
	currentToken: text.nullish(),
	limit: count.nullish(),
	_links: paginationLinksJsonReply.nullish(),
});
const recipientJsonReply = z.looseObject({
	id: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	emailAddress: text.nullish(),
});
const bounceDetailsJsonReplySchema = z.looseObject({
	recipient: recipientJsonReply.nullish(),
	bounceReason: text.nullish(),
	bounceDateTime: text.nullish(),
	smtpCode: count.nullish(),
	dsnDiagnostics: text.nullish(),
	optOut: flag.nullish(),
	subject: text.nullish(),
	productLine: text.nullish(),
	productId: text.nullish(),
	emailType: text.nullish(),
	emailId: text.nullish(),
	created: text.nullish(),
});
export interface BounceDetailsJsonReply
	extends z.infer<typeof bounceDetailsJsonReplySchema> {}
const bounceDetailsJsonReply: z.ZodType<BounceDetailsJsonReply> =
	bounceDetailsJsonReplySchema;
const contactInformationReply = z.looseObject({
	firstName: text.nullish(),
	lastName: text.nullish(),
	title: text.nullish(),
	phone: text.nullish(),
	fax: text.nullish(),
	emailAddress: text.nullish(),
	additionalInformation: text.nullish(),
});
const baseAddressReply = z.looseObject({
	address1: text.nullish(),
	address2: text.nullish(),
	address3: text.nullish(),
	city: text.nullish(),
	countryCode: text.nullish(),
	postalCode: text.nullish(),
});
const budgetVendorResponseReplySchema = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	code: text.nullish(),
	active: flag.nullish(),
	description: text.nullish(),
	url: text.nullish(),
	contactInformation: contactInformationReply.nullish(),
	addressInformation: baseAddressReply.nullish(),
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
});
export interface BudgetVendorResponseReply
	extends z.infer<typeof budgetVendorResponseReplySchema> {}
const budgetVendorResponseReply: z.ZodType<BudgetVendorResponseReply> =
	budgetVendorResponseReplySchema;
const distributionListInfoReply = z.looseObject({
	securityType: text.nullish(),
	internalNote: text.nullish(),
	status: text.nullish(),
});
const contactGroupReply = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	shortDescription: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	note: text.nullish(),
	distributionListInfo: distributionListInfoReply.nullish(),
});
const idOnlyReply = z.looseObject({ id: text.nullish() });
const contactTypeReply = z.looseObject({
	id: text.nullish(),
	code: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	active: flag.nullish(),
});
const contactMembershipReply = z.looseObject({
	type: text.nullish(),
	plan: text.nullish(),
	joined: text.nullish(),
	expiration: text.nullish(),
	lastRenewal: text.nullish(),
	amountDue: count.nullish(),
	listInDirectory: flag.nullish(),
});
const addressReply = z.looseObject({
	address1: text.nullish(),
	address2: text.nullish(),
	address3: text.nullish(),
	city: text.nullish(),
	countryCode: text.nullish(),
	postalCode: text.nullish(),
	region: text.nullish(),
	regionCode: text.nullish(),
	country: text.nullish(),
});
const customFieldReply2 = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	value: z.array(text).nullish(),
	order: count.nullish(),
	type: text.nullish(),
});
const contactOptOutReply = z.looseObject({
	optedOut: flag.nullish(),
	date: text.nullish(),
	by: text.nullish(),
});
const passportReply = z.looseObject({
	number: text.nullish(),
	country: text.nullish(),
	countryCode: text.nullish(),
});
const contactReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	middleName: text.nullish(),
	nickname: text.nullish(),
	email: text.nullish(),
	ccEmail: text.nullish(),
	gender: text.nullish(),
	company: text.nullish(),
	designation: text.nullish(),
	title: text.nullish(),
	type: attendeeContactTypeReply.nullish(),
	membership: contactMembershipReply.nullish(),
	primaryAddressType: text.nullish(),
	homeAddress: addressReply.nullish(),
	homePhone: text.nullish(),
	homeFax: text.nullish(),
	workAddress: addressReply.nullish(),
	workPhone: text.nullish(),
	workFax: text.nullish(),
	customFields: z.array(customFieldReply2).nullish(),
	sourceId: text.nullish(),
	mobilePhone: text.nullish(),
	compliance: z.array(complianceReply).nullish(),
	prefix: text.nullish(),
	pager: text.nullish(),
	deleted: flag.nullish(),
	purged: flag.nullish(),
	optOut: contactOptOutReply.nullish(),
	npi: text.nullish(),
	_links: contactLinksReply.nullish(),
	dateOfBirth: text.nullish(),
	passportNumber: text.nullish(),
	passport: passportReply.nullish(),
	socialSecurityNumber: text.nullish(),
	nationalIdentificationNumber: text.nullish(),
	headline: text.nullish(),
	personalWebsite: text.nullish(),
	biography: text.nullish(),
	pronouns: text.nullish(),
	id: text.nullish(),
	parentId: text.nullish(),
	event: z.looseObject({ id: text.nullish() }).nullish(),
});
export interface ContactReply extends z.infer<typeof contactReplySchema> {}
const contactReply: z.ZodType<ContactReply> = contactReplySchema;
const contactBulkResponseItemReply = z.looseObject({
	data: z.union([contactReply, errorResponse12Reply]).nullish(),
	status: count.nullish(),
	message: text.nullish(),
	request: map.nullish(),
});
const contactIdReply = z.looseObject({ id: text.nullish() });
const contactHistoryReply = z.looseObject({
	updatedFieldName: text.nullish(),
	oldValue: text.nullish(),
	newValue: text.nullish(),
	updatedThroughName: text.nullish(),
	updatedDate: text.nullish(),
	updatedBy: text.nullish(),
});
const openEndedOneLineReply = z.looseObject({
	answerFormat: text.nullish(),
	minimum: count.nullish(),
	maximum: count.nullish(),
});
const openEndedDateTime1Reply = z.looseObject({
	from: text.nullish(),
	to: text.nullish(),
	format: text.nullish(),
	defaultToCurrentDate: flag.nullish(),
	displayPopUpCalendar: flag.nullish(),
});
const openEndedCommentBoxReply = z.looseObject({
	minimum: count.nullish(),
	maximum: count.nullish(),
});
const choice4Reply = z.looseObject({
	id: text.nullish(),
	text: text.nullish(),
});
const choices1Reply = z.looseObject({
	choices: z.array(choice4Reply).nullish(),
	displayType: text.nullish(),
});
const pageVisibilityReply = z.looseObject({
	essentialEventCreationForm: flag.nullish(),
	essentialEventDetailsForm: flag.nullish(),
	webinarCreationForm: flag.nullish(),
	webinarDetailsForm: flag.nullish(),
});
const existingCustomFieldReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	category: text.nullish(),
	name: text.nullish(),
	code: text.nullish(),
	required: flag.nullish(),
	type: text.nullish(),
	details: z
		.union([
			openEndedOneLineReply,
			openEndedDateTime1Reply,
			openEndedCommentBoxReply,
			choices1Reply,
		])
		.nullish(),
	order: count.nullish(),
	helpText: text.nullish(),
	displayInDataTag: text.nullish(),
	defaultTagText: text.nullish(),
	consentField: flag.nullish(),
	active: flag.nullish(),
	displayInEventCreationWizard: flag.nullish(),
	pageVisibility: pageVisibilityReply.nullish(),
	id: text.nullish(),
});
export interface ExistingCustomFieldReply
	extends z.infer<typeof existingCustomFieldReplySchema> {}
const existingCustomFieldReply: z.ZodType<ExistingCustomFieldReply> =
	existingCustomFieldReplySchema;
const emailHistoryJsonReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	event: z.looseObject({ id: text.nullish() }).nullish(),
	contact: z.looseObject({ id: text.nullish() }).nullish(),
	attendee: z.looseObject({ id: text.nullish() }).nullish(),
	subject: text.nullish(),
	from: text.nullish(),
	to: text.nullish(),
	type: text.nullish(),
	sent: text.nullish(),
	status: text.nullish(),
	undeliverable: flag.nullish(),
	opened: flag.nullish(),
	firstOpened: text.nullish(),
	clicked: flag.nullish(),
	firstClicked: text.nullish(),
	bounced: flag.nullish(),
});
export interface EmailHistoryJsonReply
	extends z.infer<typeof emailHistoryJsonReplySchema> {}
const emailHistoryJsonReply: z.ZodType<EmailHistoryJsonReply> =
	emailHistoryJsonReplySchema;
const eventQuestionReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	event: uuidReply.nullish(),
	text: text.nullish(),
	code: text.nullish(),
	tag: text.nullish(),
	session: z.looseObject({ id: text.nullish() }).nullish(),
	admissionItem: z.looseObject({ id: text.nullish() }).nullish(),
	type: text.nullish(),
	internalNote: text.nullish(),
});
export interface EventQuestionReply
	extends z.infer<typeof eventQuestionReplySchema> {}
const eventQuestionReply: z.ZodType<EventQuestionReply> =
	eventQuestionReplySchema;
const choice3Reply = z.looseObject({
	id: text.nullish(),
	text: text.nullish(),
	type: text.nullish(),
});
const eventRoleReply = z.looseObject({ id: text.nullish() });
const eventRoleAssignmentReply = z.looseObject({
	id: text.nullish(),
	event: z.looseObject({ id: text.nullish() }).nullish(),
	user: z.looseObject({ id: text.nullish(), type: text.nullish() }).nullish(),
	eventRole: eventRoleReply.nullish(),
	assigned: text.nullish(),
	assignedBy: text.nullish(),
});
const venueAddress1Reply = z.looseObject({
	address1: text.nullish(),
	address2: text.nullish(),
	address3: text.nullish(),
	city: text.nullish(),
	countryCode: text.nullish(),
	postalCode: text.nullish(),
	region: text.nullish(),
	regionCode: text.nullish(),
	country: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
});
const venue1Reply = z.looseObject({
	name: text.nullish(),
	address: venueAddress1Reply.nullish(),
});
const planner1ReplySchema = z.looseObject({
	prefix: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	company: text.nullish(),
	title: text.nullish(),
	email: text.nullish(),
	nickname: text.nullish(),
	optOut: contactOptOutReply.nullish(),
	pager: text.nullish(),
	_links: contactLinksReply.nullish(),
	deleted: flag.nullish(),
	middleName: text.nullish(),
	ccEmail: text.nullish(),
	gender: text.nullish(),
	designation: text.nullish(),
	type: z.looseObject({ id: text.nullish(), name: text.nullish() }).nullish(),
	membership: contactMembershipReply.nullish(),
	primaryAddressType: text.nullish(),
	homeAddress: z
		.looseObject({
			address1: text.nullish(),
			address2: text.nullish(),
			address3: text.nullish(),
			city: text.nullish(),
			countryCode: text.nullish(),
			postalCode: text.nullish(),
			region: text.nullish(),
			regionCode: text.nullish(),
			country: text.nullish(),
			latitude: count.nullish(),
			longitude: count.nullish(),
		})
		.nullish(),
	homePhone: text.nullish(),
	homeFax: text.nullish(),
	workAddress: z
		.looseObject({
			address1: text.nullish(),
			address2: text.nullish(),
			address3: text.nullish(),
			city: text.nullish(),
			countryCode: text.nullish(),
			postalCode: text.nullish(),
			region: text.nullish(),
			regionCode: text.nullish(),
			country: text.nullish(),
			latitude: count.nullish(),
			longitude: count.nullish(),
		})
		.nullish(),
	workPhone: text.nullish(),
	workFax: text.nullish(),
	customFields: z.array(customFieldReply2).nullish(),
	sourceId: text.nullish(),
	mobilePhone: text.nullish(),
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
});
export interface Planner1Reply extends z.infer<typeof planner1ReplySchema> {}
const planner1Reply: z.ZodType<Planner1Reply> = planner1ReplySchema;
const stakeholderReplySchema = z.looseObject({
	firstName: text.nullish(),
	lastName: text.nullish(),
	company: text.nullish(),
	title: text.nullish(),
	email: text.nullish(),
	workPhone: text.nullish(),
	homePhone: text.nullish(),
	mobilePhone: text.nullish(),
	workFax: text.nullish(),
	workAddress: address4Reply.nullish(),
	nickname: text.nullish(),
	optOut: contactOptOutReply.nullish(),
	pager: text.nullish(),
	_links: contactLinksReply.nullish(),
	deleted: flag.nullish(),
	middleName: text.nullish(),
	ccEmail: text.nullish(),
	gender: text.nullish(),
	designation: text.nullish(),
	type: z.looseObject({ id: text.nullish(), name: text.nullish() }).nullish(),
	membership: contactMembershipReply.nullish(),
	primaryAddressType: text.nullish(),
	homeAddress: z
		.looseObject({
			address1: text.nullish(),
			address2: text.nullish(),
			address3: text.nullish(),
			city: text.nullish(),
			countryCode: text.nullish(),
			postalCode: text.nullish(),
			region: text.nullish(),
			regionCode: text.nullish(),
			country: text.nullish(),
			latitude: count.nullish(),
			longitude: count.nullish(),
		})
		.nullish(),
	homeFax: text.nullish(),
	customFields: z.array(customFieldReply2).nullish(),
	sourceId: text.nullish(),
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
});
export interface StakeholderReply
	extends z.infer<typeof stakeholderReplySchema> {}
const stakeholderReply: z.ZodType<StakeholderReply> = stakeholderReplySchema;
const eventImageReply = z.looseObject({
	name: text.nullish(),
	url: text.nullish(),
});
const eventLinksReply = z.looseObject({
	invitation: linkReply.nullish(),
	agenda: linkReply.nullish(),
	summary: linkReply.nullish(),
	registration: linkReply.nullish(),
});
const event1ReplySchema = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	code: text.nullish(),
	virtual: flag.nullish(),
	format: text.nullish(),
	description: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	closeAfter: text.nullish(),
	archiveAfter: text.nullish(),
	launchAfter: text.nullish(),
	timezone: text.nullish(),
	venues: z.array(venue1Reply).nullish(),
	showVenueLocation: flag.nullish(),
	showPointOfContact: flag.nullish(),
	phone: text.nullish(),
	note: text.nullish(),
	defaultLocale: text.nullish(),
	languages: z.array(text).nullish(),
	currency: text.nullish(),
	registrationSecurityLevel: text.nullish(),
	status: text.nullish(),
	eventStatus: text.nullish(),
	planningStatus: text.nullish(),
	testMode: flag.nullish(),
	capacity: count.nullish(),
	planners: z.array(planner1Reply).nullish(),
	stakeholders: z.array(stakeholderReply).nullish(),
	customFields: z.array(customFieldReply2).nullish(),
	category: lookupReply.nullish(),
	type: text.nullish(),
	image: eventImageReply.nullish(),
	_links: eventLinksReply.nullish(),
	created: text.nullish(),
	lastModified: text.nullish(),
	meetingRequestId: text.nullish(),
	createdBy: text.nullish(),
	lastModifiedBy: text.nullish(),
});
export interface Event1Reply extends z.infer<typeof event1ReplySchema> {}
const event1Reply: z.ZodType<Event1Reply> = event1ReplySchema;
const eventJson1Reply = z.looseObject({ id: text.nullish() });
const emailJsonReply = z.looseObject({ id: text.nullish() });
const attendeeResponseJsonReply = z.looseObject({
	id: text.nullish(),
	status: text.nullish(),
	errorMessage: text.nullish(),
});
const budgetCategoryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const budgetSubCategoryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const budgetVendorReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
});
const budgetRfpReply = z.looseObject({ id: text.nullish() });
const generalLedger1Reply = z.looseObject({
	id: text.nullish(),
	code: text.nullish(),
	name: text.nullish(),
});
const budgetCostAvoidanceReply = z.looseObject({
	amount: count.nullish(),
	description: text.nullish(),
});
const budgetGratuityReply = z.looseObject({
	gratuity: count.nullish(),
	appliedGratuityValue: count.nullish(),
});
const budgetTaxReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	taxType: text.nullish(),
	tax: count.nullish(),
	appliedTaxValue: count.nullish(),
});
const budgetCostDetail1Reply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	units: count.nullish(),
	cost: count.nullish(),
	gratuityDetail: budgetGratuityReply.nullish(),
	taxDetail: z.array(budgetTaxReply).nullish(),
	totalCost: count.nullish(),
});
const budgetSavingsReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	value: count.nullish(),
});
const budgetAssociatedRegistrantReply = z.looseObject({
	firstName: text.nullish(),
	lastName: text.nullish(),
	hcpStatus: flag.nullish(),
	inviteeId: text.nullish(),
	contactId: text.nullish(),
});
const budgetVersionReply = z.looseObject({ id: text.nullish() });
const budgetItemCustomFieldReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	value: z.array(text).nullish(),
	order: count.nullish(),
});
const budgetItemListResponseReplySchema = z.looseObject({
	event: z.looseObject({ id: text.nullish() }).nullish(),
	id: text.nullish(),
	costType: text.nullish(),
	name: text.nullish(),
	code: text.nullish(),
	category: budgetCategoryReply.nullish(),
	subCategory: budgetSubCategoryReply.nullish(),
	status: text.nullish(),
	vendor: budgetVendorReply.nullish(),
	rfp: budgetRfpReply.nullish(),
	date: text.nullish(),
	lastModifiedDate: text.nullish(),
	generalLedger: generalLedger1Reply.nullish(),
	costAvoidance: budgetCostAvoidanceReply.nullish(),
	costIncludesTaxGratuity: flag.nullish(),
	calculateTaxOnGratuity: flag.nullish(),
	gratuityType: text.nullish(),
	internalNote: text.nullish(),
	currency: text.nullish(),
	conversionRateLocked: flag.nullish(),
	conversionRate: count.nullish(),
	costDetail: z.array(budgetCostDetail1Reply).nullish(),
	savings: z.array(budgetSavingsReply).nullish(),
	associatedRegistrants: z.array(budgetAssociatedRegistrantReply).nullish(),
	associatedSession: text.nullish(),
	budgetVersion: budgetVersionReply.nullish(),
	customFields: z.array(budgetItemCustomFieldReply).nullish(),
	deleted: flag.nullish(),
});
export interface BudgetItemListResponseReply
	extends z.infer<typeof budgetItemListResponseReplySchema> {}
const budgetItemListResponseReply: z.ZodType<BudgetItemListResponseReply> =
	budgetItemListResponseReplySchema;
const budgetCostDetailReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	totalCostValue: count.nullish(),
	totalAppliedTax: count.nullish(),
	totalAppliedGratuity: count.nullish(),
});
const eventBudgetTotalsReply = z.looseObject({
	event: z.looseObject({ id: text.nullish() }).nullish(),
	version: z
		.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			default: flag.nullish(),
		})
		.nullish(),
	lastModifiedDate: text.nullish(),
	currency: text.nullish(),
	totalHighLevelEstimate: z.looseObject({ amount: count.nullish() }).nullish(),
	costDetail: z.array(budgetCostDetailReply).nullish(),
});
const errorResponseBase1Reply2 = z.looseObject({
	id: text.nullish(),
	code: count.nullish(),
	message: text.nullish(),
	target: text.nullish(),
});
const errorResponse2Reply = z.looseObject({
	id: text.nullish(),
	code: count.nullish(),
	message: text.nullish(),
	target: text.nullish(),
	details: z.array(errorResponseBase1Reply2).nullish(),
});
const attendeeInvitesBulkResponseItem1Reply = z.looseObject({
	data: z.union([attendeeAddResponseReply, errorResponse2Reply]).nullish(),
	status: count.nullish(),
	message: text.nullish(),
	request: map.nullish(),
});
const discountMethodReply = z.looseObject({
	type: text.nullish(),
	value: count.nullish(),
});
const discountCapacityReply = z.looseObject({
	total: count.nullish(),
	used: count.nullish(),
});
const existingDiscountCodeReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	name: text.nullish(),
	active: flag.nullish(),
	stackable: flag.nullish(),
	method: discountMethodReply.nullish(),
	effectiveFrom: text.nullish(),
	effectiveTo: text.nullish(),
	note: text.nullish(),
	code: text.nullish(),
	audienceType: text.nullish(),
	includeGuestsTowardsCapacity: flag.nullish(),
	autoApply: flag.nullish(),
	applyToAllAgendaItems: flag.nullish(),
	id: text.nullish(),
	level: text.nullish(),
	capacity: discountCapacityReply.nullish(),
	type: text.nullish(),
	applyToAllEvents: flag.nullish(),
});
export interface ExistingDiscountCodeReply
	extends z.infer<typeof existingDiscountCodeReplySchema> {}
const existingDiscountCodeReply: z.ZodType<ExistingDiscountCodeReply> =
	existingDiscountCodeReplySchema;
const existingVolumeDiscountReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	name: text.nullish(),
	active: flag.nullish(),
	stackable: flag.nullish(),
	method: discountMethodReply.nullish(),
	effectiveFrom: text.nullish(),
	effectiveTo: text.nullish(),
	note: text.nullish(),
	thresholdType: text.nullish(),
	thresholdLimit: count.nullish(),
	interval: count.nullish(),
	includePrimaryRegistrant: flag.nullish(),
	type: text.nullish(),
	id: text.nullish(),
	level: text.nullish(),
});
export interface ExistingVolumeDiscountReply
	extends z.infer<typeof existingVolumeDiscountReplySchema> {}
const existingVolumeDiscountReply: z.ZodType<ExistingVolumeDiscountReply> =
	existingVolumeDiscountReplySchema;
const createUpdateDiscountCodeResponseReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	name: text.nullish(),
	active: flag.nullish(),
	stackable: flag.nullish(),
	method: discountMethodReply.nullish(),
	effectiveFrom: text.nullish(),
	effectiveTo: text.nullish(),
	note: text.nullish(),
	code: text.nullish(),
	audienceType: text.nullish(),
	includeGuestsTowardsCapacity: flag.nullish(),
	autoApply: flag.nullish(),
	applyToAllAgendaItems: flag.nullish(),
	id: text.nullish(),
	level: text.nullish(),
	capacity: discountCapacityReply.nullish(),
	type: text.nullish(),
});
export interface CreateUpdateDiscountCodeResponseReply
	extends z.infer<typeof createUpdateDiscountCodeResponseReplySchema> {}
const createUpdateDiscountCodeResponseReply: z.ZodType<CreateUpdateDiscountCodeResponseReply> =
	createUpdateDiscountCodeResponseReplySchema;
const agendaItem2Reply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	discount: uuidReply.nullish(),
});
const generalLedger2Reply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	code: text.nullish(),
});
const donationItem1Reply = z.looseObject({
	registrantInformation: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	code: text.nullish(),
	minimumAmountAllowedPerInvitee: count.nullish(),
	maximumAmountAllowedPerInvitee: count.nullish(),
	generalLedger: generalLedger2Reply.nullish(),
	registrationTypes: z.array(text).nullish(),
	openForRegistration: flag.nullish(),
	automaticallyClosesOn: text.nullish(),
});
const pagingJson1Reply = z.looseObject({
	nextToken: text.nullish(),
	currentToken: text.nullish(),
	limit: count.nullish(),
	totalCount: count.nullish(),
	_links: paginationLinksJsonReply.nullish(),
});
const invitationListIdJsonReply = z.looseObject({ id: text.nullish() });
const eventEmailJsonReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	name: text.nullish(),
	subject: text.nullish(),
	fromName: text.nullish(),
	fromEmail: text.nullish(),
	plaintextBody: text.nullish(),
	htmlBody: text.nullish(),
	locale: text.nullish(),
	clickTrackingEnabled: flag.nullish(),
	replyToName: text.nullish(),
	replyToEmail: text.nullish(),
	id: text.nullish(),
	active: flag.nullish(),
	invitationList: invitationListIdJsonReply.nullish(),
});
export interface EventEmailJsonReply
	extends z.infer<typeof eventEmailJsonReplySchema> {}
const eventEmailJsonReply: z.ZodType<EventEmailJsonReply> =
	eventEmailJsonReplySchema;
const attendee4Reply = z.looseObject({ id: text.nullish() });
const flightDetailReplySchema = z.looseObject({
	airline: text.nullish(),
	flightNumber: text.nullish(),
	origin: text.nullish(),
	originCode: text.nullish(),
	destination: text.nullish(),
	destinationCode: text.nullish(),
	departing: text.nullish(),
	arriving: text.nullish(),
	seatNumber: text.nullish(),
	ticketClass: text.nullish(),
	flightConfirmationNumber: text.nullish(),
	flightGDSRecordLocator: text.nullish(),
	journeySegment: text.nullish(),
});
export interface FlightDetailReply
	extends z.infer<typeof flightDetailReplySchema> {}
const flightDetailReply: z.ZodType<FlightDetailReply> = flightDetailReplySchema;
const attendeeAnswer1Reply = z.looseObject({
	question: z.looseObject({ id: text.nullish() }).nullish(),
	value: z.array(text).nullish(),
});
const airActualReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	airActualId: text.nullish(),
	requesterId: text.nullish(),
	status: text.nullish(),
	requesterType: text.nullish(),
	name: text.nullish(),
	confirmationNumber: text.nullish(),
	totalAmount: count.nullish(),
	currencyCode: text.nullish(),
	note: text.nullish(),
	recordLocatorGDS: text.nullish(),
	noteGDS: text.nullish(),
	journeyType: text.nullish(),
	flightDetail: z.array(flightDetailReply).nullish(),
	airActualAnswers: z.array(attendeeAnswer1Reply).nullish(),
});
export interface AirActualReply extends z.infer<typeof airActualReplySchema> {}
const airActualReply: z.ZodType<AirActualReply> = airActualReplySchema;
const airActualDetailReply = z.looseObject({
	attendee: attendee4Reply.nullish(),
	airActualDetails: z.array(airActualReply).nullish(),
});
const legDetailReply = z.looseObject({
	origin: text.nullish(),
	destination: text.nullish(),
	date: text.nullish(),
	time: text.nullish(),
});
const airlinePreferenceReply = z.looseObject({
	airlineName: text.nullish(),
	rewardsCode: text.nullish(),
});
const airRequestReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	airRequestId: text.nullish(),
	requesterId: text.nullish(),
	requesterType: text.nullish(),
	requesterFirstName: text.nullish(),
	requesterMiddleName: text.nullish(),
	requesterLastName: text.nullish(),
	requesterSuffix: text.nullish(),
	fullName: text.nullish(),
	redressNumber: text.nullish(),
	knownTravelerNumber: text.nullish(),
	outgoingLeg: legDetailReply.nullish(),
	incomingLeg: legDetailReply.nullish(),
	seatType: text.nullish(),
	ticketType: text.nullish(),
	foodPreference: text.nullish(),
	specialRequest: text.nullish(),
	airlinePreference: z.array(airlinePreferenceReply).nullish(),
	ageCategory: text.nullish(),
	status: text.nullish(),
	dateOfBirth: text.nullish(),
	gender: text.nullish(),
	plannerMemo: text.nullish(),
	airRequestAnswers: z.array(attendeeAnswer1Reply).nullish(),
});
export interface AirRequestReply
	extends z.infer<typeof airRequestReplySchema> {}
const airRequestReply: z.ZodType<AirRequestReply> = airRequestReplySchema;
const airReservationDetailReply = z.looseObject({
	attendee: attendee4Reply.nullish(),
	airRequestDetails: z.array(airRequestReply).nullish(),
});
const address9Reply = z.looseObject({
	address1: text.nullish(),
	address2: text.nullish(),
	address3: text.nullish(),
	city: text.nullish(),
	countryCode: text.nullish(),
	postalCode: text.nullish(),
	region: text.nullish(),
	regionCode: text.nullish(),
	country: text.nullish(),
});
const hotelRoomRateReply = z.looseObject({
	roomNight: text.nullish(),
	roomRate: count.nullish(),
});
const hotelRequestReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	hotelRequestId: text.nullish(),
	requesterId: text.nullish(),
	requesterType: text.nullish(),
	requesterFirstName: text.nullish(),
	requesterLastName: text.nullish(),
	hotelName: text.nullish(),
	hotelCode: text.nullish(),
	roomName: text.nullish(),
	roomCode: text.nullish(),
	quantity: count.nullish(),
	roommateRequested: text.nullish(),
	specialRequest: text.nullish(),
	rewardsCode: text.nullish(),
	checkinDate: text.nullish(),
	checkoutDate: text.nullish(),
	smoking: flag.nullish(),
	cancelled: flag.nullish(),
	status: text.nullish(),
	confirmationNumber: text.nullish(),
	isADAAccessible: flag.nullish(),
	shareRoom: flag.nullish(),
	roommateLeader: flag.nullish(),
	gender: text.nullish(),
	totalAmount: count.nullish(),
	currencyCode: text.nullish(),
	roomCharge: flag.nullish(),
	roomTaxBillingInstructions: text.nullish(),
	incidentalBillingInstructions: text.nullish(),
	plannerMemo: text.nullish(),
	earliestShoulderDate: text.nullish(),
	latestShoulderDate: text.nullish(),
	roomTaxBillingExceptions: text.nullish(),
	incidentalBillingExceptions: text.nullish(),
	hotelAddress: address9Reply.nullish(),
	hotelRoomRates: z.array(hotelRoomRateReply).nullish(),
	hotelRequestAnswers: z.array(attendeeAnswer1Reply).nullish(),
});
export interface HotelRequestReply
	extends z.infer<typeof hotelRequestReplySchema> {}
const hotelRequestReply: z.ZodType<HotelRequestReply> = hotelRequestReplySchema;
const hotelReservationDetailReply = z.looseObject({
	attendee: attendee4Reply.nullish(),
	hotelRequestDetails: z.array(hotelRequestReply).nullish(),
});
const event5Reply = z.looseObject({ id: text.nullish() });
const exhibitorCategoryResponseReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	event: event5Reply.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	order: count.nullish(),
	type: text.nullish(),
	id: text.nullish(),
	bannerId: text.nullish(),
	bannerUrl: text.nullish(),
});
export interface ExhibitorCategoryResponseReply
	extends z.infer<typeof exhibitorCategoryResponseReplySchema> {}
const exhibitorCategoryResponseReply: z.ZodType<ExhibitorCategoryResponseReply> =
	exhibitorCategoryResponseReplySchema;
const baseChoiceReply = z.looseObject({
	id: text.nullish(),
	text: text.nullish(),
});
const additionalChoice1Reply = z.looseObject({ text: text.nullish() });
const exhibitorAnswerLimitsReply = z.looseObject({
	minLength: count.nullish(),
	maxLength: count.nullish(),
	minSelections: count.nullish(),
	maxSelections: count.nullish(),
});
const existingExhibitorQuestionReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	event: event5Reply.nullish(),
	text: text.nullish(),
	code: text.nullish(),
	type: text.nullish(),
	required: flag.nullish(),
	choices: z.array(baseChoiceReply).nullish(),
	notApplicableAnswer: additionalChoice1Reply.nullish(),
	otherAnswer: additionalChoice1Reply.nullish(),
	answerFormat: text.nullish(),
	answerLimits: exhibitorAnswerLimitsReply.nullish(),
	defaultToCurrentDate: flag.nullish(),
	id: text.nullish(),
	displayOrder: count.nullish(),
});
export interface ExistingExhibitorQuestionReply
	extends z.infer<typeof existingExhibitorQuestionReplySchema> {}
const existingExhibitorQuestionReply: z.ZodType<ExistingExhibitorQuestionReply> =
	existingExhibitorQuestionReplySchema;
const address5Reply = z.looseObject({
	address1: text.nullish(),
	address2: text.nullish(),
	city: text.nullish(),
	region: text.nullish(),
	postalCode: text.nullish(),
	country: text.nullish(),
});
const contactLinks1Reply = z.looseObject({
	twitterUrl: linkReply.nullish(),
	facebookUrl: linkReply.nullish(),
	linkedInUrl: linkReply.nullish(),
	instagramUrl: linkReply.nullish(),
});
const sponsorshipLevelReply = z.looseObject({ id: text.nullish() });
const exhibitorResponseReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	event: event5Reply.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	code: text.nullish(),
	sourceId: text.nullish(),
	location: text.nullish(),
	address: address5Reply.nullish(),
	email: text.nullish(),
	mobilePhone: text.nullish(),
	workPhone: text.nullish(),
	otherPhone: text.nullish(),
	website: text.nullish(),
	contactLinks: contactLinks1Reply.nullish(),
	deleted: flag.nullish(),
	hidden: flag.nullish(),
	eventSponsor: flag.nullish(),
	featured: flag.nullish(),
	sponsorOnlyExhibitor: flag.nullish(),
	hiddenFromRegistration: flag.nullish(),
	sponsorshipLevel: sponsorshipLevelReply.nullish(),
	id: text.nullish(),
	profileLogoId: text.nullish(),
	profileLogoUrl: text.nullish(),
	bannerId: text.nullish(),
	bannerUrl: text.nullish(),
	approvalStatus: text.nullish(),
});
export interface ExhibitorResponseReply
	extends z.infer<typeof exhibitorResponseReplySchema> {}
const exhibitorResponseReply: z.ZodType<ExhibitorResponseReply> =
	exhibitorResponseReplySchema;
const exhibitorReply = z.looseObject({ id: text.nullish() });
const exhibitorAdminResponseReply = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	exhibitor: exhibitorReply.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	email: text.nullish(),
	id: text.nullish(),
});
const attendee2Reply = z.looseObject({ id: text.nullish() });
const boothStaffResponseReply = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	attendee: attendee2Reply.nullish(),
	event: event5Reply.nullish(),
	exhibitor: exhibitorReply.nullish(),
	id: text.nullish(),
});
const answer2Reply = z.looseObject({
	type: text.nullish(),
	value: text.nullish(),
	choice: z.looseObject({ id: text.nullish() }).nullish(),
});
const existingExhibitorAnswerReply = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	question: uuidReply.nullish(),
	event: event5Reply.nullish(),
	exhibitor: exhibitorReply.nullish(),
	answers: z.array(answer2Reply).nullish(),
	id: text.nullish(),
});
const featureTierJsonReply = z.looseObject({
	name: text.nullish(),
	locked: flag.nullish(),
	lockReason: text.nullish(),
});
const eventFeatureJsonReply = z.looseObject({
	type: text.nullish(),
	enabled: flag.nullish(),
	locked: flag.nullish(),
	lockedReason: text.nullish(),
	enabledTier: text.nullish(),
	availableTiers: z.array(featureTierJsonReply).nullish(),
	config: code0Reply.nullish(),
	weblink: text.nullish(),
});
const pricingConfigJsonReply = z.looseObject({
	enabled: flag.nullish(),
	invoicePrefix: text.nullish(),
	revenueGoal: count.nullish(),
	merchantAccount: text.nullish(),
	currency: text.nullish(),
	allowedPaymentMethods: z.array(text).nullish(),
});
const product1Reply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	name: text.nullish(),
});
const earlyBirdPricingReply = z.looseObject({
	id: text.nullish(),
	amount: count.nullish(),
	registerByDate: text.nullish(),
	maxRefund: count.nullish(),
});
const refundPolicyReply = z.looseObject({
	amount: count.nullish(),
	percentage: count.nullish(),
	type: text.nullish(),
	cancelByDate: text.nullish(),
});
const ageneralLedgerCodeUsedToCategorizeFinancialDataWhichHelpsBusinessesAnalyzeAndReportOnTheirFinancialActivityReply =
	z.looseObject({
		id: text.nullish(),
		name: text.nullish(),
		code: text.nullish(),
		allocation: count.nullish(),
	});
const feeItemReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	amount: count.nullish(),
	currency: text.nullish(),
	product: product1Reply.nullish(),
	earlyBirdPricing: z.array(earlyBirdPricingReply).nullish(),
	refundPolicy: z.array(refundPolicyReply).nullish(),
	active: flag.nullish(),
	display: flag.nullish(),
	default: flag.nullish(),
	generalLedgerCodes: z
		.array(
			ageneralLedgerCodeUsedToCategorizeFinancialDataWhichHelpsBusinessesAnalyzeAndReportOnTheirFinancialActivityReply,
		)
		.nullish(),
	registrationTypes: z.array(text).nullish(),
});
export interface FeeItemReply extends z.infer<typeof feeItemReplySchema> {}
const feeItemReply: z.ZodType<FeeItemReply> = feeItemReplySchema;
const invitationListJsonReply = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	locale: text.nullish(),
	default: flag.nullish(),
});
const anniversaryReplySchema = z.looseObject({
	registrantInformation: text.nullish(),
	id: text.nullish(),
	type: text.nullish(),
	item: text.nullish(),
	contactType: z.looseObject({ id: text.nullish() }).nullish(),
	price: count.nullish(),
	renewalPrice: count.nullish(),
	description: text.nullish(),
	code: text.nullish(),
	registrationTypes: z.array(text).nullish(),
	openForRegistration: flag.nullish(),
	automaticClosureDate: text.nullish(),
	generalLedger: generalLedger2Reply.nullish(),
	currency: text.nullish(),
	renewalType: text.nullish(),
	duration: text.nullish(),
	customDuration: z.looseObject({ days: count.nullish() }).nullish(),
});
export interface AnniversaryReply
	extends z.infer<typeof anniversaryReplySchema> {}
const anniversaryReply: z.ZodType<AnniversaryReply> = anniversaryReplySchema;
const calendarReplySchema = z.looseObject({
	registrantInformation: text.nullish(),
	id: text.nullish(),
	type: text.nullish(),
	item: text.nullish(),
	contactType: z.looseObject({ id: text.nullish() }).nullish(),
	price: count.nullish(),
	renewalPrice: count.nullish(),
	description: text.nullish(),
	code: text.nullish(),
	registrationTypes: z.array(text).nullish(),
	openForRegistration: flag.nullish(),
	automaticClosureDate: text.nullish(),
	generalLedger: generalLedger2Reply.nullish(),
	currency: text.nullish(),
	renewalType: text.nullish(),
	proRated: flag.nullish(),
});
export interface CalendarReply extends z.infer<typeof calendarReplySchema> {}
const calendarReply: z.ZodType<CalendarReply> = calendarReplySchema;
const eventReply = z.looseObject({ id: text.nullish() });
const attendeeReply2 = z.looseObject({ id: text.nullish() });
const discountDetailReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	code: text.nullish(),
	type: text.nullish(),
	value: count.nullish(),
	amount: count.nullish(),
});
const orderDetailReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	event: eventReply.nullish(),
	attendee: attendeeReply2.nullish(),
	number: text.nullish(),
	cancelled: flag.nullish(),
	type: text.nullish(),
	invoiceNumber: text.nullish(),
	amountOrdered: count.nullish(),
	amountPaid: count.nullish(),
	amountDue: count.nullish(),
	discounts: z.array(discountDetailReply).nullish(),
	paymentMethod: text.nullish(),
	referenceNumber: text.nullish(),
	deleted: flag.nullish(),
});
export interface OrderDetailReply
	extends z.infer<typeof orderDetailReplySchema> {}
const orderDetailReply: z.ZodType<OrderDetailReply> = orderDetailReplySchema;
const orderRefReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
});
const guestReply = z.looseObject({ id: text.nullish() });
const productOrderItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
});
const feeReply = z.looseObject({ id: text.nullish(), name: text.nullish() });
const generalLedgerAllocationReply = z.looseObject({
	type: text.nullish(),
	value: count.nullish(),
});
const generalLedgerReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	code: text.nullish(),
	description: text.nullish(),
	allocationPercentage: count.nullish(),
	allocation: generalLedgerAllocationReply.nullish(),
});
const orderItemResponseReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	order: orderRefReply.nullish(),
	event: eventReply.nullish(),
	attendee: attendeeReply2.nullish(),
	guest: flag.nullish(),
	guestDetail: guestReply.nullish(),
	product: productOrderItemReply.nullish(),
	active: flag.nullish(),
	name: text.nullish(),
	price: count.nullish(),
	fee: feeReply.nullish(),
	quantity: count.nullish(),
	amountOrdered: count.nullish(),
	amountPaid: count.nullish(),
	amountDue: count.nullish(),
	productPriceTierAmount: count.nullish(),
	tiered: flag.nullish(),
	generalLedgerItems: z.array(generalLedgerReply).nullish(),
	discounts: z.array(discountDetailReply).nullish(),
	deleted: flag.nullish(),
});
export interface OrderItemResponseReply
	extends z.infer<typeof orderItemResponseReplySchema> {}
const orderItemResponseReply: z.ZodType<OrderItemResponseReply> =
	orderItemResponseReplySchema;
const planningDocumentEventIdReply = z.looseObject({ id: text.nullish() });
const planningDocumentReferenceLinkReply = z.looseObject({
	url: text.nullish(),
	expiration: text.nullish(),
});
const planningDocumentReplySchema = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	size: count.nullish(),
	uploaded: text.nullish(),
	uploadedBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	event: planningDocumentEventIdReply.nullish(),
	category: text.nullish(),
	mimeType: text.nullish(),
	description: text.nullish(),
	secured: flag.nullish(),
	referenceLink: planningDocumentReferenceLinkReply.nullish(),
});
export interface PlanningDocumentReply
	extends z.infer<typeof planningDocumentReplySchema> {}
const planningDocumentReply: z.ZodType<PlanningDocumentReply> =
	planningDocumentReplySchema;
const quantityItemReply2 = z.looseObject({
	registrantInformation: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	code: text.nullish(),
	maximumItemsPerInvitee: count.nullish(),
	registrationTypes: z.array(text).nullish(),
	openForRegistration: flag.nullish(),
	automaticallyClosesOn: text.nullish(),
	capacity: count.nullish(),
	closeEventOnCapacityFull: flag.nullish(),
});
const existingRegistrationPathReply = z.looseObject({
	name: text.nullish(),
	code: text.nullish(),
	description: text.nullish(),
	waitlistEnabled: flag.nullish(),
	id: text.nullish(),
});
const capacity1Reply = z.looseObject({
	remaining: count.nullish(),
	consumed: count.nullish(),
	total: count.nullish(),
});
const associatedRegistrationPathReply = z.looseObject({ id: text.nullish() });
const existingRegistrationTypeWithAssociatedRegPathReplySchema = z.looseObject({
	name: text.nullish(),
	code: text.nullish(),
	description: text.nullish(),
	virtual: flag.nullish(),
	openForRegistration: flag.nullish(),
	automaticOpenDate: text.nullish(),
	automaticEndDate: text.nullish(),
	event: z.looseObject({ id: text.nullish() }).nullish(),
	id: text.nullish(),
	capacity: capacity1Reply.nullish(),
	registrationPath: associatedRegistrationPathReply.nullish(),
});
export interface ExistingRegistrationTypeWithAssociatedRegPathReply
	extends z.infer<
		typeof existingRegistrationTypeWithAssociatedRegPathReplySchema
	> {}
const existingRegistrationTypeWithAssociatedRegPathReply: z.ZodType<ExistingRegistrationTypeWithAssociatedRegPathReply> =
	existingRegistrationTypeWithAssociatedRegPathReplySchema;
const existingSeatingReply = z.looseObject({
	name: text.nullish(),
	code: text.nullish(),
	readOnly: flag.nullish(),
	sourceId: text.nullish(),
	id: text.nullish(),
	tableCount: count.nullish(),
	totalCapacity: count.nullish(),
});
const expandableSeatingReply = z.looseObject({ id: text.nullish() });
const expandableTableReply = z.looseObject({ id: text.nullish() });
const expandableSeatReply = z.looseObject({ id: text.nullish() });
const tableAssignmentReply = z.looseObject({
	seating: expandableSeatingReply.nullish(),
	table: expandableTableReply.nullish(),
	seat: expandableSeatReply.nullish(),
	attendee: z.looseObject({ id: text.nullish() }).nullish(),
});
const existingTableWithSeatsReply = z.looseObject({
	name: text.nullish(),
	code: text.nullish(),
	capacity: count.nullish(),
	description: text.nullish(),
	sourceId: text.nullish(),
	open: flag.nullish(),
	id: text.nullish(),
	seats: z.array(expandableSeatReply).nullish(),
});
const sessionLocationReply = z.looseObject({
	id: text.nullish(),
	code: text.nullish(),
	name: text.nullish(),
});
const existingSponsorshipLevelReply = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	event: event5Reply.nullish(),
	name: text.nullish(),
	id: text.nullish(),
	rank: count.nullish(),
});
const surveyAuthorReply = z.looseObject({
	firstName: text.nullish(),
	lastName: text.nullish(),
	company: text.nullish(),
	title: text.nullish(),
	email: text.nullish(),
});
const eventSurveyReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	title: text.nullish(),
	code: text.nullish(),
	timezone: text.nullish(),
	author: surveyAuthorReply.nullish(),
	description: text.nullish(),
	closeAfter: text.nullish(),
	type: text.nullish(),
	availableTo: text.nullish(),
	audienceType: text.nullish(),
	sessionMatch: text.nullish(),
	sessions: z.array(text).nullish(),
	parentId: text.nullish(),
});
export interface EventSurveyReply
	extends z.infer<typeof eventSurveyReplySchema> {}
const eventSurveyReply: z.ZodType<EventSurveyReply> = eventSurveyReplySchema;
const choice2Reply = z.looseObject({
	id: text.nullish(),
	text: text.nullish(),
	shortText: text.nullish(),
	label: text.nullish(),
});
const category2Reply = z.looseObject({
	id: text.nullish(),
	text: text.nullish(),
	shortText: text.nullish(),
	required: flag.nullish(),
});
const textField1Reply = z.looseObject({
	id: text.nullish(),
	text: text.nullish(),
	shortText: text.nullish(),
});
const additionalChoice2Reply = z.looseObject({
	text: text.nullish(),
	shortText: text.nullish(),
});
const field5Reply = z.looseObject({
	id: text.nullish(),
	text: text.nullish(),
	shortText: text.nullish(),
	type: text.nullish(),
	choices: z.array(choice2Reply).nullish(),
	notApplicableAnswer: additionalChoice2Reply.nullish(),
	otherAnswer: additionalChoice2Reply.nullish(),
	required: flag.nullish(),
});
const eventSurveyQuestionReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	text: text.nullish(),
	shortText: text.nullish(),
	htmlText: text.nullish(),
	code: text.nullish(),
	type: text.nullish(),
	choices: z.array(choice2Reply).nullish(),
	categories: z.array(category2Reply).nullish(),
	subCategories: z.array(textField1Reply).nullish(),
	notApplicableAnswer: additionalChoice2Reply.nullish(),
	otherAnswer: additionalChoice2Reply.nullish(),
	comments: text.nullish(),
	required: flag.nullish(),
	fields: z.array(field5Reply).nullish(),
	maxScore: count.nullish(),
	totalSum: count.nullish(),
	survey: uuidReply.nullish(),
	event: uuidReply.nullish(),
});
export interface EventSurveyQuestionReply
	extends z.infer<typeof eventSurveyQuestionReplySchema> {}
const eventSurveyQuestionReply: z.ZodType<EventSurveyQuestionReply> =
	eventSurveyQuestionReplySchema;
const event6Reply = z.looseObject({ id: text.nullish() });
const respondentEventSurveyReferenceReply = z.looseObject({
	id: text.nullish(),
	status: text.nullish(),
	score: count.nullish(),
	maxPossibleScore: count.nullish(),
	percentageScore: count.nullish(),
	session: z.looseObject({ id: text.nullish() }).nullish(),
});
const eventSurveyRespondentReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	responseCode: text.nullish(),
	responseDuration: count.nullish(),
	localeId: text.nullish(),
	respondedThrough: text.nullish(),
	referenceId: text.nullish(),
	score: count.nullish(),
	maxPossibleScore: count.nullish(),
	percentageScore: count.nullish(),
	_links: z.looseObject({ surveyUrl: linkReply.nullish() }).nullish(),
	sourceId: text.nullish(),
	event: event6Reply.nullish(),
	attendee: z.looseObject({ id: text.nullish() }).nullish(),
	contact: z.looseObject({ id: text.nullish() }).nullish(),
	surveys: z.array(respondentEventSurveyReferenceReply).nullish(),
});
export interface EventSurveyRespondentReply
	extends z.infer<typeof eventSurveyRespondentReplySchema> {}
const eventSurveyRespondentReply: z.ZodType<EventSurveyRespondentReply> =
	eventSurveyRespondentReplySchema;
const answer1Reply = z.looseObject({
	type: text.nullish(),
	value: text.nullish(),
	choice: uuidReply.nullish(),
	category: uuidReply.nullish(),
	subCategory: uuidReply.nullish(),
	field: uuidReply.nullish(),
});
const eventSurveyResponseReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	respondent: uuidReply.nullish(),
	question: uuidReply.nullish(),
	answers: z.array(answer1Reply).nullish(),
	score: count.nullish(),
	event: event6Reply.nullish(),
	survey: uuidReply.nullish(),
	session: uuidReply.nullish(),
	speaker: uuidReply.nullish(),
});
export interface EventSurveyResponseReply
	extends z.infer<typeof eventSurveyResponseReplySchema> {}
const eventSurveyResponseReply: z.ZodType<EventSurveyResponseReply> =
	eventSurveyResponseReplySchema;
const taxScheduleReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	defaultRate: count.nullish(),
});
const taxReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	active: flag.nullish(),
	code: text.nullish(),
	calculateBy: text.nullish(),
	percentage: count.nullish(),
	amount: count.nullish(),
	taxSchedule: taxScheduleReply.nullish(),
	generalLedgerCode:
		ageneralLedgerCodeUsedToCategorizeFinancialDataWhichHelpsBusinessesAnalyzeAndReportOnTheirFinancialActivityReply.nullish(),
});
export interface TaxReply extends z.infer<typeof taxReplySchema> {}
const taxReply: z.ZodType<TaxReply> = taxReplySchema;
const orderReply = z.looseObject({ id: text.nullish() });
const billingAddressReply = z.looseObject({
	address1: text.nullish(),
	address2: text.nullish(),
	address3: text.nullish(),
	city: text.nullish(),
	countryCode: text.nullish(),
	postalCode: text.nullish(),
	region: text.nullish(),
	regionCode: text.nullish(),
});
const transactionDetailResponseReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	processorTransactionId: text.nullish(),
	event: eventReply.nullish(),
	attendee: attendeeReply2.nullish(),
	orders: z.array(orderReply).nullish(),
	journalNumber: text.nullish(),
	paymentType: text.nullish(),
	paymentMethod: text.nullish(),
	success: flag.nullish(),
	date: text.nullish(),
	batchNumber: text.nullish(),
	referenceNumber: text.nullish(),
	amount: count.nullish(),
	currency: text.nullish(),
	paymentNote: text.nullish(),
	nameOnCreditCard: text.nullish(),
	expirationDateOfCreditCard: text.nullish(),
	billingAddress: billingAddressReply.nullish(),
});
export interface TransactionDetailResponseReply
	extends z.infer<typeof transactionDetailResponseReplySchema> {}
const transactionDetailResponseReply: z.ZodType<TransactionDetailResponseReply> =
	transactionDetailResponseReplySchema;
const transactionItemCreateReply = z.looseObject({
	product: productOrderItemReply.nullish(),
	amount: count.nullish(),
});
const transactionIdReply = z.looseObject({
	id: text.nullish(),
	processorTransactionId: text.nullish(),
});
const orderItemRefReply = z.looseObject({ id: text.nullish() });
const transactionItemResponseReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	uniqueId: text.nullish(),
	transaction: transactionIdReply.nullish(),
	event: eventReply.nullish(),
	attendee: attendeeReply2.nullish(),
	product: productOrderItemReply.nullish(),
	orderItem: orderItemRefReply.nullish(),
	name: text.nullish(),
	amount: count.nullish(),
	currency: text.nullish(),
});
export interface TransactionItemResponseReply
	extends z.infer<typeof transactionItemResponseReplySchema> {}
const transactionItemResponseReply: z.ZodType<TransactionItemResponseReply> =
	transactionItemResponseReplySchema;
const userGroupReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const voucherCapacityReply = z.looseObject({
	total: count.nullish(),
	redeemedCount: count.nullish(),
});
const voucherReply = z.looseObject({
	id: text.nullish(),
	code: text.nullish(),
	description: text.nullish(),
	alertEmailAddress: text.nullish(),
	capacity: voucherCapacityReply.nullish(),
	lastModifiedBy: text.nullish(),
	lastModifiedDate: text.nullish(),
});
const attendee3Reply = z.looseObject({ id: text.nullish() });
const eventWeblinkJsonReply = z.looseObject({
	name: text.nullish(),
	url: text.nullish(),
	landingPage: text.nullish(),
	locale: text.nullish(),
});
const attendee1Reply = z.looseObject({ id: text.nullish() });
const boothStaffReply = z.looseObject({ id: text.nullish() });
const deviceReply = z.looseObject({ id: text.nullish(), name: text.nullish() });
const appointment1Reply = z.looseObject({ id: text.nullish() });
const address11Reply = z.looseObject({
	address1: text.nullish(),
	address2: text.nullish(),
	city: text.nullish(),
	region: text.nullish(),
	regionCode: text.nullish(),
	postalCode: text.nullish(),
	country: text.nullish(),
	countryCode: text.nullish(),
});
const leadReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	event: event5Reply.nullish(),
	exhibitor: exhibitorReply.nullish(),
	attendee: attendee1Reply.nullish(),
	boothStaff: boothStaffReply.nullish(),
	device: deviceReply.nullish(),
	appointment: appointment1Reply.nullish(),
	title: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	email: text.nullish(),
	company: text.nullish(),
	mobilePhone: text.nullish(),
	homeAddress: address11Reply.nullish(),
	homePhone: text.nullish(),
	workAddress: address11Reply.nullish(),
	workPhone: text.nullish(),
	type: text.nullish(),
	application: text.nullish(),
	source: text.nullish(),
	deleted: flag.nullish(),
	comments: text.nullish(),
	licenseCode: text.nullish(),
	matched: flag.nullish(),
	transcriptionStatus: text.nullish(),
	qualified: flag.nullish(),
	additionalBadgekitFields: open.nullish(),
	id: text.nullish(),
});
export interface LeadReply extends z.infer<typeof leadReplySchema> {}
const leadReply: z.ZodType<LeadReply> = leadReplySchema;
const meetingRequestCustomFieldReplySchema = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	value: z.array(text).nullish(),
	order: count.nullish(),
	type: text.nullish(),
	field: flag.nullish(),
	fieldName: text.nullish(),
	hidden: flag.nullish(),
	required: flag.nullish(),
	minLength: count.nullish(),
	maxLength: count.nullish(),
	minChoice: count.nullish(),
	maxChoice: count.nullish(),
	minDate: text.nullish(),
	maxDate: text.nullish(),
	answerTypes: z.array(text).nullish(),
});
export interface MeetingRequestCustomFieldReply
	extends z.infer<typeof meetingRequestCustomFieldReplySchema> {}
const meetingRequestCustomFieldReply: z.ZodType<MeetingRequestCustomFieldReply> =
	meetingRequestCustomFieldReplySchema;
const meetingRequestFormReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	statuses: z.array(text).nullish(),
	active: flag.nullish(),
	questions: z.array(meetingRequestCustomFieldReply).nullish(),
});
const meetingRoomRequirementReply = z.looseObject({
	date: text.nullish(),
	startTime: text.nullish(),
	endTime: text.nullish(),
	agendaItem: text.nullish(),
	agendaItemType: z.array(text).nullish(),
	setupType: z.array(text).nullish(),
	roomSize: count.nullish(),
	numberOfPeople: count.nullish(),
	twentyFourHourHold: flag.nullish(),
	note: text.nullish(),
});
const sleepingRoomRequirementReply = z.looseObject({
	date: text.nullish(),
	any: count.nullish(),
	single: count.nullish(),
	double: count.nullish(),
	suite: count.nullish(),
	staff: count.nullish(),
});
const budgetSubCategory1Reply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const budgetCostDetail1Reply2 = z.looseObject({
	category: budgetCategoryReply.nullish(),
	subCategory: budgetSubCategory1Reply.nullish(),
	units: count.nullish(),
	cost: count.nullish(),
	totalCost: count.nullish(),
});
const budgetEstimateReply = z.looseObject({
	currency: text.nullish(),
	costType: text.nullish(),
	costDetail: z.array(budgetCostDetail1Reply2).nullish(),
});
const meetingRequestQuestionReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	value: z.array(text).nullish(),
	answerType: text.nullish(),
	secondaryValue: text.nullish(),
	compositeValue: z
		.union([
			z.array(meetingRoomRequirementReply),
			z.array(sleepingRoomRequirementReply),
			z.array(budgetEstimateReply),
		])
		.nullish(),
});
const meetingRequestReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	status: text.nullish(),
	statusNote: text.nullish(),
	meetingRequestForm: z
		.looseObject({ id: text.nullish(), name: text.nullish() })
		.nullish(),
	questions: z.array(meetingRequestQuestionReply).nullish(),
	event: z.looseObject({ id: text.nullish() }).nullish(),
	sourceId: text.nullish(),
	code: text.nullish(),
	archiveDate: text.nullish(),
});
export interface MeetingRequestReply
	extends z.infer<typeof meetingRequestReplySchema> {}
const meetingRequestReply: z.ZodType<MeetingRequestReply> =
	meetingRequestReplySchema;
const sessionCategoryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
});
const location1Reply = z.looseObject({
	id: text.nullish(),
	code: text.nullish(),
	name: text.nullish(),
});
const sessionReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	virtual: flag.nullish(),
	event: uuidReply.nullish(),
	title: text.nullish(),
	code: text.nullish(),
	category: namedObjectReply.nullish(),
	type: z
		.looseObject({
			id: text.nullish(),
			code: text.nullish(),
			name: text.nullish(),
		})
		.nullish(),
	location: location1Reply.nullish(),
	description: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	status: text.nullish(),
	automaticallyOpensOn: text.nullish(),
	automaticallyClosesOn: text.nullish(),
	enableWaitlist: flag.nullish(),
	waitlistCapacity: count.nullish(),
	enableWaitlistVirtual: flag.nullish(),
	capacity: count.nullish(),
	capacityUnlimited: flag.nullish(),
	capacityVirtual: count.nullish(),
	virtualCapacityUnlimited: flag.nullish(),
	waitlistCapacityVirtual: count.nullish(),
	timezone: text.nullish(),
	displayOnAgenda: flag.nullish(),
	featured: flag.nullish(),
	group: z.looseObject({ id: text.nullish() }).nullish(),
	admissionItems: z.array(text).nullish(),
	openForRegistration: flag.nullish(),
	openForAttendeeHub: flag.nullish(),
	registrationTypes: z.array(text).nullish(),
	presentationType: text.nullish(),
	dataTagCode: text.nullish(),
	customFields: z.array(customFieldReply2).nullish(),
	segments: z.array(text).nullish(),
	order: count.nullish(),
	includedSession: flag.nullish(),
	relevance: count.nullish(),
});
export interface SessionReply extends z.infer<typeof sessionReplySchema> {}
const sessionReply: z.ZodType<SessionReply> = sessionReplySchema;
const sessionsAttendanceReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	session: uuidReply.nullish(),
	event: uuidReply.nullish(),
	attendee: uuidReply.nullish(),
	deleted: flag.nullish(),
	checkIn: text.nullish(),
	checkOut: text.nullish(),
	duration: count.nullish(),
});
export interface SessionsAttendanceReply
	extends z.infer<typeof sessionsAttendanceReplySchema> {}
const sessionsAttendanceReply: z.ZodType<SessionsAttendanceReply> =
	sessionsAttendanceReplySchema;
const sessionsEnrollmentReply = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	session: uuidReply.nullish(),
	event: uuidReply.nullish(),
	attendee: uuidReply.nullish(),
	deleted: flag.nullish(),
	status: text.nullish(),
});
const attendeeInvitesBulkResponseItem1Reply2 = z.looseObject({
	data: z.union([attendeeAddResponseReply, errorResponse12Reply]).nullish(),
	status: count.nullish(),
	message: text.nullish(),
	request: map.nullish(),
});
const sessionFileReply = z.looseObject({
	file: z.looseObject({ id: text.nullish() }).nullish(),
	href: text.nullish(),
	friendlyName: text.nullish(),
	type: text.nullish(),
	size: count.nullish(),
	displayEnabled: flag.nullish(),
});
const sessionLiteReply = z.looseObject({ id: text.nullish() });
const speakerCategoryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const sessionSpeakerReply = z.looseObject({
	id: text.nullish(),
	session: sessionLiteReply.nullish(),
	category: speakerCategoryReply.nullish(),
	order: count.nullish(),
});
const existingSpeakerCategoryReply = z.looseObject({
	name: text.nullish(),
	id: text.nullish(),
	active: flag.nullish(),
});
const existingSpeakerReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	event: z.looseObject({ id: text.nullish() }).nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	code: text.nullish(),
	email: text.nullish(),
	prefix: text.nullish(),
	designation: text.nullish(),
	company: text.nullish(),
	title: text.nullish(),
	category: speakerCategoryReply.nullish(),
	links: contactLinksReply.nullish(),
	visibility: flag.nullish(),
	biography: text.nullish(),
	internalNote: text.nullish(),
	featured: flag.nullish(),
	relevance: count.nullish(),
	id: text.nullish(),
	order: count.nullish(),
	contact: z.looseObject({ id: text.nullish() }).nullish(),
});
export interface ExistingSpeakerReply
	extends z.infer<typeof existingSpeakerReplySchema> {}
const existingSpeakerReply: z.ZodType<ExistingSpeakerReply> =
	existingSpeakerReplySchema;
const speakerLite1Reply = z.looseObject({ id: text.nullish() });
const speakerSessionReply = z.looseObject({
	id: text.nullish(),
	speaker: speakerLite1Reply.nullish(),
	category: namedObjectReply.nullish(),
});
const customField1Reply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	code: text.nullish(),
	type: text.nullish(),
	values: z.array(text).nullish(),
});
const standardSurveyReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	title: text.nullish(),
	code: text.nullish(),
	timezone: text.nullish(),
	author: surveyAuthorReply.nullish(),
	description: text.nullish(),
	closeAfter: text.nullish(),
	responseCount: count.nullish(),
	status: text.nullish(),
	archiveAfter: text.nullish(),
	customFields: z.array(customField1Reply).nullish(),
});
export interface StandardSurveyReply
	extends z.infer<typeof standardSurveyReplySchema> {}
const standardSurveyReply: z.ZodType<StandardSurveyReply> =
	standardSurveyReplySchema;
const loopingChoiceReply = z.looseObject({ id: text.nullish() });
const standardSurveyResponseReply = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	respondent: uuidReply.nullish(),
	question: uuidReply.nullish(),
	answers: z.array(answer1Reply).nullish(),
	score: count.nullish(),
	survey: uuidReply.nullish(),
	loopingChoice: loopingChoiceReply.nullish(),
});
const standardSurveyEmailTemplateResponseReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	name: text.nullish(),
	subject: text.nullish(),
	fromName: text.nullish(),
	fromEmail: text.nullish(),
	plaintextBody: text.nullish(),
	htmlBody: text.nullish(),
	locale: text.nullish(),
	clickTrackingEnabled: flag.nullish(),
	replyToName: text.nullish(),
	replyToEmail: text.nullish(),
	id: text.nullish(),
	active: flag.nullish(),
});
export interface StandardSurveyEmailTemplateResponseReply
	extends z.infer<typeof standardSurveyEmailTemplateResponseReplySchema> {}
const standardSurveyEmailTemplateResponseReply: z.ZodType<StandardSurveyEmailTemplateResponseReply> =
	standardSurveyEmailTemplateResponseReplySchema;
const standardSurveyQuestionReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	text: text.nullish(),
	shortText: text.nullish(),
	htmlText: text.nullish(),
	code: text.nullish(),
	type: text.nullish(),
	choices: z.array(choice2Reply).nullish(),
	categories: z.array(category2Reply).nullish(),
	subCategories: z.array(textField1Reply).nullish(),
	notApplicableAnswer: additionalChoice2Reply.nullish(),
	otherAnswer: additionalChoice2Reply.nullish(),
	comments: text.nullish(),
	required: flag.nullish(),
	fields: z.array(field5Reply).nullish(),
	maxScore: count.nullish(),
	totalSum: count.nullish(),
	survey: uuidReply.nullish(),
	chapter: uuidReply.nullish(),
});
export interface StandardSurveyQuestionReply
	extends z.infer<typeof standardSurveyQuestionReplySchema> {}
const standardSurveyQuestionReply: z.ZodType<StandardSurveyQuestionReply> =
	standardSurveyQuestionReplySchema;
const invitationListCommonReply = z.looseObject({ id: text.nullish() });
const respondentChapterReferenceReply = z.looseObject({
	id: text.nullish(),
	status: text.nullish(),
	score: count.nullish(),
	maxPossibleScore: count.nullish(),
	percentageScore: count.nullish(),
	loopingChoice: loopingChoiceReply.nullish(),
});
const standardSurveyRespondentReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	responseCode: text.nullish(),
	responseDuration: count.nullish(),
	localeId: text.nullish(),
	respondedThrough: text.nullish(),
	referenceId: text.nullish(),
	score: count.nullish(),
	maxPossibleScore: count.nullish(),
	percentageScore: count.nullish(),
	_links: z.looseObject({ surveyUrl: linkReply.nullish() }).nullish(),
	sourceId: text.nullish(),
	contact: z.looseObject({ id: text.nullish() }).nullish(),
	status: text.nullish(),
	unsubscribed: flag.nullish(),
	unsubscribedBy: text.nullish(),
	invitationList: invitationListCommonReply.nullish(),
	chapters: z.array(respondentChapterReferenceReply).nullish(),
	transactionId: text.nullish(),
});
export interface StandardSurveyRespondentReply
	extends z.infer<typeof standardSurveyRespondentReplySchema> {}
const standardSurveyRespondentReply: z.ZodType<StandardSurveyRespondentReply> =
	standardSurveyRespondentReplySchema;
const surveyReplySchema = z.looseObject({
	created: text.nullish(),
	createdBy: text.nullish(),
	lastModified: text.nullish(),
	lastModifiedBy: text.nullish(),
	id: text.nullish(),
	title: text.nullish(),
	code: text.nullish(),
	timezone: text.nullish(),
	author: surveyAuthorReply.nullish(),
	description: text.nullish(),
	closeAfter: text.nullish(),
	responseCount: count.nullish(),
	status: text.nullish(),
	type: text.nullish(),
	activateDate: text.nullish(),
	events: z.array(event6Reply).nullish(),
});
export interface SurveyReply extends z.infer<typeof surveyReplySchema> {}
const surveyReply: z.ZodType<SurveyReply> = surveyReplySchema;
const usageReply = z.looseObject({
	used: count.nullish(),
	remaining: count.nullish(),
	total: count.nullish(),
	date: text.nullish(),
});
const switchBackTargetUsagePlanReply = z.looseObject({
	name: text.nullish(),
	time: text.nullish(),
});
const publicUsagePlanReply = z.looseObject({
	name: text.nullish(),
	quota: count.nullish(),
	burstLimit: count.nullish(),
	rateLimit: count.nullish(),
	switchBackPlan: switchBackTargetUsagePlanReply.nullish(),
});

export const cventEndpointInputSchemas = {
	'events.listAdmissionItems': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as event.id eq 'abc' or name eq 'admission' or id eq 'abc'. Fields: id, event.id, name, code, allowOptionalSessions.",
			),
	}),
	'appointments.listAttendees': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as appointmentEvent.id eq 'd165ad63-4bec-449d-aa9e-054fc7fcbb71' and contact.id eq 'da561161-8e80-4c70-9663-750cbc2045f6' and deleted eq 'false'. Fields: appointmentEvent.id, contact.id, deleted.",
			),
	}),
	'appointments.listEvents': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as event.id eq 'd165ad63-4bec-449d-aa9e-054fc7fcbb71'. Fields: event.id.",
			),
	}),
	'appointments.listAvailableTimes': z.strictObject({
		appointmentEventId: segment.describe(
			'The unique identifier of an appointment event.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as appointmentType.id eq '2925dd1c-7b02-4e34-8881-18f2360b50a7'. Fields: appointmentType.id, location.id.",
			),
	}),
	'appointments.listTypes': z.strictObject({
		appointmentEventId: segment.describe(
			'The unique identifier of an appointment event.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'appointments.create': z.strictObject({
		appointmentEventId: segment.describe(
			'The unique identifier of an appointment event.',
		),
		suppressNotifications: z
			.boolean()
			.describe(
				'true to tell nobody, false to send all messages that are set up.',
			),
		subject: z.string().describe('Name of the appointment.'),
		description: z
			.string()
			.optional()
			.describe('Description for the appointment.'),
		startTime: moment.describe(
			'The ISO 8601 formatted start date/time of the appointment in UTC.',
		),
		endTime: moment.describe(
			'The ISO 8601 formatted end date/time of the appointment in UTC.',
		),
		location: z
			.string()
			.optional()
			.describe(
				'Unique identifier of the location to be used for the appointment. Not supported for "SIMPLE" event types.',
			),
		customLocationName: z
			.string()
			.optional()
			.describe(
				'Name of the location created by the meeting host. Created ad-hoc for a FLEXIBLE type meeting.',
			),
		hosts: z
			.array(
				z.strictObject({
					id: id.describe(
						'A string that has to be a format matching the industry standard uuid',
					),
				}),
			)
			.describe('Contact ids of the appointment hosts.'),
		attendees: z
			.array(
				z.strictObject({
					id: id.describe(
						'A string that has to be a format matching the industry standard uuid',
					),
				}),
			)
			.optional()
			.describe('Contact ids of the appointment attendees.'),
		enforceScheduleRule: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if schedule rule needs to be enforced. Left out, Cvent uses true.',
			),
		code: z
			.string()
			.min(1)
			.max(36)
			.optional()
			.describe(
				'The unique appointment code in Cvent or unique reference id of an appointment in the external systems.',
			),
		appointmentTypeId: id.describe(
			'Unique identifier of the Appointment type.',
		),
		autoAccept: z
			.boolean()
			.optional()
			.describe('Flag to indicate if the attendees should be auto accepted.'),
	}),
	'appointments.update': z.strictObject({
		appointmentEventId: segment.describe(
			'The unique identifier of an appointment event.',
		),
		apptId: segment.describe('The unique identifier of an appointment.'),
		suppressNotifications: z
			.boolean()
			.describe(
				'true to tell nobody, false to send all messages that are set up.',
			),
		subject: z.string().describe('Name of the appointment.'),
		description: z
			.string()
			.optional()
			.describe('Description for the appointment.'),
		startTime: moment.describe(
			'The ISO 8601 formatted start date/time of the appointment in UTC.',
		),
		endTime: moment.describe(
			'The ISO 8601 formatted end date/time of the appointment in UTC.',
		),
		location: z
			.string()
			.optional()
			.describe(
				'Unique identifier of the location to be used for the appointment. Not supported for "SIMPLE" event types.',
			),
		customLocationName: z
			.string()
			.optional()
			.describe(
				'Name of the location created by the meeting host. Created ad-hoc for a FLEXIBLE type meeting.',
			),
		hosts: z
			.array(
				z.strictObject({
					id: id.describe(
						'A string that has to be a format matching the industry standard uuid',
					),
				}),
			)
			.describe('Contact ids of the appointment hosts.'),
		attendees: z
			.array(
				z.strictObject({
					id: id.describe(
						'A string that has to be a format matching the industry standard uuid',
					),
				}),
			)
			.optional()
			.describe('Contact ids of the appointment attendees.'),
		enforceScheduleRule: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if schedule rule needs to be enforced. Left out, Cvent uses true.',
			),
	}),
	'appointments.cancel': z.strictObject({
		appointmentEventId: segment.describe(
			'The unique identifier of an appointment event.',
		),
		apptId: segment.describe('The unique identifier of an appointment.'),
		suppressNotifications: z
			.boolean()
			.describe(
				'true to tell nobody, false to send all messages that are set up.',
			),
	}),
	'appointments.listLocations': z.strictObject({
		appointmentEventId: segment.describe(
			'The unique identifier of an appointment event.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'appointments.list': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as appointmentEvent.id eq 'ad0ea301-1203-4fee-a7d2-54165ba14e2d'. Fields: appointmentEvent.id, participants.attendee.contact.id, code.",
			),
	}),
	'appointments.get': z.strictObject({ appointmentId: segment }),
	'attendees.listDurations': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 1000.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		sort: z
			.string()
			.optional()
			.describe('Order of the results, such as start:DESC,title:ASC.'),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as firstSeen gt '2020-02-07T12:00:00.000Z' and session.id = '0e2f583e-62ae-40d8-9b5c-b8e67a6ba1ab'. Fields: id, event.id, session.id, attendee.id, type, deleted, firstSeen, lastSeen, duration, created.",
			),
	}),
	'attendees.listEngagement': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as event.id eq '6f004fd8-7a06-4b25-94f2-46270d3fbc79'. Fields: event.id, id.",
			),
	}),
	'attendees.getEngagement': z.strictObject({
		insightId: segment.describe(
			'Identifier of an engagement score (attendee insight).',
		),
	}),
	'attendees.list': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		expand: z
			.array(z.enum(['answers.question', 'registrationType']))
			.min(1)
			.optional()
			.describe('What to add to each result. It can need another scope.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Order of the results, such as contact.company:DESC,contact.title:ASC.',
			),
		includeDeletedGuests: z
			.boolean()
			.optional()
			.describe(
				'True indicates the request should include deleted guests in the response. By default, deleted guests are excluded. The deletedGuest filter has no effect unless this parameter is true.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as contact.id eq '04ca6ae2-0dc3-487b-953e-86d6abbdf7d3' or checkedIn eq 'true'. Fields: event.id, id, confirmationNumber, checkedIn, checkIn, checkOut, registrationPath.id, invitationList.id, registrationType.id, referenceId, externalReference.type, externalReference.id, externalReference.referenceId, note, guest, group.leader, group.id, unsubscribed, registeredAt, registrationLastModified and more.",
			),
	}),
	'attendees.add': z
		.strictObject({
			body: z
				.array(
					z.strictObject({
						event: z
							.strictObject({ id: id })
							.describe('Event: its id from events.list.'),
						contact: z
							.strictObject({ id: id })
							.describe('Contact: its id from contacts.list.'),
						invitationList: z
							.strictObject({
								id: id.optional().describe('The invitation list ID.'),
							})
							.optional()
							.describe('The invitation list associated with the attendee.'),
						referenceId: id
							.optional()
							.describe(
								'Reference ID. A planner-defined string that tracks the link that the attendee used to reach the event registration.',
							),
						note: z
							.string()
							.max(300)
							.optional()
							.describe(
								'A planner created note for an attendee, used to track details about the attendee.',
							),
						administrator: z
							.strictObject({
								id: id.optional().describe('The administrator contact ID.'),
							})
							.optional()
							.describe(
								'The administrator contact who registered this attendee.',
							),
						admissionItem: z
							.strictObject({ id: id })
							.optional()
							.describe(
								'Admission item: its id from events.listAdmissionItems. Needed with the status Accepted.',
							),
						visibility: z
							.enum(['Private', 'Public'])
							.optional()
							.describe(
								'Denotes the visibility of the attendee profile to other attendees. Private: Their profile is not visible. Public: Their profile is visible.',
							),
						answers: z
							.array(
								z.strictObject({
									question: z
										.strictObject({
											id: id.optional().describe('Question ID.'),
										})
										.describe('The registration question.'),
									value: z
										.array(z.string())
										.describe('The set of answers to the given question.'),
								}),
							)
							.optional()
							.describe(
								"The list of answers to the attendee's registration questions.",
							),
						sendEmail: z
							.boolean()
							.describe(
								'true to send a confirmation email, false to keep quiet. It does not send an invitation.',
							),
						status: z
							.enum(['No Response', 'Accepted', 'Pending Approval'])
							.describe(
								'Accepted registers them. No Response puts them on the invitation list. Pending Approval waits for an approval.',
							),
						registrationPath: z
							.strictObject({
								id: id.optional().describe('Registration path ID.'),
							})
							.optional()
							.describe(
								"The attendee's registration path. Registration paths control the registration experience of the attendee.",
							),
						registrationType: z
							.strictObject({
								id: id.optional().describe('Registration type ID.'),
							})
							.optional()
							.describe(
								"The attendee's registration type. Registration type controls pricing, agenda item availability, and registration experience.",
							),
						guest: z
							.boolean()
							.optional()
							.describe('true for a guest of an attendee. Give primaryId too.'),
						primaryId: id
							.optional()
							.describe('Attendee the guest comes with: their attendee id.'),
					}),
				)
				.min(1)
				.max(100),
		})
		.refine(
			({ body }) =>
				body.length === 1 || body.every((one) => one.status === 'No Response'),
			'Cvent registers one person in a call. Only invitations, with the status No Response, go together',
		)
		.refine(
			({ body }) =>
				body.every((one) => one.status !== 'Accepted' || one.admissionItem),
			'A registration needs an admissionItem',
		),
	'attendees.listActivities': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as type eq 'event.registered' or type eq 'session.enrolled' and (attendee.id eq 'uuid1' or attendee.id eq 'uuid2'). Fields: id, created, event.id, attendee.id, type, exhibitor.id, session.id, appointment.id, speaker.id, data.id, name, externalActivityDate, time.",
			),
	}),
	'attendees.addActivity': z.strictObject({
		attendee: z
			.strictObject({
				id: id.describe(
					'A string that has to be a format matching the industry standard uuid',
				),
			})
			.describe(
				'The reference to the related entity. Contains only the ID of the related entity.',
			),
		event: z
			.strictObject({
				id: id.optional().describe('The identifier of the event.'),
			})
			.describe('Details for an event activity.'),
		name: z
			.string()
			.min(1)
			.max(100)
			.describe('Name for the external attendee activity.'),
		type: z
			.enum([
				'event.external',
				'session.external',
				'appointment.external',
				'exhibitor.external',
			])
			.describe(
				'This is used to denote the type of the external attendee activity.',
			),
		data: z
			.strictObject({
				id: id.describe(
					'The identifier to the related entity i.e. Event, Session, Appointment or Exhibitor',
				),
				externalActivityDate: moment.describe(
					'The ISO 8601 zoned date time when the external activity was created.',
				),
				additionalFields: map
					.optional()
					.describe(
						'Additional fields provided for the external attendee activity',
					),
			})
			.describe(
				'This is used to denote the type of the external attendee activity.',
			),
	}),
	'attendees.listActivityTypes': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq 'd94aff58-175d-41a5-9612-64e71202f8c3' and type eq 'event.external' and name ne 'social.media' and created ge '2021-03-15T09:33:13.750Z' and lastModified le '2021-03-15T09:33:13.750Z'. Fields: id, name, type, created, lastModified.",
			),
	}),
	'attendees.get': z.strictObject({
		attendeeId: segment,
		expand: z
			.array(z.enum(['answers.question', 'registrationType']))
			.min(1)
			.optional()
			.describe('What to add to each result. It can need another scope.'),
	}),
	'attendees.update': z
		.strictObject({
			attendeeId: segment,
			event: z
				.strictObject({ id: id })
				.describe('Event of the attendee: its id.'),
			contact: z
				.strictObject({ id: id })
				.describe('Contact of the attendee: its id.'),
			invitationList: z
				.strictObject({ id: id.optional().describe('The invitation list ID.') })
				.optional()
				.describe('The invitation list associated with the attendee.'),
			referenceId: id
				.optional()
				.describe(
					'Reference ID. A planner-defined string that tracks the link that the attendee used to reach the event registration.',
				),
			note: z
				.string()
				.max(300)
				.optional()
				.describe(
					'A planner created note for an attendee, used to track details about the attendee.',
				),
			administrator: z
				.strictObject({
					id: id.optional().describe('The administrator contact ID.'),
				})
				.optional()
				.describe('The administrator contact who registered this attendee.'),
			admissionItem: z
				.strictObject({ id: id })
				.optional()
				.describe(
					'Admission item: its id from events.listAdmissionItems. Needed with the status Accepted or Cancelled.',
				),
			visibility: z
				.enum(['Private', 'Public'])
				.optional()
				.describe(
					'Denotes the visibility of the attendee profile to other attendees. Private: Their profile is not visible. Public: Their profile is visible.',
				),
			answers: z
				.array(
					z.strictObject({
						question: z
							.strictObject({ id: id.optional().describe('Question ID.') })
							.describe('The registration question.'),
						value: z
							.array(z.string())
							.describe('The set of answers to the given question.'),
					}),
				)
				.optional()
				.describe(
					"The list of answers to the attendee's registration questions.",
				),
			sendEmail: z
				.boolean()
				.describe(
					'true to send a confirmation email, false to keep quiet. With the status Cancelled it has to be false, because Cvent sends none then.',
				),
			status: z
				.enum([
					'No Response',
					'Accepted',
					'Cancelled',
					'Visited',
					'Declined',
					'Pending Approval',
					'Denied Approval',
					'Waitlisted',
				])
				.describe(
					'Status of the registration. Cancelled cancels it. Give the present one to leave it.',
				),
			registrationType: z
				.strictObject({ id: id.optional().describe('Registration type ID.') })
				.optional()
				.describe("The attendee's registration type."),
		})
		.refine(
			({ status, admissionItem }) =>
				!['Accepted', 'Cancelled'].includes(status) || admissionItem,
			'The status Accepted or Cancelled needs the admissionItem of the attendee',
		)
		.refine(
			({ status, sendEmail }) => status !== 'Cancelled' || !sendEmail,
			'Cvent sends no email about a cancellation. Give sendEmail false, and tell the person yourself',
		),
	'attendees.setEmailSubscription': z.strictObject({
		attendeeId: segment.describe('Attendee ID.'),
		unsubscribed: z
			.boolean()
			.describe('true: no more emails of this event. false: emails again.'),
	}),
	'attendees.setInternalAnswer': z.strictObject({
		attendeeId: segment,
		question: z
			.strictObject({
				id: id.optional().describe('The question ID.'),
				code: z
					.string()
					.optional()
					.describe(
						'The planner configured internal information question code.',
					),
			})
			.describe(
				'The registration question identified by its ID or code. If both fields are present, they must identify the same question.',
			),
		value: z.array(z.string()).describe('The set of answers to a question.'),
	}),
	'attendees.listOptionalItems': z.strictObject({
		attendeeId: segment.describe('Attendee ID.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'segments.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		sort: z
			.string()
			.optional()
			.describe('Order of the results, such as lastModifiedBy:DESC.'),
		filter: z
			.string()
			.describe(
				"Filter, such as event.id eq 'f8a930fa-1f3e-4d75-93d3-597aa6a321ea' and id in ('313097a4-143d-11e5-9f99-d0a637ee0897','423097a4-143d-11e5-9f99-d0a637ee0897') and deleted eq 'false' and creationType eq 'MANUAL'. Fields: event.id, id, deleted, creationType.",
			),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
	}),
	'segments.create': z.strictObject({
		event: z
			.strictObject({ id: id.describe('Event ID.') })
			.describe('Represents an event by its ID.'),
		name: z
			.string()
			.max(100)
			.describe(
				'Name of the audience segment. Must be unique in the event where the segment exists.',
			),
		description: z
			.string()
			.max(2500)
			.optional()
			.describe('Additional text about the audience segment.'),
	}),
	'segments.get': z.strictObject({ audienceSegmentId: segment }),
	'segments.update': z.strictObject({
		audienceSegmentId: segment,
		event: z
			.strictObject({ id: id.describe('Event ID.') })
			.describe('Represents an event by its ID.'),
		name: z
			.string()
			.max(100)
			.describe(
				'Name of the audience segment. Must be unique in the event where the segment exists.',
			),
		description: z
			.string()
			.max(2500)
			.optional()
			.describe('Additional text about the audience segment.'),
	}),
	'segments.delete': z.strictObject({ audienceSegmentId: segment }),
	'segments.listAttendees': z.strictObject({
		audienceSegmentId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as disassociated eq 'false'. Fields: disassociated.",
			),
		includeDisassociated: z
			.boolean()
			.optional()
			.describe(
				'Use the includeDisassociated query parameter to include disassociated attendees in the result. Note: Disassociated attendees older than 30 days will not be returned in result. Left out, Cvent uses false.',
			),
	}),
	'segments.addAttendee': z.strictObject({
		audienceSegmentId: segment,
		attendeeId: segment,
	}),
	'segments.removeAttendee': z.strictObject({
		audienceSegmentId: segment,
		attendeeId: segment,
	}),
	'emails.listBounces': z.strictObject({
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as productLine eq 'EVENT'. Fields: created, le, productLine, emailType, recipient.id, productId, emailId.",
			),
	}),
	'budgets.listVendors': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as active eq true and id eq '5b5a6e5c-1234-4af5-9d1f-9bcb9e7c1234' and lastModified ge '2025-01-01T00:00:00Z'. Fields: id, lastModified, active.",
			),
	}),
	'contactGroups.list': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq 'a3f1c2d4-5e6b-7890-abcd-ef1234567890' and name eq 'Event Registrants' and type eq 'STANDARD'. Fields: id, name, type.",
			),
	}),
	'contactGroups.create': z.strictObject({
		name: z.string().max(100).describe('Name of the contact group.'),
		shortDescription: z
			.string()
			.optional()
			.describe('Short description of the contact group.'),
		description: z
			.string()
			.optional()
			.describe('Full description of the contact group.'),
	}),
	'contactGroups.get': z.strictObject({ groupId: segment }),
	'contactGroups.delete': z.strictObject({ groupId: segment }),
	'contactGroups.listContacts': z.strictObject({
		groupId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'contactGroups.addContact': z.strictObject({
		groupId: segment,
		contactId: segment,
	}),
	'contactGroups.removeContact': z.strictObject({
		groupId: segment,
		contactId: segment,
	}),
	'contacts.listTypes': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq '550e8400-e29b-41d4-a716-446655440000' or name eq 'VIP Attendee'. Fields: id, name.",
			),
	}),
	'contacts.list': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as firstName eq 'John' or lastName eq 'Anderson'. Fields: id, sourceId, firstName, lastName, email, ccEmail, company, type.id, nickname, title, workPhone, middleName, mobilePhone, homeFax, designation, homePhone, pager, workFax, lastModifiedBy, lastModified, created, createdBy, workAddress.address1, workAddress.address2.",
			),
		includePurged: z
			.boolean()
			.optional()
			.describe(
				'True means purged contacts can be included in the response. Purged contacts contain only limited display data (id, lastModified, and purged). When true, the filter query parameter can only filter by the id field. The before, after, limit, and token query parameters are still valid query parameters to use with this parameter. If false, only contacts that have not been purged will be returned. Left out, Cvent uses false.',
			),
	}),
	'contacts.create': z.strictObject({
		body: z
			.array(
				z.strictObject({
					firstName: z
						.string()
						.max(30)
						.describe('The first name of the contact.'),
					lastName: z
						.string()
						.max(50)
						.describe('The last name of the contact.'),
					middleName: z
						.string()
						.max(30)
						.optional()
						.describe('The middle name of the contact.'),
					nickname: z
						.string()
						.max(30)
						.optional()
						.describe('The nickname of the contact.'),
					email: z
						.string()
						.min(6)
						.max(80)
						.describe('The email address of the contact.'),
					ccEmail: z
						.string()
						.min(6)
						.max(80)
						.optional()
						.describe(
							"An alternate email address of the contact that can be cc'd on email communications.",
						),
					gender: z
						.enum(['Male', 'Female', 'Non-binary', 'Rather not say'])
						.optional()
						.describe('The gender of the contact.'),
					company: z
						.string()
						.max(100)
						.optional()
						.describe('The company/organization the contact belongs to.'),
					designation: z
						.string()
						.max(30)
						.optional()
						.describe(
							'The designation of the contact, typically an award or credential.',
						),
					title: z
						.string()
						.max(100)
						.optional()
						.describe('The job title of the contact.'),
					type: z
						.strictObject({
							id: id
								.optional()
								.describe('The unique identifier of the contact type'),
						})
						.optional()
						.describe(
							"Contains details related to the attendee's contact type.",
						),
					primaryAddressType: z
						.enum(['Home', 'Work'])
						.optional()
						.describe('The type of address.'),
					homeAddress: z
						.strictObject({
							address1: z
								.string()
								.max(40)
								.optional()
								.describe('The first line of an address.'),
							address2: z
								.string()
								.max(40)
								.optional()
								.describe('The second line of an address.'),
							address3: z
								.string()
								.max(40)
								.optional()
								.describe('The third line of an address.'),
							city: z
								.string()
								.max(40)
								.optional()
								.describe('The name of the city.'),
							countryCode: z
								.string()
								.min(2)
								.max(3)
								.optional()
								.describe('ISO 3166 two-letter (alpha-2) country code.'),
							postalCode: z
								.string()
								.max(25)
								.optional()
								.describe(
									'Postal code (also known as zipcode) of the address.',
								),
							regionCode: z
								.string()
								.min(2)
								.max(10)
								.optional()
								.describe(
									'The abbreviation of the state/province/region of the address.',
								),
						})
						.optional()
						.describe('Contact address details.'),
					homePhone: z
						.string()
						.max(30)
						.optional()
						.describe(
							'The phone number of the contact at their place of residence.',
						),
					homeFax: z
						.string()
						.max(30)
						.optional()
						.describe(
							'The fax number of the contact at their place of residence.',
						),
					workAddress: z
						.strictObject({
							address1: z
								.string()
								.max(40)
								.optional()
								.describe('The first line of an address.'),
							address2: z
								.string()
								.max(40)
								.optional()
								.describe('The second line of an address.'),
							address3: z
								.string()
								.max(40)
								.optional()
								.describe('The third line of an address.'),
							city: z
								.string()
								.max(40)
								.optional()
								.describe('The name of the city.'),
							countryCode: z
								.string()
								.min(2)
								.max(3)
								.optional()
								.describe('ISO 3166 two-letter (alpha-2) country code.'),
							postalCode: z
								.string()
								.max(25)
								.optional()
								.describe(
									'Postal code (also known as zipcode) of the address.',
								),
							regionCode: z
								.string()
								.min(2)
								.max(10)
								.optional()
								.describe(
									'The abbreviation of the state/province/region of the address.',
								),
						})
						.optional()
						.describe('Contact address details.'),
					workPhone: z
						.string()
						.max(30)
						.optional()
						.describe(
							'The phone number of the contact at their place of work.',
						),
					workFax: z
						.string()
						.max(30)
						.optional()
						.describe('The fax number of the contact at their place of work.'),
					sourceId: id
						.optional()
						.describe(
							'This is an ID for the contact in an external system. NOTE: This value is expected to be unique for each contact within an account. Consider adding the external system name as part of the ID.',
						),
					mobilePhone: z
						.string()
						.max(30)
						.optional()
						.describe("The contact's mobile phone number."),
					prefix: z
						.string()
						.max(30)
						.optional()
						.describe(
							'Denotes what is traditionally a title of an individual.',
						),
					pager: z
						.string()
						.max(30)
						.optional()
						.describe('The pager number of the contact.'),
					npi: z
						.string()
						.min(10)
						.max(10)
						.optional()
						.describe(
							'Unique 10-digit identification number issued by the Centers for Medicare and Medicaid Services for health care providers in the United States.',
						),
					_links: z
						.strictObject({
							twitterUrl: z
								.strictObject({
									href: z
										.string()
										.describe(
											'A url provided that can be followed for linking',
										),
								})
								.optional()
								.describe('Represents a link to a related resource.'),
							facebookUrl: z
								.strictObject({
									href: z
										.string()
										.describe(
											'A url provided that can be followed for linking',
										),
								})
								.optional()
								.describe('Represents a link to a related resource.'),
							linkedInUrl: z
								.strictObject({
									href: z
										.string()
										.describe(
											'A url provided that can be followed for linking',
										),
								})
								.optional()
								.describe('Represents a link to a related resource.'),
						})
						.optional()
						.describe('Collection of social media links for the contact.'),
					headline: z
						.string()
						.max(2500)
						.optional()
						.describe(
							"The headline of the contact's profile, which summarizes their professional experience and qualities.",
						),
					personalWebsite: z
						.string()
						.max(2500)
						.optional()
						.describe("A contact's personal website URL."),
					biography: z
						.string()
						.max(2500)
						.optional()
						.describe("A contact's biographical writeup."),
					pronouns: z
						.string()
						.max(50)
						.optional()
						.describe('Represents the preferred pronouns of a contact.'),
				}),
			)
			.min(1)
			.max(10),
	}),
	'contacts.getObfuscationStatus': z.strictObject({ obfuscateId: segment }),
	'contacts.getHistory': z.strictObject({
		contactId: segment.describe('ID of a contact.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'contacts.get': z.strictObject({ contactId: segment }),
	'contacts.update': z
		.strictObject({
			contactId: segment,
			firstName: z
				.string()
				.min(1)
				.max(30)
				.optional()
				.describe('The first name of the contact.'),
			lastName: z
				.string()
				.min(1)
				.max(50)
				.optional()
				.describe('The last name of the contact.'),
			middleName: z
				.string()
				.max(30)
				.nullable()
				.optional()
				.describe('The middle name of the contact.'),
			nickname: z
				.string()
				.max(30)
				.nullable()
				.optional()
				.describe('The nickname of the contact.'),
			email: z
				.string()
				.min(1)
				.max(80)
				.optional()
				.describe('Email address. All Cvent emails to this person go to it.'),
			ccEmail: z
				.string()
				.min(6)
				.max(80)
				.nullable()
				.optional()
				.describe(
					"An alternate email address of the contact that can be cc'd on email communications.",
				),
			gender: z
				.enum(['Male', 'Female', 'Non-binary', 'Rather not say'])
				.nullable()
				.optional()
				.describe('The gender of the contact.'),
			company: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe('The company/organization the contact belongs to.'),
			designation: z
				.string()
				.max(30)
				.nullable()
				.optional()
				.describe(
					'The designation of the contact, typically an award or credential.',
				),
			title: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe('The job title of the contact.'),
			type: z
				.strictObject({
					id: id
						.optional()
						.describe('The unique identifier of the contact type'),
				})
				.nullable()
				.optional()
				.describe("Contains details related to the attendee's contact type."),
			primaryAddressType: z
				.enum(['Home', 'Work'])
				.nullable()
				.optional()
				.describe('The type of address.'),
			homeAddress: z
				.strictObject({
					address1: z
						.string()
						.max(40)
						.optional()
						.describe('The first line of an address.'),
					address2: z
						.string()
						.max(40)
						.optional()
						.describe('The second line of an address.'),
					address3: z
						.string()
						.max(40)
						.optional()
						.describe('The third line of an address.'),
					city: z.string().max(40).optional().describe('The name of the city.'),
					countryCode: z
						.string()
						.min(2)
						.max(3)
						.optional()
						.describe('ISO 3166 two-letter (alpha-2) country code.'),
					postalCode: z
						.string()
						.max(25)
						.optional()
						.describe('Postal code (also known as zipcode) of the address.'),
					regionCode: z
						.string()
						.min(2)
						.max(10)
						.optional()
						.describe(
							'The abbreviation of the state/province/region of the address.',
						),
				})
				.nullable()
				.optional()
				.describe('Contact address details.'),
			homePhone: z
				.string()
				.max(30)
				.nullable()
				.optional()
				.describe(
					'The phone number of the contact at their place of residence.',
				),
			homeFax: z
				.string()
				.max(30)
				.nullable()
				.optional()
				.describe('The fax number of the contact at their place of residence.'),
			workAddress: z
				.strictObject({
					address1: z
						.string()
						.max(40)
						.optional()
						.describe('The first line of an address.'),
					address2: z
						.string()
						.max(40)
						.optional()
						.describe('The second line of an address.'),
					address3: z
						.string()
						.max(40)
						.optional()
						.describe('The third line of an address.'),
					city: z.string().max(40).optional().describe('The name of the city.'),
					countryCode: z
						.string()
						.min(2)
						.max(3)
						.optional()
						.describe('ISO 3166 two-letter (alpha-2) country code.'),
					postalCode: z
						.string()
						.max(25)
						.optional()
						.describe('Postal code (also known as zipcode) of the address.'),
					regionCode: z
						.string()
						.min(2)
						.max(10)
						.optional()
						.describe(
							'The abbreviation of the state/province/region of the address.',
						),
				})
				.nullable()
				.optional()
				.describe('Contact address details.'),
			workPhone: z
				.string()
				.max(30)
				.nullable()
				.optional()
				.describe('The phone number of the contact at their place of work.'),
			workFax: z
				.string()
				.max(30)
				.nullable()
				.optional()
				.describe('The fax number of the contact at their place of work.'),
			sourceId: id
				.nullable()
				.optional()
				.describe(
					'This is an ID for the contact in an external system. NOTE: This value is expected to be unique for each contact within an account. Consider adding the external system name as part of the ID.',
				),
			mobilePhone: z
				.string()
				.max(30)
				.nullable()
				.optional()
				.describe("The contact's mobile phone number."),
			prefix: z
				.string()
				.max(30)
				.nullable()
				.optional()
				.describe('Denotes what is traditionally a title of an individual.'),
			pager: z
				.string()
				.max(30)
				.nullable()
				.optional()
				.describe('The pager number of the contact.'),
			npi: z
				.string()
				.min(10)
				.max(10)
				.nullable()
				.optional()
				.describe(
					'Unique 10-digit identification number issued by the Centers for Medicare and Medicaid Services for health care providers in the United States.',
				),
			_links: z
				.strictObject({
					twitterUrl: z
						.strictObject({
							href: z
								.string()
								.describe('A url provided that can be followed for linking'),
						})
						.optional()
						.describe('Represents a link to a related resource.'),
					facebookUrl: z
						.strictObject({
							href: z
								.string()
								.describe('A url provided that can be followed for linking'),
						})
						.optional()
						.describe('Represents a link to a related resource.'),
					linkedInUrl: z
						.strictObject({
							href: z
								.string()
								.describe('A url provided that can be followed for linking'),
						})
						.optional()
						.describe('Represents a link to a related resource.'),
				})
				.nullable()
				.optional()
				.describe('Collection of social media links for the contact.'),
			headline: z
				.string()
				.max(2500)
				.nullable()
				.optional()
				.describe(
					"The headline of the contact's profile, which summarizes their professional experience and qualities.",
				),
			personalWebsite: z
				.string()
				.max(2500)
				.nullable()
				.optional()
				.describe("A contact's personal website URL."),
			biography: z
				.string()
				.max(2500)
				.nullable()
				.optional()
				.describe("A contact's biographical writeup."),
			pronouns: z
				.string()
				.max(50)
				.nullable()
				.optional()
				.describe('Represents the preferred pronouns of a contact.'),
		})
		.refine(
			({ contactId: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'contacts.setOptOut': z.strictObject({
		contactId: segment,
		optOut: z
			.strictObject({
				optedOut: z
					.boolean()
					.describe(
						'true: no Cvent emails of this account any more. false: emails again.',
					),
			})
			.describe('The opt-out.'),
	}),
	'contacts.delete': z.strictObject({ contactId: segment }),
	'contacts.setCustomField': z.strictObject({
		contactId: segment,
		customFieldId: segment,
		value: z
			.array(z.string().max(16000))
			.describe(
				'The answer, as a list of texts: one for a text or a single choice, several for a multiple choice. An empty list deletes the answer.',
			),
	}),
	'contacts.merge': z.strictObject({
		contactId: segment,
		secondaryContacts: z
			.array(z.string())
			.min(1)
			.max(2)
			.describe('One or two contacts to merge into this one: their ids.'),
		conflictResolution: z
			.strictObject({
				events: z
					.array(
						z.strictObject({
							eventId: id.describe('ID of the event.'),
							contactId: id.describe('ID of the contact.'),
						}),
					)
					.optional()
					.describe(
						'For each event (designated by event ID), the contact ID whose linked attendee is associated with the resulting merged contact. Applies when at least two contacts exist as attendees in a single event.',
					),
				surveys: z
					.array(
						z.strictObject({
							surveyId: id.describe('ID of the survey'),
							contactId: id.describe('ID of the contact'),
						}),
					)
					.optional()
					.describe(
						'For each survey (designated by survey ID), the contact ID whose linked respondent is associated with the resulting merged contact. Applies when at least two contacts exist as respondents in a single survey.',
					),
				relatedContacts: z
					.string()
					.optional()
					.describe(
						'The ID of the contact whose relationships are kept in the resulting merged contact. Only one contact can be chosen. Relationships of the other contacts are discarded.',
					),
				contactFields: z
					.array(
						z.strictObject({
							fieldName: z.string().describe('The name of a contact field.'),
							contactId: id.describe('ID of the contact.'),
						}),
					)
					.optional()
					.describe(
						"Contact field and contact ID pairs that identify which contact's value to retain for each field.",
					),
			})
			.optional()
			.describe(
				'Represents choices in resolving conflicts in the contacts to be merged or to optionally select fields to keep from a secondary contact, overriding default behavior.',
			),
	}),
	'contacts.obfuscate': z.strictObject({ contactId: segment }),
	'contacts.listRelated': z.strictObject({
		contactId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'contacts.addRelated': z.strictObject({
		contactId: segment,
		relatedContactId: segment,
	}),
	'contacts.removeRelated': z.strictObject({
		contactId: segment,
		relatedContactId: segment,
	}),
	'customFields.list': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.describe(
				"Filter, such as category eq 'Event' and lastModified gt '2021-03-19T11:30:37.909Z' and code eq 'FAVORITE_COLOR_CODE'. Fields: id, category, lastModified, code.",
			),
	}),
	'customFields.get': z.strictObject({ customFieldId: segment }),
	'emails.list': z.strictObject({
		before: z
			.string()
			.optional()
			.describe('Only what was made or changed up to this time.'),
		after: z
			.string()
			.optional()
			.describe('Only what was made or changed from this time on.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as event.id eq '04ca6ae2-0dc3-487b-953e-86d6abbdf7d3'. Fields: event.id, attendee.id, contact.id, status, lastModified, le.",
			),
	}),
	'events.listQuestions': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as code eq 'Code162' or tag eq 'Primary Questions'. Fields: event.id, id, code, tag, created, le, lastModified.",
			),
	}),
	'events.listQuestionChoices': z.strictObject({
		questionId: segment.describe('Question Id'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe("Filter, such as text eq 'Choice A'. Fields: text."),
	}),
	'eventRoles.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 10.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		expand: z
			.array(z.enum(['eventRole']))
			.min(1)
			.optional()
			.describe('What to add to each result. It can need another scope.'),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as event.id eq '04ca6ae2-0dc3-487b-953e-86d6abbdf7d3' and user.id eq '6807e044-993b-428c-aec8-7316f13c1b95'. Fields: event.id, eventRole.id, user.id.",
			),
	}),
	'eventRoles.assign': z.strictObject({
		event: z
			.strictObject({
				id: id.describe(
					'The ID of the event to which the event role is assigned.',
				),
			})
			.describe('The event to which the role assignment belongs.'),
		eventRole: z
			.strictObject({ id: id.describe('The ID of the event role to assign.') })
			.describe('The event role to assign.'),
		user: z
			.union([
				z.strictObject({
					type: z
						.enum(['ACCOUNT_USER'])
						.describe('Identifies the user as an account user.'),
					id: id.describe(
						'The ID of the account user who receives the event role.',
					),
				}),
				z.strictObject({
					type: z
						.enum(['NO_LOGIN_USER'])
						.describe('Identifies the user as a no-login user.'),
					id: id
						.optional()
						.describe(
							'The unique identifier of the no-login user. This is the user.id returned when listing event role assignments.',
						),
					email: z
						.string()
						.optional()
						.describe(
							'The email address of the no-login user. When id is not sent, the email must match exactly one no-login user in the account. No match returns 404 Not Found. More than one match returns 409 Conflict.',
						),
				}),
			])
			.describe(
				'The user to receive the event role. This can be an account user or a no-login user.',
			),
		notification: z
			.strictObject({
				sendNotification: z
					.boolean()
					.describe('true to email the person, false to keep quiet.'),
			})
			.describe('Whether to tell the person.'),
	}),
	'eventRoles.unassign': z.strictObject({
		assignmentId: segment.describe(
			'The assignment ID returned by the event role assignment APIs. It consists of exactly three UUIDs, whose hexadecimal characters are case-insensitive, separated by ::: event UUID, event-role UUID, and user/entity UUID.',
		),
	}),
	'events.list': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		expand: z
			.array(z.enum(['image']))
			.min(1)
			.optional()
			.describe('What to add to each result. It can need another scope.'),
		sort: z
			.string()
			.optional()
			.describe('Order of the results, such as start:DESC.'),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as status eq 'Accepted' or status eq 'Pending' and (id eq 'abc' or id eq 'def'). Fields: id, start, le, end, status, eventStatus, format, title, ne, code, description, launchAfter, created, lastModified, closeAfter, archiveAfter, capacity, stakeholder.firstName, stakeholder.lastName, stakeholder.email, stakeholder.company, stakeholder.title, stakeholder.workPhone, note.",
			),
	}),
	'events.create': z.strictObject({
		title: z.string().max(300).describe('Title of the event being organized.'),
		format: z
			.enum(['In-person', 'Virtual', 'Hybrid'])
			.describe('Denotes the format of an event.'),
		description: z
			.string()
			.max(20000)
			.optional()
			.describe('Detailed description of the event.'),
		start: moment
			.optional()
			.describe('The ISO 8601 formatted date and time when the event starts.'),
		end: moment
			.optional()
			.describe('The ISO 8601 formatted date and time when the event ends.'),
		timezone: z.string().max(29).describe('List of supported timezones.'),
		venues: z
			.array(
				z.strictObject({
					name: z
						.string()
						.max(300)
						.optional()
						.describe('The name of the venue.'),
					address: z
						.strictObject({
							address1: z
								.string()
								.max(40)
								.optional()
								.describe('The first line of an address.'),
							address2: z
								.string()
								.max(40)
								.optional()
								.describe('The second line of an address.'),
							address3: z
								.string()
								.max(40)
								.optional()
								.describe('The third line of an address.'),
							city: z
								.string()
								.max(40)
								.optional()
								.describe('The name of the city.'),
							countryCode: z
								.string()
								.min(2)
								.max(3)
								.optional()
								.describe('ISO 3166 two-letter (alpha-2) country code.'),
							postalCode: z
								.string()
								.max(25)
								.optional()
								.describe(
									'Postal code (also known as zipcode) of the address.',
								),
							regionCode: z
								.string()
								.min(2)
								.max(10)
								.optional()
								.describe(
									'The abbreviation of the state/province/region of the address.',
								),
						})
						.optional()
						.describe('Venue Address details'),
				}),
			)
			.max(1)
			.optional()
			.describe('Collection of venues.'),
		showVenueLocation: z
			.boolean()
			.optional()
			.describe(
				'True indicates the venue location is visible to guests for essential events. If used with other event types, the request returns a 400 error.',
			),
		showPointOfContact: z
			.boolean()
			.optional()
			.describe(
				'True indicates the venue location is visible to guests for essential events. If used with other event types, the request returns a 400 error.',
			),
		note: z
			.string()
			.max(300)
			.optional()
			.describe('Event note created by planners for internal use.'),
		languages: z
			.array(z.string())
			.max(32)
			.describe(
				'List of IETF language tags enabled for the event. This field supports reading multiple language tags but supports writing only one language to an event.',
			),
		planners: z
			.array(
				z.strictObject({
					prefix: z
						.string()
						.max(30)
						.optional()
						.describe("An honorific prefixing a planner's name."),
					firstName: z
						.string()
						.max(50)
						.optional()
						.describe('The first name of the planner.'),
					lastName: z
						.string()
						.max(50)
						.optional()
						.describe('The last name of the planner.'),
					company: z
						.string()
						.max(100)
						.optional()
						.describe('The company/organization the planner belongs to.'),
					title: z
						.string()
						.max(50)
						.optional()
						.describe('The job title of the planner.'),
					email: z
						.string()
						.min(6)
						.max(80)
						.optional()
						.describe(
							'The email address of the planner. Field is case-sensitive. For create/update operations, emails must be already added in Cvent.',
						),
				}),
			)
			.max(1)
			.describe('A collection of contacts representing the event planners.'),
		type: z
			.enum([
				'Celebration',
				'Conference',
				'CventEssentials',
				'CventWebinar',
				'Dinner',
				'Forum',
				'FundraiserBenefit',
				'Holiday',
				'IncentiveTrip',
				'Meeting',
				'OtherGeneral',
				'PoliticalEvent',
				'Reunion',
				'SaveTheDate',
				'Seminar',
				'SimpleEvent',
				'SportsEvent',
				'TradeShow',
				'TrainingSession',
				'Webinar',
			])
			.describe(
				'Type of event being created. The following event types are not supported: Cvent Webinar, Cvent Essentials.',
			),
	}),
	'events.getCreationStatus': z.strictObject({ eventCreationId: segment }),
	'events.getCopyStatus': z.strictObject({ eventCopyId: segment }),
	'emails.send': z.strictObject({
		event: z
			.strictObject({ id: id.describe('The unique ID of the event.') })
			.describe('Details of the event.'),
		email: z
			.strictObject({
				id: id.describe('The unique ID of the email to be sent.'),
			})
			.describe('Details of an email to be send.'),
		resendToPreviousRecipients: z
			.boolean()
			.describe(
				'true to send it again to people who got it before, false to leave them out.',
			),
		attendees: z
			.array(z.string())
			.min(1)
			.max(200)
			.describe('Attendees who get it: their attendee ids.'),
	}),
	'emails.getSendStatus': z.strictObject({
		emailRequestId: segment.describe(
			'Used to get status of emails which were sent with this email request ID.',
		),
	}),
	'events.get': z.strictObject({
		eventId: segment,
		expand: z
			.array(z.enum(['image']))
			.min(1)
			.optional()
			.describe('What to add to each result. It can need another scope.'),
	}),
	'events.update': z.strictObject({
		eventId: segment,
		title: z.string().max(300).describe('Title of the event being organized.'),
		format: z
			.enum(['In-person', 'Virtual', 'Hybrid'])
			.describe('Denotes the format of an event.'),
		description: z
			.string()
			.max(20000)
			.optional()
			.describe('Detailed description of the event.'),
		start: moment
			.optional()
			.describe('The ISO 8601 formatted date and time when the event starts.'),
		end: moment
			.optional()
			.describe('The ISO 8601 formatted date and time when the event ends.'),
		closeAfter: moment
			.optional()
			.describe(
				'The event will be closed for registration after this ISO 8601 formatted date and time.',
			),
		archiveAfter: moment
			.optional()
			.describe(
				'The event will be archived after this ISO 8601 formatted date and time.',
			),
		timezone: z.string().max(29).describe('List of supported timezones.'),
		venues: z
			.array(
				z.strictObject({
					name: z
						.string()
						.max(300)
						.optional()
						.describe('The name of the venue.'),
					address: z
						.strictObject({
							address1: z
								.string()
								.max(40)
								.optional()
								.describe('The first line of an address.'),
							address2: z
								.string()
								.max(40)
								.optional()
								.describe('The second line of an address.'),
							address3: z
								.string()
								.max(40)
								.optional()
								.describe('The third line of an address.'),
							city: z
								.string()
								.max(40)
								.optional()
								.describe('The name of the city.'),
							countryCode: z
								.string()
								.min(2)
								.max(3)
								.optional()
								.describe('ISO 3166 two-letter (alpha-2) country code.'),
							postalCode: z
								.string()
								.max(25)
								.optional()
								.describe(
									'Postal code (also known as zipcode) of the address.',
								),
							regionCode: z
								.string()
								.min(2)
								.max(10)
								.optional()
								.describe(
									'The abbreviation of the state/province/region of the address.',
								),
						})
						.optional()
						.describe('Venue Address details'),
				}),
			)
			.max(1)
			.optional()
			.describe('Collection of venues.'),
		showVenueLocation: z
			.boolean()
			.optional()
			.describe(
				'True indicates the venue location is visible to guests for essential events. If used with other event types, the request returns a 400 error.',
			),
		showPointOfContact: z
			.boolean()
			.optional()
			.describe(
				'True indicates the venue location is visible to guests for essential events. If used with other event types, the request returns a 400 error.',
			),
		note: z
			.string()
			.max(300)
			.optional()
			.describe('Event note created by planners for internal use.'),
		languages: z
			.array(z.string())
			.max(32)
			.describe(
				'List of IETF language tags enabled for the event. This field supports reading multiple language tags but supports writing only one language to an event.',
			),
		capacity: z
			.number()
			.int()
			.optional()
			.describe(
				'The maximum number of individuals that can attend the event. Only used for events with the registration feature.',
			),
		planners: z
			.array(
				z.strictObject({
					prefix: z
						.string()
						.max(30)
						.optional()
						.describe("An honorific prefixing a planner's name."),
					firstName: z
						.string()
						.max(50)
						.optional()
						.describe('The first name of the planner.'),
					lastName: z
						.string()
						.max(50)
						.optional()
						.describe('The last name of the planner.'),
					company: z
						.string()
						.max(100)
						.optional()
						.describe('The company/organization the planner belongs to.'),
					title: z
						.string()
						.max(50)
						.optional()
						.describe('The job title of the planner.'),
					email: z
						.string()
						.min(6)
						.max(80)
						.optional()
						.describe(
							'The email address of the planner. Field is case-sensitive. For create/update operations, emails must be already added in Cvent.',
						),
				}),
			)
			.max(1)
			.describe('A collection of contacts representing the event planners.'),
		type: z
			.enum([
				'Celebration',
				'Conference',
				'CventEssentials',
				'CventWebinar',
				'Dinner',
				'Forum',
				'FundraiserBenefit',
				'Holiday',
				'IncentiveTrip',
				'Meeting',
				'OtherGeneral',
				'PoliticalEvent',
				'Reunion',
				'SaveTheDate',
				'Seminar',
				'SimpleEvent',
				'SportsEvent',
				'TradeShow',
				'TrainingSession',
				'Webinar',
			])
			.describe(
				'Type of event being created. The following event types are not supported: Cvent Webinar, Cvent Essentials.',
			),
	}),
	'budgets.listItems': z.strictObject({
		eventId: segment,
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as category.name eq 'Accommodation' and status ne 'Estimated'. Fields: id, costType, category.id, category.name, subCategory.id, subCategory.name, status, vendor.id, vendor.name, date, customFields.{uuid}, deleted.",
			),
	}),
	'budgets.createItem': z.strictObject({
		eventId: segment,
		costType: z
			.enum(['FIXED', 'VARIABLE'])
			.describe(
				'Denotes the cost type of a budget item. FIXED costs stay the same regardless of quantity. VARIABLE costs are based on a quantity.',
			),
		name: z.string().min(1).max(200).describe('Name of the budget item.'),
		code: z
			.string()
			.max(60)
			.optional()
			.describe('User defined code of the budget item.'),
		category: z
			.strictObject({ id: id.describe('Budget category ID.') })
			.describe('Denotes the category assigned to the budget item.'),
		subCategory: z
			.strictObject({
				id: id
					.optional()
					.describe(
						'A string that has to be a format matching the industry standard uuid',
					),
			})
			.optional()
			.describe('Subcategory assigned to a budget item.'),
		status: z
			.enum([
				'ESTIMATED',
				'REQUESTED',
				'PENDING',
				'CONFIRMED',
				'INVOICED',
				'PAID',
			])
			.describe('Denotes the status assigned to a budget item.'),
		vendor: z
			.strictObject({
				id: id
					.optional()
					.describe(
						'Vendor ID. If the type field is CSN, this vendor ID correlates to a venue ID in the CSN APIs.',
					),
			})
			.optional()
			.describe('List of details for a vendor assigned to a budget item.'),
		date: moment.describe(
			'The ISO 8601 zoned date and time assigned to the budget item, typically denotes the date and time of spending.',
		),
		generalLedger: z
			.strictObject({
				id: id
					.optional()
					.describe(
						'A string that has to be a format matching the industry standard uuid',
					),
			})
			.optional()
			.describe(
				'General ledger code and details associated with a budget item.',
			),
		costAvoidance: z
			.strictObject({
				amount: z.number().optional().describe('Cost avoidance amount.'),
				description: z
					.string()
					.max(5000)
					.optional()
					.describe('Cost avoidance description.'),
			})
			.optional()
			.describe('Budget cost avoidance information.'),
		costIncludesTaxGratuity: z
			.boolean()
			.describe(
				'True indicates the budget item cost includes tax and gratuity.',
			),
		calculateTaxOnGratuity: z
			.boolean()
			.describe('True indicates the tax should be calculated on gratuity.'),
		gratuityType: z
			.enum(['AMOUNT', 'PERCENTAGE'])
			.describe('Denotes the type of tax or gratuity.'),
		internalNote: z
			.string()
			.max(5000)
			.optional()
			.describe('User defined note associated with the budget item.'),
		currency: z
			.string()
			.max(3)
			.describe(
				"The ISO 4217 currency code assigned to the budget item's costs.",
			),
		conversionRateLocked: z
			.boolean()
			.optional()
			.describe(
				"Determines which conversion rate to apply when a currency has multiple conversion rates for the same dates. If set as 'True', the conversion rate defined in the budget item is used for reporting and calculations.",
			),
		conversionRate: z
			.number()
			.describe(
				'Rate used to convert an amount into another currency. The value must be greater than 0.000001.',
			),
		costDetail: z
			.array(
				z.strictObject({
					id: id.describe(
						'A string that has to be a format matching the industry standard uuid',
					),
					units: z
						.number()
						.describe(
							'The number of units associated with a budget item. This field can be any number if the budget item is a Variable cost type. For Fixed cost type items, any provided value is ignored and the server persists units as 1.',
						),
					cost: z.number().describe('Budget item cost amount.'),
					gratuityDetail: z
						.strictObject({
							gratuity: z
								.number()
								.describe(
									'Gratuity applied to the budget item. This value can be a percentage of the cost or a flat dollar amount.',
								),
						})
						.optional()
						.describe('Budget item gratuity details.'),
					taxDetail: z
						.array(
							z.strictObject({
								id: id.describe(
									'A string that has to be a format matching the industry standard uuid',
								),
								taxType: z
									.enum(['AMOUNT', 'PERCENTAGE'])
									.describe('Denotes the type of tax or gratuity.'),
								tax: z
									.number()
									.describe(
										'Tax applied to the budget item. This value can be a percentage of the cost or a flat dollar amount.',
									),
							}),
						)
						.optional()
						.describe('Collection of tax related information.'),
				}),
			)
			.min(1)
			.max(5)
			.optional()
			.describe('The list of cost details for a budget item.'),
		associatedRegistrants: z
			.array(
				z.strictObject({
					inviteeId: id
						.optional()
						.describe('Invitee ID associated with the budget.'),
					contactId: id
						.optional()
						.describe('Contact ID associated with the budget.'),
				}),
			)
			.optional()
			.describe(
				'The list of registrants associated to a budget item. Typically used to attribute cost to specific registrants in reporting.',
			),
		associatedSession: z
			.string()
			.optional()
			.describe('Identifies the session associated with the budget item.'),
	}),
	'budgets.updateItem': z.strictObject({
		eventId: segment,
		budgetItemId: segment,
		costType: z
			.enum(['FIXED', 'VARIABLE'])
			.describe(
				'Denotes the cost type of a budget item. FIXED costs stay the same regardless of quantity. VARIABLE costs are based on a quantity.',
			),
		name: z.string().min(1).max(200).describe('Name of the budget item.'),
		code: z
			.string()
			.max(60)
			.optional()
			.describe('User defined code of the budget item.'),
		category: z
			.strictObject({ id: id.describe('Budget category ID.') })
			.describe('Denotes the category assigned to the budget item.'),
		subCategory: z
			.strictObject({
				id: id
					.optional()
					.describe(
						'A string that has to be a format matching the industry standard uuid',
					),
			})
			.optional()
			.describe('Subcategory assigned to a budget item.'),
		status: z
			.enum([
				'ESTIMATED',
				'REQUESTED',
				'PENDING',
				'CONFIRMED',
				'INVOICED',
				'PAID',
			])
			.describe('Denotes the status assigned to a budget item.'),
		vendor: z
			.strictObject({
				id: id
					.optional()
					.describe(
						'Vendor ID. If the type field is CSN, this vendor ID correlates to a venue ID in the CSN APIs.',
					),
			})
			.optional()
			.describe('List of details for a vendor assigned to a budget item.'),
		date: moment.describe(
			'The ISO 8601 zoned date and time assigned to the budget item, typically denotes the date and time of spending.',
		),
		generalLedger: z
			.strictObject({
				id: id
					.optional()
					.describe(
						'A string that has to be a format matching the industry standard uuid',
					),
			})
			.optional()
			.describe(
				'General ledger code and details associated with a budget item.',
			),
		costAvoidance: z
			.strictObject({
				amount: z.number().optional().describe('Cost avoidance amount.'),
				description: z
					.string()
					.max(5000)
					.optional()
					.describe('Cost avoidance description.'),
			})
			.optional()
			.describe('Budget cost avoidance information.'),
		costIncludesTaxGratuity: z
			.boolean()
			.describe(
				'True indicates the budget item cost includes tax and gratuity.',
			),
		calculateTaxOnGratuity: z
			.boolean()
			.describe('True indicates the tax should be calculated on gratuity.'),
		gratuityType: z
			.enum(['AMOUNT', 'PERCENTAGE'])
			.describe('Denotes the type of tax or gratuity.'),
		internalNote: z
			.string()
			.max(5000)
			.optional()
			.describe('User defined note associated with the budget item.'),
		currency: z
			.string()
			.max(3)
			.describe(
				"The ISO 4217 currency code assigned to the budget item's costs.",
			),
		conversionRateLocked: z
			.boolean()
			.optional()
			.describe(
				"Determines which conversion rate to apply when a currency has multiple conversion rates for the same dates. If set as 'True', the conversion rate defined in the budget item is used for reporting and calculations.",
			),
		conversionRate: z
			.number()
			.describe(
				'Rate used to convert an amount into another currency. The value must be greater than 0.000001.',
			),
		costDetail: z
			.array(
				z.strictObject({
					id: id.describe(
						'A string that has to be a format matching the industry standard uuid',
					),
					units: z
						.number()
						.describe(
							'The number of units associated with a budget item. This field can be any number if the budget item is a Variable cost type. For Fixed cost type items, any provided value is ignored and the server persists units as 1.',
						),
					cost: z.number().describe('Budget item cost amount.'),
					gratuityDetail: z
						.strictObject({
							gratuity: z
								.number()
								.describe(
									'Gratuity applied to the budget item. This value can be a percentage of the cost or a flat dollar amount.',
								),
						})
						.optional()
						.describe('Budget item gratuity details.'),
					taxDetail: z
						.array(
							z.strictObject({
								id: id.describe(
									'A string that has to be a format matching the industry standard uuid',
								),
								taxType: z
									.enum(['AMOUNT', 'PERCENTAGE'])
									.describe('Denotes the type of tax or gratuity.'),
								tax: z
									.number()
									.describe(
										'Tax applied to the budget item. This value can be a percentage of the cost or a flat dollar amount.',
									),
							}),
						)
						.optional()
						.describe('Collection of tax related information.'),
				}),
			)
			.min(1)
			.max(5)
			.optional()
			.describe('The list of cost details for a budget item.'),
		associatedRegistrants: z
			.array(
				z.strictObject({
					inviteeId: id
						.optional()
						.describe('Invitee ID associated with the budget.'),
					contactId: id
						.optional()
						.describe('Contact ID associated with the budget.'),
				}),
			)
			.optional()
			.describe(
				'The list of registrants associated to a budget item. Typically used to attribute cost to specific registrants in reporting.',
			),
		associatedSession: z
			.string()
			.optional()
			.describe('Identifies the session associated with the budget item.'),
	}),
	'budgets.listTotals': z.strictObject({
		eventId: segment,
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as version.name eq 'Test version' and version.id eq '1b3a755a-d440-498d-baab-30f45dae3cf5'. Fields: version.id, version.name, version.default.",
			),
	}),
	'events.checkIn': z.strictObject({
		eventId: segment,
		body: z
			.array(
				z.strictObject({
					id: id.describe('ID of the attendee to be checked-in to an event.'),
					checkIn: moment.describe(
						'The ISO 8601 zoned date and time when the attendee was checked-in to an event.',
					),
					device: z
						.string()
						.optional()
						.describe('Name of the device used for check-in.'),
					checkOut: moment
						.optional()
						.describe(
							'The ISO 8601 zoned date and time when the attendee checked out of an event.',
						),
					duration: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe(
							'Duration (in milliseconds) the attendee was present at the event.',
						),
				}),
			)
			.min(1)
			.max(100),
	}),
	'events.undoCheckIn': z.strictObject({
		eventId: segment,
		attendeeId: segment,
	}),
	'events.copy': z.strictObject({
		eventId: segment,
		registration: z
			.strictObject({
				featureData: z
					.boolean()
					.optional()
					.describe(
						'True indicates the feature data should be copied from the source event. Left out, Cvent uses true.',
					),
			})
			.optional()
			.describe(
				'Determines if registration feature data should be copied over from the source event.',
			),
		planning: z
			.strictObject({
				featureData: z
					.boolean()
					.optional()
					.describe(
						'True indicates the feature data should be copied from the source event. Left out, Cvent uses true.',
					),
			})
			.optional()
			.describe(
				'Determines if planning feature data should be copied over from the source event.',
			),
		agenda: z
			.strictObject({
				featureData: z
					.boolean()
					.optional()
					.describe(
						'True indicates the feature data should be copied from the source event. Left out, Cvent uses true.',
					),
			})
			.optional()
			.describe(
				'Determines if agenda feature data should be copied over from the source event.',
			),
		travel: z
			.strictObject({
				featureData: z
					.boolean()
					.optional()
					.describe(
						'True indicates the feature data should be copied from the source event. Left out, Cvent uses true.',
					),
			})
			.optional()
			.describe(
				'Determines if travel feature data should be copied over from the source event.',
			),
		surveys: z
			.strictObject({
				featureData: z
					.boolean()
					.optional()
					.describe(
						'True indicates the feature data should be copied from the source event. Left out, Cvent uses true.',
					),
			})
			.optional()
			.describe(
				'Determines if surveys feature data should be copied over from the source event.',
			),
		speakers: z
			.strictObject({
				featureData: z
					.boolean()
					.optional()
					.describe(
						'True indicates the feature data should be copied from the source event. Left out, Cvent uses true.',
					),
			})
			.optional()
			.describe(
				'Determines if speakers feature data should be copied over from the source event.',
			),
		exhibitors: z
			.strictObject({
				featureData: z
					.boolean()
					.optional()
					.describe(
						'True indicates the feature data should be copied from the source event. Left out, Cvent uses true.',
					),
			})
			.optional()
			.describe(
				'Determines if exhibitors feature data should be copied over from the source event.',
			),
	}),
	'events.setCustomField': z.strictObject({
		eventId: segment,
		customFieldId: segment,
		value: z
			.array(z.string().max(16000))
			.min(1)
			.describe(
				'The answer, as a list of texts: one for a text or a single choice, several for a multiple choice.',
			),
	}),
	'discounts.list': z.strictObject({
		eventId: segment.describe('Unique ID of an event.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		sort: z
			.string()
			.optional()
			.describe('Order of the results, such as name:DESC,code:ASC.'),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id in ('1b01ae34-6970-41f2-a4e8-b4f39185dc15', '1b01ae34-6970-41f2-a4e8-b4f39185dc16') and method.type eq 'PERCENTAGE'. Fields: method.type, type, level.",
			),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
	}),
	'discounts.create': z
		.strictObject({
			eventId: segment.describe('Unique ID of an event.'),
			body: z.union([
				z.strictObject({
					name: z.string().max(50).describe('Name of the discount.'),
					active: z.boolean().describe('true to let it count now.'),
					stackable: z
						.boolean()
						.optional()
						.describe(
							'True indicates that the discount can be clubbed together with other stackable discounts. Left out, Cvent uses true.',
						),
					method: z
						.strictObject({
							type: z
								.enum(['BY_AMOUNT', 'BY_PERCENTAGE', 'FLAT_PRICE'])
								.describe(
									'BY_PERCENTAGE takes value percent off. BY_AMOUNT takes value off in the currency of the event. FLAT_PRICE makes value the price.',
								),
							value: z
								.number()
								.min(0)
								.describe(
									'The number for the method: 10 with BY_PERCENTAGE is 10 percent, 10 with BY_AMOUNT is 10 in money.',
								),
						})
						.describe('Details about how the discount applies.'),
					effectiveFrom: day
						.optional()
						.describe(
							'The ISO 8601 formatted date from which the discount is effective.',
						),
					effectiveTo: day
						.optional()
						.describe(
							'The ISO 8601 formatted date to which the discount is effective.',
						),
					note: z
						.string()
						.max(300)
						.optional()
						.describe('Note about the discount.'),
					code: z.string().max(30).describe('Code of the discount.'),
					audienceType: z
						.enum(['PRIMARY', 'GUEST', 'ALL'])
						.optional()
						.describe(
							'Who can use it. The reference mixes up its three explanations, so check in Cvent what PRIMARY, GUEST and ALL mean before you use anything but ALL. Left out, Cvent uses ALL.',
						),
					includeGuestsTowardsCapacity: z
						.boolean()
						.optional()
						.describe(
							"True indicates that guests will be included along with primary registrants towards the discount code's capacity. Left out, Cvent uses false.",
						),
					autoApply: z
						.boolean()
						.describe(
							'true to give it to everybody who registers, without a code. false to ask for the code.',
						),
					applyToAllAgendaItems: z
						.boolean()
						.optional()
						.describe(
							'True indicates that the discount is applied to all agenda items and requires at least one item to be associated. False indicates that the discount is applied to the final total. this is specific to event level discount. Left out, Cvent uses false.',
						),
					type: z
						.enum(['DISCOUNT_CODE'])
						.describe(
							'The type of discount. For account-level discounts, all discounts are of type DISCOUNT_CODE. DISCOUNT_CODE: A code the user or system applies to induce a discount. VOLUME_DISCOUNT: A discount that applies when a certain volume of items are purchased.',
						),
					capacity: z
						.strictObject({
							total: z
								.number()
								.int()
								.min(-1)
								.describe(
									'How often it can be used in the event. -1 is without a limit.',
								),
						})
						.describe('How often it can be used.'),
				}),
				z.strictObject({
					name: z.string().max(50).describe('Name of the discount.'),
					active: z.boolean().describe('true to let it count now.'),
					stackable: z
						.boolean()
						.optional()
						.describe(
							'True indicates that the discount can be clubbed together with other stackable discounts. Left out, Cvent uses true.',
						),
					method: z
						.strictObject({
							type: z
								.enum(['BY_AMOUNT', 'BY_PERCENTAGE', 'FLAT_PRICE'])
								.describe(
									'BY_PERCENTAGE takes value percent off. BY_AMOUNT takes value off in the currency of the event. FLAT_PRICE makes value the price.',
								),
							value: z
								.number()
								.min(0)
								.describe(
									'The number for the method: 10 with BY_PERCENTAGE is 10 percent, 10 with BY_AMOUNT is 10 in money.',
								),
						})
						.describe('Details about how the discount applies.'),
					effectiveFrom: day
						.optional()
						.describe(
							'The ISO 8601 formatted date from which the discount is effective.',
						),
					effectiveTo: day
						.optional()
						.describe(
							'The ISO 8601 formatted date to which the discount is effective.',
						),
					note: z
						.string()
						.max(300)
						.optional()
						.describe('Note about the discount.'),
					thresholdType: z
						.enum([
							'ALL',
							'AFTER_THRESHOLD_LIMIT',
							'BEFORE_THRESHOLD_LIMIT',
							'EVERY_NTH_REGISTRANT',
						])
						.optional()
						.describe(
							'Specifies who will receive the discount once the threshold for the number of ordered items is met or exceeded, depending on the type. ALL: All registrations receive the discount once the threshold is exceeded. AFTER_THRESHOLD_LIMIT: Every registration beyond the threshold receives the discount. BEFORE_THRESHOLD_LIMIT: Every registration, including those at the threshold, are discounted. Left out, Cvent uses AFTER_THRESHOLD_LIMIT.',
						),
					thresholdLimit: z
						.number()
						.int()
						.describe('Defines the threshold limit for the volume discount.'),
					interval: z
						.number()
						.int()
						.min(1)
						.max(10)
						.optional()
						.describe(
							'Defines the interval for the volume discount when threshold type is EVERY_NTH_REGISTRANT. Every Nth registration counting from the threshold receives a discount. Left out, Cvent uses 1.',
						),
					includePrimaryRegistrant: z
						.boolean()
						.optional()
						.describe(
							'True indicates if the primary registrant is included in evaluating if threshold is met for the volume discount when threshold type is BEFORE_THRESHOLD_LIMIT. Left out, Cvent uses false.',
						),
					type: z
						.enum(['VOLUME_DISCOUNT'])
						.describe(
							'The type of discount. For account-level discounts, all discounts are of type DISCOUNT_CODE. DISCOUNT_CODE: A code the user or system applies to induce a discount. VOLUME_DISCOUNT: A discount that applies when a certain volume of items are purchased.',
						),
				}),
			]),
		})
		.refine(
			({ body }) =>
				body.method.type !== 'BY_PERCENTAGE' || body.method.value <= 100,
			'A percentage is at most 100',
		),
	'discounts.listAgendaItems': z.strictObject({
		eventId: segment.describe('Unique ID of an event.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as type eq 'AdmissionItem' and discount.id in ('1b01ae34-6970-41f2-a4e8-b4f39185dc15', '1b01ae34-6970-41f2-a4e8-b4f39185dc16'). Fields: discount.id, type.",
			),
	}),
	'discounts.update': z
		.strictObject({
			eventId: segment.describe('Unique ID of an event.'),
			discountId: segment.describe('Unique ID of a discount.'),
			body: z.union([
				z.strictObject({
					name: z.string().max(50).describe('Name of the discount.'),
					active: z.boolean().describe('true to let it count now.'),
					stackable: z
						.boolean()
						.optional()
						.describe(
							'True indicates that the discount can be clubbed together with other stackable discounts. Left out, Cvent uses true.',
						),
					method: z
						.strictObject({
							type: z
								.enum(['BY_AMOUNT', 'BY_PERCENTAGE', 'FLAT_PRICE'])
								.describe(
									'BY_PERCENTAGE takes value percent off. BY_AMOUNT takes value off in the currency of the event. FLAT_PRICE makes value the price.',
								),
							value: z
								.number()
								.min(0)
								.describe(
									'The number for the method: 10 with BY_PERCENTAGE is 10 percent, 10 with BY_AMOUNT is 10 in money.',
								),
						})
						.describe('Details about how the discount applies.'),
					effectiveFrom: day
						.optional()
						.describe(
							'The ISO 8601 formatted date from which the discount is effective.',
						),
					effectiveTo: day
						.optional()
						.describe(
							'The ISO 8601 formatted date to which the discount is effective.',
						),
					note: z
						.string()
						.max(300)
						.optional()
						.describe('Note about the discount.'),
					code: z.string().max(30).describe('Code of the discount.'),
					audienceType: z
						.enum(['PRIMARY', 'GUEST', 'ALL'])
						.optional()
						.describe(
							'Who can use it. The reference mixes up its three explanations, so check in Cvent what PRIMARY, GUEST and ALL mean before you use anything but ALL. Left out, Cvent uses ALL.',
						),
					includeGuestsTowardsCapacity: z
						.boolean()
						.optional()
						.describe(
							"True indicates that guests will be included along with primary registrants towards the discount code's capacity. Left out, Cvent uses false.",
						),
					autoApply: z
						.boolean()
						.describe(
							'true to give it to everybody who registers, without a code. false to ask for the code.',
						),
					applyToAllAgendaItems: z
						.boolean()
						.optional()
						.describe(
							'True indicates that the discount is applied to all agenda items and requires at least one item to be associated. False indicates that the discount is applied to the final total. this is specific to event level discount. Left out, Cvent uses false.',
						),
					type: z
						.enum(['DISCOUNT_CODE'])
						.describe(
							'The type of discount. For account-level discounts, all discounts are of type DISCOUNT_CODE. DISCOUNT_CODE: A code the user or system applies to induce a discount. VOLUME_DISCOUNT: A discount that applies when a certain volume of items are purchased.',
						),
					capacity: z
						.strictObject({
							total: z
								.number()
								.int()
								.min(-1)
								.describe(
									'How often it can be used in the event. -1 is without a limit.',
								),
						})
						.describe('How often it can be used.'),
				}),
				z.strictObject({
					name: z.string().max(50).describe('Name of the discount.'),
					active: z.boolean().describe('true to let it count now.'),
					stackable: z
						.boolean()
						.optional()
						.describe(
							'True indicates that the discount can be clubbed together with other stackable discounts. Left out, Cvent uses true.',
						),
					method: z
						.strictObject({
							type: z
								.enum(['BY_AMOUNT', 'BY_PERCENTAGE', 'FLAT_PRICE'])
								.describe(
									'BY_PERCENTAGE takes value percent off. BY_AMOUNT takes value off in the currency of the event. FLAT_PRICE makes value the price.',
								),
							value: z
								.number()
								.min(0)
								.describe(
									'The number for the method: 10 with BY_PERCENTAGE is 10 percent, 10 with BY_AMOUNT is 10 in money.',
								),
						})
						.describe('Details about how the discount applies.'),
					effectiveFrom: day
						.optional()
						.describe(
							'The ISO 8601 formatted date from which the discount is effective.',
						),
					effectiveTo: day
						.optional()
						.describe(
							'The ISO 8601 formatted date to which the discount is effective.',
						),
					note: z
						.string()
						.max(300)
						.optional()
						.describe('Note about the discount.'),
					thresholdType: z
						.enum([
							'ALL',
							'AFTER_THRESHOLD_LIMIT',
							'BEFORE_THRESHOLD_LIMIT',
							'EVERY_NTH_REGISTRANT',
						])
						.optional()
						.describe(
							'Specifies who will receive the discount once the threshold for the number of ordered items is met or exceeded, depending on the type. ALL: All registrations receive the discount once the threshold is exceeded. AFTER_THRESHOLD_LIMIT: Every registration beyond the threshold receives the discount. BEFORE_THRESHOLD_LIMIT: Every registration, including those at the threshold, are discounted. Left out, Cvent uses AFTER_THRESHOLD_LIMIT.',
						),
					thresholdLimit: z
						.number()
						.int()
						.describe('Defines the threshold limit for the volume discount.'),
					interval: z
						.number()
						.int()
						.min(1)
						.max(10)
						.optional()
						.describe(
							'Defines the interval for the volume discount when threshold type is EVERY_NTH_REGISTRANT. Every Nth registration counting from the threshold receives a discount. Left out, Cvent uses 1.',
						),
					includePrimaryRegistrant: z
						.boolean()
						.optional()
						.describe(
							'True indicates if the primary registrant is included in evaluating if threshold is met for the volume discount when threshold type is BEFORE_THRESHOLD_LIMIT. Left out, Cvent uses false.',
						),
					type: z
						.enum(['VOLUME_DISCOUNT'])
						.describe(
							'The type of discount. For account-level discounts, all discounts are of type DISCOUNT_CODE. DISCOUNT_CODE: A code the user or system applies to induce a discount. VOLUME_DISCOUNT: A discount that applies when a certain volume of items are purchased.',
						),
				}),
			]),
		})
		.refine(
			({ body }) =>
				body.method.type !== 'BY_PERCENTAGE' || body.method.value <= 100,
			'A percentage is at most 100',
		),
	'discounts.linkAgendaItem': z.strictObject({
		eventId: segment,
		discountId: segment,
		agendaItemId: segment,
	}),
	'discounts.unlinkAgendaItem': z.strictObject({
		eventId: segment,
		discountId: segment,
		agendaItemId: segment,
	}),
	'events.listDonationItems': z.strictObject({
		eventId: segment.describe('Unique ID of an event.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id in ('1b01ae34-6970-41f2-a4e8-b4f39185dc15', '1b01ae34-6970-41f2-a4e8-b4f39185dc16') and registrationTypes in ('1b01ae34-6970-41f2-a4e8-b4f39185dc28').",
			),
	}),
	'emails.listForEvent': z.strictObject({
		eventId: segment.describe('Unique ID of an event'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq 'a150f1ee-6c54-4b01-90e6-d701748f0851'. Fields: id, name, ne, active, created, le, createdBy, lastModified, lastModifiedBy, invitationList.id.",
			),
	}),
	'travel.listFlights': z.strictObject({
		eventId: segment,
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		expand: z
			.array(z.enum(['airActualDetails.airActualAnswers.question']))
			.min(1)
			.optional()
			.describe('What to add to each result. It can need another scope.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Order of the results, such as airActualDetails.name:DESC,airActualDetails.lastModified:ASC.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as (attendee.id eq '76f2b9e2-fcce-4d93-be29-a008b76a050c') OR (attendee.id eq '16322408-bae8-4b29-a559-702d2023e13a'). Fields: attendee.id.",
			),
	}),
	'travel.listAirRequests': z.strictObject({
		eventId: segment,
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Order of the results, such as airRequestDetails.requesterFirstName:DESC,airRequestDetails.requesterLastName:ASC.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as (attendee.id eq '76f2b9e2-fcce-4d93-be29-a008b76a050c') OR (attendee.id eq '16322408-bae8-4b29-a559-702d2023e13a'). Fields: attendee.id.",
			),
		expand: z
			.array(z.enum(['airRequestDetails.airRequestAnswers.question']))
			.min(1)
			.optional()
			.describe('What to add to each result. It can need another scope.'),
	}),
	'travel.listHotelRequests': z.strictObject({
		eventId: segment,
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		expand: z
			.array(z.enum(['hotelRequestDetails.hotelRequestAnswers.question']))
			.min(1)
			.optional()
			.describe('What to add to each result. It can need another scope.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Order of the results, such as hotelRequestDetails.requesterFirstName:DESC,hotelRequestDetails.requesterLastName:ASC.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as (attendee.id eq '76f2b9e2-fcce-4d93-be29-a008b76a050c') OR (attendee.id eq '16322408-bae8-4b29-a559-702d2023e13a'). Fields: attendee.id.",
			),
	}),
	'exhibitors.listCategories': z.strictObject({
		eventId: segment.describe('ID of an event.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'exhibitors.assignCategory': z.strictObject({
		eventId: segment,
		exhibitorCategoryId: segment,
		exhibitorId: segment,
	}),
	'exhibitors.removeCategory': z.strictObject({
		eventId: segment,
		exhibitorCategoryId: segment,
		exhibitorId: segment,
	}),
	'exhibitors.listQuestions': z.strictObject({
		eventId: segment.describe('ID of an event.'),
	}),
	'exhibitors.list': z.strictObject({
		eventId: segment.describe('ID of an event.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id in ('{UUID}', '{UUID}') AND deleted eq 'true' AND hidden eq 'true'. Fields: hidden, deleted.",
			),
	}),
	'exhibitors.create': z.strictObject({
		eventId: segment.describe('ID of an event.'),
		name: z
			.string()
			.min(1)
			.max(500)
			.describe(
				'Name of the exhibitor. The recommended maximum length is 200 characters.',
			),
		description: z
			.string()
			.max(5000)
			.optional()
			.describe('Description of the exhibitor.'),
		code: z
			.string()
			.max(100)
			.optional()
			.describe('Code that identifies the exhibitor.'),
		sourceId: id
			.optional()
			.describe('Code of the marketing group of the exhibitor.'),
		location: z
			.string()
			.max(150)
			.optional()
			.describe('Location of the exhibitor.'),
		address: z
			.strictObject({
				address1: z
					.string()
					.max(100)
					.optional()
					.describe('First line of the address.'),
				address2: z
					.string()
					.max(100)
					.optional()
					.describe('Second line of the address.'),
				city: z.string().max(50).optional().describe('Name of the city.'),
				region: z
					.string()
					.max(50)
					.optional()
					.describe('Name of the state, province, or region.'),
				postalCode: z
					.string()
					.max(50)
					.optional()
					.describe('Postal code or ZIP code of the address.'),
				country: z
					.string()
					.max(100)
					.optional()
					.describe('Name of the country.'),
			})
			.optional()
			.describe('Address of the exhibitor.'),
		email: z
			.string()
			.max(250)
			.optional()
			.describe('Email address of the exhibitor.'),
		mobilePhone: z
			.string()
			.max(50)
			.optional()
			.describe('Mobile phone number of the exhibitor.'),
		workPhone: z
			.string()
			.max(50)
			.optional()
			.describe('Work phone number of the exhibitor.'),
		otherPhone: z
			.string()
			.max(50)
			.optional()
			.describe('Other phone number of the exhibitor.'),
		website: z
			.string()
			.max(500)
			.optional()
			.describe('URL of the exhibitor website.'),
		contactLinks: z
			.strictObject({
				twitterUrl: z
					.strictObject({
						href: z
							.string()
							.describe('A url provided that can be followed for linking'),
					})
					.optional()
					.describe('Represents a link to a related resource.'),
				facebookUrl: z
					.strictObject({
						href: z
							.string()
							.describe('A url provided that can be followed for linking'),
					})
					.optional()
					.describe('Represents a link to a related resource.'),
				linkedInUrl: z
					.strictObject({
						href: z
							.string()
							.describe('A url provided that can be followed for linking'),
					})
					.optional()
					.describe('Represents a link to a related resource.'),
				instagramUrl: z
					.strictObject({
						href: z
							.string()
							.describe('A url provided that can be followed for linking'),
					})
					.optional()
					.describe('Represents a link to a related resource.'),
			})
			.optional()
			.describe(
				'A JSON schema representing contact links, including Twitter, Facebook, and LinkedIn URLs.',
			),
		eventSponsor: z
			.boolean()
			.optional()
			.describe(
				'True indicates that the exhibitor is an event sponsor. Left out, Cvent uses false.',
			),
		featured: z
			.boolean()
			.optional()
			.describe(
				'True indicates that the exhibitor is featured. Left out, Cvent uses false.',
			),
		sponsorOnlyExhibitor: z
			.boolean()
			.optional()
			.describe(
				'True indicates that the exhibitor is hidden from the exhibitor list in Attendee Hub. The exhibitor still appears in the sponsor list. The value applies only to an event sponsor. The value is saved as false when eventSponsor is false. Left out, Cvent uses false.',
			),
		hiddenFromRegistration: z
			.boolean()
			.optional()
			.describe(
				'True indicates that the exhibitor is hidden from the exhibitor widget on the event website. Left out, Cvent uses false.',
			),
		sponsorshipLevel: z
			.strictObject({ id: id.describe('Sponsorship level ID.') })
			.optional()
			.describe('Associated sponsorship level of an exhibitor.'),
	}),
	'exhibitors.get': z.strictObject({
		eventId: segment.describe('ID of an event.'),
		exhibitorId: segment.describe('ID of an exhibitor.'),
	}),
	'exhibitors.update': z.strictObject({
		eventId: segment.describe('ID of an event.'),
		exhibitorId: segment.describe('ID of an exhibitor.'),
		name: z
			.string()
			.min(1)
			.max(500)
			.describe(
				'Name of the exhibitor. The recommended maximum length is 200 characters.',
			),
		description: z
			.string()
			.max(5000)
			.optional()
			.describe('Description of the exhibitor.'),
		code: z
			.string()
			.max(100)
			.optional()
			.describe('Code that identifies the exhibitor.'),
		sourceId: id
			.optional()
			.describe('Code of the marketing group of the exhibitor.'),
		location: z
			.string()
			.max(150)
			.optional()
			.describe('Location of the exhibitor.'),
		address: z
			.strictObject({
				address1: z
					.string()
					.max(100)
					.optional()
					.describe('First line of the address.'),
				address2: z
					.string()
					.max(100)
					.optional()
					.describe('Second line of the address.'),
				city: z.string().max(50).optional().describe('Name of the city.'),
				region: z
					.string()
					.max(50)
					.optional()
					.describe('Name of the state, province, or region.'),
				postalCode: z
					.string()
					.max(50)
					.optional()
					.describe('Postal code or ZIP code of the address.'),
				country: z
					.string()
					.max(100)
					.optional()
					.describe('Name of the country.'),
			})
			.optional()
			.describe('Address of the exhibitor.'),
		email: z
			.string()
			.max(250)
			.optional()
			.describe('Email address of the exhibitor.'),
		mobilePhone: z
			.string()
			.max(50)
			.optional()
			.describe('Mobile phone number of the exhibitor.'),
		workPhone: z
			.string()
			.max(50)
			.optional()
			.describe('Work phone number of the exhibitor.'),
		otherPhone: z
			.string()
			.max(50)
			.optional()
			.describe('Other phone number of the exhibitor.'),
		website: z
			.string()
			.max(500)
			.optional()
			.describe('URL of the exhibitor website.'),
		contactLinks: z
			.strictObject({
				twitterUrl: z
					.strictObject({
						href: z
							.string()
							.describe('A url provided that can be followed for linking'),
					})
					.optional()
					.describe('Represents a link to a related resource.'),
				facebookUrl: z
					.strictObject({
						href: z
							.string()
							.describe('A url provided that can be followed for linking'),
					})
					.optional()
					.describe('Represents a link to a related resource.'),
				linkedInUrl: z
					.strictObject({
						href: z
							.string()
							.describe('A url provided that can be followed for linking'),
					})
					.optional()
					.describe('Represents a link to a related resource.'),
				instagramUrl: z
					.strictObject({
						href: z
							.string()
							.describe('A url provided that can be followed for linking'),
					})
					.optional()
					.describe('Represents a link to a related resource.'),
			})
			.optional()
			.describe(
				'A JSON schema representing contact links, including Twitter, Facebook, and LinkedIn URLs.',
			),
		hidden: z
			.boolean()
			.describe(
				'true to hide the exhibitor from visitors, false to show them.',
			),
		eventSponsor: z
			.boolean()
			.optional()
			.describe(
				'True indicates that the exhibitor is an event sponsor. Left out, Cvent uses false.',
			),
		featured: z
			.boolean()
			.optional()
			.describe(
				'True indicates that the exhibitor is featured. Left out, Cvent uses false.',
			),
		sponsorOnlyExhibitor: z
			.boolean()
			.optional()
			.describe(
				'True indicates that the exhibitor is hidden from the exhibitor list in Attendee Hub. The exhibitor still appears in the sponsor list. The value applies only to an event sponsor. The value is saved as false when eventSponsor is false. Left out, Cvent uses false.',
			),
		hiddenFromRegistration: z
			.boolean()
			.optional()
			.describe(
				'True indicates that the exhibitor is hidden from the exhibitor widget on the event website. Left out, Cvent uses false.',
			),
		sponsorshipLevel: z
			.strictObject({ id: id.describe('Sponsorship level ID.') })
			.optional()
			.describe('Associated sponsorship level of an exhibitor.'),
	}),
	'exhibitors.delete': z.strictObject({
		eventId: segment.describe('ID of an event.'),
		exhibitorId: segment.describe('ID of an exhibitor.'),
	}),
	'exhibitors.listAdmins': z.strictObject({
		eventId: segment.describe('ID of an event.'),
		exhibitorId: segment.describe('ID of an exhibitor.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'exhibitors.addAdmin': z.strictObject({
		eventId: segment.describe('ID of an event.'),
		exhibitorId: segment.describe('ID of an exhibitor.'),
		firstName: z
			.string()
			.min(1)
			.max(30)
			.describe('First name of the exhibitor admin.'),
		lastName: z
			.string()
			.min(1)
			.max(30)
			.describe('Last name of the exhibitor admin.'),
		email: z.string().describe('Email address of the exhibitor admin.'),
	}),
	'exhibitors.listBoothStaff': z.strictObject({
		eventId: segment.describe('ID of an event.'),
		exhibitorId: segment.describe('ID of an exhibitor.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'exhibitors.addBoothStaff': z.strictObject({
		eventId: segment.describe('ID of an event.'),
		exhibitorId: segment.describe('ID of an exhibitor.'),
		attendee: z
			.strictObject({ id: id.describe('Attendee ID.') })
			.describe('Associated attendee.'),
	}),
	'exhibitors.removeBoothStaff': z.strictObject({
		eventId: segment.describe('ID of an event.'),
		exhibitorId: segment.describe('ID of an exhibitor.'),
		boothstaffId: segment.describe('ID of a booth staff member.'),
	}),
	'exhibitors.listAnswers': z.strictObject({
		eventId: segment.describe('ID of an event.'),
		exhibitorId: segment.describe('ID of an exhibitor.'),
	}),
	'events.listFeatures': z.strictObject({
		eventId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		locale: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Language of the texts, such as en-US.'),
		filter: z
			.string()
			.optional()
			.describe("Filter, such as enabled eq 'true'. Fields: enabled."),
	}),
	'events.setFeature': z.strictObject({
		type: z
			.enum([
				'Website',
				'Registration',
				'OnArrival',
				'AttendeeHub',
				'Appointments',
				'Planning',
				'Agenda',
				'Travel',
				'Marketing',
				'Surveys',
				'Speakers',
				'Exhibitors',
				'Vendors',
				'EventAds',
				'EventCredits',
				'CreditsAndCertificates',
			])
			.describe('Feature. events.listFeatures shows which the event has.'),
		eventId: segment,
		enabled: z
			.boolean()
			.describe('true to switch it on, false to switch it off.'),
		enabledTier: z
			.enum(['PRO', 'PREMIER', 'ESSENTIALS', 'BASIC', 'PREMIUM'])
			.optional()
			.describe('Represents the type of license that the user can choose.'),
	}),
	'events.launchFeature': z.strictObject({
		type: z
			.enum([
				'Website',
				'Registration',
				'OnArrival',
				'AttendeeHub',
				'Appointments',
				'Planning',
				'Agenda',
				'Travel',
				'Marketing',
				'Surveys',
				'Speakers',
				'Exhibitors',
				'Vendors',
				'EventAds',
				'EventCredits',
				'CreditsAndCertificates',
			])
			.describe('Feature. events.listFeatures shows which the event has.'),
		eventId: segment,
		deleteTestData: z
			.boolean()
			.describe(
				'What happens to test registrations. By its name true deletes them, but the reference says that true keeps email data from test mode. Left out, Cvent uses false. Look at the result in Cvent.',
			),
	}),
	'events.listFeeItems': z.strictObject({
		eventId: segment.describe('Unique ID of an event.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq '04ca6ae2-0dc3-487b-953e-86d6abbdf7d3' or product.id eq '04ca6ae2-0dc3-487b-953e-86d6abbdf7d6'. Fields: id, product.id, generalLedgerCodes.id, product.type, created, lastModified.",
			),
	}),
	'events.listInvitationLists': z.strictObject({
		eventId: segment.describe('Unique ID of an event'),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq 'a150f1ee-6c54-4b01-90e6-d701748f0851'. Fields: id, name, ne, locale, createdBy, created, le, lastModifiedBy, lastModified, default.",
			),
	}),
	'events.listMembershipItems': z.strictObject({
		eventId: segment.describe('Unique ID of an event.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id in ('1b01ae34-6970-41f2-a4e8-b4f39185dc15', '1b01ae34-6970-41f2-a4e8-b4f39185dc16') and registrationTypes in ('1b01ae34-6970-41f2-a4e8-b4f39185dc28').",
			),
	}),
	'orders.listForEvent': z.strictObject({
		eventId: segment.describe('Unique ID of an Event.'),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as attendee.id eq '78b3d72a-1851-46f4-a837-5f8613f4db83' AND (type eq 'Online Charge' OR type eq 'Online Refund'). Fields: id, attendee.id, event.id, type, created, lastModified.",
			),
		deleted: z
			.boolean()
			.optional()
			.describe(
				'When true, includes soft-deleted records in the response. Defaults to false.',
			),
	}),
	'orders.listItemsForEvent': z.strictObject({
		eventId: segment.describe('Unique ID of an Event.'),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as attendee.id eq '78b3d72a-1851-46f4-a837-5f8613f4db83' AND (product.id eq '65322e75-076f-4070-a6e6-3315c581728d' OR product.id eq 'e1874067-a5ed-4111-ac8a-63de9aa18929'). Fields: id, attendee.id, event.id, order.id, product.id, product.type, created, lastModified.",
			),
		deleted: z
			.boolean()
			.optional()
			.describe(
				'When true, includes soft-deleted records in the response. Defaults to false.',
			),
	}),
	'events.listPlanningDocuments': z.strictObject({
		eventId: segment,
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as mimeType eq 'application/pdf' and name eq 'abc' and uploaded ge '2024-06-15T13:45:30Z'. Fields: id, name, category, lastModified, le, uploaded, mimeType.",
			),
	}),
	'events.listQuantityItems': z.strictObject({
		eventId: segment.describe('Unique ID of an event.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id in ('1b01ae34-6970-41f2-a4e8-b4f39185dc15', '1b01ae34-6970-41f2-a4e8-b4f39185dc16') and registrationTypes in ('1b01ae34-6970-41f2-a4e8-b4f39185dc28').",
			),
	}),
	'events.listRegistrationPaths': z.strictObject({
		eventId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		locale: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Language of the texts, such as en-US.'),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as waitlistEnabled eq 'true'. Fields: waitlistEnabled.",
			),
	}),
	'events.listRegistrationTypes': z.strictObject({
		eventId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'events.updateRegistrationType': z.strictObject({
		eventId: segment,
		registrationTypeId: segment,
		openForRegistration: z
			.boolean()
			.describe(
				'True indicates the registration type can be chosen for registration.',
			),
		automaticOpenDate: moment
			.optional()
			.describe(
				'The ISO 8601 formatted date-time (in UTC) the registration type automatically opens for registration.',
			),
		automaticEndDate: moment
			.optional()
			.describe(
				'The ISO 8601 formatted date-time (in UTC) the registration type automatically closes for registration.',
			),
		capacity: z
			.strictObject({
				total: z
					.number()
					.int()
					.describe(
						'The total capacity of an event item, such as registration type. A value of -1 denotes unlimited capacity.',
					),
			})
			.optional()
			.describe('Represents capacity statistics of the registration type.'),
	}),
	'seating.list': z.strictObject({
		eventId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq 'ad6df5aa-f21f-47e6-9c48-8d3a7831ad5f'. Fields: id.",
			),
	}),
	'seating.listAssignments': z.strictObject({
		eventId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as seating.id eq 'ad6df5aa-f21f-47e6-9c48-8d3a7831ad5f' and attendee.id eq 'bdcb1fba-0fb3-46d2-b4e7-47ace9bc7907'. Fields: seating.id, attendee.id, table.id, seat.id.",
			),
		expand: z
			.array(z.enum(['seating', 'table', 'seat']))
			.min(1)
			.optional()
			.describe('What to add to each result. It can need another scope.'),
	}),
	'seating.listTables': z.strictObject({
		eventId: segment,
		seatingId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq 'ad6df5aa-f21f-47e6-9c48-8d3a7831ad5f'. Fields: id.",
			),
		expand: z
			.array(z.enum(['seats']))
			.min(1)
			.optional()
			.describe('What to add to each result. It can need another scope.'),
	}),
	'sessions.listLocations': z.strictObject({
		eventId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'sessions.addLocation': z.strictObject({
		eventId: segment,
		code: z.string().max(30).describe('Code / Abbreviation of the location.'),
		name: z.string().max(100).describe('Name of the location.'),
	}),
	'exhibitors.listSponsorshipLevels': z.strictObject({
		eventId: segment.describe('ID of an event.'),
	}),
	'surveys.listForEvent': z.strictObject({
		eventId: segment,
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq '04ca6ae2-0dc3-487b-953e-86d6abbdf7d3' and type eq 'Session Feedback' and sessions eq '04ca6ae2-0dc3-487b-953e-86d6abbdf7d3' or sessions eq '05ca6ae2-0dc3-487b-953e-86d6abbdf7d3'. Fields: id, type, sessions.",
			),
	}),
	'surveys.listEventQuestions': z.strictObject({
		eventId: segment,
		surveyId: segment,
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'surveys.listEventRespondents': z.strictObject({
		eventId: segment,
		surveyId: segment,
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq '04ca6ae2-0dc3-487b-953e-86d6abbdf7d3'. Fields: id.",
			),
	}),
	'surveys.listEventResponses': z.strictObject({
		eventId: segment,
		surveyId: segment,
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq '04ca6ae2-0dc3-487b-953e-86d6abbdf7d3'. Fields: id, respondent.id, session.id, speaker.id, question.id.",
			),
	}),
	'events.listTaxes': z.strictObject({
		eventId: segment.describe('Unique ID of an event.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq '04ca6ae2-0dc3-487b-953e-86d6abbdf7d3'. Fields: id, active, created, lastModified.",
			),
	}),
	'transactions.listForEvent': z.strictObject({
		eventId: segment.describe('Unique ID of an Event.'),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as attendee.id eq 'f4af0b94-4427-46f8-bea0-b06af2a0af80' AND (paymentType eq 'Online Charge' OR paymentType eq 'Online Refund'). Fields: id, processorTransactionId, attendee.id, event.id, success, paymentType, created, lastModified.",
			),
	}),
	'transactions.recordOffline': z
		.strictObject({
			eventId: segment.describe('Unique ID of an Event.'),
			partialPayment: z
				.boolean()
				.describe(
					'true to record the amounts you give, false to record the whole remaining amount.',
				),
			attendee: z
				.strictObject({
					id: id.describe(
						"Unique ID of the primary invitee for the current attendee's registration.",
					),
				})
				.optional()
				.describe(
					'The reference to the attendee. Contains only the ID of the attendee.',
				),
			paymentType: z
				.enum(['Offline Charge', 'Offline Refund'])
				.describe(
					"Denotes the type of transaction you're creating. Offline Charge: The transaction is a payment made to the attendee's order electronically in another system of record, or paid in physical currency. To create an offline charge, the attendee must have a balance owing. Offline Refund: The transaction is a refund issued to the attendee electronically in another system of record, or paid in physical currency.",
				),
			paymentMethod: z
				.enum([
					'AIRPLUS',
					'American Express',
					'Aurora',
					'Aurore',
					'Authorize.Net SIM',
					'Bank Transfer',
					'BCMC',
					'Billy',
					'Cash',
					'CB',
					'Check',
					'Corporate Card',
					'Cofinoga',
					'Credit',
					'Cybersource Hosted Order Page',
					'Cybersource Secure Acceptance',
					'Diners Club',
					'Direct Bill',
					'Discover',
					'Dankort',
					'Eurocard Mastercard',
					'Invoice',
					'JCB',
					'Laser',
					'Maestro',
					'Maestrouk',
					'Mastercard',
					'Mastercard Debit',
					'Money Order',
					'Netreserve',
					'Other',
					'Other 2',
					'Other 3',
					'Pay.gov',
					'Paypal',
					'P-Card',
					'Payment Credits',
					'PRIVILEGE',
					'Purchase Order',
					'Solo',
					'Touchnet',
					'UATP',
					'Unionpay',
					'Visa',
					'Visa Debit',
					'Visa Electron',
					'WPM',
					'Express Payment',
				])
				.describe('This denotes the payment method in a transaction.'),
			date: moment.describe(
				'The ISO 8601 zoned date time when attendee made the transaction.',
			),
			batchNumber: z
				.string()
				.max(30)
				.optional()
				.describe('Batch number of this transaction.'),
			referenceNumber: z
				.string()
				.max(30)
				.optional()
				.describe('Reference number of this transaction.'),
			amount: z
				.number()
				.optional()
				.describe(
					'How much was paid or given back, in the currency of the event. Give it with partialPayment true, and only then.',
				),
			paymentNote: z
				.string()
				.optional()
				.describe('Payment notes about this transaction.'),
			transactionItems: z
				.array(
					z.strictObject({
						product: z
							.strictObject({
								id: id
									.optional()
									.describe(
										'A string that has to be a format matching the industry standard uuid',
									),
							})
							.optional()
							.describe(
								'This is used to denote the product details in an order item',
							),
						amount: z
							.number()
							.optional()
							.describe(
								"Amount of the transaction allocated to the specified product, in the event's currency.",
							),
					}),
				)
				.optional()
				.describe(
					'The list of order items to which the transaction amount is applied. Values in the array must sum to the amount in the request body. Can only be included in the request body if partialPayment query parameter is true.',
				),
		})
		.refine(
			({ partialPayment, amount, transactionItems }) =>
				partialPayment
					? amount !== undefined
					: amount === undefined && transactionItems === undefined,
			'Give an amount with partialPayment true, and no amount or transactionItems with false',
		),
	'transactions.listItemsForEvent': z.strictObject({
		eventId: segment.describe('Unique ID of an Event.'),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as attendee.id eq '78b3d72a-1851-46f4-a837-5f8613f4db83' AND (transaction.id eq '82da8c60-24f4-47d0-b6e2-429b18a4bb7c' OR transaction.id eq '034bb884-05de-4818-b9f9-5144495d5495'). Fields: id, attendee.id, event.id, transaction.id, transaction.processorTransactionId, uniqueId, created, lastModified.",
			),
	}),
	'events.listUserGroups': z.strictObject({
		eventId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'events.addUserGroup': z.strictObject({
		eventId: segment,
		userGroupId: segment,
	}),
	'events.removeUserGroup': z.strictObject({
		eventId: segment,
		userGroupId: segment,
	}),
	'events.listVouchers': z.strictObject({
		eventId: segment.describe('Unique ID of an event.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		sort: z
			.string()
			.optional()
			.describe('Order of the results, such as code:ASC.'),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id in ('1800c9bd-b5f4-438a-a92c-ea1f59553a5c', '2900d8ce-c6f5-449b-b03d-fb2f60664b6d').",
			),
	}),
	'events.listVoucherAttendees': z.strictObject({
		eventId: segment.describe('Unique ID of an event.'),
		voucherId: segment.describe('Unique ID of a voucher.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'events.listWeblinks': z.strictObject({
		eventId: segment,
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		locale: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Language of the texts, such as en-US.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
	}),
	'exhibitors.listLeads': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as deleted eq 'true' and event.id eq '{UUID}' and exhibitor.id eq '{UUID}'. Fields: event.id, exhibitor.id, deleted.",
			),
	}),
	'meetingRequests.listForms': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(20)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 10.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe("Filter, such as active eq 'true'. Fields: active."),
	}),
	'meetingRequests.list': z.strictObject({
		formId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(20)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 10.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as meeting-request.id eq '775b7a6c-de7f-4dfe-8d16-966acdc0e848'. Fields: sourceId, status.",
			),
	}),
	'meetingRequests.get': z.strictObject({
		formId: segment,
		requestId: segment,
	}),
	'orders.list': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as event.id eq '7e8a9c45-2f1b-4d3e-9a67-8b5c4f2e1a90'. Fields: id, attendee.id, event.id, type, created, lastModified.",
			),
		deleted: z
			.boolean()
			.optional()
			.describe(
				'When true, includes soft-deleted records in the response. Defaults to false.',
			),
	}),
	'orders.get': z.strictObject({
		orderId: segment.describe('Unique ID of an Order.'),
	}),
	'orders.listItems': z.strictObject({
		orderId: segment.describe('Unique ID of an Order.'),
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq 'f82ea335-3844-47bf-92f6-4e00d60f7800' AND (created lt '2025-08-19T20:43:13.000Z' OR created gt '2023-08-19T20:43:13.000Z'). Fields: id, product.id, product.type, created, lastModified.",
			),
		deleted: z
			.boolean()
			.optional()
			.describe(
				'When true, includes soft-deleted records in the response. Defaults to false.',
			),
	}),
	'orders.updateQuantityItem': z.strictObject({
		quantityItemId: segment.describe('Unique ID of a quantity item.'),
		attendee: z
			.strictObject({
				id: id.optional().describe('Unique identifier of the attendee.'),
			})
			.describe(
				'The reference to the attendee. Contains only the ID of the attendee.',
			),
		updatedQuantity: z.number().int().min(0).describe('The new number.'),
		sendEmail: z
			.boolean()
			.describe('true to email the attendee, false to keep quiet.'),
	}),
	'sessions.listCategories': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		sort: z
			.string()
			.optional()
			.describe('Order of the results, such as name:ASC.'),
		filter: z
			.string()
			.optional()
			.describe("Filter, such as name contains 'general'. Fields: id, name."),
	}),
	'sessions.createCategory': z.strictObject({
		name: z.string().max(100).describe('The name of the session category.'),
		description: z
			.string()
			.max(2500)
			.optional()
			.describe('A description for the session category.'),
	}),
	'sessions.list': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Order of the results, such as start:DESC,order:ASC,title:ASC.',
			),
		locale: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Language of the texts, such as en-US.'),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as status eq 'active' or status eq 'closed' or event.id eq '550e8400-e29b-41d4-a716-446655440001' or customField.550e8400-e29b-41d4-a716-446655440002 in ('abc','def'). Fields: id, status, event.id, title, code, category.id, category.name, start, end, description, capacity, location.id, location.name, location.code, includedSession, enableWaitlist, featured, openForRegistration and more.",
			),
	}),
	'sessions.create': z.strictObject({
		event: z.strictObject({ id: id }).describe('Event of the session: its id.'),
		title: z
			.string()
			.max(500)
			.describe('Title of the session. For example, Keynote Session.'),
		code: z
			.string()
			.max(30)
			.optional()
			.describe('A unique code for this session.'),
		category: z
			.strictObject({
				id: id
					.optional()
					.describe(
						'A string that has to be a format matching the industry standard uuid',
					),
				name: z.string().optional().describe('Name of the object'),
			})
			.optional()
			.describe('A Named object'),
		type: z
			.strictObject({
				id: id
					.optional()
					.describe(
						'A string that has to be a format matching the industry standard uuid',
					),
				code: z
					.string()
					.max(30)
					.optional()
					.describe('Code / Abbreviation of the lookup item.'),
				name: z
					.string()
					.max(30)
					.optional()
					.describe('Name of the lookup item.'),
			})
			.optional(),
		location: z
			.strictObject({
				id: id
					.optional()
					.describe(
						'A string that has to be a format matching the industry standard uuid',
					),
			})
			.optional()
			.describe('A location identified by its ID, code, and name.'),
		description: z
			.string()
			.max(5000)
			.optional()
			.describe(
				'Detailed description of the session. HTML is supported, but only a limited set of elements and attributes are allowed. Use of HTML will count towards the character limit. Planners are responsible for confirming the visual output of HTML content.',
			),
		start: moment.describe(
			'The ISO 8601 formatted date and time when the session starts.',
		),
		end: moment.describe(
			'The ISO 8601 formatted date and time when the session ends.',
		),
		status: z
			.enum(['Active', 'Cancelled', 'Closed'])
			.describe(
				'Active: The registration process is visible to invitees and accepts new registrations. Closed: The registration process is visible but does not accept new registrations or submissions. Cancelled: The planner cancelled the registration process.',
			),
		automaticallyOpensOn: day
			.optional()
			.describe(
				'The ISO 8601 formatted date when the session registration automatically opens.',
			),
		automaticallyClosesOn: day
			.optional()
			.describe(
				'The ISO 8601 formatted date when the session registration automatically closes.',
			),
		enableWaitlist: z
			.boolean()
			.optional()
			.describe('Indicates if the waitlist is supported for the session.'),
		waitlistCapacity: z
			.number()
			.int()
			.optional()
			.describe(
				'The maximum number of attendees who can waitlist for the in-person portion of the session.',
			),
		enableWaitlistVirtual: z
			.boolean()
			.optional()
			.describe('Indicates if the virtual waitlist for the session is open.'),
		capacity: z
			.number()
			.int()
			.optional()
			.describe(
				'The maximum number of attendees who can enroll in the in-person portion of the session.',
			),
		capacityUnlimited: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether a given session has unlimited in-person capacity.',
			),
		capacityVirtual: z
			.number()
			.int()
			.optional()
			.describe(
				'The maximum number of attendees who can enroll in the virtual portion of the session.',
			),
		virtualCapacityUnlimited: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether a given session has unlimited virtual capacity.',
			),
		waitlistCapacityVirtual: z
			.number()
			.int()
			.optional()
			.describe(
				'The maximum number of attendees who can waitlist the virtual portion of the session.',
			),
		displayOnAgenda: z.boolean().describe('true to show it on the agenda.'),
		featured: z
			.boolean()
			.optional()
			.describe('Indicates if the session is featured'),
		group: z
			.strictObject({
				id: id
					.optional()
					.describe(
						'The ID of the session group, if the session belongs to one.',
					),
			})
			.optional()
			.describe('The session group, if the session belongs to one.'),
		admissionItems: z
			.array(z.string())
			.optional()
			.describe('IDs of admission items associated with the session, if any.'),
		openForRegistration: z.boolean().describe('true to let people sign up.'),
		openForAttendeeHub: z
			.boolean()
			.optional()
			.describe('Indicates if the session is open for AttendeeHub.'),
		registrationTypes: z
			.array(z.string())
			.optional()
			.describe('Registration type IDs associated with this session.'),
		presentationType: z
			.string()
			.max(100)
			.optional()
			.describe('The presentation type of the session.'),
		dataTagCode: z
			.string()
			.max(30)
			.optional()
			.describe('A tag associated with the session.'),
		order: z
			.number()
			.int()
			.optional()
			.describe(
				'The display order of session, set by planner for concurrent sessions',
			),
		includedSession: z
			.boolean()
			.optional()
			.describe(
				'Indicator to specify if this session was automatically included with the event. Left out, Cvent uses false.',
			),
		relevance: z
			.number()
			.min(0)
			.optional()
			.describe(
				'Returned when the match filter is applied. Indicates how relevant the match filter term is to the search result. Larger numbers represent higher relevance with respect to other search results in the request.',
			),
	}),
	'sessions.listAttendance': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq '1ffa56d9-9f60-4b8c-8b3b-3451de21293c::2ffa56d9-9f60-4b8c-8b3b-3451de21293c'. Fields: id, event.id, attendee.id, session.id, deleted, created, le, lastModified.",
			),
	}),
	'sessions.listRegistrants': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq '1ffa56d9-9f60-4b8c-8b3b-3451de21293c::2ffa56d9-9f60-4b8c-8b3b-3451de21293c'. Fields: id, event.id, attendee.id, session.id, status, deleted, created, le, lastModified.",
			),
	}),
	'sessions.get': z.strictObject({ sessionId: segment }),
	'sessions.update': z
		.strictObject({
			sessionId: segment,
			title: z
				.string()
				.max(500)
				.optional()
				.describe('Title of the session. For example, Keynote Session.'),
			code: z
				.string()
				.max(30)
				.nullable()
				.optional()
				.describe('A unique code for this session.'),
			category: z
				.strictObject({
					id: id
						.optional()
						.describe(
							'A string that has to be a format matching the industry standard uuid',
						),
					name: z.string().optional().describe('Name of the object'),
				})
				.nullable()
				.optional()
				.describe('A Named object'),
			type: z
				.strictObject({
					id: id
						.optional()
						.describe(
							'A string that has to be a format matching the industry standard uuid',
						),
					code: z
						.string()
						.max(30)
						.optional()
						.describe('Code / Abbreviation of the lookup item.'),
					name: z
						.string()
						.max(30)
						.optional()
						.describe('Name of the lookup item.'),
				})
				.nullable()
				.optional(),
			location: z
				.strictObject({ id: id })
				.nullable()
				.optional()
				.describe('Place: its id from sessions.listLocations.'),
			description: z
				.string()
				.max(5000)
				.nullable()
				.optional()
				.describe(
					'Detailed description of the session. HTML is supported, but only a limited set of elements and attributes are allowed. Use of HTML will count towards the character limit. Planners are responsible for confirming the visual output of HTML content.',
				),
			start: moment
				.optional()
				.describe(
					'The ISO 8601 formatted date and time when the session starts.',
				),
			end: moment
				.optional()
				.describe(
					'The ISO 8601 formatted date and time when the session ends.',
				),
			status: z
				.enum(['Active', 'Cancelled', 'Closed'])
				.optional()
				.describe(
					'Active: The registration process is visible to invitees and accepts new registrations. Closed: The registration process is visible but does not accept new registrations or submissions. Cancelled: The planner cancelled the registration process.',
				),
			automaticallyOpensOn: day
				.nullable()
				.optional()
				.describe(
					'The ISO 8601 formatted date when the session registration automatically opens.',
				),
			automaticallyClosesOn: day
				.nullable()
				.optional()
				.describe(
					'The ISO 8601 formatted date when the session registration automatically closes.',
				),
			enableWaitlist: z
				.boolean()
				.nullable()
				.optional()
				.describe('Indicates if the waitlist is supported for the session.'),
			waitlistCapacity: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The maximum number of attendees who can waitlist for the in-person portion of the session.',
				),
			enableWaitlistVirtual: z
				.boolean()
				.nullable()
				.optional()
				.describe('Indicates if the virtual waitlist for the session is open.'),
			capacity: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The maximum number of attendees who can enroll in the in-person portion of the session.',
				),
			capacityUnlimited: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Indicates whether a given session has unlimited in-person capacity.',
				),
			capacityVirtual: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The maximum number of attendees who can enroll in the virtual portion of the session.',
				),
			virtualCapacityUnlimited: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Indicates whether a given session has unlimited virtual capacity.',
				),
			waitlistCapacityVirtual: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The maximum number of attendees who can waitlist the virtual portion of the session.',
				),
			displayOnAgenda: z
				.boolean()
				.nullable()
				.optional()
				.describe('Indicates whether to display the session on Agenda.'),
			featured: z
				.boolean()
				.nullable()
				.optional()
				.describe('Indicates if the session is featured'),
			group: z
				.strictObject({
					id: id
						.optional()
						.describe(
							'The ID of the session group, if the session belongs to one.',
						),
				})
				.nullable()
				.optional()
				.describe('The session group, if the session belongs to one.'),
			admissionItems: z
				.array(z.string())
				.nullable()
				.optional()
				.describe(
					'IDs of admission items associated with the session, if any.',
				),
			openForRegistration: z
				.boolean()
				.nullable()
				.optional()
				.describe('Indicates if the session is open for registration.'),
			openForAttendeeHub: z
				.boolean()
				.nullable()
				.optional()
				.describe('Indicates if the session is open for AttendeeHub.'),
			registrationTypes: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('Registration type IDs associated with this session.'),
			presentationType: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe('The presentation type of the session.'),
			dataTagCode: z
				.string()
				.max(30)
				.nullable()
				.optional()
				.describe('A tag associated with the session.'),
			order: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The display order of session, set by planner for concurrent sessions',
				),
		})
		.refine(
			({ sessionId: session, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'sessions.delete': z.strictObject({ sessionId: segment }),
	'sessions.undoCheckIn': z.strictObject({
		sessionId: segment,
		attendeeId: segment,
	}),
	'sessions.checkIn': z.strictObject({
		sessionId: segment,
		body: z
			.array(
				z.strictObject({
					id: id.describe('ID of an attendee to be checked in to a session.'),
					checkOut: moment
						.optional()
						.describe(
							'The ISO 8601 zoned date and time when the attendee checked out of a session.',
						),
					device: z
						.string()
						.optional()
						.describe('Name of the device used for check-in.'),
					duration: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe(
							'Duration (in milliseconds) of attendance in the session.',
						),
					checkIn: moment.describe(
						'The ISO 8601 zoned date and time when the attendee was checked into a session.',
					),
				}),
			)
			.min(1)
			.max(100),
	}),
	'sessions.updateCheckIn': z.strictObject({
		sessionId: segment,
		body: z
			.array(
				z.strictObject({
					id: id.describe('ID of an attendee to be checked in to a session.'),
					checkOut: moment
						.optional()
						.describe(
							'The ISO 8601 zoned date and time when the attendee checked out of a session.',
						),
					device: z
						.string()
						.optional()
						.describe('Name of the device used for check-in.'),
					duration: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe(
							'Duration (in milliseconds) of attendance in the session.',
						),
				}),
			)
			.min(1)
			.max(100),
	}),
	'sessions.setCustomField': z.strictObject({
		sessionId: segment,
		customFieldId: segment,
		value: z
			.array(z.string().max(16000))
			.min(1)
			.describe(
				'The answer, as a list of texts: one for a text or a single choice, several for a multiple choice.',
			),
	}),
	'sessions.listDocuments': z.strictObject({
		sessionId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as file.id eq '04ca6ae2-0dc3-487b-953e-86d6abbdf7d3'. Fields: file.id.",
			),
	}),
	'sessions.registerAttendee': z.strictObject({
		sessionId: segment,
		attendeeId: segment,
	}),
	'sessions.unregisterAttendee': z.strictObject({
		sessionId: segment,
		attendeeId: segment,
	}),
	'sessions.listSpeakers': z.strictObject({
		sessionId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'sessions.assignSpeaker': z.strictObject({
		sessionId: segment,
		speakerId: segment,
		speakerCategory: z
			.strictObject({
				id: id
					.optional()
					.describe(
						'A string that has to be a format matching the industry standard uuid',
					),
			})
			.optional()
			.describe('A reference to a category by its ID.'),
		order: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Preferred position where the speaker will appear in an ordered list for a session. Smaller values indicate a higher position in the list with the value 1 being the first item in the list.',
			),
	}),
	'sessions.removeSpeaker': z.strictObject({
		sessionId: segment,
		speakerId: segment,
	}),
	'speakers.listCategories': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as active eq 'true'. Fields: active, id, name, ne.",
			),
		sort: z
			.string()
			.optional()
			.describe('Order of the results, such as name:DESC.'),
	}),
	'speakers.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		sort: z
			.string()
			.optional()
			.describe('Order of the results, such as lastName:DESC,company:ASC.'),
		locale: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Language of the texts, such as en-US.'),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as event.id eq '04ca6ae2-0dc3-487b-953e-86d6abbdf7d3'. Fields: category.id, category.name, sw, code, company, contact.id, email, event.id, featured, firstName, id, lastModified, ne, lastName, title, visibility.",
			),
	}),
	'speakers.create': z.strictObject({
		event: z
			.strictObject({ id: id.optional().describe('Event ID.') })
			.describe('The event the speaker is linked to.'),
		firstName: z.string().max(30).describe("The speaker's first name."),
		lastName: z.string().max(50).describe("The speaker's last name."),
		code: z
			.string()
			.max(30)
			.optional()
			.describe('The unique code associated with the speaker in an event'),
		email: z
			.string()
			.min(6)
			.max(80)
			.optional()
			.describe("The speaker's email address"),
		prefix: z
			.string()
			.max(30)
			.optional()
			.describe(
				'Used to denote what is traditionally a title of an individual. For example, Mr., Mrs., Dr., etc.',
			),
		designation: z
			.string()
			.max(30)
			.optional()
			.describe("The speaker's Designation"),
		company: z
			.string()
			.max(100)
			.optional()
			.describe('The company to which the speaker is associated'),
		title: z.string().max(100).optional().describe("The speaker's title"),
		category: z
			.strictObject({
				id: id.describe(
					'A string that has to be a format matching the industry standard uuid',
				),
				name: z
					.string()
					.max(50)
					.optional()
					.describe('The name of the speaker category'),
			})
			.optional()
			.describe('A defined speaker category.'),
		links: z
			.strictObject({
				twitterUrl: z
					.strictObject({
						href: z
							.string()
							.describe('A url provided that can be followed for linking'),
					})
					.optional()
					.describe('Represents a link to a related resource.'),
				facebookUrl: z
					.strictObject({
						href: z
							.string()
							.describe('A url provided that can be followed for linking'),
					})
					.optional()
					.describe('Represents a link to a related resource.'),
				linkedInUrl: z
					.strictObject({
						href: z
							.string()
							.describe('A url provided that can be followed for linking'),
					})
					.optional()
					.describe('Represents a link to a related resource.'),
			})
			.optional()
			.describe('Collection of social media links for the contact.'),
		biography: z
			.string()
			.max(2500)
			.optional()
			.describe("The speaker's biography"),
		internalNote: z
			.string()
			.max(300)
			.optional()
			.describe('The Internal Note of the speaker'),
		featured: z
			.boolean()
			.optional()
			.describe(
				'Indicates if a given speaker is a featured speaker. Left out, Cvent uses false.',
			),
		relevance: z
			.number()
			.min(0)
			.optional()
			.describe(
				'Returned when the match filter is applied. Indicates how relevant the match filter term is to the search result. Larger numbers represent higher relevance with respect to other search results in the request.',
			),
	}),
	'speakers.update': z.strictObject({
		speakerId: segment,
		event: z
			.strictObject({ id: id.optional().describe('Event ID.') })
			.describe('The event the speaker is linked to.'),
		firstName: z.string().max(30).describe("The speaker's first name."),
		lastName: z.string().max(50).describe("The speaker's last name."),
		code: z
			.string()
			.max(30)
			.optional()
			.describe('The unique code associated with the speaker in an event'),
		email: z
			.string()
			.min(6)
			.max(80)
			.optional()
			.describe("The speaker's email address"),
		prefix: z
			.string()
			.max(30)
			.optional()
			.describe(
				'Used to denote what is traditionally a title of an individual. For example, Mr., Mrs., Dr., etc.',
			),
		designation: z
			.string()
			.max(30)
			.optional()
			.describe("The speaker's Designation"),
		company: z
			.string()
			.max(100)
			.optional()
			.describe('The company to which the speaker is associated'),
		title: z.string().max(100).optional().describe("The speaker's title"),
		category: z
			.strictObject({
				id: id.describe(
					'A string that has to be a format matching the industry standard uuid',
				),
				name: z
					.string()
					.max(50)
					.optional()
					.describe('The name of the speaker category'),
			})
			.optional()
			.describe('A defined speaker category.'),
		links: z
			.strictObject({
				twitterUrl: z
					.strictObject({
						href: z
							.string()
							.describe('A url provided that can be followed for linking'),
					})
					.optional()
					.describe('Represents a link to a related resource.'),
				facebookUrl: z
					.strictObject({
						href: z
							.string()
							.describe('A url provided that can be followed for linking'),
					})
					.optional()
					.describe('Represents a link to a related resource.'),
				linkedInUrl: z
					.strictObject({
						href: z
							.string()
							.describe('A url provided that can be followed for linking'),
					})
					.optional()
					.describe('Represents a link to a related resource.'),
			})
			.optional()
			.describe('Collection of social media links for the contact.'),
		visibility: z
			.boolean()
			.describe('true to show the speaker to visitors, false to hide them.'),
		biography: z
			.string()
			.max(2500)
			.optional()
			.describe("The speaker's biography"),
		internalNote: z
			.string()
			.max(300)
			.optional()
			.describe('The Internal Note of the speaker'),
		featured: z
			.boolean()
			.optional()
			.describe(
				'Indicates if a given speaker is a featured speaker. Left out, Cvent uses false.',
			),
		relevance: z
			.number()
			.min(0)
			.optional()
			.describe(
				'Returned when the match filter is applied. Indicates how relevant the match filter term is to the search result. Larger numbers represent higher relevance with respect to other search results in the request.',
			),
	}),
	'speakers.delete': z.strictObject({ speakerId: segment }),
	'speakers.listSessions': z.strictObject({
		speakerId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'surveys.listStandalone': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as status eq 'active' and created gt '2020-12-12T11:30:37.909Z' and title eq 'Survey Demo' and code ne 'NFWHF5DW46A'. Fields: status, created, title, code.",
			),
	}),
	'surveys.listStandaloneResponses': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as question.id eq '04ca6ae2-0dc3-487b-953e-86d6abbdf7d3' or question.id eq '1983f506-a4a5-4a05-b3f6-ff7f7afc58f1'. Fields: survey.id, question.id, respondent.id.",
			),
	}),
	'surveys.listEmailTemplates': z.strictObject({
		surveyId: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'surveys.listStandaloneQuestions': z.strictObject({
		surveyId: segment,
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
	}),
	'surveys.listStandaloneRespondents': z.strictObject({
		surveyId: segment,
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq '04ca6ae2-0dc3-487b-953e-86d6abbdf7d3'. Fields: id.",
			),
	}),
	'surveys.sendEmail': z.strictObject({
		surveyId: segment,
		respondentId: segment,
		emailTemplateId: segment,
	}),
	'surveys.list': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as id eq '04ca6ae2-0dc3-487b-953e-86d6abbdf7d3' and type eq 'Standalone'. Fields: id, type.",
			),
	}),
	'transactions.list': z.strictObject({
		after: moment
			.optional()
			.describe('Only what was made or changed from this time on.'),
		before: moment
			.optional()
			.describe('Only what was made or changed up to this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to give on a page. Left out, Cvent uses 100.'),
		token: z
			.string()
			.optional()
			.describe(
				'Next page: paging.nextToken of the page before. Leave the filter as it was.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"Filter, such as event.id eq '7e8a9c45-2f1b-4d3e-9a67-8b5c4f2e1a90' AND (paymentType eq 'Online Charge' OR paymentType eq 'Online Refund'). Fields: id, processorTransactionId, attendee.id, event.id, success, paymentType, created, lastModified.",
			),
	}),
	'transactions.get': z.strictObject({
		transactionId: segment.describe('Unique ID of a Transaction.'),
	}),
	'account.getUsage': z.strictObject({
		before: z
			.string()
			.optional()
			.describe('Only what was made or changed up to this time.'),
		after: z
			.string()
			.optional()
			.describe('Only what was made or changed from this time on.'),
	}),
	'account.getUsageTier': z.strictObject({}),
};

export const cventEndpointOutputSchemas = {
	'events.listAdmissionItems': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(existingAdmissionItemReply),
	}),
	'appointments.listAttendees': z.looseObject({
		paging: pagingJsonReply.nullish(),
		data: z.array(appointmentAttendeeReply),
	}),
	'appointments.listEvents': z.looseObject({
		paging: pagingJsonReply.nullish(),
		data: z.array(appointmentEventReply),
	}),
	'appointments.listAvailableTimes': z.looseObject({
		paging: pagingJsonReply.nullish(),
		data: z.array(availableTimeJsonReply),
	}),
	'appointments.listTypes': z.looseObject({
		paging: pagingJsonReply.nullish(),
		data: z.array(appointmentTypeJsonReply),
	}),
	'appointments.create': z.looseObject({
		id: text,
		code: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		status: text.nullish(),
		location: z.looseObject({ name: text.nullish() }).nullish(),
		type: z.looseObject({ name: text.nullish() }).nullish(),
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		appointmentEvent: uuidJsonReply.nullish(),
		participants: z.array(appointmentParticipantJsonReply).nullish(),
		autoAcceptAttendees: flag.nullish(),
		enforceScheduleRules: flag.nullish(),
		modified: text.nullish(),
		deleted: flag.nullish(),
		questions: z.array(customFieldJsonReply).nullish(),
	}),
	'appointments.update': z.looseObject({
		id: text,
		code: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		status: text.nullish(),
		location: z.looseObject({ name: text.nullish() }).nullish(),
		type: z.looseObject({ name: text.nullish() }).nullish(),
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		appointmentEvent: uuidJsonReply.nullish(),
		participants: z.array(appointmentParticipantJsonReply).nullish(),
		autoAcceptAttendees: flag.nullish(),
		enforceScheduleRules: flag.nullish(),
		modified: text.nullish(),
		deleted: flag.nullish(),
		questions: z.array(customFieldJsonReply).nullish(),
	}),
	'appointments.cancel': z.null(),
	'appointments.listLocations': z.looseObject({
		paging: pagingJsonReply.nullish(),
		data: z.array(locationJsonReply),
	}),
	'appointments.list': z.looseObject({
		paging: pagingJsonReply.nullish(),
		data: z.array(code0Reply),
	}),
	'appointments.get': z.looseObject({
		id: text,
		code: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		status: text.nullish(),
		location: z.looseObject({ name: text.nullish() }).nullish(),
		type: z.looseObject({ name: text.nullish() }).nullish(),
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		appointmentEvent: uuidJsonReply.nullish(),
		participants: z.array(appointmentParticipantJsonReply).nullish(),
		autoAcceptAttendees: flag.nullish(),
		enforceScheduleRules: flag.nullish(),
		modified: text.nullish(),
		deleted: flag.nullish(),
		questions: z.array(customFieldJsonReply).nullish(),
	}),
	'attendees.listDurations': z.looseObject({
		paging: pagingJsonReply.nullish(),
		data: z.array(existingDurationReply),
	}),
	'attendees.listEngagement': z.looseObject({
		paging: pagingJsonReply.nullish(),
		data: z.array(attendeeInsightsReply),
	}),
	'attendees.getEngagement': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		event: eventJsonReply.nullish(),
		default: flag.nullish(),
	}),
	'attendees.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(attendeeReply),
	}),
	'attendees.add': z.array(attendeeInvitesBulkResponseItemReply),
	'attendees.listActivities': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(attendeeActivityReply),
	}),
	'attendees.addActivity': z.looseObject({
		id: text.nullish(),
		attendee: uuidReply.nullish(),
		event: eventActivityDetailReply.nullish(),
		time: text.nullish(),
		created: text.nullish(),
		name: text.nullish(),
		type: text.nullish(),
		data: externalActivitiesAdditionalFieldsReply,
	}),
	'attendees.listActivityTypes': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(externalActivityMetadataReply),
	}),
	'attendees.get': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		id: text,
		event: z.looseObject({ id: text.nullish() }).nullish(),
		confirmationNumber: text.nullish(),
		contact: attendeeContactInfoReply.nullish(),
		checkedIn: flag.nullish(),
		checkin: text.nullish(),
		checkIn: text.nullish(),
		checkOut: text.nullish(),
		duration: count.nullish(),
		registrationPath: lookupReply.nullish(),
		invitationList: namedObjectReply.nullish(),
		webLinks: attendeeWebLinksReply.nullish(),
		registrationType: lookupReply.nullish(),
		referenceId: text.nullish(),
		externalReferences: z.array(externalReferenceReply).nullish(),
		note: text.nullish(),
		guest: flag.nullish(),
		deletedGuest: flag.nullish(),
		primaryId: text.nullish(),
		group: attendeeGroupReply.nullish(),
		administrator: uuidReply.nullish(),
		unsubscribed: flag.nullish(),
		status: text.nullish(),
		registeredAt: text.nullish(),
		registrationLastModified: text.nullish(),
		registrationCancelledAt: text.nullish(),
		invitedBy: text.nullish(),
		responseMethod: text.nullish(),
		questions: z.array(customFieldReply).nullish(),
		answers: z.array(attendeeAnswerReply).nullish(),
		admissionItem: z
			.looseObject({
				id: text.nullish(),
				code: text.nullish(),
				name: text.nullish(),
			})
			.nullish(),
		visibility: text.nullish(),
		bio: text.nullish(),
		showPopupNotification: flag.nullish(),
		websiteUrl: text.nullish(),
		allowPushNotifications: flag.nullish(),
		allowAppointmentPushNotifications: flag.nullish(),
		testRecord: flag.nullish(),
		attendeeLastModified: text.nullish(),
		appointmentGroups: z.array(appointmentGroupReply).nullish(),
		credit: count.nullish(),
	}),
	'attendees.update': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		id: text,
		event: z.looseObject({ id: text.nullish() }).nullish(),
		confirmationNumber: text.nullish(),
		contact: attendeeContactInfoReply.nullish(),
		checkedIn: flag.nullish(),
		checkin: text.nullish(),
		checkIn: text.nullish(),
		checkOut: text.nullish(),
		duration: count.nullish(),
		registrationPath: lookupReply.nullish(),
		invitationList: namedObjectReply.nullish(),
		webLinks: attendeeWebLinksReply.nullish(),
		registrationType: lookupReply.nullish(),
		referenceId: text.nullish(),
		externalReferences: z.array(externalReferenceReply).nullish(),
		note: text.nullish(),
		guest: flag.nullish(),
		deletedGuest: flag.nullish(),
		primaryId: text.nullish(),
		group: attendeeGroupReply.nullish(),
		administrator: uuidReply.nullish(),
		unsubscribed: flag.nullish(),
		status: text.nullish(),
		registeredAt: text.nullish(),
		registrationLastModified: text.nullish(),
		registrationCancelledAt: text.nullish(),
		invitedBy: text.nullish(),
		responseMethod: text.nullish(),
		questions: z.array(customFieldReply).nullish(),
		answers: z.array(attendeeAnswerReply).nullish(),
		admissionItem: z
			.looseObject({
				id: text.nullish(),
				code: text.nullish(),
				name: text.nullish(),
			})
			.nullish(),
		visibility: text.nullish(),
		bio: text.nullish(),
		showPopupNotification: flag.nullish(),
		websiteUrl: text.nullish(),
		allowPushNotifications: flag.nullish(),
		allowAppointmentPushNotifications: flag.nullish(),
		testRecord: flag.nullish(),
		attendeeLastModified: text.nullish(),
		appointmentGroups: z.array(appointmentGroupReply).nullish(),
		credit: count.nullish(),
	}),
	'attendees.setEmailSubscription': z.looseObject({
		attendee: z.looseObject({ id: text.nullish() }),
		unsubscribed: flag,
	}),
	'attendees.setInternalAnswer': z.looseObject({
		question: z
			.looseObject({ id: text.nullish(), code: text.nullish() })
			.nullish(),
		value: z.array(text),
	}),
	'attendees.listOptionalItems': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(
			z.union([optionalItemReply, quantityItemReply, donationItemReply]),
		),
	}),
	'segments.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(audienceSegmentResponseReply),
	}),
	'segments.create': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		event: event3Reply.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		id: text,
		creationType: text.nullish(),
		deleted: flag.nullish(),
	}),
	'segments.get': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		event: event3Reply.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		id: text,
		creationType: text.nullish(),
		deleted: flag.nullish(),
	}),
	'segments.update': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		event: event3Reply.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		id: text,
		creationType: text.nullish(),
		deleted: flag.nullish(),
	}),
	'segments.delete': z.null(),
	'segments.listAttendees': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(segmentAttendeeReply),
	}),
	'segments.addAttendee': z.null(),
	'segments.removeAttendee': z.null(),
	'emails.listBounces': z.looseObject({
		paging: pagingNoTotalCountJsonReply.nullish(),
		data: z.array(bounceDetailsJsonReply),
	}),
	'budgets.listVendors': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(budgetVendorResponseReply),
	}),
	'contactGroups.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(contactGroupReply),
	}),
	'contactGroups.create': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		id: text,
		name: text.nullish(),
		shortDescription: text.nullish(),
		description: text.nullish(),
		type: text.nullish(),
		note: text.nullish(),
		distributionListInfo: distributionListInfoReply.nullish(),
	}),
	'contactGroups.get': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		id: text,
		name: text.nullish(),
		shortDescription: text.nullish(),
		description: text.nullish(),
		type: text.nullish(),
		note: text.nullish(),
		distributionListInfo: distributionListInfoReply.nullish(),
	}),
	'contactGroups.delete': z.null(),
	'contactGroups.listContacts': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(idOnlyReply),
	}),
	'contactGroups.addContact': z.null(),
	'contactGroups.removeContact': z.null(),
	'contacts.listTypes': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(contactTypeReply),
	}),
	'contacts.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(contactReply),
	}),
	'contacts.create': z.array(contactBulkResponseItemReply),
	'contacts.getObfuscationStatus': z.looseObject({
		status: text,
		obfuscateId: text.nullish(),
		contact: contactIdReply.nullish(),
	}),
	'contacts.getHistory': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(contactHistoryReply),
	}),
	'contacts.get': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		middleName: text.nullish(),
		nickname: text.nullish(),
		email: text.nullish(),
		ccEmail: text.nullish(),
		gender: text.nullish(),
		company: text.nullish(),
		designation: text.nullish(),
		title: text.nullish(),
		type: attendeeContactTypeReply.nullish(),
		membership: contactMembershipReply.nullish(),
		primaryAddressType: text.nullish(),
		homeAddress: addressReply.nullish(),
		homePhone: text.nullish(),
		homeFax: text.nullish(),
		workAddress: addressReply.nullish(),
		workPhone: text.nullish(),
		workFax: text.nullish(),
		customFields: z.array(customFieldReply2).nullish(),
		sourceId: text.nullish(),
		mobilePhone: text.nullish(),
		compliance: z.array(complianceReply).nullish(),
		prefix: text.nullish(),
		pager: text.nullish(),
		deleted: flag.nullish(),
		purged: flag.nullish(),
		optOut: contactOptOutReply.nullish(),
		npi: text.nullish(),
		_links: contactLinksReply.nullish(),
		dateOfBirth: text.nullish(),
		passportNumber: text.nullish(),
		passport: passportReply.nullish(),
		socialSecurityNumber: text.nullish(),
		nationalIdentificationNumber: text.nullish(),
		headline: text.nullish(),
		personalWebsite: text.nullish(),
		biography: text.nullish(),
		pronouns: text.nullish(),
		id: text,
		parentId: text.nullish(),
		event: z.looseObject({ id: text.nullish() }).nullish(),
	}),
	'contacts.update': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		middleName: text.nullish(),
		nickname: text.nullish(),
		email: text.nullish(),
		ccEmail: text.nullish(),
		gender: text.nullish(),
		company: text.nullish(),
		designation: text.nullish(),
		title: text.nullish(),
		type: attendeeContactTypeReply.nullish(),
		membership: contactMembershipReply.nullish(),
		primaryAddressType: text.nullish(),
		homeAddress: addressReply.nullish(),
		homePhone: text.nullish(),
		homeFax: text.nullish(),
		workAddress: addressReply.nullish(),
		workPhone: text.nullish(),
		workFax: text.nullish(),
		customFields: z.array(customFieldReply2).nullish(),
		sourceId: text.nullish(),
		mobilePhone: text.nullish(),
		compliance: z.array(complianceReply).nullish(),
		prefix: text.nullish(),
		pager: text.nullish(),
		deleted: flag.nullish(),
		purged: flag.nullish(),
		optOut: contactOptOutReply.nullish(),
		npi: text.nullish(),
		_links: contactLinksReply.nullish(),
		dateOfBirth: text.nullish(),
		passportNumber: text.nullish(),
		passport: passportReply.nullish(),
		socialSecurityNumber: text.nullish(),
		nationalIdentificationNumber: text.nullish(),
		headline: text.nullish(),
		personalWebsite: text.nullish(),
		biography: text.nullish(),
		pronouns: text.nullish(),
		id: text,
		parentId: text.nullish(),
		event: z.looseObject({ id: text.nullish() }).nullish(),
	}),
	'contacts.setOptOut': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		middleName: text.nullish(),
		nickname: text.nullish(),
		email: text.nullish(),
		ccEmail: text.nullish(),
		gender: text.nullish(),
		company: text.nullish(),
		designation: text.nullish(),
		title: text.nullish(),
		type: attendeeContactTypeReply.nullish(),
		membership: contactMembershipReply.nullish(),
		primaryAddressType: text.nullish(),
		homeAddress: addressReply.nullish(),
		homePhone: text.nullish(),
		homeFax: text.nullish(),
		workAddress: addressReply.nullish(),
		workPhone: text.nullish(),
		workFax: text.nullish(),
		customFields: z.array(customFieldReply2).nullish(),
		sourceId: text.nullish(),
		mobilePhone: text.nullish(),
		compliance: z.array(complianceReply).nullish(),
		prefix: text.nullish(),
		pager: text.nullish(),
		deleted: flag.nullish(),
		purged: flag.nullish(),
		optOut: contactOptOutReply.nullish(),
		npi: text.nullish(),
		_links: contactLinksReply.nullish(),
		dateOfBirth: text.nullish(),
		passportNumber: text.nullish(),
		passport: passportReply.nullish(),
		socialSecurityNumber: text.nullish(),
		nationalIdentificationNumber: text.nullish(),
		headline: text.nullish(),
		personalWebsite: text.nullish(),
		biography: text.nullish(),
		pronouns: text.nullish(),
		id: text,
		parentId: text.nullish(),
		event: z.looseObject({ id: text.nullish() }).nullish(),
	}),
	'contacts.delete': z.null(),
	'contacts.setCustomField': z.looseObject({
		id: text,
		name: text.nullish(),
		value: z.array(text).nullish(),
		order: count.nullish(),
		type: text.nullish(),
	}),
	'contacts.merge': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		middleName: text.nullish(),
		nickname: text.nullish(),
		email: text.nullish(),
		ccEmail: text.nullish(),
		gender: text.nullish(),
		company: text.nullish(),
		designation: text.nullish(),
		title: text.nullish(),
		type: attendeeContactTypeReply.nullish(),
		membership: contactMembershipReply.nullish(),
		primaryAddressType: text.nullish(),
		homeAddress: addressReply.nullish(),
		homePhone: text.nullish(),
		homeFax: text.nullish(),
		workAddress: addressReply.nullish(),
		workPhone: text.nullish(),
		workFax: text.nullish(),
		customFields: z.array(customFieldReply2).nullish(),
		sourceId: text.nullish(),
		mobilePhone: text.nullish(),
		compliance: z.array(complianceReply).nullish(),
		prefix: text.nullish(),
		pager: text.nullish(),
		deleted: flag.nullish(),
		purged: flag.nullish(),
		optOut: contactOptOutReply.nullish(),
		npi: text.nullish(),
		_links: contactLinksReply.nullish(),
		dateOfBirth: text.nullish(),
		passportNumber: text.nullish(),
		passport: passportReply.nullish(),
		socialSecurityNumber: text.nullish(),
		nationalIdentificationNumber: text.nullish(),
		headline: text.nullish(),
		personalWebsite: text.nullish(),
		biography: text.nullish(),
		pronouns: text.nullish(),
		id: text,
		parentId: text.nullish(),
		event: z.looseObject({ id: text.nullish() }).nullish(),
	}),
	'contacts.obfuscate': z.looseObject({
		status: text.nullish(),
		obfuscateId: text,
		contact: contactIdReply.nullish(),
	}),
	'contacts.listRelated': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(idOnlyReply),
	}),
	'contacts.addRelated': z.null(),
	'contacts.removeRelated': z.null(),
	'customFields.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(existingCustomFieldReply),
	}),
	'customFields.get': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		category: text.nullish(),
		name: text.nullish(),
		code: text.nullish(),
		required: flag.nullish(),
		type: text.nullish(),
		details: z
			.union([
				openEndedOneLineReply,
				openEndedDateTime1Reply,
				openEndedCommentBoxReply,
				choices1Reply,
			])
			.nullish(),
		order: count.nullish(),
		helpText: text.nullish(),
		displayInDataTag: text.nullish(),
		defaultTagText: text.nullish(),
		consentField: flag.nullish(),
		active: flag.nullish(),
		displayInEventCreationWizard: flag.nullish(),
		pageVisibility: pageVisibilityReply.nullish(),
		id: text,
	}),
	'emails.list': z.looseObject({
		paging: pagingJsonReply.nullish(),
		data: z.array(emailHistoryJsonReply),
	}),
	'events.listQuestions': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(eventQuestionReply),
	}),
	'events.listQuestionChoices': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(choice3Reply),
	}),
	'eventRoles.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(eventRoleAssignmentReply),
	}),
	'eventRoles.assign': z.looseObject({
		id: text,
		event: z.looseObject({ id: text.nullish() }).nullish(),
		user: z.looseObject({ id: text.nullish(), type: text.nullish() }).nullish(),
		eventRole: eventRoleReply.nullish(),
		assigned: text.nullish(),
		assignedBy: text.nullish(),
	}),
	'eventRoles.unassign': z.null(),
	'events.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(event1Reply),
	}),
	'events.create': z.looseObject({ id: text, status: text.nullish() }),
	'events.getCreationStatus': z.looseObject({
		id: text,
		status: text.nullish(),
		event: z.looseObject({ id: text.nullish() }).nullish(),
	}),
	'events.getCopyStatus': z.looseObject({
		id: text,
		status: text.nullish(),
		event: z.looseObject({ id: text.nullish() }).nullish(),
	}),
	'emails.send': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		requestId: text,
		status: text.nullish(),
		description: text.nullish(),
		event: eventJson1Reply.nullish(),
		email: emailJsonReply.nullish(),
		resendToPreviousRecipients: flag.nullish(),
		attendeeResponses: z.array(attendeeResponseJsonReply).nullish(),
	}),
	'emails.getSendStatus': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		requestId: text.nullish(),
		status: text,
		description: text.nullish(),
		event: eventJson1Reply.nullish(),
		email: emailJsonReply.nullish(),
		resendToPreviousRecipients: flag.nullish(),
		attendeeResponses: z.array(attendeeResponseJsonReply).nullish(),
	}),
	'events.get': z.looseObject({
		id: text,
		title: text.nullish(),
		code: text.nullish(),
		virtual: flag.nullish(),
		format: text.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		closeAfter: text.nullish(),
		archiveAfter: text.nullish(),
		launchAfter: text.nullish(),
		timezone: text.nullish(),
		venues: z.array(venue1Reply).nullish(),
		showVenueLocation: flag.nullish(),
		showPointOfContact: flag.nullish(),
		phone: text.nullish(),
		note: text.nullish(),
		defaultLocale: text.nullish(),
		languages: z.array(text).nullish(),
		currency: text.nullish(),
		registrationSecurityLevel: text.nullish(),
		status: text.nullish(),
		eventStatus: text.nullish(),
		planningStatus: text.nullish(),
		testMode: flag.nullish(),
		capacity: count.nullish(),
		planners: z.array(planner1Reply).nullish(),
		stakeholders: z.array(stakeholderReply).nullish(),
		customFields: z.array(customFieldReply2).nullish(),
		category: lookupReply.nullish(),
		type: text.nullish(),
		image: eventImageReply.nullish(),
		_links: eventLinksReply.nullish(),
		created: text.nullish(),
		lastModified: text.nullish(),
		meetingRequestId: text.nullish(),
		createdBy: text.nullish(),
		lastModifiedBy: text.nullish(),
	}),
	'events.update': z.looseObject({
		id: text,
		title: text.nullish(),
		code: text.nullish(),
		virtual: flag.nullish(),
		format: text.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		closeAfter: text.nullish(),
		archiveAfter: text.nullish(),
		launchAfter: text.nullish(),
		timezone: text.nullish(),
		venues: z.array(venue1Reply).nullish(),
		showVenueLocation: flag.nullish(),
		showPointOfContact: flag.nullish(),
		phone: text.nullish(),
		note: text.nullish(),
		defaultLocale: text.nullish(),
		languages: z.array(text).nullish(),
		currency: text.nullish(),
		registrationSecurityLevel: text.nullish(),
		status: text.nullish(),
		eventStatus: text.nullish(),
		planningStatus: text.nullish(),
		testMode: flag.nullish(),
		capacity: count.nullish(),
		planners: z.array(planner1Reply).nullish(),
		stakeholders: z.array(stakeholderReply).nullish(),
		customFields: z.array(customFieldReply2).nullish(),
		category: lookupReply.nullish(),
		type: text.nullish(),
		image: eventImageReply.nullish(),
		_links: eventLinksReply.nullish(),
		created: text.nullish(),
		lastModified: text.nullish(),
		meetingRequestId: text.nullish(),
		createdBy: text.nullish(),
		lastModifiedBy: text.nullish(),
	}),
	'budgets.listItems': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(budgetItemListResponseReply),
	}),
	'budgets.createItem': z.looseObject({
		event: z.looseObject({ id: text.nullish() }).nullish(),
		id: text,
		costType: text.nullish(),
		name: text.nullish(),
		code: text.nullish(),
		category: budgetCategoryReply.nullish(),
		subCategory: budgetSubCategoryReply.nullish(),
		status: text.nullish(),
		vendor: budgetVendorReply.nullish(),
		rfp: budgetRfpReply.nullish(),
		date: text.nullish(),
		lastModifiedDate: text.nullish(),
		generalLedger: generalLedger1Reply.nullish(),
		costAvoidance: budgetCostAvoidanceReply.nullish(),
		costIncludesTaxGratuity: flag.nullish(),
		calculateTaxOnGratuity: flag.nullish(),
		gratuityType: text.nullish(),
		internalNote: text.nullish(),
		currency: text.nullish(),
		conversionRateLocked: flag.nullish(),
		conversionRate: count.nullish(),
		costDetail: z.array(budgetCostDetail1Reply).nullish(),
		savings: z.array(budgetSavingsReply).nullish(),
		associatedRegistrants: z.array(budgetAssociatedRegistrantReply).nullish(),
		associatedSession: text.nullish(),
		budgetVersion: budgetVersionReply.nullish(),
		customFields: z.array(budgetItemCustomFieldReply).nullish(),
	}),
	'budgets.updateItem': z.looseObject({
		event: z.looseObject({ id: text.nullish() }).nullish(),
		id: text,
		costType: text.nullish(),
		name: text.nullish(),
		code: text.nullish(),
		category: budgetCategoryReply.nullish(),
		subCategory: budgetSubCategoryReply.nullish(),
		status: text.nullish(),
		vendor: budgetVendorReply.nullish(),
		rfp: budgetRfpReply.nullish(),
		date: text.nullish(),
		lastModifiedDate: text.nullish(),
		generalLedger: generalLedger1Reply.nullish(),
		costAvoidance: budgetCostAvoidanceReply.nullish(),
		costIncludesTaxGratuity: flag.nullish(),
		calculateTaxOnGratuity: flag.nullish(),
		gratuityType: text.nullish(),
		internalNote: text.nullish(),
		currency: text.nullish(),
		conversionRateLocked: flag.nullish(),
		conversionRate: count.nullish(),
		costDetail: z.array(budgetCostDetail1Reply).nullish(),
		savings: z.array(budgetSavingsReply).nullish(),
		associatedRegistrants: z.array(budgetAssociatedRegistrantReply).nullish(),
		associatedSession: text.nullish(),
		budgetVersion: budgetVersionReply.nullish(),
		customFields: z.array(budgetItemCustomFieldReply).nullish(),
	}),
	'budgets.listTotals': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(eventBudgetTotalsReply),
	}),
	'events.checkIn': z.array(attendeeInvitesBulkResponseItem1Reply),
	'events.undoCheckIn': z.null(),
	'events.copy': z.looseObject({ id: text, status: text.nullish() }),
	'events.setCustomField': z.looseObject({
		id: text,
		name: text.nullish(),
		value: z.array(text).nullish(),
		order: count.nullish(),
		type: text.nullish(),
	}),
	'discounts.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(
			z.union([existingDiscountCodeReply, existingVolumeDiscountReply]),
		),
	}),
	'discounts.create': z.union([
		createUpdateDiscountCodeResponseReply,
		existingVolumeDiscountReply,
	]),
	'discounts.listAgendaItems': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(agendaItem2Reply),
	}),
	'discounts.update': z.union([
		createUpdateDiscountCodeResponseReply,
		existingVolumeDiscountReply,
	]),
	'discounts.linkAgendaItem': z.null(),
	'discounts.unlinkAgendaItem': z.null(),
	'events.listDonationItems': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(donationItem1Reply),
	}),
	'emails.listForEvent': z.looseObject({
		paging: pagingJson1Reply.nullish(),
		data: z.array(eventEmailJsonReply),
	}),
	'travel.listFlights': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(airActualDetailReply),
	}),
	'travel.listAirRequests': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(airReservationDetailReply),
	}),
	'travel.listHotelRequests': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(hotelReservationDetailReply),
	}),
	'exhibitors.listCategories': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(exhibitorCategoryResponseReply),
	}),
	'exhibitors.assignCategory': z.null(),
	'exhibitors.removeCategory': z.null(),
	'exhibitors.listQuestions': z.looseObject({
		data: z.array(existingExhibitorQuestionReply),
	}),
	'exhibitors.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(exhibitorResponseReply),
	}),
	'exhibitors.create': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		event: event5Reply.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		code: text.nullish(),
		sourceId: text.nullish(),
		location: text.nullish(),
		address: address5Reply.nullish(),
		email: text.nullish(),
		mobilePhone: text.nullish(),
		workPhone: text.nullish(),
		otherPhone: text.nullish(),
		website: text.nullish(),
		contactLinks: contactLinks1Reply.nullish(),
		deleted: flag.nullish(),
		hidden: flag.nullish(),
		eventSponsor: flag.nullish(),
		featured: flag.nullish(),
		sponsorOnlyExhibitor: flag.nullish(),
		hiddenFromRegistration: flag.nullish(),
		sponsorshipLevel: sponsorshipLevelReply.nullish(),
		id: text,
		profileLogoId: text.nullish(),
		profileLogoUrl: text.nullish(),
		bannerId: text.nullish(),
		bannerUrl: text.nullish(),
		approvalStatus: text.nullish(),
	}),
	'exhibitors.get': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		event: event5Reply.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		code: text.nullish(),
		sourceId: text.nullish(),
		location: text.nullish(),
		address: address5Reply.nullish(),
		email: text.nullish(),
		mobilePhone: text.nullish(),
		workPhone: text.nullish(),
		otherPhone: text.nullish(),
		website: text.nullish(),
		contactLinks: contactLinks1Reply.nullish(),
		deleted: flag.nullish(),
		hidden: flag.nullish(),
		eventSponsor: flag.nullish(),
		featured: flag.nullish(),
		sponsorOnlyExhibitor: flag.nullish(),
		hiddenFromRegistration: flag.nullish(),
		sponsorshipLevel: sponsorshipLevelReply.nullish(),
		id: text,
		profileLogoId: text.nullish(),
		profileLogoUrl: text.nullish(),
		bannerId: text.nullish(),
		bannerUrl: text.nullish(),
		approvalStatus: text.nullish(),
	}),
	'exhibitors.update': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		event: event5Reply.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		code: text.nullish(),
		sourceId: text.nullish(),
		location: text.nullish(),
		address: address5Reply.nullish(),
		email: text.nullish(),
		mobilePhone: text.nullish(),
		workPhone: text.nullish(),
		otherPhone: text.nullish(),
		website: text.nullish(),
		contactLinks: contactLinks1Reply.nullish(),
		deleted: flag.nullish(),
		hidden: flag.nullish(),
		eventSponsor: flag.nullish(),
		featured: flag.nullish(),
		sponsorOnlyExhibitor: flag.nullish(),
		hiddenFromRegistration: flag.nullish(),
		sponsorshipLevel: sponsorshipLevelReply.nullish(),
		id: text,
		profileLogoId: text.nullish(),
		profileLogoUrl: text.nullish(),
		bannerId: text.nullish(),
		bannerUrl: text.nullish(),
		approvalStatus: text.nullish(),
	}),
	'exhibitors.delete': z.null(),
	'exhibitors.listAdmins': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(exhibitorAdminResponseReply),
	}),
	'exhibitors.addAdmin': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		exhibitor: exhibitorReply.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		email: text.nullish(),
		id: text,
	}),
	'exhibitors.listBoothStaff': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(boothStaffResponseReply),
	}),
	'exhibitors.addBoothStaff': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		attendee: attendee2Reply.nullish(),
		event: event5Reply.nullish(),
		exhibitor: exhibitorReply.nullish(),
		id: text,
	}),
	'exhibitors.removeBoothStaff': z.null(),
	'exhibitors.listAnswers': z.looseObject({
		data: z.array(existingExhibitorAnswerReply),
	}),
	'events.listFeatures': z.looseObject({
		paging: pagingJsonReply.nullish(),
		data: z.array(eventFeatureJsonReply),
	}),
	'events.setFeature': z.looseObject({
		type: text,
		enabled: flag,
		locked: flag.nullish(),
		lockedReason: text.nullish(),
		enabledTier: text.nullish(),
		availableTiers: z.array(featureTierJsonReply).nullish(),
		config: z
			.looseObject({ pricing: pricingConfigJsonReply.nullish() })
			.nullish(),
		weblink: text.nullish(),
	}),
	'events.launchFeature': z.null(),
	'events.listFeeItems': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(feeItemReply),
	}),
	'events.listInvitationLists': z.looseObject({
		paging: pagingJson1Reply.nullish(),
		data: z.array(invitationListJsonReply),
	}),
	'events.listMembershipItems': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(z.union([anniversaryReply, calendarReply])),
	}),
	'orders.listForEvent': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(orderDetailReply),
	}),
	'orders.listItemsForEvent': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(orderItemResponseReply),
	}),
	'events.listPlanningDocuments': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(planningDocumentReply),
	}),
	'events.listQuantityItems': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(quantityItemReply2),
	}),
	'events.listRegistrationPaths': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(existingRegistrationPathReply),
	}),
	'events.listRegistrationTypes': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(existingRegistrationTypeWithAssociatedRegPathReply),
	}),
	'events.updateRegistrationType': z.looseObject({
		name: text.nullish(),
		code: text.nullish(),
		description: text.nullish(),
		virtual: flag.nullish(),
		openForRegistration: flag.nullish(),
		automaticOpenDate: text.nullish(),
		automaticEndDate: text.nullish(),
		event: z.looseObject({ id: text.nullish() }).nullish(),
		id: text,
		capacity: capacity1Reply.nullish(),
	}),
	'seating.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(existingSeatingReply),
	}),
	'seating.listAssignments': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(tableAssignmentReply),
	}),
	'seating.listTables': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(existingTableWithSeatsReply),
	}),
	'sessions.listLocations': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(sessionLocationReply),
	}),
	'sessions.addLocation': z.looseObject({
		id: text,
		code: text.nullish(),
		name: text.nullish(),
	}),
	'exhibitors.listSponsorshipLevels': z.looseObject({
		data: z.array(existingSponsorshipLevelReply),
	}),
	'surveys.listForEvent': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(eventSurveyReply),
	}),
	'surveys.listEventQuestions': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(eventSurveyQuestionReply),
	}),
	'surveys.listEventRespondents': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(eventSurveyRespondentReply),
	}),
	'surveys.listEventResponses': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(eventSurveyResponseReply),
	}),
	'events.listTaxes': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(taxReply),
	}),
	'transactions.listForEvent': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(transactionDetailResponseReply),
	}),
	'transactions.recordOffline': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		id: text,
		event: eventReply.nullish(),
		attendee: attendeeReply2.nullish(),
		orders: z.array(orderReply).nullish(),
		journalNumber: text.nullish(),
		paymentType: text.nullish(),
		paymentMethod: text.nullish(),
		success: flag.nullish(),
		date: text.nullish(),
		batchNumber: text.nullish(),
		referenceNumber: text.nullish(),
		amount: count.nullish(),
		currency: text.nullish(),
		paymentNote: text.nullish(),
		transactionItems: z.array(transactionItemCreateReply).nullish(),
	}),
	'transactions.listItemsForEvent': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(transactionItemResponseReply),
	}),
	'events.listUserGroups': z.looseObject({
		data: z.array(userGroupReply),
		paging: pagingReply.nullish(),
	}),
	'events.addUserGroup': z.null(),
	'events.removeUserGroup': z.null(),
	'events.listVouchers': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(voucherReply),
	}),
	'events.listVoucherAttendees': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(attendee3Reply),
	}),
	'events.listWeblinks': z.looseObject({
		paging: z
			.looseObject({
				limit: count.nullish(),
				previousToken: text.nullish(),
				nextToken: text.nullish(),
				currentToken: text.nullish(),
				totalCount: count.nullish(),
				_links: paginationLinksJsonReply.nullish(),
			})
			.nullish(),
		data: z.array(eventWeblinkJsonReply),
	}),
	'exhibitors.listLeads': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(leadReply),
	}),
	'meetingRequests.listForms': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(meetingRequestFormReply),
	}),
	'meetingRequests.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(meetingRequestReply),
	}),
	'meetingRequests.get': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		id: text,
		name: text.nullish(),
		status: text.nullish(),
		statusNote: text.nullish(),
		meetingRequestForm: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		questions: z.array(meetingRequestQuestionReply).nullish(),
		event: z.looseObject({ id: text.nullish() }).nullish(),
		sourceId: text.nullish(),
		code: text.nullish(),
		archiveDate: text.nullish(),
	}),
	'orders.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(orderDetailReply),
	}),
	'orders.get': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		id: text,
		event: eventReply.nullish(),
		attendee: attendeeReply2.nullish(),
		number: text.nullish(),
		cancelled: flag.nullish(),
		type: text.nullish(),
		invoiceNumber: text.nullish(),
		amountOrdered: count.nullish(),
		amountPaid: count.nullish(),
		amountDue: count.nullish(),
		discounts: z.array(discountDetailReply).nullish(),
		paymentMethod: text.nullish(),
		referenceNumber: text.nullish(),
		deleted: flag.nullish(),
	}),
	'orders.listItems': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(orderItemResponseReply),
	}),
	'orders.updateQuantityItem': z.looseObject({
		id: text,
		attendee: z.looseObject({ id: text.nullish() }).nullish(),
		updatedQuantity: count.nullish(),
		sendEmail: flag.nullish(),
	}),
	'sessions.listCategories': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(sessionCategoryReply),
	}),
	'sessions.createCategory': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
	}),
	'sessions.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(sessionReply),
	}),
	'sessions.create': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		id: text,
		virtual: flag.nullish(),
		event: uuidReply.nullish(),
		title: text.nullish(),
		code: text.nullish(),
		category: namedObjectReply.nullish(),
		type: z
			.looseObject({
				id: text.nullish(),
				code: text.nullish(),
				name: text.nullish(),
			})
			.nullish(),
		location: location1Reply.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		status: text.nullish(),
		automaticallyOpensOn: text.nullish(),
		automaticallyClosesOn: text.nullish(),
		enableWaitlist: flag.nullish(),
		waitlistCapacity: count.nullish(),
		enableWaitlistVirtual: flag.nullish(),
		capacity: count.nullish(),
		capacityUnlimited: flag.nullish(),
		capacityVirtual: count.nullish(),
		virtualCapacityUnlimited: flag.nullish(),
		waitlistCapacityVirtual: count.nullish(),
		timezone: text.nullish(),
		displayOnAgenda: flag.nullish(),
		featured: flag.nullish(),
		group: z.looseObject({ id: text.nullish() }).nullish(),
		admissionItems: z.array(text).nullish(),
		openForRegistration: flag.nullish(),
		openForAttendeeHub: flag.nullish(),
		registrationTypes: z.array(text).nullish(),
		presentationType: text.nullish(),
		dataTagCode: text.nullish(),
		customFields: z.array(customFieldReply2).nullish(),
		segments: z.array(text).nullish(),
		order: count.nullish(),
		includedSession: flag.nullish(),
		relevance: count.nullish(),
	}),
	'sessions.listAttendance': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(sessionsAttendanceReply),
	}),
	'sessions.listRegistrants': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(sessionsEnrollmentReply),
	}),
	'sessions.get': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		id: text,
		virtual: flag.nullish(),
		event: uuidReply.nullish(),
		title: text.nullish(),
		code: text.nullish(),
		category: namedObjectReply.nullish(),
		type: z
			.looseObject({
				id: text.nullish(),
				code: text.nullish(),
				name: text.nullish(),
			})
			.nullish(),
		location: location1Reply.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		status: text.nullish(),
		automaticallyOpensOn: text.nullish(),
		automaticallyClosesOn: text.nullish(),
		enableWaitlist: flag.nullish(),
		waitlistCapacity: count.nullish(),
		enableWaitlistVirtual: flag.nullish(),
		capacity: count.nullish(),
		capacityUnlimited: flag.nullish(),
		capacityVirtual: count.nullish(),
		virtualCapacityUnlimited: flag.nullish(),
		waitlistCapacityVirtual: count.nullish(),
		timezone: text.nullish(),
		displayOnAgenda: flag.nullish(),
		featured: flag.nullish(),
		group: z.looseObject({ id: text.nullish() }).nullish(),
		admissionItems: z.array(text).nullish(),
		openForRegistration: flag.nullish(),
		openForAttendeeHub: flag.nullish(),
		registrationTypes: z.array(text).nullish(),
		presentationType: text.nullish(),
		dataTagCode: text.nullish(),
		customFields: z.array(customFieldReply2).nullish(),
		segments: z.array(text).nullish(),
		order: count.nullish(),
		includedSession: flag.nullish(),
		relevance: count.nullish(),
	}),
	'sessions.update': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		id: text,
		virtual: flag.nullish(),
		event: uuidReply.nullish(),
		title: text.nullish(),
		code: text.nullish(),
		category: namedObjectReply.nullish(),
		type: z
			.looseObject({
				id: text.nullish(),
				code: text.nullish(),
				name: text.nullish(),
			})
			.nullish(),
		location: location1Reply.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		status: text.nullish(),
		automaticallyOpensOn: text.nullish(),
		automaticallyClosesOn: text.nullish(),
		enableWaitlist: flag.nullish(),
		waitlistCapacity: count.nullish(),
		enableWaitlistVirtual: flag.nullish(),
		capacity: count.nullish(),
		capacityUnlimited: flag.nullish(),
		capacityVirtual: count.nullish(),
		virtualCapacityUnlimited: flag.nullish(),
		waitlistCapacityVirtual: count.nullish(),
		timezone: text.nullish(),
		displayOnAgenda: flag.nullish(),
		featured: flag.nullish(),
		group: z.looseObject({ id: text.nullish() }).nullish(),
		admissionItems: z.array(text).nullish(),
		openForRegistration: flag.nullish(),
		openForAttendeeHub: flag.nullish(),
		registrationTypes: z.array(text).nullish(),
		presentationType: text.nullish(),
		dataTagCode: text.nullish(),
		customFields: z.array(customFieldReply2).nullish(),
		segments: z.array(text).nullish(),
		order: count.nullish(),
		includedSession: flag.nullish(),
		relevance: count.nullish(),
	}),
	'sessions.delete': z.null(),
	'sessions.undoCheckIn': z.null(),
	'sessions.checkIn': z.array(attendeeInvitesBulkResponseItem1Reply2),
	'sessions.updateCheckIn': z.array(attendeeInvitesBulkResponseItem1Reply2),
	'sessions.setCustomField': z.looseObject({
		id: text,
		name: text.nullish(),
		value: z.array(text).nullish(),
		order: count.nullish(),
		type: text.nullish(),
	}),
	'sessions.listDocuments': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(sessionFileReply),
	}),
	'sessions.registerAttendee': z.null(),
	'sessions.unregisterAttendee': z.null(),
	'sessions.listSpeakers': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(sessionSpeakerReply),
	}),
	'sessions.assignSpeaker': z.null(),
	'sessions.removeSpeaker': z.null(),
	'speakers.listCategories': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(existingSpeakerCategoryReply),
	}),
	'speakers.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(existingSpeakerReply),
	}),
	'speakers.create': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		event: z.looseObject({ id: text.nullish() }).nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		code: text.nullish(),
		email: text.nullish(),
		prefix: text.nullish(),
		designation: text.nullish(),
		company: text.nullish(),
		title: text.nullish(),
		category: speakerCategoryReply.nullish(),
		links: contactLinksReply.nullish(),
		visibility: flag.nullish(),
		biography: text.nullish(),
		internalNote: text.nullish(),
		featured: flag.nullish(),
		relevance: count.nullish(),
		id: text,
		order: count.nullish(),
		contact: z.looseObject({ id: text.nullish() }).nullish(),
	}),
	'speakers.update': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		event: z.looseObject({ id: text.nullish() }).nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		code: text.nullish(),
		email: text.nullish(),
		prefix: text.nullish(),
		designation: text.nullish(),
		company: text.nullish(),
		title: text.nullish(),
		category: speakerCategoryReply.nullish(),
		links: contactLinksReply.nullish(),
		visibility: flag.nullish(),
		biography: text.nullish(),
		internalNote: text.nullish(),
		featured: flag.nullish(),
		relevance: count.nullish(),
		id: text,
		order: count.nullish(),
		contact: z.looseObject({ id: text.nullish() }).nullish(),
	}),
	'speakers.delete': z.null(),
	'speakers.listSessions': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(speakerSessionReply),
	}),
	'surveys.listStandalone': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(standardSurveyReply),
	}),
	'surveys.listStandaloneResponses': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(standardSurveyResponseReply),
	}),
	'surveys.listEmailTemplates': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(standardSurveyEmailTemplateResponseReply),
	}),
	'surveys.listStandaloneQuestions': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(standardSurveyQuestionReply),
	}),
	'surveys.listStandaloneRespondents': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(standardSurveyRespondentReply),
	}),
	'surveys.sendEmail': z.looseObject({
		survey: z.looseObject({ id: text.nullish() }).nullish(),
		respondent: z.looseObject({ id: text.nullish() }),
		emailTemplate: z.looseObject({ id: text.nullish() }).nullish(),
	}),
	'surveys.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(surveyReply),
	}),
	'transactions.list': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(transactionDetailResponseReply),
	}),
	'transactions.get': z.looseObject({
		created: text.nullish(),
		createdBy: text.nullish(),
		lastModified: text.nullish(),
		lastModifiedBy: text.nullish(),
		id: text,
		processorTransactionId: text.nullish(),
		event: eventReply.nullish(),
		attendee: attendeeReply2.nullish(),
		orders: z.array(orderReply).nullish(),
		journalNumber: text.nullish(),
		paymentType: text.nullish(),
		paymentMethod: text.nullish(),
		success: flag.nullish(),
		date: text.nullish(),
		batchNumber: text.nullish(),
		referenceNumber: text.nullish(),
		amount: count.nullish(),
		currency: text.nullish(),
		paymentNote: text.nullish(),
		nameOnCreditCard: text.nullish(),
		expirationDateOfCreditCard: text.nullish(),
		billingAddress: billingAddressReply.nullish(),
	}),
	'account.getUsage': z.looseObject({
		paging: pagingReply.nullish(),
		data: z.array(usageReply),
	}),
	'account.getUsageTier': publicUsagePlanReply,
};
