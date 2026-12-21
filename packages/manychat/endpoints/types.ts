// Typed contracts for Manychat. Find and update subscribers, manage tags and custom fields, inspect automations and send flows or messages.
import { z } from 'zod';

const outputPage = z.object({
	id: z.int(),
	name: z.string(),
	category: z.string(),
	avatar_link: z.string(),
	username: z.string(),
	about: z.string(),
	description: z.string(),
	is_pro: z.boolean(),
	timezone: z.string(),
});
const pageGetInfoResult = z.object({
	status: z.literal('success'),
	data: outputPage.optional(),
});
const pageCreateTagBody = z.strictObject({ name: z.string() });
const outputTag = z.object({ id: z.int(), name: z.string() });
const pageCreateTagResultData = z.object({ tag: outputTag });
const pageCreateTagResult = z.object({
	status: z.literal('success'),
	data: pageCreateTagResultData.optional(),
});
const pageGetTagsResult = z.object({
	status: z.literal('success'),
	data: z.array(outputTag).optional(),
});
const pageRemoveTagBody = z.strictObject({ tag_id: z.int() });
const pageRemoveTagResult = z.object({ status: z.literal('success') });
const pageRemoveTagByNameBody = z.strictObject({ tag_name: z.string() });
const botFieldType = z.enum(['text', 'number', 'date', 'datetime', 'boolean']);
// Only subscriber fields can store arrays. Manychat omits this from its Swagger enum.
const customFieldType = z.enum([...botFieldType.options, 'array']);
const pageCreateCustomFieldBody = z.strictObject({
	caption: z.string(),
	type: customFieldType,
	description: z.string().optional(),
});
const outputCustomField = z.object({
	id: z.int(),
	name: z.string(),
	type: customFieldType,
	description: z.string(),
});
const pageCreateCustomFieldResultData = z.object({ field: outputCustomField });
const pageCreateCustomFieldResult = z.object({
	status: z.literal('success'),
	data: pageCreateCustomFieldResultData.optional(),
});
const subscriberField = outputCustomField.extend({ value: z.json() });
const outputGrowthTools = z.object({
	id: z.int(),
	name: z.string(),
	type: z.string(),
});
const pageGetGrowthToolsResult = z.object({
	status: z.literal('success'),
	data: z.array(outputGrowthTools).optional(),
});
const outputFlow = z.object({
	ns: z.string(),
	name: z.string(),
	folder_id: z.int(),
});
const outputFolder = z.object({
	id: z.int(),
	name: z.string(),
	parent_id: z.int(),
});
const pageGetFlowsResultData = z.object({
	flows: z.array(outputFlow),
	folders: z.array(outputFolder),
});
const pageGetFlowsResult = z.object({
	status: z.literal('success'),
	data: pageGetFlowsResultData.optional(),
});
const pageGetCustomFieldsResult = z.object({
	status: z.literal('success'),
	data: z.array(outputCustomField).optional(),
});
const outputOtnTopic = z.object({
	id: z.int(),
	name: z.string(),
	description: z.string(),
});
const pageGetOtnTopicsResult = z.object({
	status: z.literal('success'),
	data: z.array(outputOtnTopic).optional(),
});
const outputBotField = z.object({
	id: z.int(),
	name: z.string(),
	type: botFieldType,
	description: z.string(),
	value: z.json(),
});
const pageGetBotFieldsResult = z.object({
	status: z.literal('success'),
	data: z.array(outputBotField).optional(),
});
const pageCreateBotFieldBody = z.strictObject({
	name: z.string(),
	type: botFieldType,
	description: z.string().optional(),
	value: z.json().optional(),
});
const pageCreateBotFieldResultData = z.object({ field: outputBotField });
const pageCreateBotFieldResult = z.object({
	status: z.literal('success'),
	data: pageCreateBotFieldResultData.optional(),
});
const pageSetBotFieldBody = z.strictObject({
	field_id: z.int(),
	field_value: z.json(),
});
const pageSetBotFieldByNameBody = z.strictObject({
	field_name: z.string(),
	field_value: z.json(),
});
const pageSetBotFieldsBodyFieldsItem = z
	.strictObject({
		field_id: z.int().optional(),
		field_name: z
			.string()
			.refine((name) => name.trim().length > 0)
			.optional(),
		field_value: z.json(),
	})
	.refine((v) => (v.field_id !== undefined) !== (v.field_name !== undefined));
