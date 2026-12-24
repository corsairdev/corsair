import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);
// WordPress and LearnDash settings come back as text, numbers or booleans depending on how they were saved.
const value = z.union([z.string(), z.number(), z.boolean()]).nullish();
const text = z
	.union([
		z.looseObject({
			rendered: z.string().nullish(),
			raw: z.string().nullish(),
		}),
		z.string(),
	])
	.nullish();
const page = <T extends z.ZodType>(item: T) =>
	z.object({
		items: z.array(item),
		total: z.number().optional(),
		total_pages: z.number().optional(),
	});
const result = z.looseObject({
	status: z.string().nullish(),
	code: z.string().nullish(),
	message: z.string().nullish(),
	course_id: value,
	group_id: value,
	user_id: value,
});
const course = z.looseObject({
	id: identifier,
	date: value,
	date_gmt: value,
	modified: value,
	modified_gmt: value,
	slug: value,
	status: value,
	type: value,
	link: value,
	title: text,
	content: text,
	excerpt: text,
	author: value,
	featured_media: value,
	template: value,
	price_type: value,
	price_type_paynow_price: value,
	price_type_paynow_enrollment_url: value,
	price_type_subscribe_price: value,
	trial_price: value,
	price_type_subscribe_enrollment_url: value,
	price_type_closed_price: value,
	price_type_closed_custom_button_url: value,
	materials_enabled: value,
	materials: text,
	exam_challenge: value,
	disable_content_table: value,
	lessons_per_page: value,
	lesson_per_page_custom: value,
	topic_per_page_custom: value,
	requirements_for_enrollment: value,
	prerequisite_enabled: value,
	prerequisite_compare: value,
	prerequisites: z.json().nullish(),
	points_enabled: value,
	points_access: value,
	points_amount: value,
	progression_disabled: value,
	expire_access: value,
	expire_access_days: value,
	expire_access_delete_progress: value,
	password: value,
	ld_course_category: z.json().nullish(),
	ld_course_tag: z.json().nullish(),
});
const lesson = z.looseObject({
	id: identifier,
	date: value,
	date_gmt: value,
	modified: value,
	modified_gmt: value,
	slug: value,
	status: value,
	type: value,
	link: value,
	title: text,
	content: text,
	excerpt: text,
	author: value,
	featured_media: value,
	template: value,
	materials_enabled: value,
	materials: text,
	video_enabled: value,
	video_url: value,
	video_shown: value,
	video_auto_complete: value,
	video_auto_complete_delay: value,
	video_show_complete_button: value,
	video_auto_start: value,
	video_show_controls: value,
	video_focus_pause: value,
	video_resume: value,
	assignment_upload_enabled: value,
	assignment_points_enabled: value,
	assignment_points_amount: value,
	assignment_auto_approve: value,
	assignment_deletion_enabled: value,
	assignment_upload_limit_extensions: z.json().nullish(),
	assignment_upload_limit_size: value,
	assignment_upload_limit_count: value,
	forced_timer_enabled: value,
	forced_timer_amount: value,
	course: value,
	is_sample: value,
	visible_type: value,
	is_external: value,
	external_type: value,
	external_require_attendance: value,
	visible_after: value,
	visible_after_specific_date: value,
	ld_lesson_category: z.json().nullish(),
	ld_lesson_tag: z.json().nullish(),
});
const topic = z.looseObject({
	id: identifier,
	date: value,
	date_gmt: value,
	modified: value,
	modified_gmt: value,
	slug: value,
	status: value,
	type: value,
	link: value,
	title: text,
	content: text,
	excerpt: text,
	author: value,
	featured_media: value,
	template: value,
	materials_enabled: value,
	materials: text,
	video_enabled: value,
	video_url: value,
	video_shown: value,
	video_auto_complete: value,
	video_auto_complete_delay: value,
	video_show_complete_button: value,
	video_auto_start: value,
	video_show_controls: value,
	video_focus_pause: value,
	video_resume: value,
	assignment_upload_enabled: value,
	assignment_points_enabled: value,
	assignment_points_amount: value,
	assignment_auto_approve: value,
	assignment_deletion_enabled: value,
	assignment_upload_limit_extensions: z.json().nullish(),
	assignment_upload_limit_size: value,
	assignment_upload_limit_count: value,
	forced_timer_enabled: value,
	forced_timer_amount: value,
	course: value,
	lesson: value,
	visible_type: value,
	is_external: value,
	external_type: value,
	external_require_attendance: value,
	visible_after: value,
	visible_after_specific_date: value,
	password: value,
	ld_topic_category: z.json().nullish(),
	ld_topic_tag: z.json().nullish(),
});
const quiz = z.looseObject({
	id: identifier,
	date: value,
	date_gmt: value,
	modified: value,
	modified_gmt: value,
	slug: value,
	status: value,
	type: value,
	link: value,
	title: text,
	content: text,
	excerpt: text,
	author: value,
	featured_media: value,
	template: value,
	visible_type: value,
	visible_after: value,
	visible_after_specific_date: value,
	is_external: value,
	external_type: value,
	external_require_attendance: value,
	prerequisites: z.json().nullish(),
	registered_users_only: value,
	passing_percentage: value,
	certificate_award_threshold: value,
	certificate: value,
	quiz_resume: value,
	quiz_resume_cookie_send_timer: value,
	retry_restrictions_enabled: value,
	retry_repeats: value,
	answer_all_questions_enabled: value,
	time_limit_enabled: value,
	time_limit_time: value,
	materials_enabled: value,
	materials: text,
	auto_start: value,
	quiz_modus: value,
	review_table_enabled: value,
	summary_hide: value,
	skip_question_disabled: value,
	custom_sorting: value,
	sort_categories: value,
	question_random: value,
	show_max_question: value,
	show_points: value,
	show_category: value,
	hide_question_position_overview: value,
	hide_question_numbering: value,
	numbered_answer: value,
	answer_random: value,
	title_hidden: value,
	restart_button_hide: value,
	show_average_result: value,
	show_category_score: value,
	hide_result_points: value,
	hide_result_correct_question: value,
	hide_result_quiz_time: value,
	custom_answer_feedback: value,
	hide_answer_message_box: value,
	disabled_answer_mark: value,
	view_question_button_hidden: value,
	toplist_enabled: value,
	toplist_data_add_permissions: value,
	toplist_data_add_multiple: value,
	toplist_data_add_automatic: value,
	toplist_data_show_limit: value,
	toplist_data_sort: value,
	toplist_data_showin_enabled: value,
	toplist_data_add_delay: value,
	toplist_data_shown: value,
	statistics_enabled: value,
	view_profile_statistics_enabled: value,
	statistics_ip_lock_enabled: value,
	statistics_ip_lock: value,
	email_enabled: value,
	email_admin_enabled: value,
	email_user_enabled: value,
	email_notification: value,
	custom_fields: z.json().nullish(),
	password: value,
});
const question = z.looseObject({
	id: identifier,
	date: value,
	date_gmt: value,
	modified: value,
	modified_gmt: value,
	slug: value,
	status: value,
	type: value,
	link: value,
	title: text,
	content: text,
	excerpt: text,
	author: value,
	featured_media: value,
	template: value,
	quiz: value,
	question_type: value,
	points_total: value,
	points_per_answer: value,
	points_show_in_message: value,
	points_diff_modus: value,
	disable_correct: value,
	correct_message: text,
	incorrect_message: text,
	correct_same: value,
	hints_enabled: value,
	hints_message: text,
	answers: z.json().nullish(),
});
const group = z.looseObject({
	id: identifier,
	date: value,
	date_gmt: value,
	modified: value,
	modified_gmt: value,
	slug: value,
	status: value,
	type: value,
	link: value,
	title: text,
	content: text,
	author: value,
	featured_media: value,
	template: value,
	materials_enabled: value,
	materials: text,
	certificate: value,
	disable_content_table: value,
	group_courses_order_enabled: value,
	courses_orderby: value,
	courses_order: value,
	price_type: value,
	price_type_paynow_price: value,
	group_price_type_paynow_enrollment_url: value,
	price_type_subscribe_price: value,
	trial_price: value,
	group_price_type_subscribe_enrollment_url: value,
	price_type_closed_price: value,
	price_type_closed_custom_button_url: value,
	group_start_date: value,
	group_end_date: value,
	group_seats_limit: value,
	categories: z.json().nullish(),
	tags: z.json().nullish(),
	ld_group_category: z.json().nullish(),
	ld_group_tag: z.json().nullish(),
});
const assignment = z.looseObject({
	id: identifier,
	date: value,
	date_gmt: value,
	modified: value,
	modified_gmt: value,
	slug: value,
	status: value,
	type: value,
	link: value,
	title: text,
	content: text,
	excerpt: text,
	author: value,
	featured_media: value,
	template: value,
	course: value,
	lesson: value,
	topic: value,
	approved_status: value,
	points_enabled: value,
	points_max: value,
	points_awarded: value,
});
const essay = z.looseObject({
	id: identifier,
	date: value,
	date_gmt: value,
	modified: value,
	modified_gmt: value,
	slug: value,
	status: value,
	type: value,
	link: value,
	title: text,
	content: text,
	excerpt: text,
	author: value,
	featured_media: value,
	template: value,
	course: value,
	lesson: value,
	topic: value,
	points_max: value,
	points_awarded: value,
});
const user = z.looseObject({
	id: identifier,
	name: value,
	url: value,
	description: value,
	link: value,
	slug: value,
	username: value,
	first_name: value,
	last_name: value,
	email: value,
	roles: z.json().nullish(),
	registered_date: value,
});
const statistic = z.looseObject({
	id: identifier,
	quiz: value,
	user: value,
	date: value,
	date_gmt: value,
	answers_correct: value,
	answers_incorrect: value,
	points_scored: value,
	points_total: value,
});
const statisticQuestion = z.looseObject({
	id: identifier,
	statistic: value,
	quiz: value,
	question: value,
	question_type: value,
	points_scored: value,
	points_total: value,
	answers: z.json().nullish(),
	student: z.json().nullish(),
});
const courseProgress = z.looseObject({
	course: identifier,
	progress_status: value,
	last_step: value,
	steps_completed: value,
	steps_total: value,
	date_started_gmt: value,
	date_started: value,
	date_completed_gmt: value,
	date_completed: value,
});
const stepProgress = z.looseObject({
	step: identifier,
	post_type: value,
	step_name: value,
	step_status: value,
	date_started_gmt: value,
	date_started: value,
	date_completed_gmt: value,
	date_completed: value,
	awarded_certificate_url: value,
});
const examProgress = z.looseObject({
	id: identifier,
	course_id: value,
	user_id: value,
	title: value,
	status: value,
	status_label: value,
	date_started_gmt: value,
	date_started: value,
	date_completed_gmt: value,
	date_completed: value,
	questions_amount: value,
	questions_total_correct: value,
	questions_total_incorrect: value,
	questions_success_rate: value,
});
const quizProgress = z.looseObject({
	id: identifier,
	quiz: value,
	course: value,
	lesson: value,
	topic: value,
	user: value,
	percentage: value,
	timespent: value,
	has_graded: value,
	started: value,
	completed: value,
	points_scored: value,
	points_total: value,
	statistic: value,
});
const step = z.number().int().positive();
// The site keys the outline by ID, so a repeated one would silently replace the first.
const once =
	<T>(id: (item: T) => number) =>
	(items: T[]) =>
		new Set(items.map(id)).size === items.length;
const quizList = z.array(step).refine(
	once((id: number) => id),
	'Name each quiz once',
);
const outline = z.object({
	lessons: z.array(
		z.object({
			id: step,
			topics: z.array(z.object({ id: step, quizzes: z.array(step) })),
			quizzes: z.array(step),
		}),
	),
	quizzes: z.array(step),
});
const userCourse = z.looseObject({
	id: identifier,
	date: value,
	date_gmt: value,
	modified: value,
	modified_gmt: value,
	slug: value,
	status: value,
	type: value,
	link: value,
	title: text,
	content: text,
	excerpt: text,
	author: value,
	featured_media: value,
	template: value,
	price_type: value,
	price_type_paynow_price: value,
	price_type_paynow_enrollment_url: value,
	price_type_subscribe_price: value,
	trial_price: value,
	price_type_subscribe_enrollment_url: value,
	price_type_closed_price: value,
	price_type_closed_custom_button_url: value,
	materials_enabled: value,
	materials: text,
	exam_challenge: value,
	disable_content_table: value,
	lessons_per_page: value,
	lesson_per_page_custom: value,
	topic_per_page_custom: value,
	requirements_for_enrollment: value,
	prerequisite_enabled: value,
	prerequisite_compare: value,
	prerequisites: z.json().nullish(),
	points_enabled: value,
	points_access: value,
	points_amount: value,
	progression_disabled: value,
	expire_access: value,
	expire_access_days: value,
	expire_access_delete_progress: value,
	password: value,
	ld_course_category: z.json().nullish(),
	ld_course_tag: z.json().nullish(),
	enrolled_at: value,
	enrolled_at_gmt: value,
});

