import { z } from 'zod';

const segment = z
	.string()
	.trim()
	.min(1)
	.refine((x) => !['.', '..'].includes(x) && !/[\\/\x00-\x1f\x7f]/.test(x));
// Opaque vendor metadata can hold any JSON value. Route-specific fields are typed separately.
const json = z.json();
const identifier = z.union([z.string().min(1), z.number().int()]);
const pathId = segment.or(z.number().int());

import { FileOutputSchema } from 'corsair/http';

// SumUp documents no body here. An empty object is accepted too, anything else is refused.
const done = z.strictObject({}).nullable();
// Online amounts are in major units. These currencies have no decimals.
const wholeOnly = new Set(['CLP', 'COP', 'HUF']);
const payable = (v: {
	amount: number;
	currency: string;
	purpose?: string;
	customer_id?: string | number;
}) =>
	(v.amount > 0 ||
		// Saving a card for later charges nothing.
		(v.amount === 0 &&
			v.purpose === 'SETUP_RECURRING_PAYMENT' &&
			Boolean(v.customer_id))) &&
	(!wholeOnly.has(v.currency) || Number.isInteger(v.amount));

export const sumupEndpointInputSchemas = {
	'merchants.paymentMethods': z.strictObject({
		merchant_code: pathId,
		amount: z.number().optional(),
		currency: z.string().optional(),
	}),
	'checkouts.create': z.strictObject({
		body: z
			.strictObject({
				checkout_reference: z.string().trim().min(1),
				amount: z.number(),
				currency: z.enum([
					'BRL',
					'CHF',
					'CLP',
					'COP',
					'CZK',
					'DKK',
					'EUR',
					'GBP',
					'HRK',
					'HUF',
					'NOK',
					'PLN',
					'RON',
					'SEK',
					'USD',
				]),
				merchant_code: z.string().trim().min(1),
				description: z.string().optional(),
				return_url: z.string().optional(),
				customer_id: identifier.optional(),
				purpose: z.enum(['CHECKOUT', 'SETUP_RECURRING_PAYMENT']).optional(),
				valid_until: z.string().nullable().optional(),
				redirect_url: z.string().optional(),
				hosted_checkout: z.strictObject({ enabled: z.boolean() }).optional(),
			})
			.refine(payable, { path: ['amount'] }),
	}),
	'checkouts.prepare': z.strictObject({
		body: z
			.strictObject({
				checkout_reference: z.string().trim().min(1),
				amount: z.number(),
				currency: z.enum([
					'BRL',
					'CHF',
					'CLP',
					'COP',
					'CZK',
					'DKK',
					'EUR',
					'GBP',
					'HRK',
					'HUF',
					'NOK',
					'PLN',
					'RON',
					'SEK',
					'USD',
				]),
				merchant_code: z.string().trim().min(1),
				description: z.string().optional(),
				return_url: z.string().optional(),
				customer_id: identifier.optional(),
				purpose: z.enum(['CHECKOUT', 'SETUP_RECURRING_PAYMENT']).optional(),
				valid_until: z.string().nullable().optional(),
				redirect_url: z.string().optional(),
				hosted_checkout: z.strictObject({ enabled: z.boolean() }).optional(),
			})
			.omit({ return_url: true, redirect_url: true })
			.refine(payable, { path: ['amount'] }),
	}),
	'checkouts.list': z.strictObject({
		checkout_reference: z.string().optional(),
	}),
	'checkouts.get': z.strictObject({ checkout_id: pathId }),
	'checkouts.update': z.strictObject({
		checkout_id: pathId,
		body: z
			.strictObject({
				amount: z.number().optional(),
				currency: z
					.enum([
						'BRL',
						'CHF',
						'CLP',
						'COP',
						'CZK',
						'DKK',
						'EUR',
						'GBP',
						'HRK',
						'HUF',
						'NOK',
						'PLN',
						'RON',
						'SEK',
						'USD',
					])
					.optional(),
				description: z.string().optional(),
				checkout_reference: z.string().optional(),
				valid_until: z.string().nullable().optional(),
				customer_id: identifier.optional(),
			})
			.refine((v) => v.amount === undefined || v.amount > 0, {
				path: ['amount'],
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'checkouts.process': z.strictObject({
		checkout_id: pathId,
		body: z
			.strictObject({
				payment_type: z.enum([
					'card',
					'boleto',
					'ideal',
					'blik',
					'bancontact',
					'google_pay',
					'apple_pay',
				]),
				installments: z.number().int().min(1).max(12).optional(),
				mandate: z
					.strictObject({
						type: z.enum(['recurrent']),
						user_agent: z.string(),
						user_ip: z.string().optional(),
					})
					.optional(),
				google_pay: z.record(z.string(), json).optional(),
				apple_pay: z.record(z.string(), json).optional(),
				token: z.string().optional(),
				customer_id: identifier.optional(),
				credentials_on_file: z
					.strictObject({
						initiator: z.enum(['customer', 'merchant']),
						usage: z.enum(['recurring', 'unscheduled']).optional(),
					})
					.optional(),
				personal_details: z
					.strictObject({
						first_name: z.string().optional(),
						last_name: z.string().optional(),
						email: z.string().optional(),
						phone: z.string().optional(),
						birth_date: z.iso.date().optional(),
						tax_id: identifier.optional(),
						address: z
							.strictObject({
								city: z.string().optional(),
								country: z.string().optional(),
								line_1: z.string().optional(),
								line_2: z.string().optional(),
								postal_code: z.string().optional(),
								state: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
			})
			.refine(
				(v) => v.payment_type !== 'card' || Boolean(v.token && v.customer_id),
				{ path: ['token'] },
			)
			.refine((v) => v.payment_type !== 'apple_pay' || Boolean(v.apple_pay), {
				path: ['apple_pay'],
			})
			.refine((v) => v.payment_type !== 'google_pay' || Boolean(v.google_pay), {
				path: ['google_pay'],
			}),
	}),
	'checkouts.deactivate': z.strictObject({ checkout_id: pathId }),
	'customers.create': z.strictObject({
		body: z.strictObject({
			customer_id: identifier,
			personal_details: z
				.strictObject({
					first_name: z.string().optional(),
					last_name: z.string().optional(),
					email: z.string().optional(),
					phone: z.string().optional(),
					birth_date: z.iso.date().optional(),
					tax_id: identifier.optional(),
					address: z
						.strictObject({
							city: z.string().optional(),
							country: z.string().optional(),
							line_1: z.string().optional(),
							line_2: z.string().optional(),
							postal_code: z.string().optional(),
							state: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'customers.get': z.strictObject({ customer_id: pathId }),
	'customers.update': z.strictObject({
		customer_id: pathId,
		body: z
			.strictObject({
				personal_details: z
					.strictObject({
						first_name: z.string().optional(),
						last_name: z.string().optional(),
						email: z.string().optional(),
						phone: z.string().optional(),
						birth_date: z.iso.date().optional(),
						tax_id: identifier.optional(),
						address: z
							.strictObject({
								city: z.string().optional(),
								country: z.string().optional(),
								line_1: z.string().optional(),
								line_2: z.string().optional(),
								postal_code: z.string().optional(),
								state: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'customers.listInstruments': z.strictObject({ customer_id: pathId }),
	'customers.deactivateInstrument': z.strictObject({
		customer_id: pathId,
		token: pathId,
	}),
	'transactions.refund': z.strictObject({
		merchant_code: pathId,
		transaction_id: pathId,
		// The unit is in the name: SumUp counts cents here, but whole euros for online checkouts.
		body: z.strictObject({
			amount_minor: z.number().int().positive().max(Number.MAX_SAFE_INTEGER),
		}),
	}),
	'transactions.refundFull': z.strictObject({
		merchant_code: pathId,
		transaction_id: pathId,
	}),
	'transactions.get': z
		.strictObject({
			merchant_code: pathId,
			id: identifier.optional(),
			transaction_code: z.string().optional(),
			foreign_transaction_id: identifier.optional(),
			client_transaction_id: identifier.optional(),
		})
		.refine(
			(v) =>
				[
					v.id,
					v.transaction_code,
					v.foreign_transaction_id,
					v.client_transaction_id,
				].filter((x) => x !== undefined).length === 1,
			{ path: ['id'] },
		),
	'transactions.history': z.strictObject({
		merchant_code: pathId,
		transaction_code: z.string().optional(),
		order: z.enum(['ascending', 'descending']).optional(),
		limit: z.number().int().positive().optional(),
		'users[]': z.array(z.string()).optional(),
		'statuses[]': z
			.array(
				z.enum([
					'SUCCESSFUL',
					'CANCELLED',
					'FAILED',
					'REFUNDED',
					'CHARGE_BACK',
				]),
			)
			.optional(),
		'payment_types[]': z
			.array(
				z.enum([
					'CASH',
					'POS',
					'ECOM',
					'RECURRING',
					'BITCOIN',
					'BALANCE',
					'MOTO',
					'BOLETO',
					'DIRECT_DEBIT',
					'APM',
					'UNKNOWN',
				]),
			)
			.optional(),
		'entry_modes[]': z
			.array(
				z.enum([
					'none',
					'magstripe',
					'chip',
					'manual entry',
					'customer entry',
					'magstripe fallback',
					'contactless',
					'moto',
					'contactless magstripe',
					'boleto',
					'direct debit',
					'sofort',
					'ideal',
					'bancontact',
					'eps',
					'mybank',
					'satispay',
					'blik',
					'p24',
					'giropay',
					'pix',
					'qr code pix',
					'apple pay',
					'google pay',
					'sumup gift card',
					'paypal',
					'twint',
					'iris',
					'sumup pay',
					'na',
				]),
			)
			.optional(),
		'types[]': z.array(z.enum(['PAYMENT', 'REFUND', 'CHARGE_BACK'])).optional(),
		changes_since: z.string().optional(),
		newest_time: z.string().optional(),
		newest_ref: z.string().optional(),
		oldest_time: z.string().optional(),
		oldest_ref: z.string().optional(),
	}),
	'payouts.list': z.strictObject({
		merchant_code: pathId,
		start_date: z.iso.date(),
		end_date: z.iso.date(),
		format: z.enum(['json', 'csv']).optional(),
		limit: z.number().int().min(1).max(9999).optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'receipts.get': z.strictObject({
		transaction_id: pathId,
		mid: identifier,
		tx_event_id: identifier.optional(),
	}),
	'readers.startGoCheckout': z.strictObject({
		merchant_code: pathId,
		reader_id: pathId,
		body: z
			.strictObject({
				affiliate: z
					.strictObject({ app_id: identifier, key: z.string() })
					.optional(),
				client_transaction_id: identifier,
				tip_amount: z.number().int().min(0).optional(),
				total_amount: z.strictObject({
					currency: z.string(),
					value: z.number().int(),
				}),
			})
			.refine((v) => v.total_amount.value > 0, {
				path: ['total_amount', 'value'],
			})
			// The total already includes the tip.
			.refine((v) => (v.tip_amount ?? 0) <= v.total_amount.value, {
				path: ['tip_amount'],
			}),
	}),
	'memberships.list': z.strictObject({
		offset: z.number().int().min(0).optional(),
		limit: z.number().int().min(1).max(25).optional(),
		kind: z.string().optional(),
		status: z
			.enum(['accepted', 'pending', 'expired', 'disabled', 'unknown'])
			.optional(),
		'resource.type': z.string().optional(),
		'resource.attributes.sandbox': z.boolean().optional(),
		'resource.name': z.string().optional(),
		'resource.id': identifier.optional(),
		'resource.parent.id': identifier.optional(),
		'resource.parent.type': z.string().optional(),
		roles: z.array(z.string()).optional(),
	}),
	'members.list': z.strictObject({
		offset: z.number().int().min(0).optional(),
		limit: z.number().int().min(1).max(25).optional(),
		scroll: z.boolean().optional(),
		email: z.string().optional(),
		'user.id': identifier.optional(),
		status: z
			.enum(['accepted', 'pending', 'expired', 'disabled', 'unknown'])
			.optional(),
		roles: z.array(z.string()).optional(),
		merchant_code: pathId,
	}),
	'members.create': z.strictObject({
		merchant_code: pathId,
		body: z.strictObject({
			is_managed_user: z.boolean().optional(),
			email: z.string(),
			password: z.string().optional(),
			nickname: z.string().optional(),
			roles: z.array(z.string()).min(1),
			metadata: z.record(z.string(), json).optional(),
			attributes: z.record(z.string(), json).optional(),
		}),
	}),
	'members.get': z.strictObject({ merchant_code: pathId, member_id: pathId }),
	'members.update': z.strictObject({
		merchant_code: pathId,
		member_id: pathId,
		body: z
			.strictObject({
				roles: z.array(z.string()).min(1).optional(),
				metadata: z.record(z.string(), json).optional(),
				attributes: z.record(z.string(), json).optional(),
				user: z
					.strictObject({
						nickname: z.string().optional(),
						password: z.string().optional(),
					})
					.optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'members.remove': z.strictObject({
		merchant_code: pathId,
		member_id: pathId,
	}),
	'roles.list': z.strictObject({ merchant_code: pathId }),
	'roles.create': z.strictObject({
		merchant_code: pathId,
		body: z.strictObject({
			name: z.string(),
			permissions: z.array(z.string()).min(1),
			metadata: z.record(z.string(), json).optional(),
			description: z.string().optional(),
		}),
	}),
	'roles.get': z.strictObject({ merchant_code: pathId, role_id: pathId }),
	'roles.remove': z.strictObject({ merchant_code: pathId, role_id: pathId }),
	'roles.update': z.strictObject({
		merchant_code: pathId,
		role_id: pathId,
		body: z
			.strictObject({
				name: z.string().optional(),
				permissions: z.array(z.string()).min(1).optional(),
				description: z.string().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'merchants.get': z.strictObject({ merchant_code: pathId }),
	'persons.list': z.strictObject({ merchant_code: pathId }),
	'persons.get': z.strictObject({ merchant_code: pathId, person_id: pathId }),
	'readers.list': z.strictObject({ merchant_code: pathId }),
	'readers.pair': z.strictObject({
		merchant_code: pathId,
		body: z.strictObject({
			pairing_code: z.string(),
			name: z.string(),
			metadata: z.record(z.string(), json).optional(),
		}),
	}),
	'readers.get': z.strictObject({ merchant_code: pathId, reader_id: pathId }),
	'readers.unpair': z.strictObject({
		merchant_code: pathId,
		reader_id: pathId,
	}),
	'readers.update': z.strictObject({
		merchant_code: pathId,
		reader_id: pathId,
		body: z
			.strictObject({
				name: z.string().optional(),
				metadata: z.record(z.string(), json).optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'readers.rename': z.strictObject({
		merchant_code: pathId,
		reader_id: pathId,
		body: z
			.strictObject({
				name: z.string().optional(),
				metadata: z.record(z.string(), json).optional(),
			})
			.pick({ name: true })
			.required(),
	}),
	'sales.list': z.strictObject({
		merchant_code: pathId,
		pagination_token: z.string().optional(),
		pagination_limit: z.number().int().min(1).max(25).optional(),
	}),
	'sales.search': z.strictObject({
		merchant_code: pathId,
		body: z.strictObject({
			start_date: z.string().optional(),
			end_date: z.string().optional(),
			sale_statuses: z.array(z.enum(['CLOSED'])).optional(),
			payment_statuses: z.array(z.enum(['PAID', 'CHARGED_BACK'])).optional(),
			sales_channels: z
				.array(
					z.enum([
						'POS',
						'ONLINE_PAYMENTS',
						'KIOSK',
						'ONLINE_STORE',
						'SOLO',
						'ORDER_AND_PAY',
						'INVOICE',
						'BOOKINGS',
						'ORDER_AGGREGATOR',
						'SUBSCRIPTIONS',
						'UNKNOWN',
					]),
				)
				.optional(),
			pagination_token: z.string().optional(),
			pagination_limit: z.number().int().min(1).max(25).optional(),
		}),
	}),
	'sales.get': z.strictObject({ merchant_code: pathId, sale_id: pathId }),
	'readers.startCheckout': z.strictObject({
		merchant_code: pathId,
		reader_id: pathId,
		body: z
			.strictObject({
				aade: z
					.strictObject({
						provider_id: identifier,
						signature: z.string(),
						signature_data: z.string(),
					})
					.optional(),
				affiliate: z
					.strictObject({
						app_id: identifier,
						foreign_transaction_id: identifier.optional(),
						key: z.string(),
						tags: z.record(z.string(), json).optional(),
					})
					.nullable()
					.optional(),
				card_type: z.enum(['credit', 'debit']).optional(),
				description: z.string().optional(),
				installments: z.number().int().min(1).nullable().optional(),
				return_url: z.string().optional(),
				tip_rates: z
					.array(z.number().min(0.01).max(0.99))
					.length(3)
					.refine(
						(rates) =>
							new Set(rates).size === 3 &&
							rates.every(
								(rate) => Math.abs(rate * 100 - Math.round(rate * 100)) < 1e-9,
							),
					)
					.optional(),
				tip_timeout: z.number().int().min(30).max(120).optional(),
				total_amount: z.strictObject({
					currency: z.string(),
					value: z.number().int().min(0),
				}),
			})
			.refine((v) => v.total_amount.value > 0, {
				path: ['total_amount', 'value'],
			}),
	}),
	'readers.status': z.strictObject({
		merchant_code: pathId,
		reader_id: pathId,
	}),
	'readers.getSettings': z.strictObject({
		merchant_code: pathId,
		reader_id: pathId,
	}),
	'readers.updateSettings': z.strictObject({
		merchant_code: pathId,
		reader_id: pathId,
		body: z
			.strictObject({
				menu_lock: z.strictObject({
					enabled: z.boolean().optional(),
					passcode: z
						.string()
						.min(1)
						.refine((v) => !/^\*+$/.test(v))
						.optional(),
				}),
			})
			.refine(
				(v) =>
					v.menu_lock.enabled !== undefined || Boolean(v.menu_lock.passcode),
				{ path: ['menu_lock'] },
			),
	}),
	'readers.terminateCheckout': z.strictObject({
		merchant_code: pathId,
		reader_id: pathId,
	}),
	'readers.getCheckout': z.strictObject({
		merchant_code: pathId,
		reader_id: pathId,
		checkout_id: pathId,
	}),
};
export const sumupEndpointOutputSchemas = {
	'merchants.paymentMethods': z
		.looseObject({
			available_payment_methods: z
				.array(z.looseObject({ id: identifier.nullish() }))
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'checkouts.create': z
		.looseObject({
			checkout_reference: z.string().nullish(),
			amount: z.number().nullish(),
			currency: z.string().nullish(),
			merchant_code: z.string().nullish(),
			description: z.string().nullish(),
			return_url: z.string().nullish(),
			id: identifier.nullish(),
			status: z.string().nullish(),
			date: z.string().nullish(),
			valid_until: z.string().nullish(),
			customer_id: identifier.nullish(),
			mandate: z
				.looseObject({
					type: z.string().nullish(),
					status: z.string().nullish(),
					merchant_code: z.string().nullish(),
				})
				.nullish(),
			hosted_checkout_url: z.string().nullish(),
			transactions: z
				.array(
					z.looseObject({
						entry_mode: z.string().nullish(),
						merchant_code: z.string().nullish(),
						vat_amount: z.number().nullish(),
						tip_amount: z.number().nullish(),
						auth_code: z.string().nullish(),
						id: identifier.nullish(),
						transaction_code: z.string().nullish(),
						amount: z.number().nullish(),
						currency: z.string().nullish(),
						timestamp: z.string().nullish(),
						status: z.string().nullish(),
						payment_type: z.string().nullish(),
						installments_count: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'checkouts.prepare': z
		.looseObject({
			checkout_reference: z.string().nullish(),
			amount: z.number().nullish(),
			currency: z.string().nullish(),
			merchant_code: z.string().nullish(),
			description: z.string().nullish(),
			return_url: z.string().nullish(),
			id: identifier.nullish(),
			status: z.string().nullish(),
			date: z.string().nullish(),
			valid_until: z.string().nullish(),
			customer_id: identifier.nullish(),
			mandate: z
				.looseObject({
					type: z.string().nullish(),
					status: z.string().nullish(),
					merchant_code: z.string().nullish(),
				})
				.nullish(),
			hosted_checkout_url: z.string().nullish(),
			transactions: z
				.array(
					z.looseObject({
						entry_mode: z.string().nullish(),
						merchant_code: z.string().nullish(),
						vat_amount: z.number().nullish(),
						tip_amount: z.number().nullish(),
						auth_code: z.string().nullish(),
						id: identifier.nullish(),
						transaction_code: z.string().nullish(),
						amount: z.number().nullish(),
						currency: z.string().nullish(),
						timestamp: z.string().nullish(),
						status: z.string().nullish(),
						payment_type: z.string().nullish(),
						installments_count: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'checkouts.list': z.array(
		z.looseObject({
			transaction_code: z.string().nullish(),
			transaction_id: identifier.nullish(),
			merchant_name: z.string().nullish(),
			redirect_url: z.string().nullish(),
			payment_instrument: z
				.looseObject({ token: z.string().nullish() })
				.nullish(),
			checkout_reference: z.string().nullish(),
			amount: z.number().nullish(),
			currency: z.string().nullish(),
			merchant_code: z.string().nullish(),
			description: z.string().nullish(),
			return_url: z.string().nullish(),
			id: identifier.nullish(),
			status: z.string().nullish(),
			date: z.string().nullish(),
			valid_until: z.string().nullish(),
			customer_id: identifier.nullish(),
			mandate: z
				.looseObject({
					type: z.string().nullish(),
					status: z.string().nullish(),
					merchant_code: z.string().nullish(),
				})
				.nullish(),
			hosted_checkout_url: z.string().nullish(),
			transactions: z
				.array(
					z.looseObject({
						entry_mode: json.nullish(),
						merchant_code: json.nullish(),
						vat_amount: json.nullish(),
						tip_amount: json.nullish(),
						auth_code: json.nullish(),
						id: json.nullish(),
						transaction_code: json.nullish(),
						amount: json.nullish(),
						currency: json.nullish(),
						timestamp: json.nullish(),
						status: json.nullish(),
						payment_type: json.nullish(),
						installments_count: json.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'checkouts.get': z
		.looseObject({
			transaction_code: z.string().nullish(),
			transaction_id: identifier.nullish(),
			merchant_name: z.string().nullish(),
			redirect_url: z.string().nullish(),
			payment_instrument: z
				.looseObject({ token: z.string().nullish() })
				.nullish(),
			checkout_reference: z.string().nullish(),
			amount: z.number().nullish(),
			currency: z.string().nullish(),
			merchant_code: z.string().nullish(),
			description: z.string().nullish(),
			return_url: z.string().nullish(),
			id: identifier.nullish(),
			status: z.string().nullish(),
			date: z.string().nullish(),
			valid_until: z.string().nullish(),
			customer_id: identifier.nullish(),
			mandate: z
				.looseObject({
					type: z.string().nullish(),
					status: z.string().nullish(),
					merchant_code: z.string().nullish(),
				})
				.nullish(),
			hosted_checkout_url: z.string().nullish(),
			transactions: z
				.array(
					z.looseObject({
						entry_mode: z.string().nullish(),
						merchant_code: z.string().nullish(),
						vat_amount: z.number().nullish(),
						tip_amount: z.number().nullish(),
						auth_code: z.string().nullish(),
						id: identifier.nullish(),
						transaction_code: z.string().nullish(),
						amount: z.number().nullish(),
						currency: z.string().nullish(),
						timestamp: z.string().nullish(),
						status: z.string().nullish(),
						payment_type: z.string().nullish(),
						installments_count: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'checkouts.update': z
		.looseObject({
			checkout_reference: z.string().nullish(),
			amount: z.number().nullish(),
			currency: z.string().nullish(),
			merchant_code: z.string().nullish(),
			description: z.string().nullish(),
			return_url: z.string().nullish(),
			id: identifier.nullish(),
			status: z.string().nullish(),
			date: z.string().nullish(),
			valid_until: z.string().nullish(),
			customer_id: identifier.nullish(),
			mandate: z
				.looseObject({
					type: z.string().nullish(),
					status: z.string().nullish(),
					merchant_code: z.string().nullish(),
				})
				.nullish(),
			hosted_checkout_url: z.string().nullish(),
			transactions: z
				.array(
					z.looseObject({
						entry_mode: z.string().nullish(),
						merchant_code: z.string().nullish(),
						vat_amount: z.number().nullish(),
						tip_amount: z.number().nullish(),
						auth_code: z.string().nullish(),
						id: identifier.nullish(),
						transaction_code: z.string().nullish(),
						amount: z.number().nullish(),
						currency: z.string().nullish(),
						timestamp: z.string().nullish(),
						status: z.string().nullish(),
						payment_type: z.string().nullish(),
						installments_count: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'checkouts.process': z
		.looseObject({
			next_step: z
				.looseObject({
					url: z.string().nullish(),
					method: z.string().nullish(),
					redirect_url: z.string().nullish(),
					mechanism: z.array(z.string()).nullish(),
					payload: z.record(z.string(), z.string()).nullish(),
				})
				.nullish(),
			transaction_code: z.string().nullish(),
			transaction_id: identifier.nullish(),
			merchant_name: z.string().nullish(),
			redirect_url: z.string().nullish(),
			payment_instrument: z
				.looseObject({ token: z.string().nullish() })
				.nullish(),
			checkout_reference: z.string().nullish(),
			amount: z.number().nullish(),
			currency: z.string().nullish(),
			merchant_code: z.string().nullish(),
			description: z.string().nullish(),
			return_url: z.string().nullish(),
			id: identifier.nullish(),
			status: z.string().nullish(),
			date: z.string().nullish(),
			valid_until: z.string().nullish(),
			customer_id: identifier.nullish(),
			mandate: z
				.looseObject({
					type: z.string().nullish(),
					status: z.string().nullish(),
					merchant_code: z.string().nullish(),
				})
				.nullish(),
			hosted_checkout_url: z.string().nullish(),
			transactions: z
				.array(
					z.looseObject({
						entry_mode: z.string().nullish(),
						merchant_code: z.string().nullish(),
						vat_amount: z.number().nullish(),
						tip_amount: z.number().nullish(),
						auth_code: z.string().nullish(),
						id: identifier.nullish(),
						transaction_code: z.string().nullish(),
						amount: z.number().nullish(),
						currency: z.string().nullish(),
						timestamp: z.string().nullish(),
						status: z.string().nullish(),
						payment_type: z.string().nullish(),
						installments_count: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'checkouts.deactivate': z
		.looseObject({
			checkout_reference: z.string().nullish(),
			amount: z.number().nullish(),
			currency: z.string().nullish(),
			merchant_code: z.string().nullish(),
			description: z.string().nullish(),
			return_url: z.string().nullish(),
			id: identifier.nullish(),
			status: z.string().nullish(),
			date: z.string().nullish(),
			valid_until: z.string().nullish(),
			customer_id: identifier.nullish(),
			mandate: z
				.looseObject({
					type: z.string().nullish(),
					status: z.string().nullish(),
					merchant_code: z.string().nullish(),
				})
				.nullish(),
			hosted_checkout_url: z.string().nullish(),
			transactions: z
				.array(
					z.looseObject({
						entry_mode: z.string().nullish(),
						merchant_code: z.string().nullish(),
						vat_amount: z.number().nullish(),
						tip_amount: z.number().nullish(),
						auth_code: z.string().nullish(),
						id: identifier.nullish(),
						transaction_code: z.string().nullish(),
						amount: z.number().nullish(),
						currency: z.string().nullish(),
						timestamp: z.string().nullish(),
						status: z.string().nullish(),
						payment_type: z.string().nullish(),
						installments_count: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'customers.create': z
		.looseObject({
			customer_id: identifier.nullish(),
			personal_details: z
				.looseObject({
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
					birth_date: z.string().nullish(),
					tax_id: identifier.nullish(),
					address: z
						.looseObject({
							city: z.string().nullish(),
							country: z.string().nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							postal_code: z.string().nullish(),
							state: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'customers.get': z
		.looseObject({
			customer_id: identifier.nullish(),
			personal_details: z
				.looseObject({
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
					birth_date: z.string().nullish(),
					tax_id: identifier.nullish(),
					address: z
						.looseObject({
							city: z.string().nullish(),
							country: z.string().nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							postal_code: z.string().nullish(),
							state: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'customers.update': z
		.looseObject({
			customer_id: identifier.nullish(),
			personal_details: z
				.looseObject({
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
					birth_date: z.string().nullish(),
					tax_id: identifier.nullish(),
					address: z
						.looseObject({
							city: z.string().nullish(),
							country: z.string().nullish(),
							line_1: z.string().nullish(),
							line_2: z.string().nullish(),
							postal_code: z.string().nullish(),
							state: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'customers.listInstruments': z.array(
		z.looseObject({
			token: z.string().nullish(),
			active: z.boolean().nullish(),
			type: z.string().nullish(),
			card: z
				.looseObject({
					last_4_digits: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			mandate: z
				.looseObject({
					type: z.string().nullish(),
					status: z.string().nullish(),
					merchant_code: z.string().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
		}),
	),
	'customers.deactivateInstrument': done,
	'transactions.refund': z.looseObject({}).nullable(),
	'transactions.refundFull': z.looseObject({}).nullable(),
	'transactions.get': z
		.looseObject({
			foreign_transaction_id: identifier.nullish(),
			client_transaction_id: identifier.nullish(),
			username: z.string().nullish(),
			fee_amount: z.number().nullish(),
			lat: z.number().nullish(),
			lon: z.number().nullish(),
			horizontal_accuracy: z.number().nullish(),
			merchant_id: identifier.nullish(),
			device_info: z
				.looseObject({
					name: z.string().nullish(),
					system_name: z.string().nullish(),
					model: z.string().nullish(),
					system_version: z.string().nullish(),
					uuid: identifier.nullish(),
				})
				.nullish(),
			simple_payment_type: z.string().nullish(),
			verification_method: z.string().nullish(),
			card: z
				.looseObject({
					last_4_digits: z.string().nullish(),
					type: z.string().nullish(),
					payment_account_reference: z.string().nullish(),
				})
				.nullish(),
			elv_account: z
				.looseObject({
					sort_code: z.string().nullish(),
					last_4_digits: z.string().nullish(),
					sequence_no: z.number().nullish(),
					iban: z.string().nullish(),
				})
				.nullish(),
			local_time: z.string().nullish(),
			payout_date: z.string().nullish(),
			payout_type: z.string().nullish(),
			process_as: z.string().nullish(),
			products: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						price_label: z.string().nullish(),
						price: z.number().nullish(),
						vat_rate: z.number().nullish(),
						single_vat_amount: z.number().nullish(),
						price_with_vat: z.number().nullish(),
						vat_amount: z.number().nullish(),
						quantity: z.number().nullish(),
						total_price: z.number().nullish(),
						total_with_vat: z.number().nullish(),
					}),
				)
				.nullish(),
			vat_rates: z
				.array(
					z.looseObject({
						rate: z.number().nullish(),
						net: z.number().nullish(),
						vat: z.number().nullish(),
						gross: z.number().nullish(),
					}),
				)
				.nullish(),
			transaction_events: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						event_type: z.string().nullish(),
						status: z.string().nullish(),
						amount: z.number().nullish(),
						due_date: z.string().nullish(),
						date: z.string().nullish(),
						installment_number: z.number().nullish(),
						timestamp: z.string().nullish(),
					}),
				)
				.nullish(),
			simple_status: z.string().nullish(),
			links: z
				.array(
					z.looseObject({
						rel: z.string().nullish(),
						href: z.string().nullish(),
						type: z.string().nullish(),
						min_amount: z.number().nullish(),
						max_amount: z.number().nullish(),
					}),
				)
				.nullish(),
			events: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						transaction_id: identifier.nullish(),
						type: z.string().nullish(),
						status: z.string().nullish(),
						amount: z.number().nullish(),
						timestamp: z.string().nullish(),
						fee_amount: z.number().nullish(),
						installment_number: z.number().nullish(),
						deducted_amount: z.number().nullish(),
						deducted_fee_amount: z.number().nullish(),
					}),
				)
				.nullish(),
			location: z
				.looseObject({
					lat: z.number().nullish(),
					lon: z.number().nullish(),
					horizontal_accuracy: z.number().nullish(),
				})
				.nullish(),
			tax_enabled: z.boolean().nullish(),
			entry_mode: z.string().nullish(),
			product_summary: z.string().nullish(),
			payouts_total: z.number().nullish(),
			payouts_received: z.number().nullish(),
			payout_plan: z.string().nullish(),
			merchant_code: z.string().nullish(),
			vat_amount: z.number().nullish(),
			tip_amount: z.number().nullish(),
			auth_code: z.string().nullish(),
			id: identifier.nullish(),
			transaction_code: z.string().nullish(),
			amount: z.number().nullish(),
			currency: z.string().nullish(),
			timestamp: z.string().nullish(),
			status: z.string().nullish(),
			payment_type: z.string().nullish(),
			installments_count: z.number().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'transactions.history': z
		.looseObject({
			items: z.array(
				z.looseObject({
					transaction_id: identifier.nullish(),
					client_transaction_id: identifier.nullish(),
					user: z.string().nullish(),
					type: z.string().nullish(),
					card_type: z.string().nullish(),
					payout_date: z.string().nullish(),
					payout_type: z.string().nullish(),
					refunded_amount: z.number().nullish(),
					entry_mode: z.string().nullish(),
					product_summary: z.string().nullish(),
					payouts_total: z.number().nullish(),
					payouts_received: z.number().nullish(),
					payout_plan: z.string().nullish(),
					id: identifier.nullish(),
					transaction_code: z.string().nullish(),
					amount: z.number().nullish(),
					currency: z.string().nullish(),
					timestamp: z.string().nullish(),
					status: z.string().nullish(),
					payment_type: z.string().nullish(),
					installments_count: z.number().nullish(),
				}),
			),
			links: z
				.array(
					z.looseObject({
						rel: z.string().nullish(),
						href: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'payouts.list': z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				type: z.string().nullish(),
				amount: z.number().nullish(),
				date: z.string().nullish(),
				currency: z.string().nullish(),
				fee: z.number().nullish(),
				status: z.string().nullish(),
				reference: z.string().nullish(),
				transaction_code: z.string().nullish(),
			}),
		)
		.or(FileOutputSchema),
	'receipts.get': z
		.looseObject({
			transaction_data: z
				.looseObject({
					transaction_code: z.string().nullish(),
					transaction_id: identifier.nullish(),
					merchant_code: z.string().nullish(),
					amount: z.string().nullish(),
					vat_amount: z.string().nullish(),
					tip_amount: z.string().nullish(),
					currency: z.string().nullish(),
					timestamp: z.string().nullish(),
					status: z.string().nullish(),
					payment_type: z.string().nullish(),
					entry_mode: z.string().nullish(),
					verification_method: z.string().nullish(),
					card_reader: z
						.looseObject({
							code: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					card: z
						.looseObject({
							last_4_digits: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					installments_count: z.number().nullish(),
					process_as: z.string().nullish(),
					products: z
						.array(
							z.looseObject({
								name: json.nullish(),
								description: json.nullish(),
								price: json.nullish(),
								vat_rate: json.nullish(),
								single_vat_amount: json.nullish(),
								price_with_vat: json.nullish(),
								vat_amount: json.nullish(),
								quantity: json.nullish(),
								total_price: json.nullish(),
								total_with_vat: json.nullish(),
							}),
						)
						.nullish(),
					vat_rates: z
						.array(
							z.looseObject({
								gross: json.nullish(),
								net: json.nullish(),
								rate: json.nullish(),
								vat: json.nullish(),
							}),
						)
						.nullish(),
					events: z
						.array(
							z.looseObject({
								id: json.nullish(),
								transaction_id: json.nullish(),
								type: json.nullish(),
								status: json.nullish(),
								amount: json.nullish(),
								timestamp: json.nullish(),
								receipt_no: json.nullish(),
							}),
						)
						.nullish(),
					receipt_no: z.string().nullish(),
				})
				.nullish(),
			merchant_data: z
				.looseObject({
					merchant_profile: z
						.looseObject({
							merchant_code: z.string().nullish(),
							business_name: z.string().nullish(),
							company_registration_number: z.string().nullish(),
							vat_id: identifier.nullish(),
							website: z.string().nullish(),
							email: z.string().nullish(),
							language: z.string().nullish(),
							address: z
								.looseObject({
									address_line1: json.nullish(),
									address_line2: json.nullish(),
									city: json.nullish(),
									country: json.nullish(),
									country_en_name: json.nullish(),
									country_native_name: json.nullish(),
									region_name: json.nullish(),
									post_code: json.nullish(),
									landline: json.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					locale: z.string().nullish(),
				})
				.nullish(),
			emv_data: z.record(z.string(), json).nullish(),
			acquirer_data: z
				.looseObject({
					tid: identifier.nullish(),
					authorization_code: z.string().nullish(),
					return_code: z.string().nullish(),
					local_time: z.string().nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'readers.startGoCheckout': z
		.looseObject({
			data: z
				.looseObject({
					client_transaction_id: identifier.nullish(),
					transaction_code: z.string().nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'memberships.list': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: identifier.nullish(),
					resource_id: identifier.nullish(),
					type: z.string().nullish(),
					roles: z.array(json).nullish(),
					permissions: z.array(json).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					invite: z
						.looseObject({ email: json.nullish(), expires_at: json.nullish() })
						.nullish(),
					status: z.string().nullish(),
					metadata: z.record(z.string(), json).nullish(),
					attributes: z.record(z.string(), json).nullish(),
					resource: z
						.looseObject({
							id: json.nullish(),
							type: json.nullish(),
							name: json.nullish(),
							logo: json.nullish(),
							created_at: json.nullish(),
							updated_at: json.nullish(),
							attributes: json.nullish(),
						})
						.nullish(),
				}),
			),
			total_count: z.number().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'members.list': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: identifier.nullish(),
					roles: z.array(json).nullish(),
					permissions: z.array(json).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					user: z
						.looseObject({
							id: json.nullish(),
							type: json.nullish(),
							email: json.nullish(),
							mfa_on_login_enabled: json.nullish(),
							virtual_user: json.nullish(),
							service_account_user: json.nullish(),
							disabled_at: json.nullish(),
							nickname: json.nullish(),
							picture: json.nullish(),
							classic: json.nullish(),
						})
						.nullish(),
					invite: z
						.looseObject({ email: json.nullish(), expires_at: json.nullish() })
						.nullish(),
					status: z.string().nullish(),
					metadata: z.record(z.string(), json).nullish(),
					attributes: z.record(z.string(), json).nullish(),
				}),
			),
			total_count: z.number().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'members.create': z
		.looseObject({
			id: identifier.nullish(),
			roles: z.array(z.string()).nullish(),
			permissions: z.array(z.string()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			user: z
				.looseObject({
					id: identifier.nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					mfa_on_login_enabled: z.boolean().nullish(),
					virtual_user: z.boolean().nullish(),
					service_account_user: z.boolean().nullish(),
					disabled_at: z.string().nullish(),
					nickname: z.string().nullish(),
					picture: z.string().nullish(),
					classic: z.looseObject({ user_id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			invite: z
				.looseObject({
					email: z.string().nullish(),
					expires_at: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
			metadata: z.record(z.string(), json).nullish(),
			attributes: z.record(z.string(), json).nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'members.get': z
		.looseObject({
			id: identifier.nullish(),
			roles: z.array(z.string()).nullish(),
			permissions: z.array(z.string()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			user: z
				.looseObject({
					id: identifier.nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					mfa_on_login_enabled: z.boolean().nullish(),
					virtual_user: z.boolean().nullish(),
					service_account_user: z.boolean().nullish(),
					disabled_at: z.string().nullish(),
					nickname: z.string().nullish(),
					picture: z.string().nullish(),
					classic: z.looseObject({ user_id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			invite: z
				.looseObject({
					email: z.string().nullish(),
					expires_at: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
			metadata: z.record(z.string(), json).nullish(),
			attributes: z.record(z.string(), json).nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'members.update': z
		.looseObject({
			id: identifier.nullish(),
			roles: z.array(z.string()).nullish(),
			permissions: z.array(z.string()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			user: z
				.looseObject({
					id: identifier.nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					mfa_on_login_enabled: z.boolean().nullish(),
					virtual_user: z.boolean().nullish(),
					service_account_user: z.boolean().nullish(),
					disabled_at: z.string().nullish(),
					nickname: z.string().nullish(),
					picture: z.string().nullish(),
					classic: z.looseObject({ user_id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			invite: z
				.looseObject({
					email: z.string().nullish(),
					expires_at: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
			metadata: z.record(z.string(), json).nullish(),
			attributes: z.record(z.string(), json).nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'members.remove': done,
	'roles.list': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					permissions: z.array(json).nullish(),
					is_predefined: z.boolean().nullish(),
					metadata: z.record(z.string(), json).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		})
		.refine((value) => Object.keys(value).length > 0),
	'roles.create': z
		.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			permissions: z.array(z.string()).nullish(),
			is_predefined: z.boolean().nullish(),
			metadata: z.record(z.string(), json).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'roles.get': z
		.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			permissions: z.array(z.string()).nullish(),
			is_predefined: z.boolean().nullish(),
			metadata: z.record(z.string(), json).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'roles.remove': done,
	'roles.update': z
		.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			permissions: z.array(z.string()).nullish(),
			is_predefined: z.boolean().nullish(),
			metadata: z.record(z.string(), json).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'merchants.get': z
		.looseObject({
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			merchant_code: z.string().nullish(),
			organization_id: identifier.nullish(),
			business_type: z.string().nullish(),
			company: z
				.looseObject({
					name: z.string().nullish(),
					merchant_category_code: z.string().nullish(),
					legal_type: z.string().nullish(),
					address: z
						.looseObject({
							street_address: z.array(json).nullish(),
							street_name: z.string().nullish(),
							building_number: z.string().nullish(),
							additional_address_lines: z.array(json).nullish(),
							post_code: z.string().nullish(),
							country: z.string().nullish(),
							city: z.string().nullish(),
							locality: z.string().nullish(),
							province: z.string().nullish(),
							region: z.string().nullish(),
							county: z.string().nullish(),
							autonomous_community: z.string().nullish(),
							post_town: z.string().nullish(),
							state: z.string().nullish(),
							neighborhood: z.string().nullish(),
							commune: z.string().nullish(),
							department: z.string().nullish(),
							municipality: z.string().nullish(),
							district: z.string().nullish(),
							zip_code: z.string().nullish(),
							eircode: z.string().nullish(),
						})
						.nullish(),
					trading_address: z
						.looseObject({
							street_address: z.array(json).nullish(),
							street_name: z.string().nullish(),
							building_number: z.string().nullish(),
							additional_address_lines: z.array(json).nullish(),
							post_code: z.string().nullish(),
							country: z.string().nullish(),
							city: z.string().nullish(),
							locality: z.string().nullish(),
							province: z.string().nullish(),
							region: z.string().nullish(),
							county: z.string().nullish(),
							autonomous_community: z.string().nullish(),
							post_town: z.string().nullish(),
							state: z.string().nullish(),
							neighborhood: z.string().nullish(),
							commune: z.string().nullish(),
							department: z.string().nullish(),
							municipality: z.string().nullish(),
							district: z.string().nullish(),
							zip_code: z.string().nullish(),
							eircode: z.string().nullish(),
						})
						.nullish(),
					identifiers: z
						.array(
							z.looseObject({ ref: json.nullish(), value: json.nullish() }),
						)
						.nullish(),
					phone_number: z.string().nullish(),
					website: z.string().nullish(),
					attributes: z.record(z.string(), z.string()).nullish(),
				})
				.nullish(),
			country: z.string().nullish(),
			business_profile: z
				.looseObject({
					name: z.string().nullish(),
					dynamic_descriptor: z.string().nullish(),
					website: z.string().nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					address: z
						.looseObject({
							street_address: z.array(json).nullish(),
							street_name: z.string().nullish(),
							building_number: z.string().nullish(),
							additional_address_lines: z.array(json).nullish(),
							post_code: z.string().nullish(),
							country: z.string().nullish(),
							city: z.string().nullish(),
							locality: z.string().nullish(),
							province: z.string().nullish(),
							region: z.string().nullish(),
							county: z.string().nullish(),
							autonomous_community: z.string().nullish(),
							post_town: z.string().nullish(),
							state: z.string().nullish(),
							neighborhood: z.string().nullish(),
							commune: z.string().nullish(),
							department: z.string().nullish(),
							municipality: z.string().nullish(),
							district: z.string().nullish(),
							zip_code: z.string().nullish(),
							eircode: z.string().nullish(),
						})
						.nullish(),
					branding: z
						.looseObject({
							footer_text: z.string().nullish(),
							icon: z.string().nullish(),
							logo: z.string().nullish(),
							hero: z.string().nullish(),
							primary_color: z.string().nullish(),
							primary_color_fg: z.string().nullish(),
							secondary_color: z.string().nullish(),
							secondary_color_fg: z.string().nullish(),
							background_color: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			avatar: z.string().nullish(),
			alias: z.string().nullish(),
			default_currency: z.string().nullish(),
			default_locale: z.string().nullish(),
			sandbox: z.boolean().nullish(),
			meta: z.record(z.string(), z.string()).nullish(),
			classic: z.looseObject({ id: identifier.nullish() }).nullish(),
			version: z.string().nullish(),
			change_status: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'persons.list': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: identifier.nullish(),
					user_id: identifier.nullish(),
					birthdate: z.string().nullish(),
					given_name: z.string().nullish(),
					family_name: z.string().nullish(),
					phone_number: z.string().nullish(),
					relationships: z.array(json).nullish(),
					ownership: z.looseObject({ share: json.nullish() }).nullish(),
					address: z
						.looseObject({
							street_address: json.nullish(),
							street_name: json.nullish(),
							building_number: json.nullish(),
							additional_address_lines: json.nullish(),
							post_code: json.nullish(),
							country: json.nullish(),
							city: json.nullish(),
							locality: json.nullish(),
							province: json.nullish(),
							region: json.nullish(),
							county: json.nullish(),
							autonomous_community: json.nullish(),
							post_town: json.nullish(),
							state: json.nullish(),
							neighborhood: json.nullish(),
							commune: json.nullish(),
							department: json.nullish(),
							municipality: json.nullish(),
							district: json.nullish(),
							zip_code: json.nullish(),
							eircode: json.nullish(),
						})
						.nullish(),
					identifiers: z.array(json).nullish(),
					citizenship: z.string().nullish(),
					nationality: z.string().nullish(),
					country_of_residence: z.string().nullish(),
					attributes: z.record(z.string(), json).nullish(),
					version: z.string().nullish(),
					change_status: z.string().nullish(),
				}),
			),
		})
		.refine((value) => Object.keys(value).length > 0),
	'persons.get': z
		.looseObject({
			id: identifier.nullish(),
			user_id: identifier.nullish(),
			birthdate: z.string().nullish(),
			given_name: z.string().nullish(),
			family_name: z.string().nullish(),
			phone_number: z.string().nullish(),
			relationships: z.array(z.string()).nullish(),
			ownership: z.looseObject({ share: z.number().nullish() }).nullish(),
			address: z
				.looseObject({
					street_address: z.array(z.string()).nullish(),
					street_name: z.string().nullish(),
					building_number: z.string().nullish(),
					additional_address_lines: z.array(z.string()).nullish(),
					post_code: z.string().nullish(),
					country: z.string().nullish(),
					city: z.string().nullish(),
					locality: z.string().nullish(),
					province: z.string().nullish(),
					region: z.string().nullish(),
					county: z.string().nullish(),
					autonomous_community: z.string().nullish(),
					post_town: z.string().nullish(),
					state: z.string().nullish(),
					neighborhood: z.string().nullish(),
					commune: z.string().nullish(),
					department: z.string().nullish(),
					municipality: z.string().nullish(),
					district: z.string().nullish(),
					zip_code: z.string().nullish(),
					eircode: z.string().nullish(),
				})
				.nullish(),
			identifiers: z
				.array(
					z.looseObject({
						ref: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			citizenship: z.string().nullish(),
			nationality: z.string().nullish(),
			country_of_residence: z.string().nullish(),
			attributes: z.record(z.string(), z.string()).nullish(),
			version: z.string().nullish(),
			change_status: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'readers.list': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					device: z
						.looseObject({ identifier: json.nullish(), model: json.nullish() })
						.nullish(),
					metadata: z.record(z.string(), json).nullish(),
					service_account_id: identifier.nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		})
		.refine((value) => Object.keys(value).length > 0),
	'readers.pair': z
		.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			device: z
				.looseObject({
					identifier: z.string().nullish(),
					model: z.string().nullish(),
				})
				.nullish(),
			metadata: z.record(z.string(), json).nullish(),
			service_account_id: identifier.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'readers.get': z
		.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			device: z
				.looseObject({
					identifier: z.string().nullish(),
					model: z.string().nullish(),
				})
				.nullish(),
			metadata: z.record(z.string(), json).nullish(),
			service_account_id: identifier.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'readers.unpair': done,
	'readers.update': z
		.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			device: z
				.looseObject({
					identifier: z.string().nullish(),
					model: z.string().nullish(),
				})
				.nullish(),
			metadata: z.record(z.string(), json).nullish(),
			service_account_id: identifier.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'readers.rename': z
		.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			device: z
				.looseObject({
					identifier: z.string().nullish(),
					model: z.string().nullish(),
				})
				.nullish(),
			metadata: z.record(z.string(), json).nullish(),
			service_account_id: identifier.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'sales.list': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: identifier.nullish(),
					user_id: identifier.nullish(),
					currency: z
						.looseObject({ code: json.nullish(), scale: json.nullish() })
						.nullish(),
					name: z.string().nullish(),
					note: z.string().nullish(),
					items: z.array(json).nullish(),
					price: z
						.looseObject({
							net_amount: json.nullish(),
							gross_amount: json.nullish(),
							cart_discounts: json.nullish(),
							taxes: json.nullish(),
						})
						.nullish(),
					tax_mode: z.string().nullish(),
					source: z
						.looseObject({
							channel: json.nullish(),
							sub_channel: json.nullish(),
							external_id: json.nullish(),
							external_sub_channel_id: json.nullish(),
						})
						.nullish(),
					payments: z.array(json).nullish(),
					created_at: z.string().nullish(),
					closed_at: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
			pagination_token: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'sales.search': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: identifier.nullish(),
					user_id: identifier.nullish(),
					state: z.string().nullish(),
					name: z.string().nullish(),
					tax_mode: z.string().nullish(),
					currency: z
						.looseObject({ code: json.nullish(), scale: json.nullish() })
						.nullish(),
					total_amount: z.number().nullish(),
					created_at: z.string().nullish(),
					closed_at: z.string().nullish(),
				}),
			),
			pagination_token: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'sales.get': z
		.looseObject({
			id: identifier.nullish(),
			user_id: identifier.nullish(),
			currency: z
				.looseObject({
					code: z.string().nullish(),
					scale: z.number().nullish(),
				})
				.nullish(),
			name: z.string().nullish(),
			note: z.string().nullish(),
			items: z.array(
				z.looseObject({
					id: identifier.nullish(),
					type: z.string().nullish(),
					name: z.string().nullish(),
					quantity: z.number().nullish(),
					unit_of_measure: z
						.looseObject({
							group_id: json.nullish(),
							unit_id: json.nullish(),
							unit_ratio: json.nullish(),
						})
						.nullish(),
					service_type: z.string().nullish(),
					note: z.string().nullish(),
					price: z
						.looseObject({
							unit_amount: json.nullish(),
							total_net_amount: json.nullish(),
							total_gross_amount: json.nullish(),
							taxes: json.nullish(),
							discounts: json.nullish(),
							total_net_amount_final: json.nullish(),
							total_gross_amount_final: json.nullish(),
							taxes_final: json.nullish(),
						})
						.nullish(),
					categories: z.array(json).nullish(),
					modifiers: z.array(json).nullish(),
					references: z
						.looseObject({
							catalog_source: json.nullish(),
							catalog_reference: json.nullish(),
							external_id: json.nullish(),
							sku: json.nullish(),
						})
						.nullish(),
					features: z.array(json).nullish(),
				}),
			),
			price: z
				.looseObject({
					net_amount: z.number().nullish(),
					gross_amount: z.number().nullish(),
					cart_discounts: z
						.array(
							z.looseObject({
								id: json.nullish(),
								description: json.nullish(),
								level: json.nullish(),
								source: json.nullish(),
								value: json.nullish(),
								net_amount: json.nullish(),
								gross_amount: json.nullish(),
								tax_amount: json.nullish(),
							}),
						)
						.nullish(),
					taxes: z
						.array(
							z.looseObject({
								id: json.nullish(),
								name: json.nullish(),
								percentage: json.nullish(),
								net_amount: json.nullish(),
								gross_amount: json.nullish(),
								tax_amount: json.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			tax_mode: z.string().nullish(),
			source: z
				.looseObject({
					channel: z.string().nullish(),
					sub_channel: z.string().nullish(),
					external_id: identifier.nullish(),
					external_sub_channel_id: identifier.nullish(),
				})
				.nullish(),
			payments: z
				.array(
					z.looseObject({
						method: z.string().nullish(),
						reference: z.string().nullish(),
						type: z.string().nullish(),
						amount: z.number().nullish(),
						status: z.string().nullish(),
						apm_type: z.string().nullish(),
						card: z
							.looseObject({
								brand: json.nullish(),
								type: json.nullish(),
								last_4_digits: json.nullish(),
							})
							.nullish(),
						gift_card: z.looseObject({ id: json.nullish() }).nullish(),
						processed_at: z.string().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			closed_at: z.string().nullish(),
			state: z.string().nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'readers.startCheckout': z
		.looseObject({
			data: z
				.looseObject({
					checkout_id: identifier.nullish(),
					client_transaction_id: identifier.nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'readers.status': z
		.looseObject({
			data: z
				.looseObject({
					battery_level: z.number().nullish(),
					battery_temperature: z.number().nullish(),
					connection_type: z.string().nullish(),
					firmware_version: z.string().nullish(),
					last_activity: z.string().nullish(),
					state: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'readers.getSettings': z
		.looseObject({
			data: z
				.looseObject({
					menu_lock: z
						.looseObject({
							enabled: z.boolean().nullish(),
							passcode: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
	'readers.updateSettings': z
		.looseObject({
			data: z
				.looseObject({
					menu_lock: z
						.looseObject({
							enabled: z.boolean().nullish(),
							passcode: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0)
		.nullable(),
	'readers.terminateCheckout': done,
	'readers.getCheckout': z
		.looseObject({
			data: z
				.looseObject({
					card_type: z.string().nullish(),
					checkout_id: identifier.nullish(),
					client_transaction_id: identifier.nullish(),
					created_at: z.string().nullish(),
					installments: z.number().nullish(),
					payment_failure_reason: z.string().nullish(),
					payment_status: z.string().nullish(),
					payment_type: z.string().nullish(),
					reader_firmware_version: z.string().nullish(),
					reader_serial_number: z.string().nullish(),
					status: z.string().nullish(),
					total_amount: z
						.looseObject({
							currency: z.string().nullish(),
							value: z.number().nullish(),
						})
						.nullish(),
					updated_at: z.string().nullish(),
					valid_until: z.string().nullish(),
				})
				.nullish(),
		})
		.refine((value) => Object.keys(value).length > 0),
};