const pageSetBotFieldsBody = z.strictObject({
	fields: z.array(pageSetBotFieldsBodyFieldsItem).min(1).max(20),
});
// Dynamic blocks are open-ended. Validate their envelope and allow
// channel-specific options inside each message.
const sendingSendContentBodyData = z.strictObject({
	version: z.literal('v2'),
	content: z.looseObject({
		messages: z.array(z.looseObject({ type: z.string().min(1) })).min(1),
	}),
});
const sendingSendContentBody = z.strictObject({
	subscriber_id: z.int(),
	data: sendingSendContentBodyData,
	message_tag: z.string().optional(),
	otn_topic_name: z.string().optional(),
});
const sendingSendFlowBody = z.strictObject({
	subscriber_id: z.int(),
	flow_ns: z.string(),
});
const outputSubscriberRefField = z.object({
	user_ref: z.string(),
	opted_in: z.string(),
});
const outputSubscriber = z.object({
	id: z.string(),
	page_id: z.string(),
	user_refs: z.array(outputSubscriberRefField),
	first_name: z.string(),
	last_name: z.string(),
	name: z.string(),
	gender: z.string(),
	profile_pic: z.string(),
	locale: z.string(),
	language: z.string(),
	timezone: z.string(),
	live_chat_url: z.string(),
	last_input_text: z.string(),
	optin_phone: z.boolean(),
	phone: z.string(),
	optin_email: z.boolean(),
	email: z.string(),
	subscribed: z.string(),
	last_interaction: z.string().nullable(),
	last_seen: z.string(),
	is_followup_enabled: z.boolean(),
	ig_username: z.string(),
	ig_id: z.int(),
	whatsapp_phone: z.string(),
	whatsapp_bsuid: z.string().nullable(),
	whatsapp_username: z.string().nullable(),
	optin_whatsapp: z.boolean(),
	custom_fields: z.array(subscriberField),
	tags: z.array(outputTag),
});
const subscriberGetInfoResult = z.object({
	status: z.literal('success'),
	data: outputSubscriber.optional(),
});
const subscriberFindByNameResult = z.object({
	status: z.literal('success'),
	data: z.array(outputSubscriber).optional(),
});
const subscriberAddTagBody = z.strictObject({
	subscriber_id: z.int(),
	tag_id: z.int(),
});
const subscriberAddTagByNameBody = z.strictObject({
	subscriber_id: z.int(),
	tag_name: z.string(),
});
const subscriberSetCustomFieldBody = z.strictObject({
	subscriber_id: z.int(),
	field_id: z.int(),
	field_value: z.json(),
});
const subscriberSetCustomFieldsBody = z.strictObject({
	subscriber_id: z.int(),
	fields: z.array(pageSetBotFieldsBodyFieldsItem).min(1).max(20),
});
const subscriberSetCustomFieldByNameBody = z.strictObject({
	subscriber_id: z.int(),
	field_name: z.string(),
	field_value: z.json(),
});
const subscriberCreateSubscriberBody = z
	.strictObject({
		first_name: z.string().optional(),
		last_name: z.string().optional(),
		phone: z.string().optional(),
		whatsapp_phone: z.string().optional(),
		email: z.string().optional(),
		gender: z.string().optional(),
		has_opt_in_sms: z.boolean().optional(),
		has_opt_in_email: z.boolean().optional(),
		consent_phrase: z.string().optional(),
	})
	.refine(
		(v) =>
			Boolean(v.phone?.trim() || v.whatsapp_phone?.trim() || v.email?.trim()) &&
			(!v.phone || typeof v.has_opt_in_sms === 'boolean') &&
			(!v.email || typeof v.has_opt_in_email === 'boolean') &&
			(!v.has_opt_in_sms || Boolean(v.consent_phrase?.trim())),
	);
