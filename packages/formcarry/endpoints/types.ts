// Generated from the Formcarry v1 OpenAPI document.
import { z } from 'zod';
import { operation } from './operation';

const InUpdateWebhookBody = z.object({
	url: z.string().max(2048).optional(),
	enabled: z.boolean().optional(),
	description: z.string().max(128).nullable().optional(),
	events: z.array(z.enum(['submission.created'])).optional(),
});
const InCreateWebhookBody = z.object({
	url: z.string().max(2048),
	enabled: z.boolean().optional(),
	description: z.string().max(128).nullable().optional(),
	events: z.array(z.enum(['submission.created'])).optional(),
});
const InAddRecipientBody = z.object({ email: z.string() });
const InUpdateFormBody = z.object({
	name: z.string().max(128).optional(),
	active: z.boolean().optional(),
	folder_id: z.string().nullable().optional(),
	storage: z.lazy(() => InStorageBlock).optional(),
	spam: z.lazy(() => InSpamBlock).optional(),
	self_email_notification: z
		.lazy(() => InSelfEmailNotificationBlock)
		.optional(),
	auto_response: z.lazy(() => InAutoResponseBlock).optional(),
	after_submit: z.lazy(() => InAfterSubmitBlock).optional(),
	validation: z.lazy(() => InValidationBlock).optional(),
});
const InValidationCheck = z.object({
	type: z.enum([
		'required',
		'email',
		'url',
		'phone_number',
		'integer',
		'min_length',
		'max_length',
		'contains',
		'not_contains',
	]),
	value: z.string().max(256).nullable().optional(),
	message: z.string().max(512).nullable().optional(),
});
const InValidationRule = z.object({
	field: z.string().max(128),
	checks: z.array(z.lazy(() => InValidationCheck)),
});
const InValidationBlock = z.object({
	enabled: z.boolean().optional(),
	rules: z.array(z.lazy(() => InValidationRule)).optional(),
});
const InAfterSubmitRedirectBlock = z.object({
	success_url: z.string().max(2048).nullable().optional(),
	fail_url: z.string().max(2048).nullable().optional(),
	append_submission_to_url: z.boolean().optional(),
});
const InPageButtonBlock = z.object({
	text: z.string().max(64).nullable().optional(),
	url: z.string().max(2048).nullable().optional(),
});
const InAfterSubmitPageBlock = z.object({
	theme: z.enum(['sweet', 'fancy', 'formal']).optional(),
	mode: z.enum(['light', 'dark', 'system']).optional(),
	headline: z.string().max(256).nullable().optional(),
	message: z.string().max(2000).nullable().optional(),
	logo_url: z.string().max(2048).nullable().optional(),
	logo_dark_url: z.string().max(2048).nullable().optional(),
	logo_size: z.enum(['normal', 'big']).optional(),
	primary_color: z.string().max(32).nullable().optional(),
	secondary_color: z.string().max(32).nullable().optional(),
	return_button: z.lazy(() => InPageButtonBlock).optional(),
	download_button: z.lazy(() => InPageButtonBlock).optional(),
});
const InAfterSubmitBlock = z.object({
	type: z.enum(['formcarry_page', 'redirect']).optional(),
	page: z.lazy(() => InAfterSubmitPageBlock).optional(),
	redirect: z.lazy(() => InAfterSubmitRedirectBlock).optional(),
});
const InAutoResponseTemplateBlock = z.object({
	type: z.enum(['formcarry', 'custom']).optional(),
	theme: z.enum(['formal', 'fancy']).optional(),
	message: z.string().max(20000).nullable().optional(),
	html: z.string().max(200000).nullable().optional(),
});
const InAutoResponseBlock = z.object({
	enabled: z.boolean().optional(),
	subject: z.string().max(256).nullable().optional(),
	from_name: z.string().max(128).nullable().optional(),
	logo_url: z.string().max(2048).nullable().optional(),
	logo_height: z.number().min(16).max(400).nullable().optional(),
	template: z.lazy(() => InAutoResponseTemplateBlock).optional(),
});
const InSenderBlock = z.object({
	type: z.enum(['formcarry', 'email_server', 'premium_server']).optional(),
	server_id: z.string().max(64).nullable().optional(),
	name: z.string().max(128).nullable().optional(),
	email: z.string().max(320).nullable().optional(),
});
const InSelfEmailNotificationTemplateBlock = z.object({
	type: z.enum(['formcarry', 'custom']).optional(),
	theme: z.enum(['formal', 'fancy']).optional(),
	html: z.string().max(200000).nullable().optional(),
});
const InSelfEmailNotificationBlock = z.object({
	enabled: z.boolean().optional(),
	recipients: z.array(z.string()).optional(),
	include_spam: z.boolean().optional(),
	subject: z.string().max(256).nullable().optional(),
	logo_url: z.string().max(2048).nullable().optional(),
	logo_height: z.number().min(16).max(400).nullable().optional(),
	template: z.lazy(() => InSelfEmailNotificationTemplateBlock).optional(),
	sender: z.lazy(() => InSenderBlock).optional(),
});
const InCaptchaBlock = z.object({
	provider: z.enum(['none', 'recaptcha', 'hcaptcha', 'turnstile']).optional(),
	secret_key: z.string().max(512).nullable().optional(),
	secret_key_set: z.boolean().optional(),
});
const InSpamBlock = z.object({
	protection: z.boolean().optional(),
	captcha: z.lazy(() => InCaptchaBlock).optional(),
});
const InStorageBlock = z.object({
	store_submissions: z.boolean().optional(),
	keep_for: z
		.enum(['30_days', '60_days', '90_days', '180_days', '365_days', 'forever'])
		.optional(),
});
const InCreateFormBody = z.object({
	active: z.boolean().optional(),
	folder_id: z.string().nullable().optional(),
	storage: z.lazy(() => InStorageBlock).optional(),
	spam: z.lazy(() => InSpamBlock).optional(),
	self_email_notification: z
		.lazy(() => InSelfEmailNotificationBlock)
		.optional(),
	auto_response: z.lazy(() => InAutoResponseBlock).optional(),
	after_submit: z.lazy(() => InAfterSubmitBlock).optional(),
	validation: z.lazy(() => InValidationBlock).optional(),
	team_id: z.string().optional(),
	name: z.string().max(128),
});
const OutMeFormAccess = z
	.object({ mode: z.string().nullish(), forms: z.array(z.string()).nullish() })
	.passthrough();
