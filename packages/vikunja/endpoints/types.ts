import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** The server skips a filter it cannot read and then gives everything, so only whole numbers pass. */
const whole = z.union([
	z.number().int().min(1),
	z.string().regex(/^[1-9]\d*$/),
]);

/** A project by its id. A saved filter has a negative one. */
const listed = z.union([z.number().int(), z.string().regex(/^-?[1-9]\d*$/)]);
const changes = (value: object) =>
	Object.keys(value).some((name) => CHANGES.has(name));
const CHANGES = new Set([
	'done',
	'due_date',
	'start_date',
	'end_date',
	'priority',
	'percent_done',
	'hex_color',
	'is_favorite',
	'repeat_after',
	'repeat_mode',
	'reminders',
	'add_labels',
	'remove_labels',
]);

const taskCollectionReply = z.looseObject({
	filter: text.nullish(),
	filter_include_nulls: flag.nullish(),
	include_subprojects: flag.nullish(),
	order_by: z.array(text).nullish(),
	s: text.nullish(),
	sort_by: z.array(text).nullish(),
});
const userReply = z.looseObject({
	bot_owner: open.nullish(),
	bot_owner_id: id.nullish(),
	created: text.nullish(),
	email: text.nullish(),
	id: id.nullish(),
	name: text.nullish(),
	updated: text.nullish(),
	username: text.nullish(),
});
const ldapAuthInfoReply = z.looseObject({ enabled: flag.nullish() });
const localAuthInfoReply = z.looseObject({
	enabled: flag.nullish(),
	registration_enabled: flag.nullish(),
});
const providerReply = z.looseObject({
	auth_url: text.nullish(),
	client_id: id.nullish(),
	email_fallback: flag.nullish(),
	force_user_info: flag.nullish(),
	key: text.nullish(),
	logout_url: text.nullish(),
	name: text.nullish(),
	scope: text.nullish(),
	username_fallback: flag.nullish(),
});
const openIdauthInfoReply = z.looseObject({
	enabled: flag.nullish(),
	providers: z.array(providerReply).nullish(),
});
const authInfoReply = z.looseObject({
	ldap: ldapAuthInfoReply.nullish(),
	local: localAuthInfoReply.nullish(),
	openid_connect: openIdauthInfoReply.nullish(),
});
const legalLinkReply = z.looseObject({
	text: text.nullish(),
	url: text.nullish(),
});
const legalInfoReply = z.looseObject({
	imprint_url: text.nullish(),
	links: z.array(legalLinkReply).nullish(),
	privacy_policy_url: text.nullish(),
});
const vikunjaInfosReply = z.looseObject({
	allow_icon_changes: flag.nullish(),
	auth: authInfoReply.nullish(),
	available_migrators: z.array(text).nullish(),
	caldav_enabled: flag.nullish(),
	concurrent_writes: flag.nullish(),
	demo_mode_enabled: flag.nullish(),
	email_reminders_enabled: flag.nullish(),
	enabled_background_providers: z.array(text).nullish(),
	enabled_pro_features: z.array(text).nullish(),
	frontend_url: text.nullish(),
	legal: legalInfoReply.nullish(),
	link_sharing_enabled: flag.nullish(),
	max_file_size: text.nullish(),
	max_items_per_page: count.nullish(),
	motd: text.nullish(),
	public_teams_enabled: flag.nullish(),
	task_attachments_enabled: flag.nullish(),
	task_comments_enabled: flag.nullish(),
	totp_enabled: flag.nullish(),
	user_deletion_enabled: flag.nullish(),
	version: text.nullish(),
	webhooks_enabled: flag.nullish(),
});
const labelWithTaskIdReply = z.looseObject({
	created: text.nullish(),
	created_by: userReply.nullish(),
	description: text.nullish(),
	hex_color: text.nullish(),
	id: id.nullish(),
	title: text.nullish(),
	updated: text.nullish(),
});
const databaseNotificationReply = z.looseObject({
	created: text.nullish(),
	id: id.nullish(),
	name: text.nullish(),
	notification: open.nullish(),
	read_at: text.nullish(),
});
const subscriptionReply = z.looseObject({
	created: text.nullish(),
	entity: text.nullish(),
	entity_id: id.nullish(),
	id: id.nullish(),
});
const projectViewBucketConfigurationReply = z.looseObject({
	filter: taskCollectionReply.nullish(),
	title: text.nullish(),
});
const projectViewReply = z.looseObject({
	bucket_configuration: z.array(projectViewBucketConfigurationReply).nullish(),
	bucket_configuration_mode: text.nullish(),
	created: text.nullish(),
	default_bucket_id: id.nullish(),
	done_bucket_id: id.nullish(),
	filter: taskCollectionReply.nullish(),
	id: id.nullish(),
	position: count.nullish(),
	project_id: id.nullish(),
	title: text.nullish(),
	updated: text.nullish(),
	view_kind: text.nullish(),
});
const projectReply = z.looseObject({
	background_blur_hash: text.nullish(),
	background_information: open.nullish(),
	created: text.nullish(),
	deleted_at: text.nullish(),
	deleted_by: userReply.nullish(),
	description: text.nullish(),
	hex_color: text.nullish(),
	id: id.nullish(),
	identifier: text.nullish(),
	is_archived: flag.nullish(),
	is_favorite: flag.nullish(),
	is_shared: flag.nullish(),
	max_permission: count.nullish(),
	owner: userReply.nullish(),
	parent_project_id: id.nullish(),
	position: count.nullish(),
	subscription: subscriptionReply.nullish(),
	title: text.nullish(),
	updated: text.nullish(),
	views: z.array(projectViewReply).nullish(),
});
const trashedSubProjectReply = z.looseObject({
	depth: count.nullish(),
	id: id.nullish(),
	parent_project_id: id.nullish(),
	title: text.nullish(),
});
const trashedProjectReply = z.looseObject({
	background_blur_hash: text.nullish(),
	background_information: open.nullish(),
	created: text.nullish(),
	deleted_at: text.nullish(),
	deleted_by: userReply.nullish(),
	description: text.nullish(),
	hex_color: text.nullish(),
	id: id.nullish(),
	identifier: text.nullish(),
	is_archived: flag.nullish(),
	is_favorite: flag.nullish(),
	is_shared: flag.nullish(),
	max_permission: count.nullish(),
	owner: userReply.nullish(),
	parent_project_id: id.nullish(),
	position: count.nullish(),
	subscription: subscriptionReply.nullish(),
	title: text.nullish(),
	trashed_sub_projects: z.array(trashedSubProjectReply).nullish(),
	updated: text.nullish(),
	views: z.array(projectViewReply).nullish(),
});
const trashCountReply = z.looseObject({
	by_others: count.nullish(),
	total: count.nullish(),
});
const projectCountReply = z.looseObject({
	sub_projects: count.nullish(),
	tasks: count.nullish(),
	time_entries: count.nullish(),
	time_entry_authors: count.nullish(),
});
const projectDuplicateReply = z.looseObject({
	duplicate_shares: flag.nullish(),
	duplicated_project: projectReply.nullish(),
	parent_project_id: id.nullish(),
});
const linkSharingReply = z.looseObject({
	created: text.nullish(),
	hash: text.nullish(),
	id: id.nullish(),
	name: text.nullish(),
	password: text.nullish(),
	permission: count.nullish(),
	shared_by: userReply.nullish(),
	sharing_type: count.nullish(),
	updated: text.nullish(),
});
const fileReply = z.looseObject({
	created: text.nullish(),
	id: id.nullish(),
	mime: text.nullish(),
	name: text.nullish(),
	size: count.nullish(),
});
const taskAttachmentReply = z.looseObject({
	created: text.nullish(),
	created_by: userReply.nullish(),
	file: fileReply.nullish(),
	id: id.nullish(),
	task_id: id.nullish(),
});
const bucketReply = z.looseObject({
	count: count.nullish(),
	created: text.nullish(),
	created_by: userReply.nullish(),
	id: id.nullish(),
	limit: count.nullish(),
	position: count.nullish(),
	project_view_id: id.nullish(),
	tasks: z.array(open).nullish(),
	title: text.nullish(),
	updated: text.nullish(),
});
const taskCommentReply = z.looseObject({
	author: userReply.nullish(),
	comment: text.nullish(),
	created: text.nullish(),
	id: id.nullish(),
	reactions: z.record(z.string(), z.array(userReply)).nullish(),
	updated: text.nullish(),
});
const labelReply = z.looseObject({
	created: text.nullish(),
	created_by: userReply.nullish(),
	description: text.nullish(),
	hex_color: text.nullish(),
	id: id.nullish(),
	title: text.nullish(),
	updated: text.nullish(),
});
const taskPositionReply = z.looseObject({
	position: count.nullish(),
	project_view_id: id.nullish(),
	task_id: id.nullish(),
});
const taskReminderReply = z.looseObject({
	relative_period: count.nullish(),
	relative_to: text.nullish(),
	reminder: text.nullish(),
});
const taskReply = z.looseObject({
	assignees: z.array(userReply).nullish(),
	attachments: z.array(taskAttachmentReply).nullish(),
	bucket_id: id.nullish(),
	buckets: z.array(bucketReply).nullish(),
	comment_count: count.nullish(),
	comments: z.array(taskCommentReply).nullish(),
	cover_image_attachment_id: id.nullish(),
	created: text.nullish(),
	created_by: userReply.nullish(),
	deleted_at: text.nullish(),
	deleted_by: userReply.nullish(),
	description: text.nullish(),
	done: flag.nullish(),
	done_at: text.nullish(),
	due_date: text.nullish(),
	end_date: text.nullish(),
	hex_color: text.nullish(),
	id: id.nullish(),
	identifier: text.nullish(),
	index: count.nullish(),
	is_favorite: flag.nullish(),
	is_unread: flag.nullish(),
	labels: z.array(labelReply).nullish(),
	percent_done: count.nullish(),
	position: count.nullish(),
	positions: z.array(taskPositionReply).nullish(),
	priority: count.nullish(),
	project_id: id.nullish(),
	reactions: z.record(z.string(), z.array(userReply)).nullish(),
	related_tasks: z.record(z.string(), z.array(open)).nullish(),
	reminders: z.array(taskReminderReply).nullish(),
	repeat_after: count.nullish(),
	repeat_mode: count.nullish(),
	start_date: text.nullish(),
	subscription: subscriptionReply.nullish(),
	time_entries_count: count.nullish(),
	title: text.nullish(),
	updated: text.nullish(),
});
const teamUserReply = z.looseObject({
	admin: flag.nullish(),
	bot_owner: userReply.nullish(),
	bot_owner_id: id.nullish(),
	created: text.nullish(),
	email: text.nullish(),
	id: id.nullish(),
	name: text.nullish(),
	updated: text.nullish(),
	username: text.nullish(),
});
const teamWithPermissionReply = z.looseObject({
	created: text.nullish(),
	created_by: userReply.nullish(),
	description: text.nullish(),
	external_id: text.nullish(),
	id: id.nullish(),
	is_public: flag.nullish(),
	members: z.array(teamUserReply).nullish(),
	name: text.nullish(),
	permission: count.nullish(),
	updated: text.nullish(),
});
const userWithPermissionReply = z.looseObject({
	bot_owner: userReply.nullish(),
	bot_owner_id: id.nullish(),
	created: text.nullish(),
	email: text.nullish(),
	id: id.nullish(),
	name: text.nullish(),
	permission: count.nullish(),
	updated: text.nullish(),
	username: text.nullish(),
});
const taskBucketReply = z.looseObject({
	bucket: bucketReply.nullish(),
	bucket_id: id.nullish(),
	project_view_id: id.nullish(),
	task: taskReply.nullish(),
	task_id: id.nullish(),
});
const webhookReply = z.looseObject({
	basic_auth_password: text.nullish(),
	basic_auth_user: text.nullish(),
	created: text.nullish(),
	created_by: userReply.nullish(),
	events: z.array(text).nullish(),
	id: id.nullish(),
	is_enabled: flag.nullish(),
	owner: userReply.nullish(),
	project_id: id.nullish(),
	secret: text.nullish(),
	target_url: text.nullish(),
	updated: text.nullish(),
	user_id: id.nullish(),
});
const bulkTaskReply = z.looseObject({
	fields: z.array(text).nullish(),
	task_ids: z.array(id).nullish(),
	tasks: z.array(taskReply).nullish(),
	values: taskReply.nullish(),
});
const trashedTaskReply = z.looseObject({
	assignees: z.array(userReply).nullish(),
	attachments: z.array(taskAttachmentReply).nullish(),
	bucket_id: id.nullish(),
	buckets: z.array(bucketReply).nullish(),
	can_delete_permanently: flag.nullish(),
	comment_count: count.nullish(),
	comments: z.array(taskCommentReply).nullish(),
	cover_image_attachment_id: id.nullish(),
	created: text.nullish(),
	created_by: userReply.nullish(),
	deleted_at: text.nullish(),
	deleted_by: userReply.nullish(),
	description: text.nullish(),
	done: flag.nullish(),
	done_at: text.nullish(),
	due_date: text.nullish(),
	end_date: text.nullish(),
	hex_color: text.nullish(),
	id: id.nullish(),
	identifier: text.nullish(),
	index: count.nullish(),
	is_favorite: flag.nullish(),
	is_unread: flag.nullish(),
	labels: z.array(labelReply).nullish(),
	percent_done: count.nullish(),
	position: count.nullish(),
	positions: z.array(taskPositionReply).nullish(),
	priority: count.nullish(),
	project_id: id.nullish(),
	reactions: z.record(z.string(), z.array(userReply)).nullish(),
	related_tasks: z.record(z.string(), z.array(taskReply)).nullish(),
	reminders: z.array(taskReminderReply).nullish(),
	repeat_after: count.nullish(),
	repeat_mode: count.nullish(),
	start_date: text.nullish(),
	subscription: subscriptionReply.nullish(),
	time_entries_count: count.nullish(),
	title: text.nullish(),
	updated: text.nullish(),
});
const taskAssgineeReply = z.looseObject({
	created: text.nullish(),
	user_id: id.nullish(),
});
const attachmentUploadErrorReply = z.looseObject({
	code: count.nullish(),
	message: text.nullish(),
});
const attachmentUploadResultReply = z.looseObject({
	errors: z.array(attachmentUploadErrorReply).nullish(),
	success: z.array(taskAttachmentReply).nullish(),
});
const labelTaskReply = z.looseObject({
	created: text.nullish(),
	label_id: id.nullish(),
});
const taskReferenceStatusReply = z.looseObject({
	label: text.nullish(),
	tone: text.nullish(),
});
const taskReferenceReply = z.looseObject({
	created: text.nullish(),
	created_by: userReply.nullish(),
	id: id.nullish(),
	kind: text.nullish(),
	mime_type: text.nullish(),
	provider: text.nullish(),
	status: taskReferenceStatusReply.nullish(),
	task_id: id.nullish(),
	title: text.nullish(),
	updated: text.nullish(),
	url: text.nullish(),
});
const taskRelationReply = z.looseObject({
	created: text.nullish(),
	created_by: userReply.nullish(),
	other_task_id: id.nullish(),
	relation_kind: text.nullish(),
	task_id: id.nullish(),
});
const teamReply = z.looseObject({
	created: text.nullish(),
	created_by: userReply.nullish(),
	description: text.nullish(),
	external_id: text.nullish(),
	id: id.nullish(),
	is_public: flag.nullish(),
	members: z.array(teamUserReply).nullish(),
	name: text.nullish(),
	updated: text.nullish(),
});
const tokenTestBodyBodyReply = z.looseObject({
	message: text.nullish(),
	permissions: z.record(z.string(), z.array(text)).nullish(),
});
const userGeneralSettingsReply = z.looseObject({
	default_project_id: id.nullish(),
	discoverable_by_email: flag.nullish(),
	discoverable_by_name: flag.nullish(),
	email_reminders_enabled: flag.nullish(),
	extra_settings_links: map.nullish(),
	frontend_settings: open.nullish(),
	language: text.nullish(),
	name: text.nullish(),
	overdue_tasks_reminders_enabled: flag.nullish(),
	overdue_tasks_reminders_time: text.nullish(),
	timezone: text.nullish(),
	week_start: count.nullish(),
});
const reactionReply = z.looseObject({
	created: text.nullish(),
	user: userReply.nullish(),
	value: text.nullish(),
});