const subscriberUpdateSubscriberBody = z.strictObject({
	subscriber_id: z.int(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	phone: z.string().optional(),
	email: z.string().optional(),
	gender: z.string().optional(),
	has_opt_in_sms: z.boolean().optional(),
	has_opt_in_email: z.boolean().optional(),
	consent_phrase: z.string().optional(),
});
export const manychatEndpointInputSchemas = {
	'page.getInfo': z.strictObject({}),
	'page.createTag': z.strictObject({ body: pageCreateTagBody }),
	'page.getTags': z.strictObject({}),
	'page.removeTag': z.strictObject({ body: pageRemoveTagBody }),
	'page.removeTagByName': z.strictObject({ body: pageRemoveTagByNameBody }),
	'page.createCustomField': z.strictObject({ body: pageCreateCustomFieldBody }),
	'page.getGrowthTools': z.strictObject({}),
	'page.getFlows': z.strictObject({}),
	'page.getCustomFields': z.strictObject({}),
	'page.getOtnTopics': z.strictObject({}),
	'page.getBotFields': z.strictObject({}),
	'page.createBotField': z.strictObject({ body: pageCreateBotFieldBody }),
	'page.setBotField': z.strictObject({ body: pageSetBotFieldBody }),
	'page.setBotFieldByName': z.strictObject({ body: pageSetBotFieldByNameBody }),
	'page.setBotFields': z.strictObject({ body: pageSetBotFieldsBody }),
	'sending.sendContent': z.strictObject({ body: sendingSendContentBody }),
	'sending.sendFlow': z.strictObject({ body: sendingSendFlowBody }),
	'subscriber.getInfo': z.strictObject({ subscriber_id: z.int() }),
	'subscriber.findByName': z.strictObject({ name: z.string() }),
	'subscriber.findByCustomField': z.strictObject({
		field_id: z.int(),
		field_value: z.string(),
	}),
	'subscriber.findBySystemField': z
		.strictObject({
			email: z.string().trim().min(1).optional(),
			phone: z.string().trim().min(1).optional(),
		})
		.refine((v) => (v.email !== undefined) !== (v.phone !== undefined)),
	'subscriber.addTag': z.strictObject({ body: subscriberAddTagBody }),
	'subscriber.addTagByName': z.strictObject({
		body: subscriberAddTagByNameBody,
	}),
	'subscriber.removeTag': z.strictObject({ body: subscriberAddTagBody }),
	'subscriber.removeTagByName': z.strictObject({
		body: subscriberAddTagByNameBody,
	}),
	'subscriber.setCustomField': z.strictObject({
		body: subscriberSetCustomFieldBody,
	}),
	'subscriber.setCustomFields': z.strictObject({
		body: subscriberSetCustomFieldsBody,
	}),
	'subscriber.setCustomFieldByName': z.strictObject({
		body: subscriberSetCustomFieldByNameBody,
	}),
	'subscriber.createSubscriber': z.strictObject({
		body: subscriberCreateSubscriberBody,
	}),
	'subscriber.updateSubscriber': z.strictObject({
		body: subscriberUpdateSubscriberBody,
	}),
};
export const manychatEndpointOutputSchemas = {
	'page.getInfo': pageGetInfoResult,
	'page.createTag': pageCreateTagResult,
	'page.getTags': pageGetTagsResult,
	'page.removeTag': pageRemoveTagResult,
	'page.removeTagByName': pageRemoveTagResult,
	'page.createCustomField': pageCreateCustomFieldResult,
	'page.getGrowthTools': pageGetGrowthToolsResult,
	'page.getFlows': pageGetFlowsResult,
	'page.getCustomFields': pageGetCustomFieldsResult,
	'page.getOtnTopics': pageGetOtnTopicsResult,
	'page.getBotFields': pageGetBotFieldsResult,
	'page.createBotField': pageCreateBotFieldResult,
	'page.setBotField': pageRemoveTagResult,
	'page.setBotFieldByName': pageRemoveTagResult,
	'page.setBotFields': pageRemoveTagResult,
	'sending.sendContent': pageRemoveTagResult,
	'sending.sendFlow': pageRemoveTagResult,
	'subscriber.getInfo': subscriberGetInfoResult,
	'subscriber.findByName': subscriberFindByNameResult,
	'subscriber.findByCustomField': subscriberFindByNameResult,
	'subscriber.findBySystemField': subscriberGetInfoResult,
	'subscriber.addTag': pageRemoveTagResult,
	'subscriber.addTagByName': pageRemoveTagResult,
	'subscriber.removeTag': pageRemoveTagResult,
	'subscriber.removeTagByName': pageRemoveTagResult,
	'subscriber.setCustomField': pageRemoveTagResult,
	'subscriber.setCustomFields': pageRemoveTagResult,
	'subscriber.setCustomFieldByName': pageRemoveTagResult,
	'subscriber.createSubscriber': subscriberGetInfoResult,
	'subscriber.updateSubscriber': subscriberGetInfoResult,
};
