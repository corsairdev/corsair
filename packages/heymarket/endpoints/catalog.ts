// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';
import { filterSet } from './filter';

const countOutput = z.string().regex(/^\d+$/);

const operations = {
	'inboxes.list': define(
		'GET',
		'/v1/inboxes',
		{},
		z.array(
			z.looseObject({
				allowed_domains: z.array(z.string()).nullish(),
				auto_assignable: z.boolean().nullish(),
				bco_chats: z.boolean().nullish(),
				forward_number: z.string().nullish(),
				id: z.number().nullish(),
				invited: z.array(z.string()).nullish(),
				members: z.array(z.number()).nullish(),
				name: z.string().nullish(),
				op: z.string().nullish(),
				phone: z.string().nullish(),
				phones: z.array(z.string()).nullish(),
				rev: z.number().nullish(),
				team: z.number().nullish(),
				widget_code: z.string().nullish(),
				widget_settings: z
					.looseObject({
						background_color: z.string().nullish(),
						button_color: z.string().nullish(),
						fab_background_color: z.string().nullish(),
						fab_text_color: z.string().nullish(),
						message: z.string().nullish(),
						name: z.string().nullish(),
						phone: z.string().nullish(),
						position: z.number().nullish(),
						preview_enabled: z.boolean().nullish(),
						title_background_color: z.string().nullish(),
						title_text_color: z.string().nullish(),
						tos: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		{ read: true },
	),
	'users.updateMany': define(
		'POST',
		'/v1/users/update',
		{
			body: z.strictObject({
				users: z
					.array(
						z.strictObject({
							id: z.int().optional(),
							first_name: z.string().optional(),
							last_name: z.string().optional(),
							email: z.string().optional(),
							phone: z.string().optional(),
							role_id: z.int().optional(),
						}),
					)
					.optional(),
			}),
		},
		z.looseObject({
			memberships: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						phone: z.string().nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						role_id: z.number().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						user_created_at: z.string().nullish(),
						user_updated_at: z.string().nullish(),
						team_id: z.number().nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: true, read: false },
	),
	'userGroups.list': define(
		'POST',
		'/v1/user-groups',
		{
			body: z
				.strictObject({ group_ids: z.array(z.int()).optional() })
				.optional(),
		},
		z.looseObject({
			user_groups: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						member_ids: z.array(z.number()).nullish(),
						members: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									phone: z.unknown().nullish(),
									name: z.unknown().nullish(),
									email: z.unknown().nullish(),
									role_id: z.unknown().nullish(),
									created_at: z.unknown().nullish(),
									updated_at: z.unknown().nullish(),
									user_created_at: z.unknown().nullish(),
									user_updated_at: z.unknown().nullish(),
									team_id: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: true, read: true },
	),
	'inboxes.updateMembers': define(
		'POST',
		'/v1/inbox/update_members',
		{
			body: z.strictObject({
				inbox_id: z.int(),
				add_emails: z.array(z.string()).optional(),
				remove_emails: z.array(z.string()).optional(),
				add_group_ids: z.array(z.int()).optional(),
				remove_group_ids: z.array(z.int()).optional(),
			}),
		},
		z.looseObject({
			inbox: z
				.looseObject({
					id: z.number().nullish(),
					name: z.string().nullish(),
					team_id: z.number().nullish(),
					phone: z.string().nullish(),
					phones: z.array(z.string()).nullish(),
					forward_number: z.string().nullish(),
					member_emails: z.array(z.string()).nullish(),
					invited_emails: z.array(z.string()).nullish(),
					group_ids: z.array(z.number()).nullish(),
					members: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullish(),
								role_id: z.number().nullish(),
								email: z.string().nullish(),
							}),
						)
						.nullish(),
					business_hours: z.looseObject({}).nullish(),
					created_at: z.string().nullish(),
				})
				.nullish(),
			add_emails_not_found: z.array(z.string()).nullish(),
			remove_emails_not_found: z.array(z.string()).nullish(),
			add_group_ids_not_found: z.array(z.number()).nullish(),
			remove_group_ids_not_found: z.array(z.number()).nullish(),
			errors: z
				.array(
					z.looseObject({
						error: z.string().nullish(),
						details: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: true, read: false },
	),
	'teams.get': define(
		'GET',
		'/v1/team',
		{},
		z.looseObject({
			id: z.number().nullish(),
			name: z.string().nullish(),
			list_size: z.number().nullish(),
			members: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
						role: z.string().nullish(),
					}),
				)
				.nullish(),
			mcp_disabled: z.boolean().nullish(),
			mcp_disabled_by_heymarket: z.boolean().nullish(),
			outbound_attachments_disabled: z.boolean().nullish(),
			link_shortening_prompt_disabled: z.boolean().nullish(),
		}),
		{ read: true },
	),
	'contacts.createPhone': define(
		'POST',
		'/v1/contact',
		{
			body: z.strictObject({
				avatar: z.url({ protocol: /^https?$/ }).optional(),
				custom: z.record(z.string(), z.json()).optional(),
				display_name: z.string().optional(),
				email: z.email().optional(),
				first: z.string().optional(),
				last: z.string().optional(),
				phone: z.string(),
				external_id: z.string().optional(),
				type: z.string().optional(),
				timezone: z.string().optional(),
				assignee_id: z.int().optional(),
				tags: z
					.array(z.strictObject({ tag_id: z.int().optional() }))
					.optional(),
				is_opted_out: z.boolean().optional(),
			}),
		},
		z.looseObject({
			id: z.number().nullish(),
			rev: z.number().nullish(),
			uuid: z.string().nullish(),
		}),
		{ body: true, read: false },
	),
	'contacts.deleteById': define(
		'DELETE',
		'/v1/contact/{id}',
		{ id: z.int() },
		z.string(),
		{ read: false },
	),
	'contacts.getById': define(
		'GET',
		'/v1/contact/{id}',
		{ id: z.int() },
		z.looseObject({
			avatar: z.string().nullish(),
			inbox_opt_outs: z
				.array(
					z.looseObject({
						inbox_id: z.number().nullish(),
						set_from_contact: z.boolean().nullish(),
					}),
				)
				.nullish(),
			is_opted_out: z.boolean().nullish(),
			global_opt_out: z.boolean().nullish(),
			created: z.string().nullish(),
			creator_id: z.number().nullish(),
			custom: z.record(z.string(), z.json()).nullish(),
			display_name: z.string().nullish(),
			email: z.string().nullish(),
			external_id: z.string().nullish(),
			external_ref: z.string().nullish(),
			first: z.string().nullish(),
			id: z.number().nullish(),
			inbox_id: z.number().nullish(),
			last: z.string().nullish(),
			note: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
						text: z.string().nullish(),
						user_id: z.number().nullish(),
					}),
				)
				.nullish(),
			op: z.string().nullish(),
			parent_id: z.number().nullish(),
			phone: z.string().nullish(),
			rev: z.number().nullish(),
			shared: z.boolean().nullish(),
			team_id: z.number().nullish(),
			type: z.string().nullish(),
			updated: z.string().nullish(),
			assigned_user_id: z.number().nullish(),
			tags: z.array(z.unknown()).nullish(),
		}),
		{ read: true },
	),
	'contacts.updateById': define(
		'PUT',
		'/v1/contact/{id}',
		{
			id: z.int(),
			overwrite: z.boolean().optional(),
			body: z.strictObject({
				avatar: z.url({ protocol: /^https?$/ }).optional(),
				custom: z.record(z.string(), z.json()).optional(),
				display_name: z.string().optional(),
				email: z.email().optional(),
				first: z.string().optional(),
				last: z.string().optional(),
				phone: z.string(),
				external_id: z.string().optional(),
				type: z.string().optional(),
				timezone: z.string().optional(),
				assignee_id: z.int().optional(),
				tags: z
					.array(z.strictObject({ tag_id: z.int().optional() }))
					.optional(),
				is_opted_out: z.boolean().optional(),
			}),
		},
		z.looseObject({
			id: z.number().nullish(),
			rev: z.number().nullish(),
			uuid: z.string().nullish(),
		}),
		{ query: ['overwrite'], body: true, read: false },
	),
	'contactFields.list': define(
		'POST',
		'/v1/contact-fields',
		{
			body: z.strictObject({
				archived: z.boolean().optional(),
				ascending: z.boolean().optional(),
				assigned: z.int().optional(),
				date: z.string().optional(),
				filter: z.string().optional(),
				filters: z.record(z.string(), z.json()).optional(),
				id: z.int().optional(),
				limit: z.int().optional(),
				order: z.string().optional(),
				page: z.int().optional(),
				parent_id: z.int().optional(),
			}),
		},
		z.array(
			z.looseObject({
				id: z.number().nullish(),
				op: z.string().nullish(),
				rev: z.number().nullish(),
				tid: z.number().nullish(),
				title: z.string().nullish(),
				uid: z.number().nullish(),
			}),
		),
		{ body: true, read: true },
	),
	'contactFields.createMany': define(
		'POST',
		'/v1/contacts/fields',
		{ body: z.array(z.strictObject({ title: z.string() })) },
		z.array(
			z.looseObject({
				id: z.number().nullish(),
				title: z.string().nullish(),
				duplicate: z.boolean().nullish(),
			}),
		),
		{ body: true, read: false },
	),
	'contacts.lookup': define(
		'POST',
		'/v1/contact/get',
		{
			body: z.strictObject({
				phone: z.string().optional(),
				external_id: z.string().optional(),
				type: z.string().optional(),
			}),
		},
		z.looseObject({
			avatar: z.string().nullish(),
			inbox_opt_outs: z
				.array(
					z.looseObject({
						inbox_id: z.number().nullish(),
						set_from_contact: z.boolean().nullish(),
					}),
				)
				.nullish(),
			is_opted_out: z.boolean().nullish(),
			global_opt_out: z.boolean().nullish(),
			created: z.string().nullish(),
			creator_id: z.number().nullish(),
			custom: z.record(z.string(), z.json()).nullish(),
			display_name: z.string().nullish(),
			email: z.string().nullish(),
			external_id: z.string().nullish(),
			external_ref: z.string().nullish(),
			first: z.string().nullish(),
			id: z.number().nullish(),
			inbox_id: z.number().nullish(),
			last: z.string().nullish(),
			note: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
						text: z.string().nullish(),
						user_id: z.number().nullish(),
					}),
				)
				.nullish(),
			op: z.string().nullish(),
			parent_id: z.number().nullish(),
			phone: z.string().nullish(),
			rev: z.number().nullish(),
			shared: z.boolean().nullish(),
			team_id: z.number().nullish(),
			type: z.string().nullish(),
			updated: z.string().nullish(),
			assigned_user_id: z.number().nullish(),
			tags: z.array(z.unknown()).nullish(),
		}),
		{ body: true, read: true },
	),
	'contacts.listByCursor': define(
		'POST',
		'/v1/contacts',
		{
			body: z.strictObject({
				archived: z.boolean().optional(),
				ascending: z.boolean().optional(),
				assigned: z.int().optional(),
				date: z.string().optional(),
				filter: z.string().optional(),
				filters: z.record(z.string(), z.json()).optional(),
				id: z.int().optional(),
				limit: z.int().optional(),
				order: z.string().optional(),
				page: z.int().optional(),
				parent_id: z.int().optional(),
			}),
		},
		z.array(
			z.looseObject({
				avatar: z.string().nullish(),
				inbox_opt_outs: z
					.array(
						z.looseObject({
							inbox_id: z.number().nullish(),
							set_from_contact: z.boolean().nullish(),
						}),
					)
					.nullish(),
				is_opted_out: z.boolean().nullish(),
				global_opt_out: z.boolean().nullish(),
				created: z.string().nullish(),
				creator_id: z.number().nullish(),
				custom: z.record(z.string(), z.json()).nullish(),
				display_name: z.string().nullish(),
				email: z.string().nullish(),
				external_id: z.string().nullish(),
				external_ref: z.string().nullish(),
				first: z.string().nullish(),
				id: z.number().nullish(),
				inbox_id: z.number().nullish(),
				last: z.string().nullish(),
				note: z
					.array(
						z.looseObject({
							date: z.string().nullish(),
							id: z.string().nullish(),
							name: z.string().nullish(),
							text: z.string().nullish(),
							user_id: z.number().nullish(),
						}),
					)
					.nullish(),
				op: z.string().nullish(),
				parent_id: z.number().nullish(),
				phone: z.string().nullish(),
				rev: z.number().nullish(),
				shared: z.boolean().nullish(),
				team_id: z.number().nullish(),
				type: z.string().nullish(),
				updated: z.string().nullish(),
				assigned_user_id: z.number().nullish(),
				tags: z.array(z.unknown()).nullish(),
			}),
		),
		{ body: true, read: true },
	),
	'contacts.count': define(
		'POST',
		'/v1/contacts/count',
		{
			body: z.strictObject({
				archived: z.boolean().optional(),
				ascending: z.boolean().optional(),
				assigned: z.int().optional(),
				date: z.string().optional(),
				filter: z.string().optional(),
				filters: z.record(z.string(), z.json()).optional(),
				id: z.int().optional(),
				limit: z.int().optional(),
				order: z.string().optional(),
				page: z.int().optional(),
				parent_id: z.int().optional(),
			}),
		},
		countOutput,
		{ body: true, read: true, countText: true },
	),
	'contactStatus.get': define(
		'POST',
		'/v1/contact/status',
		{
			body: z.strictObject({
				id: z.int().optional(),
				phone: z.string().optional(),
			}),
		},
		z.looseObject({
			id: z.number().nullish(),
			phone: z.string().nullish(),
			unsubscribed: z.boolean().nullish(),
			unsubscribed_contact: z.boolean().nullish(),
			unsubscribed_admin: z.boolean().nullish(),
			blocked: z.boolean().nullish(),
			inbox_opt_outs: z
				.array(
					z.looseObject({
						inbox_id: z.number().nullish(),
						set_from_contact: z.boolean().nullish(),
					}),
				)
				.nullish(),
			global_opt_out: z.boolean().nullish(),
		}),
		{ body: true, read: true },
	),
	'contactStatus.update': define(
		'POST',
		'/v1/contact/set_status',
		{
			body: z.strictObject({
				id: z.int().optional(),
				phone: z.string().optional(),
				status: z
					.enum([
						'active',
						'blocked',
						'unblocked',
						'subscribed',
						'unsubscribed',
					])
					.optional(),
				inbox_ids: z.array(z.int()).optional(),
				user_id: z.int().optional(),
			}),
		},
		z.union([
			z.string(),
			z.looseObject({ applied_scope: z.string().nullish() }),
		]),
		{ body: true, read: false },
	),
	'subscriptions.unsubscribe': define(
		'POST',
		'/v1/unsubscribe',
		{
			body: z.strictObject({
				number: z.string(),
				inbox_ids: z.array(z.int()).optional(),
				user_id: z.int().optional(),
			}),
		},
		z.union([
			z.string(),
			z.looseObject({
				opted_out_inbox_ids: z.array(z.number()).nullish(),
				applied_scope: z.string().nullish(),
			}),
		]),
		{ body: true, read: false },
	),
	'subscriptions.subscribe': define(
		'DELETE',
		'/v1/unsubscribe/{number}',
		{
			number: z.string(),
			inbox_id: z.array(z.int()).optional(),
			user_id: z.int().optional(),
		},
		z.union([
			z.string(),
			z.looseObject({
				opted_in_inbox_ids: z.array(z.number()).nullish(),
				applied_scope: z.string().nullish(),
			}),
		]),
		{ query: ['inbox_id', 'user_id'], read: false },
	),
	'subscriptions.list': define(
		'POST',
		'/v1/unsubscribed_numbers',
		{
			body: z.strictObject({
				date: z.iso.datetime({ offset: true }).optional(),
				id: z.int().optional(),
				limit: z.int().optional(),
			}),
		},
		z.array(
			z.looseObject({
				id: z.number().nullish(),
				op: z.string().nullish(),
				team_id: z.number().nullish(),
				user_id: z.number().nullish(),
				number: z.string().nullish(),
				target: z.string().nullish(),
				set_from_contact: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				double_optin_restricted: z.boolean().nullish(),
				inbox_id: z.number().nullish(),
				inbox_scoped: z.boolean().nullish(),
			}),
		),
		{ body: true, read: true },
	),
	'subscriptions.count': define(
		'POST',
		'/v1/unsubscribed_numbers/count',
		{
			body: z.strictObject({
				date: z.iso.datetime({ offset: true }).optional(),
				id: z.int().optional(),
			}),
		},
		z.looseObject({ count: z.number().nullish() }),
		{ body: true, read: true },
	),
	'subscriptions.lookupMany': define(
		'POST',
		'/v1/bulk/unsubscribe_status',
		{
			body: z.strictObject({
				numbers: z.array(z.string()).optional(),
				target: z.string().optional(),
			}),
		},
		z.looseObject({
			unsubscribed_numbers: z
				.array(
					z.looseObject({
						number: z.string().nullish(),
						is_unsubscribed: z.boolean().nullish(),
						set_from_contact: z.boolean().nullish(),
						inbox_opt_outs: z
							.array(
								z.looseObject({
									inbox_id: z.unknown().nullish(),
									set_from_contact: z.unknown().nullish(),
								}),
							)
							.nullish(),
						global_opt_out: z.boolean().nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: true, read: true },
	),
	'subscriptions.unsubscribeMany': define(
		'POST',
		'/v1/bulk/unsubscribe',
		{
			body: z.strictObject({
				phone_numbers: z.array(z.string()),
				inbox_ids: z.array(z.int()).optional(),
				user_id: z.int().optional(),
			}),
		},
		z.looseObject({
			total_requested: z.number().nullish(),
			total_opted_out: z.number().nullish(),
			total_skipped: z.number().nullish(),
			failed_phone_numbers: z.array(z.string()).nullish(),
			failed_inbox_ids: z.array(z.number()).nullish(),
			partial: z.boolean().nullish(),
			applied_scope: z.string().nullish(),
		}),
		{ body: true, read: false },
	),
	'contacts.createPhones': define(
		'POST',
		'/v1/batch/contacts',
		{
			overwrite: z.boolean().optional(),
			body: z.array(
				z.strictObject({
					avatar: z.url({ protocol: /^https?$/ }).optional(),
					custom: z.record(z.string(), z.json()).optional(),
					display_name: z.string().optional(),
					email: z.email().optional(),
					first: z.string().optional(),
					last: z.string().optional(),
					phone: z.string(),
					external_id: z.string().optional(),
					type: z.string().optional(),
					timezone: z.string().optional(),
					assignee_id: z.int().optional(),
					tags: z
						.array(z.strictObject({ tag_id: z.int().optional() }))
						.optional(),
					is_opted_out: z.boolean().optional(),
				}),
			),
		},
		z.array(
			z.looseObject({
				avatar: z.string().nullish(),
				inbox_opt_outs: z
					.array(
						z.looseObject({
							inbox_id: z.number().nullish(),
							set_from_contact: z.boolean().nullish(),
						}),
					)
					.nullish(),
				is_opted_out: z.boolean().nullish(),
				global_opt_out: z.boolean().nullish(),
				created: z.string().nullish(),
				creator_id: z.number().nullish(),
				custom: z.record(z.string(), z.json()).nullish(),
				display_name: z.string().nullish(),
				email: z.string().nullish(),
				external_id: z.string().nullish(),
				external_ref: z.string().nullish(),
				first: z.string().nullish(),
				id: z.number().nullish(),
				inbox_id: z.number().nullish(),
				last: z.string().nullish(),
				note: z
					.array(
						z.looseObject({
							date: z.string().nullish(),
							id: z.string().nullish(),
							name: z.string().nullish(),
							text: z.string().nullish(),
							user_id: z.number().nullish(),
						}),
					)
					.nullish(),
				op: z.string().nullish(),
				parent_id: z.number().nullish(),
				phone: z.string().nullish(),
				rev: z.number().nullish(),
				shared: z.boolean().nullish(),
				team_id: z.number().nullish(),
				type: z.string().nullish(),
				updated: z.string().nullish(),
				assigned_user_id: z.number().nullish(),
				tags: z.array(z.unknown()).nullish(),
			}),
		),
		{ query: ['overwrite'], body: true, read: false },
	),
	'conversations.list': define(
		'POST',
		'/v1/conversations',
		{
			body: z.strictObject({
				archived: z.boolean().optional(),
				ascending: z.boolean().optional(),
				assigned: z.int().optional(),
				date: z.string().optional(),
				filter: z.string().optional(),
				filters: z.record(z.string(), z.json()).optional(),
				id: z.int().optional(),
				limit: z.int().optional(),
				order: z.string().optional(),
				page: z.int().optional(),
				parent_id: z.int().optional(),
			}),
		},
		z.array(
			z.looseObject({
				assigned: z.number().nullish(),
				blocked: z.boolean().nullish(),
				channel: z.string().nullish(),
				created: z.string().nullish(),
				creator: z.number().nullish(),
				email_noti: z.boolean().nullish(),
				id: z.number().nullish(),
				inbox: z.number().nullish(),
				last_inbound: z.number().nullish(),
				local_id: z.string().nullish(),
				members: z
					.array(
						z.looseObject({
							id: z.number().nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				muted: z.boolean().nullish(),
				name: z.string().nullish(),
				noreply: z.string().nullish(),
				op: z.string().nullish(),
				read: z.number().nullish(),
				replied: z.boolean().nullish(),
				snooze_till: z.string().nullish(),
				status: z.string().nullish(),
				super: z.number().nullish(),
				support: z.boolean().nullish(),
				target: z.string().nullish(),
				type: z.string().nullish(),
				updated: z.string().nullish(),
			}),
		),
		{ body: true, read: true },
	),
	'conversations.count': define(
		'POST',
		'/v1/conversations/count',
		{
			body: z.strictObject({
				archived: z.boolean().optional(),
				ascending: z.boolean().optional(),
				assigned: z.int().optional(),
				date: z.string().optional(),
				filter: z.string().optional(),
				filters: z.record(z.string(), z.json()).optional(),
				id: z.int().optional(),
				limit: z.int().optional(),
				order: z.string().optional(),
				page: z.int().optional(),
				parent_id: z.int().optional(),
			}),
		},
		countOutput,
		{ body: true, read: true, countText: true },
	),
	'conversations.markRead': define(
		'POST',
		'/v1/conversations/read',
		{
			body: z.strictObject({
				inbox_id: z.int().optional(),
				user_id: z.int().optional(),
				target: z.string().optional(),
				targets: z.array(z.string()).optional(),
				reassign_id: z.int().optional(),
			}),
		},
		z.string(),
		{ body: true, read: false },
	),
	'conversations.reassign': define(
		'POST',
		'/v1/conversations/reassign',
		{
			body: z.strictObject({
				inbox_id: z.int().optional(),
				user_id: z.int().optional(),
				target: z.string().optional(),
				targets: z.array(z.string()).optional(),
				reassign_id: z.int().optional(),
			}),
		},
		z.string(),
		{ body: true, read: false },
	),
	'conversations.markUnread': define(
		'POST',
		'/v1/conversations/unread',
		{
			body: z.strictObject({
				inbox_id: z.int().optional(),
				user_id: z.int().optional(),
				target: z.string().optional(),
				targets: z.array(z.string()).optional(),
				reassign_id: z.int().optional(),
			}),
		},
		z.string(),
		{ body: true, read: false },
	),
	'conversations.get': define(
		'GET',
		'/v1/conversations/{id}',
		{ id: z.int() },
		z.looseObject({
			assigned: z.number().nullish(),
			blocked: z.boolean().nullish(),
			channel: z.string().nullish(),
			created: z.string().nullish(),
			creator: z.number().nullish(),
			email_noti: z.boolean().nullish(),
			id: z.number().nullish(),
			inbox: z.number().nullish(),
			last_inbound: z.number().nullish(),
			local_id: z.string().nullish(),
			members: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			muted: z.boolean().nullish(),
			name: z.string().nullish(),
			noreply: z.string().nullish(),
			op: z.string().nullish(),
			read: z.number().nullish(),
			replied: z.boolean().nullish(),
			snooze_till: z.string().nullish(),
			status: z.string().nullish(),
			super: z.number().nullish(),
			support: z.boolean().nullish(),
			target: z.string().nullish(),
			type: z.string().nullish(),
			updated: z.string().nullish(),
		}),
		{ read: true },
	),
	'conversations.open': define(
		'POST',
		'/v1/conversations/open',
		{
			body: z.strictObject({
				chat_id: z.int().optional(),
				inbox_id: z.int().optional(),
				target: z.string().optional(),
				targets: z.array(z.string()).optional(),
				user_id: z.int().optional(),
			}),
		},
		z.string(),
		{ body: true, read: false },
	),
	'conversations.close': define(
		'POST',
		'/v1/conversations/close',
		{
			body: z.strictObject({
				chat_id: z.int().optional(),
				inbox_id: z.int().optional(),
				target: z.string().optional(),
				targets: z.array(z.string()).optional(),
				user_id: z.int().optional(),
			}),
		},
		z.string(),
		{ body: true, read: false },
	),
	'conversations.transfer': define(
		'POST',
		'/v1/conversations/transfer',
		{
			body: z.strictObject({
				conversation_id: z.int().optional(),
				transfer_inbox_id: z.int().optional(),
			}),
		},
		z.string(),
		{ body: true, read: false },
	),
	'messages.getHistory': define(
		'GET',
		'/v1/messages',
		{
			phoneNumber: z.string(),
			inboxID: z.int(),
			timestamp: z.int().optional(),
		},
		z.array(
			z.looseObject({
				author: z.string().nullish(),
				broadcast_id: z.number().nullish(),
				conversation: z
					.looseObject({
						assigned: z.number().nullish(),
						blocked: z.boolean().nullish(),
						channel: z.string().nullish(),
						created: z.string().nullish(),
						creator: z.number().nullish(),
						email_noti: z.boolean().nullish(),
						id: z.number().nullish(),
						inbox: z.number().nullish(),
						last_inbound: z.number().nullish(),
						local_id: z.string().nullish(),
						members: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
								}),
							)
							.nullish(),
						muted: z.boolean().nullish(),
						name: z.string().nullish(),
						noreply: z.string().nullish(),
						op: z.string().nullish(),
						read: z.number().nullish(),
						replied: z.boolean().nullish(),
						snooze_till: z.string().nullish(),
						status: z.string().nullish(),
						super: z.number().nullish(),
						support: z.boolean().nullish(),
						target: z.string().nullish(),
						type: z.string().nullish(),
						updated: z.string().nullish(),
					})
					.nullish(),
				custom: z
					.looseObject({
						data: z.array(z.number()).nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				date: z.string().nullish(),
				flagged: z.boolean().nullish(),
				hidden: z.boolean().nullish(),
				id: z.number().nullish(),
				length: z.number().nullish(),
				link_url: z.string().nullish(),
				local_id: z.string().nullish(),
				media: z.string().nullish(),
				phone: z.string().nullish(),
				raw_error: z.string().nullish(),
				status: z.string().nullish(),
				super: z.number().nullish(),
				support: z.boolean().nullish(),
				target: z.string().nullish(),
				target_errors: z.record(z.string(), z.string()).nullish(),
				text: z.string().nullish(),
				type: z.string().nullish(),
				updated: z.string().nullish(),
				user: z.number().nullish(),
			}),
		),
		{ query: ['phoneNumber', 'inboxID', 'timestamp'], read: true },
	),
	'messages.list': define(
		'POST',
		'/v1/messages/all',
		{
			body: z.strictObject({
				ascending: z.boolean().optional(),
				created_at: z.iso.datetime({ offset: true }).optional(),
				inbox_id: z.int().optional(),
				limit: z.int().optional(),
				order: z.enum(['created_at', 'updated_at']).optional(),
			}),
		},
		z.array(
			z.looseObject({
				author: z.string().nullish(),
				broadcast_id: z.number().nullish(),
				conversation: z
					.looseObject({
						assigned: z.number().nullish(),
						blocked: z.boolean().nullish(),
						channel: z.string().nullish(),
						created: z.string().nullish(),
						creator: z.number().nullish(),
						email_noti: z.boolean().nullish(),
						id: z.number().nullish(),
						inbox: z.number().nullish(),
						last_inbound: z.number().nullish(),
						local_id: z.string().nullish(),
						members: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
								}),
							)
							.nullish(),
						muted: z.boolean().nullish(),
						name: z.string().nullish(),
						noreply: z.string().nullish(),
						op: z.string().nullish(),
						read: z.number().nullish(),
						replied: z.boolean().nullish(),
						snooze_till: z.string().nullish(),
						status: z.string().nullish(),
						super: z.number().nullish(),
						support: z.boolean().nullish(),
						target: z.string().nullish(),
						type: z.string().nullish(),
						updated: z.string().nullish(),
					})
					.nullish(),
				custom: z
					.looseObject({
						data: z.array(z.number()).nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				date: z.string().nullish(),
				flagged: z.boolean().nullish(),
				hidden: z.boolean().nullish(),
				id: z.number().nullish(),
				length: z.number().nullish(),
				link_url: z.string().nullish(),
				local_id: z.string().nullish(),
				media: z.string().nullish(),
				phone: z.string().nullish(),
				raw_error: z.string().nullish(),
				status: z.string().nullish(),
				super: z.number().nullish(),
				support: z.boolean().nullish(),
				target: z.string().nullish(),
				target_errors: z.record(z.string(), z.string()).nullish(),
				text: z.string().nullish(),
				type: z.string().nullish(),
				updated: z.string().nullish(),
				user: z.number().nullish(),
			}),
		),
		{ body: true, read: true },
	),
	'messages.count': define(
		'POST',
		'/v1/messages/all/count',
		{
			body: z.strictObject({
				ascending: z.boolean().optional(),
				created_at: z.iso.datetime({ offset: true }).optional(),
				inbox_id: z.int().optional(),
				limit: z.int().optional(),
				order: z.enum(['created_at', 'updated_at']).optional(),
			}),
		},
		countOutput,
		{ body: true, read: true, countText: true },
	),
	'messages.send': define(
		'POST',
		'/v1/message/send',
		{
			body: z
				.strictObject({
					activity_id: z.string().optional(),
					ai_team_agent_id: z.int().optional(),
					author: z.string().optional(),
					chat_id: z.int().optional(),
					conv_name: z.string().optional(),
					creator_email: z.string().optional(),
					creator_id: z.int(),
					custom: z.record(z.string(), z.json()).optional(),
					gallery: z
						.array(
							z.strictObject({
								annotation_position: z.string().optional(),
								annotation_text: z.string().optional(),
								original_url: z.string().optional(),
								url: z.string().optional(),
							}),
						)
						.optional(),
					inbox_id: z.int(),
					link_url: z.string().optional(),
					list_id: z.int().optional(),
					local_id: z.string().optional(),
					media_url: z.string().optional(),
					notify_all: z.boolean().optional(),
					opt_in: z.boolean().optional(),
					phone_number: z.string().optional(),
					prefer_contact_owner: z.boolean().optional(),
					private: z.boolean().optional(),
					signature_mode: z.enum(['user', 'ai_agent']).optional(),
					survey_id: z.int().optional(),
					targets: z.array(z.string()).optional(),
					template_id: z.int().optional(),
					text: z.string().optional(),
					to: z.string().optional(),
					raw_text: z.string().optional(),
					user_ids: z.array(z.int()).optional(),
				})
				.refine(
					(body) =>
						Boolean(
							body.phone_number ||
								body.chat_id ||
								body.list_id ||
								body.targets?.length ||
								body.to,
						),
					'Provide a recipient, conversation, group, or list.',
				),
		},
		z.looseObject({
			date: z.string().nullish(),
			gallery_url: z.string().nullish(),
			id: z.number().nullish(),
		}),
		{ body: true, read: false },
	),
	'messages.toggleHidden': define(
		'POST',
		'/v1/message/hide_toggle/{id}',
		{ id: z.int() },
		z.looseObject({
			author: z.string().nullish(),
			broadcast_id: z.number().nullish(),
			conversation: z
				.looseObject({
					assigned: z.number().nullish(),
					blocked: z.boolean().nullish(),
					channel: z.string().nullish(),
					created: z.string().nullish(),
					creator: z.number().nullish(),
					email_noti: z.boolean().nullish(),
					id: z.number().nullish(),
					inbox: z.number().nullish(),
					last_inbound: z.number().nullish(),
					local_id: z.string().nullish(),
					members: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					muted: z.boolean().nullish(),
					name: z.string().nullish(),
					noreply: z.string().nullish(),
					op: z.string().nullish(),
					read: z.number().nullish(),
					replied: z.boolean().nullish(),
					snooze_till: z.string().nullish(),
					status: z.string().nullish(),
					super: z.number().nullish(),
					support: z.boolean().nullish(),
					target: z.string().nullish(),
					type: z.string().nullish(),
					updated: z.string().nullish(),
				})
				.nullish(),
			custom: z
				.looseObject({
					data: z.array(z.number()).nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			date: z.string().nullish(),
			flagged: z.boolean().nullish(),
			hidden: z.boolean().nullish(),
			id: z.number().nullish(),
			length: z.number().nullish(),
			link_url: z.string().nullish(),
			local_id: z.string().nullish(),
			media: z.string().nullish(),
			phone: z.string().nullish(),
			raw_error: z.string().nullish(),
			status: z.string().nullish(),
			super: z.number().nullish(),
			support: z.boolean().nullish(),
			target: z.string().nullish(),
			target_errors: z.record(z.string(), z.string()).nullish(),
			text: z.string().nullish(),
			type: z.string().nullish(),
			updated: z.string().nullish(),
			user: z.number().nullish(),
		}),
		{ read: false },
	),
	'messages.sendEmail': define(
		'POST',
		'/v1/email/send',
		{
			body: z
				.strictObject({
					creator_id: z.int(),
					inbox: z.int(),
					text: z.string(),
					raw_text: z.string().optional(),
					local_id: z.string().optional(),
					conv_title: z.string().optional(),
					targets: z.array(z.string()).optional(),
					convo_id: z.int().optional(),
					signature_mode: z.enum(['user', 'ai_agent']).optional(),
					ai_team_agent_id: z.int().optional(),
				})
				.refine(
					(body) => Boolean(body.convo_id || body.targets?.length),
					'Provide a conversation ID or email targets.',
				),
		},
		z.looseObject({
			id: z.number().nullish(),
			convo_id: z.number().nullish(),
			queued: z.boolean().nullish(),
			date: z.string().nullish(),
			compliance_results: z.looseObject({}).nullish(),
		}),
		{ body: true, read: false },
	),
	'scheduledMessages.create': define(
		'POST',
		'/v1/schedule',
		{
			body: z
				.strictObject({
					_: z.int().optional(),
					content: z.strictObject({
						attachments: z
							.array(
								z.strictObject({
									name: z.string().optional(),
									type: z.string().optional(),
									url: z.string().optional(),
								}),
							)
							.optional(),
						gallery: z
							.array(
								z.strictObject({
									annotation_position: z.string().optional(),
									annotation_text: z.string().optional(),
									original_url: z.string().optional(),
									url: z.string().optional(),
								}),
							)
							.optional(),
						local_day: z.int().optional(),
						local_time: z.string().optional(),
						offset: z.int().optional(),
						template: z.int().optional(),
						text: z.string().optional(),
						to: z.string().optional(),
					}),
					conversation_id: z.int().optional(),
					execute_at: z.iso.datetime({ offset: true }),
					inbox_id: z.int(),
					is_email: z.boolean().optional(),
					list_id: z.int().optional(),
					local_id: z.string().optional(),
					phone_number: z.string().optional(),
					super_id: z.int().optional(),
					targets: z.array(z.string()).optional(),
					user_id: z.int().optional(),
				})
				.refine(
					(body) =>
						Boolean(
							body.phone_number ||
								body.conversation_id ||
								body.super_id ||
								body.list_id ||
								body.targets?.length,
						),
					'Provide a scheduled delivery target.',
				),
		},
		z.looseObject({
			id: z.number().nullish(),
			rev: z.number().nullish(),
			uuid: z.string().nullish(),
		}),
		{ body: true, read: false },
	),
	'scheduledMessages.delete': define(
		'DELETE',
		'/v1/schedule/{id}',
		{ id: z.int() },
		z.string(),
		{ read: false },
	),
	'scheduledMessages.get': define(
		'GET',
		'/v1/schedule/{id}',
		{ id: z.int() },
		z.looseObject({
			created: z.string().nullish(),
			execute: z.string().nullish(),
			id: z.number().nullish(),
			inbox_id: z.number().nullish(),
			local_id: z.string().nullish(),
			meta: z
				.looseObject({
					campaign_id: z.number().nullish(),
					campaign_step_id: z.number().nullish(),
					campaign_target_phone: z.string().nullish(),
					content: z
						.looseObject({
							attachments: z
								.array(
									z.looseObject({
										name: z.unknown().nullish(),
										type: z.unknown().nullish(),
										url: z.unknown().nullish(),
									}),
								)
								.nullish(),
							gallery: z
								.array(
									z.looseObject({
										annotation_position: z.unknown().nullish(),
										annotation_text: z.unknown().nullish(),
										original_url: z.unknown().nullish(),
										url: z.unknown().nullish(),
									}),
								)
								.nullish(),
							local_day: z.number().nullish(),
							local_time: z.string().nullish(),
							offset: z.number().nullish(),
							template: z.number().nullish(),
							text: z.string().nullish(),
							to: z.string().nullish(),
						})
						.nullish(),
					conversation_id: z.number().nullish(),
					list_id: z.number().nullish(),
				})
				.nullish(),
			op: z.string().nullish(),
			rev: z.number().nullish(),
			updated: z.string().nullish(),
		}),
		{ read: true },
	),
	'scheduledMessages.update': define(
		'PUT',
		'/v1/schedule/{id}',
		{
			id: z.int(),
			body: z.strictObject({
				_: z.int().optional(),
				content: z
					.strictObject({
						attachments: z
							.array(
								z.strictObject({
									name: z.string().optional(),
									type: z.string().optional(),
									url: z.string().optional(),
								}),
							)
							.optional(),
						gallery: z
							.array(
								z.strictObject({
									annotation_position: z.string().optional(),
									annotation_text: z.string().optional(),
									original_url: z.string().optional(),
									url: z.string().optional(),
								}),
							)
							.optional(),
						local_day: z.int().optional(),
						local_time: z.string().optional(),
						offset: z.int().optional(),
						template: z.int().optional(),
						text: z.string().optional(),
						to: z.string().optional(),
					})
					.optional(),
				conversation_id: z.int().optional(),
				execute_at: z.iso.datetime({ offset: true }).optional(),
				inbox_id: z.int().optional(),
				is_email: z.boolean().optional(),
				list_id: z.int().optional(),
				local_id: z.string().optional(),
				phone_number: z.string().optional(),
				super_id: z.int().optional(),
				targets: z.array(z.string()).optional(),
				user_id: z.int().optional(),
			}),
		},
		z.looseObject({
			id: z.number().nullish(),
			rev: z.number().nullish(),
			uuid: z.string().nullish(),
		}),
		{ body: true, read: false },
	),
	'templates.create': define(
		'POST',
		'/v1/template',
		{
			body: z.strictObject({
				archived: z.boolean().optional(),
				content: z.strictObject({
					files: z
						.array(
							z.strictObject({
								content_type: z.string().optional(),
								url: z.string().optional(),
							}),
						)
						.optional(),
					gallery: z
						.array(
							z.strictObject({
								annotation_position: z.string().optional(),
								annotation_text: z.string().optional(),
								original_url: z.string().optional(),
								url: z.string().optional(),
							}),
						)
						.optional(),
					text: z.string().optional(),
				}),
				local_id: z.string().optional(),
				title: z.string(),
			}),
		},
		z.looseObject({
			id: z.number().nullish(),
			rev: z.number().nullish(),
			uuid: z.string().nullish(),
		}),
		{ body: true, read: false },
	),
	'templates.delete': define(
		'DELETE',
		'/v1/template/{id}',
		{ id: z.int() },
		z.string(),
		{ read: false },
	),
	'templates.get': define(
		'GET',
		'/v1/template/{id}',
		{ id: z.int() },
		z.looseObject({
			archived: z.boolean().nullish(),
			content: z
				.looseObject({
					files: z
						.array(
							z.looseObject({
								content_type: z.string().nullish(),
								url: z.string().nullish(),
							}),
						)
						.nullish(),
					gallery: z
						.array(
							z.looseObject({
								annotation_position: z.string().nullish(),
								annotation_text: z.string().nullish(),
								original_url: z.string().nullish(),
								url: z.string().nullish(),
							}),
						)
						.nullish(),
					text: z.string().nullish(),
				})
				.nullish(),
			created: z.string().nullish(),
			creator_id: z.number().nullish(),
			id: z.number().nullish(),
			local_id: z.string().nullish(),
			name: z.string().nullish(),
			op: z.string().nullish(),
			rev: z.number().nullish(),
			shared: z.boolean().nullish(),
			team_id: z.number().nullish(),
			updated: z.string().nullish(),
		}),
		{ read: true },
	),
	'templates.update': define(
		'PUT',
		'/v1/template/{id}',
		{
			id: z.int(),
			body: z.strictObject({
				archived: z.boolean().optional(),
				content: z.strictObject({
					files: z
						.array(
							z.strictObject({
								content_type: z.string().optional(),
								url: z.string().optional(),
							}),
						)
						.optional(),
					gallery: z
						.array(
							z.strictObject({
								annotation_position: z.string().optional(),
								annotation_text: z.string().optional(),
								original_url: z.string().optional(),
								url: z.string().optional(),
							}),
						)
						.optional(),
					text: z.string().optional(),
				}),
				local_id: z.string().optional(),
				title: z.string(),
			}),
		},
		z.looseObject({
			id: z.number().nullish(),
			rev: z.number().nullish(),
			uuid: z.string().nullish(),
		}),
		{ body: true, read: false },
	),
	'templates.list': define(
		'POST',
		'/v1/templates',
		{
			body: z.strictObject({
				archived: z.boolean().optional(),
				ascending: z.boolean().optional(),
				assigned: z.int().optional(),
				date: z.string().optional(),
				filter: z.string().optional(),
				filters: z.record(z.string(), z.json()).optional(),
				id: z.int().optional(),
				limit: z.int().optional(),
				order: z.string().optional(),
				page: z.int().optional(),
				parent_id: z.int().optional(),
			}),
		},
		z.array(
			z.looseObject({
				archived: z.boolean().nullish(),
				content: z
					.looseObject({
						files: z
							.array(
								z.looseObject({
									content_type: z.unknown().nullish(),
									url: z.unknown().nullish(),
								}),
							)
							.nullish(),
						gallery: z
							.array(
								z.looseObject({
									annotation_position: z.unknown().nullish(),
									annotation_text: z.unknown().nullish(),
									original_url: z.unknown().nullish(),
									url: z.unknown().nullish(),
								}),
							)
							.nullish(),
						text: z.string().nullish(),
					})
					.nullish(),
				created: z.string().nullish(),
				creator_id: z.number().nullish(),
				id: z.number().nullish(),
				local_id: z.string().nullish(),
				name: z.string().nullish(),
				op: z.string().nullish(),
				rev: z.number().nullish(),
				shared: z.boolean().nullish(),
				team_id: z.number().nullish(),
				updated: z.string().nullish(),
			}),
		),
		{ body: true, read: true },
	),
	'surveys.get': define(
		'GET',
		'/v1/survey/{id}',
		{ id: z.int() },
		z.looseObject({
			id: z.number().nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			question: z.string().nullish(),
			created: z.string().nullish(),
			updated: z.string().nullish(),
		}),
		{ read: true },
	),
	'surveys.list': define(
		'POST',
		'/v1/surveys',
		{
			body: z.strictObject({
				limit: z.int().optional(),
				page: z.int().optional(),
			}),
		},
		z.array(
			z.looseObject({
				id: z.number().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				question: z.string().nullish(),
				created: z.string().nullish(),
				updated: z.string().nullish(),
			}),
		),
		{ body: true, read: true },
	),
	'tags.create': define(
		'POST',
		'/v1/tag',
		{ body: z.strictObject({ tag: z.string().optional() }) },
		z.looseObject({
			id: z.number().nullish(),
			rev: z.number().nullish(),
			uuid: z.string().nullish(),
		}),
		{ body: true, read: false },
	),
	'tags.delete': define('DELETE', '/v1/tag/{id}', { id: z.int() }, z.string(), {
		read: false,
	}),
	'tags.get': define(
		'GET',
		'/v1/tag/{id}',
		{ id: z.int() },
		z.looseObject({
			id: z.number().nullish(),
			team_id: z.number().nullish(),
			tag: z.string().nullish(),
			color: z.string().nullish(),
			rev: z.number().nullish(),
			created: z.string().nullish(),
			updated: z.string().nullish(),
		}),
		{ read: true },
	),
	'tags.list': define(
		'POST',
		'/v1/tags',
		{
			body: z.strictObject({
				archived: z.boolean().optional(),
				ascending: z.boolean().optional(),
				assigned: z.int().optional(),
				date: z.string().optional(),
				filter: z.string().optional(),
				filters: z.record(z.string(), z.json()).optional(),
				id: z.int().optional(),
				limit: z.int().optional(),
				order: z.string().optional(),
				page: z.int().optional(),
				parent_id: z.int().optional(),
			}),
		},
		z.array(
			z.looseObject({
				id: z.number().nullish(),
				team_id: z.number().nullish(),
				tag: z.string().nullish(),
				color: z.string().nullish(),
				rev: z.number().nullish(),
				created: z.string().nullish(),
				updated: z.string().nullish(),
			}),
		),
		{ body: true, read: true },
	),
	'lists.create': define(
		'POST',
		'/v2/lists',
		{
			body: z.strictObject({
				contacts: z.array(z.int()).optional(),
				phones: z.array(z.string()).optional(),
				emails: z.array(z.string()).optional(),
				title: z.string(),
				local_id: z.string().optional(),
				kind: z.enum(['static']).optional(),
			}),
		},
		z.looseObject({
			id: z.number().nullish(),
			rev: z.number().nullish(),
			uuid: z.string().nullish(),
		}),
		{ body: true, read: false },
	),
	'lists.update': define(
		'PUT',
		'/v2/lists/{id}',
		{
			id: z.int(),
			body: z.strictObject({
				contacts: z.array(z.int()).optional(),
				phones: z.array(z.string()).optional(),
				emails: z.array(z.string()).optional(),
				title: z.string().optional(),
				add_contacts: z.array(z.int()).optional(),
				remove_contacts: z.array(z.int()).optional(),
				add_phones: z.array(z.string()).optional(),
				remove_phones: z.array(z.string()).optional(),
				add_emails: z.array(z.string()).optional(),
				remove_emails: z.array(z.string()).optional(),
				kind: z.enum(['static', 'dynamic']).optional(),
			}),
		},
		z.looseObject({
			id: z.number().nullish(),
			rev: z.number().nullish(),
			uuid: z.string().nullish(),
		}),
		{ body: true, read: false },
	),
	'lists.delete': define(
		'DELETE',
		'/v2/lists/{id}',
		{
			id: z.int(),
			body: z
				.strictObject({ contact_ids: z.array(z.int()).optional() })
				.optional(),
		},
		z.looseObject({}),
		{ body: true, read: false },
	),
	'lists.list': define(
		'POST',
		'/v2/lists/paginate',
		{
			body: z.strictObject({
				archived: z.boolean().optional(),
				ascending: z.boolean().optional(),
				assigned: z.int().optional(),
				date: z.string().optional(),
				filter: z.string().optional(),
				filters: z.record(z.string(), z.json()).optional(),
				id: z.int().optional(),
				limit: z.int().optional(),
				order: z.string().optional(),
				page: z.int().optional(),
				parent_id: z.int().optional(),
			}),
		},
		z.array(
			z.looseObject({
				archived: z.boolean().nullish(),
				created: z.string().nullish(),
				created_via: z.string().nullish(),
				creator_id: z.number().nullish(),
				id: z.number().nullish(),
				kind: z.string().nullish(),
				local_id: z.string().nullish(),
				name: z.string().nullish(),
				op: z.string().nullish(),
				rev: z.number().nullish(),
				shared: z.boolean().nullish(),
				targets: z.looseObject({}).nullish(),
				team_id: z.number().nullish(),
				updated: z.string().nullish(),
			}),
		),
		{ body: true, read: true },
	),
	'lists.count': define(
		'POST',
		'/v2/lists/count',
		{
			body: z.strictObject({
				archived: z.boolean().optional(),
				ascending: z.boolean().optional(),
				assigned: z.int().optional(),
				date: z.string().optional(),
				filter: z.string().optional(),
				filters: z.record(z.string(), z.json()).optional(),
				id: z.int().optional(),
				limit: z.int().optional(),
				order: z.string().optional(),
				page: z.int().optional(),
				parent_id: z.int().optional(),
			}),
		},
		z.looseObject({ count: z.number().nullish() }),
		{ body: true, read: true },
	),
	'lists.search': define(
		'POST',
		'/v2/lists/search',
		{ body: z.strictObject({ q: z.string(), user_id: z.int().optional() }) },
		z.looseObject({
			request: z
				.looseObject({ q: z.string().nullish(), user_id: z.number().nullish() })
				.nullish(),
			results: z
				.array(
					z.looseObject({
						archived: z.boolean().nullish(),
						created: z.string().nullish(),
						created_via: z.string().nullish(),
						creator_id: z.number().nullish(),
						id: z.number().nullish(),
						kind: z.string().nullish(),
						local_id: z.string().nullish(),
						name: z.string().nullish(),
						op: z.string().nullish(),
						rev: z.number().nullish(),
						shared: z.boolean().nullish(),
						targets: z.looseObject({}).nullish(),
						team_id: z.number().nullish(),
						updated: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: true, read: true },
	),
	'contacts.create': define(
		'POST',
		'/v2/contact',
		{
			body: z.strictObject({
				avatar: z.url({ protocol: /^https?$/ }).optional(),
				custom: z.record(z.string(), z.json()).optional(),
				display_name: z.string().optional(),
				first: z.string().optional(),
				last: z.string().optional(),
				assignee_id: z.int().optional(),
				tags: z
					.array(z.strictObject({ tag_id: z.int().optional() }))
					.optional(),
				is_opted_out: z.boolean().optional(),
				email_suppressions: z.array(z.int()).optional(),
				contact_channels: z.array(
					z.strictObject({
						channel_type: z.string(),
						channel_id: z.string(),
						channel_ids: z.array(z.string()).optional(),
						channel_handle: z.string().optional(),
						info_channel: z.string().optional(),
					}),
				),
				timezone: z.string().optional(),
			}),
		},
		z.looseObject({
			avatar: z.string().nullish(),
			inbox_opt_outs: z
				.array(
					z.looseObject({
						inbox_id: z.number().nullish(),
						set_from_contact: z.boolean().nullish(),
					}),
				)
				.nullish(),
			is_opted_out: z.boolean().nullish(),
			global_opt_out: z.boolean().nullish(),
			created: z.string().nullish(),
			creator_id: z.number().nullish(),
			custom: z.record(z.string(), z.json()).nullish(),
			display_name: z.string().nullish(),
			email: z.string().nullish(),
			external_id: z.string().nullish(),
			external_ref: z.string().nullish(),
			first: z.string().nullish(),
			id: z.number().nullish(),
			inbox_id: z.number().nullish(),
			last: z.string().nullish(),
			note: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
						text: z.string().nullish(),
						user_id: z.number().nullish(),
					}),
				)
				.nullish(),
			op: z.string().nullish(),
			parent_id: z.number().nullish(),
			phone: z.string().nullish(),
			rev: z.number().nullish(),
			shared: z.boolean().nullish(),
			team_id: z.number().nullish(),
			type: z.string().nullish(),
			updated: z.string().nullish(),
			assigned_user_id: z.number().nullish(),
			tags: z.array(z.unknown()).nullish(),
		}),
		{ body: true, read: false },
	),
	'contacts.get': define(
		'GET',
		'/v2/contact/{contactID}',
		{ contactID: z.uuid() },
		z.looseObject({
			avatar: z.string().nullish(),
			inbox_opt_outs: z
				.array(
					z.looseObject({
						inbox_id: z.number().nullish(),
						set_from_contact: z.boolean().nullish(),
					}),
				)
				.nullish(),
			is_opted_out: z.boolean().nullish(),
			global_opt_out: z.boolean().nullish(),
			created: z.string().nullish(),
			creator_id: z.number().nullish(),
			custom: z.record(z.string(), z.json()).nullish(),
			display_name: z.string().nullish(),
			email: z.string().nullish(),
			external_id: z.string().nullish(),
			external_ref: z.string().nullish(),
			first: z.string().nullish(),
			id: z.number().nullish(),
			inbox_id: z.number().nullish(),
			last: z.string().nullish(),
			note: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
						text: z.string().nullish(),
						user_id: z.number().nullish(),
					}),
				)
				.nullish(),
			op: z.string().nullish(),
			parent_id: z.number().nullish(),
			phone: z.string().nullish(),
			rev: z.number().nullish(),
			shared: z.boolean().nullish(),
			team_id: z.number().nullish(),
			type: z.string().nullish(),
			updated: z.string().nullish(),
			assigned_user_id: z.number().nullish(),
			tags: z.array(z.unknown()).nullish(),
		}),
		{ read: true },
	),
	'contacts.update': define(
		'PUT',
		'/v2/contact/{contactID}',
		{
			contactID: z.uuid(),
			body: z.strictObject({
				avatar: z.url({ protocol: /^https?$/ }).optional(),
				contact_channels: z
					.array(
						z.strictObject({
							channel_type: z.string(),
							channel_id: z.string(),
							channel_ids: z.array(z.string()).optional(),
							channel_handle: z.string().optional(),
							info_channel: z.string().optional(),
						}),
					)
					.optional(),
				custom: z.record(z.string(), z.json()).optional(),
				display_name: z.string().optional(),
				first: z.string().optional(),
				last: z.string().optional(),
				assignee_id: z.int().optional(),
				tags: z
					.array(z.strictObject({ tag_id: z.int().optional() }))
					.optional(),
				is_opted_out: z.boolean().optional(),
				email_suppressions: z.array(z.int()).optional(),
				timezone: z.string().optional(),
			}),
		},
		z.looseObject({
			avatar: z.string().nullish(),
			inbox_opt_outs: z
				.array(
					z.looseObject({
						inbox_id: z.number().nullish(),
						set_from_contact: z.boolean().nullish(),
					}),
				)
				.nullish(),
			is_opted_out: z.boolean().nullish(),
			global_opt_out: z.boolean().nullish(),
			created: z.string().nullish(),
			creator_id: z.number().nullish(),
			custom: z.record(z.string(), z.json()).nullish(),
			display_name: z.string().nullish(),
			email: z.string().nullish(),
			external_id: z.string().nullish(),
			external_ref: z.string().nullish(),
			first: z.string().nullish(),
			id: z.number().nullish(),
			inbox_id: z.number().nullish(),
			last: z.string().nullish(),
			note: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
						text: z.string().nullish(),
						user_id: z.number().nullish(),
					}),
				)
				.nullish(),
			op: z.string().nullish(),
			parent_id: z.number().nullish(),
			phone: z.string().nullish(),
			rev: z.number().nullish(),
			shared: z.boolean().nullish(),
			team_id: z.number().nullish(),
			type: z.string().nullish(),
			updated: z.string().nullish(),
			assigned_user_id: z.number().nullish(),
			tags: z.array(z.unknown()).nullish(),
		}),
		{ body: true, read: false },
	),
	'contacts.delete': define(
		'DELETE',
		'/v2/contact/{contactID}',
		{ contactID: z.uuid() },
		z.string(),
		{ read: false },
	),
	'contacts.createMany': define(
		'POST',
		'/v2/contacts',
		{
			body: z.strictObject({
				contacts: z.array(
					z.union([
						z.strictObject({
							avatar: z.url({ protocol: /^https?$/ }).optional(),
							custom: z.record(z.string(), z.json()).optional(),
							display_name: z.string().optional(),
							first: z.string().optional(),
							last: z.string().optional(),
							assignee_id: z.int().optional(),
							tags: z
								.array(z.strictObject({ tag_id: z.int().optional() }))
								.optional(),
							is_opted_out: z.boolean().optional(),
							email_suppressions: z.array(z.int()).optional(),
							contact_channels: z.array(
								z.strictObject({
									channel_type: z.string(),
									channel_id: z.string(),
									channel_ids: z.array(z.string()).optional(),
									channel_handle: z.string().optional(),
									info_channel: z.string().optional(),
								}),
							),
							timezone: z.string().optional(),
							contact_id: z.uuid().optional(),
						}),
						z.strictObject({
							avatar: z.url({ protocol: /^https?$/ }).optional(),
							custom: z.record(z.string(), z.json()).optional(),
							display_name: z.string().optional(),
							first: z.string().optional(),
							last: z.string().optional(),
							assignee_id: z.int().optional(),
							tags: z
								.array(z.strictObject({ tag_id: z.int().optional() }))
								.optional(),
							is_opted_out: z.boolean().optional(),
							email_suppressions: z.array(z.int()).optional(),
							contact_channels: z
								.array(
									z.strictObject({
										channel_type: z.string(),
										channel_id: z.string(),
										channel_ids: z.array(z.string()).optional(),
										channel_handle: z.string().optional(),
										info_channel: z.string().optional(),
									}),
								)
								.optional(),
							timezone: z.string().optional(),
							contact_id: z.uuid(),
						}),
					]),
				),
			}),
		},
		z.looseObject({
			contacts: z
				.array(
					z.looseObject({
						avatar: z.string().nullish(),
						inbox_opt_outs: z
							.array(
								z.looseObject({
									inbox_id: z.unknown().nullish(),
									set_from_contact: z.unknown().nullish(),
								}),
							)
							.nullish(),
						is_opted_out: z.boolean().nullish(),
						global_opt_out: z.boolean().nullish(),
						created: z.string().nullish(),
						creator_id: z.number().nullish(),
						custom: z.record(z.string(), z.json()).nullish(),
						display_name: z.string().nullish(),
						email: z.string().nullish(),
						external_id: z.string().nullish(),
						external_ref: z.string().nullish(),
						first: z.string().nullish(),
						id: z.number().nullish(),
						inbox_id: z.number().nullish(),
						last: z.string().nullish(),
						note: z
							.array(
								z.looseObject({
									date: z.unknown().nullish(),
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									text: z.unknown().nullish(),
									user_id: z.unknown().nullish(),
								}),
							)
							.nullish(),
						op: z.string().nullish(),
						parent_id: z.number().nullish(),
						phone: z.string().nullish(),
						rev: z.number().nullish(),
						shared: z.boolean().nullish(),
						team_id: z.number().nullish(),
						type: z.string().nullish(),
						updated: z.string().nullish(),
						assigned_user_id: z.number().nullish(),
						tags: z.array(z.unknown()).nullish(),
					}),
				)
				.nullish(),
			failed_contacts: z
				.array(
					z.looseObject({
						contact: z
							.looseObject({
								avatar: z.string().nullish(),
								custom: z.record(z.string(), z.json()).nullish(),
								display_name: z.string().nullish(),
								first: z.string().nullish(),
								last: z.string().nullish(),
								assignee_id: z.number().nullish(),
								tags: z.array(z.unknown()).nullish(),
								is_opted_out: z.boolean().nullish(),
								email_suppressions: z.array(z.unknown()).nullish(),
								contact_channels: z.array(z.unknown()).nullish(),
								timezone: z.string().nullish(),
							})
							.nullish(),
						error: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: true, read: false },
	),
	'contacts.deleteMany': define(
		'DELETE',
		'/v2/contacts',
		{
			body: z.strictObject({
				contact_channels: z
					.array(
						z.strictObject({
							channel_type: z.literal('id'),
							channel_ids: z.array(z.uuid()).min(1),
						}),
					)
					.min(1)
					.max(1),
			}),
		},
		z.string(),
		{ body: true, read: false },
	),
	'contacts.list': define(
		'POST',
		'/v2/contacts/list',
		{
			body: z.strictObject({
				limit: z.int().optional(),
				page: z.int().optional(),
				date: z.iso.datetime({ offset: true }).optional(),
				ascending: z.boolean().optional(),
			}),
		},
		z.array(
			z.looseObject({
				avatar: z.string().nullish(),
				inbox_opt_outs: z
					.array(
						z.looseObject({
							inbox_id: z.number().nullish(),
							set_from_contact: z.boolean().nullish(),
						}),
					)
					.nullish(),
				is_opted_out: z.boolean().nullish(),
				global_opt_out: z.boolean().nullish(),
				created: z.string().nullish(),
				creator_id: z.number().nullish(),
				custom: z.record(z.string(), z.json()).nullish(),
				display_name: z.string().nullish(),
				email: z.string().nullish(),
				external_id: z.string().nullish(),
				external_ref: z.string().nullish(),
				first: z.string().nullish(),
				id: z.number().nullish(),
				inbox_id: z.number().nullish(),
				last: z.string().nullish(),
				note: z
					.array(
						z.looseObject({
							date: z.string().nullish(),
							id: z.string().nullish(),
							name: z.string().nullish(),
							text: z.string().nullish(),
							user_id: z.number().nullish(),
						}),
					)
					.nullish(),
				op: z.string().nullish(),
				parent_id: z.number().nullish(),
				phone: z.string().nullish(),
				rev: z.number().nullish(),
				shared: z.boolean().nullish(),
				team_id: z.number().nullish(),
				type: z.string().nullish(),
				updated: z.string().nullish(),
				assigned_user_id: z.number().nullish(),
				tags: z.array(z.unknown()).nullish(),
			}),
		),
		{ body: true, read: true },
	),
	'contacts.search': define(
		'POST',
		'/v2/contacts/search',
		{
			body: z
				.strictObject({
					contact_channels: z
						.array(
							z.strictObject({
								channel_type: z.string().optional(),
								channel_ids: z.array(z.string()).min(1),
							}),
						)
						.min(1)
						.optional(),
					filters: filterSet.optional(),
				})
				.refine(
					(body) => Boolean(body.contact_channels) !== Boolean(body.filters),
					'Supply exactly one of contact_channels or filters.',
				),
		},
		z.union([
			z.array(
				z.looseObject({
					avatar: z.string().nullish(),
					inbox_opt_outs: z
						.array(
							z.looseObject({
								inbox_id: z.unknown().nullish(),
								set_from_contact: z.unknown().nullish(),
							}),
						)
						.nullish(),
					is_opted_out: z.boolean().nullish(),
					global_opt_out: z.boolean().nullish(),
					created: z.string().nullish(),
					creator_id: z.number().nullish(),
					custom: z.record(z.string(), z.json()).nullish(),
					display_name: z.string().nullish(),
					email: z.string().nullish(),
					external_id: z.string().nullish(),
					external_ref: z.string().nullish(),
					first: z.string().nullish(),
					id: z.number().nullish(),
					inbox_id: z.number().nullish(),
					last: z.string().nullish(),
					note: z
						.array(
							z.looseObject({
								date: z.unknown().nullish(),
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
								text: z.unknown().nullish(),
								user_id: z.unknown().nullish(),
							}),
						)
						.nullish(),
					op: z.string().nullish(),
					parent_id: z.number().nullish(),
					phone: z.string().nullish(),
					rev: z.number().nullish(),
					shared: z.boolean().nullish(),
					team_id: z.number().nullish(),
					type: z.string().nullish(),
					updated: z.string().nullish(),
					assigned_user_id: z.number().nullish(),
					tags: z.array(z.unknown()).nullish(),
				}),
			),
			z.looseObject({
				contacts: z
					.array(
						z.looseObject({
							avatar: z.string().nullish(),
							inbox_opt_outs: z.array(z.unknown()).nullish(),
							is_opted_out: z.boolean().nullish(),
							global_opt_out: z.boolean().nullish(),
							created: z.string().nullish(),
							creator_id: z.number().nullish(),
							custom: z.record(z.string(), z.json()).nullish(),
							display_name: z.string().nullish(),
							email: z.string().nullish(),
							external_id: z.string().nullish(),
							external_ref: z.string().nullish(),
							first: z.string().nullish(),
							id: z.number().nullish(),
							inbox_id: z.number().nullish(),
							last: z.string().nullish(),
							note: z.array(z.unknown()).nullish(),
							op: z.string().nullish(),
							parent_id: z.number().nullish(),
							phone: z.string().nullish(),
							rev: z.number().nullish(),
							shared: z.boolean().nullish(),
							team_id: z.number().nullish(),
							type: z.string().nullish(),
							updated: z.string().nullish(),
							assigned_user_id: z.number().nullish(),
							tags: z.array(z.unknown()).nullish(),
						}),
					)
					.nullish(),
				total: z.number().nullish(),
				resolved_filters: z.looseObject({}).nullish(),
				truncated: z.boolean().nullish(),
			}),
		]),
		{ body: true, read: true },
	),
	'contactChannels.create': define(
		'POST',
		'/v2/contact/{contactID}/channel',
		{
			contactID: z.uuid(),
			body: z.strictObject({
				channel_type: z.string(),
				channel_id: z.string(),
			}),
		},
		z.array(
			z.looseObject({
				id: z.number().nullish(),
				team_id: z.number().nullish(),
				contact_id: z.number().nullish(),
				channel_type: z.string().nullish(),
				channel_id: z.string().nullish(),
				info_channel: z.string().nullish(),
				channel_handle: z.string().nullish(),
				created: z.string().nullish(),
				updated: z.string().nullish(),
			}),
		),
		{ body: true, read: false },
	),
	'contactChannels.update': define(
		'PUT',
		'/v2/contact/{contactID}/channel',
		{
			contactID: z.uuid(),
			body: z.strictObject({
				channel_type: z.string(),
				channel_id: z.string(),
			}),
		},
		z.array(
			z.looseObject({
				id: z.number().nullish(),
				team_id: z.number().nullish(),
				contact_id: z.number().nullish(),
				channel_type: z.string().nullish(),
				channel_id: z.string().nullish(),
				info_channel: z.string().nullish(),
				channel_handle: z.string().nullish(),
				created: z.string().nullish(),
				updated: z.string().nullish(),
			}),
		),
		{ body: true, read: false },
	),
	'contactChannels.get': define(
		'GET',
		'/v2/contact/{contactID}/channel/{channelType}',
		{ contactID: z.uuid(), channelType: z.string() },
		z.looseObject({
			id: z.number().nullish(),
			team_id: z.number().nullish(),
			contact_id: z.number().nullish(),
			channel_type: z.string().nullish(),
			channel_id: z.string().nullish(),
			info_channel: z.string().nullish(),
			channel_handle: z.string().nullish(),
			created: z.string().nullish(),
			updated: z.string().nullish(),
		}),
		{ read: true },
	),
	'contactChannels.delete': define(
		'DELETE',
		'/v2/contact/{contactID}/channel/{channelType}',
		{ contactID: z.uuid(), channelType: z.string() },
		z.string(),
		{ read: false },
	),
	'contactChannels.list': define(
		'GET',
		'/v2/contact/{contactID}/channels',
		{ contactID: z.uuid() },
		z.array(
			z.looseObject({
				id: z.number().nullish(),
				team_id: z.number().nullish(),
				contact_id: z.number().nullish(),
				channel_type: z.string().nullish(),
				channel_id: z.string().nullish(),
				info_channel: z.string().nullish(),
				channel_handle: z.string().nullish(),
				created: z.string().nullish(),
				updated: z.string().nullish(),
			}),
		),
		{ read: true },
	),
	'links.create': define(
		'POST',
		'/v1/link',
		{
			body: z.strictObject({
				original_url: z.url({ protocol: /^https?$/ }),
				conversation_id: z.int().optional(),
				broadcast_id: z.int().optional(),
				campaign_step_id: z.int().optional(),
			}),
		},
		z.looseObject({
			id: z.number().nullish(),
			short_code: z.string().nullish(),
			short_url: z.string().nullish(),
			original_url: z.string().nullish(),
			team_id: z.number().nullish(),
			target: z.string().nullish(),
			conversation_id: z.number().nullish(),
			broadcast_id: z.number().nullish(),
			campaign_step_id: z.number().nullish(),
			template_id: z.number().nullish(),
			last_visited_at: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		{ body: true, read: false },
	),
	'links.createMany': define(
		'POST',
		'/v1/batch/links',
		{
			body: z.strictObject({
				links: z
					.array(
						z.strictObject({
							original_url: z.url({ protocol: /^https?$/ }),
							conversation_id: z.int().optional(),
							broadcast_id: z.int().optional(),
							campaign_step_id: z.int().optional(),
						}),
					)
					.min(1)
					.max(5),
			}),
		},
		z.looseObject({
			links: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						short_code: z.string().nullish(),
						short_url: z.string().nullish(),
						original_url: z.string().nullish(),
						team_id: z.number().nullish(),
						target: z.string().nullish(),
						conversation_id: z.number().nullish(),
						broadcast_id: z.number().nullish(),
						campaign_step_id: z.number().nullish(),
						template_id: z.number().nullish(),
						last_visited_at: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
			total: z.number().nullish(),
		}),
		{ body: true, read: false },
	),
	'links.getByCode': define(
		'GET',
		'/v1/link/code/{code}',
		{ code: z.string() },
		z.looseObject({
			id: z.number().nullish(),
			short_code: z.string().nullish(),
			short_url: z.string().nullish(),
			original_url: z.string().nullish(),
			team_id: z.number().nullish(),
			target: z.string().nullish(),
			conversation_id: z.number().nullish(),
			broadcast_id: z.number().nullish(),
			campaign_step_id: z.number().nullish(),
			template_id: z.number().nullish(),
			last_visited_at: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		{ read: true },
	),
	'links.update': define(
		'PUT',
		'/v1/link/{id}',
		{
			id: z.int(),
			body: z.strictObject({ new_url: z.url({ protocol: /^https?$/ }) }),
		},
		z.looseObject({
			id: z.number().nullish(),
			short_code: z.string().nullish(),
			short_url: z.string().nullish(),
			original_url: z.string().nullish(),
			team_id: z.number().nullish(),
			target: z.string().nullish(),
			conversation_id: z.number().nullish(),
			broadcast_id: z.number().nullish(),
			campaign_step_id: z.number().nullish(),
			template_id: z.number().nullish(),
			last_visited_at: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		{ body: true, read: false },
	),
	'links.delete': define(
		'DELETE',
		'/v1/link/{id}',
		{ id: z.int() },
		z.looseObject({ message: z.string().nullish() }),
		{ read: false },
	),
	'links.get': define(
		'GET',
		'/v1/link/{id}',
		{ id: z.int() },
		z.looseObject({
			id: z.number().nullish(),
			short_code: z.string().nullish(),
			short_url: z.string().nullish(),
			original_url: z.string().nullish(),
			team_id: z.number().nullish(),
			target: z.string().nullish(),
			conversation_id: z.number().nullish(),
			broadcast_id: z.number().nullish(),
			campaign_step_id: z.number().nullish(),
			template_id: z.number().nullish(),
			last_visited_at: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		{ read: true },
	),
	'links.list': define(
		'POST',
		'/v1/links',
		{
			body: z
				.strictObject({
					page: z.int().optional(),
					limit: z.int().min(1).max(100).optional(),
					order: z.enum(['asc', 'desc']).optional(),
				})
				.optional(),
		},
		z.looseObject({
			links: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						short_code: z.string().nullish(),
						short_url: z.string().nullish(),
						original_url: z.string().nullish(),
						team_id: z.number().nullish(),
						target: z.string().nullish(),
						conversation_id: z.number().nullish(),
						broadcast_id: z.number().nullish(),
						campaign_step_id: z.number().nullish(),
						template_id: z.number().nullish(),
						last_visited_at: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
			total: z.number().nullish(),
			page: z.number().nullish(),
			limit: z.number().nullish(),
		}),
		{ body: true, read: true },
	),
	'agentActivity.list': define(
		'GET',
		'/v1/ai_agents/conversations/{conversation_id}/activity',
		{
			conversation_id: z.int().min(1),
			user_id: z.int().min(1),
			view: z.enum(['', 'summary']).optional(),
			work_item_id: z.uuid().optional(),
			cursor: z.int().min(0).optional(),
			history: z.enum(['', 'omit']).optional(),
		},
		z.looseObject({
			work_item_id: z.union([z.string(), z.null()]).nullish(),
			cursor: z.number().nullish(),
			latest_seq: z.number().nullish(),
			has_more: z.boolean().nullish(),
			kind: z.string().nullish(),
			lifecycle_version: z.number().nullish(),
			status: z.string().nullish(),
			manual_assistance_available: z.boolean().nullish(),
			runs: z.union([z.array(z.looseObject({})), z.null()]).nullish(),
			events: z.union([z.array(z.looseObject({})), z.null()]).nullish(),
			actions: z.union([z.array(z.looseObject({})), z.null()]).nullish(),
			previous: z
				.array(
					z.looseObject({
						work_item_id: z.unknown().nullish(),
						cursor: z.number().nullish(),
						latest_seq: z.number().nullish(),
						has_more: z.boolean().nullish(),
						kind: z.string().nullish(),
						lifecycle_version: z.number().nullish(),
						status: z.string().nullish(),
						manual_assistance_available: z.boolean().nullish(),
						runs: z.unknown().nullish(),
						events: z.unknown().nullish(),
						actions: z.unknown().nullish(),
						previous: z
							.array(
								z.looseObject({
									work_item_id: z.unknown().nullish(),
									cursor: z.unknown().nullish(),
									latest_seq: z.unknown().nullish(),
									has_more: z.unknown().nullish(),
									kind: z.unknown().nullish(),
									lifecycle_version: z.unknown().nullish(),
									status: z.unknown().nullish(),
									manual_assistance_available: z.unknown().nullish(),
									runs: z.unknown().nullish(),
									events: z.unknown().nullish(),
									actions: z.unknown().nullish(),
									previous: z.unknown().nullish(),
									history_omitted: z.unknown().nullish(),
								}),
							)
							.nullish(),
						history_omitted: z.boolean().nullish(),
					}),
				)
				.nullish(),
			history_omitted: z.boolean().nullish(),
		}),
		{
			query: ['user_id', 'view', 'work_item_id', 'cursor', 'history'],
			read: true,
		},
	),
} as const;
export const endpoints = {
	inboxes: {
		list: operations['inboxes.list'].endpoint,
		updateMembers: operations['inboxes.updateMembers'].endpoint,
	},
	users: {
		updateMany: operations['users.updateMany'].endpoint,
	},
	userGroups: {
		list: operations['userGroups.list'].endpoint,
	},
	teams: {
		get: operations['teams.get'].endpoint,
	},
	contacts: {
		createPhone: operations['contacts.createPhone'].endpoint,
		deleteById: operations['contacts.deleteById'].endpoint,
		getById: operations['contacts.getById'].endpoint,
		updateById: operations['contacts.updateById'].endpoint,
		lookup: operations['contacts.lookup'].endpoint,
		listByCursor: operations['contacts.listByCursor'].endpoint,
		count: operations['contacts.count'].endpoint,
		createPhones: operations['contacts.createPhones'].endpoint,
		create: operations['contacts.create'].endpoint,
		get: operations['contacts.get'].endpoint,
		update: operations['contacts.update'].endpoint,
		delete: operations['contacts.delete'].endpoint,
		createMany: operations['contacts.createMany'].endpoint,
		deleteMany: operations['contacts.deleteMany'].endpoint,
		list: operations['contacts.list'].endpoint,
		search: operations['contacts.search'].endpoint,
	},
	contactFields: {
		list: operations['contactFields.list'].endpoint,
		createMany: operations['contactFields.createMany'].endpoint,
	},
	contactStatus: {
		get: operations['contactStatus.get'].endpoint,
		update: operations['contactStatus.update'].endpoint,
	},
	subscriptions: {
		unsubscribe: operations['subscriptions.unsubscribe'].endpoint,
		subscribe: operations['subscriptions.subscribe'].endpoint,
		list: operations['subscriptions.list'].endpoint,
		count: operations['subscriptions.count'].endpoint,
		lookupMany: operations['subscriptions.lookupMany'].endpoint,
		unsubscribeMany: operations['subscriptions.unsubscribeMany'].endpoint,
	},
	conversations: {
		list: operations['conversations.list'].endpoint,
		count: operations['conversations.count'].endpoint,
		markRead: operations['conversations.markRead'].endpoint,
		reassign: operations['conversations.reassign'].endpoint,
		markUnread: operations['conversations.markUnread'].endpoint,
		get: operations['conversations.get'].endpoint,
		open: operations['conversations.open'].endpoint,
		close: operations['conversations.close'].endpoint,
		transfer: operations['conversations.transfer'].endpoint,
	},
	messages: {
		getHistory: operations['messages.getHistory'].endpoint,
		list: operations['messages.list'].endpoint,
		count: operations['messages.count'].endpoint,
		send: operations['messages.send'].endpoint,
		toggleHidden: operations['messages.toggleHidden'].endpoint,
		sendEmail: operations['messages.sendEmail'].endpoint,
	},
	scheduledMessages: {
		create: operations['scheduledMessages.create'].endpoint,
		delete: operations['scheduledMessages.delete'].endpoint,
		get: operations['scheduledMessages.get'].endpoint,
		update: operations['scheduledMessages.update'].endpoint,
	},
	templates: {
		create: operations['templates.create'].endpoint,
		delete: operations['templates.delete'].endpoint,
		get: operations['templates.get'].endpoint,
		update: operations['templates.update'].endpoint,
		list: operations['templates.list'].endpoint,
	},
	surveys: {
		get: operations['surveys.get'].endpoint,
		list: operations['surveys.list'].endpoint,
	},
	tags: {
		create: operations['tags.create'].endpoint,
		delete: operations['tags.delete'].endpoint,
		get: operations['tags.get'].endpoint,
		list: operations['tags.list'].endpoint,
	},
	lists: {
		create: operations['lists.create'].endpoint,
		update: operations['lists.update'].endpoint,
		delete: operations['lists.delete'].endpoint,
		list: operations['lists.list'].endpoint,
		count: operations['lists.count'].endpoint,
		search: operations['lists.search'].endpoint,
	},
	contactChannels: {
		create: operations['contactChannels.create'].endpoint,
		update: operations['contactChannels.update'].endpoint,
		get: operations['contactChannels.get'].endpoint,
		delete: operations['contactChannels.delete'].endpoint,
		list: operations['contactChannels.list'].endpoint,
	},
	links: {
		create: operations['links.create'].endpoint,
		createMany: operations['links.createMany'].endpoint,
		getByCode: operations['links.getByCode'].endpoint,
		update: operations['links.update'].endpoint,
		delete: operations['links.delete'].endpoint,
		get: operations['links.get'].endpoint,
		list: operations['links.list'].endpoint,
	},
	agentActivity: {
		list: operations['agentActivity.list'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'inboxes.list': {
		input: operations['inboxes.list'].input,
		output: operations['inboxes.list'].output,
	},
	'users.updateMany': {
		input: operations['users.updateMany'].input,
		output: operations['users.updateMany'].output,
	},
	'userGroups.list': {
		input: operations['userGroups.list'].input,
		output: operations['userGroups.list'].output,
	},
	'inboxes.updateMembers': {
		input: operations['inboxes.updateMembers'].input,
		output: operations['inboxes.updateMembers'].output,
	},
	'teams.get': {
		input: operations['teams.get'].input,
		output: operations['teams.get'].output,
	},
	'contacts.createPhone': {
		input: operations['contacts.createPhone'].input,
		output: operations['contacts.createPhone'].output,
	},
	'contacts.deleteById': {
		input: operations['contacts.deleteById'].input,
		output: operations['contacts.deleteById'].output,
	},
	'contacts.getById': {
		input: operations['contacts.getById'].input,
		output: operations['contacts.getById'].output,
	},
	'contacts.updateById': {
		input: operations['contacts.updateById'].input,
		output: operations['contacts.updateById'].output,
	},
	'contactFields.list': {
		input: operations['contactFields.list'].input,
		output: operations['contactFields.list'].output,
	},
	'contactFields.createMany': {
		input: operations['contactFields.createMany'].input,
		output: operations['contactFields.createMany'].output,
	},
	'contacts.lookup': {
		input: operations['contacts.lookup'].input,
		output: operations['contacts.lookup'].output,
	},
	'contacts.listByCursor': {
		input: operations['contacts.listByCursor'].input,
		output: operations['contacts.listByCursor'].output,
	},
	'contacts.count': {
		input: operations['contacts.count'].input,
		output: operations['contacts.count'].output,
	},
	'contactStatus.get': {
		input: operations['contactStatus.get'].input,
		output: operations['contactStatus.get'].output,
	},
	'contactStatus.update': {
		input: operations['contactStatus.update'].input,
		output: operations['contactStatus.update'].output,
	},
	'subscriptions.unsubscribe': {
		input: operations['subscriptions.unsubscribe'].input,
		output: operations['subscriptions.unsubscribe'].output,
	},
	'subscriptions.subscribe': {
		input: operations['subscriptions.subscribe'].input,
		output: operations['subscriptions.subscribe'].output,
	},
	'subscriptions.list': {
		input: operations['subscriptions.list'].input,
		output: operations['subscriptions.list'].output,
	},
	'subscriptions.count': {
		input: operations['subscriptions.count'].input,
		output: operations['subscriptions.count'].output,
	},
	'subscriptions.lookupMany': {
		input: operations['subscriptions.lookupMany'].input,
		output: operations['subscriptions.lookupMany'].output,
	},
	'subscriptions.unsubscribeMany': {
		input: operations['subscriptions.unsubscribeMany'].input,
		output: operations['subscriptions.unsubscribeMany'].output,
	},
	'contacts.createPhones': {
		input: operations['contacts.createPhones'].input,
		output: operations['contacts.createPhones'].output,
	},
	'conversations.list': {
		input: operations['conversations.list'].input,
		output: operations['conversations.list'].output,
	},
	'conversations.count': {
		input: operations['conversations.count'].input,
		output: operations['conversations.count'].output,
	},
	'conversations.markRead': {
		input: operations['conversations.markRead'].input,
		output: operations['conversations.markRead'].output,
	},
	'conversations.reassign': {
		input: operations['conversations.reassign'].input,
		output: operations['conversations.reassign'].output,
	},
	'conversations.markUnread': {
		input: operations['conversations.markUnread'].input,
		output: operations['conversations.markUnread'].output,
	},
	'conversations.get': {
		input: operations['conversations.get'].input,
		output: operations['conversations.get'].output,
	},
	'conversations.open': {
		input: operations['conversations.open'].input,
		output: operations['conversations.open'].output,
	},
	'conversations.close': {
		input: operations['conversations.close'].input,
		output: operations['conversations.close'].output,
	},
	'conversations.transfer': {
		input: operations['conversations.transfer'].input,
		output: operations['conversations.transfer'].output,
	},
	'messages.getHistory': {
		input: operations['messages.getHistory'].input,
		output: operations['messages.getHistory'].output,
	},
	'messages.list': {
		input: operations['messages.list'].input,
		output: operations['messages.list'].output,
	},
	'messages.count': {
		input: operations['messages.count'].input,
		output: operations['messages.count'].output,
	},
	'messages.send': {
		input: operations['messages.send'].input,
		output: operations['messages.send'].output,
	},
	'messages.toggleHidden': {
		input: operations['messages.toggleHidden'].input,
		output: operations['messages.toggleHidden'].output,
	},
	'messages.sendEmail': {
		input: operations['messages.sendEmail'].input,
		output: operations['messages.sendEmail'].output,
	},
	'scheduledMessages.create': {
		input: operations['scheduledMessages.create'].input,
		output: operations['scheduledMessages.create'].output,
	},
	'scheduledMessages.delete': {
		input: operations['scheduledMessages.delete'].input,
		output: operations['scheduledMessages.delete'].output,
	},
	'scheduledMessages.get': {
		input: operations['scheduledMessages.get'].input,
		output: operations['scheduledMessages.get'].output,
	},
	'scheduledMessages.update': {
		input: operations['scheduledMessages.update'].input,
		output: operations['scheduledMessages.update'].output,
	},
	'templates.create': {
		input: operations['templates.create'].input,
		output: operations['templates.create'].output,
	},
	'templates.delete': {
		input: operations['templates.delete'].input,
		output: operations['templates.delete'].output,
	},
	'templates.get': {
		input: operations['templates.get'].input,
		output: operations['templates.get'].output,
	},
	'templates.update': {
		input: operations['templates.update'].input,
		output: operations['templates.update'].output,
	},
	'templates.list': {
		input: operations['templates.list'].input,
		output: operations['templates.list'].output,
	},
	'surveys.get': {
		input: operations['surveys.get'].input,
		output: operations['surveys.get'].output,
	},
	'surveys.list': {
		input: operations['surveys.list'].input,
		output: operations['surveys.list'].output,
	},
	'tags.create': {
		input: operations['tags.create'].input,
		output: operations['tags.create'].output,
	},
	'tags.delete': {
		input: operations['tags.delete'].input,
		output: operations['tags.delete'].output,
	},
	'tags.get': {
		input: operations['tags.get'].input,
		output: operations['tags.get'].output,
	},
	'tags.list': {
		input: operations['tags.list'].input,
		output: operations['tags.list'].output,
	},
	'lists.create': {
		input: operations['lists.create'].input,
		output: operations['lists.create'].output,
	},
	'lists.update': {
		input: operations['lists.update'].input,
		output: operations['lists.update'].output,
	},
	'lists.delete': {
		input: operations['lists.delete'].input,
		output: operations['lists.delete'].output,
	},
	'lists.list': {
		input: operations['lists.list'].input,
		output: operations['lists.list'].output,
	},
	'lists.count': {
		input: operations['lists.count'].input,
		output: operations['lists.count'].output,
	},
	'lists.search': {
		input: operations['lists.search'].input,
		output: operations['lists.search'].output,
	},
	'contacts.create': {
		input: operations['contacts.create'].input,
		output: operations['contacts.create'].output,
	},
	'contacts.get': {
		input: operations['contacts.get'].input,
		output: operations['contacts.get'].output,
	},
	'contacts.update': {
		input: operations['contacts.update'].input,
		output: operations['contacts.update'].output,
	},
	'contacts.delete': {
		input: operations['contacts.delete'].input,
		output: operations['contacts.delete'].output,
	},
	'contacts.createMany': {
		input: operations['contacts.createMany'].input,
		output: operations['contacts.createMany'].output,
	},
	'contacts.deleteMany': {
		input: operations['contacts.deleteMany'].input,
		output: operations['contacts.deleteMany'].output,
	},
	'contacts.list': {
		input: operations['contacts.list'].input,
		output: operations['contacts.list'].output,
	},
	'contacts.search': {
		input: operations['contacts.search'].input,
		output: operations['contacts.search'].output,
	},
	'contactChannels.create': {
		input: operations['contactChannels.create'].input,
		output: operations['contactChannels.create'].output,
	},
	'contactChannels.update': {
		input: operations['contactChannels.update'].input,
		output: operations['contactChannels.update'].output,
	},
	'contactChannels.get': {
		input: operations['contactChannels.get'].input,
		output: operations['contactChannels.get'].output,
	},
	'contactChannels.delete': {
		input: operations['contactChannels.delete'].input,
		output: operations['contactChannels.delete'].output,
	},
	'contactChannels.list': {
		input: operations['contactChannels.list'].input,
		output: operations['contactChannels.list'].output,
	},
	'links.create': {
		input: operations['links.create'].input,
		output: operations['links.create'].output,
	},
	'links.createMany': {
		input: operations['links.createMany'].input,
		output: operations['links.createMany'].output,
	},
	'links.getByCode': {
		input: operations['links.getByCode'].input,
		output: operations['links.getByCode'].output,
	},
	'links.update': {
		input: operations['links.update'].input,
		output: operations['links.update'].output,
	},
	'links.delete': {
		input: operations['links.delete'].input,
		output: operations['links.delete'].output,
	},
	'links.get': {
		input: operations['links.get'].input,
		output: operations['links.get'].output,
	},
	'links.list': {
		input: operations['links.list'].input,
		output: operations['links.list'].output,
	},
	'agentActivity.list': {
		input: operations['agentActivity.list'].input,
		output: operations['agentActivity.list'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'inboxes.list': {
		riskLevel: 'read',
		description: 'Get all the Inbox objects associated with your team.',
	},
	'users.updateMany': {
		riskLevel: 'destructive',
		description:
			"Update User objects associated with your team. The name, email and phone of a user who also belongs to another team are left unchanged; the user's role in your team is still updated.",
	},
	'userGroups.list': {
		riskLevel: 'read',
		description: 'List the user groups in your team, each with its members.',
	},
	'inboxes.updateMembers': {
		riskLevel: 'destructive',
		description:
			'Add users to an inbox and remove users from it, by email, and assign or unassign user\ngroups by id. Only inbox membership changes: no user is created, invited to the team, or\nremoved from the team, and no group or its members are changed.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Get the object of the Heymarket team.',
	},
	'contacts.createPhone': {
		riskLevel: 'destructive',
		description: 'Create a contact in your team.',
	},
	'contacts.deleteById': {
		riskLevel: 'destructive',
		description: 'Delete a Contact by its ID.',
	},
	'contacts.getById': {
		riskLevel: 'read',
		description: 'Get a Contact by its ID.',
	},
	'contacts.updateById': {
		riskLevel: 'destructive',
		description: 'Update a Contact by its ID.',
	},
	'contactFields.list': {
		riskLevel: 'read',
		description:
			'Get all your contact custom fields for your team.\nDoes not use pagination. Request consists of an empty JSON body.',
	},
	'contactFields.createMany': {
		riskLevel: 'write',
		description: 'Create one or more contact custom fields for your team.',
	},
	'contacts.lookup': {
		riskLevel: 'read',
		description:
			'Fetch a contact by phone number, or by the combination of `type` and `external_id`.',
	},
	'contacts.listByCursor': {
		riskLevel: 'read',
		description:
			'Get all the contacts for a team. Requires paginating to fetch all.\nSending a request with empty JSON body will return the 30 most recent Contacts.',
	},
	'contacts.count': {
		riskLevel: 'read',
		description:
			'Get the count of all contacts from a team that would be returned with the query parameters provided.',
	},
	'contactStatus.get': {
		riskLevel: 'read',
		description:
			'Get the status of a given contact to see if they are unsubscribed and/or blocked.',
	},
	'contactStatus.update': {
		riskLevel: 'destructive',
		description: 'Set the status for a contact.',
	},
	'subscriptions.unsubscribe': {
		riskLevel: 'destructive',
		description: 'Opt a phone number out of messaging.',
	},
	'subscriptions.subscribe': {
		riskLevel: 'destructive',
		description: 'Opt a phone number back in ("subscribe").',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			"Paginated sync feed of the team's opt-out rows. The feed includes both live rows and\ntombstones: rows that were re-subscribed are soft-deleted and remain visible here (and\nonly here) so an external sync service can observe re-subscribes.",
	},
	'subscriptions.count': {
		riskLevel: 'read',
		description:
			'Count of opt-out rows (live rows and tombstones) for the team, matching exactly the rows\n`/v1/unsubscribed_numbers` returns for the same cursor. Send an empty body `{}` for the\ntotal, or the same `date` / `id` you would send to the feed to count only what remains\nafter that cursor — useful for sizing the work still to sync.',
	},
	'subscriptions.lookupMany': {
		riskLevel: 'read',
		description: 'Check the opt-out status of one or more phone numbers.',
	},
	'subscriptions.unsubscribeMany': {
		riskLevel: 'destructive',
		description:
			'Opt many phone numbers out of messaging in a single request (bulk equivalent of\n`POST /v1/unsubscribe`).',
	},
	'contacts.createPhones': {
		riskLevel: 'destructive',
		description:
			'Create contacts in batch, optionally overwriting any existing records. Any records that were unable to be created (or updated if overwrite = true) will be returned in the response body.',
	},
	'conversations.list': {
		riskLevel: 'read',
		description:
			'Get all the conversations for a team. Requires paginating to fetch all.',
	},
	'conversations.count': {
		riskLevel: 'read',
		description:
			'Get the count of all conversations from a team that would be returned with the query parameters provided.',
	},
	'conversations.markRead': {
		riskLevel: 'write',
		description: 'Mark the conversation as read',
	},
	'conversations.reassign': {
		riskLevel: 'destructive',
		description: 'Reassign conversation to another user',
	},
	'conversations.markUnread': {
		riskLevel: 'write',
		description: 'Mark the conversation as unread',
	},
	'conversations.get': {
		riskLevel: 'read',
		description: 'Get Conversation by ID',
	},
	'conversations.open': {
		riskLevel: 'write',
		description: 'Mark the conversation as open.',
	},
	'conversations.close': {
		riskLevel: 'write',
		description: 'Mark the conversation as closed/archived.',
	},
	'conversations.transfer': {
		riskLevel: 'destructive',
		description:
			'Transfer Conversation to another inbox. Conversations currently cannot be transferred to an inbox where the conversation already exists. Only SMS chats are currently supported to be transferred.',
	},
	'messages.getHistory': {
		riskLevel: 'read',
		description:
			'Get 50 recent messages from a conversation with a target phone number.',
	},
	'messages.list': {
		riskLevel: 'read',
		description:
			'List team messages. An empty JSON body returns the most recent page. For a historical scan, set created_at to the start timestamp, order to created_at, and ascending to true. Keep that order and send the last message date as created_at on subsequent pages. The timestamp boundary is inclusive, so deduplicate by message ID.',
	},
	'messages.count': {
		riskLevel: 'read',
		description:
			'Get the count of all messages for a team that would be returned with the query parameters provided.',
	},
	'messages.send': {
		riskLevel: 'destructive',
		description:
			'Send an SMS or MMS to a contact, group, or list, or add a private comment. A bulk send can incur a message charge for each recipient.',
	},
	'messages.toggleHidden': {
		riskLevel: 'write',
		description:
			"Hide or unhide a message. Each call flips the message's `hidden` flag: a\nvisible message becomes hidden, and a hidden message becomes visible again.\nThere are no separate hide and unhide routes, and the call is not idempotent.\nRead the message's current `hidden` value from `GET /v1/messages` or\n`POST /v1/messages/all` before you call it, then check `hidden` in the\nresponse to confirm the new state.",
	},
	'messages.sendEmail': {
		riskLevel: 'destructive',
		description:
			'Send a 1:1 email message to an individual contact or existing conversation.',
	},
	'scheduledMessages.create': {
		riskLevel: 'destructive',
		description:
			'Create a scheduled message to a contact or list. Delivery can incur a message charge for each recipient.',
	},
	'scheduledMessages.delete': {
		riskLevel: 'destructive',
		description: 'Delete a schedule based on its ID.',
	},
	'scheduledMessages.get': {
		riskLevel: 'read',
		description: 'Get an existing schedule by its ID.',
	},
	'scheduledMessages.update': {
		riskLevel: 'destructive',
		description:
			'Update a schedule based on a schedule JSON. Delivery can incur a message charge for each recipient.',
	},
	'templates.create': {
		riskLevel: 'write',
		description: 'Create a template in the team.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		description: 'Delete a template by its ID.',
	},
	'templates.get': {
		riskLevel: 'read',
		description: 'Get a template by its ID.',
	},
	'templates.update': {
		riskLevel: 'destructive',
		description: 'Update a template in your team based on its ID.',
	},
	'templates.list': {
		riskLevel: 'read',
		description:
			'Get all the templates in the team. Requires paginating to fetch all.\nSending a request with empty JSON body will return the most recent 30 Templates.',
	},
	'surveys.get': {
		riskLevel: 'read',
		description: 'Get the Survey object for a given ID.',
	},
	'surveys.list': {
		riskLevel: 'read',
		description:
			'Get all the Surveys in the team, ordered by last created descending. Requires paginating to fetch all.\nSending a request with empty JSON body will return the most recent 30 Surveys.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Create a tag in the team.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		description: 'Delete a tag by its ID.',
	},
	'tags.get': { riskLevel: 'read', description: 'Get a tag by its ID.' },
	'tags.list': {
		riskLevel: 'read',
		description:
			'Get all the tags in the team. Requires paginating to fetch all.\nSending a request with empty JSON body will return the most recent 30 Tags.',
	},
	'lists.create': {
		riskLevel: 'write',
		description:
			'Create a new list in your team. Supports both legacy phone-based lists and omnichannel contact-based lists.',
	},
	'lists.update': {
		riskLevel: 'destructive',
		description:
			'Update a contact list. Setting contacts, phones, or emails replaces that recipient set. Use the add and remove fields for incremental changes.',
	},
	'lists.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a list by its ID, or with `contact_ids` remove only those contacts from it. Removing contacts from a dynamic list is refused with 409 `dynamic_list_read_only`; deleting a dynamic list works.',
	},
	'lists.list': {
		riskLevel: 'read',
		description:
			'Paginate the lists in your team. Replaces the deprecated `POST /v1/lists`: same request body, same response shape.\nSending an empty JSON body returns the 30 most recently updated live lists.',
	},
	'lists.count': {
		riskLevel: 'read',
		description:
			'Count the lists that `POST /v2/lists/paginate` would return for the same request body. Replaces the deprecated `POST /v1/lists/count`.',
	},
	'lists.search': {
		riskLevel: 'read',
		description: 'Search the lists in your team by name.',
	},
	'contacts.create': {
		riskLevel: 'destructive',
		description:
			'Create a new contact. At least one contact channel must be provided.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Retrieve a contact by their UUID.',
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description: 'Update an existing contact by their UUID.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description: 'Delete a contact by their UUID.',
	},
	'contacts.createMany': {
		riskLevel: 'destructive',
		description:
			'Bulk create or update contacts. Contacts with a `contact_id` will be updated; those without will be created. `is_opted_out` is applied only to contacts being created and ignored for contacts being updated; use `POST /v1/contact/set_status` to change opt-out status.',
	},
	'contacts.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Bulk delete contacts by their IDs. Provide an `id` channel type in `contact_channels` with a list of contact UUIDs in `channel_ids`.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'Fetch a paginated list of contacts.',
	},
	'contacts.search': {
		riskLevel: 'read',
		description:
			'Search contacts by channel value (phone, email, etc.) or by a structured filter grammar.\n`contact_channels` and `filters` are mutually exclusive search modes; supplying both is\nrejected with `contact_channels_and_filters`.',
	},
	'contactChannels.create': {
		riskLevel: 'write',
		description:
			'Add a new channel (phone, email, etc.) to an existing contact.',
	},
	'contactChannels.update': {
		riskLevel: 'write',
		description: 'Update an existing channel on a contact.',
	},
	'contactChannels.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific channel of a contact by channel type.',
	},
	'contactChannels.delete': {
		riskLevel: 'destructive',
		description: 'Delete a specific channel from a contact by channel type.',
	},
	'contactChannels.list': {
		riskLevel: 'read',
		description: 'Retrieve all channels associated with a contact.',
	},
	'links.create': {
		riskLevel: 'destructive',
		description:
			'Create a tracked short URL for a destination URL. The link is owned by the team identified\nby your API credentials.',
	},
	'links.createMany': {
		riskLevel: 'destructive',
		description:
			'Create up to 5 tracked short URLs in one request. Validation is all-or-nothing: if any item\nis invalid, no links are created.',
	},
	'links.getByCode': {
		riskLevel: 'read',
		description:
			'Fetch a link by its short code. Short codes belonging to other teams return `404`.',
	},
	'links.update': {
		riskLevel: 'destructive',
		description:
			'Change the destination URL of an existing short link. The short URL keeps its code; future\nclicks redirect to the new destination.',
	},
	'links.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a link by its ID. IDs belonging to other teams return `404`.',
	},
	'links.get': {
		riskLevel: 'read',
		description:
			'Fetch a link by its ID. IDs belonging to other teams return `404`.',
	},
	'links.list': {
		riskLevel: 'read',
		description:
			"Get your team's links, newest first by default. Requires paginating to fetch all.\nSending a request with an empty body (or empty JSON object) returns the first page of 20 links.",
	},
	'agentActivity.list': {
		riskLevel: 'read',
		description:
			'Read current AI Agent activity for a conversation the specified user can access.\nIf the response reports `episode.changed`, restart with `cursor=0` and omit `work_item_id`.',
	},
} as const;
