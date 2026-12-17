import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { PlivoContext } from '../index';

function operation<
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: Parameters<typeof send>[1],
	path: string,
	input: I,
	output: O,
	description: string,
	riskLevel: 'read' | 'write' | 'destructive',
	emptyStatus?: number,
) {
	const endpoint: CorsairEndpoint<
		PlivoContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success)
			throw new Error(
				'Invalid Plivo ' +
					id +
					' input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'root'),
			);
		const response = await send(
			ctx.key,
			method,
			path,
			parsed.data,
			emptyStatus,
		);
		const result = output.safeParse(response);
		if (!result.success) throw new Error('Invalid Plivo ' + id + ' response');
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const operations = {
	'account.get': operation(
		'account.get',
		'GET',
		'/v1/Account/{auth_id}/',
		z.strictObject({}),
		z.object({
			account_type: z.string().nullable().optional(),
			address: z.string().nullable().optional(),
			api_id: z.string(),
			auth_id: z.string().nullable().optional(),
			auto_recharge: z.boolean().nullable().optional(),
			billing_mode: z.string().nullable().optional(),
			cash_credits: z.string().nullable().optional(),
			city: z.string().nullable().optional(),
			name: z.string().nullable().optional(),
			resource_uri: z.string().nullable().optional(),
			state: z.string().nullable().optional(),
			timezone: z.string().nullable().optional(),
		}),
		'Retrieve Account Details',
		'read',
	),
	'account.update': operation(
		'account.update',
		'POST',
		'/v1/Account/{auth_id}/',
		z.strictObject({
			body: z.strictObject({
				address: z.string().optional(),
				name: z.string().optional(),
				city: z.string().optional(),
				state: z.string().optional(),
				timezone: z.string().optional(),
			}),
		}),
		z.object({ api_id: z.string(), message: z.string().nullable().optional() }),
		'Update Account Details',
		'destructive',
	),
	'applications.create': operation(
		'applications.create',
		'POST',
		'/v1/Account/{auth_id}/Application/',
		z.strictObject({
			body: z.strictObject({
				app_name: z.string(),
				answer_url: z.string(),
				answer_method: z.string().optional(),
				hangup_url: z.string().optional(),
				hangup_method: z.string().optional(),
				fallback_answer_url: z.string().optional(),
				fallback_method: z.string().optional(),
				message_url: z.string().optional(),
				message_method: z.string().optional(),
				default_number_app: z.boolean().optional(),
				default_endpoint_app: z.boolean().optional(),
				subaccount: z.string().optional(),
				log_incoming_messages: z.boolean().optional(),
			}),
		}),
		z.object({
			message: z.string().nullable().optional(),
			app_id: z.string().nullable().optional(),
			api_id: z.string(),
		}),
		'Create an Application',
		'write',
	),
	'applications.delete': operation(
		'applications.delete',
		'DELETE',
		'/v1/Account/{auth_id}/Application/{app_id}/',
		z.strictObject({
			app_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete an Application',
		'destructive',
		204,
	),
	'applications.get': operation(
		'applications.get',
		'GET',
		'/v1/Account/{auth_id}/Application/{app_id}/',
		z.strictObject({
			app_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				answer_method: z.string().nullable().optional(),
				answer_url: z.string().nullable().optional(),
				app_id: z.string().nullable().optional(),
				app_name: z.string().nullable().optional(),
				default_app: z.boolean().nullable().optional(),
				enabled: z.boolean().nullable().optional(),
				fallback_answer_url: z.string().nullable().optional(),
				fallback_method: z.string().nullable().optional(),
				hangup_method: z.string().nullable().optional(),
				hangup_url: z.string().nullable().optional(),
				message_method: z.string().nullable().optional(),
				message_url: z.string().nullable().optional(),
				public_uri: z.boolean().nullable().optional(),
				resource_uri: z.string().nullable().optional(),
				sip_uri: z.string().nullable().optional(),
				sub_account: z.json().nullable().optional(),
				log_incoming_messages: z.boolean().nullable().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Retrieve an Application',
		'read',
	),
	'applications.list': operation(
		'applications.list',
		'GET',
		'/v1/Account/{auth_id}/Application/',
		z.strictObject({
			subaccount: z.string().optional(),
			app_name: z.string().optional(),
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					next: z.json().nullable().optional(),
					offset: z.number().nullable().optional(),
					previous: z.json().nullable().optional(),
					total_count: z.number().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			objects: z
				.array(
					z
						.object({
							answer_method: z.string().nullable().optional(),
							answer_url: z.string().nullable().optional(),
							app_id: z.string().nullable().optional(),
							app_name: z.string().nullable().optional(),
							default_app: z.boolean().nullable().optional(),
							enabled: z.boolean().nullable().optional(),
							resource_uri: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable(),
		}),
		'List All Applications',
		'read',
	),
	'applications.update': operation(
		'applications.update',
		'POST',
		'/v1/Account/{auth_id}/Application/{app_id}/',
		z.strictObject({
			app_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				answer_url: z.string().optional(),
				answer_method: z.string().optional(),
				hangup_url: z.string().optional(),
				hangup_method: z.string().optional(),
				fallback_answer_url: z.string().optional(),
				fallback_method: z.string().optional(),
				message_url: z.string().optional(),
				message_method: z.string().optional(),
				default_number_app: z.boolean().optional(),
				default_endpoint_app: z.boolean().optional(),
				subaccount: z.string().optional(),
				log_incoming_messages: z.boolean().optional(),
				sip_auth_type: z.string().optional(),
				ip_acl_uuid: z.string().optional(),
				credential_uuid: z.string().optional(),
			}),
		}),
		z.object({ message: z.string().nullable().optional(), api_id: z.string() }),
		'Update an Application',
		'write',
	),
	'brands.authplus': operation(
		'brands.authplus',
		'POST',
		'/v1/Account/{auth_id}/10dlc/Brand/{brand_id}/authplus/',
		z.strictObject({
			brand_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ business_contact_email: z.string().optional() }),
		}),
		z.object({ api_id: z.string(), message: z.string().nullable().optional() }),
		'Auth+',
		'destructive',
	),
	'brands.create': operation(
		'brands.create',
		'POST',
		'/v1/Account/{auth_id}/10dlc/Brand/',
		z.strictObject({
			body: z.strictObject({
				profile_uuid: z.string(),
				brand_alias: z.string(),
				brand_type: z.string().optional(),
				secondary_vetting: z.boolean().optional(),
				url: z.string().optional(),
				method: z.string().optional(),
			}),
		}),
		z.object({
			api_id: z.string(),
			brand_id: z.string().nullable().optional(),
			message: z.string().nullable().optional(),
		}),
		'Register a Standard Brand',
		'destructive',
	),
	'brands.delete': operation(
		'brands.delete',
		'DELETE',
		'/v1/Account/{auth_id}/10dlc/Brand/{brand_id}/',
		z.strictObject({
			brand_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string(),
			brand_id: z.string().nullable().optional(),
			message: z.string().nullable().optional(),
		}),
		'Delete a Brand',
		'destructive',
	),
	'brands.get': operation(
		'brands.get',
		'GET',
		'/v1/Account/{auth_id}/10dlc/Brand/{brand_id}/',
		z.strictObject({
			brand_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string(),
			brand: z
				.object({
					address: z
						.object({
							city: z.string().nullable().optional(),
							country: z.string().nullable().optional(),
							postal_code: z.string().nullable().optional(),
							state: z.string().nullable().optional(),
							street: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.nullable()
						.optional(),
					authorized_contact: z
						.object({
							email: z.string().nullable().optional(),
							first_name: z.string().nullable().optional(),
							last_name: z.string().nullable().optional(),
							phone: z.string().nullable().optional(),
							seniority: z.string().nullable().optional(),
							title: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.nullable()
						.optional(),
					authplus_status: z.string().nullable().optional(),
					brand_id: z.string().nullable().optional(),
					brand_type: z.string().nullable().optional(),
					business_contact_email: z.string().nullable().optional(),
					company_name: z.string().nullable().optional(),
					created_at: z.string().nullable().optional(),
					declined_reasons: z
						.array(
							z
								.object({
									code: z.string().nullable().optional(),
									message: z.string().nullable().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.nullable()
						.optional(),
					ein: z.string().nullable().optional(),
					ein_issuing_country: z.string().nullable().optional(),
					entity_type: z.string().nullable().optional(),
					profile_uuid: z.string().nullable().optional(),
					registration_status: z.string().nullable().optional(),
					vertical: z.string().nullable().optional(),
					website: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Retrieve a Brand',
		'read',
	),
	'brands.list': operation(
		'brands.list',
		'GET',
		'/v1/Account/{auth_id}/10dlc/Brand/',
		z.strictObject({
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
			registration_status: z.string().optional(),
			authplus_status: z.string().optional(),
			type: z.string().optional(),
		}),
		z.object({
			api_id: z.string(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					offset: z.number().nullable().optional(),
					next: z.string().nullable().optional(),
					previous: z.json().nullable().optional(),
					total_count: z.number().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			brands: z
				.array(
					z
						.object({
							brand_alias: z.string().nullable().optional(),
							brand_id: z.string().nullable().optional(),
							brand_type: z.string().nullable().optional(),
							company_name: z.string().nullable().optional(),
							ein: z.string().nullable().optional(),
							ein_issuing_country: z.string().nullable().optional(),
							entity_type: z.string().nullable().optional(),
							profile_uuid: z.string().nullable().optional(),
							registration_status: z.string().nullable().optional(),
							vertical: z.string().nullable().optional(),
							vetting_score: z.number().nullable().optional(),
							vetting_status: z.string().nullable().optional(),
							authplus_status: z.string().nullable().optional(),
							business_contact_email: z.string().nullable().optional(),
							website: z.string().nullable().optional(),
							address: z
								.object({
									city: z.string().nullable().optional(),
									country: z.string().nullable().optional(),
									postal_code: z.string().nullable().optional(),
									state: z.string().nullable().optional(),
									street: z.string().nullable().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.nullable()
								.optional(),
							authorized_contact: z
								.object({
									email: z.string().nullable().optional(),
									first_name: z.string().nullable().optional(),
									last_name: z.string().nullable().optional(),
									phone: z.string().nullable().optional(),
									seniority: z.string().nullable().optional(),
									title: z.string().nullable().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.nullable()
								.optional(),
							created_at: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
		}),
		'List All Brands',
		'read',
	),
	'brands.usecases': operation(
		'brands.usecases',
		'GET',
		'/v1/Account/{auth_id}/10dlc/Brand/{brand_id}/usecases/',
		z.strictObject({
			brand_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string(),
			brand_id: z.string().nullable().optional(),
			use_cases: z
				.array(
					z
						.object({
							code: z.string().nullable().optional(),
							details: z.string().nullable().optional(),
							name: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
		}),
		'Get Brand Use Cases',
		'read',
	),
	'calls.create': operation(
		'calls.create',
		'POST',
		'/v1/Account/{auth_id}/Call/',
		z.strictObject({
			body: z.strictObject({
				from: z.string(),
				to: z.string(),
				answer_url: z.string(),
				answer_method: z.string().optional(),
				ring_url: z.string().optional(),
				ring_method: z.string().optional(),
				hangup_url: z.string().optional(),
				hangup_method: z.string().optional(),
				fallback_url: z.string().optional(),
				fallback_method: z.string().optional(),
				caller_name: z.string().optional(),
				send_digits: z.string().optional(),
				send_on_preanswer: z.boolean().optional(),
				time_limit: z.int().optional(),
				hangup_on_ring: z.int().optional(),
				machine_detection: z.string().optional(),
				machine_detection_time: z.int().optional(),
				machine_detection_url: z.string().optional(),
				machine_detection_method: z.string().optional(),
				sip_headers: z.string().optional(),
				sip_auth_username: z.string().optional(),
				ring_timeout: z.int().optional(),
				parent_call_uuid: z.string().optional(),
				parent_auth_id: z.string().optional(),
				error_if_parent_not_found: z.boolean().optional(),
				call_type: z.string().optional(),
				delimiter: z.string().optional(),
				machine_detection_maximum_speech_length: z.int().optional(),
				machine_detection_initial_silence: z.int().optional(),
				machine_detection_maximum_words: z.int().optional(),
				machine_detection_initial_greeting: z.int().optional(),
				machine_detection_silence: z.int().optional(),
				machine_detection_answer_time: z.int().optional(),
				sip_auth_failed: z.string().optional(),
				sip_auth_timeout: z.string().optional(),
			}),
		}),
		z.object({
			message: z.string().nullable().optional(),
			request_uuid: z.union([z.string(), z.array(z.string())]).optional(),
			api_id: z.string(),
		}),
		'Create a Call',
		'destructive',
	),
	'calls.delete': operation(
		'calls.delete',
		'DELETE',
		'/v1/Account/{auth_id}/Call/{call_uuid}/',
		z.strictObject({
			call_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Hang Up a Call',
		'destructive',
		204,
	),
	'calls.dtmf': operation(
		'calls.dtmf',
		'POST',
		'/v1/Account/{auth_id}/Call/{call_uuid}/DTMF/',
		z.strictObject({
			call_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ digits: z.string(), leg: z.string().optional() }),
		}),
		z.object({ message: z.string().nullable().optional(), api_id: z.string() }),
		'Send DTMF',
		'destructive',
	),
	'calls.get': operation(
		'calls.get',
		'GET',
		'/v1/Account/{auth_id}/Call/{call_uuid}/',
		z.strictObject({
			call_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			answer_time: z.string().nullable().optional(),
			api_id: z.string(),
			bill_duration: z.number().nullable().optional(),
			billed_duration: z.number().nullable().optional(),
			call_direction: z.string().nullable().optional(),
			call_duration: z.number().nullable().optional(),
			call_state: z.string().nullable().optional(),
			call_uuid: z.string().nullable().optional(),
			from_number: z.string().nullable().optional(),
			hangup_cause_code: z.number().nullable().optional(),
			hangup_cause_name: z.string().nullable().optional(),
			hangup_source: z.string().nullable().optional(),
			initiation_time: z.string().nullable().optional(),
			to_number: z.string().nullable().optional(),
			total_amount: z.string().nullable().optional(),
			total_rate: z.string().nullable().optional(),
			source_ip: z.string().nullable().optional(),
		}),
		'Retrieve a Call',
		'read',
	),
	'calls.getLive': operation(
		'calls.getLive',
		'GET',
		'/v1/Account/{auth_id}/Call/{call_uuid}/',
		z.strictObject({
			call_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			status: z.literal('live'),
		}),
		z.object({
			direction: z.string().nullable().optional(),
			from: z.string().nullable().optional(),
			call_status: z.string().nullable().optional(),
			api_id: z.string(),
			to: z.string().nullable().optional(),
			caller_name: z.string().nullable().optional(),
			call_uuid: z.string().nullable().optional(),
			session_start: z.string().nullable().optional(),
		}),
		'Retrieve a Live Call',
		'read',
	),
	'calls.list': operation(
		'calls.list',
		'GET',
		'/v1/Account/{auth_id}/Call/',
		z.strictObject({
			from_number: z.string().optional(),
			to_number: z.string().optional(),
			call_direction: z.string().optional(),
			bill_duration: z.int().optional(),
			end_time: z.string().optional(),
			hangup_cause_code: z.int().optional(),
			hangup_source: z.string().optional(),
			stir_verification: z.string().optional(),
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					next: z.json().nullable().optional(),
					offset: z.number().nullable().optional(),
					previous: z.json().nullable().optional(),
					total_count: z.number().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			objects: z
				.array(
					z
						.object({
							call_uuid: z.string().nullable().optional(),
							call_direction: z.string().nullable().optional(),
							from_number: z.string().nullable().optional(),
							to_number: z.string().nullable().optional(),
							call_duration: z.number().nullable().optional(),
							total_amount: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable(),
		}),
		'List All Calls',
		'read',
	),
	'calls.listLive': operation(
		'calls.listLive',
		'GET',
		'/v1/Account/{auth_id}/Call/',
		z.strictObject({ status: z.literal('live') }),
		z.object({
			api_id: z.string(),
			calls: z.array(z.string()).nullable().optional(),
		}),
		'List All Live Calls',
		'read',
	),
	'calls.listQueued': operation(
		'calls.listQueued',
		'GET',
		'/v1/Account/{auth_id}/Call/',
		z.strictObject({ status: z.literal('queued') }),
		z.object({
			api_id: z.string(),
			calls: z.array(z.string()).nullable().optional(),
		}),
		'List All Queued Calls',
		'read',
	),
	'calls.transfer': operation(
		'calls.transfer',
		'POST',
		'/v1/Account/{auth_id}/Call/{call_uuid}/',
		z.strictObject({
			call_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				legs: z.string().optional(),
				aleg_url: z.string().optional(),
				aleg_method: z.string().optional(),
				bleg_url: z.string().optional(),
				bleg_method: z.string().optional(),
			}),
		}),
		z.object({ message: z.string().nullable().optional(), api_id: z.string() }),
		'Transfer a Call',
		'destructive',
	),
	'campaignNumbers.create': operation(
		'campaignNumbers.create',
		'POST',
		'/v1/Account/{auth_id}/10dlc/Campaign/{campaign_id}/Number/',
		z.strictObject({
			campaign_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				numbers: z.array(z.string()),
				url: z.string().optional(),
				method: z.string().optional(),
			}),
		}),
		z.object({ api_id: z.string(), message: z.string().nullable().optional() }),
		'Link Number to Campaign',
		'destructive',
	),
	'campaignNumbers.delete': operation(
		'campaignNumbers.delete',
		'DELETE',
		'/v1/Account/{auth_id}/10dlc/Campaign/{campaign_id}/Number/{number}/',
		z.strictObject({
			campaign_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			number: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ api_id: z.string(), message: z.string().nullable().optional() }),
		'Unlink Number from Campaign',
		'destructive',
	),
	'campaignNumbers.get': operation(
		'campaignNumbers.get',
		'GET',
		'/v1/Account/{auth_id}/10dlc/Campaign/{campaign_id}/Number/{number}/',
		z.strictObject({
			campaign_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			number: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string(),
			campaign_alias: z.string().nullable().optional(),
			campaign_id: z.string().nullable().optional(),
			phone_numbers: z
				.array(
					z
						.object({
							number: z.string().nullable().optional(),
							status: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
			usecase: z.string().nullable().optional(),
		}),
		'Retrieve Number Status',
		'read',
	),
	'campaignNumbers.list': operation(
		'campaignNumbers.list',
		'GET',
		'/v1/Account/{auth_id}/10dlc/Campaign/{campaign_id}/Number/',
		z.strictObject({
			campaign_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string(),
			campaign_alias: z.string().nullable().optional(),
			campaign_id: z.string().nullable().optional(),
			phone_numbers: z
				.array(
					z
						.object({
							number: z.string().nullable().optional(),
							status: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
			usecase: z.string().nullable().optional(),
		}),
		'Retrieve All Numbers Linked to a Campaign',
		'read',
	),
	'campaigns.create': operation(
		'campaigns.create',
		'POST',
		'/v1/Account/{auth_id}/10dlc/Campaign/',
		z.strictObject({
			body: z.strictObject({
				campaign_alias: z.string(),
				brand_id: z.string(),
				vertical: z.string(),
				description: z.string(),
				usecase: z.string(),
				sample1: z.string(),
				sample2: z.string(),
				sample3: z.string().optional(),
				sample4: z.string().optional(),
				sample5: z.string().optional(),
				subscriber_optin: z.boolean(),
				subscriber_optout: z.boolean(),
				subscriber_help: z.boolean(),
				direct_lending: z.boolean(),
				embedded_link: z.boolean(),
				embedded_phone: z.boolean(),
				age_gated: z.boolean(),
				affiliate_marketing: z.boolean(),
				sub_usecases: z.array(z.string()).optional(),
				message_flow: z.string(),
				help_message: z.string(),
				optout_message: z.string(),
				optin_message: z.string().optional(),
				optin_keywords: z.string().optional(),
				help_keywords: z.string().optional(),
				terms_and_conditions_link: z.string().optional(),
				privacy_policy_link: z.string().optional(),
				url: z.string().optional(),
				method: z.string().optional(),
			}),
		}),
		z.object({
			api_id: z.string(),
			campaign_id: z.string().nullable().optional(),
			message: z.string().nullable().optional(),
		}),
		'Register a Campaign',
		'destructive',
	),
	'campaigns.delete': operation(
		'campaigns.delete',
		'DELETE',
		'/v1/Account/{auth_id}/10dlc/Campaign/{campaign_id}/',
		z.strictObject({
			campaign_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string(),
			campaign_id: z.string().nullable().optional(),
			message: z.string().nullable().optional(),
		}),
		'Delete a Campaign',
		'destructive',
	),
	'campaigns.get': operation(
		'campaigns.get',
		'GET',
		'/v1/Account/{auth_id}/10dlc/Campaign/{campaign_id}/',
		z.strictObject({
			campaign_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string(),
			campaign: z
				.object({
					campaign_id: z.string().nullable().optional(),
					registration_status: z.string().nullable().optional(),
					reseller_id: z.string().nullable().optional(),
					brand_id: z.string().nullable().optional(),
					usecase: z.string().nullable().optional(),
					campaign_alias: z.string().nullable().optional(),
					mno_metadata: z
						.object({
							'AT&T': z
								.object({ tpm: z.number().nullable().optional() })
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.nullable()
								.optional(),
							'T-Mobile': z
								.object({ brand_tier: z.string().nullable().optional() })
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.nullable()
								.optional(),
							'US Cellular': z
								.object({ tpm: z.number().nullable().optional() })
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.nullable()
								.optional(),
							'Verizon Wireless': z
								.object({ tpm: z.number().nullable().optional() })
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.nullable()
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.nullable()
						.optional(),
					sample1: z.string().nullable().optional(),
					sample2: z.string().nullable().optional(),
					sample3: z.string().nullable().optional(),
					sample4: z.string().nullable().optional(),
					sample5: z.string().nullable().optional(),
					terms_and_conditions_link: z.string().nullable().optional(),
					privacy_policy_link: z.string().nullable().optional(),
					description: z.string().nullable().optional(),
					campaign_attributes: z
						.object({
							embedded_link: z.boolean().nullable().optional(),
							embedded_phone: z.boolean().nullable().optional(),
							age_gated: z.boolean().nullable().optional(),
							direct_lending: z.boolean().nullable().optional(),
							subscriber_optin: z.boolean().nullable().optional(),
							subscriber_optout: z.boolean().nullable().optional(),
							subscriber_help: z.boolean().nullable().optional(),
							affiliate_marketing: z.boolean().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.nullable()
						.optional(),
					message_flow: z.string().nullable().optional(),
					help_message: z.string().nullable().optional(),
					optout_message: z.string().nullable().optional(),
					created_at: z.string().nullable().optional(),
					vertical: z.string().nullable().optional(),
					campaign_source: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Retrieve a Campaign',
		'read',
	),
	'campaigns.import': operation(
		'campaigns.import',
		'POST',
		'/v1/Account/{auth_id}/10dlc/Campaign/Import/',
		z.strictObject({
			body: z.strictObject({
				campaign_alias: z.string(),
				campaign_id: z.string(),
				url: z.string().optional(),
				method: z.string().optional(),
			}),
		}),
		z.object({
			api_id: z.string(),
			campaign_id: z.string().nullable().optional(),
			message: z.string().nullable().optional(),
		}),
		'Import a Campaign (Beta)',
		'destructive',
	),
	'campaigns.list': operation(
		'campaigns.list',
		'GET',
		'/v1/Account/{auth_id}/10dlc/Campaign/',
		z.strictObject({
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
			usecase: z.string().optional(),
			brand_id: z.string().optional(),
			registration_status: z.string().optional(),
			campaign_source: z.string().optional(),
		}),
		z.object({
			api_id: z.string(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					offset: z.number().nullable().optional(),
					next: z.string().nullable().optional(),
					previous: z.json().nullable().optional(),
					total_count: z.number().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			campaigns: z
				.array(
					z
						.object({
							campaign_id: z.string().nullable().optional(),
							registration_status: z.string().nullable().optional(),
							error_code: z.string().nullable().optional(),
							error_reason: z.string().nullable().optional(),
							reseller_id: z.string().nullable().optional(),
							brand_id: z.string().nullable().optional(),
							usecase: z.string().nullable().optional(),
							campaign_alias: z.string().nullable().optional(),
							mno_metadata: z
								.object({
									'AT&T': z
										.object({ tpm: z.number().nullable().optional() })
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.nullable()
										.optional(),
									'T-Mobile': z
										.object({ brand_tier: z.string().nullable().optional() })
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.nullable()
										.optional(),
									'US Cellular': z
										.object({ tpm: z.number().nullable().optional() })
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.nullable()
										.optional(),
									'Verizon Wireless': z
										.object({ tpm: z.number().nullable().optional() })
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.nullable()
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.nullable()
								.optional(),
							sample1: z.string().nullable().optional(),
							sample2: z.string().nullable().optional(),
							sample3: z.string().nullable().optional(),
							sample4: z.string().nullable().optional(),
							sample5: z.string().nullable().optional(),
							terms_and_conditions_link: z.string().nullable().optional(),
							privacy_policy_link: z.string().nullable().optional(),
							description: z.string().nullable().optional(),
							campaign_attributes: z
								.object({
									embedded_link: z.boolean().nullable().optional(),
									embedded_phone: z.boolean().nullable().optional(),
									age_gated: z.boolean().nullable().optional(),
									direct_lending: z.boolean().nullable().optional(),
									subscriber_optin: z.boolean().nullable().optional(),
									subscriber_optout: z.boolean().nullable().optional(),
									subscriber_help: z.boolean().nullable().optional(),
									affiliate_marketing: z.boolean().nullable().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.nullable()
								.optional(),
							message_flow: z.string().nullable().optional(),
							help_message: z.string().nullable().optional(),
							optout_message: z.string().nullable().optional(),
							created_at: z.string().nullable().optional(),
							vertical: z.string().nullable().optional(),
							campaign_source: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
		}),
		'List All Campaigns',
		'read',
	),
	'campaigns.update': operation(
		'campaigns.update',
		'POST',
		'/v1/Account/{auth_id}/10dlc/Campaign/{campaign_id}/',
		z.strictObject({
			campaign_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				campaign_alias: z.string().optional(),
				description: z.string().optional(),
				sample1: z.string().optional(),
				sample2: z.string().optional(),
				sample3: z.string().optional(),
				sample4: z.string().optional(),
				sample5: z.string().optional(),
				message_flow: z.string().optional(),
				help_message: z.string().optional(),
				optout_message: z.string().optional(),
				optout_keywords: z.string().optional(),
				optin_message: z.string().optional(),
				optin_keywords: z.string().optional(),
				help_keywords: z.string().optional(),
				terms_and_conditions_link: z.string().optional(),
				privacy_policy_link: z.string().optional(),
			}),
		}),
		z.object({
			api_id: z.string(),
			campaign: z
				.object({
					brand_id: z.string().nullable().optional(),
					campaign_attributes: z
						.object({
							affiliate_marketing: z.boolean().nullable().optional(),
							age_gated: z.boolean().nullable().optional(),
							direct_lending: z.boolean().nullable().optional(),
							embedded_link: z.boolean().nullable().optional(),
							embedded_phone: z.boolean().nullable().optional(),
							subscriber_help: z.boolean().nullable().optional(),
							subscriber_optin: z.boolean().nullable().optional(),
							subscriber_optout: z.boolean().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.nullable()
						.optional(),
					campaign_id: z.string().nullable().optional(),
					created_at: z.string().nullable().optional(),
					description: z.string().nullable().optional(),
					error_code: z.string().nullable().optional(),
					error_reason: z.string().nullable().optional(),
					help_keywords: z.string().nullable().optional(),
					help_message: z.string().nullable().optional(),
					message_flow: z.string().nullable().optional(),
					mno_metadata: z
						.object({
							'AT&T': z
								.object({ tpm: z.number().nullable().optional() })
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.nullable()
								.optional(),
							'T-Mobile': z
								.object({ brand_tier: z.string().nullable().optional() })
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.nullable()
								.optional(),
							'US Cellular': z
								.object({ tpm: z.number().nullable().optional() })
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.nullable()
								.optional(),
							'Verizon Wireless': z
								.object({ tpm: z.number().nullable().optional() })
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.nullable()
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.nullable()
						.optional(),
					optin_keywords: z.string().nullable().optional(),
					optin_message: z.string().nullable().optional(),
					optout_keywords: z.string().nullable().optional(),
					optout_message: z.string().nullable().optional(),
					registration_status: z.string().nullable().optional(),
					reseller_id: z.string().nullable().optional(),
					sample1: z.string().nullable().optional(),
					sample2: z.string().nullable().optional(),
					sample3: z.string().nullable().optional(),
					sample4: z.string().nullable().optional(),
					sample5: z.string().nullable().optional(),
					terms_and_conditions_link: z.string().nullable().optional(),
					privacy_policy_link: z.string().nullable().optional(),
					usecase: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Update a Campaign',
		'destructive',
	),
	'compliance.create': operation(
		'compliance.create',
		'POST',
		'/v1/Account/{auth_id}/PhoneNumber/Compliance/',
		z.strictObject({}),
		z.object({
			api_id: z.string(),
			compliance_id: z.string().nullable().optional(),
			message: z.string().nullable().optional(),
		}),
		'Create a Compliance Application',
		'destructive',
	),
	'compliance.delete': operation(
		'compliance.delete',
		'DELETE',
		'/v1/Account/{auth_id}/PhoneNumber/Compliance/{compliance_id}',
		z.strictObject({
			compliance_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string(),
			compliance_id: z.string().nullable().optional(),
			message: z.string().nullable().optional(),
		}),
		'Delete a Compliance Application',
		'destructive',
	),
	'compliance.get': operation(
		'compliance.get',
		'GET',
		'/v1/Account/{auth_id}/PhoneNumber/Compliance/{compliance_id}',
		z.strictObject({
			compliance_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string(),
			compliance: z
				.object({
					compliance_id: z.string().nullable().optional(),
					alias: z.string().nullable().optional(),
					status: z.string().nullable().optional(),
					country_iso: z.string().nullable().optional(),
					number_type: z.string().nullable().optional(),
					user_type: z.string().nullable().optional(),
					callback_url: z.string().nullable().optional(),
					callback_method: z.string().nullable().optional(),
					created_at: z.string().nullable().optional(),
					updated_at: z.string().nullable().optional(),
					end_user: z
						.object({
							end_user_id: z.string().nullable().optional(),
							type: z.string().nullable().optional(),
							name: z.string().nullable().optional(),
							last_name: z.string().nullable().optional(),
							email: z.string().nullable().optional(),
							address_line1: z.string().nullable().optional(),
							address_line2: z.string().nullable().optional(),
							city: z.string().nullable().optional(),
							state: z.string().nullable().optional(),
							postal_code: z.string().nullable().optional(),
							country: z.string().nullable().optional(),
							registration_number: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.nullable()
						.optional(),
					documents: z
						.array(
							z
								.object({
									document_id: z.string().nullable().optional(),
									document_type_id: z.string().nullable().optional(),
									document_name: z.string().nullable().optional(),
									file_name: z.string().nullable().optional(),
									meta_information: z
										.object({ business_name: z.string().nullable().optional() })
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.nullable()
										.optional(),
									download_url: z.string().nullable().optional(),
									created_at: z.string().nullable().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.nullable()
						.optional(),
					linked_numbers: z
						.array(
							z
								.object({
									number: z.string().nullable().optional(),
									number_type: z.string().nullable().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.nullable()
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Get a Compliance Application',
		'read',
	),
	'compliance.link': operation(
		'compliance.link',
		'POST',
		'/v1/Account/{auth_id}/PhoneNumber/Compliance/Link/',
		z.strictObject({}),
		z.object({
			api_id: z.string(),
			total_count: z.number().nullable().optional(),
			updated_count: z.number().nullable().optional(),
			report: z
				.array(
					z
						.object({
							number: z.string().nullable().optional(),
							status: z.string().nullable().optional(),
							remarks: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
		}),
		'Bulk Link Numbers to Compliance',
		'destructive',
	),
	'compliance.list': operation(
		'compliance.list',
		'GET',
		'/v1/Account/{auth_id}/PhoneNumber/Compliance/',
		z.strictObject({
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					offset: z.number().nullable().optional(),
					total_count: z.number().nullable().optional(),
					next: z.json().nullable().optional(),
					previous: z.json().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			compliances: z
				.array(
					z
						.object({
							compliance_id: z.string().nullable().optional(),
							alias: z.string().nullable().optional(),
							status: z.string().nullable().optional(),
							country_iso: z.string().nullable().optional(),
							number_type: z.string().nullable().optional(),
							user_type: z.string().nullable().optional(),
							callback_url: z.string().nullable().optional(),
							callback_method: z.string().nullable().optional(),
							created_at: z.string().nullable().optional(),
							updated_at: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
		}),
		'List Compliance Applications',
		'read',
	),
	'compliance.requirements': operation(
		'compliance.requirements',
		'GET',
		'/v1/Account/{auth_id}/PhoneNumber/Compliance/Requirements',
		z.strictObject({
			requirement_id: z.string().optional(),
			country_iso: z.string().optional(),
			number_type: z.string().optional(),
			user_type: z.string().optional(),
			document_types: z.array(z.string()).optional(),
			document_type_id: z.string().optional(),
			name: z.string().optional(),
			description: z.string().optional(),
			proof_required: z.boolean().optional(),
			required_fields: z.array(z.string()).optional(),
			field_name: z.string().optional(),
			friendly_name: z.string().optional(),
			help_text: z.string().optional(),
			field_type: z.string().optional(),
			required: z.boolean().optional(),
			format: z.string().optional(),
			enums: z.string().optional(),
			min_length: z.int().optional(),
			max_length: z.int().optional(),
		}),
		z.object({
			api_id: z.string(),
			requirement_id: z.string().nullable().optional(),
			country_iso: z.string().nullable().optional(),
			number_type: z.string().nullable().optional(),
			user_type: z.string().nullable().optional(),
			document_types: z
				.array(
					z
						.object({
							document_type_id: z.string().nullable().optional(),
							name: z.string().nullable().optional(),
							description: z.string().nullable().optional(),
							proof_required: z.boolean().nullable().optional(),
							required_fields: z
								.array(
									z
										.object({
											field_name: z.string().nullable().optional(),
											friendly_name: z.string().nullable().optional(),
											help_text: z.string().nullable().optional(),
											field_type: z.string().nullable().optional(),
											required: z.boolean().nullable().optional(),
											format: z.string().nullable().optional(),
											enums: z.string().nullable().optional(),
											min_length: z.number().nullable().optional(),
											max_length: z.number().nullable().optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										),
								)
								.nullable()
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
		}),
		'The Requirements Object',
		'read',
	),
	'compliance.update': operation(
		'compliance.update',
		'PATCH',
		'/v1/Account/{auth_id}/PhoneNumber/Compliance/{compliance_id}',
		z.strictObject({
			compliance_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string(),
			message: z.string().nullable().optional(),
			compliance: z
				.object({
					compliance_id: z.string().nullable().optional(),
					alias: z.string().nullable().optional(),
					status: z.string().nullable().optional(),
					country_iso: z.string().nullable().optional(),
					number_type: z.string().nullable().optional(),
					user_type: z.string().nullable().optional(),
					callback_url: z.string().nullable().optional(),
					callback_method: z.string().nullable().optional(),
					created_at: z.string().nullable().optional(),
					updated_at: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Update a Compliance Application',
		'destructive',
	),
	'conferences.delete': operation(
		'conferences.delete',
		'DELETE',
		'/v1/Account/{auth_id}/Conference/{conference_name}/',
		z.strictObject({
			conference_name: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ message: z.string().nullable().optional(), api_id: z.string() }),
		'Hang Up a Conference',
		'destructive',
	),
	'conferences.deleteAll': operation(
		'conferences.deleteAll',
		'DELETE',
		'/v1/Account/{auth_id}/Conference/',
		z.strictObject({}),
		z.object({ message: z.string().nullable().optional(), api_id: z.string() }),
		'Hang Up All Conferences',
		'destructive',
	),
	'conferences.get': operation(
		'conferences.get',
		'GET',
		'/v1/Account/{auth_id}/Conference/{conference_name}/',
		z.strictObject({
			conference_name: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			conference_name: z.string().nullable().optional(),
			conference_run_time: z.string().nullable().optional(),
			conference_member_count: z.string().nullable().optional(),
			members: z
				.array(
					z
						.object({
							muted: z.boolean().nullable().optional(),
							member_id: z.string().nullable().optional(),
							deaf: z.boolean().nullable().optional(),
							from: z.string().nullable().optional(),
							to: z.string().nullable().optional(),
							caller_name: z.string().nullable().optional(),
							direction: z.string().nullable().optional(),
							call_uuid: z.string().nullable().optional(),
							join_time: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
			api_id: z.string(),
		}),
		'Retrieve a Conference',
		'read',
	),
	'conferences.kick': operation(
		'conferences.kick',
		'POST',
		'/v1/Account/{auth_id}/Conference/{conference_name}/Member/{member_id}/Kick/',
		z.strictObject({
			conference_name: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			member_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			message: z.string().nullable().optional(),
			member_id: z.string().nullable().optional(),
			api_id: z.string(),
		}),
		'Member Operations',
		'destructive',
	),
	'conferences.list': operation(
		'conferences.list',
		'GET',
		'/v1/Account/{auth_id}/Conference/',
		z.strictObject({
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string(),
			conferences: z.array(z.string()).nullable().optional(),
		}),
		'List All Conferences',
		'read',
	),
	'endpoints.create': operation(
		'endpoints.create',
		'POST',
		'/v1/Account/{auth_id}/Endpoint/',
		z.strictObject({
			body: z.strictObject({
				username: z.string(),
				password: z.string(),
				alias: z.string(),
				app_id: z.string().optional(),
			}),
		}),
		z.object({
			username: z.string().nullable().optional(),
			alias: z.string().nullable().optional(),
			message: z.string().nullable().optional(),
			endpoint_id: z.string().nullable().optional(),
			api_id: z.string(),
		}),
		'Create an Endpoint',
		'write',
	),
	'endpoints.delete': operation(
		'endpoints.delete',
		'DELETE',
		'/v1/Account/{auth_id}/Endpoint/{endpoint_id}/',
		z.strictObject({
			endpoint_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete an Endpoint',
		'destructive',
		204,
	),
	'endpoints.get': operation(
		'endpoints.get',
		'GET',
		'/v1/Account/{auth_id}/Endpoint/{endpoint_id}/',
		z.strictObject({
			endpoint_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				alias: z.string().nullable().optional(),
				application: z.string().nullable().optional(),
				endpoint_id: z.string().nullable().optional(),
				resource_uri: z.string().nullable().optional(),
				sip_contact: z.string().nullable().optional(),
				sip_expires: z.string().nullable().optional(),
				sip_registered: z.string().nullable().optional(),
				sip_uri: z.string().nullable().optional(),
				sip_user_agent: z.string().nullable().optional(),
				sub_account: z.json().nullable().optional(),
				username: z.string().nullable().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Retrieve an Endpoint',
		'read',
	),
	'endpoints.list': operation(
		'endpoints.list',
		'GET',
		'/v1/Account/{auth_id}/Endpoint/',
		z.strictObject({
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					next: z.json().nullable().optional(),
					offset: z.number().nullable().optional(),
					previous: z.json().nullable().optional(),
					total_count: z.number().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			objects: z
				.array(
					z
						.object({
							alias: z.string().nullable().optional(),
							application: z.string().nullable().optional(),
							endpoint_id: z.string().nullable().optional(),
							sip_registered: z.string().nullable().optional(),
							sip_uri: z.string().nullable().optional(),
							username: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable(),
		}),
		'List All Endpoints',
		'read',
	),
	'endpoints.update': operation(
		'endpoints.update',
		'POST',
		'/v1/Account/{auth_id}/Endpoint/{endpoint_id}/',
		z.strictObject({
			endpoint_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				alias: z.string().optional(),
				app_id: z.string().optional(),
			}),
		}),
		z.object({ message: z.string().nullable().optional(), api_id: z.string() }),
		'Update an Endpoint',
		'write',
	),
	'inventory.buy': operation(
		'inventory.buy',
		'POST',
		'/v1/Account/{auth_id}/PhoneNumber/{number}/',
		z.strictObject({
			number: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string(),
			message: z.string().nullable().optional(),
			numbers: z
				.array(
					z
						.object({
							number: z.string().nullable().optional(),
							status: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
			status: z.string().nullable().optional(),
		}),
		'Buy a Phone Number',
		'destructive',
	),
	'inventory.list': operation(
		'inventory.list',
		'GET',
		'/v1/Account/{auth_id}/PhoneNumber/',
		z.strictObject({
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					next: z.json().nullable().optional(),
					offset: z.number().nullable().optional(),
					previous: z.json().nullable().optional(),
					total_count: z.number().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			objects: z
				.array(
					z
						.object({
							number: z.string().nullable().optional(),
							prefix: z.string().nullable().optional(),
							city: z.string().nullable().optional(),
							country: z.string().nullable().optional(),
							type: z.string().nullable().optional(),
							sub_type: z.string().nullable().optional(),
							monthly_rental_rate: z.string().nullable().optional(),
							sms_enabled: z.boolean().nullable().optional(),
							voice_enabled: z.boolean().nullable().optional(),
							restriction: z.json().nullable().optional(),
							resource_uri: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable(),
		}),
		'Search Phone Numbers',
		'read',
	),
	'masking.create': operation(
		'masking.create',
		'POST',
		'/v1/Account/{auth_id}/Masking/Session',
		z.strictObject({
			body: z.strictObject({
				first_party: z.string(),
				second_party: z.string(),
				geomatch: z.boolean().optional(),
				subaccount: z.string().optional(),
				session_expiry: z.int().optional(),
				call_time_limit: z.int().optional(),
				ring_timeout: z.int().optional(),
				initiate_call_to_first_party: z.boolean().optional(),
				callback_url: z.string().optional(),
				callback_method: z.string().optional(),
				record: z.boolean().optional(),
				recording_callback_url: z.string().optional(),
				record_file_format: z.string().optional(),
				recording_callback_method: z.string().optional(),
				first_party_play_url: z.string().optional(),
				second_party_play_url: z.string().optional(),
				is_pin_authentication_required: z.boolean().optional(),
				generate_pin: z.boolean().optional(),
				generate_pin_length: z.int().optional(),
				first_party_pin: z.string().optional(),
				second_party_pin: z.string().optional(),
				pin_prompt_play: z.string().optional(),
				pin_retry: z.int().optional(),
				pin_retry_wait: z.int().optional(),
				incorrect_pin_play: z.string().optional(),
				unknown_caller_play: z.string().optional(),
				force_pin_authentication: z.boolean().optional(),
				create_session_with_single_party: z.boolean().optional(),
				virtual_number_cooloff_period: z.int().optional(),
			}),
		}),
		z.object({
			api_id: z.string(),
			session_uuid: z.string().nullable().optional(),
			virtual_number: z.string().nullable().optional(),
			message: z.string().nullable().optional(),
			session: z
				.object({
					first_party: z.string().nullable().optional(),
					second_party: z.string().nullable().optional(),
					virtual_number: z.string().nullable().optional(),
					status: z.string().nullable().optional(),
					initiate_call_to_first_party: z.boolean().nullable().optional(),
					session_uuid: z.string().nullable().optional(),
					callback_url: z.string().nullable().optional(),
					callback_method: z.string().nullable().optional(),
					created_time: z.string().nullable().optional(),
					modified_time: z.string().nullable().optional(),
					expiry_time: z.string().nullable().optional(),
					duration: z.number().nullable().optional(),
					amount: z.number().nullable().optional(),
					call_time_limit: z.number().nullable().optional(),
					ring_timeout: z.number().nullable().optional(),
					record: z.boolean().nullable().optional(),
					record_file_format: z.string().nullable().optional(),
					recording_callback_url: z.string().nullable().optional(),
					recording_callback_method: z.string().nullable().optional(),
					interaction: z.json().nullable().optional(),
					total_call_amount: z.number().nullable().optional(),
					total_call_count: z.number().nullable().optional(),
					total_call_billed_duration: z.number().nullable().optional(),
					total_session_amount: z.number().nullable().optional(),
					last_interaction_time: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Create a Session',
		'destructive',
	),
	'masking.get': operation(
		'masking.get',
		'GET',
		'/v1/Account/{auth_id}/Masking/Session/{session_uuid}',
		z.strictObject({
			session_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string(),
			response: z
				.object({
					first_party: z.string().nullable().optional(),
					second_party: z.string().nullable().optional(),
					virtual_number: z.string().nullable().optional(),
					status: z.string().nullable().optional(),
					initiate_call_to_first_party: z.boolean().nullable().optional(),
					session_uuid: z.string().nullable().optional(),
					callback_url: z.string().nullable().optional(),
					callback_method: z.string().nullable().optional(),
					created_time: z.string().nullable().optional(),
					modified_time: z.string().nullable().optional(),
					expiry_time: z.string().nullable().optional(),
					duration: z.number().nullable().optional(),
					amount: z.number().nullable().optional(),
					call_time_limit: z.number().nullable().optional(),
					ring_timeout: z.number().nullable().optional(),
					record: z.boolean().nullable().optional(),
					record_file_format: z.string().nullable().optional(),
					recording_callback_url: z.string().nullable().optional(),
					recording_callback_method: z.string().nullable().optional(),
					interaction: z.json().nullable().optional(),
					total_call_amount: z.number().nullable().optional(),
					total_call_count: z.number().nullable().optional(),
					total_call_billed_duration: z.number().nullable().optional(),
					total_session_amount: z.number().nullable().optional(),
					last_interaction_time: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Retrieve a Session',
		'read',
	),
	'masking.list': operation(
		'masking.list',
		'GET',
		'/v1/Account/{auth_id}/Masking/Session',
		z.strictObject({
			first_party: z.string().optional(),
			second_party: z.string().optional(),
			virtual_number: z.string().optional(),
			status: z.string().optional(),
			created_time: z.string().optional(),
			expiry_time: z.string().optional(),
			duration: z.string().optional(),
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string(),
			response: z
				.object({
					meta: z
						.object({
							limit: z.number().nullable().optional(),
							next: z.json().nullable().optional(),
							offset: z.number().nullable().optional(),
							previous: z.json().nullable().optional(),
							total_count: z.number().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.nullable()
						.optional(),
					objects: z
						.array(
							z
								.object({
									amount: z.number().nullable().optional(),
									call_time_limit: z.number().nullable().optional(),
									callback_method: z.string().nullable().optional(),
									callback_url: z.string().nullable().optional(),
									created_time: z.string().nullable().optional(),
									duration: z.number().nullable().optional(),
									expiry_time: z.string().nullable().optional(),
									first_party: z.string().nullable().optional(),
									initiate_call_to_first_party: z
										.boolean()
										.nullable()
										.optional(),
									interaction: z.json().nullable().optional(),
									last_interaction_time: z.string().nullable().optional(),
									modified_time: z.string().nullable().optional(),
									record: z.boolean().nullable().optional(),
									record_file_format: z.string().nullable().optional(),
									recording_callback_method: z.string().nullable().optional(),
									recording_callback_url: z.string().nullable().optional(),
									resource_uri: z.string().nullable().optional(),
									ring_timeout: z.number().nullable().optional(),
									second_party: z.string().nullable().optional(),
									session_uuid: z.string().nullable().optional(),
									status: z.string().nullable().optional(),
									total_call_amount: z.number().nullable().optional(),
									total_call_billed_duration: z.number().nullable().optional(),
									total_call_count: z.number().nullable().optional(),
									total_session_amount: z.number().nullable().optional(),
									virtual_number: z.string().nullable().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.nullable()
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'List All Sessions',
		'read',
	),
	'masking.update': operation(
		'masking.update',
		'POST',
		'/v1/Account/{auth_id}/Masking/Session/{session_uuid}',
		z.strictObject({
			session_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				session_expiry: z.int().optional(),
				call_time_limit: z.int().optional(),
				ring_timeout: z.int().optional(),
				callback_url: z.string().optional(),
				callback_method: z.string().optional(),
				record: z.boolean().optional(),
				recording_callback_url: z.string().optional(),
				record_file_format: z.string().optional(),
				recording_callback_method: z.string().optional(),
				first_party_play_url: z.string().optional(),
				second_party_play_url: z.string().optional(),
				first_party: z.string().optional(),
				second_party: z.string().optional(),
			}),
		}),
		z.object({
			api_id: z.string(),
			message: z.string().nullable().optional(),
			session: z
				.object({
					first_party: z.string().nullable().optional(),
					second_party: z.string().nullable().optional(),
					virtual_number: z.string().nullable().optional(),
					status: z.string().nullable().optional(),
					initiate_call_to_first_party: z.boolean().nullable().optional(),
					session_uuid: z.string().nullable().optional(),
					callback_url: z.string().nullable().optional(),
					callback_method: z.string().nullable().optional(),
					created_time: z.string().nullable().optional(),
					modified_time: z.string().nullable().optional(),
					expiry_time: z.string().nullable().optional(),
					duration: z.number().nullable().optional(),
					amount: z.number().nullable().optional(),
					call_time_limit: z.number().nullable().optional(),
					ring_timeout: z.number().nullable().optional(),
					record: z.boolean().nullable().optional(),
					record_file_format: z.string().nullable().optional(),
					recording_callback_url: z.string().nullable().optional(),
					recording_callback_method: z.string().nullable().optional(),
					interaction: z.json().nullable().optional(),
					total_call_amount: z.number().nullable().optional(),
					total_call_count: z.number().nullable().optional(),
					total_call_billed_duration: z.number().nullable().optional(),
					total_session_amount: z.number().nullable().optional(),
					last_interaction_time: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Update a Session',
		'destructive',
	),
	'messages.get': operation(
		'messages.get',
		'GET',
		'/v1/Account/{auth_id}/Message/{message_uuid}/',
		z.strictObject({
			message_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				message_uuid: z.string().nullable().optional(),
				message_time: z.string().nullable().optional(),
				message_direction: z.string().nullable().optional(),
				message_state: z.string().nullable().optional(),
				message_type: z.string().nullable().optional(),
				from_number: z.string().nullable().optional(),
				to_number: z.string().nullable().optional(),
				units: z.number().refine(Number.isInteger).nullable().optional(),
				total_rate: z.string().nullable().optional(),
				total_amount: z.string().nullable().optional(),
				error_code: z.string().nullable().optional(),
				conversation_id: z.string().nullable().optional(),
				conversation_origin: z.string().nullable().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Retrieve a Message',
		'read',
	),
	'messages.list': operation(
		'messages.list',
		'GET',
		'/v1/Account/{auth_id}/Message/',
		z.strictObject({
			subaccount: z.string().optional(),
			message_direction: z.string().optional(),
			message_state: z.string().optional(),
			message_type: z.string().optional(),
			message_time__gt: z.string().optional(),
			message_time__lt: z.string().optional(),
			error_code: z.int().optional(),
			powerpack_id: z.string().optional(),
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					limit: z.number().refine(Number.isInteger).optional(),
					offset: z.number().refine(Number.isInteger).optional(),
					total_count: z.number().refine(Number.isInteger).optional(),
					next: z.string().nullable().optional(),
					previous: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
			objects: z.array(
				z
					.object({
						message_uuid: z.string().nullable().optional(),
						message_time: z.string().nullable().optional(),
						message_direction: z.string().nullable().optional(),
						message_state: z.string().nullable().optional(),
						message_type: z.string().nullable().optional(),
						from_number: z.string().nullable().optional(),
						to_number: z.string().nullable().optional(),
						units: z.number().refine(Number.isInteger).nullable().optional(),
						total_rate: z.string().nullable().optional(),
						total_amount: z.string().nullable().optional(),
						error_code: z.string().nullable().optional(),
						conversation_id: z.string().nullable().optional(),
						conversation_origin: z.string().nullable().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
		}),
		'List All Messages',
		'read',
	),
	'messages.media': operation(
		'messages.media',
		'GET',
		'/v1/Account/{auth_id}/Message/{message_uuid}/Media/',
		z.strictObject({
			message_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					limit: z.number().refine(Number.isInteger).optional(),
					offset: z.number().refine(Number.isInteger).optional(),
					total_count: z.number().refine(Number.isInteger).optional(),
					next: z.string().nullable().optional(),
					previous: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
			objects: z.array(
				z
					.object({
						media_url: z.string().optional(),
						content_type: z.string().optional(),
						media_id: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
		}),
		'List MMS Media',
		'read',
	),
	'messages.send': operation(
		'messages.send',
		'POST',
		'/v1/Account/{auth_id}/Message/',
		z
			.strictObject({
				body: z.strictObject({
					src: z.string().optional(),
					powerpack_uuid: z.string().optional(),
					dst: z.string(),
					text: z.string().optional(),
					type: z.string().optional(),
					media_urls: z.array(z.string()).optional(),
					template: z.record(z.string(), z.json()).optional(),
					interactive: z.record(z.string(), z.json()).optional(),
					location: z.record(z.string(), z.json()).optional(),
					url: z.string().optional(),
					method: z.string().optional(),
					message_expiry: z.int().optional(),
					log: z.string().optional(),
					trackable: z.boolean().optional(),
					dlt_entity_id: z.string().optional(),
					dlt_template_id: z.string().optional(),
					dlt_template_category: z.string().optional(),
				}),
			})
			.refine(
				(v) =>
					!!(v.body.src?.trim() || v.body.powerpack_uuid?.trim()) &&
					!!v.body.dst.trim() &&
					!!(
						v.body.text ||
						v.body.media_urls?.length ||
						v.body.template ||
						v.body.interactive ||
						v.body.location
					),
				'Provide a sender, destination and content',
			),
		z.object({
			message: z.string().nullable().optional(),
			message_uuid: z.array(z.string()).nullable().optional(),
			api_id: z.string(),
		}),
		'Send a Message',
		'destructive',
	),
	'multiparty.delete': operation(
		'multiparty.delete',
		'DELETE',
		'/v1/Account/{auth_id}/MultiPartyCall/name_{mpc_name}/',
		z.strictObject({
			mpc_name: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'End a Multiparty Call',
		'destructive',
		204,
	),
	'multiparty.get': operation(
		'multiparty.get',
		'GET',
		'/v1/Account/{auth_id}/MultiPartyCall/name_{mpc_name}/',
		z.strictObject({
			mpc_name: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				mpc_uuid: z.string().nullable().optional(),
				friendly_name: z.string().nullable().optional(),
				status: z.string().nullable().optional(),
				creation_time: z.string().nullable().optional(),
				start_time: z.string().nullable().optional(),
				end_time: z.string().nullable().optional(),
				duration: z.number().refine(Number.isInteger).nullable().optional(),
				billed_duration: z
					.number()
					.refine(Number.isInteger)
					.nullable()
					.optional(),
				billed_amount: z.string().nullable().optional(),
				max_participants: z
					.number()
					.refine(Number.isInteger)
					.nullable()
					.optional(),
				max_duration: z.number().refine(Number.isInteger).nullable().optional(),
				stay_alone: z.boolean().nullable().optional(),
				recording: z.string().nullable().optional(),
				participants: z.string().nullable().optional(),
				termination_cause: z.string().nullable().optional(),
				termination_cause_code: z
					.number()
					.refine(Number.isInteger)
					.nullable()
					.optional(),
				sub_account: z.string().nullable().optional(),
				resource_uri: z.string().nullable().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Retrieve a Multiparty Call',
		'read',
	),
	'multiparty.list': operation(
		'multiparty.list',
		'GET',
		'/v1/Account/{auth_id}/MultiPartyCall/',
		z.strictObject({
			friendly_name: z.string().optional(),
			termination_cause_code: z.string().optional(),
			creation_time: z.string().optional(),
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					count: z.number().nullable().optional(),
					limit: z.number().nullable().optional(),
					next: z.json().nullable().optional(),
					offset: z.number().nullable().optional(),
					previous: z.json().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			objects: z
				.array(
					z
						.object({
							billed_amount: z.string().nullable().optional(),
							billed_duration: z.number().nullable().optional(),
							creation_time: z.string().nullable().optional(),
							duration: z.number().nullable().optional(),
							end_time: z.string().nullable().optional(),
							friendly_name: z.string().nullable().optional(),
							mpc_uuid: z.string().nullable().optional(),
							status: z.string().nullable().optional(),
							termination_cause: z.string().nullable().optional(),
							termination_cause_code: z.number().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable(),
		}),
		'List All Multiparty Calls',
		'read',
	),
	'multiparty.update': operation(
		'multiparty.update',
		'POST',
		'/v1/Account/{auth_id}/MultiPartyCall/name_{mpc_name}/',
		z.strictObject({
			mpc_name: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ status: z.literal('Active') }),
		}),
		z.object({ status: z.literal(204) }),
		'Activate a Multiparty Call',
		'destructive',
		204,
	),
	'numberPool.addANumber': operation(
		'numberPool.addANumber',
		'POST',
		'/v1/Account/{auth_id}/NumberPool/{number_pool_uuid}/Number/{number}/',
		z.strictObject({
			number_pool_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			number: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ service: z.string().optional() }),
		}),
		z.object({
			account_phone_number_resource: z.string().nullable().optional(),
			added_on: z.string().nullable().optional(),
			api_id: z.string().nullable(),
			country_iso2: z.string().nullable().optional(),
			number: z.string().nullable().optional(),
			number_pool_uuid: z.string().nullable().optional(),
			service: z.string().nullable().optional(),
			type: z.string().nullable().optional(),
		}),
		'Add a Number',
		'write',
	),
	'numberPool.addATollFreeNumber': operation(
		'numberPool.addATollFreeNumber',
		'POST',
		'/v1/Account/{auth_id}/NumberPool/{number_pool_uuid}/Tollfree/{toll_free_number}/',
		z.strictObject({
			number_pool_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			toll_free_number: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			account_phone_number_resource: z.string().nullable().optional(),
			added_on: z.string().nullable().optional(),
			api_id: z.string().nullable(),
			country_iso2: z.string().nullable().optional(),
			number: z.string().nullable().optional(),
			number_pool_uuid: z.string().nullable().optional(),
			service: z.string().nullable().optional(),
			type: z.string().nullable().optional(),
		}),
		'Add a Toll-Free Number',
		'write',
	),
	'numberPool.listAllNumbers': operation(
		'numberPool.listAllNumbers',
		'GET',
		'/v1/Account/{auth_id}/NumberPool/{number_pool_uuid}/Number/',
		z.strictObject({
			number_pool_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			starts_with: z.string().optional(),
			type: z.string().optional(),
			service: z.string().optional(),
			country_iso2: z.string().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.object({
			api_id: z.string().nullable(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					next: z.string().nullable().optional(),
					offset: z.number().nullable().optional(),
					previous: z.string().nullable().optional(),
					total_count: z.number().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			objects: z
				.array(
					z
						.object({
							account_phone_number_resource: z.string().nullable().optional(),
							added_on: z.string().nullable().optional(),
							country_iso2: z.string().nullable().optional(),
							number: z.string().nullable().optional(),
							number_pool_uuid: z.string().nullable().optional(),
							service: z.string().nullable().optional(),
							type: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
		}),
		'List All Numbers',
		'read',
	),
	'numberPool.listAllShortcodes': operation(
		'numberPool.listAllShortcodes',
		'GET',
		'/v1/Account/{auth_id}/NumberPool/{number_pool_uuid}/Shortcode/',
		z.strictObject({
			number_pool_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string().nullable(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					next: z.string().nullable().optional(),
					offset: z.number().nullable().optional(),
					previous: z.string().nullable().optional(),
					total_count: z.number().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			objects: z
				.array(
					z
						.object({
							added_on: z.string().nullable().optional(),
							country_iso2: z.string().nullable().optional(),
							number_pool_uuid: z.string().nullable().optional(),
							shortcode: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
		}),
		'List All Shortcodes',
		'read',
	),
	'numberPool.listAllTollFreeNumbers': operation(
		'numberPool.listAllTollFreeNumbers',
		'GET',
		'/v1/Account/{auth_id}/NumberPool/{number_pool_uuid}/Tollfree/',
		z.strictObject({
			number_pool_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string().nullable(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					next: z.string().nullable().optional(),
					offset: z.number().nullable().optional(),
					previous: z.string().nullable().optional(),
					total_count: z.number().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			objects: z
				.array(
					z
						.object({
							account_phone_number_resource: z.string().nullable().optional(),
							added_on: z.string().nullable().optional(),
							country_iso2: z.string().nullable().optional(),
							number: z.string().nullable().optional(),
							number_pool_uuid: z.string().nullable().optional(),
							service: z.string().nullable().optional(),
							type: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
		}),
		'List All Toll-Free Numbers',
		'read',
	),
	'numberPool.removeANumber': operation(
		'numberPool.removeANumber',
		'DELETE',
		'/v1/Account/{auth_id}/NumberPool/{number_pool_uuid}/Number/{number}/',
		z.strictObject({
			number_pool_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			number: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string().nullable(),
			response: z.string().nullable().optional(),
		}),
		'Remove a Number',
		'destructive',
	),
	'numberPool.removeAShortcode': operation(
		'numberPool.removeAShortcode',
		'DELETE',
		'/v1/Account/{auth_id}/NumberPool/{number_pool_uuid}/Shortcode/{shortcode}/',
		z.strictObject({
			number_pool_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			shortcode: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string().nullable(),
			response: z.string().nullable().optional(),
		}),
		'Remove a Shortcode',
		'destructive',
	),
	'numberPool.removeATollFreeNumber': operation(
		'numberPool.removeATollFreeNumber',
		'DELETE',
		'/v1/Account/{auth_id}/NumberPool/{number_pool_uuid}/Tollfree/{tollfree_number}/',
		z.strictObject({
			number_pool_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			tollfree_number: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string().nullable(),
			response: z.string().nullable().optional(),
		}),
		'Remove a Toll-Free Number',
		'destructive',
	),
	'numberPool.retrieveANumber': operation(
		'numberPool.retrieveANumber',
		'GET',
		'/v1/Account/{auth_id}/NumberPool/{number_pool_uuid}/Number/{number}/',
		z.strictObject({
			number_pool_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			number: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			account_phone_number_resource: z.string().nullable().optional(),
			added_on: z.string().nullable().optional(),
			api_id: z.string().nullable(),
			country_iso2: z.string().nullable().optional(),
			number: z.string().nullable().optional(),
			number_pool_uuid: z.string().nullable().optional(),
			type: z.string().nullable().optional(),
		}),
		'Retrieve a Number',
		'read',
	),
	'numberPool.retrieveAShortcode': operation(
		'numberPool.retrieveAShortcode',
		'GET',
		'/v1/Account/{auth_id}/NumberPool/{number_pool_uuid}/Shortcode/{shortcode}/',
		z.strictObject({
			number_pool_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			shortcode: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			added_on: z.string().nullable().optional(),
			api_id: z.string().nullable(),
			country_iso2: z.string().nullable().optional(),
			number_pool_uuid: z.string().nullable().optional(),
			shortcode: z.string().nullable().optional(),
		}),
		'Retrieve a Shortcode',
		'read',
	),
	'numberPool.retrieveATollFreeNumber': operation(
		'numberPool.retrieveATollFreeNumber',
		'GET',
		'/v1/Account/{auth_id}/NumberPool/{number_pool_uuid}/Tollfree/{toll_free_number}/',
		z.strictObject({
			number_pool_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			toll_free_number: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			account_phone_number_resource: z.string().nullable().optional(),
			added_on: z.string().nullable().optional(),
			api_id: z.string().nullable(),
			country_iso2: z.string().nullable().optional(),
			number: z.string().nullable().optional(),
			number_pool_uuid: z.string().nullable().optional(),
			type: z.string().nullable().optional(),
		}),
		'Retrieve a Toll-Free Number',
		'read',
	),
	'numbers.delete': operation(
		'numbers.delete',
		'DELETE',
		'/v1/Account/{auth_id}/Number/{number}/',
		z.strictObject({
			number: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Unrent a Number',
		'destructive',
		204,
	),
	'numbers.get': operation(
		'numbers.get',
		'GET',
		'/v1/Account/{auth_id}/Number/{number}/',
		z.strictObject({
			number: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				number: z.string().nullable().optional(),
				alias: z.string().nullable().optional(),
				subaccount: z.string().nullable().optional(),
				added_on: z.string().nullable().optional(),
				application: z.string().nullable().optional(),
				carrier: z.string().nullable().optional(),
				region: z.string().nullable().optional(),
				number_type: z.string().nullable().optional(),
				monthly_rental_rate: z.string().nullable().optional(),
				renewal_date: z.string().nullable().optional(),
				sms_enabled: z.boolean().nullable().optional(),
				sms_rate: z.string().nullable().optional(),
				mms_enabled: z.boolean().nullable().optional(),
				mms_rate: z.string().nullable().optional(),
				voice_enabled: z.boolean().nullable().optional(),
				voice_rate: z.string().nullable().optional(),
				cnam_lookup: z.string().nullable().optional(),
				cnam: z.string().nullable().optional(),
				tendlc_registration_status: z.string().nullable().optional(),
				tendlc_campaign_id: z.string().nullable().optional(),
				toll_free_sms_verification: z.string().nullable().optional(),
				profile_uuid: z.string().nullable().optional(),
				caller_reputation_status: z.string().nullable().optional(),
				caller_reputation_by_carrier: z
					.record(z.string(), z.json())
					.nullable()
					.optional(),
				resource_uri: z.string().nullable().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get an Account Phone Number',
		'read',
	),
	'numbers.list': operation(
		'numbers.list',
		'GET',
		'/v1/Account/{auth_id}/Number/',
		z.strictObject({
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					limit: z.number().refine(Number.isInteger).optional(),
					offset: z.number().refine(Number.isInteger).optional(),
					total_count: z.number().refine(Number.isInteger).optional(),
					next: z.string().nullable().optional(),
					previous: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
			objects: z.array(
				z
					.object({
						number: z.string().nullable().optional(),
						alias: z.string().nullable().optional(),
						subaccount: z.string().nullable().optional(),
						added_on: z.string().nullable().optional(),
						application: z.string().nullable().optional(),
						carrier: z.string().nullable().optional(),
						region: z.string().nullable().optional(),
						number_type: z.string().nullable().optional(),
						monthly_rental_rate: z.string().nullable().optional(),
						renewal_date: z.string().nullable().optional(),
						sms_enabled: z.boolean().nullable().optional(),
						sms_rate: z.string().nullable().optional(),
						mms_enabled: z.boolean().nullable().optional(),
						mms_rate: z.string().nullable().optional(),
						voice_enabled: z.boolean().nullable().optional(),
						voice_rate: z.string().nullable().optional(),
						cnam_lookup: z.string().nullable().optional(),
						cnam: z.string().nullable().optional(),
						tendlc_registration_status: z.string().nullable().optional(),
						tendlc_campaign_id: z.string().nullable().optional(),
						toll_free_sms_verification: z.string().nullable().optional(),
						profile_uuid: z.string().nullable().optional(),
						caller_reputation_status: z.string().nullable().optional(),
						caller_reputation_by_carrier: z
							.record(z.string(), z.json())
							.nullable()
							.optional(),
						resource_uri: z.string().nullable().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
		}),
		'List Account Phone Numbers',
		'read',
	),
	'numbers.update': operation(
		'numbers.update',
		'POST',
		'/v1/Account/{auth_id}/Number/{number}/',
		z.strictObject({
			number: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ message: z.string().nullable().optional(), api_id: z.string() }),
		'Update an Account Phone Number',
		'destructive',
	),
	'participants.delete': operation(
		'participants.delete',
		'DELETE',
		'/v1/Account/{auth_id}/MultiPartyCall/name_{mpc_name}/Participant/{member_id}/',
		z.strictObject({
			mpc_name: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			member_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Kick a Participant',
		'destructive',
		204,
	),
	'participants.get': operation(
		'participants.get',
		'GET',
		'/v1/Account/{auth_id}/MultiPartyCall/name_{mpc_name}/Participant/{member_id}/',
		z.strictObject({
			mpc_name: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			member_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				member_id: z.string().nullable().optional(),
				mpc_uuid: z.string().nullable().optional(),
				call_uuid: z.string().nullable().optional(),
				role: z.string().nullable().optional(),
				coach_mode: z.boolean().nullable().optional(),
				join_time: z.string().nullable().optional(),
				exit_time: z.string().nullable().optional(),
				duration: z.number().refine(Number.isInteger).nullable().optional(),
				billed_duration: z
					.number()
					.refine(Number.isInteger)
					.nullable()
					.optional(),
				billed_amount: z.string().nullable().optional(),
				mute: z.boolean().nullable().optional(),
				hold: z.boolean().nullable().optional(),
				start_mpc_on_enter: z.boolean().nullable().optional(),
				end_mpc_on_exit: z.boolean().nullable().optional(),
				participant_exit_cause: z.string().nullable().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Retrieve a Participant',
		'read',
	),
	'participants.list': operation(
		'participants.list',
		'GET',
		'/v1/Account/{auth_id}/MultiPartyCall/name_{mpc_name}/Participant/',
		z.strictObject({
			mpc_name: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					count: z.number().nullable().optional(),
					limit: z.number().nullable().optional(),
					offset: z.number().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			objects: z
				.array(
					z
						.object({
							call_uuid: z.string().nullable().optional(),
							coach_mode: z.boolean().nullable().optional(),
							hold: z.boolean().nullable().optional(),
							member_id: z.string().nullable().optional(),
							mpc_uuid: z.string().nullable().optional(),
							mute: z.boolean().nullable().optional(),
							role: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable(),
		}),
		'List All Participants',
		'read',
	),
	'participants.update': operation(
		'participants.update',
		'POST',
		'/v1/Account/{auth_id}/MultiPartyCall/name_{mpc_name}/Participant/{member_id}/',
		z.strictObject({
			mpc_name: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			member_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				mute: z.boolean().optional(),
				hold: z.boolean().optional(),
				coach_mode: z.boolean().optional(),
				disable_state_change_sound: z.boolean().optional(),
			}),
		}),
		z.object({
			api_id: z.string(),
			mute: z.string().nullable().optional(),
			hold: z.string().nullable().optional(),
		}),
		'Update a Participant',
		'destructive',
	),
	'powerpacks.create': operation(
		'powerpacks.create',
		'POST',
		'/v1/Account/{auth_id}/Powerpack/',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				sticky_sender: z.boolean().optional(),
				local_connect: z.boolean().optional(),
				application_type: z.string().optional(),
				application_id: z.string().optional(),
				number_priority: z.array(z.string()).optional(),
			}),
		}),
		z.object({
			api_id: z.string(),
			application_id: z.string().nullable().optional(),
			application_type: z.string().nullable().optional(),
			created_on: z.string().nullable().optional(),
			local_connect: z.boolean().nullable().optional(),
			name: z.string().nullable().optional(),
			number_pool: z.string().nullable().optional(),
			number_priority: z
				.array(
					z
						.object({
							country_iso: z.string().nullable().optional(),
							priority: z
								.object({
									priority1: z.string().nullable().optional(),
									priority2: z.string().nullable().optional(),
									priority3: z.string().nullable().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.nullable()
								.optional(),
							service_type: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
			sticky_sender: z.boolean().nullable().optional(),
			uuid: z.string().nullable().optional(),
		}),
		'Create a Powerpack',
		'write',
	),
	'powerpacks.delete': operation(
		'powerpacks.delete',
		'DELETE',
		'/v1/Account/{auth_id}/Powerpack/{powerpack_uuid}/',
		z.strictObject({
			powerpack_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a Powerpack',
		'destructive',
		204,
	),
	'powerpacks.get': operation(
		'powerpacks.get',
		'GET',
		'/v1/Account/{auth_id}/Powerpack/{powerpack_uuid}/',
		z.strictObject({
			powerpack_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string(),
			application_id: z.string().nullable().optional(),
			application_type: z.string().nullable().optional(),
			created_on: z.string().nullable().optional(),
			local_connect: z.boolean().nullable().optional(),
			name: z.string().nullable().optional(),
			number_pool: z.string().nullable().optional(),
			number_priority: z
				.array(
					z
						.object({
							country_iso: z.string().nullable().optional(),
							priority: z
								.object({
									priority1: z.string().nullable().optional(),
									priority2: z.string().nullable().optional(),
									priority3: z.string().nullable().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.nullable()
								.optional(),
							service_type: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
			sticky_sender: z.boolean().nullable().optional(),
			uuid: z.string().nullable().optional(),
		}),
		'Retrieve a Powerpack',
		'read',
	),
	'powerpacks.list': operation(
		'powerpacks.list',
		'GET',
		'/v1/Account/{auth_id}/Powerpack/',
		z.strictObject({
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					next: z.string().nullable().optional(),
					offset: z.number().nullable().optional(),
					total_count: z.number().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			objects: z
				.array(
					z
						.object({
							application_id: z.string().nullable().optional(),
							application_type: z.string().nullable().optional(),
							created_on: z.string().nullable().optional(),
							local_connect: z.boolean().nullable().optional(),
							name: z.string().nullable().optional(),
							number_pool: z.string().nullable().optional(),
							sticky_sender: z.boolean().nullable().optional(),
							uuid: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable(),
		}),
		'List All Powerpacks',
		'read',
	),
	'powerpacks.update': operation(
		'powerpacks.update',
		'POST',
		'/v1/Account/{auth_id}/Powerpack/{powerpack_uuid}/',
		z.strictObject({
			powerpack_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				name: z.string().optional(),
				sticky_sender: z.boolean().optional(),
				local_connect: z.boolean().optional(),
				application_type: z.string().optional(),
				application_id: z.string().optional(),
				number_priority: z.array(z.string()).optional(),
			}),
		}),
		z.object({
			api_id: z.string(),
			application_id: z.string().nullable().optional(),
			application_type: z.string().nullable().optional(),
			created_on: z.string().nullable().optional(),
			local_connect: z.boolean().nullable().optional(),
			name: z.string().nullable().optional(),
			number_pool: z.string().nullable().optional(),
			number_priority: z
				.array(
					z
						.object({
							country_iso: z.string().nullable().optional(),
							priority: z
								.object({
									priority1: z.string().nullable().optional(),
									priority2: z.string().nullable().optional(),
									priority3: z.string().nullable().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.nullable()
								.optional(),
							service_type: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
			sticky_sender: z.boolean().nullable().optional(),
			uuid: z.string().nullable().optional(),
		}),
		'Update a Powerpack',
		'write',
	),
	'recordings.delete': operation(
		'recordings.delete',
		'DELETE',
		'/v1/Account/{auth_id}/Recording/{recording_id}/',
		z.strictObject({
			recording_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a Recording',
		'destructive',
		204,
	),
	'recordings.get': operation(
		'recordings.get',
		'GET',
		'/v1/Account/{auth_id}/Recording/{recording_id}/',
		z.strictObject({
			recording_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			add_time: z.string().nullable().optional(),
			api_id: z.string(),
			call_uuid: z.string().nullable().optional(),
			conference_name: z.string().nullable().optional(),
			recording_duration_ms: z.string().nullable().optional(),
			recording_end_ms: z.string().nullable().optional(),
			recording_format: z.string().nullable().optional(),
			recording_id: z.string().nullable().optional(),
			recording_start_ms: z.string().nullable().optional(),
			recording_type: z.string().nullable().optional(),
			recording_url: z.string().nullable().optional(),
			resource_uri: z.string().nullable().optional(),
		}),
		'Retrieve a Recording',
		'read',
	),
	'recordings.list': operation(
		'recordings.list',
		'GET',
		'/v1/Account/{auth_id}/Recording/',
		z.strictObject({
			from_number: z.string().optional(),
			subaccount: z.string().optional(),
			add_time: z.string().optional(),
			mpc_uuid: z.string().optional(),
			conference_uuid: z.string().optional(),
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					next: z.string().nullable().optional(),
					offset: z.number().nullable().optional(),
					previous: z.json().nullable().optional(),
					total_count: z.number().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			objects: z
				.array(
					z
						.object({
							add_time: z.string().nullable().optional(),
							call_uuid: z.string().nullable().optional(),
							conference_name: z.string().nullable().optional(),
							recording_duration_ms: z.string().nullable().optional(),
							recording_format: z.string().nullable().optional(),
							recording_id: z.string().nullable().optional(),
							recording_type: z.string().nullable().optional(),
							recording_url: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable(),
		}),
		'List All Recordings',
		'read',
	),
	'requests.delete': operation(
		'requests.delete',
		'DELETE',
		'/v1/Account/{auth_id}/Request/{request_uuid}/',
		z.strictObject({
			request_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Cancel a Request',
		'destructive',
		204,
	),
	'streams.create': operation(
		'streams.create',
		'POST',
		'/v1/Account/{auth_id}/Call/{call_uuid}/Stream/',
		z.strictObject({
			call_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				service_url: z.string(),
				bidirectional: z.boolean().optional(),
				audio_track: z.string().optional(),
				stream_timeout: z.int().optional(),
				content_type: z.string().optional(),
				status_callback_url: z.string().optional(),
				status_callback_method: z.string().optional(),
				extra_headers: z.string().optional(),
				noise_cancellation: z.string().optional(),
				noise_cancellation_level: z.int().optional(),
			}),
		}),
		z.object({
			api_id: z.string(),
			message: z.string().optional(),
			stream_id: z.string().optional(),
		}),
		'Start an Audio Stream',
		'destructive',
	),
	'streams.delete': operation(
		'streams.delete',
		'DELETE',
		'/v1/Account/{auth_id}/Call/{call_uuid}/Stream/{stream_id}/',
		z.strictObject({
			call_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			stream_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Stop a Specific Audio Stream',
		'destructive',
		204,
	),
	'streams.get': operation(
		'streams.get',
		'GET',
		'/v1/Account/{auth_id}/Call/{call_uuid}/Stream/{stream_id}/',
		z.strictObject({
			call_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			stream_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				stream_id: z.string().nullable().optional(),
				call_uuid: z.string().nullable().optional(),
				service_url: z.string().nullable().optional(),
				bidirectional: z.boolean().nullable().optional(),
				audio_track: z.string().nullable().optional(),
				content_type: z.string().nullable().optional(),
				start_time: z.string().nullable().optional(),
				end_time: z.string().nullable().optional(),
				bill_duration: z
					.number()
					.refine(Number.isInteger)
					.nullable()
					.optional(),
				billed_amount: z.string().nullable().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Retrieve an Audio Stream',
		'read',
	),
	'streams.list': operation(
		'streams.list',
		'GET',
		'/v1/Account/{auth_id}/Call/{call_uuid}/Stream/',
		z.strictObject({
			call_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					offset: z.number().nullable().optional(),
					total_count: z.number().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			objects: z
				.array(
					z
						.object({
							stream_id: z.string().nullable().optional(),
							call_uuid: z.string().nullable().optional(),
							service_url: z.string().nullable().optional(),
							audio_track: z.string().nullable().optional(),
							bidirectional: z.boolean().nullable().optional(),
							start_time: z.string().nullable().optional(),
							end_time: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable(),
		}),
		'List All Audio Streams',
		'read',
	),
	'subaccounts.delete': operation(
		'subaccounts.delete',
		'DELETE',
		'/v1/Account/{auth_id}/Subaccount/{subauth_id}/',
		z.strictObject({
			subauth_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a Subaccount',
		'destructive',
		204,
	),
	'subaccounts.get': operation(
		'subaccounts.get',
		'GET',
		'/v1/Account/{auth_id}/Subaccount/{subauth_id}/',
		z.strictObject({
			subauth_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			account: z.string().nullable().optional(),
			api_id: z.string(),
			auth_id: z.string().nullable().optional(),
			created: z.string().nullable().optional(),
			enabled: z.boolean().nullable().optional(),
			modified: z.json().nullable().optional(),
			name: z.string().nullable().optional(),
			resource_uri: z.string().nullable().optional(),
		}),
		'Retrieve a Subaccount',
		'read',
	),
	'subaccounts.list': operation(
		'subaccounts.list',
		'GET',
		'/v1/Account/{auth_id}/Subaccount/',
		z.strictObject({
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					next: z.json().nullable().optional(),
					offset: z.number().nullable().optional(),
					previous: z.json().nullable().optional(),
					total_count: z.number().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			objects: z
				.array(
					z
						.object({
							account: z.string().nullable().optional(),
							auth_id: z.string().nullable().optional(),
							created: z.string().nullable().optional(),
							enabled: z.boolean().nullable().optional(),
							modified: z.json().nullable().optional(),
							name: z.string().nullable().optional(),
							resource_uri: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable(),
		}),
		'List All Subaccounts',
		'read',
	),
	'subaccounts.update': operation(
		'subaccounts.update',
		'POST',
		'/v1/Account/{auth_id}/Subaccount/{subauth_id}/',
		z.strictObject({
			subauth_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				name: z.string(),
				enabled: z.boolean().optional(),
			}),
		}),
		z.object({ message: z.string().nullable().optional(), api_id: z.string() }),
		'Update a Subaccount',
		'write',
	),
	'tollFree.create': operation(
		'tollFree.create',
		'POST',
		'/v1/Account/{auth_id}/TollfreeVerification/',
		z.strictObject({
			body: z.strictObject({
				profile_uuid: z.string(),
				number: z.string(),
				usecase: z.string(),
				usecase_summary: z.string(),
				message_sample: z.string(),
				optin_image_url: z.string(),
				optin_type: z.string(),
				volume: z.string(),
				additional_information: z.string().optional(),
				terms_and_conditions_link: z.string(),
				privacy_policy_link: z.string(),
				optin_message: z.string().optional(),
				help_message: z.string().optional(),
				extra_data: z.string().optional(),
				callback_url: z.string().optional(),
				callback_method: z.string().optional(),
			}),
		}),
		z.object({
			api_id: z.string(),
			message: z.string().nullable().optional(),
			uuid: z.string().nullable().optional(),
		}),
		'Create a Verification Request',
		'destructive',
	),
	'tollFree.delete': operation(
		'tollFree.delete',
		'DELETE',
		'/v1/Account/{auth_id}/TollfreeVerification/{uuid}/',
		z.strictObject({
			uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a Verification Request',
		'destructive',
		204,
	),
	'tollFree.get': operation(
		'tollFree.get',
		'GET',
		'/v1/Account/{auth_id}/TollfreeVerification/{uuid}/',
		z.strictObject({
			uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string(),
			uuid: z.string().nullable().optional(),
			profile_uuid: z.string().nullable().optional(),
			number: z.string().nullable().optional(),
			usecase: z.string().nullable().optional(),
			usecase_summary: z.string().nullable().optional(),
			message_sample: z.string().nullable().optional(),
			optin_image_url: z.string().nullable().optional(),
			optin_type: z.string().nullable().optional(),
			volume: z.string().nullable().optional(),
			additional_information: z.string().nullable().optional(),
			terms_and_conditions_link: z.string().nullable().optional(),
			privacy_policy_link: z.string().nullable().optional(),
			optin_message: z.string().nullable().optional(),
			help_message: z.string().nullable().optional(),
			callback_url: z.string().nullable().optional(),
			callback_method: z.string().nullable().optional(),
			status: z.string().nullable().optional(),
			created: z.string().nullable().optional(),
			last_modified: z.string().nullable().optional(),
		}),
		'Retrieve a Verification Request',
		'read',
	),
	'tollFree.list': operation(
		'tollFree.list',
		'GET',
		'/v1/Account/{auth_id}/TollfreeVerification/',
		z.strictObject({
			number: z.string().optional(),
			status: z.string().optional(),
			profile_uuid: z.string().optional(),
			usecase: z.string().optional(),
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					next: z.json().nullable().optional(),
					offset: z.number().nullable().optional(),
					previous: z.json().nullable().optional(),
					total_count: z.number().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			objects: z
				.array(
					z
						.object({
							uuid: z.string().nullable().optional(),
							profile_uuid: z.string().nullable().optional(),
							number: z.string().nullable().optional(),
							usecase: z.string().nullable().optional(),
							usecase_summary: z.string().nullable().optional(),
							message_sample: z.string().nullable().optional(),
							optin_image_url: z.string().nullable().optional(),
							optin_type: z.string().nullable().optional(),
							volume: z.string().nullable().optional(),
							additional_information: z.string().nullable().optional(),
							terms_and_conditions_link: z.string().nullable().optional(),
							privacy_policy_link: z.string().nullable().optional(),
							optin_message: z.string().nullable().optional(),
							help_message: z.string().nullable().optional(),
							callback_url: z.string().nullable().optional(),
							callback_method: z.string().nullable().optional(),
							error_message: z.string().nullable().optional(),
							extra_data: z.string().nullable().optional(),
							status: z.string().nullable().optional(),
							created: z.string().nullable().optional(),
							last_modified: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable(),
		}),
		'List All Verification Requests',
		'read',
	),
	'tollFree.update': operation(
		'tollFree.update',
		'POST',
		'/v1/Account/{auth_id}/TollfreeVerification/{uuid}/',
		z.strictObject({
			uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				profile_uuid: z.string().optional(),
				usecase: z.string().optional(),
				usecase_summary: z.string().optional(),
				message_sample: z.string().optional(),
				optin_image_url: z.string().optional(),
				optin_type: z.string().optional(),
				volume: z.string().optional(),
				additional_information: z.string().optional(),
				terms_and_conditions_link: z.string().optional(),
				privacy_policy_link: z.string().optional(),
				optin_message: z.string().optional(),
				help_message: z.string().optional(),
				extra_data: z.string().optional(),
				callback_url: z.string().optional(),
				callback_method: z.string().optional(),
			}),
		}),
		z.object({ api_id: z.string(), message: z.string().nullable().optional() }),
		'Update a Verification Request',
		'destructive',
	),
	'trunkCalls.get': operation(
		'trunkCalls.get',
		'GET',
		'/v1/Account/{auth_id}/Zentrunk/Call/{call_uuid}/',
		z.strictObject({
			call_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({
				call_uuid: z.string().nullable().optional(),
				from_number: z.string().nullable().optional(),
				to_number: z.string().nullable().optional(),
				call_direction: z.string().nullable().optional(),
				call_duration: z
					.number()
					.refine(Number.isInteger)
					.nullable()
					.optional(),
				bill_duration: z
					.number()
					.refine(Number.isInteger)
					.nullable()
					.optional(),
				billed_duration: z
					.number()
					.refine(Number.isInteger)
					.nullable()
					.optional(),
				initiation_time: z.string().nullable().optional(),
				answer_time: z.string().nullable().optional(),
				end_time: z.string().nullable().optional(),
				hangup_cause_name: z.string().nullable().optional(),
				hangup_cause_code: z
					.number()
					.refine(Number.isInteger)
					.nullable()
					.optional(),
				hangup_source: z.string().nullable().optional(),
				total_rate: z.string().nullable().optional(),
				total_amount: z.string().nullable().optional(),
				trunk_domain: z.string().nullable().optional(),
				from_country: z.string().nullable().optional(),
				to_country: z.string().nullable().optional(),
				transport_protocol: z.string().nullable().optional(),
				srtp: z.boolean().nullable().optional(),
				secure_trunking: z.boolean().nullable().optional(),
				secure_trunking_rate: z.string().nullable().optional(),
				stir_verification: z.string().nullable().optional(),
				attestation_indicator: z.string().nullable().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Retrieve a Call',
		'read',
	),
	'trunkCalls.insights': operation(
		'trunkCalls.insights',
		'GET',
		'/v1/Account/{auth_id}/Zentrunk/Call/{call_uuid}/Insights/',
		z.strictObject({
			call_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string(),
			call_uuid: z.string().nullable().optional(),
			from: z
				.object({
					carrier: z.string().nullable().optional(),
					number: z.string().nullable().optional(),
					region: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			to: z
				.object({
					carrier: z.string().nullable().optional(),
					number: z.string().nullable().optional(),
					region: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			hangup_cause: z.string().nullable().optional(),
			hangup_source: z.string().nullable().optional(),
			rtt: z.string().nullable().optional(),
			jitter: z.string().nullable().optional(),
			packet_loss: z.string().nullable().optional(),
			post_dial_delay: z.number().nullable().optional(),
			plivo_quality_score: z.string().nullable().optional(),
		}),
		'Retrieve Call Insights',
		'read',
	),
	'trunkCalls.list': operation(
		'trunkCalls.list',
		'GET',
		'/v1/Account/{auth_id}/Zentrunk/Call/',
		z.strictObject({
			from_number: z.string().optional(),
			to_number: z.string().optional(),
			call_direction: z.string().optional(),
			hangup_cause_code: z.int().optional(),
			hangup_source: z.string().optional(),
			stir_verification: z.string().optional(),
			bill_duration: z.int().optional(),
			end_time: z.string().optional(),
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					limit: z.number().nullable().optional(),
					offset: z.number().nullable().optional(),
					total_count: z.number().nullable().optional(),
					previous: z.json().nullable().optional(),
					next: z.json().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			objects: z
				.array(
					z
						.object({
							call_uuid: z.string().nullable().optional(),
							from_number: z.string().nullable().optional(),
							to_number: z.string().nullable().optional(),
							call_direction: z.string().nullable().optional(),
							call_duration: z.number().nullable().optional(),
							bill_duration: z.number().nullable().optional(),
							stir_verification: z.string().nullable().optional(),
							attestation_indicator: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable(),
		}),
		'List All Calls',
		'read',
	),
	'verification.create': operation(
		'verification.create',
		'POST',
		'/v1/Account/{auth_id}/Verify/Session/',
		z.strictObject({
			body: z.strictObject({
				recipient: z.string(),
				app_uuid: z.string().optional(),
				channel: z.string().optional(),
				url: z.string().optional(),
				method: z.string().optional(),
				locale: z.string().optional(),
				brand_name: z.string().optional(),
				app_hash: z.string().optional(),
				code_length: z.int().optional(),
			}),
		}),
		z.object({
			api_id: z.string(),
			message: z.string().nullable().optional(),
			session_uuid: z.string().nullable().optional(),
		}),
		'Create a Session',
		'destructive',
	),
	'verification.get': operation(
		'verification.get',
		'GET',
		'/v1/Account/{auth_id}/Verify/Session/{session_uuid}/',
		z.strictObject({
			session_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			api_id: z.string(),
			session_uuid: z.string().nullable().optional(),
			app_uuid: z.string().nullable().optional(),
			recipient: z.string().nullable().optional(),
			channel: z.string().nullable().optional(),
			status: z.string().nullable().optional(),
			count: z.number().nullable().optional(),
			attempt_details: z
				.array(
					z
						.object({
							channel: z.string().nullable().optional(),
							attempt_uuid: z.string().nullable().optional(),
							status: z.string().nullable().optional(),
							time: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
			charges: z
				.object({
					total_charge: z.string().nullable().optional(),
					validation_charge: z.string().nullable().optional(),
					attempt_charges: z
						.array(
							z
								.object({
									attempt_uuid: z.string().nullable().optional(),
									channel: z.string().nullable().optional(),
									charge: z.string().nullable().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.nullable()
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			created_at: z.string().nullable().optional(),
			updated_at: z.string().nullable().optional(),
		}),
		'Retrieve a Session',
		'read',
	),
	'verification.list': operation(
		'verification.list',
		'GET',
		'/v1/Account/{auth_id}/Verify/Session/',
		z.strictObject({
			app_uuid: z.string().optional(),
			status: z.string().optional(),
			recipient: z.string().optional(),
			subaccount: z.string().optional(),
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
			session_time: z.string().optional(),
			brand_name: z.string().optional(),
			app_hash: z.string().optional(),
		}),
		z.object({
			api_id: z.string().optional(),
			meta: z
				.object({
					limit: z.number().refine(Number.isInteger).optional(),
					offset: z.number().refine(Number.isInteger).optional(),
					total_count: z.number().refine(Number.isInteger).optional(),
					next: z.string().nullable().optional(),
					previous: z.string().nullable().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
			objects: z.array(
				z
					.object({
						session_uuid: z.string().nullable().optional(),
						app_uuid: z.string().nullable().optional(),
						alias: z.string().nullable().optional(),
						recipient: z.string().nullable().optional(),
						destination_country_iso2: z.string().nullable().optional(),
						destination_network: z.string().nullable().optional(),
						requestor_ip: z.string().nullable().optional(),
						status: z.string().nullable().optional(),
						channel: z.string().nullable().optional(),
						locale: z.string().nullable().optional(),
						otp_attempts: z.record(z.string(), z.json()).nullable().optional(),
						charge: z.record(z.string(), z.json()).nullable().optional(),
						created_at: z.string().nullable().optional(),
						updated_at: z.string().nullable().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
		}),
		'List All Sessions',
		'read',
	),
	'verification.validate': operation(
		'verification.validate',
		'POST',
		'/v1/Account/{auth_id}/Verify/Session/{session_uuid}/',
		z.strictObject({
			session_uuid: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ otp: z.string() }),
		}),
		z.object({ api_id: z.string(), message: z.string().nullable().optional() }),
		'Validate a Session',
		'destructive',
	),
};
export const plivoEndpoints = {
	account: {
		get: operations['account.get'].endpoint,
		update: operations['account.update'].endpoint,
	},
	applications: {
		create: operations['applications.create'].endpoint,
		delete: operations['applications.delete'].endpoint,
		get: operations['applications.get'].endpoint,
		list: operations['applications.list'].endpoint,
		update: operations['applications.update'].endpoint,
	},
	brands: {
		authplus: operations['brands.authplus'].endpoint,
		create: operations['brands.create'].endpoint,
		delete: operations['brands.delete'].endpoint,
		get: operations['brands.get'].endpoint,
		list: operations['brands.list'].endpoint,
		usecases: operations['brands.usecases'].endpoint,
	},
	calls: {
		create: operations['calls.create'].endpoint,
		delete: operations['calls.delete'].endpoint,
		dtmf: operations['calls.dtmf'].endpoint,
		get: operations['calls.get'].endpoint,
		getLive: operations['calls.getLive'].endpoint,
		list: operations['calls.list'].endpoint,
		listLive: operations['calls.listLive'].endpoint,
		listQueued: operations['calls.listQueued'].endpoint,
		transfer: operations['calls.transfer'].endpoint,
	},
	campaignNumbers: {
		create: operations['campaignNumbers.create'].endpoint,
		delete: operations['campaignNumbers.delete'].endpoint,
		get: operations['campaignNumbers.get'].endpoint,
		list: operations['campaignNumbers.list'].endpoint,
	},
	campaigns: {
		create: operations['campaigns.create'].endpoint,
		delete: operations['campaigns.delete'].endpoint,
		get: operations['campaigns.get'].endpoint,
		import: operations['campaigns.import'].endpoint,
		list: operations['campaigns.list'].endpoint,
		update: operations['campaigns.update'].endpoint,
	},
	compliance: {
		create: operations['compliance.create'].endpoint,
		delete: operations['compliance.delete'].endpoint,
		get: operations['compliance.get'].endpoint,
		link: operations['compliance.link'].endpoint,
		list: operations['compliance.list'].endpoint,
		requirements: operations['compliance.requirements'].endpoint,
		update: operations['compliance.update'].endpoint,
	},
	conferences: {
		delete: operations['conferences.delete'].endpoint,
		deleteAll: operations['conferences.deleteAll'].endpoint,
		get: operations['conferences.get'].endpoint,
		kick: operations['conferences.kick'].endpoint,
		list: operations['conferences.list'].endpoint,
	},
	endpoints: {
		create: operations['endpoints.create'].endpoint,
		delete: operations['endpoints.delete'].endpoint,
		get: operations['endpoints.get'].endpoint,
		list: operations['endpoints.list'].endpoint,
		update: operations['endpoints.update'].endpoint,
	},
	inventory: {
		buy: operations['inventory.buy'].endpoint,
		list: operations['inventory.list'].endpoint,
	},
	masking: {
		create: operations['masking.create'].endpoint,
		get: operations['masking.get'].endpoint,
		list: operations['masking.list'].endpoint,
		update: operations['masking.update'].endpoint,
	},
	messages: {
		get: operations['messages.get'].endpoint,
		list: operations['messages.list'].endpoint,
		media: operations['messages.media'].endpoint,
		send: operations['messages.send'].endpoint,
	},
	multiparty: {
		delete: operations['multiparty.delete'].endpoint,
		get: operations['multiparty.get'].endpoint,
		list: operations['multiparty.list'].endpoint,
		update: operations['multiparty.update'].endpoint,
	},
	numberPool: {
		addANumber: operations['numberPool.addANumber'].endpoint,
		addATollFreeNumber: operations['numberPool.addATollFreeNumber'].endpoint,
		listAllNumbers: operations['numberPool.listAllNumbers'].endpoint,
		listAllShortcodes: operations['numberPool.listAllShortcodes'].endpoint,
		listAllTollFreeNumbers:
			operations['numberPool.listAllTollFreeNumbers'].endpoint,
		removeANumber: operations['numberPool.removeANumber'].endpoint,
		removeAShortcode: operations['numberPool.removeAShortcode'].endpoint,
		removeATollFreeNumber:
			operations['numberPool.removeATollFreeNumber'].endpoint,
		retrieveANumber: operations['numberPool.retrieveANumber'].endpoint,
		retrieveAShortcode: operations['numberPool.retrieveAShortcode'].endpoint,
		retrieveATollFreeNumber:
			operations['numberPool.retrieveATollFreeNumber'].endpoint,
	},
	numbers: {
		delete: operations['numbers.delete'].endpoint,
		get: operations['numbers.get'].endpoint,
		list: operations['numbers.list'].endpoint,
		update: operations['numbers.update'].endpoint,
	},
	participants: {
		delete: operations['participants.delete'].endpoint,
		get: operations['participants.get'].endpoint,
		list: operations['participants.list'].endpoint,
		update: operations['participants.update'].endpoint,
	},
	powerpacks: {
		create: operations['powerpacks.create'].endpoint,
		delete: operations['powerpacks.delete'].endpoint,
		get: operations['powerpacks.get'].endpoint,
		list: operations['powerpacks.list'].endpoint,
		update: operations['powerpacks.update'].endpoint,
	},
	recordings: {
		delete: operations['recordings.delete'].endpoint,
		get: operations['recordings.get'].endpoint,
		list: operations['recordings.list'].endpoint,
	},
	requests: { delete: operations['requests.delete'].endpoint },
	streams: {
		create: operations['streams.create'].endpoint,
		delete: operations['streams.delete'].endpoint,
		get: operations['streams.get'].endpoint,
		list: operations['streams.list'].endpoint,
	},
	subaccounts: {
		delete: operations['subaccounts.delete'].endpoint,
		get: operations['subaccounts.get'].endpoint,
		list: operations['subaccounts.list'].endpoint,
		update: operations['subaccounts.update'].endpoint,
	},
	tollFree: {
		create: operations['tollFree.create'].endpoint,
		delete: operations['tollFree.delete'].endpoint,
		get: operations['tollFree.get'].endpoint,
		list: operations['tollFree.list'].endpoint,
		update: operations['tollFree.update'].endpoint,
	},
	trunkCalls: {
		get: operations['trunkCalls.get'].endpoint,
		insights: operations['trunkCalls.insights'].endpoint,
		list: operations['trunkCalls.list'].endpoint,
	},
	verification: {
		create: operations['verification.create'].endpoint,
		get: operations['verification.get'].endpoint,
		list: operations['verification.list'].endpoint,
		validate: operations['verification.validate'].endpoint,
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
export const plivoEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const plivoEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const plivoEndpointInputSchemas = project('input');
export const plivoEndpointOutputSchemas = project('output');
