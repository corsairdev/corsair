import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
// An ID is a part of the address, so only the form the vendor uses gets through. It is encoded once, and never decoded.
const segment = identifier.refine((value) => /^[\w-]+$/.test(String(value)));
// Keys the customer chose, such as an email or a code. They may hold a space, but nothing that has a meaning in an address.
const ownKey = identifier.refine((value) => {
	const key = String(value);
	return (
		key === key.trim() &&
		key !== '.' &&
		key !== '..' &&
		!/[/\\%?#\x00-\x1f\x7f]/.test(key) &&
		!/[^\S ]/.test(key)
	);
});
// The app also sends empty IDs, for a link that is not set.
const anyId = z.union([z.string(), z.number()]);
// Attributes, conditions and experience settings hold whatever the account put there, so they are read as JSON.
const attributes = z.record(z.string(), z.json());
const instant = z.iso.datetime({ offset: true });
const day = z.union([
	z.iso.date(),
	z.iso.datetime({ offset: true }),
	z.number().int(),
]);
const zone = z.union([z.string().regex(/^[+-]\d{2}:\d{2}$/), z.number().int()]);
const condition = z.array(z.json()).min(2);
const done = z.looseObject({
	status: z.number().nullish(),
	title: z.string().nullish(),
});
const job = z.looseObject({
	job_id: identifier,
	job_url: z.string().nullish(),
	status: z.number().nullish(),
	title: z.string().nullish(),
});
const flowsRecord = z.looseObject({
	id: identifier,
	name: z.string().nullish(),
	published: z.boolean().nullish(),
	frequency: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	published_at: z.string().nullish(),
	created_by: anyId.nullish(),
	updated_by: anyId.nullish(),
	url: z.string().nullish(),
	tag_ids: z.array(z.string().nullable()).nullish(),
	tags: z.record(z.string(), z.json()).nullish(),
});
const flowsV2Record = z.looseObject({
	account_id: anyId.nullish(),
	app_id: anyId.nullish(),
	contains_localized_blocks: z.boolean().nullish(),
	created_at: z.union([z.number(), z.string()]).nullish(),
	created_by: anyId.nullish(),
	experiment: z.json().nullish(),
	frequency: z.string().nullish(),
	id: identifier,
	locked_for_localization: z.boolean().nullish(),
	name: z.string().nullish(),
	platform: z.string().nullish(),
	preview_url: z.json().nullish(),
	public_name: z.json().nullish(),
	published: z.boolean().nullish(),
	published_at: z.json().nullish(),
	schema_version: z.json().nullish(),
	state: z.string().nullish(),
	steps: z.array(z.looseObject({})).nullish(),
	tag_ids: z.array(z.json()).nullish(),
	tags: z.record(z.string(), z.json()).nullish(),
	theme: z.string().nullish(),
	traits: z.array(z.json()).nullish(),
	type: z.string().nullish(),
	updated_at: z.union([z.number(), z.string()]).nullish(),
	updated_by: anyId.nullish(),
	url: z.string().nullish(),
});
const pinsRecord = z.looseObject({
	account_id: anyId.nullish(),
	app_id: anyId.nullish(),
	created_at: z.union([z.number(), z.string()]).nullish(),
	created_by: anyId.nullish(),
	frequency: z.string().nullish(),
	id: identifier,
	locked_for_localization: z.boolean().nullish(),
	name: z.string().nullish(),
	platform: z.string().nullish(),
	preview_url: z.string().nullish(),
	published: z.boolean().nullish(),
	published_at: z.union([z.number(), z.string()]).nullish(),
	state: z.string().nullish(),
	steps: z.array(z.looseObject({})).nullish(),
	tag_ids: z.array(z.json()).nullish(),
	tags: z.record(z.string(), z.json()).nullish(),
	theme: z.string().nullish(),
	traits: z.array(z.json()).nullish(),
	type: z.string().nullish(),
	updated_at: z.union([z.number(), z.string()]).nullish(),
	updated_by: anyId.nullish(),
	url: z.string().nullish(),
});
const mobileRecord = z.looseObject({
	account_id: anyId.nullish(),
	app_id: anyId.nullish(),
	created_at: z.union([z.number(), z.string()]).nullish(),
	created_by: anyId.nullish(),
	frequency: z.string().nullish(),
	id: identifier,
	locked_for_localization: z.boolean().nullish(),
	name: z.string().nullish(),
	platform: z.string().nullish(),
	preview_url: z.json().nullish(),
	published: z.boolean().nullish(),
	published_at: z.json().nullish(),
	state: z.string().nullish(),
	steps: z.array(z.looseObject({})).nullish(),
	tag_ids: z.array(z.json()).nullish(),
	tags: z.record(z.string(), z.json()).nullish(),
	theme: z.string().nullish(),
	traits: z.array(z.json()).nullish(),
	type: z.string().nullish(),
	updated_at: z.union([z.number(), z.string()]).nullish(),
	updated_by: anyId.nullish(),
	url: z.string().nullish(),
});
const launchpadsRecord = z.looseObject({
	account_id: anyId.nullish(),
	app_id: anyId.nullish(),
	contains_localized_blocks: z.boolean().nullish(),
	created_at: z.union([z.number(), z.string()]).nullish(),
	created_by: anyId.nullish(),
	experiment: z.json().nullish(),
	frequency: z.string().nullish(),
	id: identifier,
	locked_for_localization: z.boolean().nullish(),
	name: z.string().nullish(),
	platform: z.string().nullish(),
	preview_url: z.json().nullish(),
	public_name: z.json().nullish(),
	published: z.boolean().nullish(),
	published_at: z.json().nullish(),
	schema_version: z.json().nullish(),
	state: z.string().nullish(),
	steps: z.array(z.looseObject({})).nullish(),
	tag_ids: z.array(z.json()).nullish(),
	tags: z.record(z.string(), z.json()).nullish(),
	theme: z.string().nullish(),
	traits: z.array(z.json()).nullish(),
	type: z.string().nullish(),
	updated_at: z.union([z.number(), z.string()]).nullish(),
	updated_by: anyId.nullish(),
	url: z.string().nullish(),
});
const bannersRecord = z.looseObject({
	account_id: anyId.nullish(),
	app_id: anyId.nullish(),
	contains_localized_blocks: z.boolean().nullish(),
	created_at: z.union([z.number(), z.string()]).nullish(),
	created_by: anyId.nullish(),
	experiment: z.json().nullish(),
	frequency: z.string().nullish(),
	id: identifier,
	locked_for_localization: z.boolean().nullish(),
	name: z.string().nullish(),
	platform: z.string().nullish(),
	preview_url: z.json().nullish(),
	public_name: z.json().nullish(),
	published: z.boolean().nullish(),
	published_at: z.json().nullish(),
	schema_version: z.json().nullish(),
	state: z.string().nullish(),
	steps: z.array(z.looseObject({})).nullish(),
	tag_ids: z.array(z.json()).nullish(),
	tags: z.record(z.string(), z.json()).nullish(),
	theme: z.string().nullish(),
	traits: z.array(z.json()).nullish(),
	type: z.string().nullish(),
	updated_at: z.union([z.number(), z.string()]).nullish(),
	updated_by: anyId.nullish(),
	url: z.string().nullish(),
});
const embedsRecord = z.looseObject({
	account_id: anyId.nullish(),
	app_id: anyId.nullish(),
	contains_localized_blocks: z.boolean().nullish(),
	created_at: z.union([z.number(), z.string()]).nullish(),
	created_by: anyId.nullish(),
	experiment: z.json().nullish(),
	frequency: z.string().nullish(),
	id: identifier,
	locked_for_localization: z.boolean().nullish(),
	name: z.string().nullish(),
	platform: z.string().nullish(),
	preview_url: z.json().nullish(),
	public_name: z.json().nullish(),
	published: z.boolean().nullish(),
	published_at: z.json().nullish(),
	schema_version: z.json().nullish(),
	state: z.string().nullish(),
	steps: z.array(z.looseObject({})).nullish(),
	tag_ids: z.array(z.json()).nullish(),
	tags: z.record(z.string(), z.json()).nullish(),
	theme: z.string().nullish(),
	traits: z.array(z.json()).nullish(),
	type: z.string().nullish(),
	updated_at: z.union([z.number(), z.string()]).nullish(),
	updated_by: anyId.nullish(),
	url: z.string().nullish(),
});
const npsRecord = z.looseObject({
	account_id: anyId.nullish(),
	app_id: anyId.nullish(),
	contains_localized_blocks: z.boolean().nullish(),
	created_at: z.union([z.number(), z.string()]).nullish(),
	created_by: anyId.nullish(),
	experiment: z.json().nullish(),
	frequency: z.string().nullish(),
	id: identifier,
	locked_for_localization: z.boolean().nullish(),
	name: z.string().nullish(),
	platform: z.string().nullish(),
	preview_url: z.json().nullish(),
	public_name: z.json().nullish(),
	published: z.boolean().nullish(),
	published_at: z.json().nullish(),
	schema_version: z.json().nullish(),
	state: z.string().nullish(),
	steps: z.array(z.looseObject({})).nullish(),
	tag_ids: z.array(z.json()).nullish(),
	tags: z.record(z.string(), z.json()).nullish(),
	theme: z.string().nullish(),
	traits: z.array(z.json()).nullish(),
	type: z.string().nullish(),
	updated_at: z.union([z.number(), z.string()]).nullish(),
	updated_by: anyId.nullish(),
	url: z.string().nullish(),
});
const checklistsRecord = z.looseObject({
	cloned_by: anyId.nullish(),
	cloned_from: z.string().nullish(),
	completion_flow_id: anyId.nullish(),
	created_at: z.union([z.number(), z.string()]).nullish(),
	created_by: anyId.nullish(),
	id: identifier,
	internal_name: z.string().nullish(),
	intro_flow_id: anyId.nullish(),
	is_sequential: z.boolean().nullish(),
	items: z.record(z.string(), z.json()).nullish(),
	published: z.boolean().nullish(),
	published_at: z.json().nullish(),
	published_by: z.json().nullish(),
	state: z.string().nullish(),
	title: z.string().nullish(),
	type: z.string().nullish(),
	unpublished_at: z.json().nullish(),
	unpublished_by: z.json().nullish(),
	updated_at: z.union([z.number(), z.string()]).nullish(),
	updated_by: anyId.nullish(),
});
const segmentRecord = z.looseObject({
	created_at: z.string().nullish(),
	created_by: anyId.nullish(),
	description: z.string().nullish(),
	id: identifier,
	name: z.string().nullish(),
	updated_at: z.string().nullish(),
	updated_by: anyId.nullish(),
	url: z.string().nullish(),
});
const tagRecord = z.looseObject({
	created_at: z.string().nullish(),
	created_by: anyId.nullish(),
	id: identifier,
	name: z.string().nullish(),
	updated_at: z.string().nullish(),
	updated_by: anyId.nullish(),
	url: z.string().nullish(),
});
const jobRecord = z.looseObject({
	events: z
		.array(
			z.looseObject({
				attributes: attributes.nullish(),
				name: z.string().nullish(),
				timestamp: z.string().nullish(),
			}),
		)
		.nullish(),
	id: identifier,
	name: z.string().nullish(),
	started_at: z.string().nullish(),
	status: z.string().nullish(),
	url: z.string().nullish(),
});
const sdkKey = z.looseObject({
	id: identifier,
	account_id: anyId.nullish(),
	key: z.string().nullish(),
	tag: z.string().nullish(),
	inserted_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});

export const appcuesEndpointInputSchemas = {
	'flows.list': z.strictObject({}),
	'flows.get': z.strictObject({
		flow_id: segment.describe('Classic Flow ID, from flows.list.'),
	}),
	'flows.publish': z.strictObject({
		flow_id: segment.describe('Classic Flow ID, from flows.list.'),
	}),
	'flows.unpublish': z.strictObject({
		flow_id: segment.describe('Classic Flow ID, from flows.list.'),
	}),
	'flowsV2.list': z.strictObject({}),
	'flowsV2.get': z.strictObject({
		flow_id: segment.describe('Flow 2.0 ID, from flowsV2.list.'),
	}),
	'flowsV2.publish': z.strictObject({
		flow_id: segment.describe('Flow 2.0 ID, from flowsV2.list.'),
	}),
	'flowsV2.unpublish': z.strictObject({
		flow_id: segment.describe('Flow 2.0 ID, from flowsV2.list.'),
	}),
	'pins.list': z.strictObject({}),
	'pins.get': z.strictObject({
		pin_id: segment.describe('Pin ID, from pins.list.'),
	}),
	'pins.publish': z.strictObject({
		pin_id: segment.describe('Pin ID, from pins.list.'),
	}),
	'pins.unpublish': z.strictObject({
		pin_id: segment.describe('Pin ID, from pins.list.'),
	}),
	'mobile.list': z.strictObject({}),
	'mobile.get': z.strictObject({
		mobile_id: segment.describe('Mobile experience ID, from mobile.list.'),
	}),
	'mobile.publish': z.strictObject({
		mobile_id: segment.describe('Mobile experience ID, from mobile.list.'),
	}),
	'mobile.unpublish': z.strictObject({
		mobile_id: segment.describe('Mobile experience ID, from mobile.list.'),
	}),
	'launchpads.list': z.strictObject({}),
	'launchpads.get': z.strictObject({
		launchpad_id: segment.describe('Launchpad ID, from launchpads.list.'),
	}),
	'launchpads.publish': z.strictObject({
		launchpad_id: segment.describe('Launchpad ID, from launchpads.list.'),
	}),
	'launchpads.unpublish': z.strictObject({
		launchpad_id: segment.describe('Launchpad ID, from launchpads.list.'),
	}),
	'banners.list': z.strictObject({}),
	'banners.get': z.strictObject({
		banner_id: segment.describe('Banner ID, from banners.list.'),
	}),
	'banners.publish': z.strictObject({
		banner_id: segment.describe('Banner ID, from banners.list.'),
	}),
	'banners.unpublish': z.strictObject({
		banner_id: segment.describe('Banner ID, from banners.list.'),
	}),
	'embeds.list': z.strictObject({}),
	'embeds.get': z.strictObject({
		embed_id: segment.describe('Embed ID, from embeds.list.'),
	}),
	'embeds.publish': z.strictObject({
		embed_id: segment.describe('Embed ID, from embeds.list.'),
	}),
	'embeds.unpublish': z.strictObject({
		embed_id: segment.describe('Embed ID, from embeds.list.'),
	}),
	'nps.list': z.strictObject({}),
	'nps.get': z.strictObject({
		nps_id: segment.describe('NPS 2.0 survey ID, from nps.list.'),
	}),
	'nps.publish': z.strictObject({
		nps_id: segment.describe('NPS 2.0 survey ID, from nps.list.'),
	}),
	'nps.unpublish': z.strictObject({
		nps_id: segment.describe('NPS 2.0 survey ID, from nps.list.'),
	}),
	'checklists.list': z.strictObject({}),
	'checklists.get': z.strictObject({
		checklist_id: segment.describe('Checklist ID, from checklists.list.'),
	}),
	'checklists.publish': z.strictObject({
		checklist_id: segment.describe('Checklist ID, from checklists.list.'),
	}),
	'checklists.unpublish': z.strictObject({
		checklist_id: segment.describe('Checklist ID, from checklists.list.'),
	}),
	'segments.list': z.strictObject({}),
	'segments.get': z.strictObject({
		segment_id: segment.describe('Segment ID, from segments.list.'),
	}),
	'segments.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().optional().describe('What the segment is for.'),
		}),
	}),
	'segments.update': z.strictObject({
		segment_id: segment.describe('Segment ID, from segments.list.'),
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				description: z.string().optional(),
			})
			.refine((b) => b.name !== undefined || b.description !== undefined)
			.describe('Send a name, a description or both.'),
	}),
	'segments.remove': z.strictObject({
		segment_id: segment.describe('Segment ID, from segments.list.'),
	}),
	'segments.addUsers': z.strictObject({
		segment_id: segment.describe('Segment ID, from segments.list.'),
		body: z.strictObject({
			user_ids: z
				.array(identifier)
				.min(1)
				.describe('End user IDs, as your app sends them to Appcues.'),
		}),
	}),
	'segments.removeUsers': z.strictObject({
		segment_id: segment.describe('Segment ID, from segments.list.'),
		body: z.strictObject({
			user_ids: z
				.array(identifier)
				.min(1)
				.describe('End user IDs, as your app sends them to Appcues.'),
		}),
	}),
	'segments.exportMembers': z.strictObject({
		segment_id: segment.describe('Segment ID, from segments.list.'),
		body: z.strictObject({
			property_names: z
				.array(z.string())
				.optional()
				.describe(
					'Profile properties to include. The user ID is always there.',
				),
			format: z
				.enum(['csv', 'json'])
				.optional()
				.describe('File format. Appcues uses json if you leave it out.'),
		}),
	}),
	'segments.emailMembers': z.strictObject({
		segment_id: segment.describe('Segment ID, from segments.list.'),
		body: z.strictObject({
			email: z
				.email()
				.describe(
					'Address that receives the link. Anyone with the email can open the file.',
				),
			property_names: z
				.array(z.string())
				.optional()
				.describe(
					'Profile properties to include. The user ID is always there.',
				),
			format: z
				.enum(['csv', 'json'])
				.optional()
				.describe('File format. Appcues uses json if you leave it out.'),
		}),
	}),
	'tags.list': z.strictObject({}),
	'tags.get': z.strictObject({
		tag_id: segment.describe(
			'Tag ID, from tags.list or the tag_ids of an experience.',
		),
	}),
	'users.getProfile': z.strictObject({
		user_id: ownKey.describe('End user ID, as your app sends it to Appcues.'),
	}),
	'users.updateProfile': z.strictObject({
		user_id: ownKey.describe('End user ID, as your app sends it to Appcues.'),
		body: attributes
			.refine((b) => Object.keys(b).length > 0)
			.describe('Property names and values to set.'),
	}),
	'users.deleteProfile': z.strictObject({
		user_id: ownKey.describe('End user ID, as your app sends it to Appcues.'),
	}),
	'users.requestGdprDeletion': z.strictObject({
		body: z.strictObject({
			users: z.array(identifier).min(1).describe('End user IDs to delete.'),
		}),
	}),
	'users.listEvents': z.strictObject({
		user_id: ownKey.describe('End user ID, as your app sends it to Appcues.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many events to return, newest first. Appcues returns 100 if you leave it out, and has no next page: ask for more with a higher limit, or use exports.events.',
			),
		time_zone: zone
			.optional()
			.describe(
				'Time zone of the timestamps, such as -04:00 or minutes from UTC (-240). UTC if you leave it out.',
			),
	}),
	'users.trackEvent': z.strictObject({
		user_id: ownKey.describe('End user ID, as your app sends it to Appcues.'),
		body: z.strictObject({
			name: z.string().min(1).describe('Event name.'),
			timestamp: instant.describe(
				'When it happened, such as 2021-08-10T09:41:53-04:00.',
			),
			attributes: attributes.optional().describe('Details of the event.'),
			context: z
				.looseObject({ url: z.string().optional() })
				.optional()
				.describe('Where it happened, such as {"url":"https://example.com"}.'),
			group_id: identifier.optional().describe('Group the user acted for.'),
		}),
	}),
	'groups.getProfile': z.strictObject({
		group_id: ownKey.describe('Group ID, as your app sends it to Appcues.'),
	}),
	'groups.updateProfile': z.strictObject({
		group_id: ownKey.describe('Group ID, as your app sends it to Appcues.'),
		body: attributes
			.refine((b) => Object.keys(b).length > 0)
			.describe('Property names and values to set.'),
	}),
	'groups.addUsers': z.strictObject({
		group_id: ownKey.describe('Group ID, as your app sends it to Appcues.'),
		body: z.strictObject({
			user_ids: z
				.array(identifier)
				.min(1)
				.describe('End user IDs, as your app sends them to Appcues.'),
		}),
	}),
	'imports.profiles': z.strictObject({
		rows: z
			.array(
				z.looseObject({
					user_id: identifier.describe(
						'End user ID. Every other field of the row is a property to set.',
					),
				}),
			)
			.min(1),
	}),
	'imports.groups': z.strictObject({
		rows: z
			.array(
				z.looseObject({
					group_id: identifier.describe(
						'Group ID. Every other field of the row is a property to set.',
					),
				}),
			)
			.min(1),
	}),
	'imports.events': z.strictObject({
		rows: z
			.array(
				z
					.looseObject({
						user_id: identifier
							.optional()
							.describe(
								'User who did it. Each row needs a user_id or a group_id.',
							),
						group_id: identifier.optional().describe('Group it belongs to.'),
						name: z.string().min(1).describe('Event name.'),
						timestamp: instant.describe(
							'When it happened, such as 2021-08-10T09:41:53-04:00.',
						),
						attributes: attributes.optional().describe('Details of the event.'),
						context: z
							.looseObject({ url: z.string().optional() })
							.optional()
							.describe(
								'Where it happened, such as {"url":"https://example.com"}.',
							),
					})
					.catchall(z.json())
					.refine((r) => r.user_id !== undefined || r.group_id !== undefined),
			)
			.min(1),
	}),
	'exports.events': z.strictObject({
		body: z.strictObject({
			format: z.enum(['csv', 'json']),
			conditions: z
				.array(condition)
				.describe(
					'Conditions every event must meet, each as [field, operator, value], such as ["flow_id","==","df6b6ce8"] or ["name","not in",["appcues:page_view"]]. Fields: user_id, user_segment_id, name, a:<attribute>, flow_id, step_id, step_child_id, checklist_id, checklist_item_id, nps_id, nps_raw_score, nps_feedback. Combine with ["or",…], ["and",…] or ["not",…]. An empty list exports every event.',
				),
			start_time: day.describe(
				'Start of the period: a date, a date and time, or milliseconds since 1970.',
			),
			end_time: day
				.optional()
				.describe('End of the period, in the same forms.'),
			time_zone: zone
				.optional()
				.describe(
					'Time zone of the timestamps, such as -04:00 or minutes from UTC.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(10000000)
				.optional()
				.describe('Most events to export. One export holds up to 10 million.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Events to skip, for the next part of a long export.'),
		}),
	}),
	'exports.emailEvents': z.strictObject({
		body: z.strictObject({
			email: z
				.union([z.email(), z.array(z.email()).min(1)])
				.describe('Address or addresses that receive the link.'),
			format: z.enum(['csv', 'json']),
			conditions: z
				.array(condition)
				.describe(
					'Conditions every event must meet, each as [field, operator, value], such as ["flow_id","==","df6b6ce8"] or ["name","not in",["appcues:page_view"]]. Fields: user_id, user_segment_id, name, a:<attribute>, flow_id, step_id, step_child_id, checklist_id, checklist_item_id, nps_id, nps_raw_score, nps_feedback. Combine with ["or",…], ["and",…] or ["not",…]. An empty list exports every event.',
				),
			start_time: day.describe(
				'Start of the period: a date, a date and time, or milliseconds since 1970.',
			),
			end_time: day
				.optional()
				.describe('End of the period, in the same forms.'),
			time_zone: zone
				.optional()
				.describe(
					'Time zone of the timestamps, such as -04:00 or minutes from UTC.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(10000000)
				.optional()
				.describe('Most events to export. One export holds up to 10 million.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Events to skip, for the next part of a long export.'),
		}),
	}),
	'jobs.list': z.strictObject({}),
	'jobs.get': z.strictObject({
		job_id: segment.describe(
			'Job ID, from the call that started it or from jobs.list.',
		),
	}),
	'screenshots.get': z.strictObject({
		resource_id: segment.describe(
			'ID of a flow or other experience that is still a draft.',
		),
	}),
	'filteringRules.get': z.strictObject({}),
	'filteringRules.replace': z.strictObject({
		mode: z
			.enum(['allow', 'deny', 'allow_pattern', 'deny_pattern'])
			.describe(
				'allow stores only what is listed. deny drops what is listed. The pattern forms take regular expressions.',
			),
		rows: z
			.array(
				z.strictObject({
					type: z.enum(['profile', 'event', 'group']),
					value: z.string().min(1),
				}),
			)
			.min(1)
			.describe('The complete new list.'),
	}),
	'sdkKeys.list': z.strictObject({}),
	'sdkKeys.create': z.strictObject({
		body: z.strictObject({
			tag: z.string().min(1).describe('What the key is used for.'),
		}),
	}),
	'sdkKeys.update': z.strictObject({
		sdk_key_id: segment.describe('SDK key ID, from sdkKeys.list.'),
		body: z.strictObject({
			tag: z.string().min(1).describe('What the key is used for.'),
		}),
	}),
	'sdkKeys.remove': z.strictObject({
		sdk_key_id: segment.describe('SDK key ID, from sdkKeys.list.'),
	}),
	'security.enableEnforcement': z.strictObject({}),
	'security.disableEnforcement': z.strictObject({}),
	'security.enableSecureIngest': z.strictObject({}),
	'security.disableSecureIngest': z.strictObject({}),
};
export const appcuesEndpointOutputSchemas = {
	'flows.list': z.array(flowsRecord),
	'flows.get': flowsRecord,
	'flows.publish': done,
	'flows.unpublish': done,
	'flowsV2.list': z.array(flowsV2Record),
	'flowsV2.get': flowsV2Record,
	'flowsV2.publish': done,
	'flowsV2.unpublish': done,
	'pins.list': z.array(pinsRecord),
	'pins.get': pinsRecord,
	'pins.publish': done,
	'pins.unpublish': done,
	'mobile.list': z.array(mobileRecord),
	'mobile.get': mobileRecord,
	'mobile.publish': done,
	'mobile.unpublish': done,
	'launchpads.list': z.array(launchpadsRecord),
	'launchpads.get': launchpadsRecord,
	'launchpads.publish': done,
	'launchpads.unpublish': done,
	'banners.list': z.array(bannersRecord),
	'banners.get': bannersRecord,
	'banners.publish': done,
	'banners.unpublish': done,
	'embeds.list': z.array(embedsRecord),
	'embeds.get': embedsRecord,
	'embeds.publish': done,
	'embeds.unpublish': done,
	'nps.list': z.array(npsRecord),
	'nps.get': npsRecord,
	'nps.publish': done,
	'nps.unpublish': done,
	'checklists.list': z.array(checklistsRecord),
	'checklists.get': checklistsRecord,
	'checklists.publish': done,
	'checklists.unpublish': done,
	'segments.list': z.array(segmentRecord),
	'segments.get': segmentRecord,
	'segments.create': segmentRecord,
	'segments.update': segmentRecord,
	'segments.remove': done,
	'segments.addUsers': job,
	'segments.removeUsers': job,
	'segments.exportMembers': job,
	'segments.emailMembers': job,
	'tags.list': z.array(tagRecord),
	'tags.get': tagRecord,
	'users.getProfile': attributes,
	'users.updateProfile': done,
	'users.deleteProfile': job,
	'users.requestGdprDeletion': done,
	'users.listEvents': z.array(
		z.looseObject({
			name: z.string(),
			timestamp: z.union([z.string(), z.number()]).nullish(),
			user_id: identifier.nullish(),
			attributes: attributes.nullish(),
		}),
	),
	'users.trackEvent': done,
	'groups.getProfile': attributes,
	'groups.updateProfile': done,
	'groups.addUsers': done,
	'imports.profiles': job,
	'imports.groups': job,
	'imports.events': job,
	'exports.events': job,
	'exports.emailEvents': job,
	'jobs.list': z.array(jobRecord),
	'jobs.get': jobRecord,
	'screenshots.get': FileOutputSchema,
	'filteringRules.get': z.looseObject({
		account_id: identifier.nullish(),
		type: z.string(),
		profile_rules: z.array(z.string()).nullish(),
		event_rules: z.array(z.string()).nullish(),
		group_rules: z.array(z.string()).nullish(),
	}),
	'filteringRules.replace': z.looseObject({
		account_id: identifier.nullish(),
		type: z.string(),
		profile_rules: z.array(z.string()).nullish(),
		event_rules: z.array(z.string()).nullish(),
		group_rules: z.array(z.string()).nullish(),
	}),
	'sdkKeys.list': z.array(sdkKey),
	'sdkKeys.create': sdkKey,
	'sdkKeys.update': sdkKey,
	'sdkKeys.remove': sdkKey,
	'security.enableEnforcement': z.null(),
	'security.disableEnforcement': z.null(),
	'security.enableSecureIngest': z.null(),
	'security.disableSecureIngest': z.null(),
};
