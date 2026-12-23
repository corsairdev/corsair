import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { DiditContext } from '../index';

function operation<
	// The generic constraint covers unrelated input shapes. The caller keeps each exact schema.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE',
	path: string,
	input: I,
	output: O,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
) {
	const endpoint: CorsairEndpoint<
		DiditContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const result = input.safeParse(raw);
		if (!result.success) throw new Error('Invalid Didit ' + id + ' input');
		const params: Record<string, string> = {};
		// The parsed JSON fields vary by operation and can include nested arrays and objects.
		const fields: Record<string, unknown> = {};
		for (const [field, value] of Object.entries(result.data)) {
			if (value === undefined) continue;
			if (path.includes('{' + field + '}')) {
				const part = String(value);
				if (!part || part === '.' || part === '..')
					throw new Error('Invalid Didit ' + id + ' path');
				params[field] = part;
			} else if (method === 'GET' || field === 'idempotencyKey')
				params[field] = Array.isArray(value) ? value.join(',') : String(value);
			else fields[field] = value;
		}
		const response = await send(
			ctx.key,
			method,
			path,
			params,
			Object.keys(fields).length ? fields : undefined,
		);
		const parsed = output.safeParse(response);
		if (!parsed.success) throw new Error('Invalid Didit ' + id + ' response');
		return parsed.data;
	};
	return { endpoint, input, output, description, riskLevel };
}
const text = z.string().trim().min(1);
const uuid = z.guid();
const token = z.string().regex(/^[!-~]{1,255}$/);
const record = z.record(z.string(), z.json());
const events = z
	.array(
		z.enum([
			'status.updated',
			'data.updated',
			'user.status.updated',
			'user.data.updated',
			'business.status.updated',
			'business.data.updated',
			'activity.created',
			'transaction.created',
			'transaction.status.updated',
			'travel_rule.status.updated',
			'workflow.compliance_changed',
			'transaction_rule_suggestions.created',
			'auth.signup',
			'auth.login',
			'auth.login_failed',
			'auth.password_reset_requested',
			'auth.password_reset_completed',
			'auth.mfa_changed',
			'auth.new_device',
			'auth.account_locked',
			'investigator.report.ready',
			'investigator.decision.automated',
			'investigator.decision.overridden',
			'investigator.decision.contested',
			'investigator.question.raised',
			'investigator.automation.paused',
			'investigator.rfi.answered',
			'investigator.rfi.overdue',
			'investigator.drift.detected',
			'investigator.sla.breached',
			'investigator.qa.failed',
			'investigator.external.report.ready',
			'bank.link.completed',
			'bank.link.cancelled',
			'bank.link.expired',
			'bank.link.failed',
			'bank.connection.created',
			'bank.connection.updated',
			'bank.connection.consent_expiring',
			'bank.connection.renewal_required',
			'bank.connection.renewed',
			'bank.connection.revoked',
			'bank.connection.deleted',
			'bank.connection.history_complete',
			'bank.data.updated',
			'bank.sync.completed',
			'bank.sync.failed',
			'bank.sync.recovered',
			'message.status.updated',
			'message.received',
			'contact.consent.updated',
		]),
	)
	.min(1);
function page<S extends z.ZodType>(schema: S) {
	return z.object({
		count: z.int().nonnegative(),
		next: z.string().nullish(),
		previous: z.string().nullish(),
		results: z.array(schema),
	});
}
const session = z.object({
	session_id: text,
	session_number: z.int().nullish(),
	session_kind: z.string().nullish(),
	session_url: z.string().nullish(),
	status: text,
	vendor_data: z.string().nullish(),
	workflow_id: z.string().nullish(),
	created_at: z.string().nullish(),
	expires_at: z.string().nullish(),
	environment: z.string().nullish(),
});
// The earlier results use the same per-feature arrays as the current decision.
// A resubmission contains only the steps that the reviewer sent back.
const reports = {
	id_verifications: z.array(record).nullish(),
	nfc_verifications: z.array(record).nullish(),
	liveness_checks: z.array(record).nullish(),
	face_matches: z.array(record).nullish(),
	phone_verifications: z.array(record).nullish(),
	email_verifications: z.array(record).nullish(),
	poa_verifications: z.array(record).nullish(),
	aml_screenings: z.array(record).nullish(),
	ip_analyses: z.array(record).nullish(),
	registry_checks: z.array(record).nullish(),
	key_people_checks: z.array(record).nullish(),
	document_verifications: z.array(record).nullish(),
	geolocation_checks: z.array(record).nullish(),
	signatures: z.array(record).nullish(),
	bank_verifications: z.array(record).nullish(),
	document_ai_documents: z.array(record).nullish(),
	questionnaire_responses: z.array(record).nullish(),
	database_validations: z.array(record).nullish(),
};
const resubmission = z.object({
	number: z.int().positive(),
	created_at: text,
	previous_status: text,
	nodes: z.array(z.object({ node_id: text, feature: text })),
	reasons: z.record(z.string(), z.string()).nullish(),
	requested_by: z
		.object({
			name: z.string().nullish(),
			email: z.string().nullish(),
			type: z.string().nullish(),
		})
		.nullish(),
	results: z.object(reports).catchall(z.json()),
});
// Workflow routing events omit the device fields. The details depend on the event type.
const sessionEvent = z.object({
	uuid: z.string().optional(),
	event_type: text,
	sent_at: z.int(),
	created_at: z.string().optional(),
	component: z.string().nullish(),
	feature_step: z.string().nullish(),
	step: z.string().nullish(),
	details: record.nullish(),
	ip_address: z.string().nullish(),
	user_agent: z.string().nullish(),
	device_info: record.nullish(),
	file_url: z.string().nullish(),
});
const listSession = session.extend({
	didit_internal_id: text.nullish(),
	features: z
		.array(z.object({ feature: text, status: z.string().nullish() }))
		.nullish(),
});
const decision = session.extend({
	status_override: z
		.object({
			overridden_at: z.string().nullish(),
			automatic_status: z.string().nullish(),
		})
		.nullish(),
	assignee: z
		.object({ email: z.string().nullish(), assigned_at: z.string().nullish() })
		.nullish(),
	waiting_since: z.string().nullish(),
	sla_due_at: z.string().nullish(),
	...reports,
	reviews: z.array(record).nullish(),
	resubmissions: z.array(resubmission).optional(),
	// KYC can expand the event timeline. KYB keeps the normal feature strings.
	features: z
		.array(
			z.union([
				z.string(),
				z.object({ feature: text, node_id: z.string().nullish() }),
			]),
		)
		.nullish(),
	events: z.array(sessionEvent).optional(),
	activity_reviews: z.array(record).nullish(),
	blocklisted: z.json().optional(),
	cost_breakdown: z
		.array(
			z.object({
				usage_type: z.string(),
				price: z.union([z.number(), z.string()]),
				details: z.json().optional(),
				created_at: z.string(),
			}),
		)
		.nullish(),
	workflow_type: z.string().nullish(),
	workflow_version: z.int().nullish(),
	workflow_version_id: z.string().nullish(),
	workflow_terminal_node_id: z.string().nullish(),
	api_service: z.string().nullish(),
	session_type: z.string().nullish(),
	has_device_nfc_support: z.boolean().nullish(),
	metadata: z.json().optional(),
	decision_trace: record.nullish(),
	fraud_check: record.nullish(),
});
const workflow = z.object({
	uuid: text,
	workflow_id: text,
	workflow_label: z.string().nullish(),
	workflow_type: z.string().nullish(),
	is_default: z.boolean().nullish(),
	is_archived: z.boolean().nullish(),
	status: z.string().nullish(),
	version: z.int().nullish(),
	features: z.string().nullish(),
	is_simple_workflow: z.boolean().nullish(),
	is_editable: z.boolean().nullish(),
	session_expiration_time: z.int().nullish(),
});
const entity = z.object({
	didit_internal_id: text,
	vendor_data: z.string().nullish(),
	display_name: z.string().nullish(),
	full_name: z.string().nullish(),
	legal_name: z.string().nullish(),
	country_code: z.string().nullish(),
	registration_number: z.string().nullish(),
	status: text,
	approved_count: z.int().nullish(),
	declined_count: z.int().nullish(),
	session_count: z.int().nullish(),
	metadata: record.nullish(),
	verification_link: record.nullish(),
});
const deleted = z.object({
	deleted: z.int(),
	deleted_verifications: z.int(),
	deleted_transactions: z.int(),
	retained_face_templates: z
		.array(z.object({ uuid: text, expires_at: z.string().nullish() }))
		.optional(),
});
const list = z.object({
	uuid: text,
	name: text,
	list_type: z.string(),
	entry_type: z.string(),
	description: z.string().nullish(),
	entry_count: z.int().nullish(),
	is_system: z.boolean().optional(),
});
const entry = z.object({
	uuid: text,
	value: z.string(),
	display_label: z.string().nullish(),
	comment: z.string().nullish(),
	reference_session_id: z.string().nullish(),
	metadata: record.nullish(),
});
const review = z.object({
	uuid: text,
	title: z.string(),
	case_number: z.string().nullish(),
	status: text,
	priority: z.string().nullish(),
	resolution: z.string().nullish(),
	tags: z.array(z.json()).nullish(),
	created_at: z.string().nullish(),
	due_at: z.string().nullish(),
});
const note = z.object({
	uuid: text,
	comment: z.string(),
	is_internal: z.boolean().optional(),
	created_at: z.string().optional(),
});
// Signing secrets and delivery request headers never leave the API client.
const destination = z.object({
	uuid: text,
	label: z.string(),
	url: z.string(),
	enabled: z.boolean(),
	webhook_version: z.string(),
	subscribed_events: z.array(z.string()),
	deliveries_count: z.int().optional(),
	failed_deliveries_count: z.int().optional(),
	previous_secret_expires_at: z.string().nullish(),
});
const delivery = z.object({
	uuid: text,
	session_id: z.string().nullish(),
	response_status: z.int().nullish(),
	response_time_ms: z.int().nullish(),
	status: z.string().nullish(),
	webhook_type: text,
	created_at: z.string().nullish(),
});

