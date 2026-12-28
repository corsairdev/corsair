import { z } from 'zod';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Skilljar describes no fields here.
const map = z.record(z.string(), z.json());

const key = z
	.string()
	.regex(/^[0-9A-Za-z]+$/, 'A Skilljar ID has only letters and numbers');
/** Skilljar names other records by an object with their ID. */
const ref = z.strictObject({ id: key });
const domain = z
	.string()
	.regex(
		/^[0-9a-z][-.:0-9a-z]*$/,
		'Give the name of the domain only, such as learn.example.com',
	);
const mailDomain = z
	.string()
	.regex(
		/^[0-9A-Za-z-]+(\.[0-9A-Za-z-]+)+$/,
		'Give the part after the @ only, such as example.org',
	);
const PUBLIC_MAIL = new Set(
	'gmail.com googlemail.com live.com msn.com ymail.com rocketmail.com icloud.com me.com mac.com aol.com proton.me protonmail.com pm.me gmx.com gmx.de gmx.net gmx.at gmx.ch web.de mail.com email.com mail.ru bk.ru list.ru inbox.ru yandex.com yandex.ru qq.com foxmail.com 163.com 126.com sina.com zohomail.com fastmail.com hey.com tutanota.com tuta.io t-online.de freenet.de orange.fr free.fr laposte.net wanadoo.fr sfr.fr libero.it virgilio.it comcast.net verizon.net att.net sbcglobal.net bellsouth.net cox.net charter.net naver.com hanmail.net daum.net rediffmail.com btinternet.com sky.com virginmedia.com bigpond.com uol.com.br bol.com.br terra.com.br seznam.cz wp.pl o2.pl interia.pl onet.pl ukr.net mailinator.com'.split(
		' ',
	),
);
/** Anyone can get an address there, so a rule for it would let strangers in. */
const ownDomain = mailDomain.refine(
	(name) =>
		!PUBLIC_MAIL.has(name.toLowerCase()) &&
		!/^(?:yahoo|hotmail|outlook)\.[a-z]{2,3}(?:\.[a-z]{2})?$/i.test(name),
	'This is a public mail service. Anyone can get an address there and would join the group. Add single people with groups.addUser',
);
const moment = z.iso.datetime({ offset: true });

/** What Skilljar says it answers to a change is the change. A read gives email_domains. */
const mailRules = z.union([
	z.looseObject({ add: z.array(text) }),
	z.looseObject({ remove: z.array(text) }),
	z.looseObject({ email_domains: z.array(text) }),
]);

const given = (values: object) =>
	Object.values(values).some((value) => value !== undefined);
/** Whether something is given besides the IDs that say which record it is. */
const changes = (args: object, ids: readonly string[]) =>
	Object.entries(args).some(
		([name, value]) => value !== undefined && !ids.includes(name),
	);
const later = (start?: string, end?: string) =>
	start === undefined ||
	end === undefined ||
	Date.parse(end) > Date.parse(start);

/** Which field holds the content for each type of lesson. The other types have none. */
const CONTENT = {
	content_html: 'HTML',
	content_asset_id: 'ASSET',
	content_quiz_id: 'QUIZ',
	content_web_package_id: 'WEB_PACKAGE',
} as const;
/** Without a type, as in an update, only one kind of content can be meant. */
const fits = (
	args: { type?: string } & { [K in keyof typeof CONTENT]?: string | null },
) => {
	const kinds = Object.entries(CONTENT)
		.filter(([name]) => args[name as keyof typeof CONTENT] != null)
		.map(([, kind]) => kind);
	return (
		kinds.length < 2 &&
		(args.type === undefined || kinds.every((kind) => kind === args.type))
	);
};

const domainReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	catalog_title: text.nullish(),
	private: flag.nullish(),
	access: text.nullish(),
	access_code_message_html: text.nullish(),
	marketing_message: text.nullish(),
});
const signupFieldOptionReply = z.looseObject({
	id: id.nullish(),
	value: text.nullish(),
});
const signupFieldReply = z.looseObject({
	id: id.nullish(),
	type: text.nullish(),
	label: text.nullish(),
	help_text: text.nullish(),
	regex_validator: text.nullish(),
	regex_validator_error_text: text.nullish(),
	required: flag.nullish(),
	active: flag.nullish(),
	order: count.nullish(),
	options: z.array(signupFieldOptionReply).nullish(),
});
const personReply = z.looseObject({
	id: id.nullish(),
	email: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
});
const studentReply = z.looseObject({
	user: personReply.nullish(),
	registration_count: count.nullish(),
	completion_count: count.nullish(),
	signed_up_at: text.nullish(),
	latest_activity: text.nullish(),
	inactive_at: text.nullish(),
});
const namedReply = z.looseObject({ id: id.nullish(), name: text.nullish() });
const groupMembershipReply = z.looseObject({
	id: id.nullish(),
	group: namedReply.nullish(),
	joined_at: text.nullish(),
});
const courseSummaryReply = z.looseObject({
	id: id.nullish(),
	title: text.nullish(),
	lesson_count: count.nullish(),
	required_lesson_count: count.nullish(),
});
const courseProgressReply = z.looseObject({
	course_progress_id: id.nullish(),
	completed_lesson_count: count.nullish(),
	completed_required_lesson_count: count.nullish(),
	completed_at: text.nullish(),
	latest_activity: text.nullish(),
	score: count.nullish(),
	max_score: count.nullish(),
	credits_earned: text.nullish(),
	credit_unit_plural: text.nullish(),
	success_status: text.nullish(),
});
const certificateReply = z.looseObject({
	code: text.nullish(),
	validate_url: text.nullish(),
	issued_at: text.nullish(),
	expires_at: text.nullish(),
});
const userEnrollmentReply = z.looseObject({
	course_progress_id: id.nullish(),
	active: flag.nullish(),
	expires_at: text.nullish(),
	enrollment_id: id.nullish(),
});
const studentCourseReply = z.looseObject({
	published_course_id: id.nullish(),
	domain_name: text.nullish(),
	enrolled_at: text.nullish(),
	enrollment_id: id.nullish(),
	course: courseSummaryReply.nullish(),
	course_progress: courseProgressReply.nullish(),
	certificate: certificateReply.nullish(),
	all_enrollments: z.array(userEnrollmentReply).nullish(),
});
const titledReply = z.looseObject({ id: id.nullish(), title: text.nullish() });
const userLessonProgressLessonProgressReply = z.looseObject({
	view_count: count.nullish(),
	last_viewed_on: text.nullish(),
	completed_at: text.nullish(),
	success_status: text.nullish(),
	score: count.nullish(),
	max_score: count.nullish(),
	custom_data: text.nullish(),
	lesson_progress_id: id.nullish(),
});
const studentLessonReply = z.looseObject({
	lesson: titledReply.nullish(),
	lesson_progress: userLessonProgressLessonProgressReply.nullish(),
});
const userPublishedPathSummaryReply = z.looseObject({
	id: id.nullish(),
	title: text.nullish(),
	course_count: count.nullish(),
});
const studentPathProgressReply = z.looseObject({
	path_progress_id: id.nullish(),
	completed_course_count: count.nullish(),
	completed_required_course_count: count.nullish(),
	completed_at: text.nullish(),
	latest_activity: text.nullish(),
});
const studentPathReply = z.looseObject({
	published_path_id: id.nullish(),
	domain_name: text.nullish(),
	enrolled_at: text.nullish(),
	expires_at: text.nullish(),
	active: flag.nullish(),
	enrollment_id: id.nullish(),
	published_path: userPublishedPathSummaryReply.nullish(),
	published_path_progress: studentPathProgressReply.nullish(),
});
const studentPlanReply = z.looseObject({
	plan_id: id.nullish(),
	domain_name: text.nullish(),
	enrolled_at: text.nullish(),
	expires_at: text.nullish(),
	active: flag.nullish(),
	enrollment_id: id.nullish(),
	plan: titledReply.nullish(),
});
const fullPersonReply = z.looseObject({
	id: id.nullish(),
	email: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	full_name: text.nullish(),
});
const accessCodeReply = z.looseObject({
	id: id.nullish(),
	code: text.nullish(),
	pool: namedReply.nullish(),
});
const signupFieldSummaryReply = z.looseObject({
	id: id.nullish(),
	label: text.nullish(),
});
const userSignupFieldValueReply = z.looseObject({
	signup_field: signupFieldSummaryReply.nullish(),
	value: text.nullish(),
});
const memberReply = z.looseObject({
	user: fullPersonReply.nullish(),
	active: flag.nullish(),
	marketing_optin: flag.nullish(),
	enrolled_at: text.nullish(),
	expires_at: text.nullish(),
	access_code: accessCodeReply.nullish(),
	signup_fields: z.array(userSignupFieldValueReply).nullish(),
});
const inviteReply = z.looseObject({
	id: id.nullish(),
	sent_at: text.nullish(),
	used_at: text.nullish(),
	invite_url: text.nullish(),
});
const courseReply = z.looseObject({
	id: id.nullish(),
	enforce_sequential_navigation: flag.nullish(),
	long_description_html: text.nullish(),
	short_description: text.nullish(),
	title: text.nullish(),
	labels: z.array(text).nullish(),
	draft_origin_id: id.nullish(),
	promo_image_url: text.nullish(),
	display_course_and_lesson_time: flag.nullish(),
	manual_course_time: text.nullish(),
	display_manual_course_time: flag.nullish(),
	course_and_lesson_time_format: text.nullish(),
	course_time: text.nullish(),
	created_at: text.nullish(),
	modified_at: text.nullish(),
	average_rating: count.nullish(),
});
const labelLinkReply = z.looseObject({ label: namedReply.nullish() });
const lessonReply = z.looseObject({
	id: id.nullish(),
	content_asset_id: id.nullish(),
	content_html: text.nullish(),
	content_quiz_id: id.nullish(),
	content_web_package_id: id.nullish(),
	course_id: id.nullish(),
	description_html: text.nullish(),
	display_fullscreen: flag.nullish(),
	optional: flag.nullish(),
	order: count.nullish(),
	search_keywords: text.nullish(),
	time_seconds: count.nullish(),
	title: text.nullish(),
	tooltip_html: text.nullish(),
	type: text.nullish(),
});
const lessonContentItemReply = z.looseObject({
	id: id.nullish(),
	content_asset_id: id.nullish(),
	content_html: text.nullish(),
	content_quiz_id: id.nullish(),
	content_rating_id: id.nullish(),
	header: text.nullish(),
	lesson_id: id.nullish(),
	order: count.nullish(),
	type: text.nullish(),
});
const assetReply = z.looseObject({
	id: id.nullish(),
	type: text.nullish(),
	embed_link_url: text.nullish(),
	download_url: text.nullish(),
	name: text.nullish(),
	aspect_ratio: text.nullish(),
	sync_completion: flag.nullish(),
});
const webPackageReply = z.looseObject({
	id: id.nullish(),
	type: text.nullish(),
	download_url: text.nullish(),
	redirect_on_completion: flag.nullish(),
	state: text.nullish(),
	sync_completion: flag.nullish(),
	title: text.nullish(),
});
const quizReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	html: text.nullish(),
	passing_percentage_correct: count.nullish(),
	show_results_on_failure: flag.nullish(),
	max_attempts: count.nullish(),
	require_correct_response: flag.nullish(),
	randomize_questions: flag.nullish(),
	limit_question_count: count.nullish(),
	randomize_answers: flag.nullish(),
	time_limit_seconds: count.nullish(),
	show_question_feedback: flag.nullish(),
	alignment: text.nullish(),
});
const answerReply = z.looseObject({
	id: id.nullish(),
	answer_text: text.nullish(),
	correct: flag.nullish(),
	order: count.nullish(),
});
const questionInQuizReply = z.looseObject({
	id: id.nullish(),
	html: text.nullish(),
	case_sensitive: flag.nullish(),
	requires_manual_grading: flag.nullish(),
	correct_answer_feedback_html: text.nullish(),
	incorrect_answer_feedback_html: text.nullish(),
	answer_feedback_html: text.nullish(),
	is_graded: flag.nullish(),
	is_optional: flag.nullish(),
	type: text.nullish(),
	order: count.nullish(),
	answers: z.array(answerReply).nullish(),
});
const questionBankAssignmentReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	order: count.nullish(),
	randomize_questions: flag.nullish(),
	limit_question_count: count.nullish(),
	question_count: count.nullish(),
	quiz_association_count: count.nullish(),
});
const questionBankReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	question_count: count.nullish(),
	quiz_association_count: count.nullish(),
});
const priceReply = z.looseObject({
	amount: text.nullish(),
	currency_code: text.nullish(),
});
const offerReply = z.looseObject({
	id: id.nullish(),
	course_series_id: id.nullish(),
	published_path_id: id.nullish(),
	published_course_id: id.nullish(),
	plan_id: id.nullish(),
	domain_name: text.nullish(),
	offer_type: text.nullish(),
	price_cents: count.nullish(),
	currency_code: text.nullish(),
	price_credits: count.nullish(),
	sku: text.nullish(),
	max_quantity: count.nullish(),
	active: flag.nullish(),
	starts_at: text.nullish(),
	ends_at: text.nullish(),
	linked_to_plan: flag.nullish(),
	registration_open: flag.nullish(),
	registration_url: text.nullish(),
	price: priceReply.nullish(),
});
const publishedCourseReply = z.looseObject({
	id: id.nullish(),
	course: courseSummaryReply.nullish(),
	slug: text.nullish(),
	course_url: text.nullish(),
	hidden: flag.nullish(),
	strict_enforce_group_visibility: flag.nullish(),
	registration_required: flag.nullish(),
	registration_starts_at: text.nullish(),
	registration_ends_at: text.nullish(),
	restrict_access_start_end_dates: flag.nullish(),
	allow_self_service_reenroll: flag.nullish(),
	unique_progress_per_enrollment: flag.nullish(),
	require_all_prerequisites: flag.nullish(),
	timezone: text.nullish(),
	offer: offerReply.nullish(),
});
const nestedTagReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	slug: text.nullish(),
});
const tagLinkReply = z.looseObject({ tag: nestedTagReply.nullish() });
const idOnlyReply = z.looseObject({ id: id.nullish() });
const coursePrerequisiteReply = z.looseObject({
	published_course: idOnlyReply.nullish(),
});
const groupPrerequisiteReply = z.looseObject({
	student_group: namedReply.nullish(),
});
const groupVisibilityReply = z.looseObject({
	student_group: namedReply.nullish(),
	is_visible: flag.nullish(),
});
const enrollmentPurchaseReply = z.looseObject({
	order_id: id.nullish(),
	offer_price: priceReply.nullish(),
	purchase_price: priceReply.nullish(),
	quantity: count.nullish(),
	purchase_state: text.nullish(),
	payment_processor: text.nullish(),
	purchase_id: id.nullish(),
	purchased_at: text.nullish(),
	tax_price_cents: count.nullish(),
});
const enrollmentReply = z.looseObject({
	id: id.nullish(),
	user: personReply.nullish(),
	enrolled_at: text.nullish(),
	expires_at: text.nullish(),
	active: flag.nullish(),
	purchase: enrollmentPurchaseReply.nullish(),
	rating: count.nullish(),
	feedback: text.nullish(),
});
const pathContentReply = z.looseObject({
	id: id.nullish(),
	title: text.nullish(),
	promo_image_url: text.nullish(),
	short_description: text.nullish(),
	long_description_html: text.nullish(),
	header_html: text.nullish(),
	course_name_singular: text.nullish(),
	course_name_plural: text.nullish(),
	path_item_count: count.nullish(),
});
const publishedPathReply = z.looseObject({
	id: id.nullish(),
	slug: text.nullish(),
	path: pathContentReply.nullish(),
	path_url: text.nullish(),
	hidden: flag.nullish(),
	strict_enforce_group_visibility: flag.nullish(),
	offer: offerReply.nullish(),
	unique_progress_per_enrollment: flag.nullish(),
	created_at: text.nullish(),
	modified_at: text.nullish(),
});
const pathItemPublishedCourseSummaryReply = z.looseObject({
	id: id.nullish(),
	course_id: id.nullish(),
	slug: text.nullish(),
});
const pathItemReply = z.looseObject({
	id: id.nullish(),
	order: count.nullish(),
	published_course: pathItemPublishedCourseSummaryReply.nullish(),
});
const planReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	slug: text.nullish(),
	plan_url: text.nullish(),
	offer: offerReply.nullish(),
	hidden: flag.nullish(),
	short_description: text.nullish(),
});
const courseFamilyReply = z.looseObject({
	id: id.nullish(),
	title: text.nullish(),
	visible_on_catalog: flag.nullish(),
	series_url: text.nullish(),
	published_course_count: count.nullish(),
	offer: offerReply.nullish(),
});
const signupFieldOptionLinkReply = z.looseObject({
	id: id.nullish(),
	value: text.nullish(),
	domain_name: text.nullish(),
});
const signUpFieldRuleReply = z.looseObject({
	enforce: flag.nullish(),
	require_match_all: flag.nullish(),
	options: z.array(signupFieldOptionLinkReply).nullish(),
});
const groupReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	user_count: count.nullish(),
	discount_percent: count.nullish(),
	group_category_id: id.nullish(),
	sign_up_field_rule: signUpFieldRuleReply.nullish(),
	rule_email_domains: z.array(text).nullish(),
});
const groupUserReply = z.looseObject({
	user: personReply.nullish(),
	created_at: text.nullish(),
});
const instructorReply = z.looseObject({
	email: text.nullish(),
	name: text.nullish(),
	providers: z.array(text).nullish(),
});
const trainingSessionReply = z.looseObject({
	id: id.nullish(),
	instructor_email: text.nullish(),
	provider: text.nullish(),
	lesson: text.nullish(),
	multi_session_event: text.nullish(),
	display_name: text.nullish(),
	starts_at: text.nullish(),
	ends_at: text.nullish(),
	timezone: text.nullish(),
	description: text.nullish(),
	seats_total: count.nullish(),
	location: text.nullish(),
	post_registration_instructions: text.nullish(),
	event_link: text.nullish(),
	tags: z.array(text).nullish(),
});
const lessonOfCourseReply = z.looseObject({
	id: id.nullish(),
	title: text.nullish(),
	course: titledReply.nullish(),
});
const viltSessionReply = z.looseObject({
	id: id.nullish(),
	lesson: lessonOfCourseReply.nullish(),
	display_name: text.nullish(),
	instructor_name: text.nullish(),
	seats_total: count.nullish(),
	registration_count: count.nullish(),
});
const viltLocationReply = z.looseObject({
	name: text.nullish(),
	info_url: text.nullish(),
	is_active: flag.nullish(),
});
const trainingEventReply = z.looseObject({
	id: id.nullish(),
	vilt_session: viltSessionReply.nullish(),
	starts_at: text.nullish(),
	ends_at: text.nullish(),
	location: text.nullish(),
	event_location: viltLocationReply.nullish(),
	timezone: text.nullish(),
});
const registeredStudentReply = z.looseObject({
	id: id.nullish(),
	user: fullPersonReply.nullish(),
	lesson: lessonOfCourseReply.nullish(),
});
const registrationReply = z.looseObject({
	id: id.nullish(),
	attended: flag.nullish(),
	vilt_session: idOnlyReply.nullish(),
	student_lesson_progress: registeredStudentReply.nullish(),
	user: fullPersonReply.nullish(),
});
const licensePackageReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	license_count: count.nullish(),
	tracking_id: id.nullish(),
	start_date: text.nullish(),
	end_date: text.nullish(),
	domain_id: id.nullish(),
	license_seats_remaining: count.nullish(),
	offer_ids: z.array(id).nullish(),
	max_unique_seats: count.nullish(),
});
const licenseSeatReply = z.looseObject({
	id: id.nullish(),
	student: personReply.nullish(),
	enrolled_at: text.nullish(),
	active: flag.nullish(),
});
const promoCodePoolReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	active: flag.nullish(),
	starts_at: text.nullish(),
	expires_at: text.nullish(),
	expire_content: flag.nullish(),
	discount_type: text.nullish(),
	price_cents: count.nullish(),
	percent_off: count.nullish(),
	single_use_per_user: flag.nullish(),
});
const promoCodePoolOfferReply = z.looseObject({
	offers: z.array(offerReply).nullish(),
});
const promoCodeReply = z.looseObject({
	id: id.nullish(),
	code: text.nullish(),
	use_count: count.nullish(),
	max_uses: count.nullish(),
	active: flag.nullish(),
	promo_code_pool_id: id.nullish(),
});
const trainingCreditCodeReply = z.looseObject({
	id: id.nullish(),
	training_credit_code: text.nullish(),
	credits_used: count.nullish(),
	credits_total: count.nullish(),
	expiration_date: text.nullish(),
	expire_content: flag.nullish(),
	tracking_identifier: text.nullish(),
	available_to_all_students: flag.nullish(),
	student_groups: z.array(text).nullish(),
	available_for_all_offers: flag.nullish(),
	offers: z.array(text).nullish(),
});
const catalogPageReply = z.looseObject({
	id: id.nullish(),
	page_title: text.nullish(),
	slug: text.nullish(),
	short_description: text.nullish(),
	tile_callout: text.nullish(),
	hidden: flag.nullish(),
	strict_enforce_group_visibility: flag.nullish(),
	is_classic: flag.nullish(),
	url: text.nullish(),
	header_html: text.nullish(),
	tile_sort_method: text.nullish(),
	search_location: text.nullish(),
	search_behavior: text.nullish(),
	item_layout: text.nullish(),
});