const OutMeTeam = z
	.object({
		id: z.string().nullish(),
		name: z.string().nullish(),
		scopes: z.array(z.string()).nullish(),
		form_access: z.lazy(() => OutMeFormAccess).nullish(),
	})
	.passthrough();
const OutMeApp = z
	.object({ id: z.string().nullish(), name: z.string().nullish() })
	.passthrough();
const OutMeKey = z
	.object({
		id: z.string().nullish(),
		name: z.string().nullish(),
		prefix: z.string().nullish(),
		last4: z.string().nullish(),
		kind: z.string().nullish(),
	})
	.passthrough();
const OutMeResponse = z
	.object({
		type: z.string().nullish(),
		key: z.lazy(() => OutMeKey).nullish(),
		app: z.lazy(() => OutMeApp).nullish(),
		scopes: z.array(z.string()).nullish(),
		teams: z.array(z.lazy(() => OutMeTeam)).nullish(),
	})
	.passthrough();
const OutSubmissionSearchList = z
	.object({
		data: z.array(z.lazy(() => OutSubmissionResource)).nullish(),
		forms_searched: z.number().nullish(),
		forms_matched: z.number().nullish(),
		complete: z.boolean().nullish(),
	})
	.passthrough();
const OutSubmissionDeleted = z
	.object({ id: z.string().nullish(), deleted: z.boolean().nullish() })
	.passthrough();
const OutDeliveryResource = z
	.object({
		channel: z.string().nullish(),
		target: z.string().nullish(),
		webhook_id: z.string().nullish(),
		name: z.string().nullish(),
		status: z.string().nullish(),
		code: z.string().nullish(),
		attempt: z.number().nullish(),
		http_status: z.number().nullish(),
		smtp_code: z.number().nullish(),
		node_error_code: z.string().nullish(),
		message: z.string().nullish(),
		occurred_at: z.string().nullish(),
	})
	.passthrough();
const OutSubmissionDeliveriesResource = z
	.object({
		submission_id: z.string().nullish(),
		status: z.string().nullish(),
		deliveries: z.array(z.lazy(() => OutDeliveryResource)).nullish(),
	})
	.passthrough();
const OutSubmissionDeliveriesList = z
	.object({
		data: z.array(z.lazy(() => OutSubmissionDeliveriesResource)).nullish(),
	})
	.passthrough();
const OutSubmissionBucket = z
	.object({ key: z.string().nullish(), count: z.number().nullish() })
	.passthrough();
