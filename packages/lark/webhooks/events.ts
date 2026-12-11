import { z } from 'zod';

// Generated from Lark's event reference pages (open.larksuite.com/document, "Event body" and
// "Event body example" of each event) by kits/plugin-gen/y6/lark/events_to_ts.py. Fields are optional
// and nullable and objects keep unknown keys: Lark adds fields, and a delivery that fails validation is
// retried. webhooks.test.ts parses each documented example with its schema.

export const LARK_EVENTS = {
	'approval.approval.updated_v4': {
		name: 'approvals.definitionUpdated',
		description:
			'Approval definition updates (`approval.approval.updated_v4`). This event is triggered when the "approval" definition is updated. * Dependent permissions: Access Approval',
		event: z
			.object({
				object: z
					.object({
						approval_id: z
							.string()
							.nullish()
							.describe('Approval definition ID'),
						approval_code: z
							.string()
							.nullish()
							.describe('Approval definition code'),
						version_id: z
							.string()
							.nullish()
							.describe('Approval definition version number'),
						widget_group_type: z
							.number()
							.nullish()
							.describe('The type of widgets; 0 means the widgets are unused'),
						FormDefinitionId: z
							.string()
							.nullish()
							.describe('Form definition ID'),
						process_obj: z
							.string()
							.nullish()
							.describe('Approval process design'),
						timestamp: z.string().nullish().describe('Time'),
						extra: z.string().nullish().describe('Extension field'),
					})
					.passthrough()
					.nullish()
					.describe('The approval definition as it is now.'),
			})
			.passthrough(),
	},
	'application.bot.menu_v6': {
		name: 'bot.menuClicked',
		description:
			'Bot Menu Event (`application.bot.menu_v6`). This event is triggered when the user clicks bot menu',
		event: z
			.object({
				operator: z
					.object({
						operator_name: z
							.string()
							.nullish()
							.describe(
								'Operator name Required field scopes: application:application.bot.operator_name:readonly',
							),
						operator_id: z
							.object({
								union_id: z.string().nullish().describe("User's union_id"),
								user_id: z
									.string()
									.nullish()
									.describe(
										"user's user id Required field scopes: contact:user.employee_id:readonly",
									),
								open_id: z.string().nullish().describe("User's open_id"),
							})
							.passthrough()
							.nullish()
							.describe('User ID'),
					})
					.passthrough()
					.nullish()
					.describe('Operator information'),
				event_key: z.string().nullish().describe('Unique ID of the menu event'),
				timestamp: z
					.string()
					.nullish()
					.describe('The timestamp of user click menu'),
			})
			.passthrough(),
	},
	'calendar.calendar.acl.created_v4': {
		name: 'calendars.aclCreated',
		description:
			'Create an ACL (`calendar.calendar.acl.created_v4`). This event will be triggered when access control is created on the subscribed calendar. Needs one of these scopes: `calendar:calendar`, `calendar:calendar.acl:read`, `calendar:calendar:readonly`.',
		event: z
			.object({
				acl_id: z
					.string()
					.nullish()
					.describe(
						'Access control ID. This ID is unique within a single calendar entity, but different calendar entities may have duplicate access control IDs.',
					),
				role: z
					.string()
					.nullish()
					.describe(
						'Access rights to the calendar. Values: `unknown`: Unknown access.; `free_busy_reader`: Guest. A guest can only view availability information.; `reader`: Subscriber.',
					),
				scope: z
					.object({
						type: z
							.string()
							.nullish()
							.describe(
								'The type of scope for authority. Values: `user`: User',
							),
						user_id: z
							.object({
								union_id: z.string().nullish().describe("User's union_id"),
								user_id: z
									.string()
									.nullish()
									.describe(
										"user's user id Required field scopes: contact:user.employee_id:readonly",
									),
								open_id: z.string().nullish().describe("User's open_id"),
							})
							.passthrough()
							.nullish()
							.describe('User ID'),
					})
					.passthrough()
					.nullish()
					.describe('Scope of authority.'),
				user_id_list: z
					.array(
						z
							.object({
								union_id: z.string().nullish().describe("User's union_id."),
								user_id: z.string().nullish().describe("User's user_id."),
								open_id: z.string().nullish().describe("User's open_id."),
							})
							.passthrough(),
					)
					.nullish()
					.describe('The list of users who need event push.'),
			})
			.passthrough(),
	},
	'calendar.calendar.acl.deleted_v4': {
		name: 'calendars.aclDeleted',
		description:
			'Remove an ACL (`calendar.calendar.acl.deleted_v4`). This event will be triggered when access control is removed from the subscribed calendar. Needs one of these scopes: `calendar:calendar`, `calendar:calendar.acl:read`, `calendar:calendar:readonly`.',
		event: z
			.object({
				acl_id: z
					.string()
					.nullish()
					.describe(
						'Access control ID. This ID is unique within a single calendar entity, but different calendar entities may have duplicate access control IDs.',
					),
				role: z
					.string()
					.nullish()
					.describe(
						'Access rights to the calendar. Values: `unknown`: Unknown access.; `free_busy_reader`: Guest. A guest can only view availability information.; `reader`: Subscriber.',
					),
				scope: z
					.object({
						type: z
							.string()
							.nullish()
							.describe(
								'The type of scope for authority. Values: `user`: User',
							),
						user_id: z
							.object({
								union_id: z.string().nullish().describe("User's union_id"),
								user_id: z
									.string()
									.nullish()
									.describe(
										"user's user id Required field scopes: contact:user.employee_id:readonly",
									),
								open_id: z.string().nullish().describe("User's open_id"),
							})
							.passthrough()
							.nullish()
							.describe('User ID'),
					})
					.passthrough()
					.nullish()
					.describe('Scope of authority.'),
				user_id_list: z
					.array(
						z
							.object({
								union_id: z.string().nullish().describe("User's union_id."),
								user_id: z.string().nullish().describe("User's user_id."),
								open_id: z.string().nullish().describe("User's open_id."),
							})
							.passthrough(),
					)
					.nullish()
					.describe('The list of users who need event push.'),
			})
			.passthrough(),
	},
	'calendar.calendar.changed_v4': {
		name: 'calendars.changed',
		description:
			"Calendar is changed (`calendar.calendar.changed_v4`). After the user subscribes to the calendar change event, if there is a calendar change in the user's calendar list, this event will be triggered. Needs one of these scopes: `calendar:calendar`, `calendar:calendar:read`, `calendar:calendar:readonly`.",
		event: z
			.object({
				user_id_list: z
					.array(
						z
							.object({
								union_id: z.string().nullish().describe("User's union_id."),
								user_id: z.string().nullish().describe("User's user_id."),
								open_id: z.string().nullish().describe("User's open_id."),
							})
							.passthrough(),
					)
					.nullish()
					.describe(
						'The list of users who need the events to be pushed. For an introduction to different user ids, see Overview of User Identity.',
					),
			})
			.passthrough(),
	},
	'calendar.calendar.event.changed_v4': {
		name: 'calendars.eventChanged',
		description:
			'Schedule is changed (`calendar.calendar.event.changed_v4`). After the user subscribes to the event change event, this event will be triggered when the event under the subscribed calendar changes. Needs one of these scopes: `calendar:calendar`, `calendar:calendar.event:read`, `calendar:calendar:readonly`.',
		event: z
			.object({
				calendar_id: z
					.string()
					.nullish()
					.describe('The calendar ID where the event is located.'),
				user_id_list: z
					.array(
						z
							.object({
								union_id: z.string().nullish().describe("User's union_id."),
								user_id: z.string().nullish().describe("User's user_id."),
								open_id: z.string().nullish().describe("User's open_id."),
							})
							.passthrough(),
					)
					.nullish()
					.describe(
						'List of users who need to push events. For an introduction to different user IDs, see User Identity Overview.',
					),
				calendar_event_id: z
					.string()
					.nullish()
					.describe(
						'The event ID that changed. Notice: This parameter is in the grayscale testing phase. If you need to use it, please consult your business contact or technical support.',
					),
				change_type: z
					.string()
					.nullish()
					.describe(
						'Event change type. Possible values are: - create: The event is created on the calendar. Creating a new event or being invited to the event as a participant all belong to the create type.',
					),
				rsvp_infos: z
					.array(
						z
							.object({
								from_user_id: z
									.object({
										union_id: z.string().nullish().describe("User's union_id"),
										user_id: z
											.string()
											.nullish()
											.describe(
												"user's user id Required field scopes: contact:user.employee_id:readonly",
											),
										open_id: z.string().nullish().describe("User's open_id"),
									})
									.passthrough()
									.nullish()
									.describe('User type The user ID of the participant.'),
								rsvp_status: z
									.string()
									.nullish()
									.describe(
										'RSVP operational status. Possible values are: - accept - decline - tentative',
									),
							})
							.passthrough(),
					)
					.nullish()
					.describe(
						"RSVP change details, that is, the schedule participant's reply status. Notice: - This parameter only contains change details for user type participants.",
					),
			})
			.passthrough(),
	},
	'im.chat.member.bot.added_v1': {
		name: 'chats.botAdded',
		description:
			'Bots added to a group (`im.chat.member.bot.added_v1`). This event is triggered when bots are added to a group chat by users. Needs one of these scopes: `im:chat`, `im:chat.members:bot_access`, `im:chat:readonly`.',
		event: z
			.object({
				chat_id: z
					.string()
					.nullish()
					.describe('Group ID. For details, refer to Group ID description.'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe("User's union_id"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"user's user id Required field scopes: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's open_id"),
					})
					.passthrough()
					.nullish()
					.describe('User ID'),
				external: z
					.boolean()
					.nullish()
					.describe('Whether it is an external group'),
				operator_tenant_key: z
					.string()
					.nullish()
					.describe(
						'Operator tenant key, which is the unique identifier of the tenant on Lark, which is used to exchange for the corresponding tenant_access_token, and can also be used as the unique identifier of the ten...',
					),
				name: z.string().nullish().describe('Group name'),
				i18n_names: z
					.object({
						zh_cn: z.string().nullish().describe('Chinese name'),
						en_us: z.string().nullish().describe('English name'),
						ja_jp: z.string().nullish().describe('Japanese name'),
					})
					.passthrough()
					.nullish()
					.describe('Internationalized name of the group'),
			})
			.passthrough(),
	},
	'im.chat.member.bot.deleted_v1': {
		name: 'chats.botRemoved',
		description:
			'Bots removed from a group (`im.chat.member.bot.deleted_v1`). This event is triggered when a bot is removed from a group chat. Needs one of these scopes: `im:chat`, `im:chat.members:bot_access`, `im:chat:readonly`.',
		event: z
			.object({
				chat_id: z
					.string()
					.nullish()
					.describe('Group ID. For details, refer to Group ID description.'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe("User's union_id"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"user's user id Required field scopes: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's open_id"),
					})
					.passthrough()
					.nullish()
					.describe('User ID'),
				external: z
					.boolean()
					.nullish()
					.describe('Whether it is an external group'),
				operator_tenant_key: z
					.string()
					.nullish()
					.describe("The operator's tenant key"),
				name: z.string().nullish().describe('Group name'),
				i18n_names: z
					.object({
						zh_cn: z.string().nullish().describe('Chinese name'),
						en_us: z.string().nullish().describe('English name'),
						ja_jp: z.string().nullish().describe('Japanese name'),
					})
					.passthrough()
					.nullish()
					.describe('Internationalized name of the group'),
			})
			.passthrough(),
	},
	'im.chat.disbanded_v1': {
		name: 'chats.disbanded',
		description:
			'Group disbanded (`im.chat.disbanded_v1`). This event is triggered when a group is disbanded. Needs one of these scopes: `im:chat`, `im:chat:read`, `im:chat:readonly`.',
		event: z
			.object({
				chat_id: z
					.string()
					.nullish()
					.describe('Group ID. For details, refer to Group ID description.'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe("User's union_id"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"user's user id Required field scopes: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's open_id"),
					})
					.passthrough()
					.nullish()
					.describe('Operator ID'),
				external: z
					.boolean()
					.nullish()
					.describe('Whether the disbanded group is an external group'),
				operator_tenant_key: z
					.string()
					.nullish()
					.describe(
						"The operator's tenant Key, which is the tenant's unique identifier on Lark, is used to exchange for the corresponding tenant_access_token, and can also be used as the tenant's unique identifier in the...",
					),
				name: z.string().nullish().describe('Group name'),
				i18n_names: z
					.object({
						zh_cn: z.string().nullish().describe('Chinese name'),
						en_us: z.string().nullish().describe('English name'),
						ja_jp: z.string().nullish().describe('Japanese name'),
					})
					.passthrough()
					.nullish()
					.describe('Internationalized name of the group'),
			})
			.passthrough(),
	},
	'im.chat.member.user.withdrawn_v1': {
		name: 'chats.invitationsWithdrawn',
		description:
			'Invitation revoked (`im.chat.member.user.withdrawn_v1`). This event is triggered when the addition of a user to a group is revoked. Needs one of these scopes: `im:chat`, `im:chat.members:read`, `im:chat:readonly`.',
		event: z
			.object({
				chat_id: z
					.string()
					.nullish()
					.describe('Group ID. For details, refer to Group ID description.'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe("User's union_id"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"user's user id Required field scopes: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's open_id"),
					})
					.passthrough()
					.nullish()
					.describe('User ID'),
				external: z
					.boolean()
					.nullish()
					.describe('Whether it is an external group'),
				operator_tenant_key: z
					.string()
					.nullish()
					.describe(
						'Operator tenant key, which is the unique identifier of the tenant on Lark, which is used to exchange for the corresponding tenant_access_token, and can also be used as the unique identifier of the ten...',
					),
				users: z
					.array(
						z
							.object({
								name: z.string().nullish().describe('User name'),
								tenant_key: z
									.string()
									.nullish()
									.describe(
										'Tenant Key, which is the unique identifier of the tenant on Lark, which is used to exchange for the corresponding tenant_access_token, and can also be used as the unique identifier of the tenant in th...',
									),
								user_id: z
									.object({
										union_id: z.string().nullish().describe("User's union_id"),
										user_id: z
											.string()
											.nullish()
											.describe(
												"user's user id Required field scopes: contact:user.employee_id:readonly",
											),
										open_id: z.string().nullish().describe("User's open_id"),
									})
									.passthrough()
									.nullish()
									.describe('User ID'),
							})
							.passthrough(),
					)
					.nullish()
					.describe('List of users whose addition to a group is revoked'),
				name: z.string().nullish().describe('Group name'),
				i18n_names: z
					.object({
						zh_cn: z.string().nullish().describe('Chinese name'),
						en_us: z.string().nullish().describe('English name'),
						ja_jp: z.string().nullish().describe('Japanese name'),
					})
					.passthrough()
					.nullish()
					.describe('Internationalized name of the group'),
			})
			.passthrough(),
	},
	'im.chat.member.user.added_v1': {
		name: 'chats.membersAdded',
		description:
			'Users join a group (`im.chat.member.user.added_v1`). This event is triggered when a new user joins a group (including topic group). Needs one of these scopes: `im:chat`, `im:chat.members:read`, `im:chat:readonly`.',
		event: z
			.object({
				chat_id: z
					.string()
					.nullish()
					.describe('Group ID. For details, refer to Group ID description.'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe("User's union_id"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"user's user id Required field scopes: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's open_id"),
					})
					.passthrough()
					.nullish()
					.describe('User ID'),
				external: z
					.boolean()
					.nullish()
					.describe('whether it is an external group'),
				operator_tenant_key: z
					.string()
					.nullish()
					.describe("The operator's tenant key"),
				users: z
					.array(
						z
							.object({
								name: z.string().nullish().describe('User name'),
								tenant_key: z
									.string()
									.nullish()
									.describe(
										'Tenant Key, which is the unique identifier of the tenant on Lark, which is used to exchange for the corresponding tenant_access_token, and can also be used as the unique identifier of the tenant in th...',
									),
								user_id: z
									.object({
										union_id: z.string().nullish().describe("User's union_id"),
										user_id: z
											.string()
											.nullish()
											.describe(
												"user's user id Required field scopes: contact:user.employee_id:readonly",
											),
										open_id: z.string().nullish().describe("User's open_id"),
									})
									.passthrough()
									.nullish()
									.describe('User ID'),
							})
							.passthrough(),
					)
					.nullish()
					.describe('List of users added to a group'),
				name: z.string().nullish().describe('Group name'),
				i18n_names: z
					.object({
						zh_cn: z.string().nullish().describe('Chinese name'),
						en_us: z.string().nullish().describe('English name'),
						ja_jp: z.string().nullish().describe('Japanese name'),
					})
					.passthrough()
					.nullish()
					.describe('Internationalized name of the group'),
			})
			.passthrough(),
	},
	'im.chat.member.user.deleted_v1': {
		name: 'chats.membersRemoved',
		description:
			'Users leave a group (`im.chat.member.user.deleted_v1`). The event is pushed when users leaves a group voluntarily or are removed from a group chat. Needs one of these scopes: `im:chat`, `im:chat.members:read`, `im:chat:readonly`.',
		event: z
			.object({
				chat_id: z
					.string()
					.nullish()
					.describe('Group ID. For details, refer to Group ID description.'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe("User's union_id"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"user's user id Required field scopes: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's open_id"),
					})
					.passthrough()
					.nullish()
					.describe('User ID'),
				external: z
					.boolean()
					.nullish()
					.describe('Whether it is an external group'),
				operator_tenant_key: z
					.string()
					.nullish()
					.describe(
						"The operator's tenant, which is the unique identifier of the tenant on Lark, which is used to exchange for the corresponding tenant_access_token, and can also be used as the unique identifier of the t...",
					),
				users: z
					.array(
						z
							.object({
								name: z.string().nullish().describe('User name'),
								tenant_key: z
									.string()
									.nullish()
									.describe(
										'Tenant Key, which is the unique identifier of the tenant on Lark, which is used to exchange for the corresponding tenant_access_token, and can also be used as the unique identifier of the tenant in th...',
									),
								user_id: z
									.object({
										union_id: z.string().nullish().describe("User's union_id"),
										user_id: z
											.string()
											.nullish()
											.describe(
												"user's user id Required field scopes: contact:user.employee_id:readonly",
											),
										open_id: z.string().nullish().describe("User's open_id"),
									})
									.passthrough()
									.nullish()
									.describe('User ID'),
							})
							.passthrough(),
					)
					.nullish()
					.describe('List of users removed from a group chat'),
				name: z.string().nullish().describe('Group name'),
				i18n_names: z
					.object({
						zh_cn: z.string().nullish().describe('Chinese name'),
						en_us: z.string().nullish().describe('English name'),
						ja_jp: z.string().nullish().describe('Japanese name'),
					})
					.passthrough()
					.nullish()
					.describe('Internationalized name of the group'),
			})
			.passthrough(),
	},
	'im.chat.updated_v1': {
		name: 'chats.updated',
		description:
			'Group configuration changed (`im.chat.updated_v1`). This event is triggered when the group configurations are modified, including: - The owner is transferred. - The basic information of the group is modified, such as the profile photo, name, description and international name of the group. Needs one of these scopes: `im:chat`, `im:chat:read`, `im:chat:readonly`.',
		event: z
			.object({
				chat_id: z
					.string()
					.nullish()
					.describe('Group ID. For details, refer to Group ID description.'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe("User's union_id"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"user's user id Required field scopes: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's open_id"),
					})
					.passthrough()
					.nullish()
					.describe('User ID'),
				external: z
					.boolean()
					.nullish()
					.describe('Whether it is an external group'),
				operator_tenant_key: z
					.string()
					.nullish()
					.describe("The operator's tenant key"),
				after_change: z
					.object({
						avatar: z.string().nullish().describe('Group profile photo'),
						name: z.string().nullish().describe('Group name'),
						description: z.string().nullish().describe('Group description'),
						i18n_names: z
							.object({
								zh_cn: z.string().nullish().describe('Chinese name'),
								en_us: z.string().nullish().describe('English name'),
								ja_jp: z.string().nullish().describe('Japanese name'),
							})
							.passthrough()
							.nullish()
							.describe('Internationalized name of the group'),
						add_member_permission: z
							.string()
							.nullish()
							.describe(
								'Permission scopes to add group members (all_members/only_owner/unknown)',
							),
						share_card_permission: z
							.string()
							.nullish()
							.describe('Group sharing scopes (allowed/not_allowed/unknown).'),
						at_all_permission: z
							.string()
							.nullish()
							.describe('@mention all scopes (all_members/only_owner/unknown)'),
						edit_permission: z
							.string()
							.nullish()
							.describe('Group edit scopes (all_members/only_owner/unknown)'),
						membership_approval: z
							.string()
							.nullish()
							.describe(
								'Group joining approval (no_approval_required/approval_required)',
							),
						join_message_visibility: z
							.string()
							.nullish()
							.describe(
								'Visibility of the messages on joining a group (only_owner/all_members/not_anyone)',
							),
						leave_message_visibility: z
							.string()
							.nullish()
							.describe(
								'Visibility of the messages on leaving a group (only_owner/all_members/not_anyone)',
							),
						moderation_permission: z
							.string()
							.nullish()
							.describe('Speech scopes (all_members/only_owner)'),
						owner_id: z
							.object({
								union_id: z.string().nullish().describe("User's union_id"),
								user_id: z
									.string()
									.nullish()
									.describe(
										"user's user id Required field scopes: contact:user.employee_id:readonly",
									),
								open_id: z.string().nullish().describe("User's open_id"),
							})
							.passthrough()
							.nullish()
							.describe('User ID'),
						restricted_mode_setting: z
							.object({
								status: z
									.boolean()
									.nullish()
									.describe('Whether the restricted mode is enabled'),
								screenshot_has_permission_setting: z
									.string()
									.nullish()
									.describe(
										'Whether to allow screenshots Values: `all_members`: All members allow screenshots; `not_anyone`: Not anyone allow screenshots',
									),
								download_has_permission_setting: z
									.string()
									.nullish()
									.describe(
										'Whether to allow downloading pictures, videos and files in messages Values: `all_members`: All members allow downloading pictures, videos and files in messages; `not_anyone`: Not anyone allow download...',
									),
								message_has_permission_setting: z
									.string()
									.nullish()
									.describe(
										'Whether to allow copying and forwarding of messages Values: `all_members`: All members allow copying and forwarding of messages; `not_anyone`: Not anyone allow copying and forwarding of messages',
									),
							})
							.passthrough()
							.nullish()
							.describe('Restricted mode setting'),
						group_message_type: z
							.string()
							.nullish()
							.describe('Group message type (chat/thread)'),
					})
					.passthrough()
					.nullish()
					.describe('Updated group information'),
				before_change: z
					.object({
						avatar: z.string().nullish().describe('Group profile photo'),
						name: z.string().nullish().describe('Group name'),
						description: z.string().nullish().describe('Group description'),
						i18n_names: z
							.object({
								zh_cn: z.string().nullish().describe('Chinese name'),
								en_us: z.string().nullish().describe('English name'),
								ja_jp: z.string().nullish().describe('Japanese name'),
							})
							.passthrough()
							.nullish()
							.describe('Internationalized name of the group'),
						add_member_permission: z
							.string()
							.nullish()
							.describe(
								'Permission scopes to add group members (all_members/only_owner/unknown)',
							),
						share_card_permission: z
							.string()
							.nullish()
							.describe('Group sharing scopes (allowed/not_allowed/unknown).'),
						at_all_permission: z
							.string()
							.nullish()
							.describe('@mention all scopes (all_members/only_owner/unknown)'),
						edit_permission: z
							.string()
							.nullish()
							.describe('Group edit scopes (all_members/only_owner/unknown)'),
						membership_approval: z
							.string()
							.nullish()
							.describe(
								'Group joining approval (no_approval_required/approval_required)',
							),
						join_message_visibility: z
							.string()
							.nullish()
							.describe(
								'Visibility of the messages on joining a group (only_owner/all_members/not_anyone)',
							),
						leave_message_visibility: z
							.string()
							.nullish()
							.describe(
								'Visibility of the messages on leaving a group (only_owner/all_members/not_anyone)',
							),
						moderation_permission: z
							.string()
							.nullish()
							.describe('Speech scopes (all_members/only_owner)'),
						owner_id: z
							.object({
								union_id: z.string().nullish().describe("User's union_id"),
								user_id: z
									.string()
									.nullish()
									.describe(
										"user's user id Required field scopes: contact:user.employee_id:readonly",
									),
								open_id: z.string().nullish().describe("User's open_id"),
							})
							.passthrough()
							.nullish()
							.describe('User ID'),
						restricted_mode_setting: z
							.object({
								status: z
									.boolean()
									.nullish()
									.describe('Whether the restricted mode is enabled'),
								screenshot_has_permission_setting: z
									.string()
									.nullish()
									.describe(
										'Whether to allow screenshots Values: `all_members`: All members allow screenshots; `not_anyone`: Not anyone allow screenshots',
									),
								download_has_permission_setting: z
									.string()
									.nullish()
									.describe(
										'Whether to allow downloading pictures, videos and files in messages Values: `all_members`: All members allow downloading pictures, videos and files in messages; `not_anyone`: Not anyone allow download...',
									),
								message_has_permission_setting: z
									.string()
									.nullish()
									.describe(
										'Whether to allow copying and forwarding of messages Values: `all_members`: All members allow copying and forwarding of messages; `not_anyone`: Not anyone allow copying and forwarding of messages',
									),
							})
							.passthrough()
							.nullish()
							.describe('Restricted mode setting'),
						group_message_type: z
							.string()
							.nullish()
							.describe('Group message type (chat/thread)'),
					})
					.passthrough()
					.nullish()
					.describe('Group information before update'),
				moderator_list: z
					.object({
						added_member_list: z
							.array(
								z
									.object({
										tenant_key: z.string().nullish().describe('Tenant key'),
										user_id: z
											.object({
												union_id: z
													.string()
													.nullish()
													.describe("User's union_id"),
												user_id: z
													.string()
													.nullish()
													.describe(
														"user's user id Required field scopes: contact:user.employee_id:readonly",
													),
												open_id: z
													.string()
													.nullish()
													.describe("User's open_id"),
											})
											.passthrough()
											.nullish()
											.describe('User ID'),
									})
									.passthrough(),
							)
							.nullish()
							.describe(
								'List of users who can speak after joining the group. The list must include the owner.',
							),
						removed_member_list: z
							.array(
								z
									.object({
										tenant_key: z.string().nullish().describe('Tenant key'),
										user_id: z
											.object({
												union_id: z
													.string()
													.nullish()
													.describe("User's union_id"),
												user_id: z
													.string()
													.nullish()
													.describe(
														"user's user id Required field scopes: contact:user.employee_id:readonly",
													),
												open_id: z
													.string()
													.nullish()
													.describe("User's open_id"),
											})
											.passthrough()
											.nullish()
											.describe('User ID'),
									})
									.passthrough(),
							)
							.nullish()
							.describe(
								'List of users who are removed from the list of users who can speak in the group',
							),
					})
					.passthrough()
					.nullish()
					.describe(
						'Information about changes in the list of members who can speak in the group',
					),
			})
			.passthrough(),
	},
	'contact.custom_attr_event.updated_v3': {
		name: 'contacts.customAttributesUpdated',
		description:
			'Member field change event (`contact.custom_attr_event.updated_v3`). Subscribe to member field changes through this event. Old_object Displays the original value of the updated field. Needs one of these scopes: `contact:contact:readonly_as_app`, `contact:contact:access_as_app`.',
		event: z
			.object({
				object: z
					.object({
						contact_field_key: z
							.array(z.string())
							.nullish()
							.describe('Address book field key value'),
						allow_open_query: z
							.boolean()
							.nullish()
							.describe('Whether the switch is on'),
					})
					.passthrough()
					.nullish()
					.describe('Changed information'),
				old_object: z
					.object({
						contact_field_key: z
							.array(z.string())
							.nullish()
							.describe('Address book field key value'),
						allow_open_query: z
							.boolean()
							.nullish()
							.describe('Whether the switch is on'),
					})
					.passthrough()
					.nullish()
					.describe('Information before Change'),
			})
			.passthrough(),
	},
	'contact.scope.updated_v3': {
		name: 'contacts.scopeUpdated',
		description:
			'Contact Scope Updated (`contact.scope.updated_v3`). This event is triggered when the range of contacts data that an app can access is changed. Apps subscribing to this event will receive the event. Needs one of these scopes: `contact:contact:readonly_as_app`, `contact:contact:access_as_app`.',
		event: z
			.object({
				added: z
					.object({
						departments: z
							.array(
								z
									.object({
										name: z
											.string()
											.nullish()
											.describe(
												'Department name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
											),
										i18n_name: z
											.object({
												zh_cn: z
													.string()
													.nullish()
													.describe("Department's Chinese name"),
												ja_jp: z
													.string()
													.nullish()
													.describe("Department's Japanese name"),
												en_us: z
													.string()
													.nullish()
													.describe("Department's English name"),
											})
											.passthrough()
											.nullish()
											.describe(
												'Internationalized department name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
											),
										parent_department_id: z
											.string()
											.nullish()
											.describe(
												'Parent department ID * This value is "0" for a root department. Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
											),
										department_id: z
											.string()
											.nullish()
											.describe(
												"Department's custom department ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly",
											),
										open_department_id: z
											.string()
											.nullish()
											.describe("Department's open_id"),
										leader_user_id: z
											.string()
											.nullish()
											.describe(
												"Department manager's user ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly",
											),
										chat_id: z
											.string()
											.nullish()
											.describe(
												'Department group ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
											),
										order: z
											.string()
											.nullish()
											.describe(
												'Department order, i.e. the order in which the department is displayed among the departments at the same level.',
											),
										unit_ids: z
											.array(z.string())
											.nullish()
											.describe(
												"List of the department unit's custom IDs. Only one custom ID is supported currently. Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly",
											),
										member_count: z
											.number()
											.nullish()
											.describe(
												'Number of users under the department Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
											),
										status: z
											.object({
												is_deleted: z
													.boolean()
													.nullish()
													.describe('Whether it is deleted'),
											})
											.passthrough()
											.nullish()
											.describe(
												'Department status Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
											),
										leaders: z
											.array(
												z
													.object({
														leaderType: z
															.number()
															.nullish()
															.describe(
																'department leaderType Values: `1`: main leader; `2`: deputy leader',
															),
														leaderID: z
															.string()
															.nullish()
															.describe(
																'leader id Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
															),
													})
													.passthrough(),
											)
											.nullish()
											.describe('department leader'),
									})
									.passthrough(),
							)
							.nullish()
							.describe('Department object'),
						users: z
							.array(
								z
									.object({
										union_id: z
											.string()
											.nullish()
											.describe(
												"User's union_id. For information about different IDs, see User-related IDs.",
											),
										user_id: z
											.string()
											.nullish()
											.describe(
												"Unique identifier of the user in the tenant, namely the user's user_id. For information of different IDs, refer to User-related IDs. Required field scopes: contact:user.employee_id:readonly",
											),
										open_id: z
											.string()
											.nullish()
											.describe(
												"User's open_id. For information about different IDs, see User-related IDs.",
											),
										name: z
											.string()
											.nullish()
											.describe(
												'User name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly',
											),
										en_name: z
											.string()
											.nullish()
											.describe(
												'English name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly',
											),
										nickname: z
											.string()
											.nullish()
											.describe(
												'Alias Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly',
											),
										email: z
											.string()
											.nullish()
											.describe(
												'Email Required field scopes: contact:user.email:readonly',
											),
										mobile: z
											.string()
											.nullish()
											.describe(
												'The mobile number cannot be repeated within the organization. Note that the area code must contain the plus sign +. Required field scopes: contact:user.phone:readonly',
											),
										gender: z
											.number()
											.nullish()
											.describe(
												'Gender Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.gender:readonly Values: `0`: Unknown; `1`: Male; `2`: Female',
											),
										avatar: z
											.object({
												avatar_72: z
													.string()
													.nullish()
													.describe('Link of profile photo in 72*72 px'),
												avatar_240: z
													.string()
													.nullish()
													.describe('Link of profile photo in 240*240 px'),
												avatar_640: z
													.string()
													.nullish()
													.describe('Link of profile photo in 640*640 px'),
												avatar_origin: z
													.string()
													.nullish()
													.describe('Link of the original profile photo'),
											})
											.passthrough()
											.nullish()
											.describe(
												"User's profile photo Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly",
											),
										status: z
											.object({
												is_frozen: z
													.boolean()
													.nullish()
													.describe('Whether the user is frozen.'),
												is_resigned: z
													.boolean()
													.nullish()
													.describe('Whether the user is terminated.'),
												is_activated: z
													.boolean()
													.nullish()
													.describe('Whether the user is activated.'),
												is_exited: z
													.boolean()
													.nullish()
													.describe(
														"Whether the user is voluntary. The user's status will be automatically changed to terminated after the user has left for a specific time of period.",
													),
												is_unjoin: z
													.boolean()
													.nullish()
													.describe(
														'Whether the user has not joined. The user must confirm in person to join the team.',
													),
											})
											.passthrough()
											.nullish()
											.describe(
												'User status Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										leader_user_id: z
											.string()
											.nullish()
											.describe(
												"User ID of the user's direct manager. The ID value matches the user_id_type in the query parameter. For information about different IDs, see User-related IDs.",
											),
										city: z
											.string()
											.nullish()
											.describe(
												'City Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										country: z
											.string()
											.nullish()
											.describe(
												'Country or region code. Refer to the list of country/region codes for details. Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										work_station: z
											.string()
											.nullish()
											.describe(
												'Seat ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										join_time: z
											.number()
											.nullish()
											.describe(
												'Date of employment Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										employee_no: z
											.string()
											.nullish()
											.describe(
												'Employee ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										employee_type: z
											.number()
											.nullish()
											.describe(
												'Employee type. Optional values are: - `1`: Regular - `2`: Intern - `3`: Outsourcing - `4`: Contractor - `5`: Consultant The int value of the custom employee type can also be read, and the name of the...',
											),
										custom_attrs: z
											.array(
												z
													.object({
														type: z
															.string()
															.nullish()
															.describe(
																'Custom field type - `TEXT`: Text - `HREF`: Webpage - `ENUMERATION`: Enumeration - `PICTURE_ENUM`: Image - `GENERIC_USER`: User FAQs about custom fields',
															),
														id: z
															.string()
															.nullish()
															.describe('Custom field ID'),
														value: z
															.object({
																text: z
																	.string()
																	.nullish()
																	.describe(
																		'When the field type is `TEXT`, this parameter defines the field value and is required; when the field type is `HREF`, this parameter defines the webpage title and is required.',
																	),
																url: z
																	.string()
																	.nullish()
																	.describe(
																		'When the field type is HREF, this parameter defines the default URL.',
																	),
																pc_url: z
																	.string()
																	.nullish()
																	.describe(
																		'When the field type is HREF, this parameter defines URL on the PC.',
																	),
																option_id: z
																	.string()
																	.nullish()
																	.describe(
																		'When the field type is ENUMERATION or PICTURE_ENUM, this parameter defines the option value.',
																	),
																option_value: z
																	.string()
																	.nullish()
																	.describe('Option value'),
																name: z.string().nullish().describe('Name'),
																picture_url: z
																	.string()
																	.nullish()
																	.describe('Image link'),
																generic_user: z
																	.object({
																		id: z
																			.string()
																			.nullish()
																			.describe("User's user_id"),
																		type: z
																			.number()
																			.nullish()
																			.describe('User type 1: User'),
																	})
																	.passthrough()
																	.nullish()
																	.describe(
																		'When the field type is GENERIC_USER, this parameter defines the user referenced.',
																	),
															})
															.passthrough()
															.nullish()
															.describe('Custom field value'),
													})
													.passthrough(),
											)
											.nullish()
											.describe(
												'Custom field. Make sure your company administrator has enabled "Allow to invoke by Open Platform\'s Contacts API" in Admin > Organization > Member Profile > Custom Fields > Global Settings; otherwise,...',
											),
										enterprise_email: z
											.string()
											.nullish()
											.describe(
												'Business email. Make sure that Lark Business Mail has been enabled in Admin. Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										job_title: z
											.string()
											.nullish()
											.describe(
												'Job title Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										is_frozen: z
											.boolean()
											.nullish()
											.describe('Whether to freeze the user'),
										geo: z
											.string()
											.nullish()
											.describe(
												'geo Required field scopes: contact:user.user_geo',
											),
									})
									.passthrough(),
							)
							.nullish()
							.describe('User'),
						user_groups: z
							.array(
								z
									.object({
										user_group_id: z
											.string()
											.nullish()
											.describe('Custom ID of the user group'),
										name: z.string().nullish().describe('User group name'),
										type: z
											.number()
											.nullish()
											.describe(
												'User group type Values: `1`: Common user group; `2`: Dynamic group',
											),
										member_count: z
											.number()
											.nullish()
											.describe('Number of members'),
										status: z
											.number()
											.nullish()
											.describe(
												'User group status Values: `0`: Unknown; `1`: Calculation completed; `2`: Calculating; `3`: Calculation failed',
											),
									})
									.passthrough(),
							)
							.nullish()
							.describe('User group object'),
					})
					.passthrough()
					.nullish()
					.describe('Object added when the contact scope is changed'),
				removed: z
					.object({
						departments: z
							.array(
								z
									.object({
										name: z
											.string()
											.nullish()
											.describe(
												'Department name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
											),
										i18n_name: z
											.object({
												zh_cn: z
													.string()
													.nullish()
													.describe("Department's Chinese name"),
												ja_jp: z
													.string()
													.nullish()
													.describe("Department's Japanese name"),
												en_us: z
													.string()
													.nullish()
													.describe("Department's English name"),
											})
											.passthrough()
											.nullish()
											.describe(
												'Internationalized department name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
											),
										parent_department_id: z
											.string()
											.nullish()
											.describe(
												'Parent department ID * This value is "0" for a root department. Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
											),
										department_id: z
											.string()
											.nullish()
											.describe(
												"Department's custom department ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly",
											),
										open_department_id: z
											.string()
											.nullish()
											.describe("Department's open_id"),
										leader_user_id: z
											.string()
											.nullish()
											.describe(
												"Department manager's user ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly",
											),
										chat_id: z
											.string()
											.nullish()
											.describe(
												'Department group ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
											),
										order: z
											.string()
											.nullish()
											.describe(
												'Department order, i.e. the order in which the department is displayed among the departments at the same level.',
											),
										unit_ids: z
											.array(z.string())
											.nullish()
											.describe(
												"List of the department unit's custom IDs. Only one custom ID is supported currently. Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly",
											),
										member_count: z
											.number()
											.nullish()
											.describe(
												'Number of users under the department Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
											),
										status: z
											.object({
												is_deleted: z
													.boolean()
													.nullish()
													.describe('Whether it is deleted'),
											})
											.passthrough()
											.nullish()
											.describe(
												'Department status Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
											),
										leaders: z
											.array(
												z
													.object({
														leaderType: z
															.number()
															.nullish()
															.describe(
																'department leaderType Values: `1`: main leader; `2`: deputy leader',
															),
														leaderID: z
															.string()
															.nullish()
															.describe(
																'leader id Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
															),
													})
													.passthrough(),
											)
											.nullish()
											.describe('department leader'),
									})
									.passthrough(),
							)
							.nullish()
							.describe('Department object'),
						users: z
							.array(
								z
									.object({
										union_id: z
											.string()
											.nullish()
											.describe(
												"User's union_id. For information about different IDs, see User-related IDs.",
											),
										user_id: z
											.string()
											.nullish()
											.describe(
												"Unique identifier of the user in the tenant, namely the user's user_id. For information of different IDs, refer to User-related IDs. Required field scopes: contact:user.employee_id:readonly",
											),
										open_id: z
											.string()
											.nullish()
											.describe(
												"User's open_id. For information about different IDs, see User-related IDs.",
											),
										name: z
											.string()
											.nullish()
											.describe(
												'User name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly',
											),
										en_name: z
											.string()
											.nullish()
											.describe(
												'English name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly',
											),
										nickname: z
											.string()
											.nullish()
											.describe(
												'Alias Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly',
											),
										email: z
											.string()
											.nullish()
											.describe(
												'Email Required field scopes: contact:user.email:readonly',
											),
										mobile: z
											.string()
											.nullish()
											.describe(
												'The mobile number cannot be repeated within the organization. Note that the area code must contain the plus sign +. Required field scopes: contact:user.phone:readonly',
											),
										gender: z
											.number()
											.nullish()
											.describe(
												'Gender Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.gender:readonly Values: `0`: Unknown; `1`: Male; `2`: Female',
											),
										avatar: z
											.object({
												avatar_72: z
													.string()
													.nullish()
													.describe('Link of profile photo in 72*72 px'),
												avatar_240: z
													.string()
													.nullish()
													.describe('Link of profile photo in 240*240 px'),
												avatar_640: z
													.string()
													.nullish()
													.describe('Link of profile photo in 640*640 px'),
												avatar_origin: z
													.string()
													.nullish()
													.describe('Link of the original profile photo'),
											})
											.passthrough()
											.nullish()
											.describe(
												"User's profile photo Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly",
											),
										status: z
											.object({
												is_frozen: z
													.boolean()
													.nullish()
													.describe('Whether the user is frozen.'),
												is_resigned: z
													.boolean()
													.nullish()
													.describe('Whether the user is terminated.'),
												is_activated: z
													.boolean()
													.nullish()
													.describe('Whether the user is activated.'),
												is_exited: z
													.boolean()
													.nullish()
													.describe(
														"Whether the user is voluntary. The user's status will be automatically changed to terminated after the user has left for a specific time of period.",
													),
												is_unjoin: z
													.boolean()
													.nullish()
													.describe(
														'Whether the user has not joined. The user must confirm in person to join the team.',
													),
											})
											.passthrough()
											.nullish()
											.describe(
												'User status Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										leader_user_id: z
											.string()
											.nullish()
											.describe(
												"User ID of the user's direct manager. The ID value matches the user_id_type in the query parameter. For information about different IDs, see User-related IDs.",
											),
										city: z
											.string()
											.nullish()
											.describe(
												'City Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										country: z
											.string()
											.nullish()
											.describe(
												'Country or region code. Refer to the list of country/region codes for details. Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										work_station: z
											.string()
											.nullish()
											.describe(
												'Seat ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										join_time: z
											.number()
											.nullish()
											.describe(
												'Date of employment Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										employee_no: z
											.string()
											.nullish()
											.describe(
												'Employee ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										employee_type: z
											.number()
											.nullish()
											.describe(
												'Employee type. Optional values are: - `1`: Regular - `2`: Intern - `3`: Outsourcing - `4`: Contractor - `5`: Consultant The int value of the custom employee type can also be read, and the name of the...',
											),
										custom_attrs: z
											.array(
												z
													.object({
														type: z
															.string()
															.nullish()
															.describe(
																'Custom field type - `TEXT`: Text - `HREF`: Webpage - `ENUMERATION`: Enumeration - `PICTURE_ENUM`: Image - `GENERIC_USER`: User FAQs about custom fields',
															),
														id: z
															.string()
															.nullish()
															.describe('Custom field ID'),
														value: z
															.object({
																text: z
																	.string()
																	.nullish()
																	.describe(
																		'When the field type is `TEXT`, this parameter defines the field value and is required; when the field type is `HREF`, this parameter defines the webpage title and is required.',
																	),
																url: z
																	.string()
																	.nullish()
																	.describe(
																		'When the field type is HREF, this parameter defines the default URL.',
																	),
																pc_url: z
																	.string()
																	.nullish()
																	.describe(
																		'When the field type is HREF, this parameter defines URL on the PC.',
																	),
																option_id: z
																	.string()
																	.nullish()
																	.describe(
																		'When the field type is ENUMERATION or PICTURE_ENUM, this parameter defines the option value.',
																	),
																option_value: z
																	.string()
																	.nullish()
																	.describe('Option value'),
																name: z.string().nullish().describe('Name'),
																picture_url: z
																	.string()
																	.nullish()
																	.describe('Image link'),
																generic_user: z
																	.object({
																		id: z
																			.string()
																			.nullish()
																			.describe("User's user_id"),
																		type: z
																			.number()
																			.nullish()
																			.describe('User type 1: User'),
																	})
																	.passthrough()
																	.nullish()
																	.describe(
																		'When the field type is GENERIC_USER, this parameter defines the user referenced.',
																	),
															})
															.passthrough()
															.nullish()
															.describe('Custom field value'),
													})
													.passthrough(),
											)
											.nullish()
											.describe(
												'Custom field. Make sure your company administrator has enabled "Allow to invoke by Open Platform\'s Contacts API" in Admin > Organization > Member Profile > Custom Fields > Global Settings; otherwise,...',
											),
										enterprise_email: z
											.string()
											.nullish()
											.describe(
												'Business email. Make sure that Lark Business Mail has been enabled in Admin. Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										job_title: z
											.string()
											.nullish()
											.describe(
												'Job title Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly',
											),
										is_frozen: z
											.boolean()
											.nullish()
											.describe('Whether to freeze the user'),
										geo: z
											.string()
											.nullish()
											.describe(
												'geo Required field scopes: contact:user.user_geo',
											),
									})
									.passthrough(),
							)
							.nullish()
							.describe('User'),
						user_groups: z
							.array(
								z
									.object({
										user_group_id: z
											.string()
											.nullish()
											.describe('Custom ID of the user group'),
										name: z.string().nullish().describe('User group name'),
										type: z
											.number()
											.nullish()
											.describe(
												'User group type Values: `1`: Common user group; `2`: Dynamic group',
											),
										member_count: z
											.number()
											.nullish()
											.describe('Number of members'),
										status: z
											.number()
											.nullish()
											.describe(
												'User group status Values: `0`: Unknown; `1`: Calculation completed; `2`: Calculating; `3`: Calculation failed',
											),
									})
									.passthrough(),
							)
							.nullish()
							.describe('User group object'),
					})
					.passthrough()
					.nullish()
					.describe(
						'Object removed when the range of contacts data that an app can access is changed',
					),
			})
			.passthrough(),
	},
	'contact.department.created_v3': {
		name: 'departments.created',
		description:
			'Department Created (`contact.department.created_v3`). This event is sent to the subscribing app when a department is created in contacts. Needs one of these scopes: `contact:contact:readonly_as_app`, `contact:contact:access_as_app`.',
		event: z
			.object({
				object: z
					.object({
						name: z
							.string()
							.nullish()
							.describe(
								'Department name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
							),
						parent_department_id: z
							.string()
							.nullish()
							.describe(
								'Parent department ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
							),
						department_id: z
							.string()
							.nullish()
							.describe(
								"Department's custom department ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly",
							),
						open_department_id: z
							.string()
							.nullish()
							.describe("Department's open_id"),
						leader_user_id: z
							.string()
							.nullish()
							.describe(
								"Department manager's user ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly",
							),
						chat_id: z
							.string()
							.nullish()
							.describe(
								'Department group ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
							),
						order: z
							.number()
							.nullish()
							.describe(
								'Department order Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
							),
						status: z
							.object({
								is_deleted: z
									.boolean()
									.nullish()
									.describe('Whether it is deleted'),
							})
							.passthrough()
							.nullish()
							.describe(
								'Department status Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
							),
						leaders: z
							.array(
								z
									.object({
										leaderType: z
											.number()
											.nullish()
											.describe(
												'department leaderType Values: `1`: main leader; `2`: deputy leader',
											),
										leaderID: z
											.string()
											.nullish()
											.describe(
												'leader id Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
											),
									})
									.passthrough(),
							)
							.nullish()
							.describe('Head of department'),
					})
					.passthrough()
					.nullish()
					.describe('Department information'),
			})
			.passthrough(),
	},
	'contact.department.deleted_v3': {
		name: 'departments.deleted',
		description:
			'Department Deleted (`contact.department.deleted_v3`). You can obtain the information of the deleted department by subscribing to this event. Needs one of these scopes: `contact:contact:readonly_as_app`, `contact:contact:access_as_app`.',
		event: z
			.object({
				object: z
					.object({
						name: z
							.string()
							.nullish()
							.describe(
								'Department name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
							),
						parent_department_id: z
							.string()
							.nullish()
							.describe(
								'Parent department ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
							),
						department_id: z
							.string()
							.nullish()
							.describe(
								"Department's custom department ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly",
							),
						open_department_id: z
							.string()
							.nullish()
							.describe("Department's open_id"),
						leader_user_id: z
							.string()
							.nullish()
							.describe(
								"Department manager's user ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly",
							),
						chat_id: z
							.string()
							.nullish()
							.describe(
								'Department group ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
							),
						order: z
							.number()
							.nullish()
							.describe(
								'Department order Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
							),
						status: z
							.object({
								is_deleted: z
									.boolean()
									.nullish()
									.describe('Whether it is deleted'),
							})
							.passthrough()
							.nullish()
							.describe(
								'Department status Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
							),
						leaders: z
							.array(
								z
									.object({
										leaderType: z
											.number()
											.nullish()
											.describe(
												'department leaderType Values: `1`: main leader; `2`: deputy leader',
											),
										leaderID: z
											.string()
											.nullish()
											.describe(
												'leader id Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
											),
									})
									.passthrough(),
							)
							.nullish()
							.describe('Head of department'),
					})
					.passthrough()
					.nullish()
					.describe('Department information'),
				old_object: z
					.object({
						status: z
							.object({
								is_deleted: z
									.boolean()
									.nullish()
									.describe('Whether it is deleted'),
							})
							.passthrough()
							.nullish()
							.describe(
								'Department status Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
							),
						open_department_id: z
							.string()
							.nullish()
							.describe('Department open_id'),
					})
					.passthrough()
					.nullish()
					.describe('Department information before the department is deleted'),
			})
			.passthrough(),
	},
	'contact.department.updated_v3': {
		name: 'departments.updated',
		description:
			'Department Updated (`contact.department.updated_v3`). This event is triggered in case of department updates. The old_object only displays the original values of updated fields. The scope to access contacts as an app only applies to older versions and is not recommended. Needs one of these scopes: `contact:contact:readonly_as_app`, `contact:contact:access_as_app`.',
		event: z
			.object({
				object: z
					.object({
						name: z
							.string()
							.nullish()
							.describe(
								'Department name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
							),
						parent_department_id: z
							.string()
							.nullish()
							.describe(
								'Parent department ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
							),
						department_id: z
							.string()
							.nullish()
							.describe(
								"Department's custom department ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly",
							),
						open_department_id: z
							.string()
							.nullish()
							.describe("Department's open_id"),
						leader_user_id: z
							.string()
							.nullish()
							.describe(
								"Department manager's user ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly",
							),
						chat_id: z
							.string()
							.nullish()
							.describe(
								'Department group ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
							),
						order: z
							.number()
							.nullish()
							.describe(
								'Department order Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
							),
						status: z
							.object({
								is_deleted: z
									.boolean()
									.nullish()
									.describe('Whether it is deleted'),
							})
							.passthrough()
							.nullish()
							.describe(
								'Department status Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
							),
						leaders: z
							.array(
								z
									.object({
										leaderType: z
											.number()
											.nullish()
											.describe(
												'department leaderType Values: `1`: main leader; `2`: deputy leader',
											),
										leaderID: z
											.string()
											.nullish()
											.describe(
												'leader id Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
											),
									})
									.passthrough(),
							)
							.nullish()
							.describe('Head of department'),
					})
					.passthrough()
					.nullish()
					.describe('Information after update'),
				old_object: z
					.object({
						name: z
							.string()
							.nullish()
							.describe(
								'Department name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
							),
						parent_department_id: z
							.string()
							.nullish()
							.describe(
								'Parent department ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
							),
						department_id: z
							.string()
							.nullish()
							.describe(
								"Department's custom department ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly",
							),
						open_department_id: z
							.string()
							.nullish()
							.describe("Department's open_id"),
						leader_user_id: z
							.string()
							.nullish()
							.describe(
								"Department manager's user ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly",
							),
						chat_id: z
							.string()
							.nullish()
							.describe(
								'Department group ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
							),
						order: z
							.number()
							.nullish()
							.describe(
								'Department order Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
							),
						status: z
							.object({
								is_deleted: z
									.boolean()
									.nullish()
									.describe('Whether it is deleted'),
							})
							.passthrough()
							.nullish()
							.describe(
								'Department status Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.base:readonly',
							),
						leaders: z
							.array(
								z
									.object({
										leaderType: z
											.number()
											.nullish()
											.describe(
												'department leaderType Values: `1`: main leader; `2`: deputy leader',
											),
										leaderID: z
											.string()
											.nullish()
											.describe(
												'leader id Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:department.organize:readonly',
											),
									})
									.passthrough(),
							)
							.nullish()
							.describe('Head of department'),
					})
					.passthrough()
					.nullish()
					.describe('Information before update'),
			})
			.passthrough(),
	},
	'contact.employee_type_enum.actived_v3': {
		name: 'employeeTypes.activated',
		description:
			'Enable Workforce Types (`contact.employee_type_enum.actived_v3`). This event is triggered when a workforce type is enabled. The scope of `Access Contacts as an App` is required, and the push mode is `Webhook`. Needs one of these scopes: `contact:contact:readonly_as_app`, `contact:contact:access_as_app`.',
		event: z
			.object({
				old_enum: z
					.object({
						enum_id: z.string().nullish().describe('Enum ID'),
						enum_value: z
							.string()
							.nullish()
							.describe(
								'Enum value, which is automatically generated for a newly created workforce type. This field corresponds to the employee_type field in user information in the API for creating users.',
							),
						content: z.string().nullish().describe('Enum content'),
						enum_type: z
							.number()
							.nullish()
							.describe('Type Values: `1`: Built-in; `2`: Custom'),
						enum_status: z
							.number()
							.nullish()
							.describe('Status Values: `1`: Activated; `2`: Unactivated'),
						i18n_content: z
							.array(
								z
									.object({
										locale: z.string().nullish().describe('Language version'),
										value: z.string().nullish().describe('Field name'),
									})
									.passthrough(),
							)
							.nullish()
							.describe('Internationalization definition'),
					})
					.passthrough()
					.nullish()
					.describe('Old enum type'),
				new_enum: z
					.object({
						enum_id: z.string().nullish().describe('Enum ID'),
						enum_value: z
							.string()
							.nullish()
							.describe(
								'Enum value, which is automatically generated for a newly created workforce type. This field corresponds to the employee_type field in user information in the API for creating users.',
							),
						content: z.string().nullish().describe('Enum content'),
						enum_type: z
							.number()
							.nullish()
							.describe('Type Values: `1`: Built-in; `2`: Custom'),
						enum_status: z
							.number()
							.nullish()
							.describe('Status Values: `1`: Activated; `2`: Unactivated'),
						i18n_content: z
							.array(
								z
									.object({
										locale: z.string().nullish().describe('Language version'),
										value: z.string().nullish().describe('Field name'),
									})
									.passthrough(),
							)
							.nullish()
							.describe('Internationalization definition'),
					})
					.passthrough()
					.nullish()
					.describe('New enum type'),
			})
			.passthrough(),
	},
	'contact.employee_type_enum.created_v3': {
		name: 'employeeTypes.created',
		description:
			'Add New Workforce Types (`contact.employee_type_enum.created_v3`). This event is triggered when a workforce type is created. The scope of `Access Contacts as an App` is required, and the push mode is `Webhook`. Needs one of these scopes: `contact:contact:readonly_as_app`, `contact:contact:access_as_app`.',
		event: z
			.object({
				new_enum: z
					.object({
						enum_id: z.string().nullish().describe('Enum ID'),
						enum_value: z
							.string()
							.nullish()
							.describe(
								'Enum value, which is automatically generated for a newly created workforce type. This field corresponds to the employee_type field in user information in the API for creating users.',
							),
						content: z.string().nullish().describe('Enum content'),
						enum_type: z
							.number()
							.nullish()
							.describe('Type Values: `1`: Built-in; `2`: Custom'),
						enum_status: z
							.number()
							.nullish()
							.describe('Status Values: `1`: Activated; `2`: Unactivated'),
						i18n_content: z
							.array(
								z
									.object({
										locale: z.string().nullish().describe('Language version'),
										value: z.string().nullish().describe('Field name'),
									})
									.passthrough(),
							)
							.nullish()
							.describe('Internationalization definition'),
					})
					.passthrough()
					.nullish()
					.describe('New enum type'),
			})
			.passthrough(),
	},
	'contact.employee_type_enum.deactivated_v3': {
		name: 'employeeTypes.deactivated',
		description:
			'Deactivate Workforce Types (`contact.employee_type_enum.deactivated_v3`). This event is triggered when a workforce type is disabled. The scope of `Access Contacts as an App` is required, and the push mode is `Webhook`. Needs one of these scopes: `contact:contact:readonly_as_app`, `contact:contact:access_as_app`.',
		event: z
			.object({
				old_enum: z
					.object({
						enum_id: z.string().nullish().describe('Enum ID'),
						enum_value: z
							.string()
							.nullish()
							.describe(
								'Enum value, which is automatically generated for a newly created workforce type. This field corresponds to the employee_type field in user information in the API for creating users.',
							),
						content: z.string().nullish().describe('Enum content'),
						enum_type: z
							.number()
							.nullish()
							.describe('Type Values: `1`: Built-in; `2`: Custom'),
						enum_status: z
							.number()
							.nullish()
							.describe('Status Values: `1`: Activated; `2`: Unactivated'),
						i18n_content: z
							.array(
								z
									.object({
										locale: z.string().nullish().describe('Language version'),
										value: z.string().nullish().describe('Field name'),
									})
									.passthrough(),
							)
							.nullish()
							.describe('Internationalization definition'),
					})
					.passthrough()
					.nullish()
					.describe('Old enum type'),
				new_enum: z
					.object({
						enum_id: z.string().nullish().describe('Enum ID'),
						enum_value: z
							.string()
							.nullish()
							.describe(
								'Enum value, which is automatically generated for a newly created workforce type. This field corresponds to the employee_type field in user information in the API for creating users.',
							),
						content: z.string().nullish().describe('Enum content'),
						enum_type: z
							.number()
							.nullish()
							.describe('Type Values: `1`: Built-in; `2`: Custom'),
						enum_status: z
							.number()
							.nullish()
							.describe('Status Values: `1`: Activated; `2`: Unactivated'),
						i18n_content: z
							.array(
								z
									.object({
										locale: z.string().nullish().describe('Language version'),
										value: z.string().nullish().describe('Field name'),
									})
									.passthrough(),
							)
							.nullish()
							.describe('Internationalization definition'),
					})
					.passthrough()
					.nullish()
					.describe('New enum type'),
			})
			.passthrough(),
	},
	'contact.employee_type_enum.deleted_v3': {
		name: 'employeeTypes.deleted',
		description:
			'Delete Workforce Types (`contact.employee_type_enum.deleted_v3`). This event is triggered when a workforce type is deleted. The scope of `Access Contacts as an App` is required, and the push mode is `Webhook`. Needs one of these scopes: `contact:contact:readonly_as_app`, `contact:contact:access_as_app`.',
		event: z
			.object({
				old_enum: z
					.object({
						enum_id: z.string().nullish().describe('Enum ID'),
						enum_value: z
							.string()
							.nullish()
							.describe(
								'Enum value, which is automatically generated for a newly created workforce type. This field corresponds to the employee_type field in user information in the API for creating users.',
							),
						content: z.string().nullish().describe('Enum content'),
						enum_type: z
							.number()
							.nullish()
							.describe('Type Values: `1`: Built-in; `2`: Custom'),
						enum_status: z
							.number()
							.nullish()
							.describe('Status Values: `1`: Activated; `2`: Unactivated'),
						i18n_content: z
							.array(
								z
									.object({
										locale: z.string().nullish().describe('Language version'),
										value: z.string().nullish().describe('Field name'),
									})
									.passthrough(),
							)
							.nullish()
							.describe('Internationalization definition'),
					})
					.passthrough()
					.nullish()
					.describe('Old enum type'),
			})
			.passthrough(),
	},
	'contact.employee_type_enum.updated_v3': {
		name: 'employeeTypes.updated',
		description:
			'Change Names of Workforce Types (`contact.employee_type_enum.updated_v3`). This event is triggered when a workforce type is modified. The scope of `Access Contacts as an App` is required, and the push mode is `Webhook`. Needs one of these scopes: `contact:contact:readonly_as_app`, `contact:contact:access_as_app`.',
		event: z
			.object({
				old_enum: z
					.object({
						enum_id: z.string().nullish().describe('Enum ID'),
						enum_value: z
							.string()
							.nullish()
							.describe(
								'Enum value, which is automatically generated for a newly created workforce type. This field corresponds to the employee_type field in user information in the API for creating users.',
							),
						content: z.string().nullish().describe('Enum content'),
						enum_type: z
							.number()
							.nullish()
							.describe('Type Values: `1`: Built-in; `2`: Custom'),
						enum_status: z
							.number()
							.nullish()
							.describe('Status Values: `1`: Activated; `2`: Unactivated'),
						i18n_content: z
							.array(
								z
									.object({
										locale: z.string().nullish().describe('Language version'),
										value: z.string().nullish().describe('Field name'),
									})
									.passthrough(),
							)
							.nullish()
							.describe('Internationalization definition'),
					})
					.passthrough()
					.nullish()
					.describe('Old enum type'),
				new_enum: z
					.object({
						enum_id: z.string().nullish().describe('Enum ID'),
						enum_value: z
							.string()
							.nullish()
							.describe(
								'Enum value, which is automatically generated for a newly created workforce type. This field corresponds to the employee_type field in user information in the API for creating users.',
							),
						content: z.string().nullish().describe('Enum content'),
						enum_type: z
							.number()
							.nullish()
							.describe('Type Values: `1`: Built-in; `2`: Custom'),
						enum_status: z
							.number()
							.nullish()
							.describe('Status Values: `1`: Activated; `2`: Unactivated'),
						i18n_content: z
							.array(
								z
									.object({
										locale: z.string().nullish().describe('Language version'),
										value: z.string().nullish().describe('Field name'),
									})
									.passthrough(),
							)
							.nullish()
							.describe('Internationalization definition'),
					})
					.passthrough()
					.nullish()
					.describe('New enum type'),
			})
			.passthrough(),
	},
	'drive.file.bitable_field_changed_v1': {
		name: 'files.baseFieldChanged',
		description:
			'Base app field changed (`drive.file.bitable_field_changed_v1`). This event is triggered when a subscribed Base app field changes. To understand the configuration process and usage scenarios for event subscriptions, refer to Event Overview. Needs one of these scopes: `bitable:app`, `drive:drive`.',
		event: z
			.object({
				file_type: z.string().nullish().describe('Document type'),
				file_token: z.string().nullish().describe('Base token'),
				table_id: z.string().nullish().describe('Base data table ID'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe("User's union_id"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"user's user id Required field scopes: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's open_id"),
					})
					.passthrough()
					.nullish()
					.describe('User ID'),
				action_list: z
					.array(
						z
							.object({
								action: z.string().nullish().describe('Operation type'),
								field_id: z.string().nullish().describe('Field ID'),
								before_value: z
									.object({
										id: z.string().nullish().describe('Field ID'),
										name: z.string().nullish().describe('Field name'),
										type: z.number().nullish().describe('Field type'),
										description: z
											.string()
											.nullish()
											.describe('Field description'),
										property: z
											.object({
												formatter: z
													.string()
													.nullish()
													.describe(
														'Display format of numbers and formula fields',
													),
												date_formatter: z
													.string()
													.nullish()
													.describe(
														'Display format for date, creation time, last updated time fields',
													),
												auto_fill: z
													.boolean()
													.nullish()
													.describe(
														'New records in the date field are automatically filled in Creation time',
													),
												multiple: z
													.boolean()
													.nullish()
													.describe(
														'Multiple members are allowed to be added in the personnel field, and multiple records are allowed in one-way association and two-way association',
													),
												table_id: z
													.string()
													.nullish()
													.describe(
														'The ID of the associated data table in the one-way association, two-way association field',
													),
												table_name: z
													.string()
													.nullish()
													.describe(
														'The name of the associated data table in a one-way association, two-way association field',
													),
												back_field_name: z
													.string()
													.nullish()
													.describe(
														'The name of the corresponding bidirectional association field in the associated data table in the bidirectional association field',
													),
												input_type: z
													.string()
													.nullish()
													.describe('Geolocation input restrictions'),
												back_field_id: z
													.string()
													.nullish()
													.describe(
														'The id of the corresponding bidirectional association field in the associated data table in the bidirectional association field',
													),
												auto_serial: z
													.object({
														type: z
															.string()
															.nullish()
															.describe('Automatic numbering type'),
														options: z
															.array(
																z
																	.object({
																		type: z
																			.string()
																			.nullish()
																			.describe(
																				'Optional rule item types for auto-numbering',
																			),
																		value: z
																			.string()
																			.nullish()
																			.describe('Value corresponding to type'),
																	})
																	.passthrough(),
															)
															.nullish()
															.describe('List of auto-numbering rules'),
													})
													.passthrough()
													.nullish()
													.describe('Automatic numbering type'),
												options: z
													.array(
														z
															.object({
																name: z
																	.string()
																	.nullish()
																	.describe('Option name'),
																id: z.string().nullish().describe('Option ID'),
																color: z
																	.number()
																	.nullish()
																	.describe('Option color'),
															})
															.passthrough(),
													)
													.nullish()
													.describe(
														'Option information for radio and multi-select fields',
													),
												formula_expression: z
													.string()
													.nullish()
													.describe('Formula expressions for formula fields'),
											})
											.passthrough()
											.nullish()
											.describe('Field properties'),
									})
									.passthrough()
									.nullish()
									.describe('Field value before operation'),
								after_value: z
									.object({
										id: z.string().nullish().describe('Field ID'),
										name: z.string().nullish().describe('Field name'),
										type: z.number().nullish().describe('Field type'),
										description: z
											.string()
											.nullish()
											.describe('Field description'),
										property: z
											.object({
												formatter: z
													.string()
													.nullish()
													.describe(
														'Display format of numbers and formula fields',
													),
												date_formatter: z
													.string()
													.nullish()
													.describe(
														'Display format for date, creation time, last updated time fields',
													),
												auto_fill: z
													.boolean()
													.nullish()
													.describe(
														'New records in the date field are automatically filled in Creation time',
													),
												multiple: z
													.boolean()
													.nullish()
													.describe(
														'Multiple members are allowed to be added in the personnel field, and multiple records are allowed in one-way association and two-way association',
													),
												table_id: z
													.string()
													.nullish()
													.describe(
														'The ID of the associated data table in the one-way association, two-way association field',
													),
												table_name: z
													.string()
													.nullish()
													.describe(
														'The name of the associated data table in a one-way association, two-way association field',
													),
												back_field_name: z
													.string()
													.nullish()
													.describe(
														'The name of the corresponding bidirectional association field in the associated data table in the bidirectional association field',
													),
												input_type: z
													.string()
													.nullish()
													.describe('Geolocation input restrictions'),
												back_field_id: z
													.string()
													.nullish()
													.describe(
														'The id of the corresponding bidirectional association field in the associated data table in the bidirectional association field',
													),
												auto_serial: z
													.object({
														type: z
															.string()
															.nullish()
															.describe('Automatic numbering type'),
														options: z
															.array(
																z
																	.object({
																		type: z
																			.string()
																			.nullish()
																			.describe(
																				'Optional rule item types for auto-numbering',
																			),
																		value: z
																			.string()
																			.nullish()
																			.describe('Value corresponding to type'),
																	})
																	.passthrough(),
															)
															.nullish()
															.describe('List of auto-numbering rules'),
													})
													.passthrough()
													.nullish()
													.describe('Automatic numbering type'),
												options: z
													.array(
														z
															.object({
																name: z
																	.string()
																	.nullish()
																	.describe('Option name'),
																id: z.string().nullish().describe('Option ID'),
																color: z
																	.number()
																	.nullish()
																	.describe('Option color'),
															})
															.passthrough(),
													)
													.nullish()
													.describe(
														'Option information for radio and multi-select fields',
													),
												formula_expression: z
													.string()
													.nullish()
													.describe('Formula expressions for formula fields'),
											})
											.passthrough()
											.nullish()
											.describe('Field properties'),
									})
									.passthrough()
									.nullish()
									.describe('Field value after operation'),
							})
							.passthrough(),
					)
					.nullish()
					.describe(
						'Field change type. The enumeration values are: - `field_added`: Field added - `field_edited`: Field edited - `field_deleted`: Field deleted',
					),
				revision: z
					.number()
					.nullish()
					.describe('Base data table version number'),
				subscriber_id_list: z
					.array(
						z
							.object({
								union_id: z.string().nullish().describe('Union ID'),
								user_id: z.string().nullish().describe('User ID'),
								open_id: z.string().nullish().describe('Open ID'),
							})
							.passthrough(),
					)
					.nullish()
					.describe('Subscribe to user id list'),
				update_time: z.number().nullish().describe('Field change time'),
			})
			.passthrough(),
	},
	'drive.file.bitable_record_changed_v1': {
		name: 'files.baseRecordChanged',
		description:
			'Base app record changed (`drive.file.bitable_record_changed_v1`). Base record change event. This event is triggered when a subscribed multi-dimensional table record changes. To understand the configuration process and usage scenarios for event subscriptions, refer to Event Overview. Needs one of these scopes: `bitable:app`, `drive:drive`.',
		event: z
			.object({
				file_type: z
					.string()
					.nullish()
					.describe('File type. Fixed as bitable.'),
				file_token: z.string().nullish().describe("Base's token"),
				table_id: z.string().nullish().describe('The table ID which changes'),
				revision: z.number().nullish().describe('The version ID for the table'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe("User's union_id"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"user's user id Required field scopes: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's open_id"),
					})
					.passthrough()
					.nullish()
					.describe("The operator's ID"),
				action_list: z
					.array(
						z
							.object({
								record_id: z
									.string()
									.nullish()
									.describe('The ID of changed record'),
								action: z
									.string()
									.nullish()
									.describe(
										'The change type. Can be: - record_added：add a new record - record_deleted：delete a record - record_edited：edit a record',
									),
								before_value: z
									.array(
										z
											.object({
												field_id: z
													.string()
													.nullish()
													.describe('The ID of field which changes'),
												field_value: z
													.string()
													.nullish()
													.describe(
														'The field value after change occurs. The field is a JSON serialised string, see data-structure for the structure before serialisation.',
													),
												field_identity_value: z
													.object({
														users: z
															.array(
																z
																	.object({
																		user_id: z
																			.object({
																				union_id: z
																					.string()
																					.nullish()
																					.describe("User's union_id"),
																				user_id: z
																					.string()
																					.nullish()
																					.describe(
																						"user's user id Required field scopes: contact:user.employee_id:readonly",
																					),
																				open_id: z
																					.string()
																					.nullish()
																					.describe("User's open_id"),
																			})
																			.passthrough()
																			.nullish()
																			.describe("User's ID"),
																		name: z
																			.string()
																			.nullish()
																			.describe("User's name"),
																		en_name: z
																			.string()
																			.nullish()
																			.describe("User's English name"),
																		avatar_url: z
																			.string()
																			.nullish()
																			.describe(
																				"The URL of user's avatar's image",
																			),
																	})
																	.passthrough(),
															)
															.nullish()
															.describe('User list'),
													})
													.passthrough()
													.nullish()
													.describe(
														'Additional information for the Person field. Returned when there is a change to the Person, Creator, Modifier type fields',
													),
											})
											.passthrough(),
									)
									.nullish()
									.describe('The record value before change occurs'),
								after_value: z
									.array(
										z
											.object({
												field_id: z
													.string()
													.nullish()
													.describe('The ID of field which changes'),
												field_value: z
													.string()
													.nullish()
													.describe(
														'The field value after change occurs. The field is a JSON serialised string, see data-structure for the structure before serialisation.',
													),
												field_identity_value: z
													.object({
														users: z
															.array(
																z
																	.object({
																		user_id: z
																			.object({
																				union_id: z
																					.string()
																					.nullish()
																					.describe("User's union_id"),
																				user_id: z
																					.string()
																					.nullish()
																					.describe(
																						"user's user id Required field scopes: contact:user.employee_id:readonly",
																					),
																				open_id: z
																					.string()
																					.nullish()
																					.describe("User's open_id"),
																			})
																			.passthrough()
																			.nullish()
																			.describe("User's ID"),
																		name: z
																			.string()
																			.nullish()
																			.describe("User's name"),
																		en_name: z
																			.string()
																			.nullish()
																			.describe("User's English name"),
																		avatar_url: z
																			.string()
																			.nullish()
																			.describe(
																				"The URL of user's avatar's image",
																			),
																	})
																	.passthrough(),
															)
															.nullish()
															.describe('User list'),
													})
													.passthrough()
													.nullish()
													.describe(
														'Additional information for the Person field. Returned when there is a change to the Person, Creator, Modifier type fields',
													),
											})
											.passthrough(),
									)
									.nullish()
									.describe('The field value after change occurs'),
							})
							.passthrough(),
					)
					.nullish()
					.describe('The action list of the record changes'),
				subscriber_id_list: z
					.array(
						z
							.object({
								union_id: z.string().nullish().describe('Union ID'),
								user_id: z.string().nullish().describe('User ID'),
								open_id: z.string().nullish().describe('Open ID'),
							})
							.passthrough(),
					)
					.nullish()
					.describe('List of subscribed users'),
				update_time: z
					.number()
					.nullish()
					.describe(
						'The change time. The format is timestamp and the units are in seconds.',
					),
			})
			.passthrough(),
	},
	'drive.notice.comment_add_v1': {
		name: 'files.commentAdded',
		description:
			'Comment event (`drive.notice.comment_add_v1`). This event will be triggered when the user receives a comment or reply notification for a new document. Needs one of these scopes: `docs:document.comment:read`.',
		event: z
			.object({
				notice_meta: z
					.object({
						file_type: z
							.string()
							.nullish()
							.describe(
								'File Type. Values: `doc`: Doc; `docx`: Docx; `sheet`: Sheet; `bitable`: Bitable; `slides`: Slides; `file`: File',
							),
						file_token: z
							.string()
							.nullish()
							.describe(
								'Token of the file. For more information about how to obtain the token, see How to get the token of docs resources',
							),
						from_user_id: z
							.object({
								union_id: z.string().nullish().describe("User's union_id"),
								user_id: z
									.string()
									.nullish()
									.describe(
										"user's user id Required field scopes: contact:user.employee_id:readonly",
									),
								open_id: z.string().nullish().describe("User's open_id"),
							})
							.passthrough()
							.nullish()
							.describe('User ID'),
						to_user_id: z
							.object({
								union_id: z.string().nullish().describe("User's union_id"),
								user_id: z
									.string()
									.nullish()
									.describe(
										"user's user id Required field scopes: contact:user.employee_id:readonly",
									),
								open_id: z.string().nullish().describe("User's open_id"),
							})
							.passthrough()
							.nullish()
							.describe('User ID'),
						notice_type: z
							.string()
							.nullish()
							.describe(
								'Comment operation type, enumeration values: add_comment, add_reply Values: `add_comment`: Add comment; `add_reply`: Add reply',
							),
					})
					.passthrough()
					.nullish()
					.describe('Notification metadata'),
				comment_id: z.string().nullish().describe('Comment ID'),
				reply_id: z.string().nullish().describe('Reply ID'),
				is_mentioned: z
					.boolean()
					.nullish()
					.describe('Is the recipient mentioned'),
			})
			.passthrough(),
	},
	'drive.file.created_in_folder_v1': {
		name: 'files.createdInFolder',
		description:
			'File created in folder (`drive.file.created_in_folder_v1`). This event will be triggered when a new file is created in the folder that the user has subscribed to. Needs one of these scopes: `space:document.event:read`.',
		event: z
			.object({
				file_type: z
					.string()
					.nullish()
					.describe(
						'File type, which needs to match the token of the file Values: `doc`: doc; `docx`: docx; `sheet`: sheet; `bitable`: bitable; `slides`: slides; `file`: file',
					),
				file_token: z
					.string()
					.nullish()
					.describe(
						'Token of the file. For more information about how to obtain the token, see How to get the token of docs resources',
					),
				folder_token: z.string().nullish().describe('folder token'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe("User's union_id"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"user's user id Required field scopes: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's open_id"),
					})
					.passthrough()
					.nullish()
					.describe('The ID of the operator'),
				subscriber_ids: z
					.array(
						z
							.object({
								union_id: z.string().nullish().describe('Union ID'),
								user_id: z.string().nullish().describe('User ID'),
								open_id: z.string().nullish().describe('Open ID'),
							})
							.passthrough(),
					)
					.nullish()
					.describe('Subscribers‘ ’user id list'),
			})
			.passthrough(),
	},
	'drive.file.deleted_v1': {
		name: 'files.deleted',
		description:
			'File deleted completely (`drive.file.deleted_v1`). When a subscribed file is permanently deleted, this event is triggered. Needs one of these scopes: `drive:drive`, `docs:doc`, `sheets:spreadsheet`, `docs:event.document_deleted:read`.',
		event: z
			.object({
				file_type: z
					.string()
					.nullish()
					.describe(
						'Type of the cloud document, supporting the following enumerations: - doc: Old version document. Deprecated. - docx: New version document. - sheet: Spreadsheet. - bitable: Multi-dimensional table.',
					),
				file_token: z.string().nullish().describe('Cloud document token.'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe('Union ID of the user.'),
						user_id: z
							.string()
							.nullish()
							.describe(
								"User's ID. Field Permission Requirements: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's Open ID."),
					})
					.passthrough()
					.nullish()
					.describe("Operator's ID."),
			})
			.passthrough(),
	},
	'drive.file.edit_v1': {
		name: 'files.edited',
		description:
			'File edited (`drive.file.edit_v1`). This event is triggered when a file is edited, including base app record or field changes. Subscribing to this event allows for notifications when cloud documents are edited. Needs one of these scopes: `drive:drive`, `docs:doc`, `sheets:spreadsheet`, `docs:event.document_edited:read`.',
		event: z
			.object({
				file_type: z
					.string()
					.nullish()
					.describe(
						'Cloud document type, supporting the following enumerations: - `doc`: Old version document, not recommended for use - `docx`: New version document - `sheet`: Spreadsheet - `bitable`: Base - `slides`:Sl...',
					),
				file_token: z.string().nullish().describe('Cloud document token.'),
				operator_id_list: z
					.array(
						z
							.object({
								union_id: z.string().nullish().describe("User's Union ID."),
								user_id: z
									.string()
									.nullish()
									.describe(
										"User's User ID Field Access Requirements: contact:user.employee_id:readonly",
									),
								open_id: z.string().nullish().describe("User's Open ID."),
							})
							.passthrough(),
					)
					.nullish()
					.describe('List of operator IDs.'),
				subscriber_id_list: z
					.array(
						z
							.object({
								union_id: z.string().nullish().describe("User's Union ID."),
								user_id: z
									.string()
									.nullish()
									.describe(
										"User's User ID Field Access Requirements: contact:user.employee_id:readonly",
									),
								open_id: z.string().nullish().describe("User's Open ID."),
							})
							.passthrough(),
					)
					.nullish()
					.describe('List of subscribed user IDs.'),
			})
			.passthrough(),
	},
	'drive.file.permission_member_added_v1': {
		name: 'files.permissionMemberAdded',
		description:
			'File collaborator added (`drive.file.permission_member_added_v1`). This event is triggered when a user or group is added as a collaborator to a file. Needs one of these scopes: `drive:drive`, `docs:doc`, `sheets:spreadsheet`, `docs:permission.member:retrieve`.',
		event: z
			.object({
				chat_list: z
					.array(z.unknown())
					.nullish()
					.describe('List of added group IDs'),
				file_type: z
					.string()
					.nullish()
					.describe(
						'Cloud document type, supporting the following enums: - doc: Legacy document (deprecated) - docx: Modern document - sheet: Spreadsheet - bitable: Multi-dimensional table - slides:Slides - file:File',
					),
				file_token: z.string().nullish().describe('Cloud document token'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe("User's Union ID"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"User's User ID Field Permission Requirement: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's Open ID"),
					})
					.passthrough()
					.nullish()
					.describe('Operator ID'),
				user_list: z
					.array(
						z
							.object({
								union_id: z.string().nullish().describe("User's Union ID"),
								user_id: z
									.string()
									.nullish()
									.describe(
										"User's User ID Field Permission Requirement: contact:user.employee_id:readonly",
									),
								open_id: z.string().nullish().describe("User's Open ID"),
							})
							.passthrough(),
					)
					.nullish()
					.describe('List of added user IDs'),
			})
			.passthrough(),
	},
	'drive.file.permission_member_removed_v1': {
		name: 'files.permissionMemberRemoved',
		description:
			'File collaborator removed (`drive.file.permission_member_removed_v1`). This event is triggered when a user or group is removed as a collaborator to a file. Needs one of these scopes: `drive:drive`, `docs:doc`, `sheets:spreadsheet`, `docs:permission.member:retrieve`.',
		event: z
			.object({
				chat_list: z
					.array(z.unknown())
					.nullish()
					.describe('List of removed group IDs'),
				file_type: z
					.string()
					.nullish()
					.describe(
						'Cloud document type, supporting the following enums: - doc: Legacy document (deprecated) - docx: Modern document - sheet: Spreadsheet - bitable: Multi-dimensional table - slides:Slides - file:File',
					),
				file_token: z.string().nullish().describe('Cloud document token'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe("User's Union ID"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"User's User ID Field Permission Requirement: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's Open ID"),
					})
					.passthrough()
					.nullish()
					.describe('Operator ID'),
				user_list: z
					.array(
						z
							.object({
								union_id: z.string().nullish().describe("User's Union ID"),
								user_id: z
									.string()
									.nullish()
									.describe(
										"User's User ID Field Permission Requirement: contact:user.employee_id:readonly",
									),
								open_id: z.string().nullish().describe("User's Open ID"),
							})
							.passthrough(),
					)
					.nullish()
					.describe('List of removed user IDs'),
			})
			.passthrough(),
	},
	'drive.file.permission_member_applied_v1': {
		name: 'files.permissionRequested',
		description:
			'File collaborator permission application (`drive.file.permission_member_applied_v1`). This event will be triggered when the user initiates a request for file collaborator permissions. Needs one of these scopes: `docs:permission.member:create`, `docs:permission.member:retrieve`.',
		event: z
			.object({
				file_type: z
					.string()
					.nullish()
					.describe(
						'File type, which needs to match the token of the file Values: `doc`: doc; `docx`: docx; `sheet`: sheet; `bitable`: bitable; `slides`: slides; `file`: file',
					),
				file_token: z
					.string()
					.nullish()
					.describe(
						'Token of the file. For more information about how to obtain the token, see How to get the token of docs resources.',
					),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe("User's union_id"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"user's user id Required field scopes: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's open_id"),
					})
					.passthrough()
					.nullish()
					.describe(
						'The ID of the operator who initiated the permission application, which can be applied for permission on behalf of the operator themselves or on behalf of others',
					),
				approver_id: z
					.object({
						union_id: z.string().nullish().describe("User's union_id"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"user's user id Required field scopes: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's open_id"),
					})
					.passthrough()
					.nullish()
					.describe('User ID'),
				application_user_list: z
					.array(
						z
							.object({
								union_id: z.string().nullish().describe('Union ID'),
								user_id: z.string().nullish().describe('User ID'),
								open_id: z.string().nullish().describe('Open ID'),
							})
							.passthrough(),
					)
					.nullish()
					.describe('List of user IDs applying for authorization'),
				application_chat_list: z
					.array(z.string())
					.nullish()
					.describe('List of group IDs for authorization application'),
				application_department_list: z
					.array(z.string())
					.nullish()
					.describe(
						'List of organizational structure IDs for authorization application',
					),
				application_remark: z
					.string()
					.nullish()
					.describe('Description of the authorization application'),
				permission: z
					.string()
					.nullish()
					.describe(
						'Collaborator permissions applied for Values: `view`: Readable role; `edit`: Editable role; `full_access`: Manageable role',
					),
				subscriber_ids: z
					.array(
						z
							.object({
								union_id: z.string().nullish().describe('Union ID'),
								user_id: z.string().nullish().describe('User ID'),
								open_id: z.string().nullish().describe('Open ID'),
							})
							.passthrough(),
					)
					.nullish()
					.describe('Subscribed to user id list'),
			})
			.passthrough(),
	},
	'drive.file.read_v1': {
		name: 'files.read',
		description:
			'File read (`drive.file.read_v1`). File read event. This event is triggered when a cloud document is opened. Needs one of these scopes: `drive:drive`, `docs:doc`, `sheets:spreadsheet`, `docs:event.document_opened:read`.',
		event: z
			.object({
				file_type: z
					.string()
					.nullish()
					.describe(
						'Cloud document type, supporting the following enumerations: - `doc`: Old version document, not recommended for use - `docx`: New version document - `sheet`: Spreadsheet - `bitable`: Multi-dimensional...',
					),
				file_token: z
					.string()
					.nullish()
					.describe('Multi-dimensional table token'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe("User's Union ID"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"User's User ID Field permission requirements: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's Open ID"),
					})
					.passthrough()
					.nullish()
					.describe('Operator ID'),
			})
			.passthrough(),
	},
	'drive.file.title_updated_v1': {
		name: 'files.titleUpdated',
		description:
			'File title updated (`drive.file.title_updated_v1`). The cloud document title change event. This event is triggered when the subscribed cloud document title changes. Needs one of these scopes: `drive:drive`, `docs:doc`, `sheets:spreadsheet`, `docs:event.document_edited:read`.',
		event: z
			.object({
				file_type: z
					.string()
					.nullish()
					.describe(
						'Cloud document type, supporting the following enumerations: - `doc`: Old version document, not recommended for use - `docx`: New version document - `sheet`: Spreadsheet - `bitable`: Multi-dimensional...',
					),
				file_token: z.string().nullish().describe('Cloud document token'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe("User's Union ID"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"User's User ID Field Permission Requirements: Get user user ID",
							),
						open_id: z.string().nullish().describe("User's Open ID"),
					})
					.passthrough()
					.nullish()
					.describe('Operator ID'),
			})
			.passthrough(),
	},
	'drive.file.trashed_v1': {
		name: 'files.trashed',
		description:
			'File deleted to trash can (`drive.file.trashed_v1`). This event is triggered when a subscribed file is deleted to the recycle bin. Needs one of these scopes: `drive:drive`, `docs:doc`, `sheets:spreadsheet`, `docs:event.document_deleted:read`.',
		event: z
			.object({
				file_type: z
					.string()
					.nullish()
					.describe(
						'Type of the cloud document, supporting the following enumerations: - doc: Old version document. Deprecated. - docx: New version document. - sheet: Spreadsheet. - bitable: Multi-dimensional table.',
					),
				file_token: z.string().nullish().describe('Cloud document token.'),
				operator_id: z
					.object({
						union_id: z.string().nullish().describe('Union ID of the user.'),
						user_id: z
							.string()
							.nullish()
							.describe(
								"User's ID. Field Permission Requirements: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's Open ID."),
					})
					.passthrough()
					.nullish()
					.describe("Operator's ID."),
			})
			.passthrough(),
	},
	'im.message.reaction.created_v1': {
		name: 'messages.reactionAdded',
		description:
			'Add a reaction for a message (`im.message.reaction.created_v1`). This event is triggered when a reaction for a message is added. Needs one of these scopes: `im:message.reactions:read`, `im:message:readonly`.',
		event: z
			.object({
				message_id: z
					.string()
					.nullish()
					.describe('The open_message_id of the message'),
				reaction_type: z
					.object({
						emoji_type: z
							.string()
							.nullish()
							.describe(
								'Emoji type. For more information, see Emoji type enumeration.',
							),
					})
					.passthrough()
					.nullish()
					.describe('Reaction type'),
				operator_type: z
					.string()
					.nullish()
					.describe(
						'Operator type Notes: - If the operator type is "user", user_id will be returned - If the operator type is "app", app_id will be returned',
					),
				user_id: z
					.object({
						union_id: z.string().nullish().describe("User's union_id"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"user's user id Required field scopes: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's open_id"),
					})
					.passthrough()
					.nullish()
					.describe('User ID'),
				app_id: z.string().nullish().describe('App ID'),
				action_time: z
					.string()
					.nullish()
					.describe(
						'Timestamp that indicates when the reaction was added, in ms',
					),
			})
			.passthrough(),
	},
	'im.message.reaction.deleted_v1': {
		name: 'messages.reactionRemoved',
		description:
			'Delete a reaction for a message (`im.message.reaction.deleted_v1`). This event is triggered when a reaction for a message is deleted. Needs one of these scopes: `im:message.reactions:read`, `im:message:readonly`.',
		event: z
			.object({
				message_id: z
					.string()
					.nullish()
					.describe('The open_message_id of the message'),
				reaction_type: z
					.object({
						emoji_type: z
							.string()
							.nullish()
							.describe(
								'Emoji type. For more information, see Emoji type enumeration.',
							),
					})
					.passthrough()
					.nullish()
					.describe('Reaction type'),
				operator_type: z
					.string()
					.nullish()
					.describe(
						'Operator type Notes: - If the operator type is "user", user_id will be returned - If the operator type is "app", app_id will be returned',
					),
				user_id: z
					.object({
						union_id: z.string().nullish().describe("User's union_id"),
						user_id: z
							.string()
							.nullish()
							.describe(
								"user's user id Required field scopes: contact:user.employee_id:readonly",
							),
						open_id: z.string().nullish().describe("User's open_id"),
					})
					.passthrough()
					.nullish()
					.describe('User ID'),
				app_id: z.string().nullish().describe('App ID'),
				action_time: z
					.string()
					.nullish()
					.describe(
						'Timestamp that indicates when the reaction was added, in ms',
					),
			})
			.passthrough(),
	},
	'im.message.message_read_v1': {
		name: 'messages.read',
		description:
			'Message read (`im.message.message_read_v1`). This event is triggered when a user reads a private chat message sent by the bot. Needs one of these scopes: `im:message`, `im:message:readonly`.',
		event: z
			.object({
				reader: z
					.object({
						reader_id: z
							.object({
								union_id: z.string().nullish().describe("User's union_id"),
								user_id: z
									.string()
									.nullish()
									.describe(
										"user's user id Required field scopes: contact:user.employee_id:readonly",
									),
								open_id: z.string().nullish().describe("User's open_id"),
							})
							.passthrough()
							.nullish()
							.describe('User ID'),
						read_time: z.string().nullish().describe('Read time'),
						tenant_key: z
							.string()
							.nullish()
							.describe(
								'Tenant key. It is the unique identifier of the tenant on Lark, which is used to exchange for the corresponding tenant_access_token, and can also be used as the unique identifier of the tenant in the a...',
							),
					})
					.passthrough()
					.nullish()
					.describe('-'),
				message_id_list: z.array(z.string()).nullish().describe('Message list'),
			})
			.passthrough(),
	},
	'im.message.recalled_v1': {
		name: 'messages.recalled',
		description:
			'Recall message (`im.message.recalled_v1`). Message is recalled trigger this event. Needs one of these scopes: `im:message`, `im:message:readonly`.',
		event: z
			.object({
				message_id: z.string().nullish().describe('message id'),
				chat_id: z.string().nullish().describe('chat id'),
				recall_time: z.string().nullish().describe('recall timestamp'),
				recall_type: z
					.string()
					.nullish()
					.describe(
						'recalled type Values: `message_owner`: message owner recall; `group_owner`: group owner recall; `group_manager`: group manager recall; `enterprise_manager`: enterprise admin recall',
					),
			})
			.passthrough(),
	},
	'im.message.receive_v1': {
		name: 'messages.received',
		description:
			'Receive message (`im.message.receive_v1`). This event is triggered when the bot receives a message sent by a user. Needs one of these scopes: `im:message.group_at_msg`, `im:message.group_at_msg:readonly`, `im:message.group_msg`, `im:message.p2p_msg:readonly`, `im:message.p2p_msg`, `im:message.group_msg:readonly`.',
		event: z
			.object({
				sender: z
					.object({
						sender_id: z
							.object({
								union_id: z.string().nullish().describe("User's union_id"),
								user_id: z
									.string()
									.nullish()
									.describe(
										"user's user id Required field scopes: contact:user.employee_id:readonly",
									),
								open_id: z.string().nullish().describe("User's open_id"),
							})
							.passthrough()
							.nullish()
							.describe('User ID'),
						sender_type: z
							.string()
							.nullish()
							.describe(
								'Message sender type, which currently only supports "user"',
							),
						tenant_key: z
							.string()
							.nullish()
							.describe(
								'Tenant key. It is the unique identifier of the tenant on Lark, which is used to exchange for the corresponding tenant_access_token, and can also be used as the unique identifier of the tenant in the a...',
							),
					})
					.passthrough()
					.nullish()
					.describe('Event sender'),
				message: z
					.object({
						message_id: z
							.string()
							.nullish()
							.describe(
								'The open_message_id of the message; for the description, refer to Message ID description',
							),
						root_id: z
							.string()
							.nullish()
							.describe(
								'Root ID of the reply message; used for replying to message scenarios; for the description, refer to Message ID description',
							),
						parent_id: z
							.string()
							.nullish()
							.describe(
								'Parent ID of the reply message; used for replying to message scenarios; for the description, refer to Message ID description',
							),
						create_time: z
							.string()
							.nullish()
							.describe('Message sending time (in ms)'),
						update_time: z.string().nullish().describe('Message update time'),
						chat_id: z
							.string()
							.nullish()
							.describe('ID of the group chat where the message is located'),
						thread_id: z
							.string()
							.nullish()
							.describe(
								'The thread ID to which the message belongs (not returned indicates that the message is not a thread message). For the description, refer to Thread Introduction',
							),
						chat_type: z
							.string()
							.nullish()
							.describe(
								'Type of the group where the message is located Optional values are: - `p2p`: P2P chat - `group`: Group chat',
							),
						message_type: z.string().nullish().describe('Message type'),
						content: z
							.string()
							.nullish()
							.describe(
								'Message content, which is in JSON format Contents for different message types',
							),
						mentions: z
							.array(
								z
									.object({
										key: z.string().nullish().describe('mention key'),
										id: z
											.object({
												union_id: z
													.string()
													.nullish()
													.describe("User's union_id"),
												user_id: z
													.string()
													.nullish()
													.describe(
														"user's user id Required field scopes: contact:user.employee_id:readonly",
													),
												open_id: z
													.string()
													.nullish()
													.describe("User's open_id"),
											})
											.passthrough()
											.nullish()
											.describe('User ID'),
										name: z.string().nullish().describe('User name'),
										tenant_key: z
											.string()
											.nullish()
											.describe(
												'Tenant key. It is the unique identifier of the tenant on Lark, which is used to exchange for the corresponding tenant_access_token, and can also be used as the unique identifier of the tenant in the a...',
											),
									})
									.passthrough(),
							)
							.nullish()
							.describe('Information of the mentioned user'),
						user_agent: z
							.string()
							.nullish()
							.describe(
								'User agent, returned only when the bot receiving the event has the scope View user agent information of client.',
							),
					})
					.passthrough()
					.nullish()
					.describe('Message content in the event'),
			})
			.passthrough(),
	},
	'task.task.update_user_access_v2': {
		name: 'tasks.userAccessUpdated',
		description:
			'Task Update Event (`task.task.update_user_access_v2`). Task events, including: task creation, task deletion, task title change, task owner change, task status change, task description change, task follower change, task reminder event change, and task start and end time change. Needs one of these scopes: `task:task:read`.',
		event: z
			.object({
				event_types: z
					.array(z.string())
					.nullish()
					.describe(
						'Event Types ```text task_assignees_update // Task assignee change task_completed_update // Task completion status change task_create // Task created task_deleted // Task deleted task_desc_update // Ta...',
					),
				task_guid: z.string().nullish().describe('Task GUID'),
			})
			.passthrough(),
	},
	'contact.user.created_v3': {
		name: 'users.created',
		description:
			'Employment (`contact.user.created_v3`). This event is triggered when an employee is employed. The "Access Contacts as an app" is a scope of older version and is not recommended to be requested. Needs one of these scopes: `contact:contact.base:readonly`, `contact:contact:readonly_as_app`, `contact:contact:access_as_app`.',
		event: z
			.object({
				object: z
					.object({
						open_id: z.string().nullish().describe("User's open_id"),
						union_id: z
							.string()
							.nullish()
							.describe('the union id of user User-related ID concepts'),
						user_id: z
							.string()
							.nullish()
							.describe(
								'Unique identifier of the user in a tenant Required field scopes: contact:user.employee_id:readonly',
							),
						name: z
							.string()
							.nullish()
							.describe(
								'User name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						en_name: z
							.string()
							.nullish()
							.describe(
								'English name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						nickname: z
							.string()
							.nullish()
							.describe(
								'Alias Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						email: z
							.string()
							.nullish()
							.describe(
								'Email Required field scopes: contact:user.email:readonly',
							),
						enterprise_email: z
							.string()
							.nullish()
							.describe(
								'enterprise email Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						job_title: z.string().nullish().describe('Job Title'),
						mobile: z
							.string()
							.nullish()
							.describe(
								'Mobile number Required field scopes: contact:user.phone:readonly',
							),
						gender: z
							.number()
							.nullish()
							.describe(
								'Gender Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.gender:readonly contact:contact:access_as_app contact:contact:readonly Values: `0`: Unknown; `1`: Male; `2`: Fe...',
							),
						avatar: z
							.object({
								avatar_72: z
									.string()
									.nullish()
									.describe('Link of profile photo in 72*72 px'),
								avatar_240: z
									.string()
									.nullish()
									.describe('Link of profile photo in 240*240 px'),
								avatar_640: z
									.string()
									.nullish()
									.describe('Link of profile photo in 640*640 px'),
								avatar_origin: z
									.string()
									.nullish()
									.describe('Link of the original profile photo'),
							})
							.passthrough()
							.nullish()
							.describe(
								"User's profile photo Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly",
							),
						status: z
							.object({
								is_frozen: z
									.boolean()
									.nullish()
									.describe('Whether the user is frozen.'),
								is_resigned: z
									.boolean()
									.nullish()
									.describe('Whether the user is terminated.'),
								is_activated: z
									.boolean()
									.nullish()
									.describe('Whether the user is activated.'),
								is_exited: z
									.boolean()
									.nullish()
									.describe(
										"Whether the user is voluntary. The user's status will be automatically changed to terminated after the user has left for a specific time of period.",
									),
								is_unjoin: z
									.boolean()
									.nullish()
									.describe(
										'Whether the user has not joined. The user must confirm in person to join the team.',
									),
							})
							.passthrough()
							.nullish()
							.describe(
								'User status Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						department_ids: z
							.array(z.string())
							.nullish()
							.describe(
								"List of IDs of the user's departments Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.department:readonly contact:contact:access_as_app contact:contact:readonly",
							),
						leader_user_id: z
							.string()
							.nullish()
							.describe(
								"User ID of the user's direct manager Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly",
							),
						city: z
							.string()
							.nullish()
							.describe(
								'City Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						country: z
							.string()
							.nullish()
							.describe(
								'Country Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						work_station: z
							.string()
							.nullish()
							.describe(
								'Seat ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						join_time: z
							.number()
							.nullish()
							.describe(
								'Date of employment Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						employee_no: z
							.string()
							.nullish()
							.describe(
								'Employee ID Required field scopes (Satisfy any): contact:user.employee:readonly contact:user.employee_number:read contact:contact:readonly_as_app contact:contact:access_as_app contact:contact:readonly',
							),
						employee_type: z
							.number()
							.nullish()
							.describe(
								'Employee type Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly Values: `1`: Regular; `2`: Inte...',
							),
						orders: z
							.array(
								z
									.object({
										department_id: z
											.string()
											.nullish()
											.describe(
												'Department ID for the sorting information. The ID value matches the department_id_type in the query parameter. For information about different IDs, see Department IDs.',
											),
										user_order: z
											.number()
											.nullish()
											.describe(
												"The user's ranking in their direct department. A larger value indicates a higher ranking.",
											),
										department_order: z
											.number()
											.nullish()
											.describe(
												"Ranking of the user's departments. A larger value indicates a higher ranking.",
											),
										is_primary_dept: z
											.boolean()
											.nullish()
											.describe(
												"Identifies the user's unique main department. The main department is the department that ranks first among the user's departments (department_order is the max)",
											),
									})
									.passthrough(),
							)
							.nullish()
							.describe(
								'User sorting information Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.department:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						custom_attrs: z
							.array(
								z
									.object({
										type: z
											.string()
											.nullish()
											.describe(
												'Custom field type - `TEXT`: Text - `HREF`: Webpage - `ENUMERATION`: Enumeration - `PICTURE_ENUM`: Image - `GENERIC_USER`: User FAQs about custom fields',
											),
										id: z.string().nullish().describe('Custom field ID'),
										value: z
											.object({
												text: z
													.string()
													.nullish()
													.describe(
														'When the field type is `TEXT`, this parameter defines the field value and is required; when the field type is `HREF`, this parameter defines the webpage title and is required.',
													),
												url: z
													.string()
													.nullish()
													.describe(
														'When the field type is HREF, this parameter defines the default URL. , such as mobile phone jump to applet, PC jump to webpage .',
													),
												pc_url: z
													.string()
													.nullish()
													.describe(
														'When the field type is HREF, this parameter defines URL on the PC.',
													),
												option_id: z
													.string()
													.nullish()
													.describe(
														'When the field type is ENUMERATION or PICTURE_ENUM, this parameter defines the option value.',
													),
												option_value: z
													.string()
													.nullish()
													.describe('Option value'),
												name: z.string().nullish().describe('Name'),
												picture_url: z
													.string()
													.nullish()
													.describe('Image link'),
												generic_user: z
													.object({
														id: z.string().nullish().describe("User's user_id"),
														type: z
															.number()
															.nullish()
															.describe('User type 1: User'),
													})
													.passthrough()
													.nullish()
													.describe(
														'When the field type is GENERIC_USER, this parameter defines the user referenced.',
													),
											})
											.passthrough()
											.nullish()
											.describe('Custom field value'),
									})
									.passthrough(),
							)
							.nullish()
							.describe(
								'Custom properties Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						job_level_id: z
							.string()
							.nullish()
							.describe(
								'Job level ID Required field scopes: contact:user.job_level:readonly',
							),
						job_family_id: z
							.string()
							.nullish()
							.describe(
								'Job family ID Required field scopes: contact:user.job_family:readonly',
							),
						dotted_line_leader_user_ids: z
							.array(z.string())
							.nullish()
							.describe(
								'dotted_line_leader_info_ids Required field scopes: contact:user.dotted_line_leader_info.read',
							),
					})
					.passthrough()
					.nullish()
					.describe('Event information'),
			})
			.passthrough(),
	},
	'contact.user.deleted_v3': {
		name: 'users.deleted',
		description:
			'Termination (`contact.user.deleted_v3`). This event is triggered when an employee is terminated. The "Access Contacts as an app" is a scope of older version and is not recommended to be requested. Needs one of these scopes: `contact:contact.base:readonly`, `contact:contact:readonly_as_app`, `contact:contact:access_as_app`.',
		event: z
			.object({
				object: z
					.object({
						open_id: z.string().nullish().describe("User's open_id"),
						union_id: z
							.string()
							.nullish()
							.describe('the union id of user User-related ID concepts'),
						user_id: z
							.string()
							.nullish()
							.describe(
								'Unique identifier of the user in a tenant Required field scopes: contact:user.employee_id:readonly',
							),
						name: z
							.string()
							.nullish()
							.describe(
								'User name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						en_name: z
							.string()
							.nullish()
							.describe(
								'English name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						nickname: z
							.string()
							.nullish()
							.describe(
								'Alias Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						email: z
							.string()
							.nullish()
							.describe(
								'Email Required field scopes: contact:user.email:readonly',
							),
						enterprise_email: z
							.string()
							.nullish()
							.describe(
								'enterprise email Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						job_title: z.string().nullish().describe('Job Title'),
						mobile: z
							.string()
							.nullish()
							.describe(
								'Mobile number Required field scopes: contact:user.phone:readonly',
							),
						gender: z
							.number()
							.nullish()
							.describe(
								'Gender Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.gender:readonly contact:contact:access_as_app contact:contact:readonly Values: `0`: Unknown; `1`: Male; `2`: Fe...',
							),
						avatar: z
							.object({
								avatar_72: z
									.string()
									.nullish()
									.describe('Link of profile photo in 72*72 px'),
								avatar_240: z
									.string()
									.nullish()
									.describe('Link of profile photo in 240*240 px'),
								avatar_640: z
									.string()
									.nullish()
									.describe('Link of profile photo in 640*640 px'),
								avatar_origin: z
									.string()
									.nullish()
									.describe('Link of the original profile photo'),
							})
							.passthrough()
							.nullish()
							.describe(
								"User's profile photo Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly",
							),
						status: z
							.object({
								is_frozen: z
									.boolean()
									.nullish()
									.describe('Whether the user is frozen.'),
								is_resigned: z
									.boolean()
									.nullish()
									.describe('Whether the user is terminated.'),
								is_activated: z
									.boolean()
									.nullish()
									.describe('Whether the user is activated.'),
								is_exited: z
									.boolean()
									.nullish()
									.describe(
										"Whether the user is voluntary. The user's status will be automatically changed to terminated after the user has left for a specific time of period.",
									),
								is_unjoin: z
									.boolean()
									.nullish()
									.describe(
										'Whether the user has not joined. The user must confirm in person to join the team.',
									),
							})
							.passthrough()
							.nullish()
							.describe(
								'User status Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						department_ids: z
							.array(z.string())
							.nullish()
							.describe(
								"List of IDs of the user's departments Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.department:readonly contact:contact:access_as_app contact:contact:readonly",
							),
						leader_user_id: z
							.string()
							.nullish()
							.describe(
								"User ID of the user's direct manager Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly",
							),
						city: z
							.string()
							.nullish()
							.describe(
								'City Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						country: z
							.string()
							.nullish()
							.describe(
								'Country Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						work_station: z
							.string()
							.nullish()
							.describe(
								'Seat ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						join_time: z
							.number()
							.nullish()
							.describe(
								'Date of employment Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						employee_no: z
							.string()
							.nullish()
							.describe(
								'Employee ID Required field scopes (Satisfy any): contact:user.employee:readonly contact:user.employee_number:read contact:contact:readonly_as_app contact:contact:access_as_app contact:contact:readonly',
							),
						employee_type: z
							.number()
							.nullish()
							.describe(
								'Employee type Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly Values: `1`: Regular; `2`: Inte...',
							),
						orders: z
							.array(
								z
									.object({
										department_id: z
											.string()
											.nullish()
											.describe(
												'Department ID for the sorting information. The ID value matches the department_id_type in the query parameter. For information about different IDs, see Department IDs.',
											),
										user_order: z
											.number()
											.nullish()
											.describe(
												"The user's ranking in their direct department. A larger value indicates a higher ranking.",
											),
										department_order: z
											.number()
											.nullish()
											.describe(
												"Ranking of the user's departments. A larger value indicates a higher ranking.",
											),
										is_primary_dept: z
											.boolean()
											.nullish()
											.describe(
												"Identifies the user's unique main department. The main department is the department that ranks first among the user's departments (department_order is the max)",
											),
									})
									.passthrough(),
							)
							.nullish()
							.describe(
								'User sorting information Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.department:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						custom_attrs: z
							.array(
								z
									.object({
										type: z
											.string()
											.nullish()
											.describe(
												'Custom field type - `TEXT`: Text - `HREF`: Webpage - `ENUMERATION`: Enumeration - `PICTURE_ENUM`: Image - `GENERIC_USER`: User FAQs about custom fields',
											),
										id: z.string().nullish().describe('Custom field ID'),
										value: z
											.object({
												text: z
													.string()
													.nullish()
													.describe(
														'When the field type is `TEXT`, this parameter defines the field value and is required; when the field type is `HREF`, this parameter defines the webpage title and is required.',
													),
												url: z
													.string()
													.nullish()
													.describe(
														'When the field type is HREF, this parameter defines the default URL. , such as mobile phone jump to applet, PC jump to webpage .',
													),
												pc_url: z
													.string()
													.nullish()
													.describe(
														'When the field type is HREF, this parameter defines URL on the PC.',
													),
												option_id: z
													.string()
													.nullish()
													.describe(
														'When the field type is ENUMERATION or PICTURE_ENUM, this parameter defines the option value.',
													),
												option_value: z
													.string()
													.nullish()
													.describe('Option value'),
												name: z.string().nullish().describe('Name'),
												picture_url: z
													.string()
													.nullish()
													.describe('Image link'),
												generic_user: z
													.object({
														id: z.string().nullish().describe("User's user_id"),
														type: z
															.number()
															.nullish()
															.describe('User type 1: User'),
													})
													.passthrough()
													.nullish()
													.describe(
														'When the field type is GENERIC_USER, this parameter defines the user referenced.',
													),
											})
											.passthrough()
											.nullish()
											.describe('Custom field value'),
									})
									.passthrough(),
							)
							.nullish()
							.describe(
								'Custom properties Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						job_level_id: z
							.string()
							.nullish()
							.describe(
								'Job level ID Required field scopes: contact:user.job_level:readonly',
							),
						job_family_id: z
							.string()
							.nullish()
							.describe(
								'Job family ID Required field scopes: contact:user.job_family:readonly',
							),
						dotted_line_leader_user_ids: z
							.array(z.string())
							.nullish()
							.describe(
								'dotted_line_leader_info_ids Required field scopes: contact:user.dotted_line_leader_info.read',
							),
					})
					.passthrough()
					.nullish()
					.describe('Employee information'),
				old_object: z
					.object({
						department_ids: z
							.array(z.string())
							.nullish()
							.describe(
								"List of IDs of the user's departments Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.department:readonly contact:contact:access_as_app contact:contact:readonly",
							),
						open_id: z.string().nullish().describe("User's open_id"),
					})
					.passthrough()
					.nullish()
					.describe("User's information before the user is deleted"),
			})
			.passthrough(),
	},
	'contact.user.updated_v3': {
		name: 'users.updated',
		description:
			'Employee change (`contact.user.updated_v3`). This event is triggered in case of employee changes. The old_object only displays the original values of updated fields. Needs one of these scopes: `contact:contact.base:readonly`, `contact:contact:readonly_as_app`, `contact:contact:access_as_app`.',
		event: z
			.object({
				object: z
					.object({
						open_id: z.string().nullish().describe("User's open_id"),
						union_id: z
							.string()
							.nullish()
							.describe('the union id of user User-related ID concepts'),
						user_id: z
							.string()
							.nullish()
							.describe(
								'Unique identifier of the user in a tenant Required field scopes: contact:user.employee_id:readonly',
							),
						name: z
							.string()
							.nullish()
							.describe(
								'User name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						en_name: z
							.string()
							.nullish()
							.describe(
								'English name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						nickname: z
							.string()
							.nullish()
							.describe(
								'Alias Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						email: z
							.string()
							.nullish()
							.describe(
								'Email Required field scopes: contact:user.email:readonly',
							),
						enterprise_email: z
							.string()
							.nullish()
							.describe(
								'enterprise email Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						job_title: z.string().nullish().describe('Job Title'),
						mobile: z
							.string()
							.nullish()
							.describe(
								'Mobile number Required field scopes: contact:user.phone:readonly',
							),
						gender: z
							.number()
							.nullish()
							.describe(
								'Gender Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.gender:readonly contact:contact:access_as_app contact:contact:readonly Values: `0`: Unknown; `1`: Male; `2`: Fe...',
							),
						avatar: z
							.object({
								avatar_72: z
									.string()
									.nullish()
									.describe('Link of profile photo in 72*72 px'),
								avatar_240: z
									.string()
									.nullish()
									.describe('Link of profile photo in 240*240 px'),
								avatar_640: z
									.string()
									.nullish()
									.describe('Link of profile photo in 640*640 px'),
								avatar_origin: z
									.string()
									.nullish()
									.describe('Link of the original profile photo'),
							})
							.passthrough()
							.nullish()
							.describe(
								"User's profile photo Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly",
							),
						status: z
							.object({
								is_frozen: z
									.boolean()
									.nullish()
									.describe('Whether the user is frozen.'),
								is_resigned: z
									.boolean()
									.nullish()
									.describe('Whether the user is terminated.'),
								is_activated: z
									.boolean()
									.nullish()
									.describe('Whether the user is activated.'),
								is_exited: z
									.boolean()
									.nullish()
									.describe(
										"Whether the user is voluntary. The user's status will be automatically changed to terminated after the user has left for a specific time of period.",
									),
								is_unjoin: z
									.boolean()
									.nullish()
									.describe(
										'Whether the user has not joined. The user must confirm in person to join the team.',
									),
							})
							.passthrough()
							.nullish()
							.describe(
								'User status Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						department_ids: z
							.array(z.string())
							.nullish()
							.describe(
								"List of IDs of the user's departments Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.department:readonly contact:contact:access_as_app contact:contact:readonly",
							),
						leader_user_id: z
							.string()
							.nullish()
							.describe(
								"User ID of the user's direct manager Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly",
							),
						city: z
							.string()
							.nullish()
							.describe(
								'City Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						country: z
							.string()
							.nullish()
							.describe(
								'Country Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						work_station: z
							.string()
							.nullish()
							.describe(
								'Seat ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						join_time: z
							.number()
							.nullish()
							.describe(
								'Date of employment Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						employee_no: z
							.string()
							.nullish()
							.describe(
								'Employee ID Required field scopes (Satisfy any): contact:user.employee:readonly contact:user.employee_number:read contact:contact:readonly_as_app contact:contact:access_as_app contact:contact:readonly',
							),
						employee_type: z
							.number()
							.nullish()
							.describe(
								'Employee type Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly Values: `1`: Regular; `2`: Inte...',
							),
						orders: z
							.array(
								z
									.object({
										department_id: z
											.string()
											.nullish()
											.describe(
												'Department ID for the sorting information. The ID value matches the department_id_type in the query parameter. For information about different IDs, see Department IDs.',
											),
										user_order: z
											.number()
											.nullish()
											.describe(
												"The user's ranking in their direct department. A larger value indicates a higher ranking.",
											),
										department_order: z
											.number()
											.nullish()
											.describe(
												"Ranking of the user's departments. A larger value indicates a higher ranking.",
											),
										is_primary_dept: z
											.boolean()
											.nullish()
											.describe(
												"Identifies the user's unique main department. The main department is the department that ranks first among the user's departments (department_order is the max)",
											),
									})
									.passthrough(),
							)
							.nullish()
							.describe(
								'User sorting information Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.department:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						custom_attrs: z
							.array(
								z
									.object({
										type: z
											.string()
											.nullish()
											.describe(
												'Custom field type - `TEXT`: Text - `HREF`: Webpage - `ENUMERATION`: Enumeration - `PICTURE_ENUM`: Image - `GENERIC_USER`: User FAQs about custom fields',
											),
										id: z.string().nullish().describe('Custom field ID'),
										value: z
											.object({
												text: z
													.string()
													.nullish()
													.describe(
														'When the field type is `TEXT`, this parameter defines the field value and is required; when the field type is `HREF`, this parameter defines the webpage title and is required.',
													),
												url: z
													.string()
													.nullish()
													.describe(
														'When the field type is HREF, this parameter defines the default URL. , such as mobile phone jump to applet, PC jump to webpage .',
													),
												pc_url: z
													.string()
													.nullish()
													.describe(
														'When the field type is HREF, this parameter defines URL on the PC.',
													),
												option_id: z
													.string()
													.nullish()
													.describe(
														'When the field type is ENUMERATION or PICTURE_ENUM, this parameter defines the option value.',
													),
												option_value: z
													.string()
													.nullish()
													.describe('Option value'),
												name: z.string().nullish().describe('Name'),
												picture_url: z
													.string()
													.nullish()
													.describe('Image link'),
												generic_user: z
													.object({
														id: z.string().nullish().describe("User's user_id"),
														type: z
															.number()
															.nullish()
															.describe('User type 1: User'),
													})
													.passthrough()
													.nullish()
													.describe(
														'When the field type is GENERIC_USER, this parameter defines the user referenced.',
													),
											})
											.passthrough()
											.nullish()
											.describe('Custom field value'),
									})
									.passthrough(),
							)
							.nullish()
							.describe(
								'Custom properties Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						job_level_id: z
							.string()
							.nullish()
							.describe(
								'Job level ID Required field scopes: contact:user.job_level:readonly',
							),
						job_family_id: z
							.string()
							.nullish()
							.describe(
								'Job family ID Required field scopes: contact:user.job_family:readonly',
							),
						dotted_line_leader_user_ids: z
							.array(z.string())
							.nullish()
							.describe(
								'dotted_line_leader_info_ids Required field scopes: contact:user.dotted_line_leader_info.read',
							),
					})
					.passthrough()
					.nullish()
					.describe('New information'),
				old_object: z
					.object({
						open_id: z.string().nullish().describe("User's open_id"),
						union_id: z
							.string()
							.nullish()
							.describe('the union id of user User-related ID concepts'),
						user_id: z
							.string()
							.nullish()
							.describe(
								'Unique identifier of the user in a tenant Required field scopes: contact:user.employee_id:readonly',
							),
						name: z
							.string()
							.nullish()
							.describe(
								'User name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						en_name: z
							.string()
							.nullish()
							.describe(
								'English name Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						nickname: z
							.string()
							.nullish()
							.describe(
								'Alias Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						email: z
							.string()
							.nullish()
							.describe(
								'Email Required field scopes: contact:user.email:readonly',
							),
						job_title: z.string().nullish().describe('Job Title'),
						mobile: z
							.string()
							.nullish()
							.describe(
								'Mobile number Required field scopes: contact:user.phone:readonly',
							),
						gender: z
							.number()
							.nullish()
							.describe(
								'Gender Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.gender:readonly contact:contact:access_as_app contact:contact:readonly Values: `0`: Unknown; `1`: Male; `2`: Fe...',
							),
						avatar: z
							.object({
								avatar_72: z
									.string()
									.nullish()
									.describe('Link of profile photo in 72*72 px'),
								avatar_240: z
									.string()
									.nullish()
									.describe('Link of profile photo in 240*240 px'),
								avatar_640: z
									.string()
									.nullish()
									.describe('Link of profile photo in 640*640 px'),
								avatar_origin: z
									.string()
									.nullish()
									.describe('Link of the original profile photo'),
							})
							.passthrough()
							.nullish()
							.describe(
								"User's profile photo Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.base:readonly contact:contact:access_as_app contact:contact:readonly",
							),
						status: z
							.object({
								is_frozen: z
									.boolean()
									.nullish()
									.describe('Whether the user is frozen.'),
								is_resigned: z
									.boolean()
									.nullish()
									.describe('Whether the user is terminated.'),
								is_activated: z
									.boolean()
									.nullish()
									.describe('Whether the user is activated.'),
								is_exited: z
									.boolean()
									.nullish()
									.describe(
										"Whether the user is voluntary. The user's status will be automatically changed to terminated after the user has left for a specific time of period.",
									),
								is_unjoin: z
									.boolean()
									.nullish()
									.describe(
										'Whether the user has not joined. The user must confirm in person to join the team.',
									),
							})
							.passthrough()
							.nullish()
							.describe(
								'User status Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						department_ids: z
							.array(z.string())
							.nullish()
							.describe(
								"List of IDs of the user's departments Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.department:readonly contact:contact:access_as_app contact:contact:readonly",
							),
						leader_user_id: z
							.string()
							.nullish()
							.describe(
								"User ID of the user's direct manager Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly",
							),
						city: z
							.string()
							.nullish()
							.describe(
								'City Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						country: z
							.string()
							.nullish()
							.describe(
								'Country Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						work_station: z
							.string()
							.nullish()
							.describe(
								'Seat ID Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						join_time: z
							.number()
							.nullish()
							.describe(
								'Date of employment Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						employee_no: z
							.string()
							.nullish()
							.describe(
								'Employee ID Required field scopes (Satisfy any): contact:user.employee:readonly contact:user.employee_number:read contact:contact:readonly_as_app contact:contact:access_as_app contact:contact:readonly',
							),
						employee_type: z
							.number()
							.nullish()
							.describe(
								'Employee type Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly Values: `1`: Regular; `2`: Inte...',
							),
						orders: z
							.array(
								z
									.object({
										department_id: z
											.string()
											.nullish()
											.describe(
												'Department ID for the sorting information. The ID value matches the department_id_type in the query parameter. For information about different IDs, see Department IDs.',
											),
										user_order: z
											.number()
											.nullish()
											.describe(
												"The user's ranking in their direct department. A larger value indicates a higher ranking.",
											),
										department_order: z
											.number()
											.nullish()
											.describe(
												"Ranking of the user's departments. A larger value indicates a higher ranking.",
											),
										is_primary_dept: z
											.boolean()
											.nullish()
											.describe(
												"Identifies the user's unique main department. The main department is the department that ranks first among the user's departments (department_order is the max)",
											),
									})
									.passthrough(),
							)
							.nullish()
							.describe(
								'User sorting information Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.department:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						custom_attrs: z
							.array(
								z
									.object({
										type: z
											.string()
											.nullish()
											.describe(
												'Custom field type - `TEXT`: Text - `HREF`: Webpage - `ENUMERATION`: Enumeration - `PICTURE_ENUM`: Image - `GENERIC_USER`: User FAQs about custom fields',
											),
										id: z.string().nullish().describe('Custom field ID'),
										value: z
											.object({
												text: z
													.string()
													.nullish()
													.describe(
														'When the field type is `TEXT`, this parameter defines the field value and is required; when the field type is `HREF`, this parameter defines the webpage title and is required.',
													),
												url: z
													.string()
													.nullish()
													.describe(
														'When the field type is HREF, this parameter defines the default URL. , such as mobile phone jump to applet, PC jump to webpage .',
													),
												pc_url: z
													.string()
													.nullish()
													.describe(
														'When the field type is HREF, this parameter defines URL on the PC.',
													),
												option_id: z
													.string()
													.nullish()
													.describe(
														'When the field type is ENUMERATION or PICTURE_ENUM, this parameter defines the option value.',
													),
												option_value: z
													.string()
													.nullish()
													.describe('Option value'),
												name: z.string().nullish().describe('Name'),
												picture_url: z
													.string()
													.nullish()
													.describe('Image link'),
												generic_user: z
													.object({
														id: z.string().nullish().describe("User's user_id"),
														type: z
															.number()
															.nullish()
															.describe('User type 1: User'),
													})
													.passthrough()
													.nullish()
													.describe(
														'When the field type is GENERIC_USER, this parameter defines the user referenced.',
													),
											})
											.passthrough()
											.nullish()
											.describe('Custom field value'),
									})
									.passthrough(),
							)
							.nullish()
							.describe(
								'Custom properties Required field scopes (Satisfy any): contact:contact:readonly_as_app contact:user.employee:readonly contact:contact:access_as_app contact:contact:readonly',
							),
						job_level_id: z
							.string()
							.nullish()
							.describe(
								'Job level ID Required field scopes: contact:user.job_level:readonly',
							),
						job_family_id: z
							.string()
							.nullish()
							.describe(
								'Job family ID Required field scopes: contact:user.job_family:readonly',
							),
						dotted_line_leader_user_ids: z
							.array(z.string())
							.nullish()
							.describe(
								'dotted_line_leader_info_ids Required field scopes: contact:user.dotted_line_leader_info.read',
							),
					})
					.passthrough()
					.nullish()
					.describe('Original information'),
			})
			.passthrough(),
	},
} as const;

export type LarkEventType = keyof typeof LARK_EVENTS;
