import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Left open: the reference gives no fields for these.
const open = z.json();
// The API reference does not say what comes back. Nothing at all, false, 0 or a word is not taken for a finished change.
const done = z.union([
	z
		.record(z.string(), z.json())
		.refine((reply) => Object.keys(reply).length > 0, 'Nothing came back'),
	z.array(z.json()).min(1),
	z.literal(true),
]);
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** Records are numbered. A number read as text works too. A word is refused: Desk has calls for many records at the same addresses. */
const recordId = z.union([
	z.int().positive(),
	z.string().regex(/^[1-9]\d{0,14}$/, 'Give the number of the record'),
]);
const email = z.email();
const moment = z.iso.datetime({
	offset: true,
	error: 'Give a time with its zone, such as 2026-12-01T15:00:00Z',
});
// The order of a list by a hidden value would give it away.
const order = z
	.string()
	.regex(/^[a-z][\w.]*(,[a-z][\w.]*)*$/i, 'Give the name of a field')
	.refine(
		(value) => !/password|token|s3link|smtp/i.test(value),
		'This plugin does not sort by passwords or keys',
	);
/** Whether a message shows anything: a picture, or text outside of tags and comments. <https://acme.test> is a link in Markdown, so it is text. */
function shows(value: string) {
	let text = '';
	let at = 0;
	// One pass over the text, because a pattern for comments gets slow on many that never end.
	while (at < value.length) {
		const open = value.indexOf('<!--', at);
		text += `${value.slice(at, open < 0 ? undefined : open)} `;
		const close = open < 0 ? -1 : value.indexOf('-->', open + 4);
		// A comment that never ends hides the rest.
		if (close < 0) break;
		at = close + 3;
	}
	return (
		/<img\s[^<>]*>/i.test(text) ||
		text
			.split(/<\/?[a-z][a-z0-9]*(?:\s[^<>]*)?\/?>|&nbsp;|&#160;/i)
			.some((part) => /[^\s\u200b]/.test(part))
	);
}
// An empty message would go out as an empty email.
const body = z.string().refine(shows, 'Write something in the message');
// Desk takes * for everyone.
const sender = z
	.string()
	.trim()
	.refine(
		(value) => /[^\W_]{2}/.test(value) && !value.includes('*'),
		'Name one sender. A star would count for everybody',
	)
	.refine(
		(value) =>
			!/^@?\.?(com|net|org|edu|gov|info|biz|[a-z]{2})(\.[a-z]{2})?$/i.test(
				value,
			),
		'The end of a domain, such as com or co.uk, would count for far too many senders',
	);
// A filter can name any field of the record, with a value or operators in it.
const filter = z
	.record(z.string(), z.json())
	.refine(
		(value) => Object.keys(value).length > 0,
		'Leave the filter out to get everything',
	)
	.refine(
		(value) =>
			!/"(password|token|s3link|smtp\w*)"\s*:/i.test(JSON.stringify(value)),
		'This plugin does not search by passwords or keys',
	);
const word = z.string().regex(/^[a-z]\w*$/i, 'Give one name for each item');

const relationshipReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	meta: open.nullish(),
});
const businessHourReplySchema = z.looseObject({
	businesshourholidays: z.array(relationshipReply).nullish(),
	businesshourschedules: z.array(relationshipReply).nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	description: text.nullish(),
	id: text.nullish(),
	isDefault: flag.nullish(),
	name: text.nullish(),
	state: text.nullish(),
	timezone_name: text.nullish(),
	timezoneId: text.nullish(),
	triggers: z.array(relationshipReply).nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface BusinessHourReply
	extends z.infer<typeof businessHourReplySchema> {}
const businessHourReply: z.ZodType<BusinessHourReply> = businessHourReplySchema;
const aggregateGroupReply = z.looseObject({
	keys: z.record(z.string(), open).nullish(),
	values: z.record(z.string(), open).nullish(),
});
const aggregateGroupsReply = z.looseObject({
	groups: z.array(aggregateGroupReply).nullish(),
	truncated: flag.nullish(),
});
const paginationReply = z.looseObject({
	count: count.nullish(),
	hasMore: flag.nullish(),
	hasMorePages: flag.nullish(),
	page: count.nullish(),
	pageOffset: count.nullish(),
	pageSize: count.nullish(),
	pages: count.nullish(),
	records: count.nullish(),
});
const cannedResponseReplySchema = z.looseObject({
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	files: z.array(relationshipReply).nullish(),
	id: text.nullish(),
	inbox: relationshipReply.nullish(),
	name: text.nullish(),
	reply: text.nullish(),
	replyPlain: text.nullish(),
	shared: flag.nullish(),
	state: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface CannedResponseReply
	extends z.infer<typeof cannedResponseReplySchema> {}
const cannedResponseReply: z.ZodType<CannedResponseReply> =
	cannedResponseReplySchema;
const companyReplySchema = z.looseObject({
	address: relationshipReply.nullish(),
	avatarPath: text.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	customers: z.array(relationshipReply).nullish(),
	customersCount: count.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	details: text.nullish(),
	domains: z.array(relationshipReply).nullish(),
	email: text.nullish(),
	id: text.nullish(),
	industry: text.nullish(),
	kind: text.nullish(),
	name: text.nullish(),
	permission: text.nullish(),
	phones: z.array(relationshipReply).nullish(),
	pmcompany: relationshipReply.nullish(),
	sociallinks: z.array(relationshipReply).nullish(),
	state: text.nullish(),
	ticketsCount: count.nullish(),
	unreadTicketsCount: count.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
	website: text.nullish(),
});
export interface CompanyReply extends z.infer<typeof companyReplySchema> {}
const companyReply: z.ZodType<CompanyReply> = companyReplySchema;
const customerReplySchema = z.looseObject({
	addMethod: text.nullish(),
	address: text.nullish(),
	avatarURL: text.nullish(),
	company: relationshipReply.nullish(),
	contacts: z.array(relationshipReply).nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	customerwelcomeemails: open.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	email: text.nullish(),
	externalId: text.nullish(),
	extraData: text.nullish(),
	facebookURL: text.nullish(),
	firstName: text.nullish(),
	id: text.nullish(),
	jobTitle: open.nullish(),
	lastName: text.nullish(),
	linkedinURL: text.nullish(),
	mobile: text.nullish(),
	notes: text.nullish(),
	numTickets: count.nullish(),
	numVisibleTickets: count.nullish(),
	organization: text.nullish(),
	permission: text.nullish(),
	phone: text.nullish(),
	pmperson: relationshipReply.nullish(),
	sendWelcomeEmail: flag.nullish(),
	standing: text.nullish(),
	state: text.nullish(),
	trusted: flag.nullish(),
	twitterHandle: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
	verifiedEmail: flag.nullish(),
	welcomeEmailSent: flag.nullish(),
});
export interface CustomerReply extends z.infer<typeof customerReplySchema> {}
const customerReply: z.ZodType<CustomerReply> = customerReplySchema;
const customFieldOptionReply = z.looseObject({
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	customfield: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	displayOrder: count.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	state: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
const customFieldReplySchema = z.looseObject({
	addToNewInboxes: flag.nullish(),
	agentLabel: text.nullish(),
	agentRequired: flag.nullish(),
	apps: z.array(relationshipReply).nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	customerLabel: text.nullish(),
	customerRequired: flag.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	description: text.nullish(),
	displayOrder: count.nullish(),
	enabled: flag.nullish(),
	id: text.nullish(),
	kind: text.nullish(),
	options: z.array(relationshipReply).nullish(),
	state: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface CustomFieldReply
	extends z.infer<typeof customFieldReplySchema> {}
const customFieldReply: z.ZodType<CustomFieldReply> = customFieldReplySchema;
const happinessRatingOptionReplySchema = z.looseObject({
	annotation: text.nullish(),
	color: text.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	score: count.nullish(),
	state: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface HappinessRatingOptionReply
	extends z.infer<typeof happinessRatingOptionReplySchema> {}
const happinessRatingOptionReply: z.ZodType<HappinessRatingOptionReply> =
	happinessRatingOptionReplySchema;
const happinessRatingReplySchema = z.looseObject({
	comment: text.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	deletedReason: text.nullish(),
	happinessratingoption: relationshipReply.nullish(),
	id: text.nullish(),
	state: text.nullish(),
	ticket: relationshipReply.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface HappinessRatingReply
	extends z.infer<typeof happinessRatingReplySchema> {}
const happinessRatingReply: z.ZodType<HappinessRatingReply> =
	happinessRatingReplySchema;
const helpdocsCategoryReplySchema = z.looseObject({
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	displayOnDocHomepage: flag.nullish(),
	displayOrder: count.nullish(),
	helpDocsSites_id: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	oldURL: text.nullish(),
	parent_id: text.nullish(),
	slug: text.nullish(),
	state: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface HelpdocsCategoryReply
	extends z.infer<typeof helpdocsCategoryReplySchema> {}
const helpdocsCategoryReply: z.ZodType<HelpdocsCategoryReply> =
	helpdocsCategoryReplySchema;
const helpdocStatsReply = z.looseObject({
	articleCount: count.nullish(),
	draftCount: count.nullish(),
	publishedCount: count.nullish(),
	unpublishedCount: count.nullish(),
});
const helpdocsSiteReplySchema = z.looseObject({
	articleTemplate: text.nullish(),
	authenticationType: text.nullish(),
	authenticationTypeId: text.nullish(),
	categoryTemplate: text.nullish(),
	contactFormEnabled: flag.nullish(),
	contributors: z.array(relationshipReply).nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	customDomain: text.nullish(),
	customStyleSheet: text.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	description: text.nullish(),
	disqusShortname: text.nullish(),
	editMethod: text.nullish(),
	favicon: text.nullish(),
	footerTemplate: text.nullish(),
	headTemplate: text.nullish(),
	headerBGColor: text.nullish(),
	helpdoctemplate: relationshipReply.nullish(),
	homePageLinkEnabled: flag.nullish(),
	homePageLinkText: text.nullish(),
	homePageURL: text.nullish(),
	homeTemplate: text.nullish(),
	htmlHeadCode: text.nullish(),
	id: text.nullish(),
	languageCode: text.nullish(),
	linkColor: text.nullish(),
	logoImage: text.nullish(),
	metaSiteDescription: text.nullish(),
	name: text.nullish(),
	navActiveColor: text.nullish(),
	navTextColor: text.nullish(),
	pageBGColor: text.nullish(),
	publicSiteEnabled: flag.nullish(),
	searchTemplate: text.nullish(),
	sendEmailsToInboxId: text.nullish(),
	showDateLastModified: flag.nullish(),
	showOnHomePage: text.nullish(),
	showSocialIcons: flag.nullish(),
	state: text.nullish(),
	stats: helpdocStatsReply.nullish(),
	subdomain: text.nullish(),
	textColor: text.nullish(),
	touchIcon: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
	url: text.nullish(),
});
export interface HelpdocsSiteReply
	extends z.infer<typeof helpdocsSiteReplySchema> {}
const helpdocsSiteReply: z.ZodType<HelpdocsSiteReply> = helpdocsSiteReplySchema;
const helpdocArticleReplySchema = z.looseObject({
	categories: z.array(count).nullish(),
	contents: text.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	description: text.nullish(),
	displayOrder: count.nullish(),
	disqusEnabled: flag.nullish(),
	editMethod: text.nullish(),
	helpdocsite: relationshipReply.nullish(),
	id: text.nullish(),
	isPrivate: flag.nullish(),
	oldURL: text.nullish(),
	popularity: count.nullish(),
	relatedArticles: z.array(count).nullish(),
	siteId: text.nullish(),
	slug: text.nullish(),
	state: text.nullish(),
	status: text.nullish(),
	title: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface HelpdocArticleReply
	extends z.infer<typeof helpdocArticleReplySchema> {}
const helpdocArticleReply: z.ZodType<HelpdocArticleReply> =
	helpdocArticleReplySchema;
const inboxReplySchema = z.looseObject({
	autoReplyEnabled: flag.nullish(),
	autoReplyFromUserId: text.nullish(),
	autoReplyMessage: text.nullish(),
	autoReplySubject: text.nullish(),
	clientOnly: flag.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	defaultTeamAgent: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	displayOrder: count.nullish(),
	email: text.nullish(),
	emailForwardingState: text.nullish(),
	forwardingAddress: text.nullish(),
	happinessRatingEnabled: flag.nullish(),
	happinessRatingMessage: text.nullish(),
	iconImage: text.nullish(),
	id: text.nullish(),
	inboxaliases: z.array(relationshipReply).nullish(),
	inboxcnames: z.array(relationshipReply).nullish(),
	inboxemailrefs: open.nullish(),
	includeTicketHistoryOnForward: flag.nullish(),
	isAdmin: flag.nullish(),
	isFreeDomain: flag.nullish(),
	languageCode: text.nullish(),
	localPart: text.nullish(),
	name: text.nullish(),
	notificationsOnly: flag.nullish(),
	onClosedLock: text.nullish(),
	onClosedWait: count.nullish(),
	projects: z.array(relationshipReply).nullish(),
	publicIconImage: text.nullish(),
	restricteddomains: open.nullish(),
	sendEmailsFrom: text.nullish(),
	showTrends: flag.nullish(),
	signature: text.nullish(),
	smtpPort: count.nullish(),
	smtpProvider: text.nullish(),
	smtpSecurity: text.nullish(),
	smtpServer: text.nullish(),
	spamThreshold: count.nullish(),
	starred: flag.nullish(),
	state: text.nullish(),
	syncAccountId: open.nullish(),
	syncDays: open.nullish(),
	syncForceImport: flag.nullish(),
	syncSubscriptionId: open.nullish(),
	synced: flag.nullish(),
	ticketstatus: relationshipReply.nullish(),
	tickettypes: z.array(relationshipReply).nullish(),
	timeloggingEnabled: flag.nullish(),
	timeloggingProjectId: text.nullish(),
	triggers: z.array(relationshipReply).nullish(),
	type: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
	useTeamworkMailServer: flag.nullish(),
	user: relationshipReply.nullish(),
	users: z.array(relationshipReply).nullish(),
	usingOfficeHours: flag.nullish(),
	verified: flag.nullish(),
});
export interface InboxReply extends z.infer<typeof inboxReplySchema> {}
const inboxReply: z.ZodType<InboxReply> = inboxReplySchema;
const ticketCountReply = z.looseObject({
	count: count.nullish(),
	displayOrder: count.nullish(),
	inbox: relationshipReply.nullish(),
	status: text.nullish(),
});
const userOnboardingReply = z.looseObject({
	addedFirstInbox: flag.nullish(),
	bookmarkPage: flag.nullish(),
	checkDeskHelpSite: flag.nullish(),
	checkSampleInbox: flag.nullish(),
	dismissedWelcome: flag.nullish(),
	exploreHelpsites: flag.nullish(),
	exploreReports: flag.nullish(),
	inviteTeam: flag.nullish(),
	repliedToFirstTicket: flag.nullish(),
	reviewedCompanySettings: flag.nullish(),
	reviewedProfile: flag.nullish(),
});
const userReplySchema = z.looseObject({
	autoFollowOnCC: flag.nullish(),
	avatarURL: text.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	editMethod: text.nullish(),
	email: text.nullish(),
	firstName: text.nullish(),
	id: text.nullish(),
	isAppOwner: flag.nullish(),
	isPartTime: flag.nullish(),
	lastName: text.nullish(),
	onboarding: userOnboardingReply.nullish(),
	projectsCompanyId: text.nullish(),
	reviewer: flag.nullish(),
	role: text.nullish(),
	sendPushNotifications: flag.nullish(),
	sendWebNotifications: flag.nullish(),
	state: text.nullish(),
	ticketReplyRedirect: text.nullish(),
	timeFormatId: text.nullish(),
	timezoneId: text.nullish(),
	trainingWheelsEnrollment: relationshipReply.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface UserReply extends z.infer<typeof userReplySchema> {}
const userReply: z.ZodType<UserReply> = userReplySchema;
const notificationTypeReply = z.looseObject({
	icon: text.nullish(),
	id: text.nullish(),
	meta: z.record(z.string(), open).nullish(),
	name: text.nullish(),
	value: text.nullish(),
});
const notificationKindsReply = z.looseObject({ Values: open.nullish() });
const notificationReplySchema = z.looseObject({
	conversation: relationshipReply.nullish(),
	conversationCustomerContact: relationshipReply.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	deliveryFailureReason: text.nullish(),
	deliveryStatus: text.nullish(),
	event: text.nullish(),
	eventState: text.nullish(),
	failures: count.nullish(),
	id: text.nullish(),
	kind: notificationTypeReply.nullish(),
	kinds: notificationKindsReply.nullish(),
	notificationsla: relationshipReply.nullish(),
	openFailureReason: text.nullish(),
	openStatus: text.nullish(),
	pinned: flag.nullish(),
	read: flag.nullish(),
	state: text.nullish(),
	thread: relationshipReply.nullish(),
	threadCustomerCreator: relationshipReply.nullish(),
	threadUserCreator: relationshipReply.nullish(),
	ticket: relationshipReply.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
	user: relationshipReply.nullish(),
});
export interface NotificationReply
	extends z.infer<typeof notificationReplySchema> {}
const notificationReply: z.ZodType<NotificationReply> = notificationReplySchema;
const scheduledEmailReplySchema = z.looseObject({
	body: text.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	files: z.array(relationshipReply).nullish(),
	id: text.nullish(),
	message: relationshipReply.nullish(),
	note: text.nullish(),
	scheduledemailsrefs: z.array(relationshipReply).nullish(),
	sendAt: text.nullish(),
	state: text.nullish(),
	status: relationshipReply.nullish(),
	ticket: relationshipReply.nullish(),
	timezone: relationshipReply.nullish(),
	title: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
	zone: text.nullish(),
});
export interface ScheduledEmailReply
	extends z.infer<typeof scheduledEmailReplySchema> {}
const scheduledEmailReply: z.ZodType<ScheduledEmailReply> =
	scheduledEmailReplySchema;
const replySuggestionReply = z.looseObject({
	bcc: z.array(text).nullish(),
	cc: z.array(text).nullish(),
});
const ticketReplySchema = z.looseObject({
	activities: z.array(relationshipReply).nullish(),
	agent: relationshipReply.nullish(),
	archivedAt: text.nullish(),
	businesshours: relationshipReply.nullish(),
	children: z.array(relationshipReply).nullish(),
	company: relationshipReply.nullish(),
	companycustomers: z.array(relationshipReply).nullish(),
	contact: relationshipReply.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	customer: relationshipReply.nullish(),
	customfields: z.array(relationshipReply).nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	files: z.array(relationshipReply).nullish(),
	followers: z.array(relationshipReply).nullish(),
	happinessRating: relationshipReply.nullish(),
	happinessSurveySentAt: text.nullish(),
	id: text.nullish(),
	imagesHidden: flag.nullish(),
	inaccessibleChildTickets: flag.nullish(),
	inbox: relationshipReply.nullish(),
	isRead: flag.nullish(),
	mergedTickets: z.array(relationshipReply).nullish(),
	messageCount: count.nullish(),
	messages: z.array(relationshipReply).nullish(),
	originalRecipient: text.nullish(),
	parent: relationshipReply.nullish(),
	pinnednotes: z.array(relationshipReply).nullish(),
	previewText: text.nullish(),
	priority: relationshipReply.nullish(),
	project: relationshipReply.nullish(),
	readonly: flag.nullish(),
	resolutionTimeMins: count.nullish(),
	responseTimeMins: count.nullish(),
	review: relationshipReply.nullish(),
	reviewcomments: z.array(relationshipReply).nullish(),
	scheduledEmail: relationshipReply.nullish(),
	sharedWith: z.array(relationshipReply).nullish(),
	similarity_score: count.nullish(),
	sla: relationshipReply.nullish(),
	slaBreachedAt: text.nullish(),
	slatickets: z.array(relationshipReply).nullish(),
	solvedBy: relationshipReply.nullish(),
	source: relationshipReply.nullish(),
	spam_rules: open.nullish(),
	spam_score: count.nullish(),
	state: text.nullish(),
	status: relationshipReply.nullish(),
	subject: text.nullish(),
	suggestions: replySuggestionReply.nullish(),
	summary: text.nullish(),
	tags: z.array(relationshipReply).nullish(),
	tasks: z.array(relationshipReply).nullish(),
	threademailrefs: z.array(relationshipReply).nullish(),
	timelogs: z.array(relationshipReply).nullish(),
	trend: relationshipReply.nullish(),
	trendRationale: text.nullish(),
	trigger: relationshipReply.nullish(),
	type: relationshipReply.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface TicketReply extends z.infer<typeof ticketReplySchema> {}
const ticketReply: z.ZodType<TicketReply> = ticketReplySchema;
const sharedTicketReply = z.looseObject({
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	id: text.nullish(),
	state: text.nullish(),
	ticket: relationshipReply.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
	user: relationshipReply.nullish(),
});
const slaReplySchema = z.looseObject({
	businesshours: relationshipReply.nullish(),
	companies: z.array(relationshipReply).nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	customers: z.array(relationshipReply).nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	description: text.nullish(),
	displayOrder: count.nullish(),
	enabled: flag.nullish(),
	id: text.nullish(),
	inboxes: z.array(relationshipReply).nullish(),
	name: text.nullish(),
	notifications: z.array(relationshipReply).nullish(),
	onCloseWithoutReply: text.nullish(),
	slacompanies: z.array(relationshipReply).nullish(),
	slacustomers: z.array(relationshipReply).nullish(),
	slainboxes: z.array(relationshipReply).nullish(),
	slatags: z.array(relationshipReply).nullish(),
	slaticketpriorities: z.array(relationshipReply).nullish(),
	slatickettypes: z.array(relationshipReply).nullish(),
	state: text.nullish(),
	tags: z.array(relationshipReply).nullish(),
	ticketpriorities: z.array(relationshipReply).nullish(),
	tickettypes: z.array(relationshipReply).nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface SlaReply extends z.infer<typeof slaReplySchema> {}
const slaReply: z.ZodType<SlaReply> = slaReplySchema;
const threadReplySchema = z.looseObject({
	agentsNotified: z.array(relationshipReply).nullish(),
	assigningUser: relationshipReply.nullish(),
	contact: relationshipReply.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	delayed: flag.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	deliveryMethod: text.nullish(),
	deliveryReason: text.nullish(),
	deliveryStatus: text.nullish(),
	editMethod: text.nullish(),
	emailMessageId: text.nullish(),
	excludeHistory: flag.nullish(),
	files: z.array(relationshipReply).nullish(),
	forwardedMessages: z.array(relationshipReply).nullish(),
	happinessrating: relationshipReply.nullish(),
	helpdoc: relationshipReply.nullish(),
	htmlBody: text.nullish(),
	id: text.nullish(),
	isPinned: flag.nullish(),
	likes: z.array(relationshipReply).nullish(),
	mergedAt: text.nullish(),
	metadata: relationshipReply.nullish(),
	reactions: z.array(relationshipReply).nullish(),
	reviewStatus: text.nullish(),
	sentiments: relationshipReply.nullish(),
	sla_thread: relationshipReply.nullish(),
	state: text.nullish(),
	status: relationshipReply.nullish(),
	suggestedResponse: relationshipReply.nullish(),
	taskId: relationshipReply.nullish(),
	textBody: text.nullish(),
	threadType: open.nullish(),
	threademailrefs: z.array(relationshipReply).nullish(),
	threadreactions: z.array(relationshipReply).nullish(),
	ticket: relationshipReply.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
	viewedByCustomerAt: text.nullish(),
});
export interface ThreadReply extends z.infer<typeof threadReplySchema> {}
const threadReply: z.ZodType<ThreadReply> = threadReplySchema;
const slaticketPriorityReplySchema = z.looseObject({
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	description: text.nullish(),
	hours: count.nullish(),
	id: text.nullish(),
	minutes: count.nullish(),
	priority: relationshipReply.nullish(),
	sla: relationshipReply.nullish(),
	state: text.nullish(),
	type: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface SlaticketPriorityReply
	extends z.infer<typeof slaticketPriorityReplySchema> {}
const slaticketPriorityReply: z.ZodType<SlaticketPriorityReply> =
	slaticketPriorityReplySchema;
const slabreachApibodyReply = z.looseObject({
	breach: text.nullish(),
	message: threadReply.nullish(),
	priority: slaticketPriorityReply.nullish(),
});
const smartInboxTicketsFillStatusReply = z.looseObject({
	progress: text.nullish(),
	running: flag.nullish(),
});
const smartInboxReplySchema = z.looseObject({
	conditions: z.array(relationshipReply).nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	description: text.nullish(),
	error: flag.nullish(),
	groupBy: text.nullish(),
	id: text.nullish(),
	isShared: flag.nullish(),
	name: text.nullish(),
	state: text.nullish(),
	ticketsFill: smartInboxTicketsFillStatusReply.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
	user: relationshipReply.nullish(),
	users: z.array(relationshipReply).nullish(),
});
export interface SmartInboxReply
	extends z.infer<typeof smartInboxReplySchema> {}
const smartInboxReply: z.ZodType<SmartInboxReply> = smartInboxReplySchema;
const smartInboxGroupReply = z.looseObject({
	count: count.nullish(),
	icon: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
});
const smartInboxCountsReplySchema = z.looseObject({
	conditions: z.array(relationshipReply).nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	description: text.nullish(),
	error: flag.nullish(),
	groupBy: text.nullish(),
	groups: z.array(smartInboxGroupReply).nullish(),
	id: text.nullish(),
	isShared: flag.nullish(),
	name: text.nullish(),
	state: text.nullish(),
	ticketsFill: smartInboxTicketsFillStatusReply.nullish(),
	total: count.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
	user: relationshipReply.nullish(),
	users: z.array(relationshipReply).nullish(),
});
export interface SmartInboxCountsReply
	extends z.infer<typeof smartInboxCountsReplySchema> {}
const smartInboxCountsReply: z.ZodType<SmartInboxCountsReply> =
	smartInboxCountsReplySchema;
const spamListReply = z.looseObject({
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	id: text.nullish(),
	state: text.nullish(),
	term: text.nullish(),
	type: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
const sourceReferenceReply = z.looseObject({
	objectID: text.nullish(),
	objectTitle: text.nullish(),
	objectType: text.nullish(),
	objectUrl: text.nullish(),
});
const suggestedResponseReplySchema = z.looseObject({
	aiResponse: text.nullish(),
	conversationLanguage: text.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	editDistancePct: count.nullish(),
	id: text.nullish(),
	language: text.nullish(),
	latency: count.nullish(),
	modelId: text.nullish(),
	sentAt: text.nullish(),
	sentBy: relationshipReply.nullish(),
	sentResponse: text.nullish(),
	sources: z.array(sourceReferenceReply).nullish(),
	state: text.nullish(),
	status: text.nullish(),
	thread: relationshipReply.nullish(),
	ticket: relationshipReply.nullish(),
	ticketSubject: text.nullish(),
	trend: relationshipReply.nullish(),
	triggerType: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface SuggestedResponseReply
	extends z.infer<typeof suggestedResponseReplySchema> {}
const suggestedResponseReply: z.ZodType<SuggestedResponseReply> =
	suggestedResponseReplySchema;
const tagReplySchema = z.looseObject({
	allowAutoTagging: flag.nullish(),
	color: text.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	state: text.nullish(),
	ticketCount: count.nullish(),
	tickets: z.array(relationshipReply).nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface TagReply extends z.infer<typeof tagReplySchema> {}
const tagReply: z.ZodType<TagReply> = tagReplySchema;
const ticketPriorityReplySchema = z.looseObject({
	color: text.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	displayOrder: count.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	state: text.nullish(),
	ticketCount: count.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface TicketPriorityReply
	extends z.infer<typeof ticketPriorityReplySchema> {}
const ticketPriorityReply: z.ZodType<TicketPriorityReply> =
	ticketPriorityReplySchema;
const ticketReminderReplySchema = z.looseObject({
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	notifyAt: text.nullish(),
	state: text.nullish(),
	task: relationshipReply.nullish(),
	ticket: relationshipReply.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
	user: relationshipReply.nullish(),
});
export interface TicketReminderReply
	extends z.infer<typeof ticketReminderReplySchema> {}
const ticketReminderReply: z.ZodType<TicketReminderReply> =
	ticketReminderReplySchema;
const ticketCopyReply = z.looseObject({
	inbox: relationshipReply.nullish(),
	ticket: relationshipReply.nullish(),
});
const ticketActivityReplySchema = z.looseObject({
	childTicket: relationshipReply.nullish(),
	color: text.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	customer: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	eventType: text.nullish(),
	icon: text.nullish(),
	id: text.nullish(),
	inbox: relationshipReply.nullish(),
	mergedTicket: relationshipReply.nullish(),
	message: relationshipReply.nullish(),
	oldInbox: relationshipReply.nullish(),
	priority: relationshipReply.nullish(),
	source: relationshipReply.nullish(),
	state: text.nullish(),
	status: relationshipReply.nullish(),
	targetAgent: relationshipReply.nullish(),
	task: relationshipReply.nullish(),
	ticket: relationshipReply.nullish(),
	type: relationshipReply.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface TicketActivityReply
	extends z.infer<typeof ticketActivityReplySchema> {}
const ticketActivityReply: z.ZodType<TicketActivityReply> =
	ticketActivityReplySchema;
const ticketSourceReplySchema = z.looseObject({
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	displayOrder: count.nullish(),
	icon: text.nullish(),
	id: text.nullish(),
	isCustom: flag.nullish(),
	name: text.nullish(),
	state: text.nullish(),
	ticketCount: count.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface TicketSourceReply
	extends z.infer<typeof ticketSourceReplySchema> {}
const ticketSourceReply: z.ZodType<TicketSourceReply> = ticketSourceReplySchema;
const ticketSourcesApibodyReply = z.looseObject({
	groups: aggregateGroupsReply.nullish(),
	included: z.record(z.string(), z.array(open)).nullish(),
	meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
	pagination: paginationReply.nullish(),
	ticketsources: z.array(ticketSourceReply).nullish(),
	ticketSources: z.array(ticketSourceReply).nullish(),
});
const ticketStatusReplySchema = z.looseObject({
	code: text.nullish(),
	color: text.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	displayOrder: count.nullish(),
	icon: text.nullish(),
	id: text.nullish(),
	isCustom: flag.nullish(),
	name: text.nullish(),
	state: text.nullish(),
	ticketCount: count.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface TicketStatusReply
	extends z.infer<typeof ticketStatusReplySchema> {}
const ticketStatusReply: z.ZodType<TicketStatusReply> = ticketStatusReplySchema;
const ticketSummaryReply = z.looseObject({
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	id: text.nullish(),
	state: text.nullish(),
	summary: text.nullish(),
	ticket: relationshipReply.nullish(),
	type: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
const ticketTemplateReplySchema = z.looseObject({
	addToNewInboxes: flag.nullish(),
	body: text.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	customfields: z.array(relationshipReply).nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	description: text.nullish(),
	files: z.array(relationshipReply).nullish(),
	id: text.nullish(),
	inboxes: z.array(relationshipReply).nullish(),
	name: text.nullish(),
	priority: relationshipReply.nullish(),
	source: relationshipReply.nullish(),
	state: text.nullish(),
	status: relationshipReply.nullish(),
	subject: text.nullish(),
	tags: z.array(relationshipReply).nullish(),
	type: relationshipReply.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
	user: relationshipReply.nullish(),
});
export interface TicketTemplateReply
	extends z.infer<typeof ticketTemplateReplySchema> {}
const ticketTemplateReply: z.ZodType<TicketTemplateReply> =
	ticketTemplateReplySchema;
const ticketTypeReplySchema = z.looseObject({
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	default: flag.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	displayOrder: count.nullish(),
	enabledForFutureInboxes: flag.nullish(),
	id: text.nullish(),
	inboxes: z.array(relationshipReply).nullish(),
	name: text.nullish(),
	state: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface TicketTypeReply
	extends z.infer<typeof ticketTypeReplySchema> {}
const ticketTypeReply: z.ZodType<TicketTypeReply> = ticketTypeReplySchema;
const timelogReplySchema = z.looseObject({
	assignToCurrentUser: flag.nullish(),
	billable: flag.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	date: text.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	description: text.nullish(),
	hasStartTime: flag.nullish(),
	id: text.nullish(),
	project: relationshipReply.nullish(),
	projectstimelog: relationshipReply.nullish(),
	seconds: count.nullish(),
	state: text.nullish(),
	task: relationshipReply.nullish(),
	ticket: relationshipReply.nullish(),
	timelogs_id: open.nullish(),
	timezoneOffset: count.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
	user: relationshipReply.nullish(),
});
export interface TimelogReply extends z.infer<typeof timelogReplySchema> {}
const timelogReply: z.ZodType<TimelogReply> = timelogReplySchema;
const trendReplySchema = z.looseObject({
	autoSuggestedRepliesEnabled: flag.nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	description: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	state: text.nullish(),
	ticketCount: count.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface TrendReply extends z.infer<typeof trendReplySchema> {}
const trendReply: z.ZodType<TrendReply> = trendReplySchema;
const triggerReplySchema = z.looseObject({
	addToNewInboxes: flag.nullish(),
	agentHasAccess: flag.nullish(),
	brokenReferences: flag.nullish(),
	conditions: z.array(relationshipReply).nullish(),
	createdAt: text.nullish(),
	createdBy: relationshipReply.nullish(),
	deletedAt: text.nullish(),
	deletedBy: relationshipReply.nullish(),
	description: text.nullish(),
	id: text.nullish(),
	inboxes: z.array(relationshipReply).nullish(),
	isShared: flag.nullish(),
	isSystem: flag.nullish(),
	name: text.nullish(),
	state: text.nullish(),
	tickets: z.array(relationshipReply).nullish(),
	triggeractions: z.array(relationshipReply).nullish(),
	type: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: relationshipReply.nullish(),
});
export interface TriggerReply extends z.infer<typeof triggerReplySchema> {}
const triggerReply: z.ZodType<TriggerReply> = triggerReplySchema;

export const teamworkdeskEndpointInputSchemas = {
	'businessHours.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: createdAt, createdBy, deletedAt, deletedBy, description, id, isDefault, name, state, timezoneId, timezone_name, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(
				z.enum([
					'businesshoursholidays',
					'businesshoursschedules',
					'triggers',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'businessHours.get': z.strictObject({
		businessHoursId: recordId,
		includes: z
			.array(
				z.enum([
					'businesshoursholidays',
					'businesshoursschedules',
					'triggers',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'cannedResponses.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: createdAt, createdBy, deletedAt, deletedBy, id, inbox, name, reply, state, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['files', 'inboxes', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'cannedResponses.create': z.strictObject({
		name: z.string().min(1).describe('Name agents find it by.'),
		reply: z
			.string()
			.min(1)
			.describe(
				'Text, as HTML. Desk fills in its variables when an agent uses it.',
			),
		shared: z.boolean().describe('true to let every agent use it.'),
		inboxId: recordId.describe('Inbox it belongs to, from inboxes.list.'),
	}),
	'cannedResponses.get': z.strictObject({
		cannedResponseId: recordId,
		includes: z
			.array(z.enum(['files', 'inboxes', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'cannedResponses.update': z
		.strictObject({
			cannedResponseId: recordId,
			name: z.string().min(1).optional().describe('Name agents find it by.'),
			reply: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Text, as HTML. Desk fills in its variables when an agent uses it.',
				),
			shared: z
				.boolean()
				.optional()
				.describe('true to let every agent use it.'),
		})
		.refine(
			({ cannedResponseId: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'cannedResponses.delete': z.strictObject({ cannedResponseId: recordId }),
	'companies.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: avatarPath, createdAt, createdBy, customersCount, deletedAt, deletedBy, details, email, id, industry, kind, name, permission, state, updatedAt, updatedBy, website.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, email, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(
				z.enum([
					'addresses',
					'customers',
					'domains',
					'phones',
					'sociallinks',
					'timelogsettings',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'companies.create': z.strictObject({
		name: z.string().min(1).describe('Name. No two companies share one.'),
		email: email.optional().describe('Email address, for your information.'),
		website: z.string().min(1).optional().describe('Website.'),
		industry: z.string().min(1).optional().describe('Industry.'),
		details: z.string().min(1).optional().describe('Notes about the company.'),
	}),
	'companies.get': z.strictObject({
		companyId: recordId,
		includes: z
			.array(
				z.enum([
					'addresses',
					'customers',
					'domains',
					'phones',
					'sociallinks',
					'timelogsettings',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'companies.update': z
		.strictObject({
			companyId: recordId,
			name: z
				.string()
				.min(1)
				.optional()
				.describe('Name. No two companies share one.'),
			email: email.optional().describe('Email address, for your information.'),
			website: z.string().min(1).optional().describe('Website.'),
			industry: z.string().min(1).optional().describe('Industry.'),
			details: z
				.string()
				.min(1)
				.optional()
				.describe('Notes about the company.'),
		})
		.refine(
			({ companyId: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'companies.setTicketAccess': z.strictObject({
		companyId: recordId,
		permission: z
			.enum(['own', 'all'])
			.describe(
				'own: only their own tickets. all: the tickets of everyone in the company. A setting on a single customer goes before it.',
			),
	}),
	'companies.delete': z.strictObject({ companyId: recordId }),
	'customers.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: addMethod, address, avatarURL, createdAt, createdBy, deletedAt, externalId, facebookURL, firstName, id, jobTitle, lastName, linkedinURL, mobile, organization, permission, phone, standing, state, trusted, twitterHandle, updatedAt, updatedBy, verifiedEmail, welcomeEmailSent.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, lastName, email, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(
				z.enum([
					'companies',
					'contacts',
					'customerwelcomeemails',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'customers.create': z.strictObject({
		email: email.describe('Email address. Replies to tickets go to it.'),
		firstName: z.string().min(1).optional().describe('First name.'),
		lastName: z.string().min(1).optional().describe('Last name.'),
		phone: z.string().min(1).optional().describe('Phone number.'),
		mobile: z.string().min(1).optional().describe('Mobile number.'),
		address: z.string().min(1).optional().describe('Address.'),
		jobTitle: z.string().min(1).optional().describe('Job title.'),
		externalId: z
			.string()
			.optional()
			.describe('Id of the customer in another system.'),
		notes: z.string().min(1).optional().describe('Notes about the customer.'),
		extraData: z
			.string()
			.min(1)
			.optional()
			.describe('More about the customer, as free text.'),
		linkedinURL: z.string().min(1).optional().describe('LinkedIn page.'),
		facebookURL: z.string().min(1).optional().describe('Facebook page.'),
		twitterHandle: z.string().min(1).optional().describe('X handle.'),
	}),
	'customers.createAndWelcome': z.strictObject({
		email: email.describe('Email address. Replies to tickets go to it.'),
		firstName: z.string().min(1).optional().describe('First name.'),
		lastName: z.string().min(1).optional().describe('Last name.'),
		phone: z.string().min(1).optional().describe('Phone number.'),
		mobile: z.string().min(1).optional().describe('Mobile number.'),
		address: z.string().min(1).optional().describe('Address.'),
		jobTitle: z.string().min(1).optional().describe('Job title.'),
		externalId: z
			.string()
			.optional()
			.describe('Id of the customer in another system.'),
		notes: z.string().min(1).optional().describe('Notes about the customer.'),
		extraData: z
			.string()
			.min(1)
			.optional()
			.describe('More about the customer, as free text.'),
		linkedinURL: z.string().min(1).optional().describe('LinkedIn page.'),
		facebookURL: z.string().min(1).optional().describe('Facebook page.'),
		twitterHandle: z.string().min(1).optional().describe('X handle.'),
	}),
	'customers.get': z.strictObject({
		customerId: recordId,
		includes: z
			.array(
				z.enum([
					'companies',
					'contacts',
					'customerwelcomeemails',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'customers.update': z
		.strictObject({
			customerId: recordId,
			firstName: z.string().min(1).optional().describe('First name.'),
			lastName: z.string().min(1).optional().describe('Last name.'),
			phone: z.string().min(1).optional().describe('Phone number.'),
			mobile: z.string().min(1).optional().describe('Mobile number.'),
			address: z.string().min(1).optional().describe('Address.'),
			jobTitle: z.string().min(1).optional().describe('Job title.'),
			externalId: z
				.string()
				.optional()
				.describe('Id of the customer in another system.'),
			notes: z.string().min(1).optional().describe('Notes about the customer.'),
			extraData: z
				.string()
				.min(1)
				.optional()
				.describe('More about the customer, as free text.'),
			linkedinURL: z.string().min(1).optional().describe('LinkedIn page.'),
			facebookURL: z.string().min(1).optional().describe('Facebook page.'),
			twitterHandle: z.string().min(1).optional().describe('X handle.'),
		})
		.refine(
			({ customerId: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'customers.setEmail': z.strictObject({
		customerId: recordId,
		email: email.describe('New email address.'),
	}),
	'customers.setCompany': z
		.strictObject({
			customerId: recordId,
			companyId: recordId.optional().describe('Company, from companies.list.'),
			permission: z
				.enum(['own', 'all'])
				.optional()
				.describe(
					'Tickets they see in the customer portal: own for their own, all for those of the whole company.',
				),
		})
		.refine(
			({ customerId: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'customers.delete': z.strictObject({ customerId: recordId }),
	'customers.resendWelcome': z.strictObject({ customerId: recordId }),
	'customers.restore': z.strictObject({ customerId: recordId }),
	'customFields.listOptions': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: createdAt, createdBy, customfield, deletedAt, deletedBy, displayOrder, id, name, state, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, displayOrder, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'customFields.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: addToNewInboxes, agentLabel, agentRequired, createdAt, createdBy, customerLabel, customerRequired, deletedAt, deletedBy, description, displayOrder, enabled, id, kind, state, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, displayOrder, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['customfieldapps', 'customfieldoptions', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'customFields.get': z.strictObject({
		customFieldId: recordId,
		includes: z
			.array(z.enum(['customfieldapps', 'customfieldoptions', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'ratings.listOptions': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: annotation, color, createdAt, createdBy, deletedAt, deletedBy, id, name, score, state, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'ratings.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: comment, createdAt, createdBy, deletedAt, deletedBy, deletedReason, happinessratingoption, id, state, ticket, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe('Field to sort by, such as updatedAt, createdAt, state, id.'),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['happinessratingoptions', 'tickets', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'ratings.get': z.strictObject({
		ratingId: recordId,
		includes: z
			.array(z.enum(['happinessratingoptions', 'tickets', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'helpDocs.listCategories': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: createdAt, createdBy, deletedAt, deletedBy, displayOnDocHomepage, displayOrder, helpDocsSites_id, id, name, oldURL, parent_id, slug, state, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, displayOrder, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'helpDocs.createCategory': z.strictObject({
		siteId: recordId.describe('Help docs site, from helpDocs.listSites.'),
		name: z.string().min(1).describe('Name of the category.'),
		slug: z.string().min(1).optional().describe('Last part of its address.'),
		displayOnDocHomepage: z
			.boolean()
			.describe('true to show it on the homepage of the site.'),
		displayOrder: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Place in the list.'),
		parentId: recordId
			.optional()
			.describe('Category it goes under. Three levels are possible.'),
	}),
	'helpDocs.getCategory': z.strictObject({
		categoryId: recordId,
		includes: z
			.array(z.enum(['users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'helpDocs.updateCategory': z
		.strictObject({
			categoryId: recordId,
			name: z.string().min(1).optional().describe('Name of the category.'),
			slug: z.string().min(1).optional().describe('Last part of its address.'),
			displayOnDocHomepage: z
				.boolean()
				.optional()
				.describe('true to show it on the homepage of the site.'),
			displayOrder: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Place in the list.'),
		})
		.refine(
			({ categoryId: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'helpDocs.deleteCategory': z.strictObject({ categoryId: recordId }),
	'helpDocs.listSites': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: articleTemplate, authenticationType, authenticationTypeId, categoryTemplate, contactFormEnabled, createdAt, createdBy, customDomain, customStyleSheet, description, disqusShortname, editMethod, favicon, footerTemplate, headTemplate, headerBGColor, homePageLinkEnabled, homePageLinkText, homePageURL, homeTemplate, htmlHeadCode, id, languageCode, linkColor, logoImage, metaSiteDescription, name…',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['helpdoctemplates', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'helpDocs.getSite': z.strictObject({
		siteId: recordId,
		includes: z
			.array(z.enum(['helpdoctemplates', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'helpDocs.createArticle': z.strictObject({
		siteId: recordId,
		title: z.string().min(1).describe('Title.'),
		contents: z
			.string()
			.min(1)
			.describe(
				'Text of the article. Text, as HTML unless editMethod is markdown.',
			),
		description: z.string().min(1).optional().describe('Short description.'),
		slug: z.string().min(1).optional().describe('Last part of its address.'),
		categoryIds: z
			.array(recordId)
			.min(1)
			.describe(
				'Categories it is in, from helpDocs.listCategories. Desk wants at least one.',
			),
		relatedArticleIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('Related articles.'),
		isPrivate: z
			.boolean()
			.optional()
			.describe('true to keep it from the public.'),
		editMethod: z
			.enum(['html', 'markdown'])
			.optional()
			.describe('How the text is written.'),
	}),
	'helpDocs.getArticle': z.strictObject({
		siteId: recordId,
		articleId: recordId,
		includes: z
			.array(z.enum(['sites', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'helpDocs.updateArticle': z
		.strictObject({
			siteId: recordId,
			articleId: recordId,
			title: z.string().min(1).optional().describe('Title.'),
			contents: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Text of the article. Text, as HTML unless editMethod is markdown.',
				),
			description: z.string().min(1).optional().describe('Short description.'),
			slug: z.string().min(1).optional().describe('Last part of its address.'),
			categoryIds: z
				.array(recordId)
				.min(1)
				.optional()
				.describe(
					'Categories it is in, from helpDocs.listCategories. They take the place of the earlier ones.',
				),
			relatedArticleIds: z
				.array(recordId)
				.min(1)
				.optional()
				.describe('Related articles. They take the place of the earlier ones.'),
			editMethod: z
				.enum(['html', 'markdown'])
				.optional()
				.describe('How the text is written.'),
		})
		.refine(
			({ siteId, articleId, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'helpDocs.setArticleStatus': z.strictObject({
		siteId: recordId,
		articleId: recordId,
		status: z
			.enum(['draft', 'unpublished', 'published'])
			.describe(
				'published shows it on the site, unpublished and draft take it off.',
			),
	}),
	'helpDocs.deleteArticle': z.strictObject({
		siteId: recordId,
		articleId: recordId,
	}),
	'helpDocs.listArticles': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: contents, createdAt, createdBy, deletedAt, deletedBy, description, displayOrder, disqusEnabled, editMethod, id, isPrivate, oldURL, popularity, siteId, slug, state, status, title, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, title, displayOrder, status, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['sites', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'inboxes.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: autoReplyEnabled, autoReplyFromUserId, autoReplyMessage, autoReplySubject, clientOnly, createdAt, createdBy, defaultTeamAgent, deletedAt, deletedBy, displayOrder, email, emailForwardingState, happinessRatingEnabled, happinessRatingMessage, iconImage, id, includeTicketHistoryOnForward, isAdmin, languageCode, localPart, name, notificationsOnly, onClosedLock, onClosedWait, publicIconImage…',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, email, displayOrder, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(
				z.enum([
					'inboxaliases',
					'inboxcnames',
					'inboxemailrefs',
					'inboxprojects',
					'inboxtimetrackings',
					'restricteddomains',
					'ticketstatuses',
					'users',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'inboxes.get': z.strictObject({
		inboxId: recordId,
		includes: z
			.array(
				z.enum([
					'inboxaliases',
					'inboxcnames',
					'inboxemailrefs',
					'inboxprojects',
					'inboxtimetrackings',
					'restricteddomains',
					'ticketstatuses',
					'users',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'inboxes.getSyncStatus': z.strictObject({ inboxId: recordId }),
	'inboxes.getCounts': z.strictObject({}),
	'users.getMe': z.strictObject({
		includes: z
			.array(
				z.enum([
					'inboxes',
					'permissionusers',
					'trainingwheelsenrollments',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'notifications.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: conversation, conversationCustomerContact, createdAt, createdBy, deletedAt, deletedBy, deliveryFailureReason, deliveryStatus, event, eventState, failures, id, kind, kinds, notificationsla, openFailureReason, openStatus, pinned, read, state, thread, threadCustomerCreator, threadUserCreator, ticket, updatedAt, updatedBy, user.',
			),
		orderBy: order
			.optional()
			.describe('Field to sort by, such as updatedAt, createdAt, state, id.'),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(
				z.enum([
					'contacts',
					'customers',
					'notificationsslas',
					'ticketreviews',
					'tickets',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'notifications.markAllRead': z.strictObject({}),
	'notifications.countUnread': z.strictObject({}),
	'scheduledReplies.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: body, createdAt, createdBy, deletedAt, deletedBy, id, message, note, sendAt, state, status, ticket, timezone, title, updatedAt, updatedBy, zone.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, title, status, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(
				z.enum(['files', 'scheduledemailsrefs', 'timezones', 'users', 'all']),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'scheduledReplies.get': z.strictObject({
		scheduledReplyId: recordId,
		includes: z
			.array(
				z.enum(['files', 'scheduledemailsrefs', 'timezones', 'users', 'all']),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'scheduledReplies.cancel': z.strictObject({ scheduledReplyId: recordId }),
	'customers.search': z.strictObject({
		search: z
			.string()
			.min(1)
			.optional()
			.describe('Text to look for, such as a name or an email address.'),
		domain: z
			.string()
			.min(1)
			.optional()
			.describe('Customers with an email address at this domain.'),
		companyIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('Customers of these companies.'),
		excludeCompanyIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('No customers of these companies.'),
		tagIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('Customers with these tags.'),
		createdAfter: moment.optional().describe('Added after this time.'),
		createdBefore: moment.optional().describe('Added before this time.'),
		updatedAfter: moment.optional().describe('Changed after this time.'),
		updatedBefore: moment.optional().describe('Changed before this time.'),
		orderBy: order
			.optional()
			.describe('Field to sort by, such as lastName or createdAt.'),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'helpDocs.searchArticles': z.strictObject({
		search: z.string().min(1).optional().describe('Text to look for.'),
		siteId: recordId
			.optional()
			.describe('Articles of this site, from helpDocs.listSites.'),
		categoryId: recordId.optional().describe('Articles in this category.'),
		status: z
			.enum(['draft', 'unpublished', 'published'])
			.optional()
			.describe('Articles with this status.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'tickets.search': z.strictObject({
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Text to look for in subject, body, and name and email of the customer.',
			),
		exact: z.boolean().optional().describe('true for the exact text.'),
		subjectKeywords: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Words in the subject.'),
		agentIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('Tickets of these agents.'),
		customerIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('Tickets of these customers.'),
		companyIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('Tickets of these companies.'),
		inboxIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('Tickets in these inboxes.'),
		excludeInboxIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('No tickets of these inboxes.'),
		statusIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('Tickets with these statuses, from statuses.list.'),
		priorityIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('Tickets with these priorities.'),
		typeIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('Tickets of these types.'),
		sourceIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('Tickets from these sources.'),
		tagIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('Tickets with these tags.'),
		excludeTagIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('No tickets with these tags.'),
		onlyUntagged: z
			.boolean()
			.optional()
			.describe('true for tickets without tags.'),
		onlyWithAttachment: z
			.boolean()
			.optional()
			.describe('true for tickets with attachments.'),
		omitMerged: z
			.boolean()
			.optional()
			.describe('true to leave out tickets that were merged into another.'),
		updatedAtFrom: moment.optional().describe('Changed at or after this time.'),
		updatedAtTo: moment.optional().describe('Changed up to this time.'),
		orderBy: order
			.optional()
			.describe('Field to sort by, such as updatedAt or createdAt.'),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'tickets.listShared': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: createdAt, createdBy, deletedAt, deletedBy, id, state, ticket, tickets.id, updatedAt, updatedBy, user, users.id.',
			),
		orderBy: order
			.optional()
			.describe('Field to sort by, such as updatedAt, createdAt, state, id.'),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['tickets', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'tickets.share': z.strictObject({
		ticketId: recordId.describe('Ticket to share.'),
		userId: recordId.describe('Agent who gets access, from users.list.'),
	}),
	'slas.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: businesshours, businesshours.id, createdAt, createdBy, deletedAt, deletedBy, description, displayOrder, enabled, id, name, onCloseWithoutReply, state, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, displayOrder, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(
				z.enum([
					'businesshours',
					'slacompanies',
					'slacustomers',
					'slainboxes',
					'slanotifications',
					'slatags',
					'slaticketpriorities',
					'slatickettypes',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'slas.get': z.strictObject({
		slaId: recordId,
		includes: z
			.array(
				z.enum([
					'businesshours',
					'slacompanies',
					'slacustomers',
					'slainboxes',
					'slanotifications',
					'slatags',
					'slaticketpriorities',
					'slatickettypes',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'slas.getBreachOfTicket': z.strictObject({
		ticketId: recordId,
		includes: z
			.array(
				z.enum([
					'businesshours',
					'slacompanies',
					'slacustomers',
					'slainboxes',
					'slanotifications',
					'slatags',
					'slaticketpriorities',
					'slatickettypes',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'slas.checkTicket': z.strictObject({
		ticketId: recordId,
		includes: z
			.array(
				z.enum([
					'businesshours',
					'slacompanies',
					'slacustomers',
					'slainboxes',
					'slanotifications',
					'slatags',
					'slaticketpriorities',
					'slatickettypes',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'views.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: createdAt, createdBy, deletedAt, deletedBy, description, groupBy, id, isShared, name, state, updatedAt, updatedBy, user.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['conditions', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'views.get': z.strictObject({
		viewId: recordId,
		includes: z
			.array(z.enum(['conditions', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'views.listTickets': z.strictObject({
		viewId: recordId,
		groupId: id
			.optional()
			.describe(
				'Only this group of the view, as views.getCounts reports it. -1 is the group without a value.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, priority or slaBreachedAt.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give on a page, at most 100.'),
		includes: z
			.array(word)
			.min(1)
			.optional()
			.describe(
				'Records to add under included, such as customers, users, inboxes, messages, files, tags, companies or ticketstatuses.',
			),
	}),
	'views.getCounts': z.strictObject({
		viewIds: z
			.array(recordId)
			.min(1)
			.describe('Custom views to count, from views.list.'),
	}),
	'spamRules.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: createdAt, createdBy, deletedAt, deletedBy, id, state, term, type, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe('Field to sort by, such as updatedAt, createdAt, state, id.'),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'spamRules.create': z.strictObject({
		term: sender.describe(
			'Email address, domain or IP address of the sender, or the subject of the mail.',
		),
		type: z
			.enum(['whitelist', 'blacklist'])
			.describe(
				'whitelist always lets it in, blacklist always counts it as spam.',
			),
	}),
	'spamRules.delete': z.strictObject({ ruleId: recordId }),
	'insights.listSuggestedReplies': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'insights.getSuggestedReply': z.strictObject({ suggestedReplyId: recordId }),
	'tags.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: allowAutoTagging, color, createdAt, createdBy, id, name, state, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['tickets', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'tags.create': z.strictObject({
		name: z.string().min(1).describe('Name of the tag.'),
		color: z.string().min(1).optional().describe('Color, such as #2f80ed.'),
	}),
	'tags.get': z.strictObject({
		tagId: recordId,
		includes: z
			.array(z.enum(['tickets', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'tags.update': z
		.strictObject({
			tagId: recordId,
			name: z.string().min(1).optional().describe('New name.'),
			color: z.string().min(1).optional().describe('Color, such as #2f80ed.'),
		})
		.refine(
			({ tagId: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'tags.delete': z.strictObject({ tagId: recordId }),
	'tags.merge': z
		.strictObject({
			name: z.string().min(1).describe('Name of the tag they become.'),
			tagIds: z.array(recordId).min(2).describe('Tags to merge, at least two.'),
		})
		.refine(
			({ tagIds }) => new Set(tagIds.map(String)).size === tagIds.length,
			'The same tag is in the list twice',
		),
	'priorities.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: color, createdAt, createdBy, deletedAt, deletedBy, displayOrder, id, name, state, ticketCount, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, displayOrder, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'priorities.create': z.strictObject({
		name: z.string().min(1).describe('Name of the priority.'),
		color: z.string().min(1).optional().describe('Color, such as #2f80ed.'),
		displayOrder: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Place in the list.'),
	}),
	'priorities.get': z.strictObject({
		priorityId: recordId,
		includes: z
			.array(z.enum(['users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'priorities.update': z
		.strictObject({
			priorityId: recordId,
			name: z.string().min(1).optional().describe('New name.'),
			color: z.string().min(1).optional().describe('Color, such as #2f80ed.'),
			displayOrder: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Place in the list.'),
		})
		.refine(
			({ priorityId: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'reminders.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: createdAt, createdBy, deletedAt, deletedBy, id, state, task, ticket, updatedAt, updatedBy, user.',
			),
		orderBy: order
			.optional()
			.describe('Field to sort by, such as updatedAt, createdAt, state, id.'),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'reminders.create': z.strictObject({
		ticketId: recordId.describe('Ticket it is about.'),
		name: z.string().min(1).describe('What to remember.'),
		notifyAt: moment.describe('When Desk notifies, with its zone.'),
		userId: recordId.optional().describe('Agent to notify.'),
	}),
	'reminders.get': z.strictObject({
		reminderId: recordId,
		includes: z
			.array(z.enum(['users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'reminders.update': z
		.strictObject({
			reminderId: recordId,
			name: z.string().min(1).optional().describe('What to remember.'),
			notifyAt: moment
				.optional()
				.describe('When Desk notifies, with its zone.'),
		})
		.refine(
			({ reminderId: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'reminders.delete': z.strictObject({ reminderId: recordId }),
	'tickets.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: agent, businesshours, company, contact, createdAt, customer, deletedAt, deletedBy, happinessSurveySentAt, id, inbox, originalRecipient, previewText, priority, resolutionTimeMins, responseTimeMins, sla, slaBreachedAt, source, spam_rules, spam_score, state, status, subject, type, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, subject, status, priority, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(word)
			.min(1)
			.optional()
			.describe(
				'Records to add under included, such as customers, users, inboxes, messages, files, tags, companies or ticketstatuses.',
			),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'tickets.create': z
		.strictObject({
			subject: z.string().min(1).describe('Subject of the ticket.'),
			message: body.describe(
				'First message. Text, as HTML unless editMethod is markdown.',
			),
			inboxId: recordId.describe('Inbox it goes into, from inboxes.list.'),
			customerId: recordId
				.optional()
				.describe('Customer it is for. Give this or customerEmail.'),
			customerEmail: email
				.optional()
				.describe(
					'Email address of the customer. A new one makes a new customer.',
				),
			agentId: recordId.optional().describe('Agent who takes it.'),
			statusId: recordId.optional().describe('Status, from statuses.list.'),
			priorityId: recordId
				.optional()
				.describe('Priority, from priorities.list.'),
			typeId: recordId.optional().describe('Type, from types.list.'),
			sourceId: recordId.optional().describe('Source, from sources.list.'),
			tagIds: z
				.array(recordId)
				.min(1)
				.optional()
				.describe('Tags, from tags.list.'),
			editMethod: z
				.enum(['html', 'markdown'])
				.optional()
				.describe('How the text is written.'),
		})
		.refine(
			({ customerId, customerEmail }) =>
				(customerId === undefined) !== (customerEmail === undefined),
			'Give customerId or customerEmail, and not both',
		),
	'tickets.createAndEmail': z
		.strictObject({
			subject: z.string().min(1).describe('Subject of the ticket.'),
			message: body.describe(
				'First message. Text, as HTML unless editMethod is markdown.',
			),
			inboxId: recordId.describe('Inbox it goes into, from inboxes.list.'),
			customerId: recordId
				.optional()
				.describe('Customer it is for. Give this or customerEmail.'),
			customerEmail: email
				.optional()
				.describe(
					'Email address of the customer. A new one makes a new customer.',
				),
			agentId: recordId.optional().describe('Agent who takes it.'),
			statusId: recordId.optional().describe('Status, from statuses.list.'),
			priorityId: recordId
				.optional()
				.describe('Priority, from priorities.list.'),
			typeId: recordId.optional().describe('Type, from types.list.'),
			sourceId: recordId.optional().describe('Source, from sources.list.'),
			tagIds: z
				.array(recordId)
				.min(1)
				.optional()
				.describe('Tags, from tags.list.'),
			cc: z
				.array(email)
				.min(1)
				.optional()
				.describe('Email addresses for a copy.'),
			bcc: z
				.array(email)
				.min(1)
				.optional()
				.describe('Email addresses for a hidden copy.'),
			editMethod: z
				.enum(['html', 'markdown'])
				.optional()
				.describe('How the text is written.'),
		})
		.refine(
			({ customerId, customerEmail }) =>
				(customerId === undefined) !== (customerEmail === undefined),
			'Give customerId or customerEmail, and not both',
		),
	'tickets.markRead': z.strictObject({ ticketId: recordId }),
	'tickets.markUnread': z.strictObject({ ticketId: recordId }),
	'tickets.get': z.strictObject({
		ticketId: recordId,
		includes: z
			.array(word)
			.min(1)
			.optional()
			.describe(
				'Records to add under included, such as customers, users, inboxes, messages, files, tags, companies or ticketstatuses.',
			),
	}),
	'tickets.update': z
		.strictObject({
			ticketId: recordId,
			subject: z.string().min(1).optional().describe('New subject.'),
			priorityId: recordId
				.optional()
				.describe('Priority, from priorities.list.'),
			typeId: recordId.optional().describe('Type, from types.list.'),
			sourceId: recordId.optional().describe('Source, from sources.list.'),
			addTagIds: z
				.array(recordId)
				.min(1)
				.optional()
				.describe('Tags to add. The others stay.'),
			removeTagIds: z
				.array(recordId)
				.min(1)
				.optional()
				.describe('Tags to take off.'),
		})
		.refine(
			({ ticketId: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			({ addTagIds = [], removeTagIds = [] }) =>
				!addTagIds.some((tag) =>
					removeTagIds.some((other) => String(other) === String(tag)),
				),
			'The same tag is in addTagIds and removeTagIds',
		),
	'tickets.assign': z.strictObject({
		ticketId: recordId,
		agentId: recordId.describe('Agent who takes it, from users.list.'),
	}),
	'tickets.setStatus': z.strictObject({
		ticketId: recordId,
		statusId: recordId.describe('New status, from statuses.list.'),
	}),
	'tickets.moveToInbox': z.strictObject({
		ticketId: recordId,
		inboxId: recordId.describe('Inbox it moves to, from inboxes.list.'),
	}),
	'tickets.setCustomer': z.strictObject({
		ticketId: recordId,
		customerId: recordId.describe('New customer, from customers.search.'),
	}),
	'tickets.delete': z.strictObject({ ticketId: recordId }),
	'tickets.downloadAllFiles': z.strictObject({ ticketId: recordId }),
	'tickets.restore': z.strictObject({ ticketId: recordId }),
	'tickets.getSignature': z.strictObject({ ticketId: recordId }),
	'tickets.undoSend': z.strictObject({ ticketId: recordId }),
	'tickets.listCopies': z.strictObject({ ticketId: recordId }),
	'tickets.downloadFile': z.strictObject({
		ticketId: recordId,
		fileId: recordId,
	}),
	'messages.list': z.strictObject({
		ticketId: recordId,
		filter: filter
			.optional()
			.describe(
				'Filter by any of: assigningUser, contact, createdAt, deletedAt, deletedBy, editMethod, emailMessageId, happinessrating, helpdoc, htmlBody, id, isPinned, mergedAt, state, status, taskId, textBody, threadType, ticket, updatedAt, updatedBy, viewedByCustomerAt.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, status, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(
				z.enum([
					'contacts',
					'customers',
					'files',
					'happinessratings',
					'metadata',
					'reviewcomments',
					'sentiments',
					'slathreads',
					'suggestedresponses',
					'ticketstatuses',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'messages.reply': z.strictObject({
		ticketId: recordId,
		message: body.describe('Text, as HTML unless editMethod is markdown.'),
		to: z
			.array(email)
			.min(1)
			.optional()
			.describe(
				'Email addresses it goes to. They need not be the customer. Left out, Desk picks who gets it.',
			),
		cc: z
			.array(email)
			.min(1)
			.optional()
			.describe('Email addresses for a copy.'),
		bcc: z
			.array(email)
			.min(1)
			.optional()
			.describe('Email addresses for a hidden copy.'),
		statusId: recordId
			.optional()
			.describe(
				'Status the ticket gets with it. With solved, the customer can be asked for a rating by email.',
			),
		editMethod: z
			.enum(['html', 'markdown'])
			.optional()
			.describe('How the text is written.'),
	}),
	'messages.addNote': z.strictObject({
		ticketId: recordId,
		message: body.describe(
			'A remark for the team. Text, as HTML unless editMethod is markdown.',
		),
		mentionIds: z
			.array(recordId)
			.min(1)
			.optional()
			.describe('Agents to notify, from users.list.'),
		isPinned: z
			.boolean()
			.optional()
			.describe('true to keep it at the top of the ticket.'),
		editMethod: z
			.enum(['html', 'markdown'])
			.optional()
			.describe('How the text is written.'),
	}),
	'messages.saveDraft': z.strictObject({
		ticketId: recordId,
		message: body.describe('Text, as HTML unless editMethod is markdown.'),
		to: z
			.array(email)
			.min(1)
			.optional()
			.describe(
				'Email addresses it goes to. They need not be the customer. Left out, Desk picks who gets it.',
			),
		cc: z
			.array(email)
			.min(1)
			.optional()
			.describe('Email addresses for a copy.'),
		bcc: z
			.array(email)
			.min(1)
			.optional()
			.describe('Email addresses for a hidden copy.'),
		editMethod: z
			.enum(['html', 'markdown'])
			.optional()
			.describe('How the text is written.'),
	}),
	'messages.update': z.strictObject({
		ticketId: recordId,
		messageId: recordId,
		message: body.describe(
			'New text. HTML, or Markdown when the message was written that way.',
		),
	}),
	'messages.updateAndResend': z.strictObject({
		ticketId: recordId,
		messageId: recordId,
		message: body.describe(
			'New text. HTML, or Markdown when the message was written that way.',
		),
	}),
	'messages.delete': z.strictObject({
		ticketId: recordId,
		messageId: recordId,
	}),
	'messages.deleteDraft': z.strictObject({ ticketId: recordId }),
	'tickets.listActivities': z.strictObject({
		filter: filter.optional().describe('Filter by any of: createdAt, id.'),
		orderBy: order
			.optional()
			.describe('Field to sort by, such as createdAt, id.'),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(
				z.enum([
					'customers',
					'messages',
					'ticketpriorities',
					'tickets',
					'ticketsources',
					'ticketstatuses',
					'tickettypes',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'sources.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: createdAt, createdBy, deletedAt, deletedBy, displayOrder, icon, id, name, state, ticketCount, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, displayOrder, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'statuses.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: code, color, createdAt, createdBy, deletedAt, deletedBy, displayOrder, icon, id, name, state, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, displayOrder, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'statuses.create': z.strictObject({
		name: z.string().min(1).describe('Name of the status.'),
		color: z.string().min(1).optional().describe('Color, such as #2f80ed.'),
		displayOrder: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Place in the list.'),
	}),
	'statuses.get': z.strictObject({
		statusId: recordId,
		includes: z
			.array(z.enum(['users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'statuses.update': z
		.strictObject({
			statusId: recordId,
			name: z.string().min(1).optional().describe('New name.'),
			color: z.string().min(1).optional().describe('Color, such as #2f80ed.'),
			displayOrder: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Place in the list.'),
		})
		.refine(
			({ statusId: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'insights.listSummaries': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: createdAt, createdBy, deletedAt, deletedBy, id, state, summary, ticket, tickets.id, type, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe('Field to sort by, such as updatedAt, createdAt, state, id.'),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['jobstatuses', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'insights.getSummary': z.strictObject({
		summaryId: recordId,
		includes: z
			.array(z.enum(['jobstatuses', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'templates.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: addToNewInboxes, body, createdAt, createdBy, deletedAt, deletedBy, description, id, name, priority, source, state, status, subject, type, updatedAt, updatedBy, user.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, subject, status, priority, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(
				z.enum([
					'customfields',
					'files',
					'inboxes',
					'tags',
					'ticketpriorities',
					'ticketstatuses',
					'tickettemplatecustomfields',
					'tickettypes',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'templates.get': z.strictObject({
		templateId: recordId,
		includes: z
			.array(
				z.enum([
					'customfields',
					'files',
					'inboxes',
					'tags',
					'ticketpriorities',
					'ticketstatuses',
					'tickettemplatecustomfields',
					'tickettypes',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'types.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: createdAt, createdBy, default, displayOrder, enabledForFutureInboxes, id, name, state, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, displayOrder, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['inboxes', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'types.create': z.strictObject({
		name: z.string().min(1).describe('Name of the type.'),
		displayOrder: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Place in the list.'),
		enabledForFutureInboxes: z
			.boolean()
			.optional()
			.describe('true to offer it in inboxes that are added later.'),
	}),
	'types.get': z.strictObject({
		typeId: recordId,
		includes: z
			.array(z.enum(['inboxes', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'types.update': z
		.strictObject({
			typeId: recordId,
			name: z.string().min(1).optional().describe('New name.'),
			displayOrder: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Place in the list.'),
		})
		.refine(
			({ typeId: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'timelogs.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: billable, createdAt, createdBy, date, deletedAt, deletedBy, description, id, project, projectstimelog, seconds, state, task, ticket, timelogs_id, timezoneOffset, updatedAt, updatedBy, user.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, date, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(z.enum(['tickets', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'timelogs.create': z.strictObject({
		ticketId: recordId.describe('Ticket the time is for.'),
		seconds: z
			.number()
			.int()
			.min(1)
			.describe('Time spent, in seconds. 1800 is half an hour.'),
		date: moment.describe('When the work was done, with its zone.'),
		description: z.string().min(1).optional().describe('What was done.'),
		billable: z.boolean().describe('true when the customer pays for it.'),
		userId: recordId
			.optional()
			.describe(
				'Agent who did the work. Only administrators can log time for somebody else.',
			),
	}),
	'timelogs.get': z.strictObject({
		timelogId: recordId,
		includes: z
			.array(z.enum(['tickets', 'users', 'all']))
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'timelogs.update': z
		.strictObject({
			timelogId: recordId,
			seconds: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Time spent, in seconds. 1800 is half an hour.'),
			date: moment
				.optional()
				.describe('When the work was done, with its zone.'),
			description: z.string().min(1).optional().describe('What was done.'),
			billable: z
				.boolean()
				.optional()
				.describe('true when the customer pays for it.'),
		})
		.refine(
			({ timelogId: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'timelogs.delete': z.strictObject({ timelogId: recordId }),
	'insights.listTrends': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: autoSuggestedRepliesEnabled, createdAt, createdBy, deletedAt, deletedBy, description, id, name, state, ticketCount, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'insights.getTrend': z.strictObject({ trendId: recordId }),
	'triggers.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: addToNewInboxes, agentHasAccess, createdAt, createdBy, deletedAt, deletedBy, description, id, isShared, isSystem, name, state, type, updatedAt, updatedBy.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, name, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(
				z.enum([
					'conditions',
					'customfieldoptions',
					'inboxes',
					'tickets',
					'triggeractions',
					'triggernotifications',
					'triggertasktemplates',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
	}),
	'triggers.get': z.strictObject({
		triggerId: recordId,
		includes: z
			.array(
				z.enum([
					'conditions',
					'customfieldoptions',
					'inboxes',
					'tickets',
					'triggeractions',
					'triggernotifications',
					'triggertasktemplates',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'users.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Filter by any of: autoFollowOnCC, avatarURL, createdAt, createdBy, editMethod, email, firstName, firstname, id, inboxes.id, isPartTime, lastName, lastname, reviewer, role, sendPushNotifications, sendWebNotifications, state, ticketReplyRedirect, trainingWheelsEnrollment, triggers.id, updatedAt, updatedBy, users.ontraining.',
			),
		orderBy: order
			.optional()
			.describe(
				'Field to sort by, such as updatedAt, createdAt, lastName, email, state, id.',
			),
		orderMode: z.enum(['asc', 'desc']).optional().describe('asc or desc.'),
		includes: z
			.array(
				z.enum([
					'inboxes',
					'permissionusers',
					'trainingwheelsenrollments',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many to give on a page. pagination.pageSize shows what Desk used.',
			),
		includeArchived: z
			.boolean()
			.optional()
			.describe('true to list archived agents too.'),
	}),
	'users.get': z.strictObject({
		userId: recordId,
		includes: z
			.array(
				z.enum([
					'inboxes',
					'permissionusers',
					'trainingwheelsenrollments',
					'users',
					'all',
				]),
			)
			.min(1)
			.optional()
			.describe('Records to add under included.'),
	}),
	'users.countReplies': z.strictObject({ userId: recordId }),
};

export const teamworkdeskEndpointOutputSchemas = {
	'businessHours.list': z.looseObject({
		businesshours: z.array(businessHourReply),
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
	}),
	'businessHours.get': z.looseObject({
		businesshour: businessHourReply,
		included: z.record(z.string(), z.array(open)).nullish(),
	}),
	'cannedResponses.list': z.looseObject({
		cannedresponses: z.array(cannedResponseReply),
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
	}),
	'cannedResponses.create': z
		.looseObject({
			cannedresponse: cannedResponseReply,
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ cannedresponse: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'cannedResponses.get': z.looseObject({
		cannedresponse: cannedResponseReply,
		included: z.record(z.string(), z.array(open)).nullish(),
	}),
	'cannedResponses.update': z
		.looseObject({
			cannedresponse: cannedResponseReply,
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ cannedresponse: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'cannedResponses.delete': z.null(),
	'companies.list': z.looseObject({
		companies: z.array(companyReply),
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
	}),
	'companies.create': z
		.looseObject({
			company: companyReply,
			createInProjects: flag.nullish(),
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ company: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'companies.get': z.looseObject({
		company: companyReply,
		createInProjects: flag.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
	}),
	'companies.update': z
		.looseObject({
			company: companyReply,
			createInProjects: flag.nullish(),
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ company: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'companies.setTicketAccess': z
		.looseObject({
			company: companyReply,
			createInProjects: flag.nullish(),
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ company: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'companies.delete': z.null(),
	'customers.list': z.looseObject({
		customers: z.array(customerReply),
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
	}),
	'customers.create': z
		.looseObject({
			customer: customerReply,
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ customer: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'customers.createAndWelcome': z
		.looseObject({
			customer: customerReply,
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ customer: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'customers.get': z.looseObject({
		customer: customerReply,
		included: z.record(z.string(), z.array(open)).nullish(),
	}),
	'customers.update': z
		.looseObject({
			customer: customerReply,
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ customer: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'customers.setEmail': z
		.looseObject({
			customer: customerReply,
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ customer: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'customers.setCompany': z
		.looseObject({
			customer: customerReply,
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ customer: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'customers.delete': z.null(),
	'customers.resendWelcome': z
		.looseObject({
			customer: customerReply,
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ customer: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'customers.restore': z
		.looseObject({
			customer: customerReply,
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ customer: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'customFields.listOptions': z.looseObject({
		customfieldoptions: z.array(customFieldOptionReply),
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
	}),
	'customFields.list': z.looseObject({
		customfields: z.array(customFieldReply),
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
	}),
	'customFields.get': z.looseObject({
		customfield: customFieldReply,
		included: z.record(z.string(), z.array(open)).nullish(),
	}),
	'ratings.listOptions': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		happinessratingoptions: z.array(happinessRatingOptionReply),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
	}),
	'ratings.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		happinessratings: z.array(happinessRatingReply),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
	}),
	'ratings.get': z.looseObject({
		happinessrating: happinessRatingReply,
		included: z.record(z.string(), z.array(open)).nullish(),
	}),
	'helpDocs.listCategories': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		helpdocscategories: z.array(helpdocsCategoryReply),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
	}),
	'helpDocs.createCategory': z
		.looseObject({
			helpdocscategory: helpdocsCategoryReply,
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ helpdocscategory: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'helpDocs.getCategory': z.looseObject({
		helpdocscategory: helpdocsCategoryReply,
		included: z.record(z.string(), z.array(open)).nullish(),
	}),
	'helpDocs.updateCategory': z
		.looseObject({
			helpdocscategory: helpdocsCategoryReply,
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ helpdocscategory: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'helpDocs.deleteCategory': z.null(),
	'helpDocs.listSites': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		helpdocssites: z.array(helpdocsSiteReply),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
	}),
	'helpDocs.getSite': z.looseObject({
		helpdocssite: helpdocsSiteReply,
		included: z.record(z.string(), z.array(open)).nullish(),
	}),
	'helpDocs.createArticle': z
		.looseObject({
			helpdocarticle: helpdocArticleReply,
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ helpdocarticle: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'helpDocs.getArticle': z.looseObject({
		helpdocarticle: helpdocArticleReply,
		included: z.record(z.string(), z.array(open)).nullish(),
	}),
	'helpDocs.updateArticle': z
		.looseObject({
			helpdocarticle: helpdocArticleReply,
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ helpdocarticle: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'helpDocs.setArticleStatus': z
		.looseObject({
			helpdocarticle: helpdocArticleReply,
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ helpdocarticle: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'helpDocs.deleteArticle': z.null(),
	'helpDocs.listArticles': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		helpdocarticles: z.array(helpdocArticleReply),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
	}),
	'inboxes.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		inboxes: z.array(inboxReply),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		newTicketCounts: open.nullish(),
		pagination: paginationReply.nullish(),
	}),
	'inboxes.get': z.looseObject({
		customDKIM: text.nullish(),
		inbox: inboxReply,
		included: z.record(z.string(), z.array(open)).nullish(),
		ticketcounts: open.nullish(),
	}),
	'inboxes.getSyncStatus': z.looseObject({
		active: flag.nullish(),
		authExpiresAt: text.nullish(),
		authObtainedAt: text.nullish(),
		email: text.nullish(),
		id: text,
		mailboxAddress: text.nullish(),
		name: text.nullish(),
		name2: text.nullish(),
		parentId: text.nullish(),
		serverUrl: text.nullish(),
		serverUrl2: text.nullish(),
		serviceType: text.nullish(),
		timezone: text.nullish(),
		tokenError: text.nullish(),
		tokenIssuedAt: text.nullish(),
		tokenStatus: text.nullish(),
		type: text.nullish(),
		userId: text.nullish(),
	}),
	'inboxes.getCounts': z.looseObject({
		inboxcounts: z.array(ticketCountReply),
		scheduled: z.array(ticketCountReply).nullish(),
		sharedcounts: z.array(ticketCountReply).nullish(),
		suggestedreplycounts: z.array(ticketCountReply).nullish(),
		trainingwheelcounts: z.array(ticketCountReply).nullish(),
	}),
	'users.getMe': z.looseObject({
		included: z.record(z.string(), z.array(open)).nullish(),
		user: userReply,
	}),
	'notifications.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		notifications: z.array(notificationReply),
		pagination: paginationReply.nullish(),
	}),
	'notifications.markAllRead': z.null(),
	'notifications.countUnread': z.looseObject({ unreadCount: count }),
	'scheduledReplies.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		scheduledemails: z.array(scheduledEmailReply),
	}),
	'scheduledReplies.get': z.looseObject({
		included: z.record(z.string(), z.array(open)).nullish(),
		scheduledemail: scheduledEmailReply,
		sendNow: flag.nullish(),
	}),
	'scheduledReplies.cancel': z.null(),
	'customers.search': z.looseObject({
		customers: z.array(customerReply),
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
	}),
	'helpDocs.searchArticles': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		helpdocarticles: z.array(helpdocArticleReply),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
	}),
	'tickets.search': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		tickets: z.array(ticketReply),
	}),
	'tickets.listShared': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		sharedtickets: z.array(sharedTicketReply),
	}),
	'tickets.share': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			sharedticket: sharedTicketReply,
		})
		.refine(
			({ sharedticket: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'slas.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		slas: z.array(slaReply),
	}),
	'slas.get': z.looseObject({
		included: z.record(z.string(), z.array(open)).nullish(),
		sla: slaReply,
	}),
	'slas.getBreachOfTicket': slabreachApibodyReply,
	'slas.checkTicket': slabreachApibodyReply,
	'views.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		smartinboxes: z.array(smartInboxReply),
	}),
	'views.get': z.looseObject({
		included: z.record(z.string(), z.array(open)).nullish(),
		smartinbox: smartInboxReply,
	}),
	'views.listTickets': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		tickets: z.array(ticketReply),
	}),
	'views.getCounts': z.looseObject({
		smartinboxes: z.array(smartInboxCountsReply),
	}),
	'spamRules.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		spamlists: z.array(spamListReply),
	}),
	'spamRules.create': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			spamlist: spamListReply,
		})
		.refine(
			({ spamlist: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'spamRules.delete': z.null(),
	'insights.listSuggestedReplies': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		suggestedResponses: z.array(suggestedResponseReply),
	}),
	'insights.getSuggestedReply': z.looseObject({
		included: z.record(z.string(), z.array(open)).nullish(),
		suggestedResponse: suggestedResponseReply,
	}),
	'tags.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		tags: z.array(tagReply),
	}),
	'tags.create': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			tag: tagReply,
		})
		.refine(
			({ tag: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'tags.get': z.looseObject({
		included: z.record(z.string(), z.array(open)).nullish(),
		tag: tagReply,
	}),
	'tags.update': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			tag: tagReply,
		})
		.refine(
			({ tag: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'tags.delete': z.null(),
	'tags.merge': z.null(),
	'priorities.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		ticketpriorities: z.array(ticketPriorityReply),
	}),
	'priorities.create': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			ticketpriority: ticketPriorityReply,
		})
		.refine(
			({ ticketpriority: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'priorities.get': z.looseObject({
		included: z.record(z.string(), z.array(open)).nullish(),
		ticketpriority: ticketPriorityReply,
	}),
	'priorities.update': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			ticketpriority: ticketPriorityReply,
		})
		.refine(
			({ ticketpriority: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'reminders.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		ticketreminders: z.array(ticketReminderReply),
	}),
	'reminders.create': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			ticketreminder: ticketReminderReply,
		})
		.refine(
			({ ticketreminder: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'reminders.get': z.looseObject({
		included: z.record(z.string(), z.array(open)).nullish(),
		ticketreminder: ticketReminderReply,
	}),
	'reminders.update': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			ticketreminder: ticketReminderReply,
		})
		.refine(
			({ ticketreminder: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'reminders.delete': z.null(),
	'tickets.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		tickets: z.array(ticketReply),
	}),
	'tickets.create': z
		.looseObject({
			delayed: flag.nullish(),
			included: z.record(z.string(), z.array(open)).nullish(),
			ticket: ticketReply,
		})
		.refine(
			({ ticket: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'tickets.createAndEmail': z
		.looseObject({
			delayed: flag.nullish(),
			included: z.record(z.string(), z.array(open)).nullish(),
			ticket: ticketReply,
		})
		.refine(
			({ ticket: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'tickets.markRead': z.null(),
	'tickets.markUnread': z.null(),
	'tickets.get': z.looseObject({
		delayed: flag.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		ticket: ticketReply,
	}),
	'tickets.update': z
		.looseObject({
			delayed: flag.nullish(),
			included: z.record(z.string(), z.array(open)).nullish(),
			ticket: ticketReply,
		})
		.refine(
			({ ticket: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'tickets.assign': z
		.looseObject({
			delayed: flag.nullish(),
			included: z.record(z.string(), z.array(open)).nullish(),
			ticket: ticketReply,
		})
		.refine(
			({ ticket: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'tickets.setStatus': z
		.looseObject({
			delayed: flag.nullish(),
			included: z.record(z.string(), z.array(open)).nullish(),
			ticket: ticketReply,
		})
		.refine(
			({ ticket: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'tickets.moveToInbox': z
		.looseObject({
			delayed: flag.nullish(),
			included: z.record(z.string(), z.array(open)).nullish(),
			ticket: ticketReply,
		})
		.refine(
			({ ticket: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'tickets.setCustomer': z
		.looseObject({
			delayed: flag.nullish(),
			included: z.record(z.string(), z.array(open)).nullish(),
			ticket: ticketReply,
		})
		.refine(
			({ ticket: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'tickets.delete': z.null(),
	'tickets.downloadAllFiles': FileOutputSchema,
	'tickets.restore': z
		.looseObject({
			delayed: flag.nullish(),
			included: z.record(z.string(), z.array(open)).nullish(),
			ticket: ticketReply,
		})
		.refine(
			({ ticket: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'tickets.getSignature': z.looseObject({ signature: text }),
	'tickets.undoSend': z.null(),
	'tickets.listCopies': z.looseObject({ copies: z.array(ticketCopyReply) }),
	'tickets.downloadFile': FileOutputSchema,
	'messages.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		messages: z.array(threadReply),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
	}),
	'messages.reply': z
		.looseObject({
			message: threadReply.nullish(),
			thread: threadReply.nullish(),
			ticket: ticketReply.nullish(),
			delayed: flag.nullish(),
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ message, thread, ticket }) =>
				Boolean(message?.id ?? thread?.id ?? ticket?.id),
			'The answer names no message',
		),
	'messages.addNote': z
		.looseObject({
			message: threadReply.nullish(),
			thread: threadReply.nullish(),
			ticket: ticketReply.nullish(),
			delayed: flag.nullish(),
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ message, thread, ticket }) =>
				Boolean(message?.id ?? thread?.id ?? ticket?.id),
			'The answer names no message',
		),
	'messages.saveDraft': z
		.looseObject({
			message: threadReply.nullish(),
			thread: threadReply.nullish(),
			ticket: ticketReply.nullish(),
			delayed: flag.nullish(),
			included: z.record(z.string(), z.array(open)).nullish(),
		})
		.refine(
			({ message, thread, ticket }) =>
				Boolean(message?.id ?? thread?.id ?? ticket?.id),
			'The answer names no message',
		),
	'messages.update': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			message: threadReply,
		})
		.refine(
			({ message: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'messages.updateAndResend': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			message: threadReply,
		})
		.refine(
			({ message: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'messages.delete': z.null(),
	'messages.deleteDraft': z.null(),
	'tickets.listActivities': z.looseObject({
		activities: z.array(ticketActivityReply),
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
	}),
	'sources.list': ticketSourcesApibodyReply.refine(
		({ ticketsources, ticketSources }) =>
			Boolean(ticketsources ?? ticketSources),
		'The answer holds no list',
	),
	'statuses.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		ticketstatuses: z.array(ticketStatusReply),
	}),
	'statuses.create': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			ticketstatus: ticketStatusReply,
		})
		.refine(
			({ ticketstatus: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'statuses.get': z.looseObject({
		included: z.record(z.string(), z.array(open)).nullish(),
		ticketstatus: ticketStatusReply,
	}),
	'statuses.update': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			ticketstatus: ticketStatusReply,
		})
		.refine(
			({ ticketstatus: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'insights.listSummaries': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		ticketsummaries: z.array(ticketSummaryReply),
	}),
	'insights.getSummary': z.looseObject({
		included: z.record(z.string(), z.array(open)).nullish(),
		ticketsummary: ticketSummaryReply,
	}),
	'templates.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		tickettemplates: z.array(ticketTemplateReply),
	}),
	'templates.get': z.looseObject({
		included: z.record(z.string(), z.array(open)).nullish(),
		tickettemplate: ticketTemplateReply,
	}),
	'types.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		tickettypes: z.array(ticketTypeReply),
	}),
	'types.create': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			tickettype: ticketTypeReply,
		})
		.refine(
			({ tickettype: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'types.get': z.looseObject({
		included: z.record(z.string(), z.array(open)).nullish(),
		tickettype: ticketTypeReply,
	}),
	'types.update': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			tickettype: ticketTypeReply,
		})
		.refine(
			({ tickettype: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'timelogs.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		timelogs: z.array(timelogReply),
	}),
	'timelogs.create': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			timelog: timelogReply,
		})
		.refine(
			({ timelog: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'timelogs.get': z.looseObject({
		included: z.record(z.string(), z.array(open)).nullish(),
		timelog: timelogReply,
	}),
	'timelogs.update': z
		.looseObject({
			included: z.record(z.string(), z.array(open)).nullish(),
			timelog: timelogReply,
		})
		.refine(
			({ timelog: record }) => Boolean(record.id),
			'The answer names no record',
		),
	'timelogs.delete': z.null(),
	'insights.listTrends': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		trends: z.array(trendReply),
	}),
	'insights.getTrend': z.looseObject({
		included: z.record(z.string(), z.array(open)).nullish(),
		trend: trendReply,
	}),
	'triggers.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		triggers: z.array(triggerReply),
	}),
	'triggers.get': z.looseObject({
		applyToExistingTickets: flag.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		jobId: text.nullish(),
		trigger: triggerReply,
		viewApplicableTickets: flag.nullish(),
	}),
	'users.list': z.looseObject({
		groups: aggregateGroupsReply.nullish(),
		included: z.record(z.string(), z.array(open)).nullish(),
		meta: z.looseObject({ page: paginationReply.nullish() }).nullish(),
		pagination: paginationReply.nullish(),
		users: z.array(userReply),
	}),
	'users.get': z.looseObject({
		included: z.record(z.string(), z.array(open)).nullish(),
		user: userReply,
	}),
	'users.countReplies': z.looseObject({
		count: count,
		remaining: count.nullish(),
	}),
};
