import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { SevenIoContext } from '../index';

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
		SevenIoContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success)
			throw new Error(
				'Invalid SevenIo ' +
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
		if (!result.success) throw new Error('Invalid SevenIo ' + id + ' response');
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const outputContact = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		avatar: z.string().optional(),
		validation: z
			.object({
				state: z.string().optional(),
				timestamp: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		initials: z
			.object({ initials: z.string().optional(), color: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		properties: z
			.object({
				firstname: z.string().optional(),
				lastname: z.string().optional(),
				mobile_number: z.number().refine(Number.isInteger).optional(),
				home_number: z.string().optional(),
				email: z.string().optional(),
				address: z.string().optional(),
				postal_code: z.string().optional(),
				city: z.string().optional(),
				birthday: z.string().optional(),
				notes: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		groups: z.array(z.number().refine(Number.isInteger)).optional(),
		created: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputPagingMetadata = z
	.object({
		offset: z.number().refine(Number.isInteger).optional(),
		count: z.number().refine(Number.isInteger).optional(),
		total: z.number().refine(Number.isInteger).optional(),
		limit: z.number().refine(Number.isInteger).optional(),
		has_more: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputGroup = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		members_count: z.number().refine(Number.isInteger).optional(),
		has_more: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputJournalBase = z
	.object({
		to: z.string().optional(),
		from: z.string().optional(),
		text: z.string().optional(),
		timestamp: z.string().optional(),
		price: z.string().optional(),
		id: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputNumberFormat = z
	.object({
		success: z.boolean().optional(),
		international: z.string().optional(),
		international_formatted: z.string().optional(),
		national: z.string().optional(),
		country_iso: z.string().optional(),
		country_name: z.string().optional(),
		country_code: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputCarrier = z
	.object({
		network_code: z.string().optional(),
		name: z.string().optional(),
		country: z.string().optional(),
		network_type: z
			.enum([
				'fixed_line',
				'fixed_line_or_mobile',
				'mobile',
				'pager',
				'personal_number',
				'premium_rate',
				'shared_cost',
				'toll_free',
				'uan',
				'unknown',
				'voicemail',
				'voip',
			])
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputRoaming = z
	.object({
		status: z.enum(['unknown', 'roaming', 'not_roaming']).optional(),
		roaming_country_code: z.string().optional(),
		roaming_network_code: z.string().optional(),
		roaming_network_name: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMNP = z
	.object({
		country: z.string().optional(),
		number: z.string().optional(),
		national_format: z.string().optional(),
		international_formatted: z.string().optional(),
		network: z.string().optional(),
		mccmnc: z.string().optional(),
		isPorted: z.boolean().optional(),
		network_type: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputActiveNumber = z
	.object({
		country: z.string().optional(),
		number: z.string().optional(),
		friendly_name: z.string().optional(),
		billing: z
			.object({
				fees: z
					.object({
						setup: z.number().optional(),
						basic_charge: z.number().optional(),
						sms_mo: z.number().refine(Number.isInteger).optional(),
						voice_mo: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				payment_interval: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		features: z
			.object({
				sms: z.boolean().optional(),
				a2p_sms: z.boolean().optional(),
				voice: z.boolean().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		forward_sms_mo: z
			.object({
				sms: z
					.object({
						number: z.string().optional(),
						enabled: z.boolean().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				email: z
					.object({
						address: z.array(z.string()).optional(),
						enabled: z.boolean().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				slack: z
					.object({
						uri: z.string().optional(),
						enabled: z.boolean().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		expires: z.string().optional(),
		created: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputNumberReactivateResponse = z
	.object({
		success: z.boolean().optional(),
		error: z.string().nullable().optional(),
		invoice: z
			.object({
				id: z.string().optional(),
				status: z.string().optional(),
				amount_net: z.number().optional(),
				amount_gross: z.number().optional(),
				currency: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputRcsAgent = z
	.object({
		id: z.string().optional(),
		display_name: z.string().optional(),
		status: z
			.enum(['pending', 'test', 'launched', 'wait', 'approved', 'denied'])
			.optional(),
		logo_url: z.string().nullable().optional(),
		created: z.string().optional(),
		is_generic: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputSmsResponse = z.object({
	balance: z.number().optional(),
	debug: z.union([z.boolean(), z.string()]).optional(),
	messages: z
		.array(
			z
				.object({
					encoding: z.string().optional(),
					error: z.string().nullable().optional(),
					error_text: z.string().nullable().optional(),
					id: z
						.union([z.number().refine(Number.isInteger), z.string()])
						.nullable()
						.optional(),
					parts: z.number().refine(Number.isInteger).optional(),
					price: z.number().optional(),
					recipient: z.string().nullable().optional(),
					sender: z.string().nullable().optional(),
					success: z.boolean().optional(),
					text: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		)
		.optional(),
	sms_type: z.enum(['direct']).optional(),
	success: z.string(),
	total_price: z.number().optional(),
});
const outputSmsStatus = z.array(
	z
		.object({
			id: z.string().optional(),
			status: z
				.enum([
					'DELIVERED',
					'NOTDELIVERED',
					'BUFFERED',
					'TRANSMITTED',
					'ACCEPTED',
					'EXPIRED',
					'REJECTED',
					'FAILED',
					'UNKNOWN',
				])
				.optional(),
			status_time: z.string().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
);
const outputSubaccount = z
	.object({
		id: z.string().optional(),
		username: z.string().optional(),
		company: z.string().optional(),
		balance: z.string().optional(),
		total_usage: z.string().optional(),
		auto_topup: z
			.object({
				amount: z.string().optional(),
				threshold: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		contact: z
			.object({ email: z.string().optional(), name: z.string().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputWabaTemplateButton = z.strictObject({
	type: z.enum(['button']).optional(),
	sub_type: z.enum(['url']).optional(),
	parameters: z
		.array(
			z.strictObject({
				type: z.enum(['text']).optional(),
				text: z.string().optional(),
			}),
		)
		.optional(),
});
const inputWabaTemplateComponents = z.strictObject({
	header: z.array(z.string()).optional(),
	body: z.array(z.string()).optional(),
	buttons: z.array(inputWabaTemplateButton).optional(),
});
const inputWabaContact = z.strictObject({
	name: z.strictObject({
		first_name: z.string(),
		last_name: z.string().optional(),
	}),
	phones: z.array(
		z.strictObject({
			phone: z.string(),
			type: z.enum(['cell', 'main', 'iphone', 'home', 'work']).optional(),
		}),
	),
});
const inputWabaInteractiveButton = z.strictObject({
	id: z.string(),
	title: z.string(),
});
const inputWabaListSection = z.strictObject({
	title: z.string(),
	rows: z.array(
		z.strictObject({
			id: z.string(),
			title: z.string(),
			description: z.string().optional(),
		}),
	),
});
const inputWabaMessageRequest = z.strictObject({
	from: z.string(),
	to: z.string(),
	type: z
		.enum([
			'template',
			'text',
			'image',
			'video',
			'audio',
			'document',
			'sticker',
			'location',
			'contacts',
			'interactive',
		])
		.optional(),
	template: z.string().optional(),
	language: z.string().optional(),
	text: z.string().optional(),
	delay: z.string().optional(),
	label: z.string().max(100).optional(),
	foreign_id: z.string().max(64).optional(),
	ttl: z.int().optional(),
	performance_tracking: z.boolean().optional(),
	components: inputWabaTemplateComponents.optional(),
	url: z.string().optional(),
	caption: z.string().optional(),
	filename: z.string().optional(),
	latitude: z.number().optional(),
	longitude: z.number().optional(),
	name: z.string().optional(),
	address: z.string().optional(),
	contacts: z.array(inputWabaContact).optional(),
	interactive_type: z.enum(['button', 'list']).optional(),
	body: z.string().optional(),
	header: z.string().optional(),
	footer: z.string().optional(),
	buttons: z.array(inputWabaInteractiveButton).optional(),
	button_text: z.string().optional(),
	sections: z.array(inputWabaListSection).optional(),
});
const outputWabaMessage = z
	.object({
		id: z.string().optional(),
		sender: z.string().optional(),
		recipient: z.string().optional(),
		text: z.string().optional(),
		encoding: z.string().optional(),
		label: z.string().optional(),
		parts: z.number().refine(Number.isInteger).optional(),
		udh: z.string().optional(),
		is_binary: z.boolean().optional(),
		price: z.number().optional(),
		channel: z.enum(['WA']).optional(),
		success: z.boolean().optional(),
		error: z.string().optional(),
		error_text: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWabaMessageResponse = z
	.object({
		success: z.string().optional(),
		total_price: z.number().optional(),
		balance: z.number().optional(),
		debug: z.string().optional(),
		sms_type: z.enum(['WA']).optional(),
		messages: z.array(outputWabaMessage).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputWabaTemplate = z
	.object({
		id: z.string().nullable().optional(),
		name: z.string().nullable().optional(),
		language: z.string().nullable().optional(),
		status: z.string().nullable().optional(),
		category: z.string().nullable().optional(),
		rejected_reason: z.string().nullable().optional(),
		parameter_format: z.string().optional(),
		variables: z
			.object({
				header: z.array(z.string()).optional(),
				body: z.array(z.string()).optional(),
				buttons: z
					.array(
						z
							.object({
								index: z.number().refine(Number.isInteger).optional(),
								type: z.enum(['URL', 'COPY_CODE']).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
					)
					.optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		components: z.array(z.record(z.string(), z.json())).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputWabaEventRequest = z.strictObject({
	from: z.string().optional(),
	to: z.string().optional(),
	event: z.enum(['read', 'is_typing', 'reaction']),
	msg_id: z.string().optional(),
	message_id: z.string().optional(),
	emoji: z.string().optional(),
});
const operations = {
	'account.balance': operation(
		'account.balance',
		'GET',
		'/balance',
		z.strictObject({}),
		z.object({ amount: z.number(), currency: z.string().optional() }),
		'Get Balance',
		'read',
	),
	'account.pricing': operation(
		'account.pricing',
		'GET',
		'/pricing',
		z.strictObject({ country: z.string().optional() }),
		z
			.object({
				countCountries: z.number().refine(Number.isInteger).optional(),
				countNetworks: z.number().refine(Number.isInteger).optional(),
				countries: z
					.array(
						z
							.object({
								countryCode: z.string().optional(),
								countryName: z.string().optional(),
								countryPrefix: z.string().optional(),
								networks: z
									.array(
										z
											.object({
												comment: z.string().optional(),
												features: z.array(z.string()).optional(),
												networkName: z.string().optional(),
												mcc: z.string().optional(),
												mncs: z.array(z.string()).optional(),
												price: z.number().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
					)
					.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get Pricing',
		'read',
	),
	'account.status': operation(
		'account.status',
		'GET',
		'/status',
		z.strictObject({ msg_id: z.string() }),
		z.array(outputSmsStatus),
		'Get SMS Status',
		'read',
	),
	'analytics.byCountry': operation(
		'analytics.byCountry',
		'GET',
		'/analytics/country',
		z.strictObject({
			end: z.string().optional(),
			label: z.string().optional(),
			start: z.string().optional(),
			subaccounts: z.string().optional(),
		}),
		z.array(
			z
				.object({
					sms: z.number().refine(Number.isInteger).optional(),
					rcs: z.number().refine(Number.isInteger).optional(),
					voice: z.number().refine(Number.isInteger).optional(),
					hlr: z.number().refine(Number.isInteger).optional(),
					mnp: z.number().refine(Number.isInteger).optional(),
					inbound: z.number().refine(Number.isInteger).optional(),
					usage_eur: z.number().optional(),
					country: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		),
		'Get Analytics By Country',
		'read',
	),
	'analytics.byDate': operation(
		'analytics.byDate',
		'GET',
		'/analytics/date',
		z.strictObject({
			end: z.string().optional(),
			label: z.string().optional(),
			start: z.string().optional(),
			subaccounts: z.string().optional(),
		}),
		z.array(
			z
				.object({
					sms: z.number().refine(Number.isInteger).optional(),
					rcs: z.number().refine(Number.isInteger).optional(),
					voice: z.number().refine(Number.isInteger).optional(),
					hlr: z.number().refine(Number.isInteger).optional(),
					mnp: z.number().refine(Number.isInteger).optional(),
					inbound: z.number().refine(Number.isInteger).optional(),
					usage_eur: z.number().optional(),
					date: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		),
		'Get Analytics By Date',
		'read',
	),
	'analytics.byLabel': operation(
		'analytics.byLabel',
		'GET',
		'/analytics/label',
		z.strictObject({
			end: z.string().optional(),
			label: z.string().optional(),
			start: z.string().optional(),
			subaccounts: z.string().optional(),
		}),
		z.array(
			z
				.object({
					sms: z.number().refine(Number.isInteger).optional(),
					rcs: z.number().refine(Number.isInteger).optional(),
					voice: z.number().refine(Number.isInteger).optional(),
					hlr: z.number().refine(Number.isInteger).optional(),
					mnp: z.number().refine(Number.isInteger).optional(),
					inbound: z.number().refine(Number.isInteger).optional(),
					usage_eur: z.number().optional(),
					label: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		),
		'Get Analytics By Label',
		'read',
	),
	'analytics.bySubaccount': operation(
		'analytics.bySubaccount',
		'GET',
		'/analytics/subaccount',
		z.strictObject({
			end: z.string().optional(),
			label: z.string().optional(),
			start: z.string().optional(),
			subaccounts: z.string().optional(),
		}),
		z.array(
			z
				.object({
					sms: z.number().refine(Number.isInteger).optional(),
					rcs: z.number().refine(Number.isInteger).optional(),
					voice: z.number().refine(Number.isInteger).optional(),
					hlr: z.number().refine(Number.isInteger).optional(),
					mnp: z.number().refine(Number.isInteger).optional(),
					inbound: z.number().refine(Number.isInteger).optional(),
					usage_eur: z.number().optional(),
					account: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		),
		'Get Analytics By Label',
		'read',
	),
	'contacts.create': operation(
		'contacts.create',
		'POST',
		'/contacts',
		z.strictObject({
			body: z.strictObject({
				address: z.string().optional(),
				avatar: z.string().optional(),
				birthday: z.string().optional(),
				city: z.string().optional(),
				email: z.string().optional(),
				firstname: z.string().optional(),
				home_number: z.string().optional(),
				lastname: z.string().optional(),
				mobile_number: z.string().optional(),
				notes: z.string().optional(),
				postal_code: z.string().optional(),
			}),
		}),
		outputContact,
		'Create Contact',
		'write',
	),
	'contacts.delete': operation(
		'contacts.delete',
		'DELETE',
		'/contacts/{id}',
		z.strictObject({
			id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({ error: z.string().optional(), success: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Delete Contact',
		'destructive',
	),
	'contacts.get': operation(
		'contacts.get',
		'GET',
		'/contacts/{id}',
		z.strictObject({
			id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputContact,
		'Get Contact',
		'read',
	),
	'contacts.list': operation(
		'contacts.list',
		'GET',
		'/contacts',
		z.strictObject({
			order_by: z.string().optional(),
			order_direction: z.string().optional(),
			search: z.string().optional(),
			limit: z.int().min(30).optional(),
			offset: z.int().min(0).optional(),
			group_id: z.int().min(0).optional(),
		}),
		z
			.object({
				data: z.array(outputContact).optional(),
				pagingMetadata: outputPagingMetadata.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'List Contacts',
		'read',
	),
	'contacts.update': operation(
		'contacts.update',
		'PATCH',
		'/contacts/{id}',
		z.strictObject({
			id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				address: z.string().optional(),
				avatar: z.string().optional(),
				birthday: z.string().optional(),
				city: z.string().optional(),
				email: z.string().optional(),
				firstname: z.string().optional(),
				home_number: z.string().optional(),
				lastname: z.string().optional(),
				mobile_number: z.string().optional(),
				notes: z.string().optional(),
				postal_code: z.string().optional(),
			}),
		}),
		outputContact,
		'Update Contact',
		'write',
	),
	'groups.create': operation(
		'groups.create',
		'POST',
		'/groups',
		z.strictObject({ body: z.strictObject({ name: z.string() }) }),
		outputGroup,
		'Create Group',
		'write',
	),
	'groups.delete': operation(
		'groups.delete',
		'DELETE',
		'/groups/{id}',
		z.strictObject({
			id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ delete_contacts: z.string().optional() }),
		}),
		z
			.object({ success: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Delete Group',
		'destructive',
	),
	'groups.get': operation(
		'groups.get',
		'GET',
		'/groups/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputGroup,
		'Get Group',
		'read',
	),
	'groups.list': operation(
		'groups.list',
		'GET',
		'/groups',
		z.strictObject({}),
		z
			.object({
				data: z.array(outputGroup).optional(),
				pagingMetadata: outputPagingMetadata.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'List Groups',
		'read',
	),
	'groups.update': operation(
		'groups.update',
		'PATCH',
		'/groups/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ name: z.string() }),
		}),
		outputGroup,
		'Update Group',
		'write',
	),
	'hooks.create': operation(
		'hooks.create',
		'POST',
		'/hooks',
		z.strictObject({
			body: z.strictObject({
				target_url: z.string(),
				headers: z.string().optional(),
				event_type: z.enum([
					'all',
					'rcs',
					'sms_mo',
					'dlr',
					'voice_call',
					'voice_status',
					'voice_dtmf',
					'tracking',
				]),
				event_filter: z.string().optional(),
				request_method: z.enum(['GET', 'JSON', 'POST']).optional(),
			}),
		}),
		z
			.object({
				code: z.string().optional(),
				error_message: z.string().optional(),
				id: z.number().refine(Number.isInteger).optional(),
				success: z.boolean().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Create Hook',
		'write',
	),
	'hooks.delete': operation(
		'hooks.delete',
		'DELETE',
		'/hooks',
		z.strictObject({ body: z.strictObject({ id: z.int() }) }),
		z
			.object({
				code: z.string().optional(),
				error_message: z.string().optional(),
				id: z.number().refine(Number.isInteger).optional(),
				success: z.boolean().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Delete Hook',
		'destructive',
	),
	'hooks.list': operation(
		'hooks.list',
		'GET',
		'/hooks',
		z.strictObject({}),
		z
			.object({
				data: z
					.array(
						z
							.object({
								hooks: z
									.object({
										id: z.string().optional(),
										event_type: z
											.enum([
												'all',
												'rcs',
												'sms_mo',
												'dlr',
												'voice_call',
												'voice_status',
												'voice_dtmf',
												'tracking',
											])
											.optional(),
										event_filter: z.string().optional(),
										request_method: z.enum(['GET', 'JSON', 'POST']).optional(),
										enabled: z.boolean().optional(),
										created: z.string().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
								success: z.boolean().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
					)
					.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'List Hooks',
		'read',
	),
	'journal.inbound': operation(
		'journal.inbound',
		'GET',
		'/journal/inbound',
		z.strictObject({
			id: z.int().optional(),
			date_from: z.string().optional(),
			date_to: z.string().optional(),
			to: z.string().optional(),
			state: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			offset: z.int().optional(),
		}),
		z.array(outputJournalBase),
		'Get inbound messages',
		'read',
	),
	'journal.outbound': operation(
		'journal.outbound',
		'GET',
		'/journal/outbound',
		z.strictObject({
			id: z.int().optional(),
			date_from: z.string().optional(),
			date_to: z.string().optional(),
			to: z.string().optional(),
			state: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			offset: z.int().optional(),
		}),
		z.array(
			z
				.object({
					channel: z.string().optional(),
					dlr: z.string().optional(),
					dlr_timestamp: z.string().optional(),
					mccmnc: z.string().optional(),
					latency: z.string().optional(),
					type: z.string().optional(),
					connection: z.string().optional(),
					label: z.string().optional(),
					foreign_id: z.string().optional(),
					to: z.string().optional(),
					from: z.string().optional(),
					text: z.string().optional(),
					timestamp: z.string().optional(),
					price: z.string().optional(),
					id: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		),
		'Get outbound messages',
		'read',
	),
	'journal.replies': operation(
		'journal.replies',
		'GET',
		'/journal/replies',
		z.strictObject({
			id: z.int().optional(),
			date_from: z.string().optional(),
			date_to: z.string().optional(),
			to: z.string().optional(),
			state: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			offset: z.int().optional(),
		}),
		z.array(outputJournalBase),
		'Get message replies',
		'read',
	),
	'journal.voice': operation(
		'journal.voice',
		'GET',
		'/journal/voice',
		z.strictObject({
			id: z.int().optional(),
			date_from: z.string().optional(),
			date_to: z.string().optional(),
			to: z.string().optional(),
			state: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			offset: z.int().optional(),
		}),
		z.array(
			z
				.object({
					to: z.string().optional(),
					from: z.string().optional(),
					text: z.string().optional(),
					timestamp: z.string().optional(),
					price: z.string().optional(),
					id: z.string().optional(),
					xml: z.boolean().optional(),
					duration: z.string().optional(),
					status: z.string().optional(),
					error: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		),
		'Get voice journal',
		'read',
	),
	'lookup.cnam': operation(
		'lookup.cnam',
		'GET',
		'/lookup/cnam',
		z.strictObject({ number: z.string() }),
		z
			.object({
				code: z.number().optional(),
				success: z.enum(['true', 'false']).optional(),
				name: z.string().optional(),
				number: z.string().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Lookup Caller Name',
		'read',
	),
	'lookup.format': operation(
		'lookup.format',
		'GET',
		'/lookup/format',
		z.strictObject({ number: z.string() }),
		outputNumberFormat,
		'Lookup Format',
		'read',
	),
	'lookup.hlr': operation(
		'lookup.hlr',
		'GET',
		'/lookup/hlr',
		z.strictObject({ number: z.string() }),
		z
			.object({
				international_formatted: z.string().optional(),
				country_name: z.string().optional(),
				country_code: z.string().optional(),
				international_format_number: z.string().optional(),
				national_format_number: z.string().optional(),
				country_prefix: z.string().optional(),
				current_carrier: outputCarrier.optional(),
				original_carrier: outputCarrier.optional(),
				lookup_outcome: z.string().optional(),
				lookup_outcome_message: z.string().optional(),
				valid_number: z.string().optional(),
				reachable: z.string().optional(),
				roaming: outputRoaming.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Lookup HLR',
		'read',
	),
	'lookup.mnp': operation(
		'lookup.mnp',
		'GET',
		'/lookup/mnp',
		z.strictObject({ number: z.string() }),
		z
			.object({
				code: z.number().optional(),
				success: z.boolean().optional(),
				price: z.number().optional(),
				mnp: outputMNP.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Lookup MNP',
		'read',
	),
	'numbers.delete': operation(
		'numbers.delete',
		'DELETE',
		'/numbers/active/{number}',
		z.strictObject({
			number: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ delete_immediately: z.string().optional() }),
		}),
		z
			.object({ success: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Delete Number',
		'destructive',
	),
	'numbers.get': operation(
		'numbers.get',
		'GET',
		'/numbers/active/{number}',
		z.strictObject({
			number: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputActiveNumber,
		'Get Number',
		'read',
	),
	'numbers.listActive': operation(
		'numbers.listActive',
		'GET',
		'/numbers/active',
		z.strictObject({}),
		z
			.object({ activeNumbers: z.array(outputActiveNumber).optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'List Active Numbers',
		'read',
	),
	'numbers.listAvailable': operation(
		'numbers.listAvailable',
		'GET',
		'/numbers/available',
		z.strictObject({
			country: z.string().optional(),
			features_sms: z.boolean().optional(),
			features_a2p_sms: z.boolean().optional(),
			features_voice: z.boolean().optional(),
		}),
		z
			.object({
				availableNumbers: z
					.array(
						z
							.object({
								country: z.string().optional(),
								number: z.string().optional(),
								number_parsed: z.string().optional(),
								fees: z
									.object({
										monthly: z
											.object({
												basic_charge: z.number().optional(),
												setup: z.number().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											)
											.optional(),
										annually: z
											.object({
												basic_charge: z.number().optional(),
												setup: z.number().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											)
											.optional(),
										sms_mo: z.number().refine(Number.isInteger).optional(),
										voice_mo: z.number().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
								features: z
									.object({
										sms: z.boolean().optional(),
										a2p_sms: z.boolean().optional(),
										voice: z.boolean().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
					)
					.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get Available Numbers',
		'read',
	),
	'numbers.order': operation(
		'numbers.order',
		'POST',
		'/numbers/order',
		z.strictObject({
			body: z.strictObject({
				number: z.string(),
				payment_interval: z.enum(['annually', 'monthly']).optional(),
			}),
		}),
		z
			.object({ error: z.string().optional(), success: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Order Number',
		'destructive',
	),
	'numbers.reactivate': operation(
		'numbers.reactivate',
		'POST',
		'/numbers/reactivate',
		z.strictObject({ body: z.strictObject({ number: z.string() }) }),
		outputNumberReactivateResponse,
		'Reactivate Number',
		'destructive',
	),
	'numbers.update': operation(
		'numbers.update',
		'PATCH',
		'/numbers/active/{number}',
		z.strictObject({
			number: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				friendly_name: z.string().optional(),
				sms_forward: z.array(z.string()).optional(),
				email_forward: z.array(z.string()).optional(),
				slack_forward: z.array(z.string()).optional(),
			}),
		}),
		outputActiveNumber,
		'Update Number',
		'destructive',
	),
	'rcs.agents': operation(
		'rcs.agents',
		'GET',
		'/rcs/agents',
		z.strictObject({}),
		z
			.object({ agents: z.array(outputRcsAgent).optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'List RCS Agents',
		'read',
	),
	'rcs.delete': operation(
		'rcs.delete',
		'DELETE',
		'/rcs/messages/{id}',
		z.strictObject({
			id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({ success: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Delete RCS',
		'destructive',
	),
	'rcs.dispatch': operation(
		'rcs.dispatch',
		'POST',
		'/rcs/messages',
		z.strictObject({
			body: z.strictObject({
				text: z.string(),
				to: z.string(),
				from: z.string().optional(),
				foreign_id: z.string().optional(),
				label: z.string().optional(),
				delay: z.string().optional(),
				performance_tracking: z.boolean().optional(),
				fallback: z.enum(['sms', 'webview']).optional(),
			}),
		}),
		outputSmsResponse,
		'Send RCS',
		'destructive',
	),
	'rcs.event': operation(
		'rcs.event',
		'POST',
		'/rcs/events',
		z.strictObject({
			body: z.strictObject({
				event: z.enum(['IS_TYPING', 'READ']),
				msg_id: z.string().optional(),
				to: z.string().optional(),
			}),
		}),
		z
			.object({ success: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Trigger RCS Event',
		'destructive',
	),
	'sms.delete': operation(
		'sms.delete',
		'DELETE',
		'/sms',
		z.strictObject({ body: z.strictObject({ ids: z.array(z.int()) }) }),
		z
			.object({
				deleted: z.array(z.number().refine(Number.isInteger)).optional(),
				success: z.boolean().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Delete Sms',
		'destructive',
	),
	'sms.dispatch': operation(
		'sms.dispatch',
		'POST',
		'/sms',
		z.strictObject({
			body: z.strictObject({
				text: z.string().min(1),
				to: z.string().min(1),
				from: z.string().optional(),
				foreign_id: z.string().optional(),
				label: z.string().optional(),
				udh: z.string().optional(),
				delay: z.string().optional(),
				flash: z.boolean().optional(),
				performance_tracking: z.boolean().optional(),
			}),
		}),
		outputSmsResponse,
		'Send Sms',
		'destructive',
	),
	'subaccounts.automaticBalanceTransfer': operation(
		'subaccounts.automaticBalanceTransfer',
		'POST',
		'/subaccounts/update',
		z.strictObject({
			body: z.strictObject({
				id: z.string(),
				threshold: z.number(),
				amount: z.number(),
			}),
		}),
		z
			.object({ error: z.string().optional(), success: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Automatic Balance Transfer',
		'destructive',
	),
	'subaccounts.create': operation(
		'subaccounts.create',
		'POST',
		'/subaccounts/create',
		z.strictObject({
			body: z.strictObject({ name: z.string(), email: z.string() }),
		}),
		z
			.object({
				error: z.string().optional(),
				subaccount: outputSubaccount.optional(),
				success: z.boolean().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Create Subaccount',
		'destructive',
	),
	'subaccounts.deleteSubaccount': operation(
		'subaccounts.deleteSubaccount',
		'POST',
		'/subaccounts/delete',
		z.strictObject({ body: z.strictObject({ id: z.string() }) }),
		z
			.object({ error: z.string().optional(), success: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Delete Subaccount',
		'destructive',
	),
	'subaccounts.list': operation(
		'subaccounts.list',
		'GET',
		'/subaccounts/list',
		z.strictObject({ id: z.string().optional() }),
		z.array(outputSubaccount),
		'List Subaccounts',
		'read',
	),
	'subaccounts.manualBalanceTransfer': operation(
		'subaccounts.manualBalanceTransfer',
		'POST',
		'/subaccounts/transfer_credits',
		z.strictObject({
			body: z.strictObject({ id: z.string(), amount: z.number() }),
		}),
		z
			.object({ error: z.string().optional(), success: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Manual Credit Transfer',
		'destructive',
	),
	'voice.callEnd': operation(
		'voice.callEnd',
		'POST',
		'/voice/{call_id}/hangup',
		z.strictObject({
			call_id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({ error: z.string().optional(), success: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'End Voice Call',
		'destructive',
	),
	'voice.dispatch': operation(
		'voice.dispatch',
		'POST',
		'/voice',
		z.strictObject({
			body: z.strictObject({
				to: z.string().min(1),
				text: z.string().min(1).max(10000),
				ringtime: z.number().min(5).max(60).optional(),
				from: z.string().max(16).optional(),
				foreign_id: z.string().optional(),
			}),
		}),
		outputSmsResponse,
		'Send text-to-speech Voice Call',
		'destructive',
	),
	'waba.delete': operation(
		'waba.delete',
		'DELETE',
		'/waba/messages/{id}',
		z.strictObject({
			id: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z
			.object({ success: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Delete WhatsApp Message',
		'destructive',
	),
	'waba.dispatch': operation(
		'waba.dispatch',
		'POST',
		'/waba/messages',
		z.strictObject({ body: inputWabaMessageRequest }),
		outputWabaMessageResponse,
		'Send WhatsApp Message',
		'destructive',
	),
	'waba.event': operation(
		'waba.event',
		'POST',
		'/waba/events',
		z.strictObject({ body: inputWabaEventRequest }),
		z
			.object({ success: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Trigger WhatsApp Event',
		'destructive',
	),
	'waba.templates': operation(
		'waba.templates',
		'GET',
		'/waba/templates',
		z.strictObject({
			from: z.string(),
			name: z.string().optional(),
			status: z.string().optional(),
		}),
		z
			.object({ templates: z.array(outputWabaTemplate).optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'List WhatsApp Templates',
		'read',
	),
};
export const sevenioEndpoints = {
	account: {
		balance: operations['account.balance'].endpoint,
		pricing: operations['account.pricing'].endpoint,
		status: operations['account.status'].endpoint,
	},
	analytics: {
		byCountry: operations['analytics.byCountry'].endpoint,
		byDate: operations['analytics.byDate'].endpoint,
		byLabel: operations['analytics.byLabel'].endpoint,
		bySubaccount: operations['analytics.bySubaccount'].endpoint,
	},
	contacts: {
		create: operations['contacts.create'].endpoint,
		delete: operations['contacts.delete'].endpoint,
		get: operations['contacts.get'].endpoint,
		list: operations['contacts.list'].endpoint,
		update: operations['contacts.update'].endpoint,
	},
	groups: {
		create: operations['groups.create'].endpoint,
		delete: operations['groups.delete'].endpoint,
		get: operations['groups.get'].endpoint,
		list: operations['groups.list'].endpoint,
		update: operations['groups.update'].endpoint,
	},
	hooks: {
		create: operations['hooks.create'].endpoint,
		delete: operations['hooks.delete'].endpoint,
		list: operations['hooks.list'].endpoint,
	},
	journal: {
		inbound: operations['journal.inbound'].endpoint,
		outbound: operations['journal.outbound'].endpoint,
		replies: operations['journal.replies'].endpoint,
		voice: operations['journal.voice'].endpoint,
	},
	lookup: {
		cnam: operations['lookup.cnam'].endpoint,
		format: operations['lookup.format'].endpoint,
		hlr: operations['lookup.hlr'].endpoint,
		mnp: operations['lookup.mnp'].endpoint,
	},
	numbers: {
		delete: operations['numbers.delete'].endpoint,
		get: operations['numbers.get'].endpoint,
		listActive: operations['numbers.listActive'].endpoint,
		listAvailable: operations['numbers.listAvailable'].endpoint,
		order: operations['numbers.order'].endpoint,
		reactivate: operations['numbers.reactivate'].endpoint,
		update: operations['numbers.update'].endpoint,
	},
	rcs: {
		agents: operations['rcs.agents'].endpoint,
		delete: operations['rcs.delete'].endpoint,
		dispatch: operations['rcs.dispatch'].endpoint,
		event: operations['rcs.event'].endpoint,
	},
	sms: {
		delete: operations['sms.delete'].endpoint,
		dispatch: operations['sms.dispatch'].endpoint,
	},
	subaccounts: {
		automaticBalanceTransfer:
			operations['subaccounts.automaticBalanceTransfer'].endpoint,
		create: operations['subaccounts.create'].endpoint,
		deleteSubaccount: operations['subaccounts.deleteSubaccount'].endpoint,
		list: operations['subaccounts.list'].endpoint,
		manualBalanceTransfer:
			operations['subaccounts.manualBalanceTransfer'].endpoint,
	},
	voice: {
		callEnd: operations['voice.callEnd'].endpoint,
		dispatch: operations['voice.dispatch'].endpoint,
	},
	waba: {
		delete: operations['waba.delete'].endpoint,
		dispatch: operations['waba.dispatch'].endpoint,
		event: operations['waba.event'].endpoint,
		templates: operations['waba.templates'].endpoint,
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
export const sevenioEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const sevenioEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const sevenioEndpointInputSchemas = project('input');
export const sevenioEndpointOutputSchemas = project('output');