const OutSubmissionSummary = z
	.object({
		total: z.number().nullish(),
		exact: z.boolean().nullish(),
		group_by: z.string().nullish(),
		buckets: z.array(z.lazy(() => OutSubmissionBucket)).nullish(),
		other: z.number().nullish(),
		truncated: z.boolean().nullish(),
	})
	.passthrough();
const OutSubmissionAttachment = z
	.object({
		key: z.string().nullish(),
		url: z.string().nullish(),
		mime_type: z.string().nullish(),
	})
	.passthrough();
const OutSubmissionField = z
	.object({ key: z.string().nullish(), value: z.string().nullish() })
	.passthrough();
const OutSubmissionResource = z
	.object({
		id: z.string().nullish(),
		form_id: z.string().nullish(),
		created_at: z.string().nullish(),
		spam: z.boolean().nullish(),
		read: z.boolean().nullish(),
		ip: z.string().nullish(),
		country: z.string().nullish(),
		user_agent: z.string().nullish(),
		referer: z.string().nullish(),
		fields: z.array(z.lazy(() => OutSubmissionField)).nullish(),
		attachments: z.array(z.lazy(() => OutSubmissionAttachment)).nullish(),
	})
	.passthrough();
const OutSubmissionList = z
	.object({
		data: z.array(z.lazy(() => OutSubmissionResource)).nullish(),
		has_more: z.boolean().nullish(),
		next_cursor: z.string().nullish(),
	})
	.passthrough();
const OutEmailServerResource = z
	.object({
		id: z.string().nullish(),
		team_id: z.string().nullish(),
		kind: z.string().nullish(),
		name: z.string().nullish(),
		host_or_domain: z.string().nullish(),
		active: z.boolean().nullish(),
	})
	.passthrough();
const OutEmailServerList = z
	.object({ data: z.array(z.lazy(() => OutEmailServerResource)).nullish() })
	.passthrough();
const OutRedeliveryQueued = z
	.object({
		submission_id: z.string().nullish(),
		webhook_id: z.string().nullish(),
		queued: z.boolean().nullish(),
	})
	.passthrough();
const OutWebhookDeliveryResource = z
	.object({
		submission_id: z.string().nullish(),
		webhook_id: z.string().nullish(),
		status: z.string().nullish(),
		code: z.string().nullish(),
		attempt: z.number().nullish(),
		http_status: z.number().nullish(),
		node_error_code: z.string().nullish(),
		message: z.string().nullish(),
		occurred_at: z.string().nullish(),
	})
	.passthrough();
const OutWebhookDeliveryList = z
	.object({
		data: z.array(z.lazy(() => OutWebhookDeliveryResource)).nullish(),
		has_more: z.boolean().nullish(),
	})
	.passthrough();
const OutWebhookDeleted = z
	.object({ id: z.string().nullish(), deleted: z.boolean().nullish() })
	.passthrough();
const OutCreatedWebhookResource = z
	.object({
		id: z.string().nullish(),
		url: z.string().nullish(),
		enabled: z.boolean().nullish(),
		description: z.string().nullish(),
		events: z.array(z.string()).nullish(),
		signing: z.lazy(() => OutWebhookSigning).nullish(),
		last_delivery: z.lazy(() => OutWebhookLastDelivery).nullish(),
		created_at: z.string().nullish(),
		secret: z.string().nullish(),
	})
	.passthrough();
const OutWebhookList = z
	.object({ data: z.array(z.lazy(() => OutWebhookResource)).nullish() })
	.passthrough();
const OutFormFieldUsage = z
	.object({
		name: z.string().nullish(),
		count: z.number().nullish(),
		last_seen: z.string().nullish(),
	})
	.passthrough();
const OutFormFields = z
	.object({
		data: z.array(z.lazy(() => OutFormFieldUsage)).nullish(),
		submissions_read: z.number().nullish(),
	})
	.passthrough();
const OutUploadedImage = z.object({ url: z.string().nullish() }).passthrough();
const OutRecipientList = z
	.object({
		recipients: z.array(z.string()).nullish(),
		pending_approval: z.array(z.string()).nullish(),
	})
	.passthrough();
const OutFormDeleted = z
	.object({ id: z.string().nullish(), deleted: z.boolean().nullish() })
	.passthrough();
const OutValidationCheck = z
	.object({
		type: z.string().nullish(),
		value: z.string().nullish(),
		message: z.string().nullish(),
	})
	.passthrough();
const OutValidationRule = z
	.object({
		field: z.string().nullish(),
		checks: z.array(z.lazy(() => OutValidationCheck)).nullish(),
	})
	.passthrough();