const operations = {
	'sessions.list': operation(
		'sessions.list',
		'GET',
		'/v3/sessions/',
		z.strictObject({
			session_kind: z.enum(['user', 'business', 'all']).optional(),
			limit: z.int().min(1).max(1000000).optional(),
			offset: z.int().min(0).max(1000000).optional(),
			status: z.string().optional(),
			vendor_data: text.optional(),
			search: z.string().optional(),
			workflow_id: z.string().optional(),
			date_from: z.string().optional(),
			date_to: z.string().optional(),
			tags: z.string().optional(),
			decided_from: z.string().optional(),
			decided_to: z.string().optional(),
			country: z.string().optional(),
			document_type: z.string().optional(),
			region: z.string().optional(),
			didit_internal_id: uuid.optional(),
			session_type: z.string().optional(),
			api_service: z
				.enum([
					'ID_VERIFICATION',
					'FACE_MATCH',
					'AGE_ESTIMATION',
					'FACE_SEARCH',
					'POA',
					'AML',
					'KYB_REGISTRY',
					'PASSIVE_LIVENESS',
					'DATABASE_VALIDATION',
					'PHONE_VERIFICATION',
					'EMAIL_VERIFICATION',
				])
				.optional(),
			screened_full_name: z.string().optional(),
			warning: z.string().optional(),
			status_initialized_as_in_review: z.boolean().optional(),
			is_kyc_to_be_reviewed: z.boolean().optional(),
			euuid: uuid.optional(),
			organization_name: z.string().optional(),
		}),
		page(listSession),
		'read',
		'Find verification sessions by workflow, time, status, identity and review filters.',
	),
	'sessions.create': operation(
		'sessions.create',
		'POST',
		'/v3/session/',
		z.strictObject({
			idempotencyKey: token.optional(),
			workflow_id: uuid,
			vendor_data: z.string().optional(),
			multi_account_segment: z.string().max(64).optional(),
			callback: z.string().optional(),
			callback_method: z.enum(['initiator', 'completer', 'both']).optional(),
			metadata: z.json().optional(),
			tags: z.array(z.string().max(50)).max(10).optional(),
			session_expiration_time: z.int().min(3600).max(2419200).optional(),
			language: z
				.enum([
					'en',
					'ar',
					'bg',
					'bn',
					'bs',
					'ca',
					'cnr',
					'cs',
					'da',
					'de',
					'el',
					'es',
					'et',
					'fa',
					'fi',
					'fr',
					'he',
					'hi',
					'hr',
					'hu',
					'hy',
					'id',
					'it',
					'ja',
					'ka',
					'kk',
					'ko',
					'ky',
					'lt',
					'lv',
					'mk',
					'mn',
					'ms',
					'nl',
					'no',
					'pl',
					'pt-BR',
					'pt',
					'ro',
					'ru',
					'sk',
					'sl',
					'so',
					'sq',
					'sr',
					'sv',
					'th',
					'tr',
					'uk',
					'uz',
					'vi',
					'zh-CN',
					'zh-TW',
					'zh',
				])
				.optional(),
			contact_details: z
				.strictObject({
					email: z.email().optional(),
					send_notification_emails: z.boolean().optional(),
					email_lang: z
						.enum([
							'en',
							'ar',
							'bg',
							'bn',
							'bs',
							'ca',
							'cnr',
							'cs',
							'da',
							'de',
							'el',
							'es',
							'et',
							'fa',
							'fi',
							'fr',
							'he',
							'hi',
							'hr',
							'hu',
							'hy',
							'id',
							'it',
							'ja',
							'ka',
							'kk',
							'ko',
							'ky',
							'lt',
							'lv',
							'mk',
							'mn',
							'ms',
							'nl',
							'no',
							'pl',
							'pt-BR',
							'pt',
							'ro',
							'ru',
							'sk',
							'sl',
							'so',
							'sq',
							'sr',
							'sv',
							'th',
							'tr',
							'uk',
							'uz',
							'vi',
							'zh-CN',
							'zh-TW',
							'zh',
						])
						.optional(),
					phone: z.string().optional(),
				})
				.optional(),
			expected_details: z
				.strictObject({
					first_name: z.string().optional(),
					last_name: z.string().optional(),
					date_of_birth: z.string().optional(),
					gender: z.enum(['M', 'F']).nullable().optional(),
					nationality: z.string().optional(),
					country: z.string().optional(),
					id_country: z.string().optional(),
					poa_country: z.string().optional(),
					address: z.string().optional(),
					identification_number: z.string().optional(),
					identification_number_type: z.string().nullable().optional(),
					ip_address: z.string().optional(),
					expected_document_types: z
						.array(z.enum(['P', 'ID', 'DL', 'RP', 'HIC', 'TC', 'SSC']))
						.optional(),
					company_name: z.string().max(255).optional(),
					registry_country: z.string().max(10).optional(),
					registration_number: z.string().max(100).optional(),
				})
				.optional(),
			portrait_image: z.string().optional(),
			sandbox_scenario: z.string().optional(),
			sign: z
				.strictObject({
					documents: z
						.array(
							z.strictObject({
								title: z.string().min(1).max(255).optional(),
								file_name: z.string().min(1).max(255),
								content_base64: z.string(),
								fields: z
									.array(
										z.strictObject({
											key: z.json(),
											type: z.json(),
											role: z.json().optional(),
											page: z.json().optional(),
											x: z.json().optional(),
											y: z.json().optional(),
											width: z.json().optional(),
											height: z.json().optional(),
											anchor: z.json().optional(),
											required: z.json().optional(),
											label: z.json().optional(),
											placeholder: z.json().optional(),
											validation: z.json().optional(),
											prefill: z.json().optional(),
											editable_when_prefilled: z.json().optional(),
											checked_by_default: z.json().optional(),
											date_format: z.json().optional(),
										}),
									)
									.max(200)
									.optional(),
							}),
						)
						.min(1)
						.max(20)
						.optional(),
					field_values: record.optional(),
				})
				.optional(),
			user_state: z.string().max(16).optional(),
			biometric_consent: z
				.strictObject({
					given_at: z.string(),
					text_version: z.string().max(64),
				})
				.optional(),
		}),
		session.extend({
			session_token: z.string().nullish(),
			metadata: z.json().optional(),
			callback: z.string().nullish(),
			url: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			workflow_version: z.int().nullish(),
		}),
		'destructive',
		'Start a billable verification. Keep the returned session token and verification link private.',
	),
	'sessions.get': operation(
		'sessions.get',
		'GET',
		'/v3/session/{sessionId}/decision/',
		z.strictObject({
			sessionId: uuid,
			include: z
				.enum(['events', 'resubmissions', 'events,resubmissions'])
				.optional(),
		}),
		decision,
		'read',
		'Read verification reports and optionally include events, prior submissions or both.',
	),
	'sessions.updateStatus': operation(
		'sessions.updateStatus',
		'PATCH',
		'/v3/session/{sessionId}/update-status/',
		z.strictObject({
			sessionId: uuid,
			idempotencyKey: token.optional(),
			new_status: z.enum(['Approved', 'Declined', 'Resubmitted']),
			comment: z.string().optional(),
			nodes_to_resubmit: z
				.array(
					z.strictObject({
						node_id: z.string(),
						feature: z.enum([
							'OCR',
							'OCR_BACK',
							'NFC',
							'AML',
							'FACE',
							'LIVENESS',
							'FACE_MATCH',
							'IP_ANALYSIS',
							'AGE_ESTIMATION',
							'PROOF_OF_ADDRESS',
							'PHONE_VERIFICATION',
							'EMAIL_VERIFICATION',
							'FACE_SEARCH',
							'DATABASE_VALIDATION',
							'QUESTIONNAIRE',
							'DOCUMENT_AI',
							'KYB_DOCUMENTS',
							'ID_VERIFICATION',
							'POA',
							'PHONE',
							'EMAIL',
							'KYB_REGISTRY',
							'KYB_KEY_PEOPLE',
							'KYB',
							'GEOLOCATION',
						]),
					}),
				)
				.optional(),
			send_email: z.boolean().optional(),
			email_address: z.string().optional(),
			email_language: z.string().optional(),
			email_preview_token: z.string().min(1).max(512).optional(),
			link_to_session_id: uuid.optional(),
			link_reason: z.string().regex(/\S/).min(1).max(2000).optional(),
		}),
		z.object({ session_id: text }),
		'destructive',
		'Approve, decline or request resubmission after human review.',
	),
	'sessions.delete': operation(
		'sessions.delete',
		'DELETE',
		'/v3/session/{sessionId}/delete/',
		z.strictObject({
			sessionId: uuid,
			idempotencyKey: token.optional(),
			retain_face_embeddings: z.boolean().nullable().optional(),
			face_retention_days: z.int().min(1).max(3650).optional(),
			face_retention_deadline: z.string().optional(),
			deletion_instruction: z
				.enum(['operational_session_delete', 'privacy_erasure'])
				.optional(),
			instruction_id: z.string().max(255).optional(),
		}),
		z.object({
			session_id: text,
			face_retention_outcome: z.string().nullish(),
			deleted_child_verifications: z.int().optional(),
		}),
		'destructive',
		'Permanently delete the session with explicit retention settings.',
	),
	'billing.balance': operation(
		'billing.balance',
		'GET',
		'/v3/billing/balance/',
		z.strictObject({}),
		z.object({
			balance: text,
			auto_refill_enabled: z.boolean(),
			auto_refill_amount: z.string().nullish(),
			auto_refill_threshold: z.string().nullish(),
		}),
		'read',
		'Read the current credit balance and automatic refill settings.',
	),
	'users.list': operation(
		'users.list',
		'GET',
		'/v3/users/',
		z.strictObject({
			limit: z.int().min(1).max(1000000).optional(),
			offset: z.int().min(0).max(1000000).optional(),
			lookup: uuid.optional(),
		}),
		page(entity),
		'read',
		'List users with session and decision counts.',
	),
	'users.get': operation(
		'users.get',
		'GET',
		'/v3/users/{vendor_data}/',
		z.strictObject({ vendor_data: text }),
		entity,
		'read',
		'Read a user by external identifier.',
	),
	'users.create': operation(
		'users.create',
		'POST',
		'/v3/users/create/',
		z.strictObject({
			idempotencyKey: token.optional(),
			vendor_data: z.string(),
			full_name: z.string().max(512).nullable().optional(),
			display_name: z.string().max(255).nullable().optional(),
			date_of_birth: z.string().nullable().optional(),
			status: z.enum(['ACTIVE', 'FLAGGED', 'BLOCKED']).optional(),
			metadata: record.nullable().optional(),
			approved_emails: z.array(z.string()).optional(),
			approved_phones: z.array(z.string()).optional(),
			issuing_states: z.array(z.string()).optional(),
			first_name: z.string().max(255).optional(),
			last_name: z.string().max(255).optional(),
			email: z.email().optional(),
			phone_number: z.string().max(32).optional(),
			country: z.string().max(3).optional(),
			send_verification_link: z.boolean().optional(),
			workflow_id: uuid.optional(),
			language: z.string().max(10).optional(),
		}),
		entity,
		'destructive',
		'Create a user record for the application.',
	),
	'users.update': operation(
		'users.update',
		'PATCH',
		'/v3/users/{vendor_data}/',
		z
			.strictObject({
				vendor_data: text,
				idempotencyKey: token.optional(),
				full_name: z.string().max(512).nullable().optional(),
				display_name: z.string().nullable().optional(),
				date_of_birth: z.string().nullable().optional(),
				status: z.enum(['ACTIVE', 'FLAGGED', 'BLOCKED']).optional(),
				metadata: record.nullable().optional(),
				approved_emails: z.array(z.string()).optional(),
				approved_phones: z.array(z.string()).optional(),
				issuing_states: z.array(z.string()).optional(),
				reason: z.string().max(1000).nullable().optional(),
			})
			.refine((v) =>
				Object.entries(v).some(
					([k, value]) =>
						[
							'full_name',
							'display_name',
							'date_of_birth',
							'status',
							'metadata',
							'approved_emails',
							'approved_phones',
							'issuing_states',
							'reason',
						].includes(k) && value !== undefined,
				),
			),
		entity,
		'destructive',
		'Change the user profile or review status.',
	),
	'users.changeStatus': operation(
		'users.changeStatus',
		'PATCH',
		'/v3/users/{vendor_data}/update-status/',
		z.strictObject({
			vendor_data: text,
			idempotencyKey: token.optional(),
			status: z.enum(['ACTIVE', 'FLAGGED', 'BLOCKED']),
			reason: z.string().max(1000).nullable().optional(),
		}),
		entity,
		'destructive',
		'Change the user lifecycle state. Blocking also updates the blocklist.',
	),
	'users.delete': operation(
		'users.delete',
		'POST',
		'/v3/users/delete/',
		z
			.strictObject({
				idempotencyKey: token.optional(),
				vendor_data_list: z
					.array(z.string().refine((v) => v.trim().length > 0))
					.min(1)
					.optional(),
				didit_internal_id_list: z.array(uuid).min(1).optional(),
				retain_face_embeddings: z.boolean().optional(),
				face_retention_days: z.int().min(1).max(3650).optional(),
			})
			.refine(
				(v) =>
					v.vendor_data_list !== undefined ||
					v.didit_internal_id_list !== undefined,
			),
		deleted,
		'destructive',
		'Delete selected users and related records.',
	),
	'businesses.list': operation(
		'businesses.list',
		'GET',
		'/v3/businesses/',
		z.strictObject({
			limit: z.int().min(1).max(1000000).optional(),
			offset: z.int().min(0).max(1000000).optional(),
		}),
		page(entity),
		'read',
		'List businesses with session and decision counts.',
	),
	'businesses.get': operation(
		'businesses.get',
		'GET',
		'/v3/businesses/{vendor_data}/',
		z.strictObject({ vendor_data: text }),
		entity,
		'read',
		'Read a business by external identifier.',
	),
	'businesses.create': operation(
		'businesses.create',
		'POST',
		'/v3/businesses/create/',
		z.strictObject({
			idempotencyKey: token.optional(),
			vendor_data: z.string().nullable().optional(),
			display_name: z.string().max(255).nullable().optional(),
			legal_name: z.string().max(255).nullable().optional(),
			registration_number: z.string().max(100).nullable().optional(),
			country_code: z.string().max(10).nullable().optional(),
			status: z.enum(['ACTIVE', 'FLAGGED', 'BLOCKED']).optional(),
			metadata: record.nullable().optional(),
		}),
		entity,
		'destructive',
		'Create a business record for the application.',
	),
	'businesses.update': operation(
		'businesses.update',
		'PATCH',
		'/v3/businesses/{vendor_data}/',
		z
			.strictObject({
				vendor_data: text,
				idempotencyKey: token.optional(),
				display_name: z.string().nullable().optional(),
				legal_name: z.string().nullable().optional(),
				registration_number: z.string().nullable().optional(),
				country_code: z.string().nullable().optional(),
				status: z.enum(['ACTIVE', 'FLAGGED', 'BLOCKED']).optional(),
				metadata: record.nullable().optional(),
				reason: z.string().max(1000).nullable().optional(),
			})
			.refine((v) =>
				Object.entries(v).some(
					([k, value]) =>
						[
							'display_name',
							'legal_name',
							'registration_number',
							'country_code',
							'status',
							'metadata',
							'reason',
						].includes(k) && value !== undefined,
				),
			),
		entity,
		'destructive',
		'Change the business profile or review status.',
	),
	'businesses.changeStatus': operation(
		'businesses.changeStatus',
		'PATCH',
		'/v3/businesses/{vendor_data}/update-status/',
		z.strictObject({
			vendor_data: text,
			idempotencyKey: token.optional(),
			status: z.enum(['ACTIVE', 'FLAGGED', 'BLOCKED']),
			reason: z.string().max(1000).nullable().optional(),
		}),
		entity,
		'destructive',
		'Change the business lifecycle state. Blocking also updates the blocklist.',
	),
	'businesses.delete': operation(
		'businesses.delete',
		'POST',
		'/v3/businesses/delete/',
		z
			.strictObject({
				idempotencyKey: token.optional(),
				vendor_data_list: z.array(z.string()).min(1).optional(),
				didit_internal_id_list: z.array(uuid).min(1).optional(),
			})
			.refine(
				(v) =>
					(v.vendor_data_list !== undefined) !==
					(v.didit_internal_id_list !== undefined),
			),
		deleted,
		'destructive',
		'Delete selected businesses and related records.',
	),
	'users.lookup': operation(
		'users.lookup',
		'POST',
		'/v3/users/lookup/',
		z.strictObject({ identifiers: z.array(z.string()).min(1).max(100000) }),
		z.object({
			lookup_id: text,
			requested: z.int(),
			found: z.int(),
			not_found: z.array(
				z.object({ identifier: z.string(), position: z.int() }),
			),
			expires_at: z.string(),
		}),
		'write',
		'Create a temporary match set for use with users.list.',
	),
	'workflows.list': operation(
		'workflows.list',
		'GET',
		'/v3/workflows/',
		z.strictObject({ limit: z.int().optional(), offset: z.int().optional() }),
		page(workflow),
		'read',
		'List verification workflow versions.',
	),
	'workflows.get': operation(
		'workflows.get',
		'GET',
		'/v3/workflows/{settings_uuid}/',
		z.strictObject({ settings_uuid: uuid }),
		workflow,
		'read',
		'Inspect a workflow by its settings UUID.',
	),
	'workflows.create': operation(
		'workflows.create',
		'POST',
		'/v3/workflows/',
		z.strictObject({
			idempotencyKey: token.optional(),
			workflow_label: z.string().max(50).optional(),
			is_default: z.boolean().optional(),
			status: z.enum(['draft', 'published']).optional(),
			features: z
				.array(
					z.strictObject({
						feature: z.enum([
							'OCR',
							'NFC',
							'LIVENESS',
							'FACE_MATCH',
							'PROOF_OF_ADDRESS',
							'QUESTIONNAIRE',
							'DOCUMENT_AI',
							'PHONE_VERIFICATION',
							'EMAIL_VERIFICATION',
							'DATABASE_VALIDATION',
							'BANK_VERIFICATION',
							'AML',
							'IP_ANALYSIS',
							'AGE_ESTIMATION',
							'KYB_REGISTRY',
							'KYB_DOCUMENTS',
							'KYB_KEY_PEOPLE',
							'SIGNATURE',
						]),
						config: record.optional(),
						label: z.string().optional(),
					}),
				)
				.min(1),
			is_white_label_enabled: z.boolean().optional(),
			is_desktop_allowed: z.boolean().optional(),
			is_welcome_handoff_enabled: z.boolean().optional(),
			is_session_reference_enabled: z.boolean().optional(),
			max_retry_attempts: z.int().min(0).max(10).optional(),
			retry_window_days: z.int().min(1).max(365).nullable().optional(),
			face_liveness_max_attempts: z.int().min(1).max(3).optional(),
			face_match_max_attempts: z.int().min(1).max(3).optional(),
			session_expiration_time: z.int().min(3600).max(2419200).optional(),
		}),
		workflow,
		'destructive',
		'Create a linear verification workflow with ordered feature settings.',
	),
	'workflows.update': operation(
		'workflows.update',
		'PATCH',
		'/v3/workflows/{settings_uuid}/',
		z
			.strictObject({
				settings_uuid: uuid,
				idempotencyKey: token.optional(),
				workflow_label: z.string().max(50).optional(),
				is_default: z.boolean().optional(),
				status: z.enum(['draft', 'published']).optional(),
				features: z
					.array(
						z.strictObject({
							feature: z.enum([
								'OCR',
								'NFC',
								'LIVENESS',
								'FACE_MATCH',
								'PROOF_OF_ADDRESS',
								'QUESTIONNAIRE',
								'DOCUMENT_AI',
								'PHONE_VERIFICATION',
								'EMAIL_VERIFICATION',
								'DATABASE_VALIDATION',
								'BANK_VERIFICATION',
								'AML',
								'IP_ANALYSIS',
								'AGE_ESTIMATION',
								'KYB_REGISTRY',
								'KYB_DOCUMENTS',
								'KYB_KEY_PEOPLE',
								'SIGNATURE',
							]),
							config: record.optional(),
							label: z.string().optional(),
						}),
					)
					.min(1)
					.optional(),
				is_white_label_enabled: z.boolean().optional(),
				is_desktop_allowed: z.boolean().optional(),
				is_welcome_handoff_enabled: z.boolean().optional(),
				is_session_reference_enabled: z.boolean().optional(),
				max_retry_attempts: z.int().min(0).max(10).optional(),
				retry_window_days: z.int().min(1).max(365).nullable().optional(),
				face_liveness_max_attempts: z.int().min(1).max(3).optional(),
				face_match_max_attempts: z.int().min(1).max(3).optional(),
				session_expiration_time: z.int().min(3600).max(2419200).optional(),
			})
			.refine((v) =>
				Object.entries(v).some(
					([k, value]) =>
						[
							'workflow_label',
							'is_default',
							'status',
							'features',
							'is_white_label_enabled',
							'is_desktop_allowed',
							'is_welcome_handoff_enabled',
							'is_session_reference_enabled',
							'max_retry_attempts',
							'retry_window_days',
							'face_liveness_max_attempts',
							'face_match_max_attempts',
							'session_expiration_time',
						].includes(k) && value !== undefined,
				),
			),
		workflow,
		'destructive',
		'Update verification features and publication settings.',
	),
	'workflows.delete': operation(
		'workflows.delete',
		'DELETE',
		'/v3/workflows/{settings_uuid}/',
		z.strictObject({ settings_uuid: uuid, idempotencyKey: token.optional() }),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Delete a workflow by settings UUID.',
	),
	'lists.list': operation(
		'lists.list',
		'GET',
		'/v3/lists/',
		z.strictObject({
			list_type: z.enum(['blocklist', 'allowlist', 'custom']).optional(),
			entry_type: z
				.enum([
					'face',
					'document',
					'phone',
					'email',
					'ip_address',
					'device_fingerprint',
					'wallet_address',
					'bank_account',
					'country',
					'user',
					'business',
					'key',
				])
				.optional(),
			ordering: z.enum(['-created_at', 'created_at']).optional(),
			limit: z.int().min(1).max(1000000).optional(),
			offset: z.int().min(0).max(1000000).optional(),
		}),
		page(list),
		'read',
		'Find lists by type and entry type.',
	),
	'lists.get': operation(
		'lists.get',
		'GET',
		'/v3/lists/{list_uuid}/',
		z.strictObject({ list_uuid: uuid }),
		list,
		'read',
		'Read list details and entry count.',
	),
	'lists.create': operation(
		'lists.create',
		'POST',
		'/v3/lists/',
		z.strictObject({
			idempotencyKey: token.optional(),
			name: z.string().min(1).max(255).min(1),
			description: z.string().optional(),
			list_type: z.enum(['allowlist', 'custom']),
			entry_type: z.enum([
				'face',
				'document',
				'phone',
				'email',
				'ip_address',
				'device_fingerprint',
				'wallet_address',
				'bank_account',
				'country',
				'user',
				'business',
				'key',
			]),
		}),
		list,
		'write',
		'Create a custom list or allowlist.',
	),
	'lists.update': operation(
		'lists.update',
		'PATCH',
		'/v3/lists/{list_uuid}/',
		z
			.strictObject({
				list_uuid: uuid,
				idempotencyKey: token.optional(),
				name: z.string().min(1).max(255).min(1).optional(),
				description: z.string().optional(),
			})
			.refine((v) =>
				Object.entries(v).some(
					([k, value]) =>
						['name', 'description'].includes(k) && value !== undefined,
				),
			),
		z.object({ name: text, description: z.string() }),
		'write',
		'Rename a list and edit its description.',
	),
	'lists.delete': operation(
		'lists.delete',
		'DELETE',
		'/v3/lists/{list_uuid}/',
		z.strictObject({ list_uuid: uuid, idempotencyKey: token.optional() }),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Delete a list and its entries.',
	),
	'lists.entries': operation(
		'lists.entries',
		'GET',
		'/v3/lists/{list_uuid}/entries/',
		z.strictObject({
			list_uuid: uuid,
			search: z.string().optional(),
			reference_session_id: uuid.optional(),
			limit: z.int().min(1).max(1000000).optional(),
			offset: z.int().min(0).max(1000000).optional(),
		}),
		page(entry),
		'read',
		'Search list entries by text or reference session.',
	),
	'lists.addEntry': operation(
		'lists.addEntry',
		'POST',
		'/v3/lists/{list_uuid}/entries/',
		z
			.strictObject({
				list_uuid: uuid,
				idempotencyKey: token.optional(),
				value: z.string().optional(),
				reference_session_id: uuid.optional(),
				reference_object_uuid: uuid.optional(),
				face_image_source: z
					.enum([
						'liveness',
						'front_image_camera_front',
						'back_image_camera_front',
					])
					.optional(),
				reference_node_id: z.string().max(100).nullable().optional(),
				display_label: z.string().max(512).optional(),
				comment: z.string().optional(),
				metadata: z
					.strictObject({
						reference_type: z
							.enum(['transaction', 'vendor_user', 'vendor_business'])
							.optional(),
						reference_id: z.string().optional(),
					})
					.optional(),
			})
			.refine((v) => Boolean(v.value || v.reference_session_id)),
		entry,
		'destructive',
		'Add a value or session reference to an existing list.',
	),
	'lists.deleteEntry': operation(
		'lists.deleteEntry',
		'DELETE',
		'/v3/lists/{list_uuid}/entries/{entry_uuid}/',
		z.strictObject({
			list_uuid: uuid,
			entry_uuid: uuid,
			idempotencyKey: token.optional(),
		}),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Remove an entry from a list.',
	),
	'blocklist.list': operation(
		'blocklist.list',
		'GET',
		'/v3/blocklist/',
		z.strictObject({
			item_type: z.enum(['face', 'document', 'phone', 'email']).optional(),
			limit: z.int().min(1).max(1000000).optional(),
			offset: z.int().min(0).max(1000000).optional(),
		}),
		page(
			z.object({
				type: text,
				session_id: text,
				blocklisted_at: z.string().optional(),
			}),
		),
		'read',
		'Inspect blocklisted session identifiers and dates.',
	),
	'blocklist.add': operation(
		'blocklist.add',
		'POST',
		'/v3/blocklist/add/',
		z.strictObject({
			idempotencyKey: token.optional(),
			session_id: uuid,
			blocklist_face: z.boolean().optional(),
			blocklist_document: z.boolean().optional(),
			blocklist_phone: z.boolean().optional(),
			blocklist_email: z.boolean().optional(),
		}),
		z.object({ message: text }),
		'destructive',
		'Change the selected blocklist entries for a session.',
	),
	'blocklist.remove': operation(
		'blocklist.remove',
		'POST',
		'/v3/blocklist/remove/',
		z.strictObject({
			idempotencyKey: token.optional(),
			session_id: uuid,
			unblock_face: z.boolean().optional(),
			unblock_document: z.boolean().optional(),
			unblock_phone: z.boolean().optional(),
			unblock_email: z.boolean().optional(),
		}),
		z.object({ message: text }),
		'destructive',
		'Change the selected blocklist entries for a session.',
	),
	'cases.create': operation(
		'cases.create',
		'POST',
		'/v3/organization/{organization_id}/application/{application_id}/cases/',
		z.strictObject({
			organization_id: uuid,
			application_id: uuid,
			idempotencyKey: token.optional(),
			title: z.string().max(255),
			blueprint: uuid.nullable().optional(),
			priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
			due_at: z.string().nullable().optional(),
			tags: z.array(z.string()).optional(),
			subject: z
				.strictObject({
					type: z.enum(['user', 'business']).optional(),
					uuid: uuid.optional(),
				})
				.optional(),
			links: z
				.array(
					z.strictObject({
						entity_type: z.enum([
							'session',
							'business_session',
							'transaction',
							'network',
						]),
						entity_uuid: uuid,
					}),
				)
				.max(500)
				.optional(),
			assigned_to: uuid.nullable().optional(),
			review_duplicates: z.boolean().optional(),
			separate_incident_reason: z.string().max(1000).optional(),
			source_context: z
				.strictObject({
					check_id: uuid,
					request_id: uuid,
					source_section: z
						.string()
						.regex(/^[A-Z][A-Z0-9_:-]{0,63}$/)
						.min(1),
				})
				.optional(),
		}),
		review,
		'write',
		'Create a review case.',
	),
	'cases.get': operation(
		'cases.get',
		'GET',
		'/v3/organization/{organization_id}/application/{application_id}/cases/{case_uuid}/',
		z.strictObject({
			organization_id: uuid,
			application_id: uuid,
			case_uuid: uuid,
		}),
		review,
		'read',
		'Read case details.',
	),
	'cases.update': operation(
		'cases.update',
		'PATCH',
		'/v3/organization/{organization_id}/application/{application_id}/cases/{case_uuid}/',
		z
			.strictObject({
				organization_id: uuid,
				application_id: uuid,
				case_uuid: uuid,
				idempotencyKey: token.optional(),
				title: z.string().max(255).optional(),
				priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
				due_at: z.string().nullable().optional(),
				tags: z.array(z.string()).optional(),
				team: uuid.nullable().optional(),
			})
			.refine((v) =>
				Object.entries(v).some(
					([k, value]) =>
						['title', 'priority', 'due_at', 'tags', 'team'].includes(k) &&
						value !== undefined,
				),
			),
		review,
		'write',
		'Change case priority, due date, tags or team.',
	),
	'cases.resolve': operation(
		'cases.resolve',
		'POST',
		'/v3/organization/{organization_id}/application/{application_id}/cases/{case_uuid}/resolve/',
		z.strictObject({
			organization_id: uuid,
			application_id: uuid,
			case_uuid: uuid,
			idempotencyKey: token.optional(),
			resolution: z.enum([
				'FALSE_POSITIVE',
				'VALID_THREAT',
				'INCONCLUSIVE',
				'REQUIREMENTS_NOT_MET',
				'REQUIREMENTS_SATISFIED',
			]),
			note: z.string().nullable().optional(),
			checker: uuid.nullable().optional(),
		}),
		review,
		'destructive',
		'Resolve an investigation with a decision.',
	),
	'cases.transfer': operation(
		'cases.transfer',
		'POST',
		'/v3/organization/{organization_id}/application/{application_id}/cases/{case_uuid}/transfer/',
		z.strictObject({
			organization_id: uuid,
			application_id: uuid,
			case_uuid: uuid,
			idempotencyKey: token.optional(),
			target_blueprint: uuid,
		}),
		review,
		'destructive',
		'Transfer a case to another blueprint.',
	),
	'cases.requestInfo': operation(
		'cases.requestInfo',
		'POST',
		'/v3/organization/{organization_id}/application/{application_id}/cases/{case_uuid}/request-info/',
		z.strictObject({
			organization_id: uuid,
			application_id: uuid,
			case_uuid: uuid,
			idempotencyKey: token.optional(),
		}),
		review,
		'destructive',
		'Move the case into the awaiting user state.',
	),
	'cases.list': operation(
		'cases.list',
		'GET',
		'/v3/organization/{organization_id}/application/{application_id}/cases/',
		z.strictObject({
			organization_id: uuid,
			application_id: uuid,
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
			status__in: z.string().optional(),
			priority: z.string().optional(),
			source__in: z.string().optional(),
			blueprint: uuid.optional(),
			assigned_to: uuid.optional(),
			unassigned: z.boolean().optional(),
			tag: z.string().optional(),
			search: z.string().optional(),
			date_from: z.string().optional(),
			date_to: z.string().optional(),
			due_before: z.string().optional(),
			overdue: z.boolean().optional(),
			ordering: z
				.enum(['created_at', '-created_at', 'due_at', '-due_at'])
				.optional(),
		}),
		page(review),
		'read',
		'Filter the case queue by ownership, priority, due dates and status.',
	),
	'cases.statistics': operation(
		'cases.statistics',
		'GET',
		'/v3/organization/{organization_id}/application/{application_id}/cases/statistics/',
		z.strictObject({
			organization_id: uuid,
			application_id: uuid,
			date_from: z.string().optional(),
			date_to: z.string().optional(),
			blueprint: uuid.optional(),
			assigned_to: uuid.optional(),
			priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
			source: z
				.enum([
					'MANUAL',
					'AML_SCREENING',
					'TRANSACTION_RULE',
					'WORKFLOW_BUILDER',
				])
				.optional(),
			status: z.enum(['OPEN', 'AWAITING_USER', 'RESOLVED']).optional(),
		}),
		z.object({
			series: z.array(record),
			tables: record,
			totals: record,
			queue: record,
		}),
		'read',
		'Read case queue totals and trends.',
	),
	'cases.delete': operation(
		'cases.delete',
		'DELETE',
		'/v3/organization/{organization_id}/application/{application_id}/cases/{case_uuid}/',
		z.strictObject({
			organization_id: uuid,
			application_id: uuid,
			case_uuid: uuid,
			idempotencyKey: token.optional(),
		}),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Delete a specific investigation case.',
	),
	'cases.notes': operation(
		'cases.notes',
		'GET',
		'/v3/organization/{organization_id}/application/{application_id}/cases/{case_uuid}/notes/',
		z.strictObject({
			organization_id: uuid,
			application_id: uuid,
			case_uuid: uuid,
			ordering: z.string().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		page(note),
		'read',
		'List review notes for a case.',
	),
	'cases.addNote': operation(
		'cases.addNote',
		'POST',
		'/v3/organization/{organization_id}/application/{application_id}/cases/{case_uuid}/notes/',
		z.strictObject({
			organization_id: uuid,
			application_id: uuid,
			case_uuid: uuid,
			idempotencyKey: token.optional(),
			comment: z.string().min(1).max(10000),
			reply_to: uuid.nullable().optional(),
			client_reference: uuid.nullable().optional(),
			mentioned_emails: z.array(z.string().min(1)).optional(),
			is_internal: z.boolean().optional(),
			tags: z.array(z.string().min(1)).optional(),
		}),
		note,
		'destructive',
		'Add a case comment and optionally notify reviewers.',
	),
	'webhooks.listDestinations': operation(
		'webhooks.listDestinations',
		'GET',
		'/v3/webhook/destinations/',
		z.strictObject({}),
		z.array(destination),
		'read',
		'List event destinations and delivery counts.',
	),
	'webhooks.getDestination': operation(
		'webhooks.getDestination',
		'GET',
		'/v3/webhook/destinations/{destination_uuid}/',
		z.strictObject({ destination_uuid: uuid }),
		destination,
		'read',
		'Read destination configuration without revealing the signing secret.',
	),
	'webhooks.createDestination': operation(
		'webhooks.createDestination',
		'POST',
		'/v3/webhook/destinations/',
		z.strictObject({
			idempotencyKey: token.optional(),
			label: z.string().max(255),
			url: z.url({ protocol: /^https$/ }),
			enabled: z.boolean().optional(),
			webhook_version: z.literal('v3').optional(),
			subscribed_events: z
				.array(
					z.enum([
						'status.updated',
						'data.updated',
						'user.status.updated',
						'user.data.updated',
						'business.status.updated',
						'business.data.updated',
						'activity.created',
						'transaction.created',
						'transaction.status.updated',
						'travel_rule.status.updated',
						'workflow.compliance_changed',
						'transaction_rule_suggestions.created',
						'auth.signup',
						'auth.login',
						'auth.login_failed',
						'auth.password_reset_requested',
						'auth.password_reset_completed',
						'auth.mfa_changed',
						'auth.new_device',
						'auth.account_locked',
						'investigator.report.ready',
						'investigator.decision.automated',
						'investigator.decision.overridden',
						'investigator.decision.contested',
						'investigator.question.raised',
						'investigator.automation.paused',
						'investigator.rfi.answered',
						'investigator.rfi.overdue',
						'investigator.drift.detected',
						'investigator.sla.breached',
						'investigator.qa.failed',
						'investigator.external.report.ready',
						'bank.link.completed',
						'bank.link.cancelled',
						'bank.link.expired',
						'bank.link.failed',
						'bank.connection.created',
						'bank.connection.updated',
						'bank.connection.consent_expiring',
						'bank.connection.renewal_required',
						'bank.connection.renewed',
						'bank.connection.revoked',
						'bank.connection.deleted',
						'bank.connection.history_complete',
						'bank.data.updated',
						'bank.sync.completed',
						'bank.sync.failed',
						'bank.sync.recovered',
						'message.status.updated',
						'message.received',
						'contact.consent.updated',
					]),
				)
				.min(1),
		}),
		destination,
		'destructive',
		'Subscribe an HTTPS destination to selected events. Retrieve its secret in the console.',
	),
	'webhooks.updateDestination': operation(
		'webhooks.updateDestination',
		'PATCH',
		'/v3/webhook/destinations/{destination_uuid}/',
		z
			.strictObject({
				destination_uuid: uuid,
				idempotencyKey: token.optional(),
				label: z.string().optional(),
				url: z.url({ protocol: /^https$/ }).optional(),
				enabled: z.boolean().optional(),
				webhook_version: z.literal('v3').optional(),
				subscribed_events: z
					.array(
						z.enum([
							'status.updated',
							'data.updated',
							'user.status.updated',
							'user.data.updated',
							'business.status.updated',
							'business.data.updated',
							'activity.created',
							'transaction.created',
							'transaction.status.updated',
							'travel_rule.status.updated',
							'workflow.compliance_changed',
							'transaction_rule_suggestions.created',
							'auth.signup',
							'auth.login',
							'auth.login_failed',
							'auth.password_reset_requested',
							'auth.password_reset_completed',
							'auth.mfa_changed',
							'auth.new_device',
							'auth.account_locked',
							'investigator.report.ready',
							'investigator.decision.automated',
							'investigator.decision.overridden',
							'investigator.decision.contested',
							'investigator.question.raised',
							'investigator.automation.paused',
							'investigator.rfi.answered',
							'investigator.rfi.overdue',
							'investigator.drift.detected',
							'investigator.sla.breached',
							'investigator.qa.failed',
							'investigator.external.report.ready',
							'bank.link.completed',
							'bank.link.cancelled',
							'bank.link.expired',
							'bank.link.failed',
							'bank.connection.created',
							'bank.connection.updated',
							'bank.connection.consent_expiring',
							'bank.connection.renewal_required',
							'bank.connection.renewed',
							'bank.connection.revoked',
							'bank.connection.deleted',
							'bank.connection.history_complete',
							'bank.data.updated',
							'bank.sync.completed',
							'bank.sync.failed',
							'bank.sync.recovered',
							'message.status.updated',
							'message.received',
							'contact.consent.updated',
						]),
					)
					.min(1)
					.optional(),
			})
			.refine((v) =>
				Object.entries(v).some(
					([k, value]) =>
						[
							'label',
							'url',
							'enabled',
							'webhook_version',
							'subscribed_events',
						].includes(k) && value !== undefined,
				),
			),
		destination,
		'destructive',
		'Update a destination. Supplying subscribed_events replaces the complete selection.',
	),
	'webhooks.deleteDestination': operation(
		'webhooks.deleteDestination',
		'DELETE',
		'/v3/webhook/destinations/{destination_uuid}/',
		z.strictObject({
			destination_uuid: uuid,
			idempotencyKey: token.optional(),
		}),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Stop sending events to the selected destination.',
	),
	'webhooks.listDeliveries': operation(
		'webhooks.listDeliveries',
		'GET',
		'/v3/webhook/destinations/{destination_uuid}/deliveries/',
		z.strictObject({
			destination_uuid: uuid,
			limit: z.int().min(1).max(1000000).optional(),
			offset: z.int().min(0).max(1000000).optional(),
			date_from: z.string().optional(),
			date_to: z.string().optional(),
		}),
		page(delivery),
		'read',
		'Find deliveries within an optional date range.',
	),
	'webhooks.getDelivery': operation(
		'webhooks.getDelivery',
		'GET',
		'/v3/webhook/destinations/{destination_uuid}/deliveries/{delivery_uuid}/',
		z.strictObject({ destination_uuid: uuid, delivery_uuid: uuid }),
		delivery,
		'read',
		'Inspect response timing and status without original payloads or headers.',
	),
	'webhooks.resend': operation(
		'webhooks.resend',
		'POST',
		'/v3/webhook/destinations/{destination_uuid}/deliveries/{delivery_uuid}/resend/',
		z.strictObject({
			destination_uuid: uuid,
			delivery_uuid: uuid,
			idempotencyKey: token.optional(),
		}),
		delivery,
		'destructive',
		'Replay one webhook delivery to its destination.',
	),
	'webhooks.analytics': operation(
		'webhooks.analytics',
		'GET',
		'/v3/webhook/destinations/{destination_uuid}/analytics/',
		z.strictObject({
			destination_uuid: uuid,
			date_from: z.string().optional(),
			date_to: z.string().optional(),
		}),
		z.object({ summary: record, points: z.array(record) }),
		'read',
		'Read webhook success and failure analytics.',
	),
	'webhooks.activity': operation(
		'webhooks.activity',
		'GET',
		'/v3/organization/{organization_id}/application/{application_id}/webhook/destinations/{destination_uuid}/activity/',
		z.strictObject({
			organization_id: uuid,
			application_id: uuid,
			destination_uuid: uuid,
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		page(
			z.object({
				id: z.union([z.string(), z.number()]),
				type: text,
				occurred_at: z.string(),
				failure_count: z.int().nullish(),
			}),
		),
		'read',
		'Read destination failure alerts in the application activity feed.',
	),
};
export const diditEndpoints = {
	sessions: {
		list: operations['sessions.list'].endpoint,
		create: operations['sessions.create'].endpoint,
		get: operations['sessions.get'].endpoint,
		updateStatus: operations['sessions.updateStatus'].endpoint,
		delete: operations['sessions.delete'].endpoint,
	},
	billing: { balance: operations['billing.balance'].endpoint },
	users: {
		list: operations['users.list'].endpoint,
		get: operations['users.get'].endpoint,
		create: operations['users.create'].endpoint,
		update: operations['users.update'].endpoint,
		changeStatus: operations['users.changeStatus'].endpoint,
		delete: operations['users.delete'].endpoint,
		lookup: operations['users.lookup'].endpoint,
	},
	businesses: {
		list: operations['businesses.list'].endpoint,
		get: operations['businesses.get'].endpoint,
		create: operations['businesses.create'].endpoint,
		update: operations['businesses.update'].endpoint,
		changeStatus: operations['businesses.changeStatus'].endpoint,
		delete: operations['businesses.delete'].endpoint,
	},
	workflows: {
		list: operations['workflows.list'].endpoint,
		get: operations['workflows.get'].endpoint,
		create: operations['workflows.create'].endpoint,
		update: operations['workflows.update'].endpoint,
		delete: operations['workflows.delete'].endpoint,
	},
	lists: {
		list: operations['lists.list'].endpoint,
		get: operations['lists.get'].endpoint,
		create: operations['lists.create'].endpoint,
		update: operations['lists.update'].endpoint,
		delete: operations['lists.delete'].endpoint,
		entries: operations['lists.entries'].endpoint,
		addEntry: operations['lists.addEntry'].endpoint,
		deleteEntry: operations['lists.deleteEntry'].endpoint,
	},
	blocklist: {
		list: operations['blocklist.list'].endpoint,
		add: operations['blocklist.add'].endpoint,
		remove: operations['blocklist.remove'].endpoint,
	},
	cases: {
		create: operations['cases.create'].endpoint,
		get: operations['cases.get'].endpoint,
		update: operations['cases.update'].endpoint,
		resolve: operations['cases.resolve'].endpoint,
		transfer: operations['cases.transfer'].endpoint,
		requestInfo: operations['cases.requestInfo'].endpoint,
		list: operations['cases.list'].endpoint,
		statistics: operations['cases.statistics'].endpoint,
		delete: operations['cases.delete'].endpoint,
		notes: operations['cases.notes'].endpoint,
		addNote: operations['cases.addNote'].endpoint,
	},
	webhooks: {
		listDestinations: operations['webhooks.listDestinations'].endpoint,
		getDestination: operations['webhooks.getDestination'].endpoint,
		createDestination: operations['webhooks.createDestination'].endpoint,
		updateDestination: operations['webhooks.updateDestination'].endpoint,
		deleteDestination: operations['webhooks.deleteDestination'].endpoint,
		listDeliveries: operations['webhooks.listDeliveries'].endpoint,
		getDelivery: operations['webhooks.getDelivery'].endpoint,
		resend: operations['webhooks.resend'].endpoint,
		analytics: operations['webhooks.analytics'].endpoint,
		activity: operations['webhooks.activity'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const diditEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const diditEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const diditEndpointInputSchemas = project('input');
export const diditEndpointOutputSchemas = project('output');
