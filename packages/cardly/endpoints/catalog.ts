// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'account.getBalance': define(
		'GET',
		'/account/balance',
		{},
		z.object({
			data: z
				.looseObject({
					balance: z.number().nullish(),
					giftCredit: z
						.looseObject({
							balance: z.number().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{},
	),
	'account.listCreditHistory': define(
		'GET',
		'/account/credit-history',
		{
			'effectiveTime.lt': z.string().optional(),
			'effectiveTime.lte': z.string().optional(),
			'effectiveTime.gt': z.string().optional(),
			'effectiveTime.gte': z.string().optional(),
			limit: z.int().positive().optional(),
			page: z.int().positive().optional(),
			offset: z.int().nonnegative().optional(),
		},
		z.object({
			data: z
				.looseObject({
					meta: z
						.looseObject({
							orderBy: z.string().nullish(),
							orderDirection: z.string().nullish(),
							startRecord: z.number().nullish(),
							lastRecord: z.number().nullish(),
							limit: z.number().nullish(),
							page: z.number().nullish(),
							offset: z.number().nullish(),
							totalRecords: z.number().nullish(),
						})
						.nullish(),
					results: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								orderId: z.string().nullish(),
								transactionId: z.string().nullish(),
								type: z.string().nullish(),
								typeCode: z.string().nullish(),
								change: z.number().nullish(),
								newBalance: z.number().nullish(),
								effectiveTime: z.string().nullish(),
								notes: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{
			query: [
				'effectiveTime.lt',
				'effectiveTime.lte',
				'effectiveTime.gt',
				'effectiveTime.gte',
				'limit',
				'page',
				'offset',
			],
		},
	),
	'account.listGiftCreditHistory': define(
		'GET',
		'/account/gift-credit-history',
		{
			'effectiveTime.lt': z.string().optional(),
			'effectiveTime.lte': z.string().optional(),
			'effectiveTime.gt': z.string().optional(),
			'effectiveTime.gte': z.string().optional(),
			limit: z.int().positive().optional(),
			page: z.int().positive().optional(),
			offset: z.int().nonnegative().optional(),
		},
		z.object({
			data: z
				.looseObject({
					meta: z
						.looseObject({
							orderBy: z.string().nullish(),
							orderDirection: z.string().nullish(),
							startRecord: z.number().nullish(),
							lastRecord: z.number().nullish(),
							limit: z.number().nullish(),
							page: z.number().nullish(),
							offset: z.number().nullish(),
							totalRecords: z.number().nullish(),
						})
						.nullish(),
					results: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								orderId: z.string().nullish(),
								transactionId: z.string().nullish(),
								type: z.string().nullish(),
								typeCode: z.string().nullish(),
								change: z.number().nullish(),
								changeNet: z.number().nullish(),
								changeTax: z.number().nullish(),
								newBalance: z.number().nullish(),
								effectiveTime: z.string().nullish(),
								notes: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{
			query: [
				'effectiveTime.lt',
				'effectiveTime.lte',
				'effectiveTime.gt',
				'effectiveTime.gte',
				'limit',
				'page',
				'offset',
			],
		},
	),
	'artwork.list': define(
		'GET',
		'/art',
		{
			ownOnly: z.boolean().optional(),
			limit: z.int().positive().optional(),
			page: z.int().positive().optional(),
			offset: z.int().nonnegative().optional(),
		},
		z.object({
			data: z
				.looseObject({
					meta: z
						.looseObject({
							orderBy: z.string().nullish(),
							orderDirection: z.string().nullish(),
							startRecord: z.number().nullish(),
							lastRecord: z.number().nullish(),
							limit: z.number().nullish(),
							page: z.number().nullish(),
							offset: z.number().nullish(),
							totalRecords: z.number().nullish(),
						})
						.nullish(),
					results: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								revision: z.number().nullish(),
								name: z.string().nullish(),
								slug: z.string().nullish(),
								fullPath: z.string().nullish(),
								description: z.string().nullish(),
								artwork: z.array(z.string().nullable()).nullish(),
								media: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										description: z.unknown().nullish(),
										creditCost: z.unknown().nullish(),
										pages: z.unknown().nullish(),
										dimensions: z.unknown().nullish(),
										bleed: z.unknown().nullish(),
										art: z.unknown().nullish(),
									})
									.nullish(),
								createdAt: z.string().nullish(),
								updatedAt: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ query: ['ownOnly', 'limit', 'page', 'offset'] },
	),
	'artwork.create': define(
		'POST',
		'/art',
		{
			body: z.strictObject({
				media: z.guid(),
				name: z.string(),
				description: z.string().optional(),
				artwork: z
					.array(z.strictObject({ page: z.int(), image: z.string() }))
					.min(1),
			}),
			idempotencyKey: z
				.string()
				.regex(/^[\x21-\x7e]+$/)
				.max(64)
				.optional(),
		},
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					revision: z.number().nullish(),
					name: z.string().nullish(),
					slug: z.string().nullish(),
					fullPath: z.string().nullish(),
					description: z.string().nullish(),
					artwork: z.array(z.string().nullable()).nullish(),
					media: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							description: z.string().nullish(),
							creditCost: z.number().nullish(),
							pages: z.number().nullish(),
							dimensions: z
								.looseObject({
									mm: z
										.looseObject({
											height: z.unknown().nullish(),
											width: z.unknown().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							bleed: z
								.looseObject({
									mm: z
										.looseObject({
											x: z.unknown().nullish(),
											y: z.unknown().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							art: z
								.looseObject({
									px: z
										.looseObject({
											innerHeight: z.unknown().nullish(),
											innerWidth: z.unknown().nullish(),
											height: z.unknown().nullish(),
											width: z.unknown().nullish(),
										})
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ body: true },
	),
	'artwork.get': define(
		'GET',
		'/art/{id}',
		{ id: z.guid() },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					revision: z.number().nullish(),
					name: z.string().nullish(),
					slug: z.string().nullish(),
					fullPath: z.string().nullish(),
					description: z.string().nullish(),
					artwork: z.array(z.string().nullable()).nullish(),
					media: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							description: z.string().nullish(),
							creditCost: z.number().nullish(),
							pages: z.number().nullish(),
							dimensions: z
								.looseObject({
									mm: z
										.looseObject({
											height: z.unknown().nullish(),
											width: z.unknown().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							bleed: z
								.looseObject({
									mm: z
										.looseObject({
											x: z.unknown().nullish(),
											y: z.unknown().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							art: z
								.looseObject({
									px: z
										.looseObject({
											innerHeight: z.unknown().nullish(),
											innerWidth: z.unknown().nullish(),
											height: z.unknown().nullish(),
											width: z.unknown().nullish(),
										})
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{},
	),
	'artwork.update': define(
		'POST',
		'/art/{id}',
		{
			id: z.guid(),
			body: z.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				artwork: z
					.array(z.strictObject({ page: z.int(), image: z.string() }))
					.min(1)
					.optional(),
			}),
			idempotencyKey: z
				.string()
				.regex(/^[\x21-\x7e]+$/)
				.max(64)
				.optional(),
		},
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					revision: z.number().nullish(),
					name: z.string().nullish(),
					slug: z.string().nullish(),
					fullPath: z.string().nullish(),
					description: z.string().nullish(),
					artwork: z.array(z.string().nullable()).nullish(),
					media: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							description: z.string().nullish(),
							creditCost: z.number().nullish(),
							pages: z.number().nullish(),
							dimensions: z
								.looseObject({
									mm: z
										.looseObject({
											height: z.unknown().nullish(),
											width: z.unknown().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							bleed: z
								.looseObject({
									mm: z
										.looseObject({
											x: z.unknown().nullish(),
											y: z.unknown().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							art: z
								.looseObject({
									px: z
										.looseObject({
											innerHeight: z.unknown().nullish(),
											innerWidth: z.unknown().nullish(),
											height: z.unknown().nullish(),
											width: z.unknown().nullish(),
										})
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ body: true },
	),
	'artwork.delete': define(
		'DELETE',
		'/art/{id}',
		{ id: z.guid() },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					revision: z.number().nullish(),
					name: z.string().nullish(),
					slug: z.string().nullish(),
					fullPath: z.string().nullish(),
					description: z.string().nullish(),
					artwork: z.array(z.string().nullable()).nullish(),
					media: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							description: z.string().nullish(),
							creditCost: z.number().nullish(),
							pages: z.number().nullish(),
							dimensions: z
								.looseObject({
									mm: z
										.looseObject({
											height: z.unknown().nullish(),
											width: z.unknown().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							bleed: z
								.looseObject({
									mm: z
										.looseObject({
											x: z.unknown().nullish(),
											y: z.unknown().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							art: z
								.looseObject({
									px: z
										.looseObject({
											innerHeight: z.unknown().nullish(),
											innerWidth: z.unknown().nullish(),
											height: z.unknown().nullish(),
											width: z.unknown().nullish(),
										})
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{},
	),
	'contactLists.list': define(
		'GET',
		'/contact-lists',
		{
			limit: z.int().positive().optional(),
			page: z.int().positive().optional(),
		},
		z.object({
			data: z
				.looseObject({
					meta: z
						.looseObject({
							orderBy: z.string().nullish(),
							orderDirection: z.string().nullish(),
							startRecord: z.number().nullish(),
							lastRecord: z.number().nullish(),
							limit: z.number().nullish(),
							page: z.number().nullish(),
							offset: z.number().nullish(),
							totalRecords: z.number().nullish(),
						})
						.nullish(),
					results: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								status: z.string().nullish(),
								contacts: z.number().nullish(),
								automations: z.number().nullish(),
								fields: z
									.array(
										z.looseObject({
											id: z.unknown().nullish(),
											code: z.unknown().nullish(),
											name: z.unknown().nullish(),
											description: z.unknown().nullish(),
											type: z.unknown().nullish(),
											status: z.unknown().nullish(),
										}),
									)
									.nullish(),
								rules: z
									.array(
										z.looseObject({
											id: z.unknown().nullish(),
											fieldId: z.unknown().nullish(),
											cardArt: z.unknown().nullish(),
											templateId: z.unknown().nullish(),
											enabled: z.unknown().nullish(),
											name: z.unknown().nullish(),
											description: z.unknown().nullish(),
											operator: z.unknown().nullish(),
											value: z.unknown().nullish(),
											annual: z.unknown().nullish(),
											bindings: z.unknown().nullish(),
										}),
									)
									.nullish(),
								validation: z
									.looseObject({
										pending: z.number().nullish(),
										requireAction: z.number().nullish(),
										validated: z.number().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ query: ['limit', 'page'] },
	),
	'contactLists.create': define(
		'POST',
		'/contact-lists',
		{
			body: z.strictObject({
				name: z.string(),
				description: z.string().optional(),
				fields: z
					.array(
						z.strictObject({
							name: z.string(),
							description: z.string().optional(),
							type: z.enum(['text', 'date', 'number', 'url']),
						}),
					)
					.optional(),
			}),
			idempotencyKey: z
				.string()
				.regex(/^[\x21-\x7e]+$/)
				.max(64)
				.optional(),
		},
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					status: z.string().nullish(),
					contacts: z.number().nullish(),
					automations: z.number().nullish(),
					fields: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								code: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								type: z.string().nullish(),
								status: z.string().nullish(),
							}),
						)
						.nullish(),
					rules: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								fieldId: z.string().nullish(),
								cardArt: z
									.array(
										z.looseObject({
											id: z.unknown().nullish(),
											revision: z.unknown().nullish(),
											name: z.unknown().nullish(),
											slug: z.unknown().nullish(),
											fullPath: z.unknown().nullish(),
											description: z.unknown().nullish(),
											artwork: z.unknown().nullish(),
											media: z.unknown().nullish(),
											createdAt: z.unknown().nullish(),
											updatedAt: z.unknown().nullish(),
										}),
									)
									.nullish(),
								templateId: z.string().nullish(),
								enabled: z.boolean().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								operator: z.string().nullish(),
								value: z.number().nullish(),
								annual: z.boolean().nullish(),
								bindings: z
									.looseObject({
										name: z.string().nullish(),
										format: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					validation: z
						.looseObject({
							pending: z.number().nullish(),
							requireAction: z.number().nullish(),
							validated: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ body: true },
	),
	'contactLists.get': define(
		'GET',
		'/contact-lists/{id}',
		{ id: z.guid() },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					status: z.string().nullish(),
					contacts: z.number().nullish(),
					automations: z.number().nullish(),
					fields: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								code: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								type: z.string().nullish(),
								status: z.string().nullish(),
							}),
						)
						.nullish(),
					rules: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								fieldId: z.string().nullish(),
								cardArt: z
									.array(
										z.looseObject({
											id: z.unknown().nullish(),
											revision: z.unknown().nullish(),
											name: z.unknown().nullish(),
											slug: z.unknown().nullish(),
											fullPath: z.unknown().nullish(),
											description: z.unknown().nullish(),
											artwork: z.unknown().nullish(),
											media: z.unknown().nullish(),
											createdAt: z.unknown().nullish(),
											updatedAt: z.unknown().nullish(),
										}),
									)
									.nullish(),
								templateId: z.string().nullish(),
								enabled: z.boolean().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								operator: z.string().nullish(),
								value: z.number().nullish(),
								annual: z.boolean().nullish(),
								bindings: z
									.looseObject({
										name: z.string().nullish(),
										format: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					validation: z
						.looseObject({
							pending: z.number().nullish(),
							requireAction: z.number().nullish(),
							validated: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{},
	),
	'contactLists.delete': define(
		'DELETE',
		'/contact-lists/{id}',
		{ id: z.guid() },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					status: z.string().nullish(),
					contacts: z.number().nullish(),
					automations: z.number().nullish(),
					fields: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								code: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								type: z.string().nullish(),
								status: z.string().nullish(),
							}),
						)
						.nullish(),
					rules: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								fieldId: z.string().nullish(),
								cardArt: z
									.array(
										z.looseObject({
											id: z.unknown().nullish(),
											revision: z.unknown().nullish(),
											name: z.unknown().nullish(),
											slug: z.unknown().nullish(),
											fullPath: z.unknown().nullish(),
											description: z.unknown().nullish(),
											artwork: z.unknown().nullish(),
											media: z.unknown().nullish(),
											createdAt: z.unknown().nullish(),
											updatedAt: z.unknown().nullish(),
										}),
									)
									.nullish(),
								templateId: z.string().nullish(),
								enabled: z.boolean().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								operator: z.string().nullish(),
								value: z.number().nullish(),
								annual: z.boolean().nullish(),
								bindings: z
									.looseObject({
										name: z.string().nullish(),
										format: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					validation: z
						.looseObject({
							pending: z.number().nullish(),
							requireAction: z.number().nullish(),
							validated: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{},
	),
	'contacts.list': define(
		'GET',
		'/contact-lists/{listId}/contacts',
		{
			listId: z.guid(),
			limit: z.int().positive().optional(),
			page: z.int().positive().optional(),
		},
		z.object({
			data: z
				.looseObject({
					meta: z
						.looseObject({
							orderBy: z.string().nullish(),
							orderDirection: z.string().nullish(),
							startRecord: z.number().nullish(),
							lastRecord: z.number().nullish(),
							limit: z.number().nullish(),
							page: z.number().nullish(),
							offset: z.number().nullish(),
							totalRecords: z.number().nullish(),
						})
						.nullish(),
					results: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								externalId: z.string().nullish(),
								contactListId: z.string().nullish(),
								status: z.string().nullish(),
								firstName: z.string().nullish(),
								lastName: z.string().nullish(),
								fullName: z.string().nullish(),
								email: z.string().nullish(),
								company: z.string().nullish(),
								address: z.string().nullish(),
								address2: z.string().nullish(),
								locality: z.string().nullish(),
								adminAreaLevel1: z.string().nullish(),
								country: z.string().nullish(),
								postcode: z.union([z.string(), z.number()]).nullish(),
								latitude: z.number().nullish(),
								longitude: z.number().nullish(),
								rawAddress: z.string().nullish(),
								requiresAction: z.boolean().nullish(),
								fields: z.record(z.string(), z.json()).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ query: ['limit', 'page'] },
	),
	'contacts.create': define(
		'POST',
		'/contact-lists/{listId}/contacts',
		{
			listId: z.guid(),
			body: z.strictObject({
				externalId: z.string().optional(),
				firstName: z.string(),
				lastName: z.string().optional(),
				email: z.string().optional(),
				company: z.string().optional(),
				address: z.string(),
				address2: z.string().optional(),
				locality: z.string(),
				region: z.string(),
				country: z.string(),
				postcode: z.string(),
				fields: z.record(z.string(), z.json()).optional(),
			}),
			idempotencyKey: z
				.string()
				.regex(/^[\x21-\x7e]+$/)
				.max(64)
				.optional(),
		},
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					externalId: z.string().nullish(),
					contactListId: z.string().nullish(),
					status: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					fullName: z.string().nullish(),
					email: z.string().nullish(),
					company: z.string().nullish(),
					address: z.string().nullish(),
					address2: z.string().nullish(),
					locality: z.string().nullish(),
					adminAreaLevel1: z.string().nullish(),
					country: z.string().nullish(),
					postcode: z.union([z.string(), z.number()]).nullish(),
					latitude: z.number().nullish(),
					longitude: z.number().nullish(),
					rawAddress: z.string().nullish(),
					requiresAction: z.boolean().nullish(),
					fields: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ body: true },
	),
	'contacts.deleteByIdentifier': define(
		'DELETE',
		'/contact-lists/{listId}/contacts',
		{
			listId: z.guid(),
			body: z
				.strictObject({
					email: z.string().optional(),
					externalId: z.string().optional(),
				})
				.refine((body) => Boolean(body.email || body.externalId), {
					message: 'Supply an email or external ID.',
				}),
		},
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					externalId: z.string().nullish(),
					contactListId: z.string().nullish(),
					status: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					fullName: z.string().nullish(),
					email: z.string().nullish(),
					company: z.string().nullish(),
					address: z.string().nullish(),
					address2: z.string().nullish(),
					locality: z.string().nullish(),
					adminAreaLevel1: z.string().nullish(),
					country: z.string().nullish(),
					postcode: z.union([z.string(), z.number()]).nullish(),
					latitude: z.number().nullish(),
					longitude: z.number().nullish(),
					rawAddress: z.string().nullish(),
					requiresAction: z.boolean().nullish(),
					fields: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ body: true },
	),
	'contacts.get': define(
		'GET',
		'/contact-lists/{listId}/contacts/{id}',
		{ listId: z.guid(), id: z.guid() },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					externalId: z.string().nullish(),
					contactListId: z.string().nullish(),
					status: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					fullName: z.string().nullish(),
					email: z.string().nullish(),
					company: z.string().nullish(),
					address: z.string().nullish(),
					address2: z.string().nullish(),
					locality: z.string().nullish(),
					adminAreaLevel1: z.string().nullish(),
					country: z.string().nullish(),
					postcode: z.union([z.string(), z.number()]).nullish(),
					latitude: z.number().nullish(),
					longitude: z.number().nullish(),
					rawAddress: z.string().nullish(),
					requiresAction: z.boolean().nullish(),
					fields: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{},
	),
	'contacts.update': define(
		'POST',
		'/contact-lists/{listId}/contacts/{id}',
		{
			listId: z.guid(),
			id: z.guid(),
			body: z.strictObject({
				externalId: z.string().optional(),
				firstName: z.string().optional(),
				lastName: z.string().optional(),
				email: z.string().optional(),
				company: z.string().optional(),
				address: z.string().optional(),
				address2: z.string().optional(),
				locality: z.string().optional(),
				region: z.string().optional(),
				country: z.string().optional(),
				postcode: z.string().optional(),
				fields: z.record(z.string(), z.json()).optional(),
			}),
			idempotencyKey: z
				.string()
				.regex(/^[\x21-\x7e]+$/)
				.max(64)
				.optional(),
		},
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					externalId: z.string().nullish(),
					contactListId: z.string().nullish(),
					status: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					fullName: z.string().nullish(),
					email: z.string().nullish(),
					company: z.string().nullish(),
					address: z.string().nullish(),
					address2: z.string().nullish(),
					locality: z.string().nullish(),
					adminAreaLevel1: z.string().nullish(),
					country: z.string().nullish(),
					postcode: z.union([z.string(), z.number()]).nullish(),
					latitude: z.number().nullish(),
					longitude: z.number().nullish(),
					rawAddress: z.string().nullish(),
					requiresAction: z.boolean().nullish(),
					fields: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ body: true },
	),
	'contacts.delete': define(
		'DELETE',
		'/contact-lists/{listId}/contacts/{id}',
		{ listId: z.guid(), id: z.guid() },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					externalId: z.string().nullish(),
					contactListId: z.string().nullish(),
					status: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					fullName: z.string().nullish(),
					email: z.string().nullish(),
					company: z.string().nullish(),
					address: z.string().nullish(),
					address2: z.string().nullish(),
					locality: z.string().nullish(),
					adminAreaLevel1: z.string().nullish(),
					country: z.string().nullish(),
					postcode: z.union([z.string(), z.number()]).nullish(),
					latitude: z.number().nullish(),
					longitude: z.number().nullish(),
					rawAddress: z.string().nullish(),
					requiresAction: z.boolean().nullish(),
					fields: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{},
	),
	'contacts.search': define(
		'GET',
		'/contact-lists/{listId}/contacts/find',
		{ listId: z.guid(), query: z.string() },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					externalId: z.string().nullish(),
					contactListId: z.string().nullish(),
					status: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					fullName: z.string().nullish(),
					email: z.string().nullish(),
					company: z.string().nullish(),
					address: z.string().nullish(),
					address2: z.string().nullish(),
					locality: z.string().nullish(),
					adminAreaLevel1: z.string().nullish(),
					country: z.string().nullish(),
					postcode: z.union([z.string(), z.number()]).nullish(),
					latitude: z.number().nullish(),
					longitude: z.number().nullish(),
					rawAddress: z.string().nullish(),
					requiresAction: z.boolean().nullish(),
					fields: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ query: ['query'] },
	),
	'contacts.sync': define(
		'POST',
		'/contact-lists/{listId}/contacts/sync',
		{
			listId: z.guid(),
			body: z
				.strictObject({
					externalId: z.string().optional(),
					firstName: z.string(),
					lastName: z.string().optional(),
					email: z.string().optional(),
					company: z.string().optional(),
					address: z.string(),
					address2: z.string().optional(),
					locality: z.string(),
					region: z.string(),
					country: z.string(),
					postcode: z.string(),
					fields: z.record(z.string(), z.json()).optional(),
				})
				.refine((body) => Boolean(body.email || body.externalId), {
					message: 'Supply an email or external ID.',
				}),
			idempotencyKey: z
				.string()
				.regex(/^[\x21-\x7e]+$/)
				.max(64)
				.optional(),
		},
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					externalId: z.string().nullish(),
					contactListId: z.string().nullish(),
					status: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					fullName: z.string().nullish(),
					email: z.string().nullish(),
					company: z.string().nullish(),
					address: z.string().nullish(),
					address2: z.string().nullish(),
					locality: z.string().nullish(),
					adminAreaLevel1: z.string().nullish(),
					country: z.string().nullish(),
					postcode: z.union([z.string(), z.number()]).nullish(),
					latitude: z.number().nullish(),
					longitude: z.number().nullish(),
					rawAddress: z.string().nullish(),
					requiresAction: z.boolean().nullish(),
					fields: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ body: true },
	),
	'doodles.list': define(
		'GET',
		'/doodles',
		{
			organisationOnly: z.boolean().optional(),
			limit: z.int().positive().optional(),
			page: z.int().positive().optional(),
		},
		z.object({
			data: z
				.looseObject({
					meta: z
						.looseObject({
							orderBy: z.string().nullish(),
							orderDirection: z.string().nullish(),
							startRecord: z.number().nullish(),
							lastRecord: z.number().nullish(),
							limit: z.number().nullish(),
							page: z.number().nullish(),
							offset: z.number().nullish(),
							totalRecords: z.number().nullish(),
						})
						.nullish(),
					results: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								slug: z.string().nullish(),
								description: z.string().nullish(),
								image: z.string().nullish(),
								dimensions: z
									.looseObject({
										height: z.number().nullish(),
										width: z.number().nullish(),
									})
									.nullish(),
								restricted: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ query: ['organisationOnly', 'limit', 'page'] },
	),
	'fonts.list': define(
		'GET',
		'/fonts',
		{
			organisationOnly: z.boolean().optional(),
			limit: z.int().positive().optional(),
			page: z.int().positive().optional(),
		},
		z.object({
			data: z
				.looseObject({
					meta: z
						.looseObject({
							orderBy: z.string().nullish(),
							orderDirection: z.string().nullish(),
							startRecord: z.number().nullish(),
							lastRecord: z.number().nullish(),
							limit: z.number().nullish(),
							page: z.number().nullish(),
							offset: z.number().nullish(),
							totalRecords: z.number().nullish(),
						})
						.nullish(),
					results: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								category: z.string().nullish(),
								familyVariants: z.number().nullish(),
								canHumanise: z.boolean().nullish(),
								restricted: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ query: ['organisationOnly', 'limit', 'page'] },
	),
	'invitations.list': define(
		'GET',
		'/invitations',
		{
			acceptedOnly: z.boolean().optional(),
			expiredOnly: z.boolean().optional(),
			includeAccepted: z.boolean().optional(),
			limit: z.int().positive().optional(),
			page: z.int().positive().optional(),
		},
		z.object({
			data: z
				.looseObject({
					meta: z
						.looseObject({
							orderBy: z.string().nullish(),
							orderDirection: z.string().nullish(),
							startRecord: z.number().nullish(),
							lastRecord: z.number().nullish(),
							limit: z.number().nullish(),
							page: z.number().nullish(),
							offset: z.number().nullish(),
							totalRecords: z.number().nullish(),
						})
						.nullish(),
					results: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								firstName: z.string().nullish(),
								lastName: z.string().nullish(),
								email: z.string().nullish(),
								status: z.string().nullish(),
								permissions: z
									.looseObject({
										useCredits: z.boolean().nullish(),
										useGiftCredit: z.boolean().nullish(),
										useSavedCard: z.boolean().nullish(),
									})
									.nullish(),
								invited: z.string().nullish(),
								inviteSent: z.string().nullish(),
								accepted: z.string().nullish(),
								expires: z.string().nullish(),
								links: z
									.looseObject({ accept: z.string().nullish() })
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{
			query: [
				'acceptedOnly',
				'expiredOnly',
				'includeAccepted',
				'limit',
				'page',
			],
		},
	),
	'invitations.create': define(
		'POST',
		'/invitations',
		{
			body: z.strictObject({
				firstName: z.string().optional(),
				lastName: z.string().optional(),
				email: z.string(),
				permissions: z
					.array(
						z.enum([
							'administrator',
							'artwork',
							'billing',
							'campaigns',
							'developer',
							'lists',
							'moderate',
							'moderate-history',
							'orders',
							'templates',
							'users',
							'use-credits',
							'use-saved-card',
							'use-gift-credits',
						]),
					)
					.optional(),
			}),
			idempotencyKey: z
				.string()
				.regex(/^[\x21-\x7e]+$/)
				.max(64)
				.optional(),
		},
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					status: z.string().nullish(),
					permissions: z
						.looseObject({
							useCredits: z.boolean().nullish(),
							useGiftCredit: z.boolean().nullish(),
							useSavedCard: z.boolean().nullish(),
						})
						.nullish(),
					invited: z.string().nullish(),
					inviteSent: z.string().nullish(),
					accepted: z.string().nullish(),
					expires: z.string().nullish(),
					links: z.looseObject({ accept: z.string().nullish() }).nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ body: true },
	),
	'invitations.deleteByEmail': define(
		'DELETE',
		'/invitations',
		{ body: z.strictObject({ email: z.string() }) },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					status: z.string().nullish(),
					permissions: z
						.looseObject({
							useCredits: z.boolean().nullish(),
							useGiftCredit: z.boolean().nullish(),
							useSavedCard: z.boolean().nullish(),
						})
						.nullish(),
					invited: z.string().nullish(),
					inviteSent: z.string().nullish(),
					accepted: z.string().nullish(),
					expires: z.string().nullish(),
					links: z.looseObject({ accept: z.string().nullish() }).nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ body: true },
	),
	'invitations.get': define(
		'GET',
		'/invitations/{id}',
		{ id: z.string().min(1) },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					status: z.string().nullish(),
					permissions: z
						.looseObject({
							useCredits: z.boolean().nullish(),
							useGiftCredit: z.boolean().nullish(),
							useSavedCard: z.boolean().nullish(),
						})
						.nullish(),
					invited: z.string().nullish(),
					inviteSent: z.string().nullish(),
					accepted: z.string().nullish(),
					expires: z.string().nullish(),
					links: z.looseObject({ accept: z.string().nullish() }).nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{},
	),
	'invitations.delete': define(
		'DELETE',
		'/invitations/{id}',
		{ id: z.string().min(1) },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					status: z.string().nullish(),
					permissions: z
						.looseObject({
							useCredits: z.boolean().nullish(),
							useGiftCredit: z.boolean().nullish(),
							useSavedCard: z.boolean().nullish(),
						})
						.nullish(),
					invited: z.string().nullish(),
					inviteSent: z.string().nullish(),
					accepted: z.string().nullish(),
					expires: z.string().nullish(),
					links: z.looseObject({ accept: z.string().nullish() }).nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{},
	),
	'invitations.find': define(
		'GET',
		'/invitations/find',
		{ email: z.string() },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					status: z.string().nullish(),
					permissions: z
						.looseObject({
							useCredits: z.boolean().nullish(),
							useGiftCredit: z.boolean().nullish(),
							useSavedCard: z.boolean().nullish(),
						})
						.nullish(),
					invited: z.string().nullish(),
					inviteSent: z.string().nullish(),
					accepted: z.string().nullish(),
					expires: z.string().nullish(),
					links: z.looseObject({ accept: z.string().nullish() }).nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ query: ['email'] },
	),
	'invitations.resendByEmail': define(
		'POST',
		'/invitations/resend',
		{
			body: z.strictObject({ email: z.string() }),
			idempotencyKey: z
				.string()
				.regex(/^[\x21-\x7e]+$/)
				.max(64)
				.optional(),
		},
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					status: z.string().nullish(),
					permissions: z
						.looseObject({
							useCredits: z.boolean().nullish(),
							useGiftCredit: z.boolean().nullish(),
							useSavedCard: z.boolean().nullish(),
						})
						.nullish(),
					invited: z.string().nullish(),
					inviteSent: z.string().nullish(),
					accepted: z.string().nullish(),
					expires: z.string().nullish(),
					links: z.looseObject({ accept: z.string().nullish() }).nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ body: true },
	),
	'invitations.resend': define(
		'POST',
		'/invitations/resend/{id}',
		{
			id: z.string().min(1),
			idempotencyKey: z
				.string()
				.regex(/^[\x21-\x7e]+$/)
				.max(64)
				.optional(),
		},
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					status: z.string().nullish(),
					permissions: z
						.looseObject({
							useCredits: z.boolean().nullish(),
							useGiftCredit: z.boolean().nullish(),
							useSavedCard: z.boolean().nullish(),
						})
						.nullish(),
					invited: z.string().nullish(),
					inviteSent: z.string().nullish(),
					accepted: z.string().nullish(),
					expires: z.string().nullish(),
					links: z.looseObject({ accept: z.string().nullish() }).nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{},
	),
	'media.list': define(
		'GET',
		'/media',
		{
			organisationOnly: z.boolean().optional(),
			limit: z.int().positive().optional(),
			page: z.int().positive().optional(),
			offset: z.int().nonnegative().optional(),
		},
		z.object({
			data: z
				.looseObject({
					meta: z
						.looseObject({
							orderBy: z.string().nullish(),
							orderDirection: z.string().nullish(),
							startRecord: z.number().nullish(),
							lastRecord: z.number().nullish(),
							limit: z.number().nullish(),
							page: z.number().nullish(),
							offset: z.number().nullish(),
							totalRecords: z.number().nullish(),
						})
						.nullish(),
					results: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								creditCost: z.number().nullish(),
								pages: z.number().nullish(),
								dimensions: z
									.looseObject({
										mm: z
											.looseObject({
												height: z.unknown().nullish(),
												width: z.unknown().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								bleed: z
									.looseObject({
										mm: z
											.looseObject({
												x: z.unknown().nullish(),
												y: z.unknown().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								art: z
									.looseObject({
										px: z
											.looseObject({
												innerHeight: z.unknown().nullish(),
												innerWidth: z.unknown().nullish(),
												height: z.unknown().nullish(),
												width: z.unknown().nullish(),
											})
											.nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ query: ['organisationOnly', 'limit', 'page', 'offset'] },
	),
	'orders.list': define(
		'GET',
		'/orders',
		{
			limit: z.int().positive().optional(),
			page: z.int().positive().optional(),
		},
		z.object({
			data: z
				.looseObject({
					meta: z
						.looseObject({
							orderBy: z.string().nullish(),
							orderDirection: z.string().nullish(),
							startRecord: z.number().nullish(),
							lastRecord: z.number().nullish(),
							limit: z.number().nullish(),
							page: z.number().nullish(),
							offset: z.number().nullish(),
							totalRecords: z.number().nullish(),
						})
						.nullish(),
					results: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								status: z.string().nullish(),
								origin: z.string().nullish(),
								customer: z
									.looseObject({
										firstName: z.unknown().nullish(),
										lastName: z.unknown().nullish(),
										address: z.unknown().nullish(),
										address2: z.unknown().nullish(),
										city: z.unknown().nullish(),
										region: z.unknown().nullish(),
										postcode: z.unknown().nullish(),
										country: z.unknown().nullish(),
										email: z.unknown().nullish(),
										purchaseOrderNo: z.unknown().nullish(),
										notes: z.unknown().nullish(),
									})
									.nullish(),
								costs: z
									.looseObject({
										credits: z.unknown().nullish(),
										giftCredit: z.unknown().nullish(),
										gross: z.unknown().nullish(),
										discount: z.unknown().nullish(),
										tax: z.unknown().nullish(),
										shipping: z.unknown().nullish(),
										shippingTax: z.unknown().nullish(),
										total: z.unknown().nullish(),
										currency: z.unknown().nullish(),
									})
									.nullish(),
								timings: z
									.looseObject({
										created: z.unknown().nullish(),
										paid: z.unknown().nullish(),
										updated: z.unknown().nullish(),
									})
									.nullish(),
								items: z
									.array(
										z.looseObject({
											id: z.unknown().nullish(),
											type: z.unknown().nullish(),
											media: z.unknown().nullish(),
											artwork: z.unknown().nullish(),
											template: z.unknown().nullish(),
											label: z.unknown().nullish(),
											quantity: z.unknown().nullish(),
											costs: z.unknown().nullish(),
											shipTo: z.unknown().nullish(),
											shipMethod: z.unknown().nullish(),
											scheduledDate: z.unknown().nullish(),
											recipient: z.unknown().nullish(),
											sender: z.unknown().nullish(),
											delivery: z.unknown().nullish(),
											timings: z.unknown().nullish(),
											tracking: z.unknown().nullish(),
											related: z.unknown().nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ query: ['limit', 'page'] },
	),
	'orders.get': define(
		'GET',
		'/orders/{id}',
		{ id: z.string().min(1) },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					status: z.string().nullish(),
					origin: z.string().nullish(),
					customer: z
						.looseObject({
							firstName: z.string().nullish(),
							lastName: z.string().nullish(),
							address: z.string().nullish(),
							address2: z.string().nullish(),
							city: z.string().nullish(),
							region: z.string().nullish(),
							postcode: z.union([z.string(), z.number()]).nullish(),
							country: z.string().nullish(),
							email: z.string().nullish(),
							purchaseOrderNo: z.string().nullish(),
							notes: z.string().nullish(),
						})
						.nullish(),
					costs: z
						.looseObject({
							credits: z.number().nullish(),
							giftCredit: z.number().nullish(),
							gross: z.number().nullish(),
							discount: z.number().nullish(),
							tax: z.number().nullish(),
							shipping: z.number().nullish(),
							shippingTax: z.number().nullish(),
							total: z.number().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					timings: z
						.looseObject({
							created: z.string().nullish(),
							paid: z.string().nullish(),
							updated: z.string().nullish(),
						})
						.nullish(),
					items: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								type: z.string().nullish(),
								media: z.string().nullish(),
								artwork: z.string().nullish(),
								template: z.string().nullish(),
								label: z.string().nullish(),
								quantity: z.number().nullish(),
								costs: z
									.looseObject({
										credits: z.unknown().nullish(),
										giftCredit: z.unknown().nullish(),
										gross: z.unknown().nullish(),
										discount: z.unknown().nullish(),
										tax: z.unknown().nullish(),
										shipping: z.unknown().nullish(),
										shippingTax: z.unknown().nullish(),
										total: z.unknown().nullish(),
										currency: z.unknown().nullish(),
									})
									.nullish(),
								shipTo: z.string().nullish(),
								shipMethod: z.string().nullish(),
								scheduledDate: z.string().nullish(),
								recipient: z
									.looseObject({
										name: z.unknown().nullish(),
										company: z.unknown().nullish(),
										address: z.unknown().nullish(),
										address2: z.unknown().nullish(),
										city: z.unknown().nullish(),
										region: z.unknown().nullish(),
										postcode: z.unknown().nullish(),
										country: z.unknown().nullish(),
										omitAddress: z.unknown().nullish(),
									})
									.nullish(),
								sender: z
									.looseObject({
										name: z.unknown().nullish(),
										company: z.unknown().nullish(),
										address: z.unknown().nullish(),
										address2: z.unknown().nullish(),
										city: z.unknown().nullish(),
										region: z.unknown().nullish(),
										postcode: z.unknown().nullish(),
										country: z.unknown().nullish(),
										omitAddress: z.unknown().nullish(),
									})
									.nullish(),
								delivery: z
									.looseObject({
										requested: z.unknown().nullish(),
										dispatch: z.unknown().nullish(),
										estimatedMinArrival: z.unknown().nullish(),
										estimatedMaxArrival: z.unknown().nullish(),
									})
									.nullish(),
								timings: z
									.looseObject({
										lodgeAfter: z.unknown().nullish(),
										lodged: z.unknown().nullish(),
										shipped: z.unknown().nullish(),
										held: z.unknown().nullish(),
									})
									.nullish(),
								tracking: z
									.looseObject({
										carrier: z.unknown().nullish(),
										code: z.unknown().nullish(),
										link: z.unknown().nullish(),
									})
									.nullish(),
								related: z
									.array(
										z.looseObject({
											id: z.unknown().nullish(),
											type: z.unknown().nullish(),
											label: z.unknown().nullish(),
											quantity: z.unknown().nullish(),
											costs: z.unknown().nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{},
	),
	'orders.preview': define(
		'POST',
		'/orders/preview',
		{
			body: z
				.strictObject({
					artwork: z.string(),
					template: z.string().optional(),
					style: z
						.strictObject({
							align: z.enum(['left', 'center']).optional(),
							color: z.string().optional(),
							font: z.string().optional(),
							size: z.int().optional(),
							verticalAlign: z.enum(['top', 'center', 'bottom']).optional(),
							writing: z.string().optional(),
						})
						.optional(),
					messages: z
						.strictObject({
							pages: z
								.array(
									z.strictObject({
										page: z.int(),
										text: z.string(),
										style: z
											.strictObject({
												align: z.enum(['left', 'center']).optional(),
												color: z.string().optional(),
												font: z.string().optional(),
												size: z.int().optional(),
												verticalAlign: z
													.enum(['top', 'center', 'bottom'])
													.optional(),
												writing: z.string().optional(),
											})
											.optional(),
									}),
								)
								.optional(),
						})
						.optional(),
					variables: z.record(z.string(), z.json()).optional(),
					recipient: z.strictObject({
						firstName: z.string(),
						lastName: z.string().optional(),
						company: z.string().optional(),
						address: z.string(),
						address2: z.string().optional(),
						city: z.string(),
						region: z.string().optional(),
						postcode: z.string().optional(),
						country: z.string(),
					}),
					sender: z
						.strictObject({
							firstName: z.string(),
							lastName: z.string().optional(),
							company: z.string().optional(),
							address: z.string(),
							address2: z.string().optional(),
							city: z.string(),
							region: z.string().optional(),
							postcode: z.string().optional(),
							country: z.string(),
							omitAddress: z.boolean().optional(),
						})
						.optional(),
					shippingMethod: z.enum(['standard', 'tracked', 'express']).optional(),
					shipToMe: z.boolean().optional(),
					requestedArrival: z.iso.date().optional(),
					purchaseOrderNumber: z.string().optional(),
				})
				.refine(
					(value) =>
						((value: { country: string; region?: string | undefined }) =>
							!['AU', 'CA', 'US'].includes(value.country.toUpperCase()) ||
							Boolean(value.region?.trim()))(value.recipient) &&
						(!value.sender ||
							((value: { country: string; region?: string | undefined }) =>
								!['AU', 'CA', 'US'].includes(value.country.toUpperCase()) ||
								Boolean(value.region?.trim()))(value.sender)),
					{
						message:
							'Supply a region for Australian, Canadian, and US addresses.',
					},
				),
			idempotencyKey: z
				.string()
				.regex(/^[\x21-\x7e]+$/)
				.max(64)
				.optional(),
		},
		z.object({
			data: z
				.looseObject({
					balance: z.number().nullish(),
					giftBalance: z
						.looseObject({
							balance: z.number().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					order: z
						.looseObject({
							creditCost: z.number().nullish(),
							giftCreditCost: z.number().nullish(),
							delivery: z
								.looseObject({
									requested: z.string().nullish(),
									dispatch: z.string().nullish(),
									estimatedMinArrival: z.string().nullish(),
									estimatedMaxArrival: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					preview: z
						.looseObject({
							expires: z.string().nullish(),
							format: z.string().nullish(),
							urls: z
								.looseObject({
									card: z.string().nullish(),
									envelope: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ body: true },
	),
	'orders.place': define(
		'POST',
		'/orders/place',
		{
			body: z
				.strictObject({
					lines: z
						.array(
							z.strictObject({
								artwork: z.string(),
								template: z.string().optional(),
								quantity: z.int().min(1).optional(),
								style: z
									.strictObject({
										align: z.enum(['left', 'center']).optional(),
										color: z.string().optional(),
										font: z.string().optional(),
										size: z.int().optional(),
										verticalAlign: z
											.enum(['top', 'center', 'bottom'])
											.optional(),
										writing: z.string().optional(),
									})
									.optional(),
								messages: z
									.strictObject({
										pages: z
											.array(
												z.strictObject({
													page: z.int(),
													text: z.string(),
													style: z
														.strictObject({
															align: z.enum(['left', 'center']).optional(),
															color: z.string().optional(),
															font: z.string().optional(),
															size: z.int().optional(),
															verticalAlign: z
																.enum(['top', 'center', 'bottom'])
																.optional(),
															writing: z.string().optional(),
														})
														.optional(),
												}),
											)
											.optional(),
									})
									.optional(),
								variables: z.record(z.string(), z.json()).optional(),
								recipient: z.strictObject({
									firstName: z.string(),
									lastName: z.string().optional(),
									company: z.string().optional(),
									address: z.string(),
									address2: z.string().optional(),
									city: z.string(),
									region: z.string().optional(),
									postcode: z.string().optional(),
									country: z.string(),
								}),
								sender: z
									.strictObject({
										firstName: z.string(),
										lastName: z.string().optional(),
										company: z.string().optional(),
										address: z.string(),
										address2: z.string().optional(),
										city: z.string(),
										region: z.string().optional(),
										postcode: z.string().optional(),
										country: z.string(),
										omitAddress: z.boolean().optional(),
									})
									.optional(),
								shippingMethod: z
									.enum(['standard', 'tracked', 'express'])
									.optional(),
								shipToMe: z.boolean().optional(),
								requestedArrival: z.iso.date().optional(),
							}),
						)
						.min(1),
					purchaseOrderNumber: z.string().optional(),
				})
				.refine(
					(value) =>
						value.lines.every(
							(line) =>
								((value: { country: string; region?: string | undefined }) =>
									!['AU', 'CA', 'US'].includes(value.country.toUpperCase()) ||
									Boolean(value.region?.trim()))(line.recipient) &&
								(!line.sender ||
									((value: { country: string; region?: string | undefined }) =>
										!['AU', 'CA', 'US'].includes(value.country.toUpperCase()) ||
										Boolean(value.region?.trim()))(line.sender)),
						),
					{
						message:
							'Supply a region for Australian, Canadian, and US addresses.',
					},
				),
			idempotencyKey: z
				.string()
				.regex(/^[\x21-\x7e]+$/)
				.max(64)
				.optional(),
		},
		z.object({
			data: z
				.looseObject({
					balance: z.number().nullish(),
					giftBalance: z
						.looseObject({
							balance: z.number().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					order: z
						.looseObject({
							id: z.string().nullish(),
							status: z.string().nullish(),
							origin: z.string().nullish(),
							customer: z
								.looseObject({
									firstName: z.unknown().nullish(),
									lastName: z.unknown().nullish(),
									address: z.unknown().nullish(),
									address2: z.unknown().nullish(),
									city: z.unknown().nullish(),
									region: z.unknown().nullish(),
									postcode: z.unknown().nullish(),
									country: z.unknown().nullish(),
									email: z.unknown().nullish(),
									purchaseOrderNo: z.unknown().nullish(),
									notes: z.unknown().nullish(),
								})
								.nullish(),
							costs: z
								.looseObject({
									credits: z.unknown().nullish(),
									giftCredit: z.unknown().nullish(),
									gross: z.unknown().nullish(),
									discount: z.unknown().nullish(),
									tax: z.unknown().nullish(),
									shipping: z.unknown().nullish(),
									shippingTax: z.unknown().nullish(),
									total: z.unknown().nullish(),
									currency: z.unknown().nullish(),
								})
								.nullish(),
							timings: z
								.looseObject({
									created: z.unknown().nullish(),
									paid: z.unknown().nullish(),
									updated: z.unknown().nullish(),
								})
								.nullish(),
							items: z
								.array(
									z.looseObject({
										id: z.unknown().nullish(),
										type: z.unknown().nullish(),
										media: z.unknown().nullish(),
										artwork: z.unknown().nullish(),
										template: z.unknown().nullish(),
										label: z.unknown().nullish(),
										quantity: z.unknown().nullish(),
										costs: z.unknown().nullish(),
										shipTo: z.unknown().nullish(),
										shipMethod: z.unknown().nullish(),
										scheduledDate: z.unknown().nullish(),
										recipient: z.unknown().nullish(),
										sender: z.unknown().nullish(),
										delivery: z.unknown().nullish(),
										timings: z.unknown().nullish(),
										tracking: z.unknown().nullish(),
										related: z.unknown().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ body: true },
	),
	'templates.list': define(
		'GET',
		'/templates',
		{
			limit: z.int().positive().optional(),
			page: z.int().positive().optional(),
		},
		z.object({
			data: z
				.looseObject({
					meta: z
						.looseObject({
							orderBy: z.string().nullish(),
							orderDirection: z.string().nullish(),
							startRecord: z.number().nullish(),
							lastRecord: z.number().nullish(),
							limit: z.number().nullish(),
							page: z.number().nullish(),
							offset: z.number().nullish(),
							totalRecords: z.number().nullish(),
						})
						.nullish(),
					results: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								slug: z.string().nullish(),
								generic: z.boolean().nullish(),
								media: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										description: z.unknown().nullish(),
										creditCost: z.unknown().nullish(),
										pages: z.unknown().nullish(),
										dimensions: z.unknown().nullish(),
										bleed: z.unknown().nullish(),
										art: z.unknown().nullish(),
									})
									.nullish(),
								giftCard: z
									.looseObject({
										id: z.string().nullish(),
										region: z.string().nullish(),
										currency: z.string().nullish(),
										amount: z.number().nullish(),
										canChange: z.boolean().nullish(),
									})
									.nullish(),
								definition: z
									.looseObject({
										version: z.number().nullish(),
										style: z
											.looseObject({
												align: z.unknown().nullish(),
												color: z.unknown().nullish(),
												size: z.unknown().nullish(),
												writing: z.unknown().nullish(),
												font: z.unknown().nullish(),
											})
											.nullish(),
										pages: z.array(z.unknown()).nullish(),
										variables: z
											.looseObject({ firstName: z.unknown().nullish() })
											.nullish(),
									})
									.nullish(),
								createdAt: z.string().nullish(),
								updatedAt: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ query: ['limit', 'page'] },
	),
	'users.list': define(
		'GET',
		'/users',
		{
			limit: z.int().positive().optional(),
			page: z.int().positive().optional(),
		},
		z.object({
			data: z
				.looseObject({
					meta: z
						.looseObject({
							orderBy: z.string().nullish(),
							orderDirection: z.string().nullish(),
							startRecord: z.number().nullish(),
							lastRecord: z.number().nullish(),
							limit: z.number().nullish(),
							page: z.number().nullish(),
							offset: z.number().nullish(),
							totalRecords: z.number().nullish(),
						})
						.nullish(),
					results: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								firstName: z.string().nullish(),
								lastName: z.string().nullish(),
								email: z.string().nullish(),
								status: z.string().nullish(),
								permissions: z
									.looseObject({
										administrator: z.boolean().nullish(),
										artwork: z.boolean().nullish(),
										billing: z.boolean().nullish(),
										campaigns: z.boolean().nullish(),
										developer: z.boolean().nullish(),
										lists: z.boolean().nullish(),
										moderate: z.boolean().nullish(),
										moderateHistory: z.boolean().nullish(),
										orders: z.boolean().nullish(),
										templates: z.boolean().nullish(),
										users: z.boolean().nullish(),
										useCredits: z.boolean().nullish(),
										useGiftCredit: z.boolean().nullish(),
										useSavedCard: z.boolean().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ query: ['limit', 'page'] },
	),
	'users.deleteByEmail': define(
		'DELETE',
		'/users',
		{ body: z.strictObject({ email: z.string() }) },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					status: z.string().nullish(),
					permissions: z
						.looseObject({
							administrator: z.boolean().nullish(),
							artwork: z.boolean().nullish(),
							billing: z.boolean().nullish(),
							campaigns: z.boolean().nullish(),
							developer: z.boolean().nullish(),
							lists: z.boolean().nullish(),
							moderate: z.boolean().nullish(),
							moderateHistory: z.boolean().nullish(),
							orders: z.boolean().nullish(),
							templates: z.boolean().nullish(),
							users: z.boolean().nullish(),
							useCredits: z.boolean().nullish(),
							useGiftCredit: z.boolean().nullish(),
							useSavedCard: z.boolean().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ body: true },
	),
	'users.get': define(
		'GET',
		'/users/{id}',
		{ id: z.string().min(1) },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					status: z.string().nullish(),
					permissions: z
						.looseObject({
							administrator: z.boolean().nullish(),
							artwork: z.boolean().nullish(),
							billing: z.boolean().nullish(),
							campaigns: z.boolean().nullish(),
							developer: z.boolean().nullish(),
							lists: z.boolean().nullish(),
							moderate: z.boolean().nullish(),
							moderateHistory: z.boolean().nullish(),
							orders: z.boolean().nullish(),
							templates: z.boolean().nullish(),
							users: z.boolean().nullish(),
							useCredits: z.boolean().nullish(),
							useGiftCredit: z.boolean().nullish(),
							useSavedCard: z.boolean().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{},
	),
	'users.delete': define(
		'DELETE',
		'/users/{id}',
		{ id: z.string().min(1) },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					status: z.string().nullish(),
					permissions: z
						.looseObject({
							administrator: z.boolean().nullish(),
							artwork: z.boolean().nullish(),
							billing: z.boolean().nullish(),
							campaigns: z.boolean().nullish(),
							developer: z.boolean().nullish(),
							lists: z.boolean().nullish(),
							moderate: z.boolean().nullish(),
							moderateHistory: z.boolean().nullish(),
							orders: z.boolean().nullish(),
							templates: z.boolean().nullish(),
							users: z.boolean().nullish(),
							useCredits: z.boolean().nullish(),
							useGiftCredit: z.boolean().nullish(),
							useSavedCard: z.boolean().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{},
	),
	'users.find': define(
		'GET',
		'/users/find',
		{ email: z.string() },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					status: z.string().nullish(),
					permissions: z
						.looseObject({
							administrator: z.boolean().nullish(),
							artwork: z.boolean().nullish(),
							billing: z.boolean().nullish(),
							campaigns: z.boolean().nullish(),
							developer: z.boolean().nullish(),
							lists: z.boolean().nullish(),
							moderate: z.boolean().nullish(),
							moderateHistory: z.boolean().nullish(),
							orders: z.boolean().nullish(),
							templates: z.boolean().nullish(),
							users: z.boolean().nullish(),
							useCredits: z.boolean().nullish(),
							useGiftCredit: z.boolean().nullish(),
							useSavedCard: z.boolean().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ query: ['email'] },
	),
	'webhooks.list': define(
		'GET',
		'/webhooks',
		{
			limit: z.int().positive().optional(),
			page: z.int().positive().optional(),
		},
		z.object({
			data: z
				.looseObject({
					meta: z
						.looseObject({
							orderBy: z.string().nullish(),
							orderDirection: z.string().nullish(),
							startRecord: z.number().nullish(),
							lastRecord: z.number().nullish(),
							limit: z.number().nullish(),
							page: z.number().nullish(),
							offset: z.number().nullish(),
							totalRecords: z.number().nullish(),
						})
						.nullish(),
					results: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								status: z.string().nullish(),
								protected: z.boolean().nullish(),
								targetUrl: z.string().nullish(),
								description: z.string().nullish(),
								metadata: z.record(z.string(), z.json()).nullish(),
								events: z.array(z.string()).nullish(),
								createdAt: z.string().nullish(),
								updatedAt: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ query: ['limit', 'page'] },
	),
	'webhooks.get': define(
		'GET',
		'/webhooks/{id}',
		{ id: z.string().min(1) },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					status: z.string().nullish(),
					protected: z.boolean().nullish(),
					targetUrl: z.string().nullish(),
					description: z.string().nullish(),
					metadata: z.record(z.string(), z.json()).nullish(),
					events: z.array(z.string()).nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{},
	),
	'webhooks.update': define(
		'POST',
		'/webhooks/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				targetUrl: z.url({ protocol: /^https$/ }).optional(),
				events: z
					.array(
						z.enum([
							'contact.order.created',
							'contact.order.sent',
							'contact.order.refunded',
							'giftCard.redeemed',
							'qrCode.scanned',
							'contact.undeliverable',
							'contact.changeOfAddress',
							'consignment.undeliverable',
							'consignment.changeOfAddress',
						]),
					)
					.optional(),
				description: z.string().optional(),
				disabled: z.boolean().optional(),
				metadata: z.record(z.string(), z.json()).optional(),
			}),
			idempotencyKey: z
				.string()
				.regex(/^[\x21-\x7e]+$/)
				.max(64)
				.optional(),
		},
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					status: z.string().nullish(),
					protected: z.boolean().nullish(),
					targetUrl: z.string().nullish(),
					description: z.string().nullish(),
					metadata: z.record(z.string(), z.json()).nullish(),
					events: z.array(z.string()).nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ body: true },
	),
	'webhooks.delete': define(
		'DELETE',
		'/webhooks/{id}',
		{ id: z.string().min(1) },
		z.object({
			data: z
				.looseObject({
					id: z.string().nullish(),
					status: z.string().nullish(),
					protected: z.boolean().nullish(),
					targetUrl: z.string().nullish(),
					description: z.string().nullish(),
					metadata: z.record(z.string(), z.json()).nullish(),
					events: z.array(z.string()).nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{},
	),
	'writingStyles.list': define(
		'GET',
		'/writing-styles',
		{
			limit: z.int().positive().optional(),
			page: z.int().positive().optional(),
		},
		z.object({
			data: z
				.looseObject({
					meta: z
						.looseObject({
							orderBy: z.string().nullish(),
							orderDirection: z.string().nullish(),
							startRecord: z.number().nullish(),
							lastRecord: z.number().nullish(),
							limit: z.number().nullish(),
							page: z.number().nullish(),
							offset: z.number().nullish(),
							totalRecords: z.number().nullish(),
						})
						.nullish(),
					results: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								order: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			testMode: z.boolean().optional(),
		}),
		{ query: ['limit', 'page'] },
	),
} as const;
export const endpoints = {
	account: {
		getBalance: operations['account.getBalance'].endpoint,
		listCreditHistory: operations['account.listCreditHistory'].endpoint,
		listGiftCreditHistory: operations['account.listGiftCreditHistory'].endpoint,
	},
	artwork: {
		list: operations['artwork.list'].endpoint,
		create: operations['artwork.create'].endpoint,
		get: operations['artwork.get'].endpoint,
		update: operations['artwork.update'].endpoint,
		delete: operations['artwork.delete'].endpoint,
	},
	contactLists: {
		list: operations['contactLists.list'].endpoint,
		create: operations['contactLists.create'].endpoint,
		get: operations['contactLists.get'].endpoint,
		delete: operations['contactLists.delete'].endpoint,
	},
	contacts: {
		list: operations['contacts.list'].endpoint,
		create: operations['contacts.create'].endpoint,
		deleteByIdentifier: operations['contacts.deleteByIdentifier'].endpoint,
		get: operations['contacts.get'].endpoint,
		update: operations['contacts.update'].endpoint,
		delete: operations['contacts.delete'].endpoint,
		search: operations['contacts.search'].endpoint,
		sync: operations['contacts.sync'].endpoint,
	},
	doodles: {
		list: operations['doodles.list'].endpoint,
	},
	fonts: {
		list: operations['fonts.list'].endpoint,
	},
	invitations: {
		list: operations['invitations.list'].endpoint,
		create: operations['invitations.create'].endpoint,
		deleteByEmail: operations['invitations.deleteByEmail'].endpoint,
		get: operations['invitations.get'].endpoint,
		delete: operations['invitations.delete'].endpoint,
		find: operations['invitations.find'].endpoint,
		resendByEmail: operations['invitations.resendByEmail'].endpoint,
		resend: operations['invitations.resend'].endpoint,
	},
	media: {
		list: operations['media.list'].endpoint,
	},
	orders: {
		list: operations['orders.list'].endpoint,
		get: operations['orders.get'].endpoint,
		preview: operations['orders.preview'].endpoint,
		place: operations['orders.place'].endpoint,
	},
	templates: {
		list: operations['templates.list'].endpoint,
	},
	users: {
		list: operations['users.list'].endpoint,
		deleteByEmail: operations['users.deleteByEmail'].endpoint,
		get: operations['users.get'].endpoint,
		delete: operations['users.delete'].endpoint,
		find: operations['users.find'].endpoint,
	},
	webhooks: {
		list: operations['webhooks.list'].endpoint,
		get: operations['webhooks.get'].endpoint,
		update: operations['webhooks.update'].endpoint,
		delete: operations['webhooks.delete'].endpoint,
	},
	writingStyles: {
		list: operations['writingStyles.list'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'account.getBalance': {
		input: operations['account.getBalance'].input,
		output: operations['account.getBalance'].output,
	},
	'account.listCreditHistory': {
		input: operations['account.listCreditHistory'].input,
		output: operations['account.listCreditHistory'].output,
	},
	'account.listGiftCreditHistory': {
		input: operations['account.listGiftCreditHistory'].input,
		output: operations['account.listGiftCreditHistory'].output,
	},
	'artwork.list': {
		input: operations['artwork.list'].input,
		output: operations['artwork.list'].output,
	},
	'artwork.create': {
		input: operations['artwork.create'].input,
		output: operations['artwork.create'].output,
	},
	'artwork.get': {
		input: operations['artwork.get'].input,
		output: operations['artwork.get'].output,
	},
	'artwork.update': {
		input: operations['artwork.update'].input,
		output: operations['artwork.update'].output,
	},
	'artwork.delete': {
		input: operations['artwork.delete'].input,
		output: operations['artwork.delete'].output,
	},
	'contactLists.list': {
		input: operations['contactLists.list'].input,
		output: operations['contactLists.list'].output,
	},
	'contactLists.create': {
		input: operations['contactLists.create'].input,
		output: operations['contactLists.create'].output,
	},
	'contactLists.get': {
		input: operations['contactLists.get'].input,
		output: operations['contactLists.get'].output,
	},
	'contactLists.delete': {
		input: operations['contactLists.delete'].input,
		output: operations['contactLists.delete'].output,
	},
	'contacts.list': {
		input: operations['contacts.list'].input,
		output: operations['contacts.list'].output,
	},
	'contacts.create': {
		input: operations['contacts.create'].input,
		output: operations['contacts.create'].output,
	},
	'contacts.deleteByIdentifier': {
		input: operations['contacts.deleteByIdentifier'].input,
		output: operations['contacts.deleteByIdentifier'].output,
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
	'contacts.search': {
		input: operations['contacts.search'].input,
		output: operations['contacts.search'].output,
	},
	'contacts.sync': {
		input: operations['contacts.sync'].input,
		output: operations['contacts.sync'].output,
	},
	'doodles.list': {
		input: operations['doodles.list'].input,
		output: operations['doodles.list'].output,
	},
	'fonts.list': {
		input: operations['fonts.list'].input,
		output: operations['fonts.list'].output,
	},
	'invitations.list': {
		input: operations['invitations.list'].input,
		output: operations['invitations.list'].output,
	},
	'invitations.create': {
		input: operations['invitations.create'].input,
		output: operations['invitations.create'].output,
	},
	'invitations.deleteByEmail': {
		input: operations['invitations.deleteByEmail'].input,
		output: operations['invitations.deleteByEmail'].output,
	},
	'invitations.get': {
		input: operations['invitations.get'].input,
		output: operations['invitations.get'].output,
	},
	'invitations.delete': {
		input: operations['invitations.delete'].input,
		output: operations['invitations.delete'].output,
	},
	'invitations.find': {
		input: operations['invitations.find'].input,
		output: operations['invitations.find'].output,
	},
	'invitations.resendByEmail': {
		input: operations['invitations.resendByEmail'].input,
		output: operations['invitations.resendByEmail'].output,
	},
	'invitations.resend': {
		input: operations['invitations.resend'].input,
		output: operations['invitations.resend'].output,
	},
	'media.list': {
		input: operations['media.list'].input,
		output: operations['media.list'].output,
	},
	'orders.list': {
		input: operations['orders.list'].input,
		output: operations['orders.list'].output,
	},
	'orders.get': {
		input: operations['orders.get'].input,
		output: operations['orders.get'].output,
	},
	'orders.preview': {
		input: operations['orders.preview'].input,
		output: operations['orders.preview'].output,
	},
	'orders.place': {
		input: operations['orders.place'].input,
		output: operations['orders.place'].output,
	},
	'templates.list': {
		input: operations['templates.list'].input,
		output: operations['templates.list'].output,
	},
	'users.list': {
		input: operations['users.list'].input,
		output: operations['users.list'].output,
	},
	'users.deleteByEmail': {
		input: operations['users.deleteByEmail'].input,
		output: operations['users.deleteByEmail'].output,
	},
	'users.get': {
		input: operations['users.get'].input,
		output: operations['users.get'].output,
	},
	'users.delete': {
		input: operations['users.delete'].input,
		output: operations['users.delete'].output,
	},
	'users.find': {
		input: operations['users.find'].input,
		output: operations['users.find'].output,
	},
	'webhooks.list': {
		input: operations['webhooks.list'].input,
		output: operations['webhooks.list'].output,
	},
	'webhooks.get': {
		input: operations['webhooks.get'].input,
		output: operations['webhooks.get'].output,
	},
	'webhooks.update': {
		input: operations['webhooks.update'].input,
		output: operations['webhooks.update'].output,
	},
	'webhooks.delete': {
		input: operations['webhooks.delete'].input,
		output: operations['webhooks.delete'].output,
	},
	'writingStyles.list': {
		input: operations['writingStyles.list'].input,
		output: operations['writingStyles.list'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'account.getBalance': {
		riskLevel: 'read',
		description:
			'This endpoint allows you to quickly query the current balance for your organisation.',
	},
	'account.listCreditHistory': {
		riskLevel: 'read',
		description:
			'Retrieve a section of balance history records pertaning to your organistaion.',
	},
	'account.listGiftCreditHistory': {
		riskLevel: 'read',
		description:
			'Retrieve a section of gift credit history records pertaning to your organistaion.',
	},
	'artwork.list': {
		riskLevel: 'read',
		description:
			'Retrieve the currently available artwork for your organisation.',
	},
	'artwork.create': {
		riskLevel: 'write',
		description: 'Add a new piece of artwork.',
	},
	'artwork.get': {
		riskLevel: 'read',
		description: 'Retrieve information on a specific piece of artwork.',
	},
	'artwork.update': {
		riskLevel: 'write',
		description: 'Update a piece of artwork with new descriptors or images.',
	},
	'artwork.delete': {
		riskLevel: 'destructive',
		description: 'Delete a piece of artwork owned by your organisation.',
	},
	'contactLists.list': {
		riskLevel: 'read',
		description: 'Retrieve active contact lists for your organisation.',
	},
	'contactLists.create': {
		riskLevel: 'write',
		description: 'Add a new contact list, optionally with custom fields.',
	},
	'contactLists.get': {
		riskLevel: 'read',
		description: 'Retrieve information on a specific contact list.',
	},
	'contactLists.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a contact list, disabling any automations linked to it.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'Retrieve active contacts in a given list.',
	},
	'contacts.create': {
		riskLevel: 'destructive',
		description:
			'Add a contact to a list. Contact fields can trigger automated card sends.',
	},
	'contacts.deleteByIdentifier': {
		riskLevel: 'destructive',
		description: 'Delete a contact, disabling any automations linked to it.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			"Retrieve information on a specific contact from a given list, identified by Cardly's unique identifier for the record.",
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description:
			'Edit a contact. Updated contact fields can trigger automated card sends.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description: 'Delete a contact, disabling any automations linked to it.',
	},
	'contacts.search': {
		riskLevel: 'read',
		description:
			'Retrieve information on a specific contact from a given list, searching for the contact by an email address or previously supplied external identifier.',
	},
	'contacts.sync': {
		riskLevel: 'destructive',
		description:
			'Sync a contact by external ID or email. Contact fields can trigger automated card sends.',
	},
	'doodles.list': {
		riskLevel: 'read',
		description: 'Retrieve your currently available doodles.',
	},
	'fonts.list': {
		riskLevel: 'read',
		description: 'Retrieve your currently available fonts.',
	},
	'invitations.list': {
		riskLevel: 'read',
		description: 'Retrieve active invitations for your organisation.',
	},
	'invitations.create': {
		riskLevel: 'destructive',
		description:
			'Invite a user to the business account with the specified permissions.',
	},
	'invitations.deleteByEmail': {
		riskLevel: 'destructive',
		description:
			'Delete an invitation by email address, immediately invalidating it for acceptance.',
	},
	'invitations.get': {
		riskLevel: 'read',
		description:
			"Retrieve information on a specific invitation, identified by Cardly's unique identifier for the record.",
	},
	'invitations.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an invitation by unique ID address, immediately invalidating it for acceptance.',
	},
	'invitations.find': {
		riskLevel: 'read',
		description:
			'Retrieve information on a specific invitation, searching by a provided email address.',
	},
	'invitations.resendByEmail': {
		riskLevel: 'destructive',
		description:
			'Resend an invitation to a specified email address if that invitation has not yet been accepted.',
	},
	'invitations.resend': {
		riskLevel: 'destructive',
		description: "Resend an invitation identified by Cardly's unique ID.",
	},
	'media.list': {
		riskLevel: 'read',
		description:
			'Retrieve the currently available media sizes for product artwork.',
	},
	'orders.list': {
		riskLevel: 'read',
		description: 'Retrieve orders placed by your organisation.',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Retrieve information on a specific order.',
	},
	'orders.preview': {
		riskLevel: 'write',
		description:
			'Validate a card design and recipient and preview an order before sending.',
	},
	'orders.place': {
		riskLevel: 'destructive',
		description:
			'Place a paid card order using the provided line items. Live keys charge the account and send physical mail.',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'Retrieve your currently available templates.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Retrieve active users for your organisation.',
	},
	'users.deleteByEmail': {
		riskLevel: 'destructive',
		description:
			'Delete a user by email address, immediately revoking their access to your organisation portal.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			"Retrieve information on a specific user, identified by Cardly's unique identifier for the record.",
	},
	'users.delete': {
		riskLevel: 'destructive',
		description: 'Delete a user by unique ID.',
	},
	'users.find': {
		riskLevel: 'read',
		description:
			'Retrieve information on a specific user, searching by a provided email address.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Retrieve any active or disabled webhooks set up for your organisation.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get details on an existing webhook.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update a webhook with one or more changes based on the passed properties.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a given webhook and cease all activity and event subscriptions immediately.',
	},
	'writingStyles.list': {
		riskLevel: 'read',
		description: 'Retrieve your currently available writing styles.',
	},
} as const;