const OutValidationBlock = z
	.object({
		enabled: z.boolean().nullish(),
		rules: z.array(z.lazy(() => OutValidationRule)).nullish(),
	})
	.passthrough();
const OutWebhookLastDelivery = z
	.object({
		at: z.string().nullish(),
		status: z.string().nullish(),
		response_status: z.number().nullish(),
		attempt: z.number().nullish(),
	})
	.passthrough();
const OutWebhookSigning = z
	.object({ algorithm: z.string().nullish(), header: z.string().nullish() })
	.passthrough();
const OutWebhookResource = z
	.object({
		id: z.string().nullish(),
		url: z.string().nullish(),
		enabled: z.boolean().nullish(),
		description: z.string().nullish(),
		events: z.array(z.string()).nullish(),
		signing: z.lazy(() => OutWebhookSigning).nullish(),
		last_delivery: z.lazy(() => OutWebhookLastDelivery).nullish(),
		created_at: z.string().nullish(),
	})
	.passthrough();
const OutAfterSubmitRedirectBlock = z
	.object({
		success_url: z.string().nullish(),
		fail_url: z.string().nullish(),
		append_submission_to_url: z.boolean().nullish(),
	})
	.passthrough();
const OutPageButtonBlock = z
	.object({ text: z.string().nullish(), url: z.string().nullish() })
	.passthrough();
const OutAfterSubmitPageBlock = z
	.object({
		theme: z.string().nullish(),
		mode: z.string().nullish(),
		headline: z.string().nullish(),
		message: z.string().nullish(),
		logo_url: z.string().nullish(),
		logo_dark_url: z.string().nullish(),
		logo_size: z.string().nullish(),
		primary_color: z.string().nullish(),
		secondary_color: z.string().nullish(),
		return_button: z.lazy(() => OutPageButtonBlock).nullish(),
		download_button: z.lazy(() => OutPageButtonBlock).nullish(),
	})
	.passthrough();
const OutAfterSubmitBlock = z
	.object({
		type: z.string().nullish(),
		page: z.lazy(() => OutAfterSubmitPageBlock).nullish(),
		redirect: z.lazy(() => OutAfterSubmitRedirectBlock).nullish(),
	})
	.passthrough();
const OutAutoResponseTemplateBlock = z
	.object({
		type: z.string().nullish(),
		theme: z.string().nullish(),
		message: z.string().nullish(),
		html: z.string().nullish(),
	})
	.passthrough();
const OutAutoResponseBlock = z
	.object({
		enabled: z.boolean().nullish(),
		subject: z.string().nullish(),
		from_name: z.string().nullish(),
		logo_url: z.string().nullish(),
		logo_height: z.number().nullish(),
		template: z.lazy(() => OutAutoResponseTemplateBlock).nullish(),
	})
	.passthrough();
const OutSenderBlock = z
	.object({
		type: z.string().nullish(),
		server_id: z.string().nullish(),
		name: z.string().nullish(),
		email: z.string().nullish(),
	})
	.passthrough();
const OutSelfEmailNotificationTemplateBlock = z
	.object({
		type: z.string().nullish(),
		theme: z.string().nullish(),
		html: z.string().nullish(),
	})
	.passthrough();
const OutSelfEmailNotificationBlock = z
	.object({
		enabled: z.boolean().nullish(),
		recipients: z.array(z.string()).nullish(),
		include_spam: z.boolean().nullish(),
		subject: z.string().nullish(),
		logo_url: z.string().nullish(),
		logo_height: z.number().nullish(),
		template: z.lazy(() => OutSelfEmailNotificationTemplateBlock).nullish(),
		sender: z.lazy(() => OutSenderBlock).nullish(),
	})
	.passthrough();
const OutCaptchaBlock = z
	.object({
		provider: z.string().nullish(),
		secret_key: z.string().nullish(),
		secret_key_set: z.boolean().nullish(),
	})
	.passthrough();
const OutSpamBlock = z
	.object({
		protection: z.boolean().nullish(),
		captcha: z.lazy(() => OutCaptchaBlock).nullish(),
	})
	.passthrough();
const OutStorageBlock = z
	.object({
		store_submissions: z.boolean().nullish(),
		keep_for: z.string().nullish(),
	})
	.passthrough();
const OutSubmissionCounts = z
	.object({ this_month: z.number().nullish(), all_time: z.number().nullish() })
	.passthrough();