export const learndashEndpointInputSchemas = {
	'courses.list': z.strictObject({
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published after a given ISO8601 compliant date.',
			),
		modified_after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified after a given ISO8601 compliant date.',
			),
		author: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to posts assigned to specific authors.'),
		before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published before a given ISO8601 compliant date.',
			),
		modified_before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified before a given ISO8601 compliant date.',
			),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by post attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts with one or more specific slugs.'),
		status: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts assigned one or more statuses.'),
		ld_course_category: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_course_category taxonomy.',
			),
		ld_course_tag: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_course_tag taxonomy.',
			),
	}),
	'courses.get': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
	}),
	'courses.createDraft': z.strictObject({
		body: z.strictObject({
			title: z.string().min(1),
			content: z.string().optional(),
			featured_media: z
				.number()
				.int()
				.optional()
				.describe('The ID of the featured media for the post.'),
			menu_order: z
				.number()
				.int()
				.optional()
				.describe('The order of the post in relation to other posts.'),
			ld_course_category: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_course_category taxonomy.',
				),
			ld_course_tag: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_course_tag taxonomy.',
				),
			materials_enabled: z
				.boolean()
				.optional()
				.describe('Supplemental Materials Enabled'),
			materials: z.string().optional().describe('Supplemental Materials'),
			status: z.literal('draft').default('draft'),
		}),
	}),
	'courses.create': z.strictObject({
		body: z.strictObject({
			date: z
				.string()
				.optional()
				.describe("The date the post was published, in the site's timezone."),
			date_gmt: z
				.string()
				.optional()
				.describe('The date the post was published, as GMT.'),
			slug: z
				.string()
				.optional()
				.describe(
					'An alphanumeric identifier for the post unique to its type.',
				),
			status: z
				.enum(['publish', 'future', 'draft', 'pending', 'private'])
				.describe('publish shows it now, future waits for date.'),
			password: z
				.string()
				.optional()
				.describe('A password to protect access to the content and excerpt.'),
			title: z.string().min(1),
			content: z.string().optional(),
			author: z
				.number()
				.int()
				.optional()
				.describe('The ID for the author of the post.'),
			featured_media: z
				.number()
				.int()
				.optional()
				.describe('The ID of the featured media for the post.'),
			menu_order: z
				.number()
				.int()
				.optional()
				.describe('The order of the post in relation to other posts.'),
			template: z
				.string()
				.optional()
				.describe('The theme file to use to display the post.'),
			ld_course_category: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_course_category taxonomy.',
				),
			ld_course_tag: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_course_tag taxonomy.',
				),
			price_type: z
				.enum(['open', 'closed', 'free', 'paynow', 'subscribe'])
				.optional()
				.describe('Course Price Type'),
			price_type_paynow_price: z
				.string()
				.optional()
				.describe('Pay Now Course Price'),
			price_type_paynow_enrollment_url: z
				.string()
				.optional()
				.describe('Pay Now course Enrollment URL'),
			price_type_subscribe_price: z
				.string()
				.optional()
				.describe('Subscribe Course Price'),
			trial_price: z.string().optional().describe('Course Trial Price'),
			price_type_subscribe_enrollment_url: z
				.string()
				.optional()
				.describe('Subscribe course Enrollment URL'),
			price_type_closed_price: z
				.string()
				.optional()
				.describe('Closed Course Price'),
			price_type_closed_custom_button_url: z
				.string()
				.optional()
				.describe('Closed Course Button URL'),
			materials_enabled: z
				.boolean()
				.optional()
				.describe('Supplemental Materials Enabled'),
			materials: z.string().optional().describe('Supplemental Materials'),
			exam_challenge: z.number().int().optional().describe('Challenge Exam'),
			disable_content_table: z
				.boolean()
				.optional()
				.describe('Disable Course Content Table'),
			lessons_per_page: z.boolean().optional().describe('Custom Pagination'),
			lesson_per_page_custom: z
				.number()
				.int()
				.optional()
				.describe('Lessons per page'),
			topic_per_page_custom: z
				.number()
				.int()
				.optional()
				.describe('Topics per page'),
			requirements_for_enrollment: z
				.enum(['', 'course_prerequisite_enabled', 'course_points_enabled'])
				.optional()
				.describe(
					'Requirements for Enrollment. Empty string means no restrictions and students have access without prerequisite restrictions. "course_prerequisite_enabled" means prerequisite courses must be completed first. "course_points_enabled" means a specific number of course points are required for access.',
				),
			prerequisite_compare: z
				.enum(['ANY', 'ALL'])
				.optional()
				.describe(
					'Prerequisite Compare Mode. "ALL" means all prerequisites must be completed. "ANY" means at least one prerequisite must be completed. Requires "requirements_for_enrollment" to be set to "course_prerequisite_enabled".',
				),
			prerequisites: z
				.array(z.number().int())
				.optional()
				.describe(
					'Course prerequisites. Requires "requirements_for_enrollment" to be set to "course_prerequisite_enabled".',
				),
			points_enabled: z.boolean().optional(),
			points_access: z
				.number()
				.optional()
				.describe(
					'Number of course points required to gain access to this course.',
				),
			expire_access: z
				.boolean()
				.optional()
				.describe('Course Access Expiration'),
			expire_access_days: z.number().int().optional().describe('Access Period'),
			expire_access_delete_progress: z
				.boolean()
				.optional()
				.describe('Data Deletion'),
			course_start_date: z
				.string()
				.optional()
				.describe('Start Date in RFC3339 format. Give the time zone offset.'),
			course_end_date: z
				.string()
				.optional()
				.describe('End Date in RFC3339 format. Give the time zone offset.'),
			course_seats_limit: z
				.number()
				.int()
				.optional()
				.describe(
					'Limits the number of students who can take your course. When the limit is reached the course can no longer be purchased or enrolled in. Admins can enroll students even if the limit is reached. It does not affect open courses. 0 means no limit.',
				),
			certificate: z.number().int().optional().describe('Course Certificate'),
			points_amount: z.number().optional().describe('Course Completion Points'),
			progression_disabled: z
				.boolean()
				.optional()
				.describe('Course Progression Disabled'),
		}),
	}),
	'courses.updateContent': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				title: z.string().optional(),
				content: z.string().optional(),
				featured_media: z
					.number()
					.int()
					.optional()
					.describe('The ID of the featured media for the post.'),
				menu_order: z
					.number()
					.int()
					.optional()
					.describe('The order of the post in relation to other posts.'),
				ld_course_category: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_course_category taxonomy.',
					),
				ld_course_tag: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_course_tag taxonomy.',
					),
				materials_enabled: z
					.boolean()
					.optional()
					.describe('Supplemental Materials Enabled'),
				materials: z.string().optional().describe('Supplemental Materials'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'courses.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				date: z
					.string()
					.optional()
					.describe("The date the post was published, in the site's timezone."),
				date_gmt: z
					.string()
					.optional()
					.describe('The date the post was published, as GMT.'),
				slug: z
					.string()
					.optional()
					.describe(
						'An alphanumeric identifier for the post unique to its type.',
					),
				status: z
					.enum(['publish', 'future', 'draft', 'pending', 'private'])
					.optional()
					.describe('publish shows it now, future waits for date.'),
				password: z
					.string()
					.optional()
					.describe('A password to protect access to the content and excerpt.'),
				title: z.string().optional(),
				content: z.string().optional(),
				author: z
					.number()
					.int()
					.optional()
					.describe('The ID for the author of the post.'),
				featured_media: z
					.number()
					.int()
					.optional()
					.describe('The ID of the featured media for the post.'),
				menu_order: z
					.number()
					.int()
					.optional()
					.describe('The order of the post in relation to other posts.'),
				template: z
					.string()
					.optional()
					.describe('The theme file to use to display the post.'),
				ld_course_category: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_course_category taxonomy.',
					),
				ld_course_tag: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_course_tag taxonomy.',
					),
				price_type: z
					.enum(['open', 'closed', 'free', 'paynow', 'subscribe'])
					.optional()
					.describe('Course Price Type'),
				price_type_paynow_price: z
					.string()
					.optional()
					.describe('Pay Now Course Price'),
				price_type_paynow_enrollment_url: z
					.string()
					.optional()
					.describe('Pay Now course Enrollment URL'),
				price_type_subscribe_price: z
					.string()
					.optional()
					.describe('Subscribe Course Price'),
				trial_price: z.string().optional().describe('Course Trial Price'),
				price_type_subscribe_enrollment_url: z
					.string()
					.optional()
					.describe('Subscribe course Enrollment URL'),
				price_type_closed_price: z
					.string()
					.optional()
					.describe('Closed Course Price'),
				price_type_closed_custom_button_url: z
					.string()
					.optional()
					.describe('Closed Course Button URL'),
				materials_enabled: z
					.boolean()
					.optional()
					.describe('Supplemental Materials Enabled'),
				materials: z.string().optional().describe('Supplemental Materials'),
				exam_challenge: z.number().int().optional().describe('Challenge Exam'),
				disable_content_table: z
					.boolean()
					.optional()
					.describe('Disable Course Content Table'),
				lessons_per_page: z.boolean().optional().describe('Custom Pagination'),
				lesson_per_page_custom: z
					.number()
					.int()
					.optional()
					.describe('Lessons per page'),
				topic_per_page_custom: z
					.number()
					.int()
					.optional()
					.describe('Topics per page'),
				requirements_for_enrollment: z
					.enum(['', 'course_prerequisite_enabled', 'course_points_enabled'])
					.optional()
					.describe(
						'Requirements for Enrollment. Empty string means no restrictions and students have access without prerequisite restrictions. "course_prerequisite_enabled" means prerequisite courses must be completed first. "course_points_enabled" means a specific number of course points are required for access.',
					),
				prerequisite_compare: z
					.enum(['ANY', 'ALL'])
					.optional()
					.describe(
						'Prerequisite Compare Mode. "ALL" means all prerequisites must be completed. "ANY" means at least one prerequisite must be completed. Requires "requirements_for_enrollment" to be set to "course_prerequisite_enabled".',
					),
				prerequisites: z
					.array(z.number().int())
					.optional()
					.describe(
						'Course prerequisites. Requires "requirements_for_enrollment" to be set to "course_prerequisite_enabled".',
					),
				points_enabled: z.boolean().optional(),
				points_access: z
					.number()
					.optional()
					.describe(
						'Number of course points required to gain access to this course.',
					),
				expire_access: z
					.boolean()
					.optional()
					.describe('Course Access Expiration'),
				expire_access_days: z
					.number()
					.int()
					.optional()
					.describe('Access Period'),
				expire_access_delete_progress: z
					.boolean()
					.optional()
					.describe('Data Deletion'),
				course_start_date: z
					.string()
					.optional()
					.describe('Start Date in RFC3339 format. Give the time zone offset.'),
				course_end_date: z
					.string()
					.optional()
					.describe('End Date in RFC3339 format. Give the time zone offset.'),
				course_seats_limit: z
					.number()
					.int()
					.optional()
					.describe(
						'Limits the number of students who can take your course. When the limit is reached the course can no longer be purchased or enrolled in. Admins can enroll students even if the limit is reached. It does not affect open courses. 0 means no limit.',
					),
				certificate: z.number().int().optional().describe('Course Certificate'),
				points_amount: z
					.number()
					.optional()
					.describe('Course Completion Points'),
				progression_disabled: z
					.boolean()
					.optional()
					.describe('Course Progression Disabled'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'courses.remove': z.strictObject({
		id: segment,
		force: z
			.boolean()
			.optional()
			.describe(
				'true deletes for good. Otherwise it goes to the WordPress trash.',
			),
	}),
	'lessons.list': z.strictObject({
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published after a given ISO8601 compliant date.',
			),
		modified_after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified after a given ISO8601 compliant date.',
			),
		author: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to posts assigned to specific authors.'),
		before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published before a given ISO8601 compliant date.',
			),
		modified_before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified before a given ISO8601 compliant date.',
			),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by post attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts with one or more specific slugs.'),
		status: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts assigned one or more statuses.'),
		ld_lesson_category: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_lesson_category taxonomy.',
			),
		ld_lesson_tag: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_lesson_tag taxonomy.',
			),
		course: z
			.number()
			.int()
			.optional()
			.describe(
				'Limit results to be within a specific Course. Required for non-admin users.',
			),
	}),
	'lessons.get': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
	}),
	'lessons.createDraft': z.strictObject({
		body: z.strictObject({
			title: z.string().min(1),
			content: z.string().optional(),
			featured_media: z
				.number()
				.int()
				.optional()
				.describe('The ID of the featured media for the post.'),
			menu_order: z
				.number()
				.int()
				.optional()
				.describe('The order of the post in relation to other posts.'),
			ld_lesson_category: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_lesson_category taxonomy.',
				),
			ld_lesson_tag: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_lesson_tag taxonomy.',
				),
			materials_enabled: z
				.boolean()
				.optional()
				.describe('Supplemental Materials Enabled'),
			materials: z.string().optional().describe('Supplemental Materials'),
			video_enabled: z
				.boolean()
				.optional()
				.describe('Lesson Video Progression Enabled'),
			video_url: z.string().optional().describe('Lesson Video Progression URL'),
			video_shown: z
				.enum(['BEFORE', 'AFTER'])
				.optional()
				.describe('Lesson Video Shown before or after sub-steps'),
			course: z.number().int().optional().describe('Associated Course'),
			is_sample: z.boolean().optional().describe('Sample Lesson'),
			status: z.literal('draft').default('draft'),
		}),
	}),
	'lessons.create': z.strictObject({
		body: z.strictObject({
			date: z
				.string()
				.optional()
				.describe("The date the post was published, in the site's timezone."),
			date_gmt: z
				.string()
				.optional()
				.describe('The date the post was published, as GMT.'),
			slug: z
				.string()
				.optional()
				.describe(
					'An alphanumeric identifier for the post unique to its type.',
				),
			status: z
				.enum(['publish', 'future', 'draft', 'pending', 'private'])
				.describe('publish shows it now, future waits for date.'),
			password: z
				.string()
				.optional()
				.describe('A password to protect access to the content and excerpt.'),
			title: z.string().min(1),
			content: z.string().optional(),
			author: z
				.number()
				.int()
				.optional()
				.describe('The ID for the author of the post.'),
			featured_media: z
				.number()
				.int()
				.optional()
				.describe('The ID of the featured media for the post.'),
			menu_order: z
				.number()
				.int()
				.optional()
				.describe('The order of the post in relation to other posts.'),
			template: z
				.string()
				.optional()
				.describe('The theme file to use to display the post.'),
			ld_lesson_category: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_lesson_category taxonomy.',
				),
			ld_lesson_tag: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_lesson_tag taxonomy.',
				),
			materials_enabled: z
				.boolean()
				.optional()
				.describe('Supplemental Materials Enabled'),
			materials: z.string().optional().describe('Supplemental Materials'),
			video_enabled: z
				.boolean()
				.optional()
				.describe('Lesson Video Progression Enabled'),
			video_url: z.string().optional().describe('Lesson Video Progression URL'),
			video_shown: z
				.enum(['BEFORE', 'AFTER'])
				.optional()
				.describe('Lesson Video Shown before or after sub-steps'),
			video_auto_complete: z
				.boolean()
				.optional()
				.describe('Lesson Video Auto-complete'),
			video_auto_complete_delay: z
				.number()
				.int()
				.optional()
				.describe('Lesson Video Completion Delay (seconds).'),
			video_show_complete_button: z
				.boolean()
				.optional()
				.describe('Lesson Video Show Mark Complete Button'),
			video_auto_start: z
				.boolean()
				.optional()
				.describe('Lesson Video Autostart'),
			video_show_controls: z
				.boolean()
				.optional()
				.describe(
					'Lesson Video Controls Display. YouTube and local videos only',
				),
			video_focus_pause: z
				.boolean()
				.optional()
				.describe('Video Pause on Window Unfocused'),
			video_resume: z.boolean().optional().describe('Video Resume'),
			assignment_upload_enabled: z
				.boolean()
				.optional()
				.describe('Lesson Assignment Uploads Enabled'),
			assignment_upload_limit_extensions: z
				.string()
				.optional()
				.describe(
					'Lesson Assignment Allowed file extensions. Comma separated pdf, xls, zip',
				),
			assignment_upload_limit_size: z
				.string()
				.optional()
				.describe(
					'Lesson Assignment Upload size limit. Max per server is 300M',
				),
			assignment_points_enabled: z
				.boolean()
				.optional()
				.describe('Lesson Assignment Points Enabled'),
			assignment_points_amount: z
				.number()
				.int()
				.optional()
				.describe('Lesson Assignment Points Amount'),
			assignment_auto_approve: z
				.boolean()
				.optional()
				.describe('Lesson Assignment Auto-approve Enabled'),
			assignment_upload_limit_count: z
				.number()
				.int()
				.optional()
				.describe('Lesson Assignment Upload Count Limit.'),
			assignment_deletion_enabled: z
				.boolean()
				.optional()
				.describe('Lesson Assignment Allow File Deletion.'),
			forced_timer_enabled: z
				.boolean()
				.optional()
				.describe('Lesson Time Enabled'),
			forced_timer_amount: z
				.number()
				.int()
				.optional()
				.describe('Lesson Timer Amount.'),
			course: z.number().int().optional().describe('Associated Course'),
			is_sample: z.boolean().optional().describe('Sample Lesson'),
			visible_type: z
				.enum(['', 'visible_after', 'visible_after_specific_date'])
				.optional()
				.describe('Available Release Schedule'),
			visible_after: z
				.number()
				.int()
				.optional()
				.describe('Visible After X day(s)'),
			visible_after_specific_date: z
				.string()
				.optional()
				.describe('Visible After Specific Date (YYYY-MM-DD)'),
			is_external: z.boolean().optional().describe('External Lesson'),
			external_type: z
				.enum(['virtual', 'in-person'])
				.optional()
				.describe('Type'),
			external_require_attendance: z
				.enum(['', 'yes'])
				.optional()
				.describe('Require Attendance'),
		}),
	}),
	'lessons.updateContent': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				title: z.string().optional(),
				content: z.string().optional(),
				featured_media: z
					.number()
					.int()
					.optional()
					.describe('The ID of the featured media for the post.'),
				menu_order: z
					.number()
					.int()
					.optional()
					.describe('The order of the post in relation to other posts.'),
				ld_lesson_category: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_lesson_category taxonomy.',
					),
				ld_lesson_tag: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_lesson_tag taxonomy.',
					),
				materials_enabled: z
					.boolean()
					.optional()
					.describe('Supplemental Materials Enabled'),
				materials: z.string().optional().describe('Supplemental Materials'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'lessons.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				date: z
					.string()
					.optional()
					.describe("The date the post was published, in the site's timezone."),
				date_gmt: z
					.string()
					.optional()
					.describe('The date the post was published, as GMT.'),
				slug: z
					.string()
					.optional()
					.describe(
						'An alphanumeric identifier for the post unique to its type.',
					),
				status: z
					.enum(['publish', 'future', 'draft', 'pending', 'private'])
					.optional()
					.describe('publish shows it now, future waits for date.'),
				password: z
					.string()
					.optional()
					.describe('A password to protect access to the content and excerpt.'),
				title: z.string().optional(),
				content: z.string().optional(),
				author: z
					.number()
					.int()
					.optional()
					.describe('The ID for the author of the post.'),
				featured_media: z
					.number()
					.int()
					.optional()
					.describe('The ID of the featured media for the post.'),
				menu_order: z
					.number()
					.int()
					.optional()
					.describe('The order of the post in relation to other posts.'),
				template: z
					.string()
					.optional()
					.describe('The theme file to use to display the post.'),
				ld_lesson_category: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_lesson_category taxonomy.',
					),
				ld_lesson_tag: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_lesson_tag taxonomy.',
					),
				materials_enabled: z
					.boolean()
					.optional()
					.describe('Supplemental Materials Enabled'),
				materials: z.string().optional().describe('Supplemental Materials'),
				video_enabled: z
					.boolean()
					.optional()
					.describe('Lesson Video Progression Enabled'),
				video_url: z
					.string()
					.optional()
					.describe('Lesson Video Progression URL'),
				video_shown: z
					.enum(['BEFORE', 'AFTER'])
					.optional()
					.describe('Lesson Video Shown before or after sub-steps'),
				video_auto_complete: z
					.boolean()
					.optional()
					.describe('Lesson Video Auto-complete'),
				video_auto_complete_delay: z
					.number()
					.int()
					.optional()
					.describe('Lesson Video Completion Delay (seconds).'),
				video_show_complete_button: z
					.boolean()
					.optional()
					.describe('Lesson Video Show Mark Complete Button'),
				video_auto_start: z
					.boolean()
					.optional()
					.describe('Lesson Video Autostart'),
				video_show_controls: z
					.boolean()
					.optional()
					.describe(
						'Lesson Video Controls Display. YouTube and local videos only',
					),
				video_focus_pause: z
					.boolean()
					.optional()
					.describe('Video Pause on Window Unfocused'),
				video_resume: z.boolean().optional().describe('Video Resume'),
				assignment_upload_enabled: z
					.boolean()
					.optional()
					.describe('Lesson Assignment Uploads Enabled'),
				assignment_upload_limit_extensions: z
					.string()
					.optional()
					.describe(
						'Lesson Assignment Allowed file extensions. Comma separated pdf, xls, zip',
					),
				assignment_upload_limit_size: z
					.string()
					.optional()
					.describe(
						'Lesson Assignment Upload size limit. Max per server is 300M',
					),
				assignment_points_enabled: z
					.boolean()
					.optional()
					.describe('Lesson Assignment Points Enabled'),
				assignment_points_amount: z
					.number()
					.int()
					.optional()
					.describe('Lesson Assignment Points Amount'),
				assignment_auto_approve: z
					.boolean()
					.optional()
					.describe('Lesson Assignment Auto-approve Enabled'),
				assignment_upload_limit_count: z
					.number()
					.int()
					.optional()
					.describe('Lesson Assignment Upload Count Limit.'),
				assignment_deletion_enabled: z
					.boolean()
					.optional()
					.describe('Lesson Assignment Allow File Deletion.'),
				forced_timer_enabled: z
					.boolean()
					.optional()
					.describe('Lesson Time Enabled'),
				forced_timer_amount: z
					.number()
					.int()
					.optional()
					.describe('Lesson Timer Amount.'),
				course: z.number().int().optional().describe('Associated Course'),
				is_sample: z.boolean().optional().describe('Sample Lesson'),
				visible_type: z
					.enum(['', 'visible_after', 'visible_after_specific_date'])
					.optional()
					.describe('Available Release Schedule'),
				visible_after: z
					.number()
					.int()
					.optional()
					.describe('Visible After X day(s)'),
				visible_after_specific_date: z
					.string()
					.optional()
					.describe('Visible After Specific Date (YYYY-MM-DD)'),
				is_external: z.boolean().optional().describe('External Lesson'),
				external_type: z
					.enum(['virtual', 'in-person'])
					.optional()
					.describe('Type'),
				external_require_attendance: z
					.enum(['', 'yes'])
					.optional()
					.describe('Require Attendance'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'lessons.remove': z.strictObject({
		id: segment,
		force: z
			.boolean()
			.optional()
			.describe(
				'true deletes for good. Otherwise it goes to the WordPress trash.',
			),
	}),
	'topics.list': z.strictObject({
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published after a given ISO8601 compliant date.',
			),
		modified_after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified after a given ISO8601 compliant date.',
			),
		author: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to posts assigned to specific authors.'),
		before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published before a given ISO8601 compliant date.',
			),
		modified_before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified before a given ISO8601 compliant date.',
			),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by post attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts with one or more specific slugs.'),
		status: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts assigned one or more statuses.'),
		ld_topic_category: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_topic_category taxonomy.',
			),
		ld_topic_tag: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_topic_tag taxonomy.',
			),
		course: z
			.number()
			.int()
			.optional()
			.describe(
				'Limit results to be within a specific Course. Required for non-admin users.',
			),
		lesson: z
			.number()
			.int()
			.optional()
			.describe(
				'Limit results to be within a specific Lesson. Must be used with Course parameter.',
			),
	}),
	'topics.get': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
	}),
	'topics.createDraft': z.strictObject({
		body: z.strictObject({
			title: z.string().min(1),
			content: z.string().optional(),
			featured_media: z
				.number()
				.int()
				.optional()
				.describe('The ID of the featured media for the post.'),
			menu_order: z
				.number()
				.int()
				.optional()
				.describe('The order of the post in relation to other posts.'),
			ld_topic_category: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_topic_category taxonomy.',
				),
			ld_topic_tag: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_topic_tag taxonomy.',
				),
			materials_enabled: z
				.boolean()
				.optional()
				.describe('Supplemental Materials Enabled'),
			materials: z.string().optional().describe('Supplemental Materials'),
			video_enabled: z
				.boolean()
				.optional()
				.describe('Topic Video Progression Enabled'),
			video_url: z.string().optional().describe('Topic Video Progression URL'),
			video_shown: z
				.enum(['BEFORE', 'AFTER'])
				.optional()
				.describe('Topic Video Shown before or after sub-steps'),
			course: z.number().int().optional().describe('Associated Course'),
			lesson: z.number().int().optional().describe('Associated Lesson'),
			status: z.literal('draft').default('draft'),
		}),
	}),
	'topics.create': z.strictObject({
		body: z.strictObject({
			date: z
				.string()
				.optional()
				.describe("The date the post was published, in the site's timezone."),
			date_gmt: z
				.string()
				.optional()
				.describe('The date the post was published, as GMT.'),
			slug: z
				.string()
				.optional()
				.describe(
					'An alphanumeric identifier for the post unique to its type.',
				),
			status: z
				.enum(['publish', 'future', 'draft', 'pending', 'private'])
				.describe('publish shows it now, future waits for date.'),
			password: z
				.string()
				.optional()
				.describe('A password to protect access to the content and excerpt.'),
			title: z.string().min(1),
			content: z.string().optional(),
			author: z
				.number()
				.int()
				.optional()
				.describe('The ID for the author of the post.'),
			featured_media: z
				.number()
				.int()
				.optional()
				.describe('The ID of the featured media for the post.'),
			menu_order: z
				.number()
				.int()
				.optional()
				.describe('The order of the post in relation to other posts.'),
			template: z
				.string()
				.optional()
				.describe('The theme file to use to display the post.'),
			ld_topic_category: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_topic_category taxonomy.',
				),
			ld_topic_tag: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_topic_tag taxonomy.',
				),
			materials_enabled: z
				.boolean()
				.optional()
				.describe('Supplemental Materials Enabled'),
			materials: z.string().optional().describe('Supplemental Materials'),
			video_enabled: z
				.boolean()
				.optional()
				.describe('Topic Video Progression Enabled'),
			video_url: z.string().optional().describe('Topic Video Progression URL'),
			video_shown: z
				.enum(['BEFORE', 'AFTER'])
				.optional()
				.describe('Topic Video Shown before or after sub-steps'),
			video_auto_complete: z
				.boolean()
				.optional()
				.describe('Topic Video Auto-complete'),
			video_auto_complete_delay: z
				.number()
				.int()
				.optional()
				.describe('Topic Video Completion Delay (seconds).'),
			video_show_complete_button: z
				.boolean()
				.optional()
				.describe('Topic Video Show Mark Complete Button'),
			video_auto_start: z
				.boolean()
				.optional()
				.describe('Topic Video Autostart'),
			video_show_controls: z
				.boolean()
				.optional()
				.describe(
					'Topic Video Controls Display. YouTube and local videos only',
				),
			video_focus_pause: z
				.boolean()
				.optional()
				.describe('Video Pause on Window Unfocused'),
			video_resume: z.boolean().optional().describe('Video Resume'),
			assignment_upload_enabled: z
				.boolean()
				.optional()
				.describe('Topic Assignment Uploads Enabled'),
			assignment_upload_limit_extensions: z
				.string()
				.optional()
				.describe(
					'Topic Assignment Allowed file extensions. Comma separated pdf, xls, zip',
				),
			assignment_upload_limit_size: z
				.string()
				.optional()
				.describe('Topic Assignment Upload size limit. Max per server is 300M'),
			assignment_points_enabled: z
				.boolean()
				.optional()
				.describe('Topic Assignment Points Enabled'),
			assignment_points_amount: z
				.number()
				.int()
				.optional()
				.describe('Topic Assignment Points Amount'),
			assignment_auto_approve: z
				.boolean()
				.optional()
				.describe('Topic Assignment Auto-approve Enabled'),
			assignment_upload_limit_count: z
				.number()
				.int()
				.optional()
				.describe('Topic Assignment Upload Count Limit.'),
			assignment_deletion_enabled: z
				.boolean()
				.optional()
				.describe('Topic Assignment Allow File Deletion.'),
			forced_timer_enabled: z
				.boolean()
				.optional()
				.describe('Topic Time Enabled'),
			forced_timer_amount: z
				.number()
				.int()
				.optional()
				.describe('Topic Timer Amount.'),
			course: z.number().int().optional().describe('Associated Course'),
			lesson: z.number().int().optional().describe('Associated Lesson'),
			visible_type: z
				.enum(['', 'visible_after', 'visible_after_specific_date'])
				.optional()
				.describe('Available Release Schedule'),
			visible_after: z
				.number()
				.int()
				.optional()
				.describe('Visible After X day(s)'),
			visible_after_specific_date: z
				.string()
				.optional()
				.describe('Visible After Specific Date (YYYY-MM-DD)'),
			is_external: z.boolean().optional().describe('External Topic'),
			external_type: z
				.enum(['virtual', 'in-person'])
				.optional()
				.describe('Type'),
			external_require_attendance: z
				.enum(['', 'yes'])
				.optional()
				.describe('Require Attendance'),
		}),
	}),
	'topics.updateContent': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				title: z.string().optional(),
				content: z.string().optional(),
				featured_media: z
					.number()
					.int()
					.optional()
					.describe('The ID of the featured media for the post.'),
				menu_order: z
					.number()
					.int()
					.optional()
					.describe('The order of the post in relation to other posts.'),
				ld_topic_category: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_topic_category taxonomy.',
					),
				ld_topic_tag: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_topic_tag taxonomy.',
					),
				materials_enabled: z
					.boolean()
					.optional()
					.describe('Supplemental Materials Enabled'),
				materials: z.string().optional().describe('Supplemental Materials'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'topics.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				date: z
					.string()
					.optional()
					.describe("The date the post was published, in the site's timezone."),
				date_gmt: z
					.string()
					.optional()
					.describe('The date the post was published, as GMT.'),
				slug: z
					.string()
					.optional()
					.describe(
						'An alphanumeric identifier for the post unique to its type.',
					),
				status: z
					.enum(['publish', 'future', 'draft', 'pending', 'private'])
					.optional()
					.describe('publish shows it now, future waits for date.'),
				password: z
					.string()
					.optional()
					.describe('A password to protect access to the content and excerpt.'),
				title: z.string().optional(),
				content: z.string().optional(),
				author: z
					.number()
					.int()
					.optional()
					.describe('The ID for the author of the post.'),
				featured_media: z
					.number()
					.int()
					.optional()
					.describe('The ID of the featured media for the post.'),
				menu_order: z
					.number()
					.int()
					.optional()
					.describe('The order of the post in relation to other posts.'),
				template: z
					.string()
					.optional()
					.describe('The theme file to use to display the post.'),
				ld_topic_category: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_topic_category taxonomy.',
					),
				ld_topic_tag: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_topic_tag taxonomy.',
					),
				materials_enabled: z
					.boolean()
					.optional()
					.describe('Supplemental Materials Enabled'),
				materials: z.string().optional().describe('Supplemental Materials'),
				video_enabled: z
					.boolean()
					.optional()
					.describe('Topic Video Progression Enabled'),
				video_url: z
					.string()
					.optional()
					.describe('Topic Video Progression URL'),
				video_shown: z
					.enum(['BEFORE', 'AFTER'])
					.optional()
					.describe('Topic Video Shown before or after sub-steps'),
				video_auto_complete: z
					.boolean()
					.optional()
					.describe('Topic Video Auto-complete'),
				video_auto_complete_delay: z
					.number()
					.int()
					.optional()
					.describe('Topic Video Completion Delay (seconds).'),
				video_show_complete_button: z
					.boolean()
					.optional()
					.describe('Topic Video Show Mark Complete Button'),
				video_auto_start: z
					.boolean()
					.optional()
					.describe('Topic Video Autostart'),
				video_show_controls: z
					.boolean()
					.optional()
					.describe(
						'Topic Video Controls Display. YouTube and local videos only',
					),
				video_focus_pause: z
					.boolean()
					.optional()
					.describe('Video Pause on Window Unfocused'),
				video_resume: z.boolean().optional().describe('Video Resume'),
				assignment_upload_enabled: z
					.boolean()
					.optional()
					.describe('Topic Assignment Uploads Enabled'),
				assignment_upload_limit_extensions: z
					.string()
					.optional()
					.describe(
						'Topic Assignment Allowed file extensions. Comma separated pdf, xls, zip',
					),
				assignment_upload_limit_size: z
					.string()
					.optional()
					.describe(
						'Topic Assignment Upload size limit. Max per server is 300M',
					),
				assignment_points_enabled: z
					.boolean()
					.optional()
					.describe('Topic Assignment Points Enabled'),
				assignment_points_amount: z
					.number()
					.int()
					.optional()
					.describe('Topic Assignment Points Amount'),
				assignment_auto_approve: z
					.boolean()
					.optional()
					.describe('Topic Assignment Auto-approve Enabled'),
				assignment_upload_limit_count: z
					.number()
					.int()
					.optional()
					.describe('Topic Assignment Upload Count Limit.'),
				assignment_deletion_enabled: z
					.boolean()
					.optional()
					.describe('Topic Assignment Allow File Deletion.'),
				forced_timer_enabled: z
					.boolean()
					.optional()
					.describe('Topic Time Enabled'),
				forced_timer_amount: z
					.number()
					.int()
					.optional()
					.describe('Topic Timer Amount.'),
				course: z.number().int().optional().describe('Associated Course'),
				lesson: z.number().int().optional().describe('Associated Lesson'),
				visible_type: z
					.enum(['', 'visible_after', 'visible_after_specific_date'])
					.optional()
					.describe('Available Release Schedule'),
				visible_after: z
					.number()
					.int()
					.optional()
					.describe('Visible After X day(s)'),
				visible_after_specific_date: z
					.string()
					.optional()
					.describe('Visible After Specific Date (YYYY-MM-DD)'),
				is_external: z.boolean().optional().describe('External Topic'),
				external_type: z
					.enum(['virtual', 'in-person'])
					.optional()
					.describe('Type'),
				external_require_attendance: z
					.enum(['', 'yes'])
					.optional()
					.describe('Require Attendance'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'topics.remove': z.strictObject({
		id: segment,
		force: z
			.boolean()
			.optional()
			.describe(
				'true deletes for good. Otherwise it goes to the WordPress trash.',
			),
	}),
	'quizzes.list': z.strictObject({
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published after a given ISO8601 compliant date.',
			),
		modified_after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified after a given ISO8601 compliant date.',
			),
		author: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to posts assigned to specific authors.'),
		before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published before a given ISO8601 compliant date.',
			),
		modified_before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified before a given ISO8601 compliant date.',
			),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by post attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts with one or more specific slugs.'),
		status: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts assigned one or more statuses.'),
		course: z
			.number()
			.int()
			.optional()
			.describe(
				'Limit results to be within a specific Course. Required for non-admin users.',
			),
		lesson: z
			.number()
			.int()
			.optional()
			.describe(
				'Limit results to be within a specific Lesson. Pass zero to show global Course Quizzes. Must be used with Course parameter.',
			),
		topic: z
			.number()
			.int()
			.optional()
			.describe(
				'Limit results to be within a specific Topic. Must be used with Course parameter.',
			),
	}),
	'quizzes.get': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
	}),
	'quizzes.createDraft': z.strictObject({
		body: z.strictObject({
			title: z.string().min(1),
			content: z.string().optional(),
			featured_media: z
				.number()
				.int()
				.optional()
				.describe('The ID of the featured media for the post.'),
			menu_order: z
				.number()
				.int()
				.optional()
				.describe('The order of the post in relation to other posts.'),
			passing_percentage: z
				.number()
				.optional()
				.describe('Quiz Passing Score Percentage'),
			materials_enabled: z
				.boolean()
				.optional()
				.describe('Supplemental Materials Enabled'),
			materials: z.string().optional().describe('Supplemental Materials'),
			status: z.literal('draft').default('draft'),
		}),
	}),
	'quizzes.create': z.strictObject({
		body: z.strictObject({
			date: z
				.string()
				.optional()
				.describe("The date the post was published, in the site's timezone."),
			date_gmt: z
				.string()
				.optional()
				.describe('The date the post was published, as GMT.'),
			slug: z
				.string()
				.optional()
				.describe(
					'An alphanumeric identifier for the post unique to its type.',
				),
			status: z
				.enum(['publish', 'future', 'draft', 'pending', 'private'])
				.describe('publish shows it now, future waits for date.'),
			password: z
				.string()
				.optional()
				.describe('A password to protect access to the content and excerpt.'),
			title: z.string().min(1),
			content: z.string().optional(),
			author: z
				.number()
				.int()
				.optional()
				.describe('The ID for the author of the post.'),
			featured_media: z
				.number()
				.int()
				.optional()
				.describe('The ID of the featured media for the post.'),
			menu_order: z
				.number()
				.int()
				.optional()
				.describe('The order of the post in relation to other posts.'),
			template: z
				.string()
				.optional()
				.describe('The theme file to use to display the post.'),
			visible_type: z
				.enum(['', 'visible_after', 'visible_after_specific_date'])
				.optional()
				.describe(
					'Availability Release Schedule. Empty means immediately available, "visible_after" means available X days after enrollment, "visible_after_specific_date" means available on a specific date.',
				),
			visible_after: z
				.number()
				.int()
				.optional()
				.describe('Released X day(s) after course enrollment'),
			visible_after_specific_date: z
				.number()
				.int()
				.optional()
				.describe('Available after a specific date as a unix timestamp'),
			is_external: z
				.boolean()
				.optional()
				.describe(
					'Whether the quiz takes place in a virtual setting (e.g, Zoom) or in-person outside of LearnDash.',
				),
			external_type: z
				.enum(['virtual', 'in-person'])
				.optional()
				.describe(
					'The type of external quiz. "virtual" means the quiz takes place in a virtual setting (e.g, Zoom). "in-person" means the quiz takes place in-person.',
				),
			external_require_attendance: z
				.enum(['', 'yes'])
				.optional()
				.describe('Whether attendance is required for the external quiz.'),
			prerequisites: z
				.array(z.number().int())
				.optional()
				.describe('The quiz prerequisites for this quiz.'),
			registered_users_only: z
				.boolean()
				.optional()
				.describe('Only logged-in users can take this quiz'),
			passing_percentage: z
				.number()
				.optional()
				.describe('Quiz Passing Score Percentage'),
			certificate: z.number().int().optional().describe('Quiz Certificate'),
			certificate_award_threshold: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe(
					'Quiz certificate threshold percentage to earn the certificate as a decimal. The Quiz Certificate value must be set for this to take effect.',
				),
			quiz_resume: z
				.boolean()
				.optional()
				.describe('Whether the Quiz can be saved and resumed later.'),
			quiz_resume_cookie_send_timer: z
				.number()
				.int()
				.optional()
				.describe(
					'Save Quiz resume cookie data to the server every x seconds.',
				),
			retry_restrictions_enabled: z
				.boolean()
				.optional()
				.describe(
					'Whether the Quiz can be retaken only a certain number of times.',
				),
			retry_repeats: z
				.string()
				.optional()
				.describe(
					'Number of repeats allowed. blank is unlimited, 0 is 1 repeats, 1 is 2 repeats, etc.',
				),
			answer_all_questions_enabled: z
				.boolean()
				.optional()
				.describe('Whether all Questions are required to complete the Quiz.'),
			time_limit_enabled: z.boolean().optional().describe('Time Limit Enabled'),
			time_limit_time: z
				.number()
				.int()
				.optional()
				.describe(
					'Automatically submit after x seconds. Requires the "Time Limit Enabled" setting to be enabled.',
				),
			materials_enabled: z
				.boolean()
				.optional()
				.describe('Supplemental Materials Enabled'),
			materials: z.string().optional().describe('Supplemental Materials'),
			auto_start: z
				.boolean()
				.optional()
				.describe(
					'Whether the quiz starts automatically, without the "Start quiz" button',
				),
			quiz_modus: z
				.enum(['single', 'multiple'])
				.optional()
				.describe(
					'The display mode of the quiz. "single" means one question at a time, "multiple" means all questions at once.',
				),
			review_table_enabled: z
				.boolean()
				.optional()
				.describe('Whether the question overview table is enabled.'),
			summary_hide: z
				.boolean()
				.optional()
				.describe(
					'Whether the quiz summary is enabled in the question overview table.',
				),
			skip_question_disabled: z
				.boolean()
				.optional()
				.describe(
					'Whether the questions can be skipped. Must use the "One Question at a time" and "Display results after each submitted answer" settings in the Question Display setting.',
				),
			custom_sorting: z
				.boolean()
				.optional()
				.describe('Custom Question Ordering'),
			sort_categories: z
				.boolean()
				.optional()
				.describe('Sort questions by category.'),
			question_random: z
				.boolean()
				.optional()
				.describe('Randomize question order.'),
			show_max_question: z
				.boolean()
				.optional()
				.describe(
					'Whether to only display subset of questions. Randomize question order must be enabled.',
				),
			show_points: z
				.boolean()
				.optional()
				.describe(
					'Whether to display the point value for each question when taking the quiz.',
				),
			show_category: z
				.boolean()
				.optional()
				.describe(
					'Whether to display the category for each question when taking the quiz.',
				),
			hide_question_position_overview: z
				.boolean()
				.optional()
				.describe(
					'Whether to show the position of each question when taking the quiz.',
				),
			hide_question_numbering: z
				.boolean()
				.optional()
				.describe(
					'Whether to show the number for each question when taking the quiz.',
				),
			numbered_answer: z
				.boolean()
				.optional()
				.describe(
					'Whether to show the number for each question answer when taking the quiz.',
				),
			answer_random: z
				.boolean()
				.optional()
				.describe(
					'Whether to randomize the answers for each question when taking the quiz.',
				),
			title_hidden: z
				.boolean()
				.optional()
				.describe(
					'Whether to show the title for the quiz above the quiz when taking it.',
				),
			restart_button_hide: z
				.boolean()
				.optional()
				.describe(
					'Whether to show the "Restart Quiz" button on the Results page.',
				),
			show_average_result: z
				.boolean()
				.optional()
				.describe(
					'Whether to show the average score of all users who took the Quiz on the results page.',
				),
			show_category_score: z
				.boolean()
				.optional()
				.describe(
					'Whether to show the score achieved for each Question category on the results page.',
				),
			hide_result_points: z
				.boolean()
				.optional()
				.describe(
					'Whether to show the overall Quiz score on the results page.',
				),
			hide_result_correct_question: z
				.boolean()
				.optional()
				.describe(
					'Whether to show the number of correctly answered Questions on the results page.',
				),
			hide_result_quiz_time: z
				.boolean()
				.optional()
				.describe(
					'Whether to show the time spent on the Quiz on the results page.',
				),
			custom_answer_feedback: z
				.boolean()
				.optional()
				.describe(
					'Whether to show custom answer feedback for each Question on the results page.',
				),
			hide_answer_message_box: z
				.boolean()
				.optional()
				.describe(
					'Whether to show the correct / incorrect messages for each Question on the results page. Requires the "Custom Answer Feedback" setting to be enabled.',
				),
			disabled_answer_mark: z
				.boolean()
				.optional()
				.describe(
					'Whether to show the correct / incorrect answer marks for each Question on the results page. Requires the "Custom Answer Feedback" setting to be enabled.',
				),
			view_question_button_hidden: z
				.boolean()
				.optional()
				.describe(
					'Whether to show the "View Questions" button on the results page. Requires the "Custom Answer Feedback" setting to be enabled.',
				),
			toplist_enabled: z
				.boolean()
				.optional()
				.describe('Whether the leaderboard is enabled.'),
			toplist_data_add_permissions: z
				.enum(['1', '2', '3'])
				.optional()
				.describe(
					'Who can apply to the leaderboard. 1 is all users, 2 is registered users only, 3 is anonymous users only.',
				),
			toplist_data_add_multiple: z
				.boolean()
				.optional()
				.describe('Whether users can apply more than once to the leaderboard.'),
			toplist_data_add_automatic: z
				.boolean()
				.optional()
				.describe('Whether users are added automatically to the leaderboard.'),
			toplist_data_show_limit: z
				.number()
				.int()
				.optional()
				.describe('The number of entries to display on the leaderboard.'),
			toplist_data_sort: z
				.enum(['1', '2', '3'])
				.optional()
				.describe(
					'The sort order of the leaderboard. 1 is best user, 2 is newest entry, 3 is oldest entry.',
				),
			toplist_data_showin_enabled: z
				.boolean()
				.optional()
				.describe('Whether the leaderboard is displayed on the results page.'),
			statistics_enabled: z
				.boolean()
				.optional()
				.describe('Whether statistics are enabled.'),
			view_profile_statistics_enabled: z
				.boolean()
				.optional()
				.describe(
					'Whether the front-end profile display is enabled for statistics.',
				),
			statistics_ip_lock_enabled: z
				.boolean()
				.optional()
				.describe(
					'Whether statistics are protected from spam by checking the IP address.',
				),
			email_enabled: z
				.boolean()
				.optional()
				.describe('Whether email notifications are enabled.'),
			email_admin_enabled: z
				.boolean()
				.optional()
				.describe('Whether admin email notifications are enabled.'),
			email_user_enabled: z
				.boolean()
				.optional()
				.describe('Whether user email notifications are enabled.'),
			toplist_data_add_delay: z
				.number()
				.int()
				.optional()
				.describe(
					'The delay in minutes before a user can add more data to the leaderboard.',
				),
			toplist_data_shown: z
				.enum(['1', '2'])
				.optional()
				.describe(
					'The location of the leaderboard on the results page. 1 is below the result text, 2 is in a button.',
				),
			statistics_ip_lock: z
				.number()
				.int()
				.optional()
				.describe(
					'How often statistics will be saved in minutes from the same IP. The "statistics_ip_lock_enabled" setting must be enabled for this to take effect.',
				),
			email_notification: z
				.enum(['2', '1'])
				.optional()
				.describe(
					'Which users should cause the admin to receive an email notification on quiz completion. "2" is all users, "1" is registered users only.',
				),
		}),
	}),
	'quizzes.updateContent': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				title: z.string().optional(),
				content: z.string().optional(),
				featured_media: z
					.number()
					.int()
					.optional()
					.describe('The ID of the featured media for the post.'),
				menu_order: z
					.number()
					.int()
					.optional()
					.describe('The order of the post in relation to other posts.'),
				materials_enabled: z
					.boolean()
					.optional()
					.describe('Supplemental Materials Enabled'),
				materials: z.string().optional().describe('Supplemental Materials'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'quizzes.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				date: z
					.string()
					.optional()
					.describe("The date the post was published, in the site's timezone."),
				date_gmt: z
					.string()
					.optional()
					.describe('The date the post was published, as GMT.'),
				slug: z
					.string()
					.optional()
					.describe(
						'An alphanumeric identifier for the post unique to its type.',
					),
				status: z
					.enum(['publish', 'future', 'draft', 'pending', 'private'])
					.optional()
					.describe('publish shows it now, future waits for date.'),
				password: z
					.string()
					.optional()
					.describe('A password to protect access to the content and excerpt.'),
				title: z.string().optional(),
				content: z.string().optional(),
				author: z
					.number()
					.int()
					.optional()
					.describe('The ID for the author of the post.'),
				featured_media: z
					.number()
					.int()
					.optional()
					.describe('The ID of the featured media for the post.'),
				menu_order: z
					.number()
					.int()
					.optional()
					.describe('The order of the post in relation to other posts.'),
				template: z
					.string()
					.optional()
					.describe('The theme file to use to display the post.'),
				visible_type: z
					.enum(['', 'visible_after', 'visible_after_specific_date'])
					.optional()
					.describe(
						'Availability Release Schedule. Empty means immediately available, "visible_after" means available X days after enrollment, "visible_after_specific_date" means available on a specific date.',
					),
				visible_after: z
					.number()
					.int()
					.optional()
					.describe('Released X day(s) after course enrollment'),
				visible_after_specific_date: z
					.number()
					.int()
					.optional()
					.describe('Available after a specific date as a unix timestamp'),
				is_external: z
					.boolean()
					.optional()
					.describe(
						'Whether the quiz takes place in a virtual setting (e.g, Zoom) or in-person outside of LearnDash.',
					),
				external_type: z
					.enum(['virtual', 'in-person'])
					.optional()
					.describe(
						'The type of external quiz. "virtual" means the quiz takes place in a virtual setting (e.g, Zoom). "in-person" means the quiz takes place in-person.',
					),
				external_require_attendance: z
					.enum(['', 'yes'])
					.optional()
					.describe('Whether attendance is required for the external quiz.'),
				prerequisites: z
					.array(z.number().int())
					.optional()
					.describe('The quiz prerequisites for this quiz.'),
				registered_users_only: z
					.boolean()
					.optional()
					.describe('Only logged-in users can take this quiz'),
				passing_percentage: z
					.number()
					.optional()
					.describe('Quiz Passing Score Percentage'),
				certificate: z.number().int().optional().describe('Quiz Certificate'),
				certificate_award_threshold: z
					.number()
					.min(0)
					.max(100)
					.optional()
					.describe(
						'Quiz certificate threshold percentage to earn the certificate as a decimal. The Quiz Certificate value must be set for this to take effect.',
					),
				quiz_resume: z
					.boolean()
					.optional()
					.describe('Whether the Quiz can be saved and resumed later.'),
				quiz_resume_cookie_send_timer: z
					.number()
					.int()
					.optional()
					.describe(
						'Save Quiz resume cookie data to the server every x seconds.',
					),
				retry_restrictions_enabled: z
					.boolean()
					.optional()
					.describe(
						'Whether the Quiz can be retaken only a certain number of times.',
					),
				retry_repeats: z
					.string()
					.optional()
					.describe(
						'Number of repeats allowed. blank is unlimited, 0 is 1 repeats, 1 is 2 repeats, etc.',
					),
				answer_all_questions_enabled: z
					.boolean()
					.optional()
					.describe('Whether all Questions are required to complete the Quiz.'),
				time_limit_enabled: z
					.boolean()
					.optional()
					.describe('Time Limit Enabled'),
				time_limit_time: z
					.number()
					.int()
					.optional()
					.describe(
						'Automatically submit after x seconds. Requires the "Time Limit Enabled" setting to be enabled.',
					),
				materials_enabled: z
					.boolean()
					.optional()
					.describe('Supplemental Materials Enabled'),
				materials: z.string().optional().describe('Supplemental Materials'),
				auto_start: z
					.boolean()
					.optional()
					.describe(
						'Whether the quiz starts automatically, without the "Start quiz" button',
					),
				quiz_modus: z
					.enum(['single', 'multiple'])
					.optional()
					.describe(
						'The display mode of the quiz. "single" means one question at a time, "multiple" means all questions at once.',
					),
				review_table_enabled: z
					.boolean()
					.optional()
					.describe('Whether the question overview table is enabled.'),
				summary_hide: z
					.boolean()
					.optional()
					.describe(
						'Whether the quiz summary is enabled in the question overview table.',
					),
				skip_question_disabled: z
					.boolean()
					.optional()
					.describe(
						'Whether the questions can be skipped. Must use the "One Question at a time" and "Display results after each submitted answer" settings in the Question Display setting.',
					),
				custom_sorting: z
					.boolean()
					.optional()
					.describe('Custom Question Ordering'),
				sort_categories: z
					.boolean()
					.optional()
					.describe('Sort questions by category.'),
				question_random: z
					.boolean()
					.optional()
					.describe('Randomize question order.'),
				show_max_question: z
					.boolean()
					.optional()
					.describe(
						'Whether to only display subset of questions. Randomize question order must be enabled.',
					),
				show_points: z
					.boolean()
					.optional()
					.describe(
						'Whether to display the point value for each question when taking the quiz.',
					),
				show_category: z
					.boolean()
					.optional()
					.describe(
						'Whether to display the category for each question when taking the quiz.',
					),
				hide_question_position_overview: z
					.boolean()
					.optional()
					.describe(
						'Whether to show the position of each question when taking the quiz.',
					),
				hide_question_numbering: z
					.boolean()
					.optional()
					.describe(
						'Whether to show the number for each question when taking the quiz.',
					),
				numbered_answer: z
					.boolean()
					.optional()
					.describe(
						'Whether to show the number for each question answer when taking the quiz.',
					),
				answer_random: z
					.boolean()
					.optional()
					.describe(
						'Whether to randomize the answers for each question when taking the quiz.',
					),
				title_hidden: z
					.boolean()
					.optional()
					.describe(
						'Whether to show the title for the quiz above the quiz when taking it.',
					),
				restart_button_hide: z
					.boolean()
					.optional()
					.describe(
						'Whether to show the "Restart Quiz" button on the Results page.',
					),
				show_average_result: z
					.boolean()
					.optional()
					.describe(
						'Whether to show the average score of all users who took the Quiz on the results page.',
					),
				show_category_score: z
					.boolean()
					.optional()
					.describe(
						'Whether to show the score achieved for each Question category on the results page.',
					),
				hide_result_points: z
					.boolean()
					.optional()
					.describe(
						'Whether to show the overall Quiz score on the results page.',
					),
				hide_result_correct_question: z
					.boolean()
					.optional()
					.describe(
						'Whether to show the number of correctly answered Questions on the results page.',
					),
				hide_result_quiz_time: z
					.boolean()
					.optional()
					.describe(
						'Whether to show the time spent on the Quiz on the results page.',
					),
				custom_answer_feedback: z
					.boolean()
					.optional()
					.describe(
						'Whether to show custom answer feedback for each Question on the results page.',
					),
				hide_answer_message_box: z
					.boolean()
					.optional()
					.describe(
						'Whether to show the correct / incorrect messages for each Question on the results page. Requires the "Custom Answer Feedback" setting to be enabled.',
					),
				disabled_answer_mark: z
					.boolean()
					.optional()
					.describe(
						'Whether to show the correct / incorrect answer marks for each Question on the results page. Requires the "Custom Answer Feedback" setting to be enabled.',
					),
				view_question_button_hidden: z
					.boolean()
					.optional()
					.describe(
						'Whether to show the "View Questions" button on the results page. Requires the "Custom Answer Feedback" setting to be enabled.',
					),
				toplist_enabled: z
					.boolean()
					.optional()
					.describe('Whether the leaderboard is enabled.'),
				toplist_data_add_permissions: z
					.enum(['1', '2', '3'])
					.optional()
					.describe(
						'Who can apply to the leaderboard. 1 is all users, 2 is registered users only, 3 is anonymous users only.',
					),
				toplist_data_add_multiple: z
					.boolean()
					.optional()
					.describe(
						'Whether users can apply more than once to the leaderboard.',
					),
				toplist_data_add_automatic: z
					.boolean()
					.optional()
					.describe(
						'Whether users are added automatically to the leaderboard.',
					),
				toplist_data_show_limit: z
					.number()
					.int()
					.optional()
					.describe('The number of entries to display on the leaderboard.'),
				toplist_data_sort: z
					.enum(['1', '2', '3'])
					.optional()
					.describe(
						'The sort order of the leaderboard. 1 is best user, 2 is newest entry, 3 is oldest entry.',
					),
				toplist_data_showin_enabled: z
					.boolean()
					.optional()
					.describe(
						'Whether the leaderboard is displayed on the results page.',
					),
				statistics_enabled: z
					.boolean()
					.optional()
					.describe('Whether statistics are enabled.'),
				view_profile_statistics_enabled: z
					.boolean()
					.optional()
					.describe(
						'Whether the front-end profile display is enabled for statistics.',
					),
				statistics_ip_lock_enabled: z
					.boolean()
					.optional()
					.describe(
						'Whether statistics are protected from spam by checking the IP address.',
					),
				email_enabled: z
					.boolean()
					.optional()
					.describe('Whether email notifications are enabled.'),
				email_admin_enabled: z
					.boolean()
					.optional()
					.describe('Whether admin email notifications are enabled.'),
				email_user_enabled: z
					.boolean()
					.optional()
					.describe('Whether user email notifications are enabled.'),
				toplist_data_add_delay: z
					.number()
					.int()
					.optional()
					.describe(
						'The delay in minutes before a user can add more data to the leaderboard.',
					),
				toplist_data_shown: z
					.enum(['1', '2'])
					.optional()
					.describe(
						'The location of the leaderboard on the results page. 1 is below the result text, 2 is in a button.',
					),
				statistics_ip_lock: z
					.number()
					.int()
					.optional()
					.describe(
						'How often statistics will be saved in minutes from the same IP. The "statistics_ip_lock_enabled" setting must be enabled for this to take effect.',
					),
				email_notification: z
					.enum(['2', '1'])
					.optional()
					.describe(
						'Which users should cause the admin to receive an email notification on quiz completion. "2" is all users, "1" is registered users only.',
					),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'quizzes.remove': z.strictObject({
		id: segment,
		force: z
			.boolean()
			.optional()
			.describe(
				'true deletes for good. Otherwise it goes to the WordPress trash.',
			),
	}),
	'questions.list': z.strictObject({
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published after a given ISO8601 compliant date.',
			),
		modified_after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified after a given ISO8601 compliant date.',
			),
		author: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to posts assigned to specific authors.'),
		before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published before a given ISO8601 compliant date.',
			),
		modified_before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified before a given ISO8601 compliant date.',
			),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by post attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts with one or more specific slugs.'),
		status: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts assigned one or more statuses.'),
		quiz: z
			.number()
			.int()
			.optional()
			.describe(
				'Only the questions of this quiz, in the order the quiz has them.',
			),
	}),
	'questions.get': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
	}),
	'questions.createDraft': z.strictObject({
		body: z.strictObject({
			title: z.string().min(1),
			content: z.string().optional(),
			featured_media: z
				.number()
				.int()
				.optional()
				.describe('The ID of the featured media for the post.'),
			menu_order: z
				.number()
				.int()
				.optional()
				.describe('The order of the post in relation to other posts.'),
			quiz: z.number().int().optional().describe('Quiz ID.'),
			question_type: z
				.enum([
					'single',
					'multiple',
					'free_answer',
					'sort_answer',
					'matrix_sort_answer',
					'cloze_answer',
					'assessment_answer',
					'essay',
				])
				.optional()
				.describe(
					"The type of question. Options include: 'single' (Single choice), 'multiple' (Multiple choice), 'free_answer' (Free choice), 'sort_answer' (Sorting choice), 'matrix_sort_answer' (Matrix Sorting choice), 'cloze_answer' (Fill in the blank), 'assessment_answer' (Assessment), 'essay' (Essay / Open Answer).",
				),
			points_total: z.number().int().optional().describe('Total Points amount'),
			correct_message: z
				.string()
				.optional()
				.describe('Message shown when Question is correct.'),
			incorrect_message: z
				.string()
				.optional()
				.describe(
					'Message shown when Question is incorrect. Cannot be used when the "Same correct and incorrect message text" setting is enabled.',
				),
			hints_message: z.string().optional().describe('Hint message.'),
			answers: z.array(
				z.strictObject({
					_answer: z.string().optional().describe('The answer text.'),
					_html: z
						.boolean()
						.optional()
						.describe('Whether the HTML is allowed in the answer or not'),
					_points: z
						.number()
						.int()
						.optional()
						.describe(
							'The number of points that can be obtained from the answer. Only used if "points_per_answer" is enabled for the Question.',
						),
					_correct: z
						.boolean()
						.optional()
						.describe('Whether the answer is correct.'),
					_sortString: z
						.string()
						.optional()
						.describe(
							'Sort String. Only used for the "matrix_sort_answer" Question type. This is the draggable element that you match with the "_answer" field.',
						),
					_sortStringHtml: z
						.boolean()
						.optional()
						.describe(
							'Whether HTML is enabled for _sortString. Only used for the "matrix_sort_answer" Question type.',
						),
					_graded: z
						.boolean()
						.optional()
						.describe('Whether the answer can be graded or not.'),
					_gradingProgression: z
						.enum(['not-graded-none', 'not-graded-full', 'graded-full'])
						.optional()
						.describe(
							'Determines how should the answer to this question be marked and graded upon submission. Only applies to the "essay" question type',
						),
					_gradedType: z
						.enum(['text', 'upload'])
						.optional()
						.describe(
							'Determines how a user can submit answer. Only applies to the "essay" Question type',
						),
				}),
			),
			status: z.literal('draft').default('draft'),
		}),
	}),
	'questions.create': z.strictObject({
		body: z.strictObject({
			date: z
				.string()
				.optional()
				.describe("The date the post was published, in the site's timezone."),
			date_gmt: z
				.string()
				.optional()
				.describe('The date the post was published, as GMT.'),
			slug: z
				.string()
				.optional()
				.describe(
					'An alphanumeric identifier for the post unique to its type.',
				),
			status: z
				.enum(['publish', 'future', 'draft', 'pending', 'private'])
				.describe('publish shows it now, future waits for date.'),
			password: z
				.string()
				.optional()
				.describe('A password to protect access to the content and excerpt.'),
			title: z.string().min(1),
			content: z.string().optional(),
			author: z
				.number()
				.int()
				.optional()
				.describe('The ID for the author of the post.'),
			featured_media: z
				.number()
				.int()
				.optional()
				.describe('The ID of the featured media for the post.'),
			menu_order: z
				.number()
				.int()
				.optional()
				.describe('The order of the post in relation to other posts.'),
			template: z
				.string()
				.optional()
				.describe('The theme file to use to display the post.'),
			quiz: z.number().int().optional().describe('Quiz ID.'),
			question_type: z
				.enum([
					'single',
					'multiple',
					'free_answer',
					'sort_answer',
					'matrix_sort_answer',
					'cloze_answer',
					'assessment_answer',
					'essay',
				])
				.optional()
				.describe(
					"The type of question. Options include: 'single' (Single choice), 'multiple' (Multiple choice), 'free_answer' (Free choice), 'sort_answer' (Sorting choice), 'matrix_sort_answer' (Matrix Sorting choice), 'cloze_answer' (Fill in the blank), 'assessment_answer' (Assessment), 'essay' (Essay / Open Answer).",
				),
			points_total: z.number().int().optional().describe('Total Points amount'),
			points_per_answer: z
				.boolean()
				.optional()
				.describe('Different points for each answer'),
			points_show_in_message: z
				.boolean()
				.optional()
				.describe(
					'Show reached points in the correct/incorrect message? Requires "Different points for each answer" to be enabled.',
				),
			points_diff_modus: z
				.boolean()
				.optional()
				.describe(
					'Whether different points can be awarded for each answer. Requires "Different points for each answer" to be enabled and for the Question Type to be "single".',
				),
			disable_correct: z
				.boolean()
				.optional()
				.describe(
					'Disable the distinction between correct and incorrect answers. Requires "points_diff_modus" to be enabled.',
				),
			correct_message: z
				.string()
				.optional()
				.describe('Message shown when Question is correct.'),
			incorrect_message: z
				.string()
				.optional()
				.describe(
					'Message shown when Question is incorrect. Cannot be used when the "Same correct and incorrect message text" setting is enabled.',
				),
			correct_same: z
				.boolean()
				.optional()
				.describe(
					'Whether to use the same correct and incorrect message text for this Question.',
				),
			hints_enabled: z
				.boolean()
				.optional()
				.describe('Activate hint for this Question.'),
			hints_message: z.string().optional().describe('Hint message.'),
			answers: z.array(
				z.strictObject({
					_answer: z.string().optional().describe('The answer text.'),
					_html: z
						.boolean()
						.optional()
						.describe('Whether the HTML is allowed in the answer or not'),
					_points: z
						.number()
						.int()
						.optional()
						.describe(
							'The number of points that can be obtained from the answer. Only used if "points_per_answer" is enabled for the Question.',
						),
					_correct: z
						.boolean()
						.optional()
						.describe('Whether the answer is correct.'),
					_sortString: z
						.string()
						.optional()
						.describe(
							'Sort String. Only used for the "matrix_sort_answer" Question type. This is the draggable element that you match with the "_answer" field.',
						),
					_sortStringHtml: z
						.boolean()
						.optional()
						.describe(
							'Whether HTML is enabled for _sortString. Only used for the "matrix_sort_answer" Question type.',
						),
					_graded: z
						.boolean()
						.optional()
						.describe('Whether the answer can be graded or not.'),
					_gradingProgression: z
						.enum(['not-graded-none', 'not-graded-full', 'graded-full'])
						.optional()
						.describe(
							'Determines how should the answer to this question be marked and graded upon submission. Only applies to the "essay" question type',
						),
					_gradedType: z
						.enum(['text', 'upload'])
						.optional()
						.describe(
							'Determines how a user can submit answer. Only applies to the "essay" Question type',
						),
				}),
			),
		}),
	}),
	'questions.updateContent': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				title: z.string().optional(),
				content: z.string().optional(),
				featured_media: z
					.number()
					.int()
					.optional()
					.describe('The ID of the featured media for the post.'),
				menu_order: z
					.number()
					.int()
					.optional()
					.describe('The order of the post in relation to other posts.'),
				correct_message: z
					.string()
					.optional()
					.describe('Message shown when Question is correct.'),
				incorrect_message: z
					.string()
					.optional()
					.describe(
						'Message shown when Question is incorrect. Cannot be used when the "Same correct and incorrect message text" setting is enabled.',
					),
				hints_message: z.string().optional().describe('Hint message.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'questions.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				date: z
					.string()
					.optional()
					.describe("The date the post was published, in the site's timezone."),
				date_gmt: z
					.string()
					.optional()
					.describe('The date the post was published, as GMT.'),
				slug: z
					.string()
					.optional()
					.describe(
						'An alphanumeric identifier for the post unique to its type.',
					),
				status: z
					.enum(['publish', 'future', 'draft', 'pending', 'private'])
					.optional()
					.describe('publish shows it now, future waits for date.'),
				password: z
					.string()
					.optional()
					.describe('A password to protect access to the content and excerpt.'),
				title: z.string().optional(),
				content: z.string().optional(),
				author: z
					.number()
					.int()
					.optional()
					.describe('The ID for the author of the post.'),
				featured_media: z
					.number()
					.int()
					.optional()
					.describe('The ID of the featured media for the post.'),
				menu_order: z
					.number()
					.int()
					.optional()
					.describe('The order of the post in relation to other posts.'),
				template: z
					.string()
					.optional()
					.describe('The theme file to use to display the post.'),
				quiz: z.number().int().optional().describe('Quiz ID.'),
				question_type: z
					.enum([
						'single',
						'multiple',
						'free_answer',
						'sort_answer',
						'matrix_sort_answer',
						'cloze_answer',
						'assessment_answer',
						'essay',
					])
					.optional()
					.describe(
						"The type of question. Options include: 'single' (Single choice), 'multiple' (Multiple choice), 'free_answer' (Free choice), 'sort_answer' (Sorting choice), 'matrix_sort_answer' (Matrix Sorting choice), 'cloze_answer' (Fill in the blank), 'assessment_answer' (Assessment), 'essay' (Essay / Open Answer).",
					),
				points_total: z
					.number()
					.int()
					.optional()
					.describe('Total Points amount'),
				points_per_answer: z
					.boolean()
					.optional()
					.describe('Different points for each answer'),
				points_show_in_message: z
					.boolean()
					.optional()
					.describe(
						'Show reached points in the correct/incorrect message? Requires "Different points for each answer" to be enabled.',
					),
				points_diff_modus: z
					.boolean()
					.optional()
					.describe(
						'Whether different points can be awarded for each answer. Requires "Different points for each answer" to be enabled and for the Question Type to be "single".',
					),
				disable_correct: z
					.boolean()
					.optional()
					.describe(
						'Disable the distinction between correct and incorrect answers. Requires "points_diff_modus" to be enabled.',
					),
				correct_message: z
					.string()
					.optional()
					.describe('Message shown when Question is correct.'),
				incorrect_message: z
					.string()
					.optional()
					.describe(
						'Message shown when Question is incorrect. Cannot be used when the "Same correct and incorrect message text" setting is enabled.',
					),
				correct_same: z
					.boolean()
					.optional()
					.describe(
						'Whether to use the same correct and incorrect message text for this Question.',
					),
				hints_enabled: z
					.boolean()
					.optional()
					.describe('Activate hint for this Question.'),
				hints_message: z.string().optional().describe('Hint message.'),
				answers: z
					.array(
						z.strictObject({
							_answer: z.string().optional().describe('The answer text.'),
							_html: z
								.boolean()
								.optional()
								.describe('Whether the HTML is allowed in the answer or not'),
							_points: z
								.number()
								.int()
								.optional()
								.describe(
									'The number of points that can be obtained from the answer. Only used if "points_per_answer" is enabled for the Question.',
								),
							_correct: z
								.boolean()
								.optional()
								.describe('Whether the answer is correct.'),
							_sortString: z
								.string()
								.optional()
								.describe(
									'Sort String. Only used for the "matrix_sort_answer" Question type. This is the draggable element that you match with the "_answer" field.',
								),
							_sortStringHtml: z
								.boolean()
								.optional()
								.describe(
									'Whether HTML is enabled for _sortString. Only used for the "matrix_sort_answer" Question type.',
								),
							_graded: z
								.boolean()
								.optional()
								.describe('Whether the answer can be graded or not.'),
							_gradingProgression: z
								.enum(['not-graded-none', 'not-graded-full', 'graded-full'])
								.optional()
								.describe(
									'Determines how should the answer to this question be marked and graded upon submission. Only applies to the "essay" question type',
								),
							_gradedType: z
								.enum(['text', 'upload'])
								.optional()
								.describe(
									'Determines how a user can submit answer. Only applies to the "essay" Question type',
								),
						}),
					)
					.optional()
					.describe('Every answer. This replaces the old ones.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'questions.remove': z.strictObject({ id: segment }),
	'groups.list': z.strictObject({
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published after a given ISO8601 compliant date.',
			),
		modified_after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified after a given ISO8601 compliant date.',
			),
		author: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to posts assigned to specific authors.'),
		before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published before a given ISO8601 compliant date.',
			),
		modified_before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified before a given ISO8601 compliant date.',
			),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by post attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts with one or more specific slugs.'),
		status: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts assigned one or more statuses.'),
		ld_group_category: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_group_category taxonomy.',
			),
		ld_group_tag: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_group_tag taxonomy.',
			),
	}),
	'groups.get': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
	}),
	'groups.createDraft': z.strictObject({
		body: z.strictObject({
			title: z.string().min(1),
			content: z.string().optional(),
			featured_media: z
				.number()
				.int()
				.optional()
				.describe('The ID of the featured media for the post.'),
			categories: z
				.array(z.number().int())
				.optional()
				.describe('The terms assigned to the post in the category taxonomy.'),
			tags: z
				.array(z.number().int())
				.optional()
				.describe('The terms assigned to the post in the post_tag taxonomy.'),
			ld_group_category: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_group_category taxonomy.',
				),
			ld_group_tag: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_group_tag taxonomy.',
				),
			materials_enabled: z
				.boolean()
				.optional()
				.describe('Supplemental Materials Enabled'),
			materials: z.string().optional().describe('Supplemental Materials'),
			status: z.literal('draft').default('draft'),
		}),
	}),
	'groups.create': z.strictObject({
		body: z.strictObject({
			date: z
				.string()
				.optional()
				.describe("The date the post was published, in the site's timezone."),
			date_gmt: z
				.string()
				.optional()
				.describe('The date the post was published, as GMT.'),
			slug: z
				.string()
				.optional()
				.describe(
					'An alphanumeric identifier for the post unique to its type.',
				),
			status: z
				.enum(['publish', 'future', 'draft', 'pending', 'private'])
				.describe('publish shows it now, future waits for date.'),
			password: z
				.string()
				.optional()
				.describe('A password to protect access to the content and excerpt.'),
			title: z.string().min(1),
			content: z.string().optional(),
			author: z
				.number()
				.int()
				.optional()
				.describe('The ID for the author of the post.'),
			featured_media: z
				.number()
				.int()
				.optional()
				.describe('The ID of the featured media for the post.'),
			template: z
				.string()
				.optional()
				.describe('The theme file to use to display the post.'),
			categories: z
				.array(z.number().int())
				.optional()
				.describe('The terms assigned to the post in the category taxonomy.'),
			tags: z
				.array(z.number().int())
				.optional()
				.describe('The terms assigned to the post in the post_tag taxonomy.'),
			ld_group_category: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_group_category taxonomy.',
				),
			ld_group_tag: z
				.array(z.number().int())
				.optional()
				.describe(
					'The terms assigned to the post in the ld_group_tag taxonomy.',
				),
			materials_enabled: z
				.boolean()
				.optional()
				.describe('Supplemental Materials Enabled'),
			materials: z.string().optional().describe('Supplemental Materials'),
			certificate: z.number().int().optional().describe('Group Certificate'),
			disable_content_table: z.boolean().optional().describe('Group Content'),
			courses_per_page_enabled: z
				.boolean()
				.optional()
				.describe(
					'Custom Group Courses Pagination Enabled. This setting will not take effect if Modern Group Pages are enabled.',
				),
			courses_per_page_custom: z
				.number()
				.int()
				.optional()
				.describe(
					'Courses per page. Requires the "courses_per_page_enabled" setting to be enabled.',
				),
			group_courses_order_enabled: z
				.boolean()
				.optional()
				.describe(
					'Custom Group Courses Order Enabled. This must be enabled when setting a custom order.',
				),
			courses_orderby: z
				.enum(['', 'title', 'date', 'menu_order'])
				.optional()
				.describe(
					'Custom Group Courses Order By. This must be set when setting a custom order.',
				),
			courses_order: z
				.enum(['', 'ASC', 'DESC'])
				.optional()
				.describe('Custom Group Courses Order Direction.'),
			price_type: z
				.enum(['closed', 'free', 'paynow', 'subscribe'])
				.optional()
				.describe('Group Price Type'),
			price_type_paynow_price: z
				.string()
				.optional()
				.describe('Pay Now Group Price'),
			group_price_type_paynow_enrollment_url: z
				.string()
				.optional()
				.describe('Pay Now group Enrollment URL'),
			price_type_subscribe_price: z
				.string()
				.optional()
				.describe('Subscribe Group Price'),
			trial_price: z.string().optional().describe('Group Trial Price'),
			group_price_type_subscribe_enrollment_url: z
				.string()
				.optional()
				.describe('Pay Now group Enrollment URL'),
			price_type_closed_price: z
				.string()
				.optional()
				.describe('Closed Group Price'),
			price_type_closed_custom_button_url: z
				.string()
				.optional()
				.describe('Closed Group Button URL'),
			group_start_date: z
				.string()
				.optional()
				.describe('Start Date in RFC3339 format. Give the time zone offset.'),
			group_end_date: z
				.string()
				.optional()
				.describe('End Date in RFC3339 format. Give the time zone offset.'),
			group_seats_limit: z
				.number()
				.int()
				.optional()
				.describe(
					'The maximum number of students allowed in the group. 0 means no limit. Admins can enroll students even if the limit is reached.',
				),
		}),
	}),
	'groups.updateContent': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				title: z.string().optional(),
				content: z.string().optional(),
				featured_media: z
					.number()
					.int()
					.optional()
					.describe('The ID of the featured media for the post.'),
				categories: z
					.array(z.number().int())
					.optional()
					.describe('The terms assigned to the post in the category taxonomy.'),
				tags: z
					.array(z.number().int())
					.optional()
					.describe('The terms assigned to the post in the post_tag taxonomy.'),
				ld_group_category: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_group_category taxonomy.',
					),
				ld_group_tag: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_group_tag taxonomy.',
					),
				materials_enabled: z
					.boolean()
					.optional()
					.describe('Supplemental Materials Enabled'),
				materials: z.string().optional().describe('Supplemental Materials'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'groups.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				date: z
					.string()
					.optional()
					.describe("The date the post was published, in the site's timezone."),
				date_gmt: z
					.string()
					.optional()
					.describe('The date the post was published, as GMT.'),
				slug: z
					.string()
					.optional()
					.describe(
						'An alphanumeric identifier for the post unique to its type.',
					),
				status: z
					.enum(['publish', 'future', 'draft', 'pending', 'private'])
					.optional()
					.describe('publish shows it now, future waits for date.'),
				password: z
					.string()
					.optional()
					.describe('A password to protect access to the content and excerpt.'),
				title: z.string().optional(),
				content: z.string().optional(),
				author: z
					.number()
					.int()
					.optional()
					.describe('The ID for the author of the post.'),
				featured_media: z
					.number()
					.int()
					.optional()
					.describe('The ID of the featured media for the post.'),
				template: z
					.string()
					.optional()
					.describe('The theme file to use to display the post.'),
				categories: z
					.array(z.number().int())
					.optional()
					.describe('The terms assigned to the post in the category taxonomy.'),
				tags: z
					.array(z.number().int())
					.optional()
					.describe('The terms assigned to the post in the post_tag taxonomy.'),
				ld_group_category: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_group_category taxonomy.',
					),
				ld_group_tag: z
					.array(z.number().int())
					.optional()
					.describe(
						'The terms assigned to the post in the ld_group_tag taxonomy.',
					),
				materials_enabled: z
					.boolean()
					.optional()
					.describe('Supplemental Materials Enabled'),
				materials: z.string().optional().describe('Supplemental Materials'),
				certificate: z.number().int().optional().describe('Group Certificate'),
				disable_content_table: z.boolean().optional().describe('Group Content'),
				courses_per_page_enabled: z
					.boolean()
					.optional()
					.describe(
						'Custom Group Courses Pagination Enabled. This setting will not take effect if Modern Group Pages are enabled.',
					),
				courses_per_page_custom: z
					.number()
					.int()
					.optional()
					.describe(
						'Courses per page. Requires the "courses_per_page_enabled" setting to be enabled.',
					),
				group_courses_order_enabled: z
					.boolean()
					.optional()
					.describe(
						'Custom Group Courses Order Enabled. This must be enabled when setting a custom order.',
					),
				courses_orderby: z
					.enum(['', 'title', 'date', 'menu_order'])
					.optional()
					.describe(
						'Custom Group Courses Order By. This must be set when setting a custom order.',
					),
				courses_order: z
					.enum(['', 'ASC', 'DESC'])
					.optional()
					.describe('Custom Group Courses Order Direction.'),
				price_type: z
					.enum(['closed', 'free', 'paynow', 'subscribe'])
					.optional()
					.describe('Group Price Type'),
				price_type_paynow_price: z
					.string()
					.optional()
					.describe('Pay Now Group Price'),
				group_price_type_paynow_enrollment_url: z
					.string()
					.optional()
					.describe('Pay Now group Enrollment URL'),
				price_type_subscribe_price: z
					.string()
					.optional()
					.describe('Subscribe Group Price'),
				trial_price: z.string().optional().describe('Group Trial Price'),
				group_price_type_subscribe_enrollment_url: z
					.string()
					.optional()
					.describe('Pay Now group Enrollment URL'),
				price_type_closed_price: z
					.string()
					.optional()
					.describe('Closed Group Price'),
				price_type_closed_custom_button_url: z
					.string()
					.optional()
					.describe('Closed Group Button URL'),
				group_start_date: z
					.string()
					.optional()
					.describe('Start Date in RFC3339 format. Give the time zone offset.'),
				group_end_date: z
					.string()
					.optional()
					.describe('End Date in RFC3339 format. Give the time zone offset.'),
				group_seats_limit: z
					.number()
					.int()
					.optional()
					.describe(
						'The maximum number of students allowed in the group. 0 means no limit. Admins can enroll students even if the limit is reached.',
					),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'groups.remove': z.strictObject({
		id: segment,
		force: z
			.boolean()
			.optional()
			.describe(
				'true deletes for good. Otherwise it goes to the WordPress trash.',
			),
	}),
	'courses.getSteps': z.strictObject({
		id: segment,
		type: z
			.literal('h')
			.default('h')
			.describe(
				'The nested outline. Use courses.listSteps for the other views.',
			),
	}),
	'courses.listSteps': z.strictObject({
		id: segment,
		type: z
			.enum(['l', 'co', 't', 'r', 'sections'])
			.describe(
				'l is every step in order, co the order to complete them in, t the steps by type, r the parents of each step, sections the section headings.',
			),
	}),
	'courses.setSteps': z.strictObject({
		id: segment,
		body: z.strictObject({
			lessons: z
				.array(
					z.strictObject({
						id: step,
						topics: z
							.array(z.strictObject({ id: step, quizzes: quizList.optional() }))
							.refine(
								once((t: { id: number }) => t.id),
								'Name each topic once',
							)
							.optional(),
						quizzes: quizList.optional(),
					}),
				)
				.refine(
					once((l: { id: number }) => l.id),
					'Name each lesson once',
				),
			quizzes: quizList.describe('Quizzes at the end of the course.'),
		}),
	}),
	'courses.listUsers': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by user attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to users with one or more specific slugs.'),
		roles: z
			.array(z.string())
			.optional()
			.describe(
				'Limit result set to users matching at least one specific role provided. Accepts csv list or single role.',
			),
	}),
	'courses.addUsers': z.strictObject({
		id: segment,
		body: z.strictObject({
			user_ids: z.array(z.number().int()).min(1).max(50),
		}),
	}),
	'courses.removeUsers': z.strictObject({
		id: segment,
		user_ids: z.array(z.number().int()).min(1).max(50),
	}),
	'courses.listGroups': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published after a given ISO8601 compliant date.',
			),
		modified_after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified after a given ISO8601 compliant date.',
			),
		author: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to posts assigned to specific authors.'),
		before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published before a given ISO8601 compliant date.',
			),
		modified_before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified before a given ISO8601 compliant date.',
			),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by post attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts with one or more specific slugs.'),
		status: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts assigned one or more statuses.'),
		ld_group_category: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_group_category taxonomy.',
			),
		ld_group_tag: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_group_tag taxonomy.',
			),
	}),
	'courses.addGroups': z.strictObject({
		id: segment,
		body: z.strictObject({
			group_ids: z.array(z.number().int()).min(1).max(50),
		}),
	}),
	'courses.removeGroups': z.strictObject({
		id: segment,
		group_ids: z.array(z.number().int()).min(1).max(50),
	}),
	'courses.listPrerequisites': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published after a given ISO8601 compliant date.',
			),
		modified_after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified after a given ISO8601 compliant date.',
			),
		author: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to posts assigned to specific authors.'),
		before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published before a given ISO8601 compliant date.',
			),
		modified_before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified before a given ISO8601 compliant date.',
			),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by post attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts with one or more specific slugs.'),
		status: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts assigned one or more statuses.'),
		ld_course_category: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_course_category taxonomy.',
			),
		ld_course_tag: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_course_tag taxonomy.',
			),
	}),
	'groups.listUsers': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by user attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to users with one or more specific slugs.'),
		roles: z
			.array(z.string())
			.optional()
			.describe(
				'Limit result set to users matching at least one specific role provided. Accepts csv list or single role.',
			),
	}),
	'groups.addUsers': z.strictObject({
		id: segment,
		body: z.strictObject({
			user_ids: z.array(z.number().int()).min(1).max(50),
		}),
	}),
	'groups.removeUsers': z.strictObject({
		id: segment,
		user_ids: z.array(z.number().int()).min(1).max(50),
	}),
	'groups.listLeaders': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by user attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to users with one or more specific slugs.'),
		roles: z
			.array(z.string())
			.optional()
			.describe(
				'Limit result set to users matching at least one specific role provided. Accepts csv list or single role.',
			),
	}),
	'groups.addLeaders': z.strictObject({
		id: segment,
		body: z.strictObject({
			user_ids: z.array(z.number().int()).min(1).max(50),
		}),
	}),
	'groups.removeLeaders': z.strictObject({
		id: segment,
		user_ids: z.array(z.number().int()).min(1).max(50),
	}),
	'groups.listCourses': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published after a given ISO8601 compliant date.',
			),
		modified_after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified after a given ISO8601 compliant date.',
			),
		author: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to posts assigned to specific authors.'),
		before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published before a given ISO8601 compliant date.',
			),
		modified_before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified before a given ISO8601 compliant date.',
			),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by post attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts with one or more specific slugs.'),
		status: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts assigned one or more statuses.'),
		ld_course_category: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_course_category taxonomy.',
			),
		ld_course_tag: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_course_tag taxonomy.',
			),
	}),
	'groups.addCourses': z.strictObject({
		id: segment,
		body: z.strictObject({
			course_ids: z.array(z.number().int()).min(1).max(50),
		}),
	}),
	'groups.removeCourses': z.strictObject({
		id: segment,
		course_ids: z.array(z.number().int()).min(1).max(50),
	}),
	'users.listCourses': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published after a given ISO8601 compliant date.',
			),
		modified_after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified after a given ISO8601 compliant date.',
			),
		author: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to posts assigned to specific authors.'),
		before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published before a given ISO8601 compliant date.',
			),
		modified_before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified before a given ISO8601 compliant date.',
			),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by post attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts with one or more specific slugs.'),
		status: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts assigned one or more statuses.'),
		ld_course_category: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_course_category taxonomy.',
			),
		ld_course_tag: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_course_tag taxonomy.',
			),
	}),
	'users.addCourses': z.strictObject({
		id: segment,
		body: z.strictObject({
			course_ids: z.array(z.number().int()).min(1).max(50),
		}),
	}),
	'users.removeCourses': z.strictObject({
		id: segment,
		course_ids: z.array(z.number().int()).min(1).max(50),
	}),
	'users.listGroups': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published after a given ISO8601 compliant date.',
			),
		modified_after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified after a given ISO8601 compliant date.',
			),
		author: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to posts assigned to specific authors.'),
		before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published before a given ISO8601 compliant date.',
			),
		modified_before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified before a given ISO8601 compliant date.',
			),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by post attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts with one or more specific slugs.'),
		status: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts assigned one or more statuses.'),
		ld_group_category: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_group_category taxonomy.',
			),
		ld_group_tag: z
			.array(z.number().int())
			.optional()
			.describe(
				'Limit result set to items with specific terms assigned in the ld_group_tag taxonomy.',
			),
	}),
	'users.addGroups': z.strictObject({
		id: segment,
		body: z.strictObject({
			group_ids: z.array(z.number().int()).min(1).max(50),
		}),
	}),
	'users.removeGroups': z.strictObject({
		id: segment,
		group_ids: z.array(z.number().int()).min(1).max(50),
	}),
	'users.setEnrollmentDate': z.strictObject({
		id: segment,
		course: segment,
		body: z.strictObject({
			enrolled_at: z
				.string()
				.min(1)
				.describe('Date and time in the time zone of the site.'),
		}),
	}),
	'users.find': z.strictObject({
		search: z.string().min(1).describe('Part of a name, username or email.'),
		context: z.literal('edit').default('edit'),
		page: z.number().int().min(1).optional(),
		per_page: z.number().int().min(1).max(100).optional(),
	}),
	'account.get': z.strictObject({ context: z.literal('edit').default('edit') }),
	'users.listCourseProgress': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		page: z.number().int().min(1).optional(),
	}),
	'users.getCourseProgress': z.strictObject({ id: segment, course: segment }),
	'users.listStepProgress': z.strictObject({
		id: segment,
		course: segment,
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		page: z.number().int().min(1).optional(),
	}),
	'users.getExamProgress': z.strictObject({ id: segment, course: segment }),
	'users.listQuizProgress': z.strictObject({
		id: segment,
		quiz: z
			.number()
			.int()
			.optional()
			.describe('Limit results to be within a specific Quiz.'),
		course: z
			.number()
			.int()
			.optional()
			.describe('Limit results to be within a specific Course.'),
		lesson: z
			.number()
			.int()
			.optional()
			.describe(
				'Limit results to be within a specific Lesson. Pass zero to show global Course Quizzes. Must be used with Course parameter.',
			),
		topic: z
			.number()
			.int()
			.optional()
			.describe(
				'Limit results to be within a specific Topic. Must be used with Course parameter.',
			),
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		orderby: z.string().optional(),
		order: z.enum(['asc', 'desc']).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		page: z.number().int().min(1).optional(),
	}),
	'quizzes.listStatistics': z.strictObject({
		quiz: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by object attribute.'),
		user: z.number().int().optional().describe('Filter by User ID'),
		after: z
			.string()
			.optional()
			.describe('Limit response items after a given ISO8601 compliant date.'),
		before: z
			.string()
			.optional()
			.describe(
				'Limit response to items before a given ISO8601 compliant date.',
			),
	}),
	'quizzes.getStatistic': z.strictObject({ quiz: segment, statistic: segment }),
	'quizzes.listStatisticQuestions': z.strictObject({
		quiz: segment,
		statistic: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
	}),
	'quizzes.getStatisticQuestion': z.strictObject({
		quiz: segment,
		statistic: segment,
		id: segment,
	}),
	'assignments.list': z.strictObject({
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published after a given ISO8601 compliant date.',
			),
		modified_after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified after a given ISO8601 compliant date.',
			),
		author: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to posts assigned to specific authors.'),
		before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published before a given ISO8601 compliant date.',
			),
		modified_before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified before a given ISO8601 compliant date.',
			),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by post attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts with one or more specific slugs.'),
		status: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts assigned one or more statuses.'),
		course: z.number().int().optional().describe('Filter by Course ID'),
		lesson: z.number().int().optional().describe('Filter by Lesson ID'),
		topic: z.number().int().optional().describe('Filter by Topic ID'),
		approved_status: z
			.string()
			.optional()
			.describe(
				'Filter by Assignment Approved Status. "approved" will show only approved assignments, "not_approved" will show only not approved assignments, "" will show all assignments.',
			),
	}),
	'assignments.get': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
	}),
	'essays.list': z.strictObject({
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
		page: z.number().int().min(1).optional(),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 unless you say otherwise.'),
		search: z
			.string()
			.optional()
			.describe('Limit results to those matching a string.'),
		after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published after a given ISO8601 compliant date.',
			),
		modified_after: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified after a given ISO8601 compliant date.',
			),
		author: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to posts assigned to specific authors.'),
		before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts published before a given ISO8601 compliant date.',
			),
		modified_before: z
			.string()
			.optional()
			.describe(
				'Limit response to posts modified before a given ISO8601 compliant date.',
			),
		exclude: z
			.array(z.number().int())
			.optional()
			.describe('Ensure result set excludes specific IDs.'),
		include: z
			.array(z.number().int())
			.optional()
			.describe('Limit result set to specific IDs.'),
		order: z.enum(['asc', 'desc']).optional(),
		orderby: z
			.string()
			.optional()
			.describe('Sort collection by post attribute.'),
		slug: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts with one or more specific slugs.'),
		status: z
			.array(z.string())
			.optional()
			.describe('Limit result set to posts assigned one or more statuses.'),
		course: z.number().int().optional().describe('Filter by Course ID'),
		lesson: z.number().int().optional().describe('Filter by Lesson ID'),
		topic: z.number().int().optional().describe('Filter by Topic ID'),
	}),
	'essays.get': z.strictObject({
		id: segment,
		context: z
			.enum(['view', 'edit'])
			.optional()
			.describe(
				'edit also returns the raw text and private fields, a page password included.',
			),
	}),
	'assignments.grade': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				approved_status: z
					.literal('approved')
					.optional()
					.describe('Leave it out to give points only.'),
				points_awarded: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe(
						'Cut to the maximum of the lesson. Ignored when the lesson gives no points.',
					),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'essays.grade': z.strictObject({
		id: segment,
		body: z.strictObject({
			status: z.literal('graded').default('graded'),
			points_awarded: z
				.number()
				.min(0)
				.describe('Cut to the maximum of the question.'),
		}),
	}),
	'settings.listPriceTypes': z.strictObject({}),
	'settings.listProgressStatuses': z.strictObject({}),
	'settings.listQuestionTypes': z.strictObject({}),
	'settings.listProgressStatusesByType': z.strictObject({ post_type: segment }),
};
export const learndashEndpointOutputSchemas = {
	'courses.list': page(course),
	'courses.get': course,
	'courses.createDraft': course,
	'courses.create': course,
	'courses.updateContent': course,
	'courses.update': course,
	'courses.remove': z.union([
		course,
		z.looseObject({ deleted: z.boolean(), previous: course.nullish() }),
	]),
	'lessons.list': page(lesson),
	'lessons.get': lesson,
	'lessons.createDraft': lesson,
	'lessons.create': lesson,
	'lessons.updateContent': lesson,
	'lessons.update': lesson,
	'lessons.remove': z.union([
		lesson,
		z.looseObject({ deleted: z.boolean(), previous: lesson.nullish() }),
	]),
	'topics.list': page(topic),
	'topics.get': topic,
	'topics.createDraft': topic,
	'topics.create': topic,
	'topics.updateContent': topic,
	'topics.update': topic,
	'topics.remove': z.union([
		topic,
		z.looseObject({ deleted: z.boolean(), previous: topic.nullish() }),
	]),
	'quizzes.list': page(quiz),
	'quizzes.get': quiz,
	'quizzes.createDraft': quiz,
	'quizzes.create': quiz,
	'quizzes.updateContent': quiz,
	'quizzes.update': quiz,
	'quizzes.remove': z.union([
		quiz,
		z.looseObject({ deleted: z.boolean(), previous: quiz.nullish() }),
	]),
	'questions.list': page(question),
	'questions.get': question,
	'questions.createDraft': question,
	'questions.create': question,
	'questions.updateContent': question,
	'questions.update': question,
	'questions.remove': z.literal(true),
	'groups.list': page(group),
	'groups.get': group,
	'groups.createDraft': group,
	'groups.create': group,
	'groups.updateContent': group,
	'groups.update': group,
	'groups.remove': z.union([
		group,
		z.looseObject({ deleted: z.boolean(), previous: group.nullish() }),
	]),
	'courses.getSteps': outline,
	'courses.listSteps': z.json(),
	'courses.setSteps': outline,
	'courses.listUsers': page(user),
	'courses.addUsers': z.array(result),
	'courses.removeUsers': z.array(result),
	'courses.listGroups': page(group),
	'courses.addGroups': z.array(result),
	'courses.removeGroups': z.array(result),
	'courses.listPrerequisites': page(course),
	'groups.listUsers': page(user),
	'groups.addUsers': z.array(result),
	'groups.removeUsers': z.array(result),
	'groups.listLeaders': page(user),
	'groups.addLeaders': z.array(result),
	'groups.removeLeaders': z.array(result),
	'groups.listCourses': page(course),
	'groups.addCourses': z.array(result),
	'groups.removeCourses': z.array(result),
	'users.listCourses': page(userCourse),
	'users.addCourses': z.array(result),
	'users.removeCourses': z.array(result),
	'users.listGroups': page(group),
	'users.addGroups': z.array(result),
	'users.removeGroups': z.array(result),
	'users.setEnrollmentDate': result,
	'users.find': page(user),
	'account.get': user,
	'users.listCourseProgress': page(courseProgress),
	'users.getCourseProgress': courseProgress,
	'users.listStepProgress': page(stepProgress),
	'users.getExamProgress': examProgress,
	'users.listQuizProgress': page(quizProgress),
	'quizzes.listStatistics': page(statistic),
	'quizzes.getStatistic': statistic,
	'quizzes.listStatisticQuestions': page(statisticQuestion),
	'quizzes.getStatisticQuestion': statisticQuestion,
	'assignments.list': page(assignment),
	'assignments.get': assignment,
	'essays.list': page(essay),
	'essays.get': essay,
	'assignments.grade': assignment,
	'essays.grade': essay,
	'settings.listPriceTypes': z.record(
		z.string(),
		z.looseObject({
			slug: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
	'settings.listProgressStatuses': z.record(
		z.string(),
		z.looseObject({
			slug: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
	'settings.listQuestionTypes': z.record(
		z.string(),
		z.looseObject({
			slug: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
	'settings.listProgressStatusesByType': z.looseObject({
		success: z.boolean().nullish(),
		data: z.json(),
	}),
};