export const vikunjaEndpointInputSchemas = {
	'users.getAvatar': z.strictObject({
		username: segment.describe('Username'),
		size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Width of the picture in pixels'),
	}),
	'filters.create': z.strictObject({
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for the description or comment that is sent and given back. Left out, html',
			),
		title: z.string().min(1).describe('Name'),
		description: z
			.string()
			.optional()
			.describe('Description, as HTML unless format is markdown'),
		filters: z
			.strictObject({
				filter: z
					.string()
					.optional()
					.describe(
						'Filter such as done = false && priority >= 3. Empty text takes it off',
					),
				s: z
					.string()
					.optional()
					.describe('Words to look for. Empty text takes them off'),
				sort_by: z
					.array(z.string().min(1))
					.min(0)
					.optional()
					.describe('Fields to sort by. An empty list takes them off'),
				order_by: z
					.array(z.enum(['asc', 'desc']))
					.min(0)
					.optional()
					.describe('asc or desc for each field of sort_by'),
				filter_include_nulls: z
					.boolean()
					.optional()
					.describe(
						'true also gives tasks that have no value in a field of the filter',
					),
				include_subprojects: z
					.boolean()
					.optional()
					.describe('true also gives the tasks of the projects below'),
			})
			.describe('What it finds'),
		is_favorite: z
			.boolean()
			.optional()
			.describe('true puts it in your favorites'),
	}),
	'filters.get': z.strictObject({
		filter: whole.describe('Id of the saved filter, from filters.create'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'filters.update': z
		.strictObject({
			filter: whole.describe('Id of the saved filter, from filters.create'),
			format: z
				.enum(['html', 'markdown'])
				.optional()
				.describe(
					'html or markdown, for the description or comment that is sent and given back. Left out, html',
				),
			title: z.string().min(1).optional().describe('Name'),
			description: z
				.string()
				.optional()
				.describe('Description, as HTML unless format is markdown'),
			filters: z
				.strictObject({
					filter: z
						.string()
						.optional()
						.describe(
							'Filter such as done = false && priority >= 3. Empty text takes it off',
						),
					s: z
						.string()
						.optional()
						.describe('Words to look for. Empty text takes them off'),
					sort_by: z
						.array(z.string().min(1))
						.min(0)
						.optional()
						.describe('Fields to sort by. An empty list takes them off'),
					order_by: z
						.array(z.enum(['asc', 'desc']))
						.min(0)
						.optional()
						.describe('asc or desc for each field of sort_by'),
					filter_include_nulls: z
						.boolean()
						.optional()
						.describe(
							'true also gives tasks that have no value in a field of the filter',
						),
					include_subprojects: z
						.boolean()
						.optional()
						.describe('true also gives the tasks of the projects below'),
				})
				.optional()
				.describe('What it finds. Parts left out stay'),
			is_favorite: z
				.boolean()
				.optional()
				.describe('true puts it in your favorites'),
		})
		.refine(
			({ filter: _0, format: _f, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'filters.delete': z.strictObject({
		filter: whole.describe('Id of the saved filter, from filters.create'),
	}),
	'server.getInfo': z.strictObject({}),
	'labels.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'labels.create': z.strictObject({
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for the description or comment that is sent and given back. Left out, html',
			),
		title: z.string().min(1).describe('Name'),
		description: z
			.string()
			.optional()
			.describe('Description, as HTML unless format is markdown'),
		hex_color: z
			.string()
			.regex(/^([0-9a-f]{6})?$/i)
			.optional()
			.describe(
				'Color as six hex digits without #, such as 1973ff. Empty text removes it',
			),
	}),
	'labels.get': z.strictObject({
		id: whole.describe('Id of the label, from labels.list'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'labels.update': z
		.strictObject({
			id: whole.describe('Id of the label, from labels.list'),
			format: z
				.enum(['html', 'markdown'])
				.optional()
				.describe(
					'html or markdown, for the description or comment that is sent and given back. Left out, html',
				),
			title: z.string().min(1).optional().describe('Name'),
			description: z
				.string()
				.optional()
				.describe('Description, as HTML unless format is markdown'),
			hex_color: z
				.string()
				.regex(/^([0-9a-f]{6})?$/i)
				.optional()
				.describe(
					'Color as six hex digits without #, such as 1973ff. Empty text removes it',
				),
		})
		.refine(
			({ id: _0, format: _f, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'labels.delete': z.strictObject({
		id: whole.describe('Id of the label, from labels.list'),
	}),
	'notifications.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
	}),
	'notifications.markAllRead': z.strictObject({}),
	'notifications.deleteAll': z.strictObject({}),
	'notifications.setRead': z.strictObject({
		notificationid: whole.describe(
			'Id of the notification, from notifications.list',
		),
		read: z.boolean().describe('false marks it as not read'),
	}),
	'projects.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
		expand: z
			.enum(['permissions'])
			.optional()
			.describe('More to give with each record'),
		is_archived: z
			.boolean()
			.optional()
			.describe('true also gives archived projects'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'projects.create': z.strictObject({
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for the description or comment that is sent and given back. Left out, html',
			),
		title: z.string().min(1).describe('Title'),
		description: z
			.string()
			.optional()
			.describe('Description, as HTML unless format is markdown'),
		identifier: z
			.string()
			.max(10)
			.optional()
			.describe('Short name for task numbers, such as LAU for LAU-12'),
		hex_color: z
			.string()
			.regex(/^([0-9a-f]{6})?$/i)
			.optional()
			.describe(
				'Color as six hex digits without #, such as 1973ff. Empty text removes it',
			),
		is_favorite: z
			.boolean()
			.optional()
			.describe('true puts it in your favorites'),
		position: z
			.number()
			.optional()
			.describe('Place in the list of projects. Lower goes first'),
		parent_project_id: whole
			.optional()
			.describe(
				'Project it goes under. Everyone with access there gets access here too',
			),
	}),
	'projects.listDeleted': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
	}),
	'projects.emptyTrash': z.strictObject({
		include_others: z
			.boolean()
			.describe(
				'true also deletes what other people moved to the trash. false deletes only your own',
			),
	}),
	'projects.countDeleted': z.strictObject({}),
	'projects.get': z.strictObject({
		id: listed.describe('Id of the project, from projects.list'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'projects.update': z
		.strictObject({
			id: whole.describe('Id of the project, from projects.list'),
			format: z
				.enum(['html', 'markdown'])
				.optional()
				.describe(
					'html or markdown, for the description or comment that is sent and given back. Left out, html',
				),
			title: z.string().min(1).optional().describe('Title'),
			description: z
				.string()
				.optional()
				.describe('Description, as HTML unless format is markdown'),
			identifier: z
				.string()
				.max(10)
				.optional()
				.describe('Short name for task numbers, such as LAU for LAU-12'),
			hex_color: z
				.string()
				.regex(/^([0-9a-f]{6})?$/i)
				.optional()
				.describe(
					'Color as six hex digits without #, such as 1973ff. Empty text removes it',
				),
			is_favorite: z
				.boolean()
				.optional()
				.describe('true puts it in your favorites'),
			position: z
				.number()
				.optional()
				.describe('Place in the list of projects. Lower goes first'),
		})
		.refine(
			({ id: _0, format: _f, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'projects.setArchived': z.strictObject({
		id: whole.describe('Id of the project, from projects.list'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for the description or comment that is sent and given back. Left out, html',
			),
		is_archived: z.boolean().describe('true archives it, false brings it back'),
	}),
	'projects.move': z.strictObject({
		id: whole.describe('Id of the project, from projects.list'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for the description or comment that is sent and given back. Left out, html',
			),
		parent_project_id: z
			.union([z.literal(0), whole])
			.describe('Project it goes under, or 0 for the top level'),
		delete_webhooks: z
			.boolean()
			.optional()
			.describe(
				'false keeps the webhooks of people who lose access: they become yours, or are turned off. Left out, they are deleted',
			),
		revoke_link_shares: z
			.boolean()
			.optional()
			.describe(
				'true also deletes the public links those people made. Left out, the links keep working',
			),
		ask_before_access_loss: z
			.boolean()
			.optional()
			.describe(
				'true changes nothing and fails when a webhook or public link of someone who loses access is at stake',
			),
	}),
	'projects.delete': z.strictObject({
		id: whole.describe('Id of the project, from projects.list'),
	}),
	'projects.countContents': z.strictObject({
		id: whole.describe('Id of the project, from projects.list'),
	}),
	'projects.deletePermanently': z.strictObject({
		id: whole.describe('Id of the project, from projects.list'),
	}),
	'projects.restore': z.strictObject({
		id: whole.describe('Id of the project, from projects.list'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'projects.duplicate': z.strictObject({
		projectid: whole.describe('Id of the project, from projects.list'),
		parent_project_id: whole
			.optional()
			.describe(
				'Project the copy goes under. Left out, it goes to the top level',
			),
	}),
	'projects.duplicateWithAccess': z.strictObject({
		projectid: whole.describe('Id of the project, from projects.list'),
		parent_project_id: whole
			.optional()
			.describe(
				'Project the copy goes under. Left out, it goes to the top level',
			),
	}),
	'projects.getBackground': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
	}),
	'projects.removeBackground': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
	}),
	'projects.setBackground': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		background: FileInputSchema.describe(
			'The picture: JPEG, PNG, GIF, BMP or WebP',
		),
	}),
	'shares.list': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
	}),
	'shares.create': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Name people get who come through the link'),
		permission: z
			.literal([0, 1, 2])
			.describe(
				'0 lets anyone with the link read, 1 read and write, 2 administer',
			),
		password: z
			.string()
			.min(8)
			.max(72)
			.optional()
			.describe('Password to ask for. It is never shown again'),
	}),
	'shares.get': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		share: whole.describe('Id of the public link, from shares.list'),
	}),
	'shares.delete': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		share: whole.describe('Id of the public link, from shares.list'),
	}),
	'tasks.listInProject': z.strictObject({
		project: listed.describe('Id of the project, from projects.list'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
		filter: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Filter such as done = false && due_date < now+7d. Combine with && and ||. Operators are =, !=, >, >=, <, <=, like, in and not in. Fields include done, priority, percentDone, due_date, start_date, end_date, assignees, labels, project and created',
			),
		filter_timezone: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Time zone for words such as now in the filter, such as Europe/Berlin',
			),
		filter_include_nulls: z
			.boolean()
			.optional()
			.describe(
				'true also gives tasks that have no value in a field of the filter',
			),
		include_subprojects: z
			.boolean()
			.optional()
			.describe('true also gives the tasks of the projects below this one'),
		sort_by: z
			.array(z.string())
			.optional()
			.describe('Fields to sort by, such as due_date or priority'),
		order_by: z
			.array(z.enum(['asc', 'desc']))
			.optional()
			.describe('asc or desc for each field of sort_by'),
		expand: z
			.array(
				z.enum([
					'subtasks',
					'buckets',
					'reactions',
					'comments',
					'comment_count',
					'is_unread',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each record'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'tasks.create': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for the description or comment that is sent and given back. Left out, html',
			),
		title: z.string().min(1).describe('Title'),
		description: z
			.string()
			.optional()
			.describe('Description, as HTML unless format is markdown'),
		done: z.boolean().optional().describe('true makes a task that is done'),
		due_date: z.iso.datetime({ offset: true }).optional().describe('Due date'),
		start_date: z.iso.datetime({ offset: true }).optional().describe('Start'),
		end_date: z.iso.datetime({ offset: true }).optional().describe('End'),
		priority: z
			.number()
			.int()
			.min(0)
			.max(5)
			.optional()
			.describe('From 0 for none to 5 for do now'),
		percent_done: z
			.number()
			.min(0)
			.max(1)
			.optional()
			.describe('Progress from 0 to 1'),
		hex_color: z
			.string()
			.regex(/^([0-9a-f]{6})?$/i)
			.optional()
			.describe(
				'Color as six hex digits without #, such as 1973ff. Empty text removes it',
			),
		is_favorite: z
			.boolean()
			.optional()
			.describe('true puts it in your favorites'),
		repeat_after: z
			.number()
			.int()
			.min(0)
			.max(315360000)
			.optional()
			.describe(
				'Seconds after which it repeats once done, at most ten years. 0 stops that',
			),
		repeat_mode: z
			.literal([0, 1, 2])
			.optional()
			.describe(
				'0 repeats from the last date by repeat_after, 1 repeats every month, 2 repeats from the day it was done',
			),
		reminders: z
			.array(
				z.strictObject({
					reminder: z.iso
						.datetime({ offset: true })
						.optional()
						.describe('When to remind, for a fixed time'),
					relative_period: z
						.number()
						.int()
						.optional()
						.describe(
							'Seconds from the date in relative_to. Negative is before it',
						),
					relative_to: z
						.enum(['due_date', 'start_date', 'end_date'])
						.optional()
						.describe('Date it counts from'),
				}),
			)
			.min(0)
			.optional()
			.describe('All reminders, each with a fixed time or relative to a date'),
		assignees: z
			.array(whole)
			.min(1)
			.optional()
			.describe('Ids of the people to assign. They need access to the project'),
		bucket_id: whole
			.optional()
			.describe('Bucket of a kanban view. Left out, it goes to the first one'),
	}),
	'tasks.createMany': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for the description or comment that is sent and given back. Left out, html',
			),
		tasks: z
			.array(
				z.strictObject({
					title: z.string().min(1).describe('Title'),
					description: z
						.string()
						.optional()
						.describe('Description, as HTML unless format is markdown'),
					done: z
						.boolean()
						.optional()
						.describe('true makes a task that is done'),
					due_date: z.iso
						.datetime({ offset: true })
						.optional()
						.describe('Due date'),
					start_date: z.iso
						.datetime({ offset: true })
						.optional()
						.describe('Start'),
					end_date: z.iso.datetime({ offset: true }).optional().describe('End'),
					priority: z
						.number()
						.int()
						.min(0)
						.max(5)
						.optional()
						.describe('From 0 for none to 5 for do now'),
					percent_done: z
						.number()
						.min(0)
						.max(1)
						.optional()
						.describe('Progress from 0 to 1'),
					hex_color: z
						.string()
						.regex(/^([0-9a-f]{6})?$/i)
						.optional()
						.describe(
							'Color as six hex digits without #, such as 1973ff. Empty text removes it',
						),
					is_favorite: z
						.boolean()
						.optional()
						.describe('true puts it in your favorites'),
					repeat_after: z
						.number()
						.int()
						.min(0)
						.max(315360000)
						.optional()
						.describe(
							'Seconds after which it repeats once done, at most ten years. 0 stops that',
						),
					repeat_mode: z
						.literal([0, 1, 2])
						.optional()
						.describe(
							'0 repeats from the last date by repeat_after, 1 repeats every month, 2 repeats from the day it was done',
						),
					reminders: z
						.array(
							z.strictObject({
								reminder: z.iso.datetime({ offset: true }).optional(),
								relative_period: z.number().int().optional(),
								relative_to: z
									.enum(['due_date', 'start_date', 'end_date'])
									.optional(),
							}),
						)
						.min(0)
						.optional()
						.describe(
							'All reminders, each with a fixed time or relative to a date',
						),
					assignees: z
						.array(whole)
						.min(1)
						.optional()
						.describe(
							'Ids of the people to assign. They need access to the project',
						),
					bucket_id: whole
						.optional()
						.describe(
							'Bucket of a kanban view. Left out, it goes to the first one',
						),
				}),
			)
			.min(1)
			.max(100)
			.describe('The tasks, up to 100. If one is not valid, none is made'),
	}),
	'tasks.getByNumber': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		index: whole.describe('Number of the task in the project'),
		expand: z
			.array(
				z.enum([
					'subtasks',
					'buckets',
					'reactions',
					'comments',
					'comment_count',
					'is_unread',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each record'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'projectTeams.list': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
	}),
	'projectTeams.add': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		team_id: whole.describe('Team, from teams.list'),
		permission: z
			.literal([0, 1, 2])
			.describe('0 lets the team read, 1 read and write, 2 administer'),
	}),
	'projectTeams.setPermission': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		team: whole.describe('Id of the team, from teams.list'),
		permission: z
			.literal([0, 1, 2])
			.describe('0 lets the team read, 1 read and write, 2 administer'),
	}),
	'projectTeams.remove': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		team: whole.describe('Id of the team, from teams.list'),
		delete_webhooks: z
			.boolean()
			.optional()
			.describe(
				'false keeps the webhooks of people who lose access: they become yours, or are turned off. Left out, they are deleted',
			),
		revoke_link_shares: z
			.boolean()
			.optional()
			.describe(
				'true also deletes the public links those people made. Left out, the links keep working',
			),
	}),
	'projectUsers.list': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
	}),
	'projectUsers.add': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		username: z.string().min(1).describe('Username, from users.search'),
		permission: z
			.literal([0, 1, 2])
			.describe('0 lets the person read, 1 read and write, 2 administer'),
	}),
	'projects.searchUsers': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		q: z.string().min(1).optional().describe('Words to look for'),
	}),
	'projectUsers.setPermission': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		user: segment.describe('Username of the person'),
		permission: z
			.literal([0, 1, 2])
			.describe('0 lets the person read, 1 read and write, 2 administer'),
	}),
	'projectUsers.remove': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		user: segment.describe('Username of the person'),
		delete_webhooks: z
			.boolean()
			.optional()
			.describe(
				'false keeps the webhooks of people who lose access: they become yours, or are turned off. Left out, they are deleted',
			),
		revoke_link_shares: z
			.boolean()
			.optional()
			.describe(
				'true also deletes the public links those people made. Left out, the links keep working',
			),
	}),
	'views.list': z.strictObject({
		project: listed.describe('Id of the project, from projects.list'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
	}),
	'views.create': z
		.strictObject({
			project: whole.describe('Id of the project, from projects.list'),
			title: z.string().min(1).describe('Name'),
			filter: z
				.strictObject({
					filter: z
						.string()
						.optional()
						.describe(
							'Filter such as done = false && priority >= 3. Empty text takes it off',
						),
					s: z
						.string()
						.optional()
						.describe('Words to look for. Empty text takes them off'),
					sort_by: z
						.array(z.string().min(1))
						.min(0)
						.optional()
						.describe('Fields to sort by. An empty list takes them off'),
					order_by: z
						.array(z.enum(['asc', 'desc']))
						.min(0)
						.optional()
						.describe('asc or desc for each field of sort_by'),
					filter_include_nulls: z
						.boolean()
						.optional()
						.describe(
							'true also gives tasks that have no value in a field of the filter',
						),
					include_subprojects: z
						.boolean()
						.optional()
						.describe('true also gives the tasks of the projects below'),
				})
				.optional()
				.describe('What the view shows'),
			position: z
				.number()
				.optional()
				.describe('Place among the views. Lower goes first'),
			view_kind: z
				.enum(['list', 'gantt', 'table', 'kanban'])
				.describe('Kind of view'),
			bucket_configuration_mode: z
				.enum(['manual', 'filter', 'none'])
				.optional()
				.describe(
					'manual has buckets people move tasks between, filter makes a bucket of each filter, none has no buckets',
				),
			bucket_configuration: z
				.array(
					z.strictObject({
						title: z.string().min(1).describe('Name of the bucket'),
						filter: z
							.strictObject({
								filter: z
									.string()
									.optional()
									.describe(
										'Filter such as done = false && priority >= 3. Empty text takes it off',
									),
								s: z
									.string()
									.optional()
									.describe('Words to look for. Empty text takes them off'),
								sort_by: z
									.array(z.string().min(1))
									.min(0)
									.optional()
									.describe('Fields to sort by. An empty list takes them off'),
								order_by: z
									.array(z.enum(['asc', 'desc']))
									.min(0)
									.optional()
									.describe('asc or desc for each field of sort_by'),
								filter_include_nulls: z
									.boolean()
									.optional()
									.describe(
										'true also gives tasks that have no value in a field of the filter',
									),
								include_subprojects: z
									.boolean()
									.optional()
									.describe('true also gives the tasks of the projects below'),
							})
							.describe('Tasks in the bucket'),
					}),
				)
				.min(1)
				.optional()
				.describe('All buckets, for the mode filter'),
		})
		.refine(
			(value) =>
				(value.bucket_configuration_mode === 'filter') ===
				(value.bucket_configuration !== undefined),
			'Give bucket_configuration for the mode filter, and only then',
		),
	'views.get': z.strictObject({
		project: listed.describe('Id of the project, from projects.list'),
		view: listed.describe('Id of the view, from views.list'),
	}),
	'views.update': z
		.strictObject({
			project: whole.describe('Id of the project, from projects.list'),
			view: whole.describe('Id of the view, from views.list'),
			title: z.string().min(1).optional().describe('Name'),
			filter: z
				.strictObject({
					filter: z
						.string()
						.optional()
						.describe(
							'Filter such as done = false && priority >= 3. Empty text takes it off',
						),
					s: z
						.string()
						.optional()
						.describe('Words to look for. Empty text takes them off'),
					sort_by: z
						.array(z.string().min(1))
						.min(0)
						.optional()
						.describe('Fields to sort by. An empty list takes them off'),
					order_by: z
						.array(z.enum(['asc', 'desc']))
						.min(0)
						.optional()
						.describe('asc or desc for each field of sort_by'),
					filter_include_nulls: z
						.boolean()
						.optional()
						.describe(
							'true also gives tasks that have no value in a field of the filter',
						),
					include_subprojects: z
						.boolean()
						.optional()
						.describe('true also gives the tasks of the projects below'),
				})
				.optional()
				.describe('What the view shows'),
			position: z
				.number()
				.optional()
				.describe('Place among the views. Lower goes first'),
			default_bucket_id: z
				.union([z.literal(0), whole])
				.optional()
				.describe('Bucket new tasks go to, or 0 for the first one'),
			done_bucket_id: z
				.union([z.literal(0), whole])
				.optional()
				.describe(
					'Bucket for done tasks, or 0 for none. A task moved there is marked done',
				),
		})
		.refine(
			({ project: _0, view: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'views.setBuckets': z
		.strictObject({
			project: whole.describe('Id of the project, from projects.list'),
			view: whole.describe('Id of the view, from views.list'),
			bucket_configuration_mode: z
				.enum(['manual', 'filter', 'none'])
				.describe(
					'manual has buckets people move tasks between, filter makes a bucket of each filter, none has no buckets',
				),
			bucket_configuration: z
				.array(
					z.strictObject({
						title: z.string().min(1).describe('Name of the bucket'),
						filter: z
							.strictObject({
								filter: z
									.string()
									.optional()
									.describe(
										'Filter such as done = false && priority >= 3. Empty text takes it off',
									),
								s: z
									.string()
									.optional()
									.describe('Words to look for. Empty text takes them off'),
								sort_by: z
									.array(z.string().min(1))
									.min(0)
									.optional()
									.describe('Fields to sort by. An empty list takes them off'),
								order_by: z
									.array(z.enum(['asc', 'desc']))
									.min(0)
									.optional()
									.describe('asc or desc for each field of sort_by'),
								filter_include_nulls: z
									.boolean()
									.optional()
									.describe(
										'true also gives tasks that have no value in a field of the filter',
									),
								include_subprojects: z
									.boolean()
									.optional()
									.describe('true also gives the tasks of the projects below'),
							})
							.describe('Tasks in the bucket'),
					}),
				)
				.min(1)
				.optional()
				.describe('All buckets, for the mode filter'),
		})
		.refine(
			(value) =>
				(value.bucket_configuration_mode === 'filter') ===
				(value.bucket_configuration !== undefined),
			'Give bucket_configuration for the mode filter, and only then',
		),
	'views.delete': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		view: whole.describe('Id of the view, from views.list'),
	}),
	'buckets.list': z.strictObject({
		project: listed.describe('Id of the project, from projects.list'),
		view: listed.describe('Id of the view, from views.list'),
		expand: z
			.enum(['count'])
			.optional()
			.describe('More to give with each record'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
	}),
	'buckets.create': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		view: whole.describe('Id of the view, from views.list'),
		title: z.string().min(1).describe('Name'),
		limit: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Most tasks it may hold. 0 is no limit'),
		position: z
			.number()
			.optional()
			.describe('Place among the buckets. Lower goes first'),
	}),
	'buckets.listWithTasks': z.strictObject({
		project: listed.describe('Id of the project, from projects.list'),
		view: listed.describe('Id of the view, from views.list'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
		filter: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Filter such as done = false && due_date < now+7d. Combine with && and ||. Operators are =, !=, >, >=, <, <=, like, in and not in. Fields include done, priority, percentDone, due_date, start_date, end_date, assignees, labels, project and created',
			),
		filter_timezone: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Time zone for words such as now in the filter, such as Europe/Berlin',
			),
		filter_include_nulls: z
			.boolean()
			.optional()
			.describe(
				'true also gives tasks that have no value in a field of the filter',
			),
		include_subprojects: z
			.boolean()
			.optional()
			.describe('true also gives the tasks of the projects below this one'),
		sort_by: z
			.array(z.string())
			.optional()
			.describe('Fields to sort by, such as due_date or priority'),
		order_by: z
			.array(z.enum(['asc', 'desc']))
			.optional()
			.describe('asc or desc for each field of sort_by'),
		expand: z
			.array(
				z.enum([
					'subtasks',
					'buckets',
					'reactions',
					'comments',
					'comment_count',
					'is_unread',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each record'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'buckets.update': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		view: whole.describe('Id of the view, from views.list'),
		bucket: whole.describe('Id of the bucket, from buckets.list'),
		title: z.string().min(1).describe('Name'),
		limit: z
			.number()
			.int()
			.min(0)
			.describe('Most tasks it may hold. 0 is no limit'),
		position: z.number().describe('Place among the buckets, from buckets.list'),
	}),
	'buckets.delete': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		view: whole.describe('Id of the view, from views.list'),
		bucket: whole.describe('Id of the bucket, from buckets.list'),
	}),
	'tasks.placeInBucket': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		view: whole.describe('Id of the view, from views.list'),
		bucket: whole.describe('Id of the bucket, from buckets.list'),
		task_id: whole.describe('Task to move'),
	}),
	'tasks.listInView': z.strictObject({
		project: listed.describe('Id of the project, from projects.list'),
		view: listed.describe('Id of the view, from views.list'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
		filter: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Filter such as done = false && due_date < now+7d. Combine with && and ||. Operators are =, !=, >, >=, <, <=, like, in and not in. Fields include done, priority, percentDone, due_date, start_date, end_date, assignees, labels, project and created',
			),
		filter_timezone: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Time zone for words such as now in the filter, such as Europe/Berlin',
			),
		filter_include_nulls: z
			.boolean()
			.optional()
			.describe(
				'true also gives tasks that have no value in a field of the filter',
			),
		include_subprojects: z
			.boolean()
			.optional()
			.describe('true also gives the tasks of the projects below this one'),
		sort_by: z
			.array(z.string())
			.optional()
			.describe('Fields to sort by, such as due_date or priority'),
		order_by: z
			.array(z.enum(['asc', 'desc']))
			.optional()
			.describe('asc or desc for each field of sort_by'),
		expand: z
			.array(
				z.enum([
					'subtasks',
					'buckets',
					'reactions',
					'comments',
					'comment_count',
					'is_unread',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each record'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'webhooks.list': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
	}),
	'webhooks.create': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		target_url: z
			.url({ protocol: /^https$/ })
			.describe('Address that gets the events'),
		events: z
			.array(z.string().min(1))
			.min(1)
			.describe('Names from webhooks.listEvents'),
		secret: z
			.string()
			.regex(/^\S(.*\S)?$/)
			.optional()
			.describe(
				'Secret the events are signed with. Corsair needs it as webhook_signature and drops events that are not signed. It cannot be changed later',
			),
		basic_auth_user: z
			.string()
			.min(1)
			.optional()
			.describe('Username to sign in with at the address'),
		basic_auth_password: z
			.string()
			.min(1)
			.optional()
			.describe('Password to sign in with at the address'),
	}),
	'webhooks.setEvents': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		webhook: whole.describe('Id of the webhook, from webhooks.list'),
		events: z
			.array(z.string().min(1))
			.min(1)
			.describe(
				'All events it should get, by the names from webhooks.listEvents',
			),
	}),
	'webhooks.delete': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		webhook: whole.describe('Id of the webhook, from webhooks.list'),
	}),
	'webhooks.enable': z.strictObject({
		project: whole.describe('Id of the project, from projects.list'),
		webhook: whole.describe('Id of the webhook, from webhooks.list'),
	}),
	'tasks.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
		filter: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Filter such as done = false && due_date < now+7d. Combine with && and ||. Operators are =, !=, >, >=, <, <=, like, in and not in. Fields include done, priority, percentDone, due_date, start_date, end_date, assignees, labels, project and created',
			),
		filter_timezone: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Time zone for words such as now in the filter, such as Europe/Berlin',
			),
		filter_include_nulls: z
			.boolean()
			.optional()
			.describe(
				'true also gives tasks that have no value in a field of the filter',
			),
		include_subprojects: z
			.boolean()
			.optional()
			.describe('true also gives the tasks of the projects below this one'),
		sort_by: z
			.array(z.string())
			.optional()
			.describe('Fields to sort by, such as due_date or priority'),
		order_by: z
			.array(z.enum(['asc', 'desc']))
			.optional()
			.describe('asc or desc for each field of sort_by'),
		expand: z
			.array(
				z.enum([
					'subtasks',
					'buckets',
					'reactions',
					'comments',
					'comment_count',
					'is_unread',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each record'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'tasks.updateMany': z
		.strictObject({
			format: z
				.enum(['html', 'markdown'])
				.optional()
				.describe(
					'html or markdown, for the description or comment that is sent and given back. Left out, html',
				),
			task_ids: z.array(whole).min(1).max(250).describe('Tasks to change'),
			done: z
				.boolean()
				.optional()
				.describe(
					'true marks it done. A repeating task opens again with new dates',
				),
			due_date: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('Due date. null removes it'),
			start_date: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('Start. null removes it'),
			end_date: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('End. null removes it'),
			priority: z
				.number()
				.int()
				.min(0)
				.max(5)
				.optional()
				.describe('From 0 for none to 5 for do now'),
			percent_done: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe('Progress from 0 to 1'),
			hex_color: z
				.string()
				.regex(/^([0-9a-f]{6})?$/i)
				.optional()
				.describe(
					'Color as six hex digits without #, such as 1973ff. Empty text removes it',
				),
			is_favorite: z
				.boolean()
				.optional()
				.describe('true puts it in your favorites'),
			repeat_after: z
				.number()
				.int()
				.min(0)
				.max(315360000)
				.optional()
				.describe(
					'Seconds after which it repeats once done, at most ten years. 0 stops that',
				),
			repeat_mode: z
				.literal([0, 1, 2])
				.optional()
				.describe(
					'0 repeats from the last date by repeat_after, 1 repeats every month, 2 repeats from the day it was done',
				),
			reminders: z
				.array(
					z.strictObject({
						reminder: z.iso
							.datetime({ offset: true })
							.optional()
							.describe('When to remind, for a fixed time'),
						relative_period: z
							.number()
							.int()
							.optional()
							.describe(
								'Seconds from the date in relative_to. Negative is before it',
							),
						relative_to: z
							.enum(['due_date', 'start_date', 'end_date'])
							.optional()
							.describe('Date it counts from'),
					}),
				)
				.min(0)
				.optional()
				.describe(
					'All reminders, each with a fixed time or relative to a date. They replace the ones it has, and an empty list removes them',
				),
			add_labels: z.array(whole).min(1).optional().describe('Labels to put on'),
			remove_labels: z
				.array(whole)
				.min(1)
				.optional()
				.describe('Labels to take off'),
		})
		.refine(changes, 'Give at least one value to change'),
	'tasks.updateMatching': z
		.strictObject({
			format: z
				.enum(['html', 'markdown'])
				.optional()
				.describe(
					'html or markdown, for the description or comment that is sent and given back. Left out, html',
				),
			project_id: whole.describe('Project to look in'),
			project_view_id: whole.describe(
				'View of the project. Its own filter counts too',
			),
			filter: z
				.string()
				.regex(/\S/)
				.describe(
					'Which tasks to change, such as done = false && priority = 0',
				),
			s: z
				.string()
				.min(1)
				.optional()
				.describe('Words the tasks have to contain'),
			filter_include_nulls: z
				.boolean()
				.optional()
				.describe(
					'true also takes tasks that have no value in a field of the filter',
				),
			include_subprojects: z
				.boolean()
				.optional()
				.describe('true also takes the tasks of the projects below'),
			filter_timezone: z
				.string()
				.min(1)
				.optional()
				.describe('Time zone for words such as now in the filter'),
			done: z
				.boolean()
				.optional()
				.describe(
					'true marks it done. A repeating task opens again with new dates',
				),
			due_date: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('Due date. null removes it'),
			start_date: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('Start. null removes it'),
			end_date: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('End. null removes it'),
			priority: z
				.number()
				.int()
				.min(0)
				.max(5)
				.optional()
				.describe('From 0 for none to 5 for do now'),
			percent_done: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe('Progress from 0 to 1'),
			hex_color: z
				.string()
				.regex(/^([0-9a-f]{6})?$/i)
				.optional()
				.describe(
					'Color as six hex digits without #, such as 1973ff. Empty text removes it',
				),
			is_favorite: z
				.boolean()
				.optional()
				.describe('true puts it in your favorites'),
			repeat_after: z
				.number()
				.int()
				.min(0)
				.max(315360000)
				.optional()
				.describe(
					'Seconds after which it repeats once done, at most ten years. 0 stops that',
				),
			repeat_mode: z
				.literal([0, 1, 2])
				.optional()
				.describe(
					'0 repeats from the last date by repeat_after, 1 repeats every month, 2 repeats from the day it was done',
				),
			reminders: z
				.array(
					z.strictObject({
						reminder: z.iso
							.datetime({ offset: true })
							.optional()
							.describe('When to remind, for a fixed time'),
						relative_period: z
							.number()
							.int()
							.optional()
							.describe(
								'Seconds from the date in relative_to. Negative is before it',
							),
						relative_to: z
							.enum(['due_date', 'start_date', 'end_date'])
							.optional()
							.describe('Date it counts from'),
					}),
				)
				.min(0)
				.optional()
				.describe(
					'All reminders, each with a fixed time or relative to a date. They replace the ones it has, and an empty list removes them',
				),
			add_labels: z.array(whole).min(1).optional().describe('Labels to put on'),
			remove_labels: z
				.array(whole)
				.min(1)
				.optional()
				.describe('Labels to take off'),
		})
		.refine(changes, 'Give at least one value to change'),
	'tasks.moveMany': z.strictObject({
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for the description or comment that is sent and given back. Left out, html',
			),
		task_ids: z.array(whole).min(1).max(250).describe('Tasks to move'),
		project_id: whole.describe('Project they go to'),
		bucket_id: whole
			.optional()
			.describe(
				'Bucket of a kanban view there. The bucket for done tasks marks them done',
			),
	}),
	'tasks.listDeleted': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'tasks.emptyTrash': z.strictObject({
		include_others: z
			.boolean()
			.describe(
				'true also deletes what other people moved to the trash. false deletes only your own',
			),
	}),
	'tasks.countDeleted': z.strictObject({}),
	'tasks.get': z.strictObject({
		task: whole.describe('Id of the task'),
		expand: z
			.array(
				z.enum([
					'subtasks',
					'buckets',
					'reactions',
					'comments',
					'comment_count',
					'is_unread',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each record'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'tasks.update': z
		.strictObject({
			task: whole.describe('Id of the task'),
			format: z
				.enum(['html', 'markdown'])
				.optional()
				.describe(
					'html or markdown, for the description or comment that is sent and given back. Left out, html',
				),
			title: z.string().min(1).optional().describe('Title'),
			description: z
				.string()
				.optional()
				.describe('Description, as HTML unless format is markdown'),
			done: z
				.boolean()
				.optional()
				.describe(
					'true marks it done. A repeating task opens again with new dates',
				),
			due_date: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('Due date. null removes it'),
			start_date: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('Start. null removes it'),
			end_date: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('End. null removes it'),
			priority: z
				.number()
				.int()
				.min(0)
				.max(5)
				.optional()
				.describe('From 0 for none to 5 for do now'),
			percent_done: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe('Progress from 0 to 1'),
			hex_color: z
				.string()
				.regex(/^([0-9a-f]{6})?$/i)
				.optional()
				.describe(
					'Color as six hex digits without #, such as 1973ff. Empty text removes it',
				),
			is_favorite: z
				.boolean()
				.optional()
				.describe('true puts it in your favorites'),
			repeat_after: z
				.number()
				.int()
				.min(0)
				.max(315360000)
				.optional()
				.describe(
					'Seconds after which it repeats once done, at most ten years. 0 stops that',
				),
			repeat_mode: z
				.literal([0, 1, 2])
				.optional()
				.describe(
					'0 repeats from the last date by repeat_after, 1 repeats every month, 2 repeats from the day it was done',
				),
			reminders: z
				.array(
					z.strictObject({
						reminder: z.iso
							.datetime({ offset: true })
							.optional()
							.describe('When to remind, for a fixed time'),
						relative_period: z
							.number()
							.int()
							.optional()
							.describe(
								'Seconds from the date in relative_to. Negative is before it',
							),
						relative_to: z
							.enum(['due_date', 'start_date', 'end_date'])
							.optional()
							.describe('Date it counts from'),
					}),
				)
				.min(0)
				.optional()
				.describe(
					'All reminders, each with a fixed time or relative to a date. They replace the ones it has, and an empty list removes them',
				),
			cover_image_attachment_id: z
				.union([z.literal(0), whole])
				.optional()
				.describe('Attachment shown as the cover, or 0 for none'),
		})
		.refine(
			({ task: _0, format: _f, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'tasks.move': z.strictObject({
		task: whole.describe('Id of the task'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for the description or comment that is sent and given back. Left out, html',
			),
		project_id: whole.describe('Project it goes to'),
	}),
	'tasks.delete': z.strictObject({ task: whole.describe('Id of the task') }),
	'assignees.list': z.strictObject({
		task: whole.describe('Id of the task'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
	}),
	'assignees.add': z.strictObject({
		task: whole.describe('Id of the task'),
		user_id: whole.describe('Person to assign, from projects.searchUsers'),
	}),
	'assignees.replace': z.strictObject({
		task: whole.describe('Id of the task'),
		assignees: z
			.array(whole)
			.min(0)
			.describe(
				'Ids of everyone who should be assigned. An empty list takes everyone off',
			),
	}),
	'assignees.remove': z.strictObject({
		task: whole.describe('Id of the task'),
		user: whole.describe('Id of the person'),
	}),
	'attachments.list': z.strictObject({
		task: whole.describe('Id of the task'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
	}),
	'attachments.upload': z.strictObject({
		task: whole.describe('Id of the task'),
		file: FileInputSchema.describe('The file'),
	}),
	'attachments.download': z.strictObject({
		task: whole.describe('Id of the task'),
		attachment: whole.describe('Id of the file, from attachments.list'),
	}),
	'attachments.delete': z.strictObject({
		task: whole.describe('Id of the task'),
		attachment: whole.describe('Id of the file, from attachments.list'),
	}),
	'attachments.preview': z.strictObject({
		task: whole.describe('Id of the task'),
		attachment: whole.describe('Id of the file, from attachments.list'),
		size: z.enum(['sm', 'md', 'lg', 'xl']).describe('Width of the picture'),
	}),
	'comments.list': z.strictObject({
		task: whole.describe('Id of the task'),
		order_by: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc gives the oldest first, desc the newest'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
	}),
	'comments.create': z.strictObject({
		task: whole.describe('Id of the task'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for the description or comment that is sent and given back. Left out, html',
			),
		comment: z
			.string()
			.min(1)
			.describe('The comment, as HTML unless format is markdown'),
	}),
	'comments.get': z.strictObject({
		task: whole.describe('Id of the task'),
		commentid: whole.describe('Id of the comment, from comments.list'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'comments.update': z.strictObject({
		task: whole.describe('Id of the task'),
		commentid: whole.describe('Id of the comment, from comments.list'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for the description or comment that is sent and given back. Left out, html',
			),
		comment: z
			.string()
			.min(1)
			.describe('The whole new comment, as HTML unless format is markdown'),
	}),
	'comments.delete': z.strictObject({
		task: whole.describe('Id of the task'),
		commentid: whole.describe('Id of the comment, from comments.list'),
	}),
	'tasks.duplicate': z.strictObject({ task: whole.describe('Id of the task') }),
	'taskLabels.list': z.strictObject({
		task: whole.describe('Id of the task'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
	}),
	'taskLabels.add': z.strictObject({
		task: whole.describe('Id of the task'),
		label_id: whole.describe('Label, from labels.list'),
	}),
	'taskLabels.replace': z.strictObject({
		task: whole.describe('Id of the task'),
		labels: z
			.array(whole)
			.min(0)
			.describe(
				'Ids of all labels it should have. An empty list takes them all off',
			),
	}),
	'taskLabels.remove': z.strictObject({
		task: whole.describe('Id of the task'),
		label: whole.describe('Id of the label'),
	}),
	'tasks.deletePermanently': z.strictObject({
		task: whole.describe('Id of the task'),
	}),
	'tasks.setPosition': z.strictObject({
		task: whole.describe('Id of the task'),
		project_view_id: whole.describe('View it is sorted in, from views.list'),
		position: z
			.number()
			.describe(
				'Place in the view. To put it between two tasks, take the middle of their positions',
			),
	}),
	'tasks.markRead': z.strictObject({ task: whole.describe('Id of the task') }),
	'references.list': z.strictObject({
		task: whole.describe('Id of the task'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
	}),
	'references.set': z.strictObject({
		task: whole.describe('Id of the task'),
		url: z
			.url({ protocol: /^https?$/ })
			.describe('Address of the item. It tells the references of a task apart'),
		title: z.string().min(1).describe('Title to show'),
		provider: z
			.string()
			.min(1)
			.max(100)
			.optional()
			.describe('Where it lives, such as github'),
		kind: z
			.string()
			.min(1)
			.max(100)
			.optional()
			.describe('What it is there, such as pull_request'),
		mime_type: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe('Type, for a file'),
		status: z
			.strictObject({
				label: z.string().min(1).max(250).describe('State to show'),
				tone: z
					.enum(['neutral', 'info', 'success', 'warning', 'danger'])
					.optional()
					.describe('Color of the state'),
			})
			.optional()
			.describe('State of the item. Left out, none is shown'),
	}),
	'references.get': z.strictObject({
		task: whole.describe('Id of the task'),
		reference: whole.describe('Id of the linked item, from references.list'),
	}),
	'references.delete': z.strictObject({
		task: whole.describe('Id of the task'),
		reference: whole.describe('Id of the linked item, from references.list'),
	}),
	'relations.create': z.strictObject({
		task: whole.describe('Id of the task'),
		other_task_id: whole.describe('The other task'),
		relation_kind: z
			.enum([
				'subtask',
				'parenttask',
				'related',
				'duplicateof',
				'duplicates',
				'blocking',
				'blocked',
				'precedes',
				'follows',
				'copiedfrom',
				'copiedto',
			])
			.describe(
				'What the other task is to this one: subtask puts it under this one, blocking says this one blocks it',
			),
	}),
	'relations.delete': z.strictObject({
		task: whole.describe('Id of the task'),
		relationKind: z
			.enum([
				'subtask',
				'parenttask',
				'related',
				'duplicateof',
				'duplicates',
				'blocking',
				'blocked',
				'precedes',
				'follows',
				'copiedfrom',
				'copiedto',
			])
			.describe('Kind of the relation, seen from this task'),
		otherTask: whole.describe('Id of the other task'),
	}),
	'tasks.restore': z.strictObject({
		task: whole.describe('Id of the task'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'teams.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on one page. The server has its own limit, mostly 50'),
		q: z.string().min(1).optional().describe('Words to look for'),
		include_public: z
			.boolean()
			.optional()
			.describe(
				'true also gives public teams you are not in, where the server allows them',
			),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'teams.create': z.strictObject({
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for the description or comment that is sent and given back. Left out, html',
			),
		name: z.string().min(1).describe('Name'),
		description: z
			.string()
			.optional()
			.describe('Description, as HTML unless format is markdown'),
	}),
	'teams.get': z.strictObject({
		id: whole.describe('Id of the team, from teams.list'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for descriptions and comments in the reply. Left out, html',
			),
	}),
	'teams.update': z
		.strictObject({
			id: whole.describe('Id of the team, from teams.list'),
			format: z
				.enum(['html', 'markdown'])
				.optional()
				.describe(
					'html or markdown, for the description or comment that is sent and given back. Left out, html',
				),
			name: z.string().min(1).optional().describe('Name'),
			description: z
				.string()
				.optional()
				.describe('Description, as HTML unless format is markdown'),
		})
		.refine(
			({ id: _0, format: _f, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'teams.setPublic': z.strictObject({
		id: whole.describe('Id of the team, from teams.list'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html or markdown, for the description or comment that is sent and given back. Left out, html',
			),
		is_public: z
			.boolean()
			.describe(
				'true lets everyone on the server find the team when they share a project',
			),
	}),
	'teams.delete': z.strictObject({
		id: whole.describe('Id of the team, from teams.list'),
		delete_webhooks: z
			.boolean()
			.optional()
			.describe(
				'false keeps the webhooks of people who lose access: they become yours, or are turned off. Left out, they are deleted',
			),
		revoke_link_shares: z
			.boolean()
			.optional()
			.describe(
				'true also deletes the public links those people made. Left out, the links keep working',
			),
	}),
	'teams.addMember': z.strictObject({
		team: whole.describe('Id of the team, from teams.list'),
		username: z.string().min(1).describe('Username, from users.search'),
		admin: z.boolean().optional().describe('true lets them manage the team'),
	}),
	'teams.removeMember': z.strictObject({
		team: whole.describe('Id of the team, from teams.list'),
		user: segment.describe('Username of the person'),
		delete_webhooks: z
			.boolean()
			.optional()
			.describe(
				'false keeps the webhooks of people who lose access: they become yours, or are turned off. Left out, they are deleted',
			),
		revoke_link_shares: z
			.boolean()
			.optional()
			.describe(
				'true also deletes the public links those people made. Left out, the links keep working',
			),
	}),
	'teams.toggleMemberAdmin': z.strictObject({
		team: whole.describe('Id of the team, from teams.list'),
		user: segment.describe('Username of the person'),
	}),
	'user.getTokenPermissions': z.strictObject({}),
	'user.get': z.strictObject({}),
	'users.search': z.strictObject({
		q: z
			.string()
			.min(1)
			.optional()
			.describe('Username, or a name or email address'),
	}),
	'webhooks.listEvents': z.strictObject({}),
	'reactions.list': z.strictObject({
		entitykind: z.enum(['tasks', 'comments']).describe('What is reacted to'),
		entityid: whole.describe('Id of the task or comment'),
	}),
	'reactions.add': z.strictObject({
		entitykind: z.enum(['tasks', 'comments']).describe('What is reacted to'),
		entityid: whole.describe('Id of the task or comment'),
		value: z.string().min(1).max(20).describe('The reaction, such as an emoji'),
	}),
	'reactions.remove': z.strictObject({
		entitykind: z.enum(['tasks', 'comments']).describe('What is reacted to'),
		entityid: whole.describe('Id of the task or comment'),
		value: z.string().min(1).max(20).describe('The reaction to take back'),
	}),
};

export const vikunjaEndpointOutputSchemas = {
	'users.getAvatar': FileOutputSchema,
	'filters.create': z.looseObject({
		created: text.nullish(),
		description: text.nullish(),
		filters: taskCollectionReply.nullish(),
		id: id,
		is_favorite: flag.nullish(),
		owner: userReply.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
	}),
	'filters.get': z.looseObject({
		created: text.nullish(),
		description: text.nullish(),
		filters: taskCollectionReply.nullish(),
		id: id,
		is_favorite: flag.nullish(),
		max_permission: count.nullish(),
		owner: userReply.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
	}),
	'filters.update': z.looseObject({
		created: text.nullish(),
		description: text.nullish(),
		filters: taskCollectionReply.nullish(),
		id: id,
		is_favorite: flag.nullish(),
		owner: userReply.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
	}),
	'filters.delete': z.null(),
	'server.getInfo': vikunjaInfosReply,
	'labels.list': z.looseObject({
		items: z.array(labelWithTaskIdReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'labels.create': z.looseObject({
		created: text.nullish(),
		created_by: userReply.nullish(),
		description: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		title: text.nullish(),
		updated: text.nullish(),
	}),
	'labels.get': z.looseObject({
		created: text.nullish(),
		created_by: userReply.nullish(),
		description: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		max_permission: count.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
	}),
	'labels.update': z.looseObject({
		created: text.nullish(),
		created_by: userReply.nullish(),
		description: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		title: text.nullish(),
		updated: text.nullish(),
	}),
	'labels.delete': z.null(),
	'notifications.list': z.looseObject({
		items: z.array(databaseNotificationReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'notifications.markAllRead': z.looseObject({ message: text }),
	'notifications.deleteAll': z.null(),
	'notifications.setRead': z.looseObject({
		created: text.nullish(),
		id: id,
		name: text.nullish(),
		notification: open.nullish(),
		read: flag.nullish(),
		read_at: text.nullish(),
	}),
	'projects.list': z.looseObject({
		items: z.array(projectReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'projects.create': z.looseObject({
		background_blur_hash: text.nullish(),
		background_information: open.nullish(),
		created: text.nullish(),
		deleted_at: text.nullish(),
		deleted_by: userReply.nullish(),
		description: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		identifier: text.nullish(),
		is_archived: flag.nullish(),
		is_favorite: flag.nullish(),
		is_shared: flag.nullish(),
		max_permission: count.nullish(),
		owner: userReply.nullish(),
		parent_project_id: id.nullish(),
		position: count.nullish(),
		subscription: subscriptionReply.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
		views: z.array(projectViewReply).nullish(),
	}),
	'projects.listDeleted': z.looseObject({
		items: z.array(trashedProjectReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'projects.emptyTrash': z.null(),
	'projects.countDeleted': trashCountReply,
	'projects.get': z.looseObject({
		ask_before_access_loss: flag.nullish(),
		background_blur_hash: text.nullish(),
		background_information: open.nullish(),
		created: text.nullish(),
		delete_webhooks: flag.nullish(),
		deleted_at: text.nullish(),
		deleted_by: userReply.nullish(),
		description: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		identifier: text.nullish(),
		is_archived: flag.nullish(),
		is_favorite: flag.nullish(),
		is_shared: flag.nullish(),
		max_permission: count.nullish(),
		owner: userReply.nullish(),
		parent_project_id: id.nullish(),
		position: count.nullish(),
		revoke_link_shares: flag.nullish(),
		subscription: subscriptionReply.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
		views: z.array(projectViewReply).nullish(),
	}),
	'projects.update': z.looseObject({
		background_blur_hash: text.nullish(),
		background_information: open.nullish(),
		created: text.nullish(),
		deleted_at: text.nullish(),
		deleted_by: userReply.nullish(),
		description: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		identifier: text.nullish(),
		is_archived: flag.nullish(),
		is_favorite: flag.nullish(),
		is_shared: flag.nullish(),
		max_permission: count.nullish(),
		owner: userReply.nullish(),
		parent_project_id: id.nullish(),
		position: count.nullish(),
		subscription: subscriptionReply.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
		views: z.array(projectViewReply).nullish(),
	}),
	'projects.setArchived': z.looseObject({
		background_blur_hash: text.nullish(),
		background_information: open.nullish(),
		created: text.nullish(),
		deleted_at: text.nullish(),
		deleted_by: userReply.nullish(),
		description: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		identifier: text.nullish(),
		is_archived: flag.nullish(),
		is_favorite: flag.nullish(),
		is_shared: flag.nullish(),
		max_permission: count.nullish(),
		owner: userReply.nullish(),
		parent_project_id: id.nullish(),
		position: count.nullish(),
		subscription: subscriptionReply.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
		views: z.array(projectViewReply).nullish(),
	}),
	'projects.move': z.looseObject({
		background_blur_hash: text.nullish(),
		background_information: open.nullish(),
		created: text.nullish(),
		deleted_at: text.nullish(),
		deleted_by: userReply.nullish(),
		description: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		identifier: text.nullish(),
		is_archived: flag.nullish(),
		is_favorite: flag.nullish(),
		is_shared: flag.nullish(),
		max_permission: count.nullish(),
		owner: userReply.nullish(),
		parent_project_id: id.nullish(),
		position: count.nullish(),
		subscription: subscriptionReply.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
		views: z.array(projectViewReply).nullish(),
	}),
	'projects.delete': z.null(),
	'projects.countContents': projectCountReply,
	'projects.deletePermanently': z.null(),
	'projects.restore': z.looseObject({
		background_blur_hash: text.nullish(),
		background_information: open.nullish(),
		created: text.nullish(),
		deleted_at: text.nullish(),
		deleted_by: userReply.nullish(),
		description: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		identifier: text.nullish(),
		is_archived: flag.nullish(),
		is_favorite: flag.nullish(),
		is_shared: flag.nullish(),
		max_permission: count.nullish(),
		owner: userReply.nullish(),
		parent_project_id: id.nullish(),
		position: count.nullish(),
		subscription: subscriptionReply.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
		views: z.array(projectViewReply).nullish(),
	}),
	'projects.duplicate': projectDuplicateReply,
	'projects.duplicateWithAccess': projectDuplicateReply,
	'projects.getBackground': FileOutputSchema,
	'projects.removeBackground': z.looseObject({
		background_blur_hash: text.nullish(),
		background_information: open.nullish(),
		created: text.nullish(),
		deleted_at: text.nullish(),
		deleted_by: userReply.nullish(),
		description: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		identifier: text.nullish(),
		is_archived: flag.nullish(),
		is_favorite: flag.nullish(),
		is_shared: flag.nullish(),
		max_permission: count.nullish(),
		owner: userReply.nullish(),
		parent_project_id: id.nullish(),
		position: count.nullish(),
		subscription: subscriptionReply.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
		views: z.array(projectViewReply).nullish(),
	}),
	'projects.setBackground': z.looseObject({
		background_blur_hash: text.nullish(),
		background_information: open.nullish(),
		created: text.nullish(),
		deleted_at: text.nullish(),
		deleted_by: userReply.nullish(),
		description: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		identifier: text.nullish(),
		is_archived: flag.nullish(),
		is_favorite: flag.nullish(),
		is_shared: flag.nullish(),
		max_permission: count.nullish(),
		owner: userReply.nullish(),
		parent_project_id: id.nullish(),
		position: count.nullish(),
		subscription: subscriptionReply.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
		views: z.array(projectViewReply).nullish(),
	}),
	'shares.list': z.looseObject({
		items: z.array(linkSharingReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'shares.create': z.looseObject({
		created: text.nullish(),
		hash: text.nullish(),
		id: id,
		name: text.nullish(),
		password: text.nullish(),
		permission: count.nullish(),
		shared_by: userReply.nullish(),
		sharing_type: count.nullish(),
		updated: text.nullish(),
	}),
	'shares.get': z.looseObject({
		created: text.nullish(),
		hash: text.nullish(),
		id: id,
		max_permission: count.nullish(),
		name: text.nullish(),
		password: text.nullish(),
		permission: count.nullish(),
		shared_by: userReply.nullish(),
		sharing_type: count.nullish(),
		updated: text.nullish(),
	}),
	'shares.delete': z.null(),
	'tasks.listInProject': z.looseObject({
		items: z.array(taskReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'tasks.create': z.looseObject({
		assignees: z.array(userReply).nullish(),
		attachments: z.array(taskAttachmentReply).nullish(),
		bucket_id: id.nullish(),
		buckets: z.array(bucketReply).nullish(),
		comment_count: count.nullish(),
		comments: z.array(taskCommentReply).nullish(),
		cover_image_attachment_id: id.nullish(),
		created: text.nullish(),
		created_by: userReply.nullish(),
		deleted_at: text.nullish(),
		deleted_by: userReply.nullish(),
		description: text.nullish(),
		done: flag.nullish(),
		done_at: text.nullish(),
		due_date: text.nullish(),
		end_date: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		identifier: text.nullish(),
		index: count.nullish(),
		is_favorite: flag.nullish(),
		is_unread: flag.nullish(),
		labels: z.array(labelReply).nullish(),
		percent_done: count.nullish(),
		position: count.nullish(),
		positions: z.array(taskPositionReply).nullish(),
		priority: count.nullish(),
		project_id: id.nullish(),
		reactions: z.record(z.string(), z.array(userReply)).nullish(),
		related_tasks: z.record(z.string(), z.array(taskReply)).nullish(),
		reminders: z.array(taskReminderReply).nullish(),
		repeat_after: count.nullish(),
		repeat_mode: count.nullish(),
		start_date: text.nullish(),
		subscription: subscriptionReply.nullish(),
		time_entries_count: count.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
	}),
	'tasks.createMany': z.looseObject({ tasks: z.array(taskReply).nullable() }),
	'tasks.getByNumber': z.looseObject({
		assignees: z.array(userReply).nullish(),
		attachments: z.array(taskAttachmentReply).nullish(),
		bucket_id: id.nullish(),
		buckets: z.array(bucketReply).nullish(),
		comment_count: count.nullish(),
		comments: z.array(taskCommentReply).nullish(),
		cover_image_attachment_id: id.nullish(),
		created: text.nullish(),
		created_by: userReply.nullish(),
		deleted_at: text.nullish(),
		deleted_by: userReply.nullish(),
		description: text.nullish(),
		done: flag.nullish(),
		done_at: text.nullish(),
		due_date: text.nullish(),
		end_date: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		identifier: text.nullish(),
		index: count.nullish(),
		is_favorite: flag.nullish(),
		is_unread: flag.nullish(),
		labels: z.array(labelReply).nullish(),
		max_permission: count.nullish(),
		percent_done: count.nullish(),
		position: count.nullish(),
		positions: z.array(taskPositionReply).nullish(),
		priority: count.nullish(),
		project_id: id.nullish(),
		reactions: z.record(z.string(), z.array(userReply)).nullish(),
		related_tasks: z.record(z.string(), z.array(taskReply)).nullish(),
		reminders: z.array(taskReminderReply).nullish(),
		repeat_after: count.nullish(),
		repeat_mode: count.nullish(),
		start_date: text.nullish(),
		subscription: subscriptionReply.nullish(),
		time_entries_count: count.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
	}),
	'projectTeams.list': z.looseObject({
		items: z.array(teamWithPermissionReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'projectTeams.add': z.looseObject({
		created: text.nullish(),
		id: id,
		permission: count.nullish(),
		team_id: id.nullish(),
		updated: text.nullish(),
	}),
	'projectTeams.setPermission': z.looseObject({
		created: text.nullish(),
		id: id,
		permission: count.nullish(),
		team_id: id.nullish(),
		updated: text.nullish(),
	}),
	'projectTeams.remove': z.null(),
	'projectUsers.list': z.looseObject({
		items: z.array(userWithPermissionReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'projectUsers.add': z.looseObject({
		created: text.nullish(),
		id: id,
		permission: count.nullish(),
		updated: text.nullish(),
		username: text.nullish(),
	}),
	'projects.searchUsers': z.looseObject({
		items: z.array(userReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'projectUsers.setPermission': z.looseObject({
		created: text.nullish(),
		id: id,
		permission: count.nullish(),
		updated: text.nullish(),
		username: text.nullish(),
	}),
	'projectUsers.remove': z.null(),
	'views.list': z.looseObject({
		items: z.array(projectViewReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'views.create': z.looseObject({
		bucket_configuration: z
			.array(projectViewBucketConfigurationReply)
			.nullish(),
		bucket_configuration_mode: text.nullish(),
		created: text.nullish(),
		default_bucket_id: id.nullish(),
		done_bucket_id: id.nullish(),
		filter: taskCollectionReply.nullish(),
		id: id,
		position: count.nullish(),
		project_id: id.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
		view_kind: text.nullish(),
	}),
	'views.get': z.looseObject({
		bucket_configuration: z
			.array(projectViewBucketConfigurationReply)
			.nullish(),
		bucket_configuration_mode: text.nullish(),
		created: text.nullish(),
		default_bucket_id: id.nullish(),
		done_bucket_id: id.nullish(),
		filter: taskCollectionReply.nullish(),
		id: id,
		max_permission: count.nullish(),
		position: count.nullish(),
		project_id: id.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
		view_kind: text.nullish(),
	}),
	'views.update': z.looseObject({
		bucket_configuration: z
			.array(projectViewBucketConfigurationReply)
			.nullish(),
		bucket_configuration_mode: text.nullish(),
		created: text.nullish(),
		default_bucket_id: id.nullish(),
		done_bucket_id: id.nullish(),
		filter: taskCollectionReply.nullish(),
		id: id,
		position: count.nullish(),
		project_id: id.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
		view_kind: text.nullish(),
	}),
	'views.setBuckets': z.looseObject({
		bucket_configuration: z
			.array(projectViewBucketConfigurationReply)
			.nullish(),
		bucket_configuration_mode: text.nullish(),
		created: text.nullish(),
		default_bucket_id: id.nullish(),
		done_bucket_id: id.nullish(),
		filter: taskCollectionReply.nullish(),
		id: id,
		position: count.nullish(),
		project_id: id.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
		view_kind: text.nullish(),
	}),
	'views.delete': z.null(),
	'buckets.list': z.looseObject({
		items: z.array(bucketReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'buckets.create': z.looseObject({
		count: count.nullish(),
		created: text.nullish(),
		created_by: userReply.nullish(),
		id: id,
		limit: count.nullish(),
		position: count.nullish(),
		project_view_id: id.nullish(),
		tasks: z.array(taskReply).nullish(),
		title: text.nullish(),
		updated: text.nullish(),
	}),
	'buckets.listWithTasks': z.looseObject({
		items: z.array(bucketReply).nullable(),
		total: count.nullish(),
	}),
	'buckets.update': z.looseObject({
		count: count.nullish(),
		created: text.nullish(),
		created_by: userReply.nullish(),
		id: id,
		limit: count.nullish(),
		position: count.nullish(),
		project_view_id: id.nullish(),
		tasks: z.array(taskReply).nullish(),
		title: text.nullish(),
		updated: text.nullish(),
	}),
	'buckets.delete': z.null(),
	'tasks.placeInBucket': taskBucketReply,
	'tasks.listInView': z.looseObject({
		items: z.array(taskReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'webhooks.list': z.looseObject({
		items: z.array(webhookReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'webhooks.create': z.looseObject({
		basic_auth_password: text.nullish(),
		basic_auth_user: text.nullish(),
		created: text.nullish(),
		created_by: userReply.nullish(),
		events: z.array(text).nullish(),
		id: id,
		is_enabled: flag.nullish(),
		owner: userReply.nullish(),
		project_id: id.nullish(),
		secret: text.nullish(),
		target_url: text.nullish(),
		updated: text.nullish(),
		user_id: id.nullish(),
	}),
	'webhooks.setEvents': z.looseObject({
		basic_auth_password: text.nullish(),
		basic_auth_user: text.nullish(),
		created: text.nullish(),
		created_by: userReply.nullish(),
		events: z.array(text).nullish(),
		id: id,
		is_enabled: flag.nullish(),
		owner: userReply.nullish(),
		project_id: id.nullish(),
		secret: text.nullish(),
		target_url: text.nullish(),
		updated: text.nullish(),
		user_id: id.nullish(),
	}),
	'webhooks.delete': z.null(),
	'webhooks.enable': z.looseObject({
		basic_auth_password: text.nullish(),
		basic_auth_user: text.nullish(),
		created: text.nullish(),
		created_by: userReply.nullish(),
		events: z.array(text).nullish(),
		id: id,
		is_enabled: flag.nullish(),
		owner: userReply.nullish(),
		project_id: id.nullish(),
		secret: text.nullish(),
		target_url: text.nullish(),
		updated: text.nullish(),
		user_id: id.nullish(),
	}),
	'tasks.list': z.looseObject({
		items: z.array(taskReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'tasks.updateMany': bulkTaskReply,
	'tasks.updateMatching': bulkTaskReply,
	'tasks.moveMany': bulkTaskReply,
	'tasks.listDeleted': z.looseObject({
		items: z.array(trashedTaskReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'tasks.emptyTrash': z.null(),
	'tasks.countDeleted': trashCountReply,
	'tasks.get': z.looseObject({
		assignees: z.array(userReply).nullish(),
		attachments: z.array(taskAttachmentReply).nullish(),
		bucket_id: id.nullish(),
		buckets: z.array(bucketReply).nullish(),
		comment_count: count.nullish(),
		comments: z.array(taskCommentReply).nullish(),
		cover_image_attachment_id: id.nullish(),
		created: text.nullish(),
		created_by: userReply.nullish(),
		deleted_at: text.nullish(),
		deleted_by: userReply.nullish(),
		description: text.nullish(),
		done: flag.nullish(),
		done_at: text.nullish(),
		due_date: text.nullish(),
		end_date: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		identifier: text.nullish(),
		index: count.nullish(),
		is_favorite: flag.nullish(),
		is_unread: flag.nullish(),
		labels: z.array(labelReply).nullish(),
		max_permission: count.nullish(),
		percent_done: count.nullish(),
		position: count.nullish(),
		positions: z.array(taskPositionReply).nullish(),
		priority: count.nullish(),
		project_id: id.nullish(),
		reactions: z.record(z.string(), z.array(userReply)).nullish(),
		related_tasks: z.record(z.string(), z.array(taskReply)).nullish(),
		reminders: z.array(taskReminderReply).nullish(),
		repeat_after: count.nullish(),
		repeat_mode: count.nullish(),
		start_date: text.nullish(),
		subscription: subscriptionReply.nullish(),
		time_entries_count: count.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
	}),
	'tasks.update': z.looseObject({
		assignees: z.array(userReply).nullish(),
		attachments: z.array(taskAttachmentReply).nullish(),
		bucket_id: id.nullish(),
		buckets: z.array(bucketReply).nullish(),
		comment_count: count.nullish(),
		comments: z.array(taskCommentReply).nullish(),
		cover_image_attachment_id: id.nullish(),
		created: text.nullish(),
		created_by: userReply.nullish(),
		deleted_at: text.nullish(),
		deleted_by: userReply.nullish(),
		description: text.nullish(),
		done: flag.nullish(),
		done_at: text.nullish(),
		due_date: text.nullish(),
		end_date: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		identifier: text.nullish(),
		index: count.nullish(),
		is_favorite: flag.nullish(),
		is_unread: flag.nullish(),
		labels: z.array(labelReply).nullish(),
		percent_done: count.nullish(),
		position: count.nullish(),
		positions: z.array(taskPositionReply).nullish(),
		priority: count.nullish(),
		project_id: id.nullish(),
		reactions: z.record(z.string(), z.array(userReply)).nullish(),
		related_tasks: z.record(z.string(), z.array(taskReply)).nullish(),
		reminders: z.array(taskReminderReply).nullish(),
		repeat_after: count.nullish(),
		repeat_mode: count.nullish(),
		start_date: text.nullish(),
		subscription: subscriptionReply.nullish(),
		time_entries_count: count.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
	}),
	'tasks.move': z.looseObject({
		assignees: z.array(userReply).nullish(),
		attachments: z.array(taskAttachmentReply).nullish(),
		bucket_id: id.nullish(),
		buckets: z.array(bucketReply).nullish(),
		comment_count: count.nullish(),
		comments: z.array(taskCommentReply).nullish(),
		cover_image_attachment_id: id.nullish(),
		created: text.nullish(),
		created_by: userReply.nullish(),
		deleted_at: text.nullish(),
		deleted_by: userReply.nullish(),
		description: text.nullish(),
		done: flag.nullish(),
		done_at: text.nullish(),
		due_date: text.nullish(),
		end_date: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		identifier: text.nullish(),
		index: count.nullish(),
		is_favorite: flag.nullish(),
		is_unread: flag.nullish(),
		labels: z.array(labelReply).nullish(),
		percent_done: count.nullish(),
		position: count.nullish(),
		positions: z.array(taskPositionReply).nullish(),
		priority: count.nullish(),
		project_id: id.nullish(),
		reactions: z.record(z.string(), z.array(userReply)).nullish(),
		related_tasks: z.record(z.string(), z.array(taskReply)).nullish(),
		reminders: z.array(taskReminderReply).nullish(),
		repeat_after: count.nullish(),
		repeat_mode: count.nullish(),
		start_date: text.nullish(),
		subscription: subscriptionReply.nullish(),
		time_entries_count: count.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
	}),
	'tasks.delete': z.null(),
	'assignees.list': z.looseObject({
		items: z.array(userReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'assignees.add': taskAssgineeReply,
	'assignees.replace': z.looseObject({
		assignees: z.array(userReply).nullable(),
	}),
	'assignees.remove': z.null(),
	'attachments.list': z.looseObject({
		items: z.array(taskAttachmentReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'attachments.upload': attachmentUploadResultReply,
	'attachments.download': FileOutputSchema,
	'attachments.delete': z.null(),
	'attachments.preview': FileOutputSchema,
	'comments.list': z.looseObject({
		items: z.array(taskCommentReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'comments.create': z.looseObject({
		author: userReply.nullish(),
		comment: text.nullish(),
		created: text.nullish(),
		id: id,
		reactions: z.record(z.string(), z.array(userReply)).nullish(),
		updated: text.nullish(),
	}),
	'comments.get': z.looseObject({
		author: userReply.nullish(),
		comment: text.nullish(),
		created: text.nullish(),
		id: id,
		max_permission: count.nullish(),
		reactions: z.record(z.string(), z.array(userReply)).nullish(),
		updated: text.nullish(),
	}),
	'comments.update': z.looseObject({
		author: userReply.nullish(),
		comment: text.nullish(),
		created: text.nullish(),
		id: id,
		reactions: z.record(z.string(), z.array(userReply)).nullish(),
		updated: text.nullish(),
	}),
	'comments.delete': z.null(),
	'tasks.duplicate': z.looseObject({ duplicated_task: taskReply }),
	'taskLabels.list': z.looseObject({
		items: z.array(labelWithTaskIdReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'taskLabels.add': labelTaskReply,
	'taskLabels.replace': z.looseObject({
		labels: z.array(labelReply).nullable(),
	}),
	'taskLabels.remove': z.null(),
	'tasks.deletePermanently': z.null(),
	'tasks.setPosition': taskPositionReply,
	'tasks.markRead': z.looseObject({ message: text }),
	'references.list': z.looseObject({
		items: z.array(taskReferenceReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'references.set': z.looseObject({
		created: text.nullish(),
		created_by: userReply.nullish(),
		id: id,
		kind: text.nullish(),
		mime_type: text.nullish(),
		provider: text.nullish(),
		status: taskReferenceStatusReply.nullish(),
		task_id: id.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
		url: text.nullish(),
	}),
	'references.get': z.looseObject({
		created: text.nullish(),
		created_by: userReply.nullish(),
		id: id,
		kind: text.nullish(),
		max_permission: count.nullish(),
		mime_type: text.nullish(),
		provider: text.nullish(),
		status: taskReferenceStatusReply.nullish(),
		task_id: id.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
		url: text.nullish(),
	}),
	'references.delete': z.null(),
	'relations.create': taskRelationReply,
	'relations.delete': z.null(),
	'tasks.restore': z.looseObject({
		assignees: z.array(userReply).nullish(),
		attachments: z.array(taskAttachmentReply).nullish(),
		bucket_id: id.nullish(),
		buckets: z.array(bucketReply).nullish(),
		comment_count: count.nullish(),
		comments: z.array(taskCommentReply).nullish(),
		cover_image_attachment_id: id.nullish(),
		created: text.nullish(),
		created_by: userReply.nullish(),
		deleted_at: text.nullish(),
		deleted_by: userReply.nullish(),
		description: text.nullish(),
		done: flag.nullish(),
		done_at: text.nullish(),
		due_date: text.nullish(),
		end_date: text.nullish(),
		hex_color: text.nullish(),
		id: id,
		identifier: text.nullish(),
		index: count.nullish(),
		is_favorite: flag.nullish(),
		is_unread: flag.nullish(),
		labels: z.array(labelReply).nullish(),
		percent_done: count.nullish(),
		position: count.nullish(),
		positions: z.array(taskPositionReply).nullish(),
		priority: count.nullish(),
		project_id: id.nullish(),
		reactions: z.record(z.string(), z.array(userReply)).nullish(),
		related_tasks: z.record(z.string(), z.array(taskReply)).nullish(),
		reminders: z.array(taskReminderReply).nullish(),
		repeat_after: count.nullish(),
		repeat_mode: count.nullish(),
		start_date: text.nullish(),
		subscription: subscriptionReply.nullish(),
		time_entries_count: count.nullish(),
		title: text.nullish(),
		updated: text.nullish(),
	}),
	'teams.list': z.looseObject({
		items: z.array(teamReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'teams.create': z.looseObject({
		created: text.nullish(),
		created_by: userReply.nullish(),
		description: text.nullish(),
		external_id: text.nullish(),
		id: id,
		is_public: flag.nullish(),
		members: z.array(teamUserReply).nullish(),
		name: text.nullish(),
		updated: text.nullish(),
	}),
	'teams.get': z.looseObject({
		created: text.nullish(),
		created_by: userReply.nullish(),
		description: text.nullish(),
		external_id: text.nullish(),
		id: id,
		is_public: flag.nullish(),
		max_permission: count.nullish(),
		members: z.array(teamUserReply).nullish(),
		name: text.nullish(),
		updated: text.nullish(),
	}),
	'teams.update': z.looseObject({
		created: text.nullish(),
		created_by: userReply.nullish(),
		description: text.nullish(),
		external_id: text.nullish(),
		id: id,
		is_public: flag.nullish(),
		members: z.array(teamUserReply).nullish(),
		name: text.nullish(),
		updated: text.nullish(),
	}),
	'teams.setPublic': z.looseObject({
		created: text.nullish(),
		created_by: userReply.nullish(),
		description: text.nullish(),
		external_id: text.nullish(),
		id: id,
		is_public: flag.nullish(),
		members: z.array(teamUserReply).nullish(),
		name: text.nullish(),
		updated: text.nullish(),
	}),
	'teams.delete': z.null(),
	'teams.addMember': z.looseObject({
		admin: flag.nullish(),
		created: text.nullish(),
		id: id,
		username: text.nullish(),
	}),
	'teams.removeMember': z.null(),
	'teams.toggleMemberAdmin': z.looseObject({
		admin: flag.nullish(),
		created: text.nullish(),
		id: id,
		username: text.nullish(),
	}),
	'user.getTokenPermissions': tokenTestBodyBodyReply,
	'user.get': z.looseObject({
		auth_provider: text.nullish(),
		bot_owner: userReply.nullish(),
		bot_owner_id: id.nullish(),
		created: text.nullish(),
		deletion_scheduled_at: text.nullish(),
		email: text.nullish(),
		id: id,
		is_admin: flag.nullish(),
		is_local_user: flag.nullish(),
		name: text.nullish(),
		pending_email: text.nullish(),
		settings: userGeneralSettingsReply.nullish(),
		updated: text.nullish(),
		username: text.nullish(),
	}),
	'users.search': z.looseObject({
		items: z.array(userReply).nullable(),
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
	}),
	'webhooks.listEvents': z.array(text),
	'reactions.list': z.record(z.string(), z.array(userReply)),
	'reactions.add': reactionReply,
	'reactions.remove': z.null(),
};