const OutFormResource = z
	.object({
		id: z.string().nullish(),
		team_id: z.string().nullish(),
		name: z.string().nullish(),
		endpoint: z.string().nullish(),
		active: z.boolean().nullish(),
		avatar: z.string().nullish(),
		folder_id: z.string().nullish(),
		created_at: z.string().nullish(),
		last_submission_at: z.string().nullish(),
		submissions: z.lazy(() => OutSubmissionCounts).nullish(),
		storage: z.lazy(() => OutStorageBlock).nullish(),
		spam: z.lazy(() => OutSpamBlock).nullish(),
		self_email_notification: z
			.lazy(() => OutSelfEmailNotificationBlock)
			.nullish(),
		auto_response: z.lazy(() => OutAutoResponseBlock).nullish(),
		after_submit: z.lazy(() => OutAfterSubmitBlock).nullish(),
		webhooks: z.array(z.lazy(() => OutWebhookResource)).nullish(),
		validation: z.lazy(() => OutValidationBlock).nullish(),
	})
	.passthrough();
const OutFormList = z
	.object({
		data: z.array(z.lazy(() => OutFormResource)).nullish(),
		has_more: z.boolean().nullish(),
		next_cursor: z.string().nullish(),
	})
	.passthrough();

export const v1Operations = {
	'forms.list': operation(
		'forms.list',
		'GET',
		'/v1/forms',
		z.object({
			limit: z.number().min(1).max(100).optional(),
			cursor: z.string().optional(),
			team_id: z.string().optional(),
		}),
		OutFormList.extend({ data: z.array(OutFormResource) }),
		'read',
		'List forms',
		{ query: ['limit', 'cursor', 'team_id'], store: 'form' },
	),
	'forms.create': operation(
		'forms.create',
		'POST',
		'/v1/forms',
		z.object({}).extend({ body: InCreateFormBody }),
		OutFormResource.extend({ id: z.string().min(1) }),
		'write',
		'Create a form',
		{ json: true, store: 'form' },
	),
	'forms.get': operation(
		'forms.get',
		'GET',
		'/v1/forms/{form_id}',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
		}),
		OutFormResource.extend({ id: z.string().min(1) }),
		'read',
		'Retrieve a form',
		{ path: ['form_id'], store: 'form' },
	),
	'forms.update': operation(
		'forms.update',
		'PATCH',
		'/v1/forms/{form_id}',
		z
			.object({
				form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			})
			.extend({ body: InUpdateFormBody }),
		OutFormResource.extend({ id: z.string().min(1) }),
		'write',
		'Update a form',
		{ path: ['form_id'], json: true, store: 'form' },
	),
	'forms.delete': operation(
		'forms.delete',
		'DELETE',
		'/v1/forms/{form_id}',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
		}),
		OutFormDeleted.extend({ deleted: z.literal(true) }),
		'destructive',
		'Delete a form',
		{ path: ['form_id'], remove: 'form' },
	),
	'recipients.add': operation(
		'recipients.add',
		'POST',
		'/v1/forms/{form_id}/self-email-notification/recipients',
		z
			.object({
				form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			})
			.extend({ body: InAddRecipientBody }),
		OutRecipientList.extend({ recipients: z.array(z.string()) }),
		'destructive',
		'Add a recipient',
		{ path: ['form_id'], json: true },
	),
	'recipients.remove': operation(
		'recipients.remove',
		'DELETE',
		'/v1/forms/{form_id}/self-email-notification/recipients/{email}',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			email: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
		}),
		OutRecipientList.extend({ recipients: z.array(z.string()) }),
		'destructive',
		'Remove a recipient',
		{ path: ['form_id', 'email'] },
	),
	'forms.uploadImage': operation(
		'forms.uploadImage',
		'POST',
		'/v1/forms/{form_id}/images',
		z
			.object({
				form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			})
			.extend({
				body: z.object({
					file: z.base64().min(4).max(6990508),
					use: z.enum([
						'self_email_notification_logo',
						'auto_response_logo',
						'after_submit_logo',
						'after_submit_logo_dark',
					]),
					name: z
						.string()
						.max(64)
						.regex(new RegExp('^[A-Za-z0-9_-]+$'))
						.optional(),
				}),
			}),
		OutUploadedImage.extend({ url: z.string().min(1) }),
		'write',
		'Upload an image',
		{ path: ['form_id'], multipart: true },
	),
	'forms.listFields': operation(
		'forms.listFields',
		'GET',
		'/v1/forms/{form_id}/fields',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
		}),
		OutFormFields.extend({ data: z.array(OutFormFieldUsage) }),
		'read',
		"List a form's fields",
		{ path: ['form_id'] },
	),
	'webhooks.list': operation(
		'webhooks.list',
		'GET',
		'/v1/forms/{form_id}/webhooks',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
		}),
		OutWebhookList.extend({ data: z.array(OutWebhookResource) }),
		'read',
		'List webhooks',
		{ path: ['form_id'] },
	),
	'webhooks.create': operation(
		'webhooks.create',
		'POST',
		'/v1/forms/{form_id}/webhooks',
		z
			.object({
				form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			})
			.extend({ body: InCreateWebhookBody }),
		OutCreatedWebhookResource.extend({
			id: z.string().min(1),
			secret: z.string().min(1),
		}),
		'write',
		'Add a webhook',
		{ path: ['form_id'], json: true },
	),
	'webhooks.get': operation(
		'webhooks.get',
		'GET',
		'/v1/forms/{form_id}/webhooks/{webhook_id}',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			webhook_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
		}),
		OutWebhookResource.extend({ id: z.string().min(1) }),
		'read',
		'Retrieve a webhook',
		{ path: ['form_id', 'webhook_id'] },
	),
	'webhooks.update': operation(
		'webhooks.update',
		'PATCH',
		'/v1/forms/{form_id}/webhooks/{webhook_id}',
		z
			.object({
				form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
				webhook_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			})
			.extend({ body: InUpdateWebhookBody }),
		OutWebhookResource.extend({ id: z.string().min(1) }),
		'write',
		'Update a webhook',
		{ path: ['form_id', 'webhook_id'], json: true },
	),
	'webhooks.delete': operation(
		'webhooks.delete',
		'DELETE',
		'/v1/forms/{form_id}/webhooks/{webhook_id}',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			webhook_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
		}),
		OutWebhookDeleted.extend({ deleted: z.literal(true) }),
		'destructive',
		'Delete a webhook',
		{ path: ['form_id', 'webhook_id'] },
	),
	'webhookDeliveries.list': operation(
		'webhookDeliveries.list',
		'GET',
		'/v1/forms/{form_id}/webhooks/{webhook_id}/deliveries',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			webhook_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			status: z
				.enum(['succeeded', 'failed', 'retrying', 'pending', 'skipped'])
				.optional(),
			limit: z.number().min(1).max(100).optional(),
			before: z.string().optional(),
		}),
		OutWebhookDeliveryList.extend({
			data: z.array(OutWebhookDeliveryResource),
		}),
		'read',
		'List deliveries',
		{ path: ['form_id', 'webhook_id'], query: ['status', 'limit', 'before'] },
	),
	'webhookDeliveries.get': operation(
		'webhookDeliveries.get',
		'GET',
		'/v1/forms/{form_id}/webhooks/{webhook_id}/deliveries/{submission_id}',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			webhook_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			submission_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
		}),
		OutWebhookDeliveryResource,
		'read',
		'Retrieve a delivery',
		{ path: ['form_id', 'webhook_id', 'submission_id'] },
	),
	'webhookDeliveries.redeliver': operation(
		'webhookDeliveries.redeliver',
		'POST',
		'/v1/forms/{form_id}/webhooks/{webhook_id}/deliveries/{submission_id}/redeliver',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			webhook_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			submission_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
		}),
		OutRedeliveryQueued.extend({ queued: z.literal(true) }),
		'destructive',
		'Send a submission again',
		{ path: ['form_id', 'webhook_id', 'submission_id'] },
	),
	'emailServers.list': operation(
		'emailServers.list',
		'GET',
		'/v1/email-servers',
		z.object({}),
		OutEmailServerList.extend({ data: z.array(OutEmailServerResource) }),
		'read',
		'List email servers',
		{},
	),
	'submissions.list': operation(
		'submissions.list',
		'GET',
		'/v1/forms/{form_id}/submissions',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			status: z.enum(['inbox', 'spam', 'all']).optional(),
			read: z.enum(['true', 'false']).optional(),
			has_attachments: z.enum(['true', 'false']).optional(),
			created_after: z.string().optional(),
			created_before: z.string().optional(),
			country: z.string().optional(),
			q: z.string().optional(),
			order: z.enum(['newest', 'oldest']).optional(),
			limit: z.number().min(1).max(100).optional(),
			cursor: z.string().optional(),
			fields: z.string().optional(),
		}),
		OutSubmissionList.extend({ data: z.array(OutSubmissionResource) }),
		'read',
		'List submissions',
		{
			path: ['form_id'],
			query: [
				'status',
				'read',
				'has_attachments',
				'created_after',
				'created_before',
				'country',
				'q',
				'order',
				'limit',
				'cursor',
				'fields',
			],
			store: 'submission',
		},
	),
	'submissions.summary': operation(
		'submissions.summary',
		'GET',
		'/v1/forms/{form_id}/submissions/summary',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			status: z.enum(['inbox', 'spam', 'all']).optional(),
			read: z.enum(['true', 'false']).optional(),
			has_attachments: z.enum(['true', 'false']).optional(),
			created_after: z.string().optional(),
			created_before: z.string().optional(),
			country: z.string().optional(),
			q: z.string().optional(),
			group_by: z.string().optional(),
		}),
		OutSubmissionSummary.extend({ total: z.number() }),
		'read',
		'Count submissions',
		{
			path: ['form_id'],
			query: [
				'status',
				'read',
				'has_attachments',
				'created_after',
				'created_before',
				'country',
				'q',
				'group_by',
			],
		},
	),
	'submissions.listDeliveries': operation(
		'submissions.listDeliveries',
		'GET',
		'/v1/forms/{form_id}/submissions/deliveries',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			submission_ids: z.string(),
		}),
		OutSubmissionDeliveriesList.extend({
			data: z.array(OutSubmissionDeliveriesResource),
		}),
		'read',
		'Read what happened to submissions',
		{ path: ['form_id'], query: ['submission_ids'] },
	),
	'submissions.get': operation(
		'submissions.get',
		'GET',
		'/v1/forms/{form_id}/submissions/{submission_id}',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			submission_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
		}),
		OutSubmissionResource.extend({ id: z.string().min(1) }),
		'read',
		'Retrieve a submission',
		{ path: ['form_id', 'submission_id'], store: 'submission' },
	),
	'submissions.delete': operation(
		'submissions.delete',
		'DELETE',
		'/v1/forms/{form_id}/submissions/{submission_id}',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			submission_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
		}),
		OutSubmissionDeleted.extend({ deleted: z.literal(true) }),
		'destructive',
		'Delete a submission',
		{ path: ['form_id', 'submission_id'], remove: 'submission' },
	),
	'submissions.spam': operation(
		'submissions.spam',
		'POST',
		'/v1/forms/{form_id}/submissions/{submission_id}/spam',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			submission_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
		}),
		OutSubmissionResource.extend({ id: z.string().min(1) }),
		'write',
		'Mark a submission as spam',
		{ path: ['form_id', 'submission_id'] },
	),
	'submissions.restore': operation(
		'submissions.restore',
		'POST',
		'/v1/forms/{form_id}/submissions/{submission_id}/restore',
		z.object({
			form_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
			submission_id: z.string().min(1).regex(new RegExp('^(?!\\.{1,2}$).+')),
		}),
		OutSubmissionResource.extend({ id: z.string().min(1) }),
		'write',
		'Restore a submission from spam',
		{ path: ['form_id', 'submission_id'] },
	),
	'submissions.search': operation(
		'submissions.search',
		'GET',
		'/v1/submissions',
		z.object({
			status: z.enum(['inbox', 'spam', 'all']).optional(),
			read: z.enum(['true', 'false']).optional(),
			has_attachments: z.enum(['true', 'false']).optional(),
			created_after: z.string().optional(),
			created_before: z.string().optional(),
			country: z.string().optional(),
			q: z.string().optional(),
			order: z.enum(['newest', 'oldest']).optional(),
			limit: z.number().min(1).max(100).optional(),
			fields: z.string().optional(),
			team_id: z.string().optional(),
			form_ids: z.string().optional(),
		}),
		OutSubmissionSearchList.extend({ data: z.array(OutSubmissionResource) }),
		'read',
		'Search submissions across forms',
		{
			query: [
				'status',
				'read',
				'has_attachments',
				'created_after',
				'created_before',
				'country',
				'q',
				'order',
				'limit',
				'fields',
				'team_id',
				'form_ids',
			],
			store: 'submission',
		},
	),
	'auth.verify': operation(
		'auth.verify',
		'GET',
		'/v1/me',
		z.object({}),
		OutMeResponse.extend({ type: z.string().min(1) }),
		'read',
		'Retrieve the current key or connection',
		{},
	),
	'health.check': operation(
		'health.check',
		'GET',
		'/v1/health',
		z.object({}),
		z.object({ status: z.literal('ok') }).passthrough(),
		'read',
		'Check that the API is up',
		{ public: true },
	),
} as const;