export const skilljarEndpointInputSchemas = {
	'domains.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'domains.get': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
	}),
	'domains.listSignupFields': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'students.list': z.strictObject({
		email: z
			.email()
			.optional()
			.describe('Only the student with this email address'),
		first_name: z
			.string()
			.min(1)
			.optional()
			.describe('Only this first name. Capitals count'),
		last_name: z
			.string()
			.min(1)
			.optional()
			.describe('Only this last name. Capitals count'),
		is_inactive: z
			.boolean()
			.optional()
			.describe('true gives only inactive students, false only active ones'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'students.get': z.strictObject({
		user_id: key.describe('Student ID, from students.list or members.list'),
	}),
	'students.update': z
		.strictObject({
			user_id: key.describe('Student ID, from students.list or members.list'),
			email: z.email().max(254).optional().describe('The new email address'),
			first_name: z.string().max(50).optional().describe('First name'),
			last_name: z.string().max(50).optional().describe('Last name'),
		})
		.refine(
			(args) => changes(args, ['user_id']),
			'Give at least one value to change',
		),
	'students.anonymize': z.strictObject({
		user_id: key.describe('Student ID, from students.list or members.list'),
	}),
	'students.listGroups': z.strictObject({
		user_id: key.describe('Student ID, from students.list or members.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'students.listCourses': z.strictObject({
		user_id: key.describe('Student ID, from students.list or members.list'),
	}),
	'students.getCourse': z.strictObject({
		user_id: key.describe('Student ID, from students.list or members.list'),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
	}),
	'students.updateCourseProgress': z.strictObject({
		user_id: key.describe('Student ID, from students.list or members.list'),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		course_progress: z
			.strictObject({
				completed_at: moment.nullable().optional(),
				success_status: z.enum(['PASSED', 'FAILED']).nullable().optional(),
				score: z.number().int().min(0).max(2_147_483_647).nullable().optional(),
				max_score: z
					.number()
					.int()
					.min(0)
					.max(2_147_483_647)
					.nullable()
					.optional(),
				credits_earned: z.string().max(20).optional(),
				credit_unit_plural: z.string().max(40).optional(),
			})
			.refine(given, 'Give at least one value')
			.describe(
				'The values to set. completed_at alone marks the course complete, and null takes the completion back. Also success_status (PASSED or FAILED), score, max_score, credits_earned and credit_unit_plural, such as hours',
			),
	}),
	'students.listLessons': z.strictObject({
		user_id: key.describe('Student ID, from students.list or members.list'),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'students.getLesson': z.strictObject({
		user_id: key.describe('Student ID, from students.list or members.list'),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		lesson_id: key.describe('Lesson ID, from lessons.list'),
	}),
	'students.updateLessonProgress': z.strictObject({
		user_id: key.describe('Student ID, from students.list or members.list'),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		lesson_id: key.describe('Lesson ID, from lessons.list'),
		lesson_progress: z
			.strictObject({
				completed_at: moment.nullable().optional(),
				success_status: z.enum(['PASSED', 'FAILED']).nullable().optional(),
				score: z.number().int().min(0).max(2_147_483_647).nullable().optional(),
				max_score: z
					.number()
					.int()
					.min(0)
					.max(2_147_483_647)
					.nullable()
					.optional(),
			})
			.refine(given, 'Give at least one value')
			.describe(
				'The values to set. completed_at alone marks the lesson complete, and null takes the completion back. Also success_status (PASSED or FAILED), score and max_score',
			),
	}),
	'students.listPathEnrollments': z.strictObject({
		user_id: key.describe('Student ID, from students.list or members.list'),
	}),
	'students.listPlanEnrollments': z.strictObject({
		user_id: key.describe('Student ID, from students.list or members.list'),
	}),
	'members.list': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		user__email: z
			.email()
			.optional()
			.describe('Only the student with this email address'),
		user__first_name: z
			.string()
			.min(1)
			.optional()
			.describe('Only this first name. Capitals count'),
		user__last_name: z
			.string()
			.min(1)
			.optional()
			.describe('Only this last name. Capitals count'),
		active: z
			.boolean()
			.optional()
			.describe('true gives only active members, false only inactive ones'),
		signup_field_id: key
			.optional()
			.describe(
				'Only people who answered this question: an ID from domains.listSignupFields',
			),
		signup_field_label: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only people who answered the question with this label. Capitals count',
			),
		signup_field_value: z
			.string()
			.min(1)
			.optional()
			.describe('Only people with this answer. Capitals count'),
		include_signup_field_data: z
			.boolean()
			.optional()
			.describe('true adds the answers people gave when they signed up'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'members.add': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		user: z
			.strictObject({
				email: z.email().max(254),
				first_name: z.string().max(50).optional(),
				last_name: z.string().max(50).optional(),
			})
			.describe('The person: email, and if you like first_name and last_name'),
		active: z
			.boolean()
			.optional()
			.describe('false adds them without access to a private domain'),
		marketing_optin: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether the person agreed to marketing messages. Only what they really chose. null if they were not asked',
			),
		expires_at: moment
			.nullable()
			.optional()
			.describe('When their access to a private domain ends. null for never'),
	}),
	'members.get': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		user_id: key.describe('Student ID, from students.list or members.list'),
	}),
	'members.update': z
		.strictObject({
			domain_name: domain.describe(
				'Name of the domain, such as learn.example.com, from domains.list',
			),
			user_id: key.describe('Student ID, from students.list or members.list'),
			active: z
				.boolean()
				.optional()
				.describe('false takes away access to a private domain'),
			expires_at: moment
				.nullable()
				.optional()
				.describe('When their access ends. null for never'),
			access_code: z
				.null()
				.optional()
				.describe(
					'null takes the access code they used off the record. Skilljar takes no other value here',
				),
		})
		.refine(
			(args) => changes(args, ['domain_name', 'user_id']),
			'Give at least one value to change',
		),
	'members.addMany': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		users: z
			.array(
				z.strictObject({
					email: z.email(),
					first_name: z.string().max(150).optional(),
					last_name: z.string().max(150).optional(),
					active: z.boolean().optional(),
					marketing_optin: z.boolean().nullable().optional(),
					expires_at: moment.nullable().optional(),
				}),
			)
			.min(1)
			.max(1000)
			.describe(
				'The people, each with email and if you like first_name, last_name, active, marketing_optin and expires_at. active is true if left out',
			),
	}),
	'members.listInvites': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		user_id: key.describe('Student ID, from students.list or members.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'members.invite': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		user_id: key.describe('Student ID, from students.list or members.list'),
		send_email: z
			.boolean()
			.optional()
			.describe('false makes the link without sending an email'),
	}),
	'members.getInvite': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		user_id: key.describe('Student ID, from students.list or members.list'),
		domain_user_invite_id: key.describe(
			'Invitation ID, from members.listInvites',
		),
	}),
	'members.revokeManagerAccess': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		user_id: key.describe('Student ID, from students.list or members.list'),
	}),
	'members.listSignupFields': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		user_id: key.describe('Student ID, from students.list or members.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'members.setSignupFields': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		user_id: key.describe('Student ID, from students.list or members.list'),
		signup_fields: z
			.array(z.strictObject({ id: key, value: z.string().min(1) }))
			.min(1)
			.describe(
				'One entry for each question: id from domains.listSignupFields, and value',
			),
	}),
	'courses.list': z.strictObject({
		label__name: z
			.string()
			.min(1)
			.optional()
			.describe('Only courses with a label of exactly this name'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'courses.create': z.strictObject({
		title: z.string().min(1).describe('Title of the course'),
		short_description: z.string().min(1).describe('Short description'),
		enforce_sequential_navigation: z
			.boolean()
			.describe('Whether lessons have to be taken in order'),
		long_description_html: z
			.string()
			.optional()
			.describe('Long description as HTML'),
		labels: z
			.array(z.string().min(1))
			.optional()
			.describe('Names of labels for your own order'),
		display_course_and_lesson_time: z
			.boolean()
			.optional()
			.describe(
				'Whether students see how long the course and each lesson take',
			),
		manual_course_time: z
			.string()
			.min(1)
			.max(15)
			.optional()
			.describe('Own text for the length of the course'),
		display_manual_course_time: z
			.boolean()
			.optional()
			.describe('Whether to show that own text'),
		course_and_lesson_time_format: z
			.enum([
				'HOURS_MINUTES_SECONDS',
				'HOURS_MINUTES',
				'HOURS_MINUTES_VERBOSE',
				'MINUTES_VERBOSE',
			])
			.optional()
			.describe('How the length is written'),
	}),
	'courses.get': z.strictObject({
		course_id: key.describe('Course ID, from courses.list'),
	}),
	'courses.update': z
		.strictObject({
			course_id: key.describe('Course ID, from courses.list'),
			title: z.string().min(1).optional().describe('Title of the course'),
			short_description: z
				.string()
				.min(1)
				.optional()
				.describe('Short description'),
			enforce_sequential_navigation: z
				.boolean()
				.optional()
				.describe('Whether lessons have to be taken in order'),
			long_description_html: z
				.string()
				.optional()
				.describe('Long description as HTML'),
			labels: z
				.array(z.string().min(1))
				.optional()
				.describe(
					'Names of labels for your own order. They replace the ones it has',
				),
			display_course_and_lesson_time: z
				.boolean()
				.optional()
				.describe(
					'Whether students see how long the course and each lesson take',
				),
			manual_course_time: z
				.string()
				.min(1)
				.max(15)
				.optional()
				.describe('Own text for the length of the course'),
			display_manual_course_time: z
				.boolean()
				.optional()
				.describe('Whether to show that own text'),
			course_and_lesson_time_format: z
				.enum([
					'HOURS_MINUTES_SECONDS',
					'HOURS_MINUTES',
					'HOURS_MINUTES_VERBOSE',
					'MINUTES_VERBOSE',
				])
				.optional()
				.describe('How the length is written'),
		})
		.refine(
			(args) => changes(args, ['course_id']),
			'Give at least one value to change',
		),
	'courses.delete': z.strictObject({
		course_id: key.describe('Course ID, from courses.list'),
	}),
	'courses.listLabels': z.strictObject({
		course_id: key.describe('Course ID, from courses.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'courses.addLabel': z.strictObject({
		course_id: key.describe('Course ID, from courses.list'),
		label: ref.describe('The label, as id from labels.list'),
	}),
	'courses.removeLabel': z.strictObject({
		course_id: key.describe('Course ID, from courses.list'),
		label_id: key.describe('Label ID, from labels.list'),
	}),
	'lessons.list': z.strictObject({
		course_id: key
			.optional()
			.describe('Only lessons of this course: an ID from courses.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'lessons.create': z
		.strictObject({
			course_id: key.describe('Course ID, from courses.list'),
			title: z.string().min(1).max(500).describe('Title of the lesson'),
			type: z
				.enum([
					'ASSET',
					'HTML',
					'WEB_PACKAGE',
					'QUIZ',
					'VILT',
					'MODULAR',
					'SECTION',
				])
				.describe(
					'What the lesson is. ASSET is a video or file, VILT live training, MODULAR a page of content items and SECTION a heading',
				),
			order: z
				.number()
				.int()
				.min(0)
				.max(2147483647)
				.describe('Place in the course'),
			content_html: z
				.string()
				.optional()
				.describe('For type HTML: the content'),
			content_asset_id: key
				.optional()
				.describe('For type ASSET: an ID from assets.list'),
			content_quiz_id: key
				.optional()
				.describe('For type QUIZ: an ID from quizzes.list'),
			content_web_package_id: key
				.optional()
				.describe('For type WEB_PACKAGE: an ID from webPackages.list'),
			description_html: z.string().optional().describe('Description as HTML'),
			optional: z.boolean().optional().describe('true lets students skip it'),
			display_fullscreen: z
				.boolean()
				.optional()
				.describe('true opens it over the whole window'),
			search_keywords: z
				.string()
				.max(5000)
				.optional()
				.describe('Words the search finds it by'),
			time_seconds: z
				.number()
				.int()
				.min(0)
				.max(2147483647)
				.nullable()
				.optional()
				.describe('How long it takes, in seconds. null for not given'),
			tooltip_html: z.string().optional().describe('Help text as HTML'),
		})
		.refine(fits, 'The content has to fit the type, and only one can be given'),
	'lessons.get': z.strictObject({
		lesson_id: key.describe('Lesson ID, from lessons.list'),
	}),
	'lessons.update': z
		.strictObject({
			lesson_id: key.describe('Lesson ID, from lessons.list'),
			title: z.string().min(1).optional().describe('Title of the lesson'),
			type: z
				.enum([
					'ASSET',
					'HTML',
					'WEB_PACKAGE',
					'QUIZ',
					'VILT',
					'MODULAR',
					'SECTION',
				])
				.optional()
				.describe('Another type. Give the content for it too'),
			order: z
				.number()
				.int()
				.min(0)
				.max(2147483647)
				.optional()
				.describe('Place in the course'),
			content_html: z
				.string()
				.optional()
				.describe('For type HTML: the content'),
			content_asset_id: key
				.nullable()
				.optional()
				.describe('For type ASSET: an ID from assets.list. null takes it off'),
			content_quiz_id: key
				.nullable()
				.optional()
				.describe('For type QUIZ: an ID from quizzes.list. null takes it off'),
			content_web_package_id: key
				.nullable()
				.optional()
				.describe(
					'For type WEB_PACKAGE: an ID from webPackages.list. null takes it off',
				),
			description_html: z.string().optional().describe('Description as HTML'),
			optional: z.boolean().optional().describe('true lets students skip it'),
			display_fullscreen: z
				.boolean()
				.optional()
				.describe('true opens it over the whole window'),
			search_keywords: z
				.string()
				.max(5000)
				.optional()
				.describe('Words the search finds it by'),
			time_seconds: z
				.number()
				.int()
				.min(0)
				.max(2147483647)
				.nullable()
				.optional()
				.describe('How long it takes, in seconds. null for not given'),
			tooltip_html: z.string().optional().describe('Help text as HTML'),
		})
		.refine(
			(args) => changes(args, ['lesson_id']),
			'Give at least one value to change',
		)
		.refine(fits, 'The content has to fit the type, and only one can be given'),
	'lessons.delete': z.strictObject({
		lesson_id: key.describe('Lesson ID, from lessons.list'),
	}),
	'lessons.listContentItems': z.strictObject({
		lesson_id: key.describe('Lesson ID, from lessons.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'lessons.addContentItem': z
		.strictObject({
			lesson_id: key.describe('Lesson ID, from lessons.list'),
			header: z.string().min(1).describe('Heading of the part'),
			type: z.enum(['ASSET', 'HTML', 'QUIZ']).describe('What the part is'),
			order: z
				.number()
				.int()
				.min(0)
				.max(2147483647)
				.describe('Place in the lesson'),
			content_html: z
				.string()
				.optional()
				.describe('For type HTML: the content'),
			content_asset_id: key
				.optional()
				.describe('For type ASSET: an ID from assets.list'),
			content_quiz_id: key
				.optional()
				.describe('For type QUIZ: an ID from quizzes.list'),
		})
		.refine(fits, 'The content has to fit the type, and only one can be given'),
	'lessons.getContentItem': z.strictObject({
		lesson_id: key.describe('Lesson ID, from lessons.list'),
		lesson_content_item_id: key.describe(
			'Content item ID, from lessons.listContentItems',
		),
	}),
	'lessons.updateContentItem': z
		.strictObject({
			lesson_id: key.describe('Lesson ID, from lessons.list'),
			lesson_content_item_id: key.describe(
				'Content item ID, from lessons.listContentItems',
			),
			header: z.string().min(1).optional().describe('Heading of the part'),
			type: z
				.enum(['ASSET', 'HTML', 'QUIZ'])
				.optional()
				.describe('Another type. Give the content for it too'),
			order: z
				.number()
				.int()
				.min(0)
				.max(2147483647)
				.optional()
				.describe('Place in the lesson'),
			content_html: z
				.string()
				.optional()
				.describe('For type HTML: the content'),
			content_asset_id: key
				.optional()
				.describe('For type ASSET: an ID from assets.list'),
			content_quiz_id: key
				.optional()
				.describe('For type QUIZ: an ID from quizzes.list'),
		})
		.refine(
			(args) => changes(args, ['lesson_id', 'lesson_content_item_id']),
			'Give at least one value to change',
		)
		.refine(fits, 'The content has to fit the type, and only one can be given'),
	'assets.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'assets.create': z.strictObject({
		content_url: z
			.url({ protocol: /^https$/ })
			.describe('Where Skilljar can get the file. It copies the file'),
		asset: z
			.strictObject({
				name: z.string().min(1).optional(),
				aspect_ratio: z.enum(['16:9', '4:3']).optional(),
				sync_completion: z.boolean().optional(),
			})
			.optional()
			.describe(
				'name, aspect_ratio of a video (16:9 or 4:3), and sync_completion: true completes the lesson when the video ends',
			),
	}),
	'assets.get': z.strictObject({
		asset_id: key.describe('Asset ID, from assets.list'),
	}),
	'assets.delete': z.strictObject({
		asset_id: key.describe('Asset ID, from assets.list'),
	}),
	'webPackages.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'webPackages.create': z.strictObject({
		content_url: z
			.url({ protocol: /^https$/ })
			.describe('Where Skilljar can get the zip file. It copies the file'),
		web_package: z
			.strictObject({
				title: z.string().min(1),
				sync_completion: z.boolean().optional(),
				redirect_on_completion: z.boolean().optional(),
			})
			.describe(
				'title, sync_completion (true takes completion and score from the package) and redirect_on_completion (true goes on to the next lesson, which is also the default)',
			),
	}),
	'webPackages.get': z.strictObject({
		web_package_id: key.describe('Web package ID, from webPackages.list'),
	}),
	'webPackages.delete': z.strictObject({
		web_package_id: key.describe('Web package ID, from webPackages.list'),
	}),
	'quizzes.list': z.strictObject({
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Only the quiz with exactly this name. Capitals count'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'quizzes.create': z.strictObject({
		name: z.string().min(1).max(500).describe('Name of the quiz'),
		html: z.string().min(1).optional().describe('Description as HTML'),
		passing_percentage_correct: z
			.number()
			.int()
			.min(0)
			.max(100)
			.optional()
			.describe('How much has to be right to pass, in percent'),
		show_results_on_failure: z
			.boolean()
			.optional()
			.describe(
				'true shows people who failed their answers and which were right',
			),
		max_attempts: z
			.number()
			.int()
			.min(0)
			.max(2147483647)
			.optional()
			.describe('How often a student may try. 0 for no limit'),
		require_correct_response: z
			.boolean()
			.optional()
			.describe('true goes on only after a right answer'),
		randomize_questions: z
			.boolean()
			.optional()
			.describe('true mixes the questions'),
		limit_question_count: z
			.number()
			.int()
			.min(0)
			.max(2147483647)
			.optional()
			.describe(
				'How many questions each student gets, picked at random. 0 for all',
			),
		randomize_answers: z
			.boolean()
			.optional()
			.describe('true mixes the answers'),
		time_limit_seconds: z
			.number()
			.int()
			.min(0)
			.max(3600000)
			.nullable()
			.optional()
			.describe('Time limit in seconds. null for none'),
		show_question_feedback: z
			.boolean()
			.optional()
			.describe('true shows feedback after each answer'),
		alignment: z
			.enum(['left', 'center', 'right'])
			.optional()
			.describe('Where the text stands'),
	}),
	'quizzes.get': z.strictObject({
		quiz_id: key.describe('Quiz ID, from quizzes.list'),
	}),
	'quizzes.update': z
		.strictObject({
			quiz_id: key.describe('Quiz ID, from quizzes.list'),
			name: z.string().min(1).max(500).optional().describe('Name of the quiz'),
			html: z.string().min(1).optional().describe('Description as HTML'),
			passing_percentage_correct: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('How much has to be right to pass, in percent'),
			show_results_on_failure: z
				.boolean()
				.optional()
				.describe(
					'true shows people who failed their answers and which were right',
				),
			max_attempts: z
				.number()
				.int()
				.min(0)
				.max(2147483647)
				.optional()
				.describe('How often a student may try. 0 for no limit'),
			require_correct_response: z
				.boolean()
				.optional()
				.describe('true goes on only after a right answer'),
			randomize_questions: z
				.boolean()
				.optional()
				.describe('true mixes the questions'),
			limit_question_count: z
				.number()
				.int()
				.min(0)
				.max(2147483647)
				.optional()
				.describe(
					'How many questions each student gets, picked at random. 0 for all',
				),
			randomize_answers: z
				.boolean()
				.optional()
				.describe('true mixes the answers'),
			time_limit_seconds: z
				.number()
				.int()
				.min(0)
				.max(3600000)
				.nullable()
				.optional()
				.describe('Time limit in seconds. null for none'),
			show_question_feedback: z
				.boolean()
				.optional()
				.describe('true shows feedback after each answer'),
			alignment: z
				.enum(['left', 'center', 'right'])
				.optional()
				.describe('Where the text stands'),
		})
		.refine(
			(args) => changes(args, ['quiz_id']),
			'Give at least one value to change',
		),
	'quizzes.delete': z.strictObject({
		quiz_id: key.describe('Quiz ID, from quizzes.list'),
	}),
	'quizzes.listQuestions': z.strictObject({
		quiz_id: key.describe('Quiz ID, from quizzes.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'quizzes.listQuestionBanks': z.strictObject({
		quiz_id: key.describe('Quiz ID, from quizzes.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'questionBanks.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'questionBanks.create': z.strictObject({
		name: z.string().min(1).max(500).describe('Name of the question bank'),
	}),
	'questionBanks.get': z.strictObject({
		question_bank_id: key.describe('Question bank ID, from questionBanks.list'),
	}),
	'questionBanks.update': z.strictObject({
		question_bank_id: key.describe('Question bank ID, from questionBanks.list'),
		name: z.string().min(1).max(500).describe('The new name'),
	}),
	'questionBanks.delete': z.strictObject({
		question_bank_id: key.describe('Question bank ID, from questionBanks.list'),
	}),
	'questionBanks.listQuestions': z.strictObject({
		question_bank_id: key.describe('Question bank ID, from questionBanks.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'questions.get': z.strictObject({
		question_id: key.describe(
			'Question ID, from quizzes.listQuestions or questionBanks.listQuestions',
		),
	}),
	'questions.update': z
		.strictObject({
			question_id: key.describe(
				'Question ID, from quizzes.listQuestions or questionBanks.listQuestions',
			),
			html: z.string().min(1).optional().describe('The question as HTML'),
			requires_manual_grading: z
				.boolean()
				.optional()
				.describe('true lets a person grade the quiz by hand'),
			case_sensitive: z
				.boolean()
				.optional()
				.describe('For FILL_IN_THE_BLANK: whether capitals count'),
			correct_answer_feedback_html: z
				.string()
				.optional()
				.describe('What a right answer shows, as HTML'),
			incorrect_answer_feedback_html: z
				.string()
				.optional()
				.describe('What a wrong answer shows, as HTML'),
		})
		.refine(
			(args) => changes(args, ['question_id']),
			'Give at least one value to change',
		),
	'questions.delete': z.strictObject({
		question_id: key.describe(
			'Question ID, from quizzes.listQuestions or questionBanks.listQuestions',
		),
	}),
	'questions.create': z
		.strictObject({
			quiz: key
				.optional()
				.describe(
					'The quiz: an ID from quizzes.list. Give this or quiz_question_bank',
				),
			quiz_question_bank: key
				.optional()
				.describe(
					'The question bank: an ID from questionBanks.list. Give this or quiz',
				),
			html: z.string().min(1).describe('The question as HTML'),
			type: z
				.enum([
					'MULTIPLE_CHOICE',
					'MULTIPLE_ANSWER',
					'FILL_IN_THE_BLANK',
					'FREEFORM',
				])
				.describe('What kind of question. FREEFORM is a free text'),
			answers: z
				.array(
					z.strictObject({
						answer_text: z.string().min(1).max(1000),
						correct: z.boolean().optional(),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'The answers, each with answer_text and correct. Needed for every type but FREEFORM',
				),
			requires_manual_grading: z
				.boolean()
				.optional()
				.describe('true lets a person grade the quiz by hand'),
			case_sensitive: z
				.boolean()
				.optional()
				.describe('For FILL_IN_THE_BLANK: whether capitals count'),
			correct_answer_feedback_html: z
				.string()
				.optional()
				.describe('What a right answer shows, as HTML'),
			incorrect_answer_feedback_html: z
				.string()
				.optional()
				.describe('What a wrong answer shows, as HTML'),
		})
		.refine(
			({ quiz, quiz_question_bank }) =>
				(quiz === undefined) !== (quiz_question_bank === undefined),
			'Give either quiz or quiz_question_bank',
		)
		.refine(
			({ type, answers }) => (type === 'FREEFORM') === (answers === undefined),
			'Every type but FREEFORM needs answers',
		)
		.refine(({ type, answers }) => {
			const right = answers?.filter(({ correct }) => correct).length;
			return type === 'MULTIPLE_CHOICE'
				? right === 1
				: type !== 'MULTIPLE_ANSWER' || right !== 0;
		}, 'MULTIPLE_CHOICE needs one correct answer, and MULTIPLE_ANSWER at least one'),
	'publishedCourses.list': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		course__id: key
			.optional()
			.describe('Only where this course is published: an ID from courses.list'),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Words to look for. Results come in the order of the catalog search',
			),
		include_searchable_content: z
			.boolean()
			.optional()
			.describe('true adds descriptions, tags and the list of lessons'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'publishedCourses.publish': z
		.strictObject({
			domain_name: domain.describe(
				'Name of the domain, such as learn.example.com, from domains.list',
			),
			course: ref.describe('The course to publish, as id from courses.list'),
			slug: z
				.string()
				.max(100)
				.regex(
					/^[a-z0-9]+(-[a-z0-9]+)+$/,
					'Small letters and numbers with at least one hyphen',
				)
				.optional()
				.describe('Last part of the web address, with at least one hyphen'),
			hidden: z
				.boolean()
				.optional()
				.describe(
					'true shows the course in the catalog only to groups that may see it',
				),
			strict_enforce_group_visibility: z
				.boolean()
				.optional()
				.describe(
					'true blocks the course for students who may not see it, also with the link',
				),
			registration_required: z
				.boolean()
				.optional()
				.describe('false makes the content public for everyone'),
			registration_starts_at: moment
				.optional()
				.describe('When registration opens'),
			registration_ends_at: moment
				.optional()
				.describe('When registration closes'),
			restrict_access_start_end_dates: z
				.boolean()
				.optional()
				.describe('true also closes the course itself outside these dates'),
			allow_self_service_reenroll: z
				.boolean()
				.optional()
				.describe('true lets students take it again after they complete it'),
			unique_progress_per_enrollment: z
				.boolean()
				.optional()
				.describe('true starts new progress with each enrollment'),
			require_all_prerequisites: z
				.boolean()
				.optional()
				.describe('true asks for all prerequisites, false for one of them'),
		})
		.refine(
			({ registration_starts_at, registration_ends_at }) =>
				later(registration_starts_at, registration_ends_at),
			'registration_ends_at has to be after registration_starts_at',
		),
	'publishedCourses.get': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
	}),
	'publishedCourses.update': z
		.strictObject({
			domain_name: domain.describe(
				'Name of the domain, such as learn.example.com, from domains.list',
			),
			published_course_id: key.describe(
				'Published course ID, from publishedCourses.list',
			),
			slug: z
				.string()
				.max(100)
				.regex(
					/^[a-z0-9]+(-[a-z0-9]+)+$/,
					'Small letters and numbers with at least one hyphen',
				)
				.optional()
				.describe('Last part of the web address, with at least one hyphen'),
			hidden: z
				.boolean()
				.optional()
				.describe(
					'true shows the course in the catalog only to groups that may see it',
				),
			strict_enforce_group_visibility: z
				.boolean()
				.optional()
				.describe(
					'true blocks the course for students who may not see it, also with the link',
				),
			registration_required: z
				.boolean()
				.optional()
				.describe('false makes the content public for everyone'),
			registration_starts_at: moment
				.optional()
				.describe('When registration opens'),
			registration_ends_at: moment
				.optional()
				.describe('When registration closes'),
			restrict_access_start_end_dates: z
				.boolean()
				.optional()
				.describe('true also closes the course itself outside these dates'),
			allow_self_service_reenroll: z
				.boolean()
				.optional()
				.describe('true lets students take it again after they complete it'),
			unique_progress_per_enrollment: z
				.boolean()
				.optional()
				.describe('true starts new progress with each enrollment'),
			require_all_prerequisites: z
				.boolean()
				.optional()
				.describe('true asks for all prerequisites, false for one of them'),
		})
		.refine(
			(args) => changes(args, ['domain_name', 'published_course_id']),
			'Give at least one value to change',
		)
		.refine(
			({ registration_starts_at, registration_ends_at }) =>
				later(registration_starts_at, registration_ends_at),
			'registration_ends_at has to be after registration_starts_at',
		),
	'publishedCourses.unpublish': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
	}),
	'publishedCourses.listTags': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'publishedCourses.addTag': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		tag: ref.describe('The tag, as id from tags.list'),
	}),
	'publishedCourses.removeTag': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		tag_id: key.describe('Tag ID, from tags.list'),
	}),
	'publishedCourses.listPrerequisites': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'publishedCourses.addPrerequisite': z
		.strictObject({
			domain_name: domain.describe(
				'Name of the domain, such as learn.example.com, from domains.list',
			),
			published_course_id: key.describe(
				'Published course ID, from publishedCourses.list',
			),
			published_course: ref.describe(
				'The course to complete first, as id from publishedCourses.list',
			),
		})
		.refine(
			({ published_course_id, published_course }) =>
				published_course_id !== published_course.id,
			'A course cannot come before itself',
		),
	'publishedCourses.removePrerequisite': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		prerequisite_published_course_id: key.describe(
			'Published course ID of the prerequisite, from publishedCourses.listPrerequisites',
		),
	}),
	'publishedCourses.listGroupPrerequisites': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'publishedCourses.addGroupPrerequisite': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		student_group: ref.describe('The group, as id from groups.list'),
	}),
	'publishedCourses.removeGroupPrerequisite': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		student_group_id: key.describe('Group ID, from groups.list'),
	}),
	'publishedCourses.listGroupVisibility': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'publishedCourses.setGroupVisibility': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		student_group: ref.describe('The group, as id from groups.list'),
		is_visible: z.boolean().describe('true shows it, false hides it'),
	}),
	'publishedCourses.removeGroupVisibility': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		student_group_id: key.describe('Group ID, from groups.list'),
	}),
	'publishedCourses.getReenrollmentRule': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
	}),
	'enrollments.list': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'enrollments.create': z
		.strictObject({
			domain_name: domain.describe(
				'Name of the domain, such as learn.example.com, from domains.list',
			),
			published_course_id: key.describe(
				'Published course ID, from publishedCourses.list',
			),
			user: ref.describe('The student, as id from members.list'),
			enrolled_at: moment.describe(
				'When the enrollment begins. Give the present time to begin now',
			),
			expires_at: moment.optional().describe('When it ends. Never if left out'),
			active: z
				.boolean()
				.optional()
				.describe('false saves it without giving access'),
		})
		.refine(
			({ enrolled_at, expires_at }) => later(enrolled_at, expires_at),
			'expires_at has to be after enrolled_at',
		),
	'enrollments.get': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_course_id: key.describe(
			'Published course ID, from publishedCourses.list',
		),
		enrollment_id: key.describe('Enrollment ID, from enrollments.list'),
	}),
	'enrollments.update': z
		.strictObject({
			domain_name: domain.describe(
				'Name of the domain, such as learn.example.com, from domains.list',
			),
			published_course_id: key.describe(
				'Published course ID, from publishedCourses.list',
			),
			enrollment_id: key.describe('Enrollment ID, from enrollments.list'),
			active: z.boolean().optional().describe('false takes away access'),
			expires_at: moment
				.nullable()
				.optional()
				.describe('When it ends. null for never'),
		})
		.refine(
			(args) =>
				changes(args, ['domain_name', 'published_course_id', 'enrollment_id']),
			'Give at least one value to change',
		),
	'paths.list': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		search: z
			.string()
			.min(1)
			.optional()
			.describe('Words to look for. The courses in a path are not searched'),
		label__name: z
			.string()
			.min(1)
			.optional()
			.describe('Only paths with a label of exactly this name'),
		include_searchable_content: z
			.boolean()
			.optional()
			.describe('true adds the courses of each path and its tags'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'paths.create': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		slug: z
			.string()
			.min(1)
			.max(100)
			.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Small letters, numbers and hyphens')
			.describe('Last part of the web address'),
		path: z
			.strictObject({
				title: z.string().min(1).max(500),
				short_description: z.string().max(300).optional(),
				long_description_html: z.string().max(100_000).optional(),
				header_html: z.string().max(100_000).optional(),
				course_name_singular: z.string().min(1).max(50).optional(),
				course_name_plural: z.string().min(1).max(50).optional(),
			})
			.describe(
				'title, and if you like short_description, long_description_html, header_html, course_name_singular and course_name_plural (own words for course and courses)',
			),
		hidden: z
			.boolean()
			.optional()
			.describe(
				'true shows the path in the catalog only to groups that may see it',
			),
		strict_enforce_group_visibility: z
			.boolean()
			.optional()
			.describe(
				'true blocks the path for students who may not see it, also with the link',
			),
		unique_progress_per_enrollment: z
			.boolean()
			.optional()
			.describe('true starts new progress with each enrollment'),
	}),
	'paths.get': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
	}),
	'paths.update': z
		.strictObject({
			domain_name: domain.describe(
				'Name of the domain, such as learn.example.com, from domains.list',
			),
			published_path_id: key.describe('Published path ID, from paths.list'),
			slug: z
				.string()
				.min(1)
				.max(100)
				.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Small letters, numbers and hyphens')
				.optional()
				.describe('Last part of the web address'),
			hidden: z
				.boolean()
				.optional()
				.describe(
					'true shows the path in the catalog only to groups that may see it',
				),
			strict_enforce_group_visibility: z
				.boolean()
				.optional()
				.describe(
					'true blocks the path for students who may not see it, also with the link',
				),
			unique_progress_per_enrollment: z
				.boolean()
				.optional()
				.describe('true starts new progress with each enrollment'),
		})
		.refine(
			(args) => changes(args, ['domain_name', 'published_path_id']),
			'Give at least one value to change',
		),
	'paths.delete': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
	}),
	'paths.updateContent': z
		.strictObject({
			path_id: key.describe(
				'ID of the path itself: path.id in paths.get, not the published path ID',
			),
			title: z.string().min(1).max(500).optional().describe('Title'),
			short_description: z
				.string()
				.max(300)
				.optional()
				.describe('Short description'),
			long_description_html: z
				.string()
				.max(100000)
				.optional()
				.describe('Long description as HTML'),
			header_html: z
				.string()
				.max(100000)
				.optional()
				.describe('Top of the page as HTML'),
			course_name_singular: z
				.string()
				.min(1)
				.max(50)
				.optional()
				.describe('Own word for course'),
			course_name_plural: z
				.string()
				.min(1)
				.max(50)
				.optional()
				.describe('Own word for courses'),
		})
		.refine(
			(args) => changes(args, ['path_id']),
			'Give at least one value to change',
		),
	'paths.listItems': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'paths.addItem': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
		published_course: ref.describe(
			'The course, as id from publishedCourses.list',
		),
		order: z
			.number()
			.int()
			.min(0)
			.max(2147483647)
			.describe('Place in the path'),
	}),
	'paths.updateItem': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
		path_item_id: key.describe('Path item ID, from paths.listItems'),
		order: z
			.number()
			.int()
			.min(0)
			.max(2147483647)
			.describe('The new place in the path'),
	}),
	'paths.removeItem': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
		path_item_id: key.describe('Path item ID, from paths.listItems'),
	}),
	'paths.listLabels': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'paths.addLabel': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
		label: ref.describe('The label, as id from labels.list'),
	}),
	'paths.removeLabel': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
		label_id: key.describe('Label ID, from labels.list'),
	}),
	'paths.listTags': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'paths.addTag': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
		tag: ref.describe('The tag, as id from tags.list'),
	}),
	'paths.removeTag': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
		tag_id: key.describe('Tag ID, from tags.list'),
	}),
	'paths.listGroupVisibility': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'paths.setGroupVisibility': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
		student_group: ref.describe('The group, as id from groups.list'),
		is_visible: z.boolean().describe('true shows it, false hides it'),
	}),
	'paths.removeGroupVisibility': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
		student_group_id: key.describe('Group ID, from groups.list'),
	}),
	'paths.listEnrollments': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'paths.enroll': z
		.strictObject({
			domain_name: domain.describe(
				'Name of the domain, such as learn.example.com, from domains.list',
			),
			published_path_id: key.describe('Published path ID, from paths.list'),
			user: ref.describe('The student, as id from members.list'),
			enrolled_at: moment.describe(
				'When the enrollment begins. Give the present time to begin now',
			),
			expires_at: moment.optional().describe('When it ends. Never if left out'),
			active: z
				.boolean()
				.optional()
				.describe('false saves it without giving access'),
		})
		.refine(
			({ enrolled_at, expires_at }) => later(enrolled_at, expires_at),
			'expires_at has to be after enrolled_at',
		),
	'paths.getEnrollment': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		published_path_id: key.describe('Published path ID, from paths.list'),
		published_path_enrollment_id: key.describe(
			'Enrollment ID, from paths.listEnrollments',
		),
	}),
	'paths.updateEnrollment': z
		.strictObject({
			domain_name: domain.describe(
				'Name of the domain, such as learn.example.com, from domains.list',
			),
			published_path_id: key.describe('Published path ID, from paths.list'),
			published_path_enrollment_id: key.describe(
				'Enrollment ID, from paths.listEnrollments',
			),
			active: z.boolean().optional().describe('false takes away access'),
			expires_at: moment
				.nullable()
				.optional()
				.describe('When it ends. null for never'),
		})
		.refine(
			(args) =>
				changes(args, [
					'domain_name',
					'published_path_id',
					'published_path_enrollment_id',
				]),
			'Give at least one value to change',
		),
	'plans.list': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'plans.get': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		plan_id: key.describe('Plan ID, from plans.list'),
	}),
	'plans.listEnrollments': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		plan_id: key.describe('Plan ID, from plans.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'plans.enroll': z
		.strictObject({
			domain_name: domain.describe(
				'Name of the domain, such as learn.example.com, from domains.list',
			),
			plan_id: key.describe('Plan ID, from plans.list'),
			user: ref.describe('The student, as id from members.list'),
			enrolled_at: moment.describe(
				'When the enrollment begins. Give the present time to begin now',
			),
			expires_at: moment.optional().describe('When it ends. Never if left out'),
			active: z
				.boolean()
				.optional()
				.describe('false saves it without giving access'),
		})
		.refine(
			({ enrolled_at, expires_at }) => later(enrolled_at, expires_at),
			'expires_at has to be after enrolled_at',
		),
	'plans.getEnrollment': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		plan_id: key.describe('Plan ID, from plans.list'),
		plan_enrollment_id: key.describe(
			'Enrollment ID, from plans.listEnrollments',
		),
	}),
	'plans.updateEnrollment': z
		.strictObject({
			domain_name: domain.describe(
				'Name of the domain, such as learn.example.com, from domains.list',
			),
			plan_id: key.describe('Plan ID, from plans.list'),
			plan_enrollment_id: key.describe(
				'Enrollment ID, from plans.listEnrollments',
			),
			active: z.boolean().optional().describe('false takes away access'),
			expires_at: moment
				.nullable()
				.optional()
				.describe('When it ends. null for never'),
		})
		.refine(
			(args) => changes(args, ['domain_name', 'plan_id', 'plan_enrollment_id']),
			'Give at least one value to change',
		),
	'courseFamilies.list': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'courseFamilies.get': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		course_series_id: key.describe(
			'Course family ID, from courseFamilies.list',
		),
	}),
	'courseFamilies.listCourses': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		course_series_id: key.describe(
			'Course family ID, from courseFamilies.list',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'groups.list': z.strictObject({
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Only the group with exactly this name'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'groups.create': z.strictObject({
		name: z.string().min(1).max(100).describe('Name, which no other group has'),
		discount_percent: z
			.number()
			.int()
			.min(0)
			.max(100)
			.nullable()
			.optional()
			.describe(
				'Discount in percent that the students of the group get on everything with a price. null for none',
			),
		group_category_id: key
			.nullable()
			.optional()
			.describe('Category: an ID from groupCategories.list. null for none'),
	}),
	'groups.get': z.strictObject({
		group_id: key.describe('Group ID, from groups.list'),
	}),
	'groups.update': z
		.strictObject({
			group_id: key.describe('Group ID, from groups.list'),
			name: z
				.string()
				.min(1)
				.max(100)
				.optional()
				.describe('Name, which no other group has'),
			discount_percent: z
				.number()
				.int()
				.min(0)
				.max(100)
				.nullable()
				.optional()
				.describe(
					'Discount in percent that the students of the group get on everything with a price. null for none',
				),
			group_category_id: key
				.nullable()
				.optional()
				.describe('Category: an ID from groupCategories.list. null for none'),
		})
		.refine(
			(args) => changes(args, ['group_id']),
			'Give at least one value to change',
		),
	'groups.delete': z.strictObject({
		group_id: key.describe('Group ID, from groups.list'),
	}),
	'groups.listUsers': z.strictObject({
		group_id: key.describe('Group ID, from groups.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'groups.addUser': z.strictObject({
		group_id: key.describe('Group ID, from groups.list'),
		user: ref.describe('The student, as id from students.list'),
	}),
	'groups.removeUser': z.strictObject({
		group_id: key.describe('Group ID, from groups.list'),
		user_id: key.describe('Student ID, from students.list or members.list'),
	}),
	'groups.listEmailDomains': z.strictObject({
		group_id: key.describe('Group ID, from groups.list'),
	}),
	'groups.updateEmailDomains': z
		.strictObject({
			group_id: key.describe('Group ID, from groups.list'),
			add: z
				.array(ownDomain)
				.min(1)
				.optional()
				.describe(
					'Email domains to add. Not one of a public mail service, where anyone can get an address',
				),
			remove: z
				.array(mailDomain)
				.min(1)
				.optional()
				.describe('Email domains to remove'),
		})
		.refine(
			({ add, remove }) => add !== undefined || remove !== undefined,
			'Give add or remove',
		),
	'groupCategories.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'labels.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'labels.create': z.strictObject({
		name: z.string().min(1).max(255).describe('Name, which no other label has'),
	}),
	'labels.update': z.strictObject({
		label_id: key.describe('Label ID, from labels.list'),
		name: z
			.string()
			.min(1)
			.max(255)
			.describe('The new name, which no other label has'),
	}),
	'labels.delete': z.strictObject({
		label_id: key.describe('Label ID, from labels.list'),
	}),
	'tags.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'tags.create': z.strictObject({
		name: z.string().min(1).max(255).describe('Name, which no other tag has'),
	}),
	'tags.update': z.strictObject({
		tag_id: key.describe('Tag ID, from tags.list'),
		name: z
			.string()
			.min(1)
			.max(255)
			.describe('The new name, which no other tag has'),
	}),
	'tags.delete': z.strictObject({
		tag_id: key.describe('Tag ID, from tags.list'),
	}),
	'instructors.list': z.strictObject({
		email: z
			.email()
			.optional()
			.describe('Only the instructor with this email address'),
		provider: z
			.enum([
				'calendar',
				'goto.meeting',
				'goto.training',
				'goto.webinar',
				'goto.webcast',
				'webex.meeting',
				'webex.webinar',
				'zoom.meeting',
				'zoom.webinar',
			])
			.optional()
			.describe('Only instructors with this service. calendar is without one'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'sessions.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'sessions.create': z
		.strictObject({
			lesson: key
				.optional()
				.describe(
					'The lesson: an ID from lessons.list. Give this or multi_session_event',
				),
			multi_session_event: key
				.optional()
				.describe(
					'The event with several sessions it belongs to. Give this or lesson',
				),
			display_name: z.string().min(1).max(200).describe('Title of the session'),
			instructor_email: z
				.string()
				.min(1)
				.describe(
					'Email address of the instructor, or Name without a video service',
				),
			starts_at: moment.describe('Start'),
			ends_at: moment.describe('End'),
			timezone: z
				.string()
				.min(1)
				.describe('Time zone it is shown in, such as America/New_York'),
			provider: z
				.enum([
					'calendar',
					'goto.meeting',
					'goto.training',
					'goto.webinar',
					'goto.webcast',
					'webex.meeting',
					'webex.webinar',
					'zoom.meeting',
					'zoom.webinar',
				])
				.optional()
				.describe('Video service. calendar if left out, which is without one'),
			description: z.string().optional().describe('Description as HTML'),
			seats_total: z
				.number()
				.int()
				.min(0)
				.max(2147483647)
				.optional()
				.describe(
					'How many can register. No limit if left out. Only with lesson',
				),
			location: z
				.string()
				.max(100)
				.optional()
				.describe('Where it is held. Only for calendar'),
			event_link: z
				.url({ protocol: /^https$/ })
				.optional()
				.describe('Link to join. Only for calendar'),
			post_registration_instructions: z
				.string()
				.optional()
				.describe('What people see after they register, as HTML'),
			tags: z
				.array(z.string().min(1))
				.optional()
				.describe('Names of tags. Only with lesson'),
		})
		.refine(
			({ lesson, multi_session_event }) =>
				(lesson === undefined) !== (multi_session_event === undefined),
			'Give either lesson or multi_session_event',
		)
		.refine(
			({ starts_at, ends_at }) => later(starts_at, ends_at),
			'ends_at has to be after starts_at',
		)
		.refine(
			({ multi_session_event, seats_total, tags }) =>
				multi_session_event === undefined ||
				(seats_total === undefined && tags === undefined),
			'seats_total and tags go with lesson only',
		)
		.refine(
			({ provider, location, event_link }) =>
				(provider ?? 'calendar') === 'calendar' ||
				(location === undefined && event_link === undefined),
			'location and event_link go with the provider calendar only',
		),
	'sessions.get': z.strictObject({
		ilt_session_id: key.describe('Session ID, from sessions.list'),
	}),
	'sessions.listEvents': z.strictObject({
		starts_at__gte: moment
			.optional()
			.describe('Only what starts at or after this moment'),
		ends_at__lte: moment
			.optional()
			.describe('Only what ends at or before this moment'),
		session__lesson__course__id: key
			.optional()
			.describe('Only for this course: an ID from courses.list'),
		session__lesson__id: key
			.optional()
			.describe('Only for this lesson: an ID from lessons.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'sessions.getEvent': z.strictObject({
		vilt_session_event_id: key.describe('Event ID, from sessions.listEvents'),
	}),
	'registrations.list': z.strictObject({
		session__id: key
			.optional()
			.describe(
				'Only for this session: vilt_session.id in sessions.listEvents',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'registrations.create': z.strictObject({
		vilt_session: ref.describe(
			'The session, as vilt_session.id in sessions.listEvents',
		),
		enrollment_id: key.describe(
			'Enrollment of the student in the course, from enrollments.list',
		),
	}),
	'registrations.get': z.strictObject({
		vilt_session_registration_id: key.describe(
			'Registration ID, from registrations.list',
		),
	}),
	'registrations.update': z.strictObject({
		vilt_session_registration_id: key.describe(
			'Registration ID, from registrations.list',
		),
		attended: z.boolean().describe('true if they came'),
	}),
	'registrations.delete': z.strictObject({
		vilt_session_registration_id: key.describe(
			'Registration ID, from registrations.list',
		),
	}),
	'licensePackages.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'licensePackages.get': z.strictObject({
		license_package_id: key.describe(
			'License package ID, from licensePackages.list',
		),
	}),
	'licensePackages.listStudents': z.strictObject({
		license_package_id: key.describe(
			'License package ID, from licensePackages.list',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'licensePackages.addStudent': z.strictObject({
		license_package_id: key.describe(
			'License package ID, from licensePackages.list',
		),
		student: z
			.union([
				z.strictObject({ id: key }),
				z.strictObject({ email: z.email() }),
			])
			.describe('The student, by id from students.list or by email'),
	}),
	'licensePackages.updateStudent': z.strictObject({
		license_package_id: key.describe(
			'License package ID, from licensePackages.list',
		),
		student_id: key.describe('Student ID, from licensePackages.listStudents'),
		active: z.boolean().describe('false takes the seat away'),
	}),
	'offers.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'offers.get': z.strictObject({
		offer_id: key.describe('Offer ID, from offers.list'),
	}),
	'offers.update': z
		.strictObject({
			offer_id: key.describe('Offer ID, from offers.list'),
			price_cents: z
				.number()
				.int()
				.min(0)
				.max(2147483647)
				.optional()
				.describe('Price in cents'),
			currency_code: z
				.enum([
					'AUD',
					'BRL',
					'CAD',
					'CNY',
					'EUR',
					'GBP',
					'JPY',
					'KRW',
					'MXN',
					'NZD',
					'RUB',
					'SEK',
					'SGD',
					'USD',
					'ZAR',
				])
				.optional()
				.describe('Currency'),
			price_credits: z
				.number()
				.int()
				.min(0)
				.max(2147483647)
				.nullable()
				.optional()
				.describe(
					'Price in training credits, if the organization uses them. null for none',
				),
		})
		.refine(
			(args) => changes(args, ['offer_id']),
			'Give at least one value to change',
		),
	'promoCodePools.list': z.strictObject({
		name: z.string().min(1).optional().describe('Only the pool with this name'),
		offer_id: key
			.optional()
			.describe('Only pools for this offer: an ID from offers.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'promoCodePools.create': z
		.strictObject({
			name: z.string().min(1).describe('Name of the pool'),
			discount_type: z
				.enum(['PERCENT_OFF', 'PRICE_OVERRIDE'])
				.describe(
					'PERCENT_OFF takes a part off, PRICE_OVERRIDE sets a fixed price',
				),
			percent_off: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('For PERCENT_OFF: percent to take off'),
			price_cents: z
				.number()
				.int()
				.min(0)
				.max(2147483647)
				.optional()
				.describe('For PRICE_OVERRIDE: the price in cents'),
			starts_at: moment.describe('When the codes start to work'),
			expires_at: moment
				.nullable()
				.optional()
				.describe('When the codes stop working. null for never'),
			expire_content: z
				.boolean()
				.optional()
				.describe(
					'true also ends the access people got with a code when the pool ends',
				),
			active: z
				.boolean()
				.optional()
				.describe('false makes the codes stop working'),
			single_use_per_user: z
				.boolean()
				.optional()
				.describe('true lets each student use one code of the pool once'),
		})
		.refine(
			({ discount_type, percent_off, price_cents }) =>
				discount_type === 'PERCENT_OFF'
					? percent_off !== undefined && price_cents === undefined
					: price_cents !== undefined && percent_off === undefined,
			'PERCENT_OFF needs percent_off, and PRICE_OVERRIDE needs price_cents',
		)
		.refine(
			({ starts_at, expires_at }) => later(starts_at, expires_at ?? undefined),
			'expires_at has to be after starts_at',
		),
	'promoCodePools.get': z.strictObject({
		promo_code_pool_id: key.describe('Pool ID, from promoCodePools.list'),
	}),
	'promoCodePools.update': z
		.strictObject({
			promo_code_pool_id: key.describe('Pool ID, from promoCodePools.list'),
			name: z.string().min(1).optional().describe('Name of the pool'),
			starts_at: moment.optional().describe('When the codes start to work'),
			expires_at: moment
				.nullable()
				.optional()
				.describe('When the codes stop working. null for never'),
			expire_content: z
				.boolean()
				.optional()
				.describe(
					'true also ends the access people got with a code when the pool ends',
				),
			active: z
				.boolean()
				.optional()
				.describe('false makes the codes stop working'),
		})
		.refine(
			(args) => changes(args, ['promo_code_pool_id']),
			'Give at least one value to change',
		),
	'promoCodePools.delete': z.strictObject({
		promo_code_pool_id: key.describe('Pool ID, from promoCodePools.list'),
	}),
	'promoCodePools.listOffers': z.strictObject({
		promo_code_pool_id: key.describe('Pool ID, from promoCodePools.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'promoCodePools.addOffer': z.strictObject({
		promo_code_pool_id: key.describe('Pool ID, from promoCodePools.list'),
		id: key.describe('The offer: an ID from offers.list'),
	}),
	'promoCodePools.removeOffer': z.strictObject({
		promo_code_pool_id: key.describe('Pool ID, from promoCodePools.list'),
		offer_id: key.describe('Offer ID, from offers.list'),
	}),
	'promoCodes.list': z.strictObject({
		code: z
			.string()
			.min(1)
			.optional()
			.describe('Only this code. Capitals count'),
		active: z
			.boolean()
			.optional()
			.describe(
				'true gives only codes that are switched on, false only the others',
			),
		promo_code_pool_id: key
			.optional()
			.describe('Only codes of this pool: an ID from promoCodePools.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'promoCodes.create': z.strictObject({
		promo_code_pool_id: key.describe(
			'The pool: an ID from promoCodePools.list',
		),
		code: z
			.string()
			.min(1)
			.max(40)
			.describe(
				'What people type in. The dashboard of Skilljar takes small letters, numbers, - and _ only',
			),
		max_uses: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe('How often it can be used in all'),
		active: z.boolean().optional().describe('false makes it stop working'),
	}),
	'promoCodes.get': z.strictObject({
		promo_code_id: key.describe('Promo code ID, from promoCodes.list'),
	}),
	'promoCodes.update': z
		.strictObject({
			promo_code_id: key.describe('Promo code ID, from promoCodes.list'),
			code: z
				.string()
				.min(1)
				.max(40)
				.optional()
				.describe(
					'What people type in. The dashboard of Skilljar takes small letters, numbers, - and _ only',
				),
			max_uses: z
				.number()
				.int()
				.min(1)
				.max(2147483647)
				.optional()
				.describe('How often it can be used in all'),
			active: z.boolean().optional().describe('false makes it stop working'),
		})
		.refine(
			(args) => changes(args, ['promo_code_id']),
			'Give at least one value to change',
		),
	'promoCodes.delete': z.strictObject({
		promo_code_id: key.describe('Promo code ID, from promoCodes.list'),
	}),
	'trainingCreditCodes.list': z.strictObject({
		training_credit_code: z
			.string()
			.min(1)
			.optional()
			.describe('Only this code'),
		tracking_identifier: z
			.string()
			.min(1)
			.optional()
			.describe('Only the code with this identifier of your own'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 or 250 if left out'),
	}),
	'trainingCreditCodes.get': z.strictObject({
		training_credit_code_id: key.describe(
			'Training credit code ID, from trainingCreditCodes.list',
		),
	}),
	'purchases.get': z.strictObject({
		purchase_id: key.describe(
			'Purchase ID, from the purchase of an enrollment or a purchase event',
		),
	}),
	'catalogPages.list': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
	}),
	'catalogPages.get': z.strictObject({
		domain_name: domain.describe(
			'Name of the domain, such as learn.example.com, from domains.list',
		),
		catalog_page_id: key.describe('Catalog page ID, from catalogPages.list'),
	}),
};

export const skilljarEndpointOutputSchemas = {
	'domains.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(domainReply),
	}),
	'domains.get': z.looseObject({
		id: id,
		name: text.nullish(),
		catalog_title: text.nullish(),
		private: flag.nullish(),
		access: text.nullish(),
		access_code_message_html: text.nullish(),
		marketing_message: text.nullish(),
	}),
	'domains.listSignupFields': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(signupFieldReply),
	}),
	'students.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(studentReply),
	}),
	'students.get': z.looseObject({
		user: personReply,
		registration_count: count.nullish(),
		completion_count: count.nullish(),
		signed_up_at: text.nullish(),
		latest_activity: text.nullish(),
		inactive_at: text.nullish(),
	}),
	'students.update': z.looseObject({
		id: id,
		email: text.nullish(),
		first_name: text.nullish(),
		last_name: text.nullish(),
		inactive_at: text.nullish(),
	}),
	'students.anonymize': z.looseObject({
		user: personReply,
		registration_count: count.nullish(),
		completion_count: count.nullish(),
		signed_up_at: text.nullish(),
		latest_activity: text.nullish(),
		inactive_at: text.nullish(),
	}),
	'students.listGroups': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(groupMembershipReply),
	}),
	'students.listCourses': z.array(studentCourseReply),
	'students.getCourse': z.looseObject({
		published_course_id: id.nullish(),
		domain_name: text.nullish(),
		enrolled_at: text.nullish(),
		enrollment_id: id.nullish(),
		course: courseSummaryReply.nullish(),
		course_progress: courseProgressReply,
		certificate: certificateReply.nullish(),
		all_enrollments: z.array(userEnrollmentReply).nullish(),
	}),
	'students.updateCourseProgress': z.looseObject({
		published_course_id: id.nullish(),
		domain_name: text.nullish(),
		enrolled_at: text.nullish(),
		enrollment_id: id.nullish(),
		course: courseSummaryReply.nullish(),
		course_progress: courseProgressReply,
		certificate: certificateReply.nullish(),
		all_enrollments: z.array(userEnrollmentReply).nullish(),
	}),
	'students.listLessons': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(studentLessonReply),
	}),
	'students.getLesson': z.looseObject({
		lesson: titledReply.nullish(),
		lesson_progress: userLessonProgressLessonProgressReply,
	}),
	'students.updateLessonProgress': z.looseObject({
		lesson: titledReply.nullish(),
		lesson_progress: userLessonProgressLessonProgressReply,
	}),
	'students.listPathEnrollments': z.array(studentPathReply),
	'students.listPlanEnrollments': z.array(studentPlanReply),
	'members.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(memberReply),
	}),
	'members.add': z.looseObject({
		user: fullPersonReply,
		active: flag.nullish(),
		marketing_optin: flag.nullish(),
		enrolled_at: text.nullish(),
		expires_at: text.nullish(),
		access_code: accessCodeReply.nullish(),
		signup_fields: z.array(userSignupFieldValueReply).nullish(),
	}),
	'members.get': z.looseObject({
		user: fullPersonReply,
		active: flag.nullish(),
		marketing_optin: flag.nullish(),
		enrolled_at: text.nullish(),
		expires_at: text.nullish(),
		access_code: accessCodeReply.nullish(),
		signup_fields: z.array(userSignupFieldValueReply).nullish(),
	}),
	'members.update': z.looseObject({
		user: fullPersonReply,
		active: flag.nullish(),
		marketing_optin: flag.nullish(),
		enrolled_at: text.nullish(),
		expires_at: text.nullish(),
		access_code: accessCodeReply.nullish(),
		signup_fields: z.array(userSignupFieldValueReply).nullish(),
	}),
	'members.addMany': z.null(),
	'members.listInvites': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(inviteReply),
	}),
	'members.invite': z.looseObject({
		id: id,
		sent_at: text.nullish(),
		used_at: text.nullish(),
		invite_url: text.nullish(),
	}),
	'members.getInvite': z.looseObject({
		id: id,
		sent_at: text.nullish(),
		used_at: text.nullish(),
		invite_url: text.nullish(),
	}),
	'members.revokeManagerAccess': z.null(),
	'members.listSignupFields': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(userSignupFieldValueReply),
	}),
	'members.setSignupFields': z.looseObject({
		results: z.array(userSignupFieldValueReply),
	}),
	'courses.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(courseReply),
	}),
	'courses.create': z.looseObject({
		id: id,
		enforce_sequential_navigation: flag.nullish(),
		long_description_html: text.nullish(),
		short_description: text.nullish(),
		title: text.nullish(),
		labels: z.array(text).nullish(),
		draft_origin_id: id.nullish(),
		promo_image_url: text.nullish(),
		display_course_and_lesson_time: flag.nullish(),
		manual_course_time: text.nullish(),
		display_manual_course_time: flag.nullish(),
		course_and_lesson_time_format: text.nullish(),
		course_time: text.nullish(),
		created_at: text.nullish(),
		modified_at: text.nullish(),
		average_rating: count.nullish(),
	}),
	'courses.get': z.looseObject({
		id: id,
		enforce_sequential_navigation: flag.nullish(),
		long_description_html: text.nullish(),
		short_description: text.nullish(),
		title: text.nullish(),
		labels: z.array(text).nullish(),
		draft_origin_id: id.nullish(),
		promo_image_url: text.nullish(),
		display_course_and_lesson_time: flag.nullish(),
		manual_course_time: text.nullish(),
		display_manual_course_time: flag.nullish(),
		course_and_lesson_time_format: text.nullish(),
		course_time: text.nullish(),
		created_at: text.nullish(),
		modified_at: text.nullish(),
		average_rating: count.nullish(),
	}),
	'courses.update': z.looseObject({
		id: id,
		enforce_sequential_navigation: flag.nullish(),
		long_description_html: text.nullish(),
		short_description: text.nullish(),
		title: text.nullish(),
		labels: z.array(text).nullish(),
		draft_origin_id: id.nullish(),
		promo_image_url: text.nullish(),
		display_course_and_lesson_time: flag.nullish(),
		manual_course_time: text.nullish(),
		display_manual_course_time: flag.nullish(),
		course_and_lesson_time_format: text.nullish(),
		course_time: text.nullish(),
		created_at: text.nullish(),
		modified_at: text.nullish(),
		average_rating: count.nullish(),
	}),
	'courses.delete': z.null(),
	'courses.listLabels': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(labelLinkReply),
	}),
	'courses.addLabel': z.looseObject({ label: namedReply }),
	'courses.removeLabel': z.null(),
	'lessons.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(lessonReply),
	}),
	'lessons.create': z.looseObject({
		id: id,
		content_asset_id: id.nullish(),
		content_html: text.nullish(),
		content_quiz_id: id.nullish(),
		content_web_package_id: id.nullish(),
		course_id: id.nullish(),
		description_html: text.nullish(),
		display_fullscreen: flag.nullish(),
		optional: flag.nullish(),
		order: count.nullish(),
		search_keywords: text.nullish(),
		time_seconds: count.nullish(),
		title: text.nullish(),
		tooltip_html: text.nullish(),
		type: text.nullish(),
	}),
	'lessons.get': z.looseObject({
		id: id,
		content_asset_id: id.nullish(),
		content_html: text.nullish(),
		content_quiz_id: id.nullish(),
		content_web_package_id: id.nullish(),
		course_id: id.nullish(),
		description_html: text.nullish(),
		display_fullscreen: flag.nullish(),
		optional: flag.nullish(),
		order: count.nullish(),
		search_keywords: text.nullish(),
		time_seconds: count.nullish(),
		title: text.nullish(),
		tooltip_html: text.nullish(),
		type: text.nullish(),
	}),
	'lessons.update': z.looseObject({
		id: id,
		content_asset_id: id.nullish(),
		content_html: text.nullish(),
		content_quiz_id: id.nullish(),
		content_web_package_id: id.nullish(),
		course_id: id.nullish(),
		description_html: text.nullish(),
		display_fullscreen: flag.nullish(),
		optional: flag.nullish(),
		order: count.nullish(),
		search_keywords: text.nullish(),
		time_seconds: count.nullish(),
		title: text.nullish(),
		tooltip_html: text.nullish(),
		type: text.nullish(),
	}),
	'lessons.delete': z.null(),
	'lessons.listContentItems': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(lessonContentItemReply),
	}),
	'lessons.addContentItem': z.looseObject({
		id: id,
		content_asset_id: id.nullish(),
		content_html: text.nullish(),
		content_quiz_id: id.nullish(),
		content_rating_id: id.nullish(),
		header: text.nullish(),
		lesson_id: id.nullish(),
		order: count.nullish(),
		type: text.nullish(),
	}),
	'lessons.getContentItem': z.looseObject({
		id: id,
		content_asset_id: id.nullish(),
		content_html: text.nullish(),
		content_quiz_id: id.nullish(),
		content_rating_id: id.nullish(),
		header: text.nullish(),
		lesson_id: id.nullish(),
		order: count.nullish(),
		type: text.nullish(),
	}),
	'lessons.updateContentItem': z.looseObject({
		id: id,
		content_asset_id: id.nullish(),
		content_html: text.nullish(),
		content_quiz_id: id.nullish(),
		content_rating_id: id.nullish(),
		header: text.nullish(),
		lesson_id: id.nullish(),
		order: count.nullish(),
		type: text.nullish(),
	}),
	'assets.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(assetReply),
	}),
	'assets.create': z.looseObject({
		id: id,
		type: text.nullish(),
		embed_link_url: text.nullish(),
		download_url: text.nullish(),
		name: text.nullish(),
		aspect_ratio: text.nullish(),
		sync_completion: flag.nullish(),
	}),
	'assets.get': z.looseObject({
		id: id,
		type: text.nullish(),
		embed_link_url: text.nullish(),
		download_url: text.nullish(),
		name: text.nullish(),
		aspect_ratio: text.nullish(),
		sync_completion: flag.nullish(),
	}),
	'assets.delete': z.null(),
	'webPackages.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(webPackageReply),
	}),
	'webPackages.create': z.looseObject({
		id: id,
		type: text.nullish(),
		download_url: text.nullish(),
		redirect_on_completion: flag.nullish(),
		state: text.nullish(),
		sync_completion: flag.nullish(),
		title: text.nullish(),
	}),
	'webPackages.get': z.looseObject({
		id: id,
		type: text.nullish(),
		download_url: text.nullish(),
		redirect_on_completion: flag.nullish(),
		state: text.nullish(),
		sync_completion: flag.nullish(),
		title: text.nullish(),
	}),
	'webPackages.delete': z.null(),
	'quizzes.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(quizReply),
	}),
	'quizzes.create': z.looseObject({
		id: id,
		name: text.nullish(),
		html: text.nullish(),
		passing_percentage_correct: count.nullish(),
		show_results_on_failure: flag.nullish(),
		max_attempts: count.nullish(),
		require_correct_response: flag.nullish(),
		randomize_questions: flag.nullish(),
		limit_question_count: count.nullish(),
		randomize_answers: flag.nullish(),
		time_limit_seconds: count.nullish(),
		show_question_feedback: flag.nullish(),
		alignment: text.nullish(),
	}),
	'quizzes.get': z.looseObject({
		id: id,
		name: text.nullish(),
		html: text.nullish(),
		passing_percentage_correct: count.nullish(),
		show_results_on_failure: flag.nullish(),
		max_attempts: count.nullish(),
		require_correct_response: flag.nullish(),
		randomize_questions: flag.nullish(),
		limit_question_count: count.nullish(),
		randomize_answers: flag.nullish(),
		time_limit_seconds: count.nullish(),
		show_question_feedback: flag.nullish(),
		alignment: text.nullish(),
	}),
	'quizzes.update': z.looseObject({
		id: id,
		name: text.nullish(),
		html: text.nullish(),
		passing_percentage_correct: count.nullish(),
		show_results_on_failure: flag.nullish(),
		max_attempts: count.nullish(),
		require_correct_response: flag.nullish(),
		randomize_questions: flag.nullish(),
		limit_question_count: count.nullish(),
		randomize_answers: flag.nullish(),
		time_limit_seconds: count.nullish(),
		show_question_feedback: flag.nullish(),
		alignment: text.nullish(),
	}),
	'quizzes.delete': z.null(),
	'quizzes.listQuestions': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(questionInQuizReply),
	}),
	'quizzes.listQuestionBanks': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(questionBankAssignmentReply),
	}),
	'questionBanks.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(questionBankReply),
	}),
	'questionBanks.create': z.looseObject({
		id: id,
		name: text.nullish(),
		question_count: count.nullish(),
		quiz_association_count: count.nullish(),
	}),
	'questionBanks.get': z.looseObject({
		id: id,
		name: text.nullish(),
		question_count: count.nullish(),
		quiz_association_count: count.nullish(),
	}),
	'questionBanks.update': z.looseObject({
		id: id,
		name: text.nullish(),
		question_count: count.nullish(),
		quiz_association_count: count.nullish(),
	}),
	'questionBanks.delete': z.null(),
	'questionBanks.listQuestions': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(questionInQuizReply),
	}),
	'questions.get': z.looseObject({
		id: id,
		quiz: text.nullish(),
		quiz_question_bank: text.nullish(),
		html: text.nullish(),
		type: text.nullish(),
		requires_manual_grading: flag.nullish(),
		case_sensitive: flag.nullish(),
		correct_answer_feedback_html: text.nullish(),
		incorrect_answer_feedback_html: text.nullish(),
		answers: z.array(answerReply).nullish(),
	}),
	'questions.update': z.looseObject({
		id: id,
		quiz: text.nullish(),
		quiz_question_bank: text.nullish(),
		html: text.nullish(),
		type: text.nullish(),
		requires_manual_grading: flag.nullish(),
		case_sensitive: flag.nullish(),
		correct_answer_feedback_html: text.nullish(),
		incorrect_answer_feedback_html: text.nullish(),
		answers: z.array(answerReply).nullish(),
	}),
	'questions.delete': z.null(),
	'questions.create': z.looseObject({
		id: id,
		quiz: text.nullish(),
		quiz_question_bank: text.nullish(),
		html: text.nullish(),
		type: text.nullish(),
		requires_manual_grading: flag.nullish(),
		case_sensitive: flag.nullish(),
		correct_answer_feedback_html: text.nullish(),
		incorrect_answer_feedback_html: text.nullish(),
		answers: z.array(answerReply).nullish(),
	}),
	'publishedCourses.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(publishedCourseReply),
	}),
	'publishedCourses.publish': z.looseObject({
		id: id,
		course: courseSummaryReply.nullish(),
		slug: text.nullish(),
		course_url: text.nullish(),
		hidden: flag.nullish(),
		strict_enforce_group_visibility: flag.nullish(),
		registration_required: flag.nullish(),
		registration_starts_at: text.nullish(),
		registration_ends_at: text.nullish(),
		restrict_access_start_end_dates: flag.nullish(),
		allow_self_service_reenroll: flag.nullish(),
		unique_progress_per_enrollment: flag.nullish(),
		require_all_prerequisites: flag.nullish(),
		timezone: text.nullish(),
		offer: offerReply.nullish(),
	}),
	'publishedCourses.get': z.looseObject({
		id: id,
		course: courseSummaryReply.nullish(),
		slug: text.nullish(),
		course_url: text.nullish(),
		hidden: flag.nullish(),
		strict_enforce_group_visibility: flag.nullish(),
		registration_required: flag.nullish(),
		registration_starts_at: text.nullish(),
		registration_ends_at: text.nullish(),
		restrict_access_start_end_dates: flag.nullish(),
		allow_self_service_reenroll: flag.nullish(),
		unique_progress_per_enrollment: flag.nullish(),
		require_all_prerequisites: flag.nullish(),
		timezone: text.nullish(),
		offer: offerReply.nullish(),
	}),
	'publishedCourses.update': z.looseObject({
		id: id,
		course: courseSummaryReply.nullish(),
		slug: text.nullish(),
		course_url: text.nullish(),
		hidden: flag.nullish(),
		strict_enforce_group_visibility: flag.nullish(),
		registration_required: flag.nullish(),
		registration_starts_at: text.nullish(),
		registration_ends_at: text.nullish(),
		restrict_access_start_end_dates: flag.nullish(),
		allow_self_service_reenroll: flag.nullish(),
		unique_progress_per_enrollment: flag.nullish(),
		require_all_prerequisites: flag.nullish(),
		timezone: text.nullish(),
		offer: offerReply.nullish(),
	}),
	'publishedCourses.unpublish': z.null(),
	'publishedCourses.listTags': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(tagLinkReply),
	}),
	'publishedCourses.addTag': z.looseObject({ tag: nestedTagReply }),
	'publishedCourses.removeTag': z.null(),
	'publishedCourses.listPrerequisites': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(coursePrerequisiteReply),
	}),
	'publishedCourses.addPrerequisite': z.looseObject({
		published_course: idOnlyReply,
	}),
	'publishedCourses.removePrerequisite': z.null(),
	'publishedCourses.listGroupPrerequisites': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(groupPrerequisiteReply),
	}),
	'publishedCourses.addGroupPrerequisite': z.looseObject({
		student_group: namedReply,
	}),
	'publishedCourses.removeGroupPrerequisite': z.null(),
	'publishedCourses.listGroupVisibility': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(groupVisibilityReply),
	}),
	'publishedCourses.setGroupVisibility': z.looseObject({
		student_group: namedReply,
		is_visible: flag.nullish(),
	}),
	'publishedCourses.removeGroupVisibility': z.null(),
	'publishedCourses.getReenrollmentRule': z.looseObject({
		id: id,
		starts_at: text.nullish(),
		next_run_at: text.nullish(),
		cycle_duration: count.nullish(),
		cycle_duration_unit: text.nullish(),
	}),
	'enrollments.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(enrollmentReply),
	}),
	'enrollments.create': z.looseObject({
		id: id,
		user: personReply.nullish(),
		enrolled_at: text.nullish(),
		expires_at: text.nullish(),
		active: flag.nullish(),
		purchase: enrollmentPurchaseReply.nullish(),
		rating: count.nullish(),
		feedback: text.nullish(),
	}),
	'enrollments.get': z.looseObject({
		id: id,
		user: personReply.nullish(),
		enrolled_at: text.nullish(),
		expires_at: text.nullish(),
		active: flag.nullish(),
		purchase: enrollmentPurchaseReply.nullish(),
		rating: count.nullish(),
		feedback: text.nullish(),
	}),
	'enrollments.update': z.looseObject({
		id: id,
		user: personReply.nullish(),
		enrolled_at: text.nullish(),
		expires_at: text.nullish(),
		active: flag.nullish(),
		purchase: enrollmentPurchaseReply.nullish(),
		rating: count.nullish(),
		feedback: text.nullish(),
	}),
	'paths.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(publishedPathReply),
	}),
	'paths.create': z.looseObject({
		id: id,
		slug: text.nullish(),
		path: pathContentReply.nullish(),
		path_url: text.nullish(),
		hidden: flag.nullish(),
		strict_enforce_group_visibility: flag.nullish(),
		offer: offerReply.nullish(),
		unique_progress_per_enrollment: flag.nullish(),
		created_at: text.nullish(),
		modified_at: text.nullish(),
	}),
	'paths.get': z.looseObject({
		id: id,
		slug: text.nullish(),
		path: pathContentReply.nullish(),
		path_url: text.nullish(),
		hidden: flag.nullish(),
		strict_enforce_group_visibility: flag.nullish(),
		offer: offerReply.nullish(),
		unique_progress_per_enrollment: flag.nullish(),
		created_at: text.nullish(),
		modified_at: text.nullish(),
	}),
	'paths.update': z.looseObject({
		id: id,
		slug: text.nullish(),
		path: pathContentReply.nullish(),
		path_url: text.nullish(),
		hidden: flag.nullish(),
		strict_enforce_group_visibility: flag.nullish(),
		offer: offerReply.nullish(),
		unique_progress_per_enrollment: flag.nullish(),
		created_at: text.nullish(),
		modified_at: text.nullish(),
	}),
	'paths.delete': z.null(),
	'paths.updateContent': z.looseObject({
		id: id,
		title: text.nullish(),
		promo_image_url: text.nullish(),
		short_description: text.nullish(),
		long_description_html: text.nullish(),
		header_html: text.nullish(),
		course_name_singular: text.nullish(),
		course_name_plural: text.nullish(),
		path_item_count: count.nullish(),
	}),
	'paths.listItems': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(pathItemReply),
	}),
	'paths.addItem': z.looseObject({
		id: id,
		order: count.nullish(),
		published_course: pathItemPublishedCourseSummaryReply.nullish(),
	}),
	'paths.updateItem': z.looseObject({
		id: id,
		order: count.nullish(),
		published_course: pathItemPublishedCourseSummaryReply.nullish(),
	}),
	'paths.removeItem': z.null(),
	'paths.listLabels': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(labelLinkReply),
	}),
	'paths.addLabel': z.looseObject({ label: namedReply }),
	'paths.removeLabel': z.null(),
	'paths.listTags': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(tagLinkReply),
	}),
	'paths.addTag': z.looseObject({ tag: nestedTagReply }),
	'paths.removeTag': z.null(),
	'paths.listGroupVisibility': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(groupVisibilityReply),
	}),
	'paths.setGroupVisibility': z.looseObject({
		student_group: namedReply,
		is_visible: flag.nullish(),
	}),
	'paths.removeGroupVisibility': z.null(),
	'paths.listEnrollments': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(enrollmentReply),
	}),
	'paths.enroll': z.looseObject({
		id: id,
		user: personReply.nullish(),
		enrolled_at: text.nullish(),
		expires_at: text.nullish(),
		active: flag.nullish(),
		purchase: enrollmentPurchaseReply.nullish(),
		rating: count.nullish(),
		feedback: text.nullish(),
	}),
	'paths.getEnrollment': z.looseObject({
		id: id,
		user: personReply.nullish(),
		enrolled_at: text.nullish(),
		expires_at: text.nullish(),
		active: flag.nullish(),
		purchase: enrollmentPurchaseReply.nullish(),
		rating: count.nullish(),
		feedback: text.nullish(),
	}),
	'paths.updateEnrollment': z.looseObject({
		id: id,
		user: personReply.nullish(),
		enrolled_at: text.nullish(),
		expires_at: text.nullish(),
		active: flag.nullish(),
		purchase: enrollmentPurchaseReply.nullish(),
		rating: count.nullish(),
		feedback: text.nullish(),
	}),
	'plans.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(planReply),
	}),
	'plans.get': z.looseObject({
		id: id,
		name: text.nullish(),
		slug: text.nullish(),
		plan_url: text.nullish(),
		offer: offerReply.nullish(),
		hidden: flag.nullish(),
		short_description: text.nullish(),
	}),
	'plans.listEnrollments': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(enrollmentReply),
	}),
	'plans.enroll': z.looseObject({
		id: id,
		user: personReply.nullish(),
		enrolled_at: text.nullish(),
		expires_at: text.nullish(),
		active: flag.nullish(),
		purchase: enrollmentPurchaseReply.nullish(),
		rating: count.nullish(),
		feedback: text.nullish(),
	}),
	'plans.getEnrollment': z.looseObject({
		id: id,
		user: personReply.nullish(),
		enrolled_at: text.nullish(),
		expires_at: text.nullish(),
		active: flag.nullish(),
		purchase: enrollmentPurchaseReply.nullish(),
		rating: count.nullish(),
		feedback: text.nullish(),
	}),
	'plans.updateEnrollment': z.looseObject({
		id: id,
		user: personReply.nullish(),
		enrolled_at: text.nullish(),
		expires_at: text.nullish(),
		active: flag.nullish(),
		purchase: enrollmentPurchaseReply.nullish(),
		rating: count.nullish(),
		feedback: text.nullish(),
	}),
	'courseFamilies.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(courseFamilyReply),
	}),
	'courseFamilies.get': z.looseObject({
		id: id,
		title: text.nullish(),
		visible_on_catalog: flag.nullish(),
		series_url: text.nullish(),
		published_course_count: count.nullish(),
		offer: offerReply.nullish(),
	}),
	'courseFamilies.listCourses': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(publishedCourseReply),
	}),
	'groups.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(groupReply),
	}),
	'groups.create': z.looseObject({
		id: id,
		name: text.nullish(),
		user_count: count.nullish(),
		discount_percent: count.nullish(),
		group_category_id: id.nullish(),
		sign_up_field_rule: signUpFieldRuleReply.nullish(),
		rule_email_domains: z.array(text).nullish(),
	}),
	'groups.get': z.looseObject({
		id: id,
		name: text.nullish(),
		user_count: count.nullish(),
		discount_percent: count.nullish(),
		group_category_id: id.nullish(),
		sign_up_field_rule: signUpFieldRuleReply.nullish(),
		rule_email_domains: z.array(text).nullish(),
	}),
	'groups.update': z.looseObject({
		id: id,
		name: text.nullish(),
		user_count: count.nullish(),
		discount_percent: count.nullish(),
		group_category_id: id.nullish(),
		sign_up_field_rule: signUpFieldRuleReply.nullish(),
		rule_email_domains: z.array(text).nullish(),
	}),
	'groups.delete': z.null(),
	'groups.listUsers': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(groupUserReply),
	}),
	'groups.addUser': z.looseObject({
		user: personReply,
		created_at: text.nullish(),
	}),
	'groups.removeUser': z.null(),
	'groups.listEmailDomains': z.looseObject({ email_domains: z.array(text) }),
	'groups.updateEmailDomains': mailRules,
	'groupCategories.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(namedReply),
	}),
	'labels.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(namedReply),
	}),
	'labels.create': z.looseObject({ id: id, name: text.nullish() }),
	'labels.update': z.looseObject({ id: id, name: text.nullish() }),
	'labels.delete': z.null(),
	'tags.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(nestedTagReply),
	}),
	'tags.create': z.looseObject({
		id: id,
		name: text.nullish(),
		slug: text.nullish(),
	}),
	'tags.update': z.looseObject({
		id: id,
		name: text.nullish(),
		slug: text.nullish(),
	}),
	'tags.delete': z.null(),
	'instructors.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(instructorReply),
	}),
	'sessions.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(trainingSessionReply),
	}),
	'sessions.create': z.looseObject({
		id: id,
		instructor_email: text.nullish(),
		provider: text.nullish(),
		lesson: text.nullish(),
		multi_session_event: text.nullish(),
		display_name: text.nullish(),
		starts_at: text.nullish(),
		ends_at: text.nullish(),
		timezone: text.nullish(),
		description: text.nullish(),
		seats_total: count.nullish(),
		location: text.nullish(),
		post_registration_instructions: text.nullish(),
		event_link: text.nullish(),
		tags: z.array(text).nullish(),
	}),
	'sessions.get': z.looseObject({
		id: id,
		instructor_email: text.nullish(),
		provider: text.nullish(),
		lesson: text.nullish(),
		multi_session_event: text.nullish(),
		display_name: text.nullish(),
		starts_at: text.nullish(),
		ends_at: text.nullish(),
		timezone: text.nullish(),
		description: text.nullish(),
		seats_total: count.nullish(),
		location: text.nullish(),
		post_registration_instructions: text.nullish(),
		event_link: text.nullish(),
		tags: z.array(text).nullish(),
	}),
	'sessions.listEvents': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(trainingEventReply),
	}),
	'sessions.getEvent': z.looseObject({
		id: id,
		vilt_session: viltSessionReply.nullish(),
		starts_at: text.nullish(),
		ends_at: text.nullish(),
		location: text.nullish(),
		event_location: viltLocationReply.nullish(),
		timezone: text.nullish(),
	}),
	'registrations.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(registrationReply),
	}),
	'registrations.create': z.looseObject({
		id: id,
		attended: flag.nullish(),
		vilt_session: idOnlyReply.nullish(),
		student_lesson_progress: registeredStudentReply.nullish(),
		user: fullPersonReply.nullish(),
	}),
	'registrations.get': z.looseObject({
		id: id,
		attended: flag.nullish(),
		vilt_session: idOnlyReply.nullish(),
		student_lesson_progress: registeredStudentReply.nullish(),
		user: fullPersonReply.nullish(),
	}),
	'registrations.update': z.looseObject({
		id: id,
		attended: flag.nullish(),
		vilt_session: idOnlyReply.nullish(),
		student_lesson_progress: registeredStudentReply.nullish(),
		user: fullPersonReply.nullish(),
	}),
	'registrations.delete': z.null(),
	'licensePackages.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(licensePackageReply),
	}),
	'licensePackages.get': z.looseObject({
		id: id,
		name: text.nullish(),
		license_count: count.nullish(),
		tracking_id: id.nullish(),
		start_date: text.nullish(),
		end_date: text.nullish(),
		domain_id: id.nullish(),
		license_seats_remaining: count.nullish(),
		offer_ids: z.array(id).nullish(),
		max_unique_seats: count.nullish(),
	}),
	'licensePackages.listStudents': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(licenseSeatReply),
	}),
	'licensePackages.addStudent': z.looseObject({
		id: id,
		student: personReply.nullish(),
		enrolled_at: text.nullish(),
		active: flag.nullish(),
	}),
	'licensePackages.updateStudent': z.looseObject({
		id: id,
		student: personReply.nullish(),
		enrolled_at: text.nullish(),
		active: flag.nullish(),
	}),
	'offers.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(offerReply),
	}),
	'offers.get': z.looseObject({
		id: id,
		course_series_id: id.nullish(),
		published_path_id: id.nullish(),
		published_course_id: id.nullish(),
		plan_id: id.nullish(),
		domain_name: text.nullish(),
		offer_type: text.nullish(),
		price_cents: count.nullish(),
		currency_code: text.nullish(),
		price_credits: count.nullish(),
		sku: text.nullish(),
		max_quantity: count.nullish(),
		active: flag.nullish(),
		starts_at: text.nullish(),
		ends_at: text.nullish(),
		linked_to_plan: flag.nullish(),
		registration_open: flag.nullish(),
		registration_url: text.nullish(),
		price: priceReply.nullish(),
	}),
	'offers.update': z.looseObject({
		id: id,
		course_series_id: id.nullish(),
		published_path_id: id.nullish(),
		published_course_id: id.nullish(),
		plan_id: id.nullish(),
		domain_name: text.nullish(),
		offer_type: text.nullish(),
		price_cents: count.nullish(),
		currency_code: text.nullish(),
		price_credits: count.nullish(),
		sku: text.nullish(),
		max_quantity: count.nullish(),
		active: flag.nullish(),
		starts_at: text.nullish(),
		ends_at: text.nullish(),
		linked_to_plan: flag.nullish(),
		registration_open: flag.nullish(),
		registration_url: text.nullish(),
		price: priceReply.nullish(),
	}),
	'promoCodePools.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(promoCodePoolReply),
	}),
	'promoCodePools.create': z.looseObject({
		id: id,
		name: text.nullish(),
		active: flag.nullish(),
		starts_at: text.nullish(),
		expires_at: text.nullish(),
		expire_content: flag.nullish(),
		discount_type: text.nullish(),
		price_cents: count.nullish(),
		percent_off: count.nullish(),
		single_use_per_user: flag.nullish(),
	}),
	'promoCodePools.get': z.looseObject({
		id: id,
		name: text.nullish(),
		active: flag.nullish(),
		starts_at: text.nullish(),
		expires_at: text.nullish(),
		expire_content: flag.nullish(),
		discount_type: text.nullish(),
		price_cents: count.nullish(),
		percent_off: count.nullish(),
		single_use_per_user: flag.nullish(),
	}),
	'promoCodePools.update': z.looseObject({
		id: id,
		name: text.nullish(),
		active: flag.nullish(),
		starts_at: text.nullish(),
		expires_at: text.nullish(),
		expire_content: flag.nullish(),
		discount_type: text.nullish(),
		price_cents: count.nullish(),
		percent_off: count.nullish(),
		single_use_per_user: flag.nullish(),
	}),
	'promoCodePools.delete': z.null(),
	'promoCodePools.listOffers': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(promoCodePoolOfferReply),
	}),
	'promoCodePools.addOffer': z.looseObject({ offers: z.array(offerReply) }),
	'promoCodePools.removeOffer': z.null(),
	'promoCodes.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(promoCodeReply),
	}),
	'promoCodes.create': z.looseObject({
		id: id,
		code: text.nullish(),
		use_count: count.nullish(),
		max_uses: count.nullish(),
		active: flag.nullish(),
		promo_code_pool_id: id.nullish(),
	}),
	'promoCodes.get': z.looseObject({
		id: id,
		code: text.nullish(),
		use_count: count.nullish(),
		max_uses: count.nullish(),
		active: flag.nullish(),
		promo_code_pool_id: id.nullish(),
	}),
	'promoCodes.update': z.looseObject({
		id: id,
		code: text.nullish(),
		use_count: count.nullish(),
		max_uses: count.nullish(),
		active: flag.nullish(),
		promo_code_pool_id: id.nullish(),
	}),
	'promoCodes.delete': z.null(),
	'trainingCreditCodes.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(trainingCreditCodeReply),
	}),
	'trainingCreditCodes.get': z.looseObject({
		id: id,
		training_credit_code: text.nullish(),
		credits_used: count.nullish(),
		credits_total: count.nullish(),
		expiration_date: text.nullish(),
		expire_content: flag.nullish(),
		tracking_identifier: text.nullish(),
		available_to_all_students: flag.nullish(),
		student_groups: z.array(text).nullish(),
		available_for_all_offers: flag.nullish(),
		offers: z.array(text).nullish(),
	}),
	'purchases.get': z.looseObject({
		id: id,
		user: fullPersonReply.nullish(),
		state: text.nullish(),
		status_msg: text.nullish(),
		purchased_at: text.nullish(),
		refunded_at: text.nullish(),
		refund_cents: count.nullish(),
		payment_processor: text.nullish(),
		order_id: id.nullish(),
		price_cents: count.nullish(),
		quantity: count.nullish(),
		offer_id: id.nullish(),
		offer_sku: text.nullish(),
		offer_description: text.nullish(),
		offer_price_cents: count.nullish(),
		promo_code: text.nullish(),
		promo_code_price_cents: count.nullish(),
		promo_code_percent_off: count.nullish(),
		promo_code_quantity: count.nullish(),
		tax_price_cents: count.nullish(),
		payment_processor_order_id: id.nullish(),
		currency_code: text.nullish(),
	}),
	'catalogPages.list': z.looseObject({
		count: count.nullish(),
		next: text.nullish(),
		previous: text.nullish(),
		results: z.array(catalogPageReply),
	}),
	'catalogPages.get': z.looseObject({
		id: id,
		page_title: text.nullish(),
		slug: text.nullish(),
		short_description: text.nullish(),
		tile_callout: text.nullish(),
		hidden: flag.nullish(),
		strict_enforce_group_visibility: flag.nullish(),
		is_classic: flag.nullish(),
		url: text.nullish(),
		header_html: text.nullish(),
		tile_sort_method: text.nullish(),
		search_location: text.nullish(),
		search_behavior: text.nullish(),
		item_layout: text.nullish(),
	}),
};