import { legacyOperations } from './legacy';

const operations = { ...v1Operations, ...legacyOperations };

export const EndpointInputSchemas = {
	'forms.list': operations['forms.list'].schemas.input,
	'forms.create': operations['forms.create'].schemas.input,
	'forms.get': operations['forms.get'].schemas.input,
	'forms.update': operations['forms.update'].schemas.input,
	'forms.delete': operations['forms.delete'].schemas.input,
	'forms.uploadImage': operations['forms.uploadImage'].schemas.input,
	'forms.listFields': operations['forms.listFields'].schemas.input,
	'recipients.add': operations['recipients.add'].schemas.input,
	'recipients.remove': operations['recipients.remove'].schemas.input,
	'webhooks.list': operations['webhooks.list'].schemas.input,
	'webhooks.create': operations['webhooks.create'].schemas.input,
	'webhooks.get': operations['webhooks.get'].schemas.input,
	'webhooks.update': operations['webhooks.update'].schemas.input,
	'webhooks.delete': operations['webhooks.delete'].schemas.input,
	'webhookDeliveries.list': operations['webhookDeliveries.list'].schemas.input,
	'webhookDeliveries.get': operations['webhookDeliveries.get'].schemas.input,
	'webhookDeliveries.redeliver':
		operations['webhookDeliveries.redeliver'].schemas.input,
	'emailServers.list': operations['emailServers.list'].schemas.input,
	'submissions.list': operations['submissions.list'].schemas.input,
	'submissions.summary': operations['submissions.summary'].schemas.input,
	'submissions.listDeliveries':
		operations['submissions.listDeliveries'].schemas.input,
	'submissions.get': operations['submissions.get'].schemas.input,
	'submissions.delete': operations['submissions.delete'].schemas.input,
	'submissions.spam': operations['submissions.spam'].schemas.input,
	'submissions.restore': operations['submissions.restore'].schemas.input,
	'submissions.search': operations['submissions.search'].schemas.input,
	'auth.verify': operations['auth.verify'].schemas.input,
	'health.check': operations['health.check'].schemas.input,
	'legacy.verify': operations['legacy.verify'].schemas.input,
	'legacy.createForm': operations['legacy.createForm'].schemas.input,
	'legacy.deleteForm': operations['legacy.deleteForm'].schemas.input,
	'legacy.listSubmissions': operations['legacy.listSubmissions'].schemas.input,
} as const;

export const EndpointOutputSchemas = {
	'forms.list': operations['forms.list'].schemas.output,
	'forms.create': operations['forms.create'].schemas.output,
	'forms.get': operations['forms.get'].schemas.output,
	'forms.update': operations['forms.update'].schemas.output,
	'forms.delete': operations['forms.delete'].schemas.output,
	'forms.uploadImage': operations['forms.uploadImage'].schemas.output,
	'forms.listFields': operations['forms.listFields'].schemas.output,
	'recipients.add': operations['recipients.add'].schemas.output,
	'recipients.remove': operations['recipients.remove'].schemas.output,
	'webhooks.list': operations['webhooks.list'].schemas.output,
	'webhooks.create': operations['webhooks.create'].schemas.output,
	'webhooks.get': operations['webhooks.get'].schemas.output,
	'webhooks.update': operations['webhooks.update'].schemas.output,
	'webhooks.delete': operations['webhooks.delete'].schemas.output,
	'webhookDeliveries.list': operations['webhookDeliveries.list'].schemas.output,
	'webhookDeliveries.get': operations['webhookDeliveries.get'].schemas.output,
	'webhookDeliveries.redeliver':
		operations['webhookDeliveries.redeliver'].schemas.output,
	'emailServers.list': operations['emailServers.list'].schemas.output,
	'submissions.list': operations['submissions.list'].schemas.output,
	'submissions.summary': operations['submissions.summary'].schemas.output,
	'submissions.listDeliveries':
		operations['submissions.listDeliveries'].schemas.output,
	'submissions.get': operations['submissions.get'].schemas.output,
	'submissions.delete': operations['submissions.delete'].schemas.output,
	'submissions.spam': operations['submissions.spam'].schemas.output,
	'submissions.restore': operations['submissions.restore'].schemas.output,
	'submissions.search': operations['submissions.search'].schemas.output,
	'auth.verify': operations['auth.verify'].schemas.output,
	'health.check': operations['health.check'].schemas.output,
	'legacy.verify': operations['legacy.verify'].schemas.output,
	'legacy.createForm': operations['legacy.createForm'].schemas.output,
	'legacy.deleteForm': operations['legacy.deleteForm'].schemas.output,
	'legacy.listSubmissions': operations['legacy.listSubmissions'].schemas.output,
} as const;
