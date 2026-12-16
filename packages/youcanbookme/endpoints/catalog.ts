// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'profiles.list': define(
		'GET',
		'/v1/profiles',
		{ ownerId: z.string().optional() },
		z.array(
			z.looseObject({
				id: z.string().nullish(),
				accountId: z.string().nullish(),
				status: z.string().nullish(),
				title: z.string().nullish(),
				subdomain: z.string().nullish(),
				logo: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				locale: z.string().nullish(),
			}),
		),
		{ query: ['ownerId'] },
	),
	'profiles.create': define(
		'POST',
		'/v1/profiles',
		{
			fields: z.string().optional(),
			body: z.strictObject({
				accountId: z.string().optional(),
				title: z.string().optional(),
				description: z.string().optional(),
				subdomain: z.string().optional(),
				logo: z.string().optional(),
				timeZoneOverride: z.boolean().optional(),
				captchaActive: z.boolean().optional(),
				accessCode: z.string().optional(),
				questions: z
					.array(
						z.strictObject({
							code: z.string().optional(),
							before: z.string().optional(),
							after: z.string().optional(),
							required: z.boolean().optional(),
							options: z.array(z.string()).optional(),
							validation: z.string().optional(),
							validationMessage: z.string().optional(),
						}),
					)
					.optional(),
				afterwards: z
					.strictObject({
						text: z.string().optional(),
						url: z.string().optional(),
						isUrl: z.boolean().optional(),
						updateWholeBrowserWindow: z.boolean().optional(),
						eventShouldAppendLinks: z.boolean().optional(),
						ownerEvent: z
							.strictObject({
								title: z.string().optional(),
								description: z.string().optional(),
								location: z.string().optional(),
								participants: z.array(z.string()).optional(),
								usingInviteParticipants: z.boolean().optional(),
							})
							.optional(),
						bookerEvent: z
							.strictObject({
								title: z.string().optional(),
								description: z.string().optional(),
								location: z.string().optional(),
								participants: z.array(z.string()).optional(),
								usingInviteParticipants: z.boolean().optional(),
							})
							.optional(),
						bookingDescription: z.string().optional(),
						bookingTitle: z.string().optional(),
						bookingLocation: z.string().optional(),
					})
					.optional(),
				calendars: z
					.strictObject({
						calendarIds: z.array(z.string()).optional(),
						targetCalendarId: z.string().optional(),
					})
					.optional(),
				cancelOrReschedule: z
					.strictObject({
						allowed: z.boolean().optional(),
						cancellationInstructions: z.string().optional(),
						limitMinutes: z.int().optional(),
						limitMessage: z.string().optional(),
						reasonRequired: z.boolean().optional(),
						showReasonTextBox: z.boolean().optional(),
					})
					.optional(),
				display: z
					.strictObject({
						showTimeZone: z.boolean().optional(),
						customThemeColor: z.string().optional(),
						header: z.string().optional(),
						footer: z.string().optional(),
						initialAvailabilityLayout: z.enum(['MONTH', 'DAY']).optional(),
						dayAvailabilityLayout: z.enum(['AGENDA', 'DAY_ONLY']).optional(),
					})
					.optional(),
				payments: z
					.strictObject({
						active: z.boolean().optional(),
						currency: z.string().optional(),
						priceType: z.enum(['PER_HOUR', 'PER_BOOKING']).optional(),
						partner: z.enum(['STRIPE']).optional(),
						partnerDescription: z.string().optional(),
						promotionCodeAllowed: z.boolean().optional(),
						bookerReceiptRequired: z.boolean().optional(),
						pricePerSlot: z.int().optional(),
					})
					.optional(),
				appointmentTypes: z
					.strictObject({
						active: z.boolean().optional(),
						description: z.string().optional(),
						combinable: z.boolean().optional(),
						randomizable: z.boolean().optional(),
						groupsCollapse: z.boolean().optional(),
						groupsActive: z.boolean().optional(),
						groupsDivider: z.string().optional(),
						items: z
							.array(
								z.strictObject({
									id: z.string().optional(),
									name: z.string().optional(),
									description: z.string().optional(),
									pic: z.string().optional(),
									slotLength: z.string().optional(),
									numberOfSlots: z.int().optional(),
									price: z.int().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				teamMembers: z
					.strictObject({
						description: z.string().optional(),
						active: z.boolean().optional(),
						includeNoPreferenceOption: z.boolean().optional(),
						assumeNoPreferenceOption: z.boolean().optional(),
						allocationStrategy: z
							.enum([
								'ORDERED',
								'RANDOM',
								'ROUND_ROBIN_MAXIMUM_AVAILABILITY',
								'ROUND_ROBIN_EQUAL_DISTRIBUTION',
								'ORDERED_FIRST_FREE',
								'RANDOM_FIRST_FREE',
							])
							.optional(),
						allocationStrategyOnReschedule: z
							.enum(['TRY_KEEPING_ORIGINAL', 'FORCE_ORIGINAL'])
							.optional(),
						items: z
							.array(
								z.strictObject({
									id: z.string().optional(),
									name: z.string().optional(),
									description: z.string().optional(),
									pic: z.string().optional(),
									email: z.string().optional(),
									calendarId: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				tentative: z
					.strictObject({ active: z.boolean().optional() })
					.optional(),
				workingTimes: z
					.strictObject({
						fixedStart: z.iso.date().optional(),
						fixedEnd: z.iso.date().optional(),
						bookingPadding: z.string().optional(),
						maxNoticeDays: z.int().optional(),
						minNotice: z.string().optional(),
						unitsPerSlot: z.int().optional(),
						customAvailabilityToken: z.string().optional(),
						workingDays: z
							.record(
								z.string(),
								z.array(
									z.strictObject({
										startTime: z.string().optional(),
										endTime: z.string().optional(),
									}),
								),
							)
							.optional(),
						slotIncrement: z.string().optional(),
						defaultDuration: z.string().optional(),
						durations: z.string().optional(),
					})
					.optional(),
				timeZone: z.string().optional(),
				locale: z.string().optional(),
				profileId: z.string().optional(),
				status: z.enum(['ONLINE', 'OFFLINE']).optional(),
				actions: z
					.array(
						z.strictObject({
							id: z.string().optional(),
							type: z
								.enum([
									'ZAP',
									'WEBHOOK',
									'EMAIL',
									'SMS',
									'SALESFORCE_TASK',
									'SALESFORCE_UPSERT',
								])
								.optional(),
							anchor: z
								.enum([
									'BOOKING_CREATED',
									'BOOKING_RESCHEDULED',
									'BOOKING_CANCELLED',
									'BOOKING_RESCHEDULED_BY_OWNER',
									'BOOKING_RESCHEDULED_BY_BOOKER',
									'BOOKING_CANCELLED_BY_OWNER',
									'BOOKING_CANCELLED_BY_BOOKER',
									'BOOKING_ACCEPTED',
									'BOOKING_REJECTED',
									'BOOKING_STARTS',
									'BOOKING_ENDS',
									'NO_SHOW',
									'booked',
									'rescheduled',
									'cancelled',
									'start',
									'end',
								])
								.optional(),
							offsetMinutes: z.int().optional(),
							title: z.string().optional(),
							to: z.string().optional(),
							fromName: z.string().optional(),
							fromAddress: z.string().optional(),
							subject: z.string().optional(),
							body: z.string().optional(),
							attachIcs: z.boolean().optional(),
							headers: z.record(z.string(), z.string()).optional(),
							timeZone: z.string().optional(),
						}),
					)
					.optional(),
				brandingType: z
					.enum(['NO_BRANDING', 'PAID_BRANDING', 'FREE_BRANDING'])
					.optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			createdBy: z.string().nullish(),
			accountId: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			subdomain: z.string().nullish(),
			logo: z.string().nullish(),
			timeZoneOverride: z.boolean().nullish(),
			captchaActive: z.boolean().nullish(),
			questions: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						before: z.string().nullish(),
						after: z.string().nullish(),
						required: z.boolean().nullish(),
						options: z.array(z.string()).nullish(),
						validation: z.string().nullish(),
						validationMessage: z.string().nullish(),
					}),
				)
				.nullish(),
			afterwards: z
				.looseObject({
					text: z.string().nullish(),
					url: z.string().nullish(),
					isUrl: z.boolean().nullish(),
					updateWholeBrowserWindow: z.boolean().nullish(),
					eventShouldAppendLinks: z.boolean().nullish(),
					ownerEvent: z
						.looseObject({
							title: z.string().nullish(),
							description: z.string().nullish(),
							location: z.string().nullish(),
							participants: z.array(z.string()).nullish(),
							usingInviteParticipants: z.boolean().nullish(),
						})
						.nullish(),
					bookerEvent: z
						.looseObject({
							title: z.string().nullish(),
							description: z.string().nullish(),
							location: z.string().nullish(),
							participants: z.array(z.string()).nullish(),
							usingInviteParticipants: z.boolean().nullish(),
						})
						.nullish(),
					bookingDescription: z.string().nullish(),
					bookingTitle: z.string().nullish(),
					bookingLocation: z.string().nullish(),
				})
				.nullish(),
			calendars: z
				.looseObject({
					calendarIds: z.array(z.string()).nullish(),
					targetCalendarId: z.string().nullish(),
				})
				.nullish(),
			cancelOrReschedule: z
				.looseObject({
					allowed: z.boolean().nullish(),
					cancellationInstructions: z.string().nullish(),
					limitMinutes: z.number().nullish(),
					limitMessage: z.string().nullish(),
					reasonRequired: z.boolean().nullish(),
					showReasonTextBox: z.boolean().nullish(),
				})
				.nullish(),
			display: z
				.looseObject({
					showTimeZone: z.boolean().nullish(),
					customThemeColor: z.string().nullish(),
					header: z.string().nullish(),
					footer: z.string().nullish(),
					initialAvailabilityLayout: z.string().nullish(),
					dayAvailabilityLayout: z.string().nullish(),
				})
				.nullish(),
			payments: z
				.looseObject({
					active: z.boolean().nullish(),
					currency: z.string().nullish(),
					priceType: z.string().nullish(),
					partner: z.string().nullish(),
					partnerDescription: z.string().nullish(),
					promotionCodeAllowed: z.boolean().nullish(),
					bookerReceiptRequired: z.boolean().nullish(),
					currencyFactor: z.number().nullish(),
					pricePerSlot: z.number().nullish(),
				})
				.nullish(),
			appointmentTypes: z
				.looseObject({
					active: z.boolean().nullish(),
					description: z.string().nullish(),
					combinable: z.boolean().nullish(),
					randomizable: z.boolean().nullish(),
					groupsCollapse: z.boolean().nullish(),
					groupsActive: z.boolean().nullish(),
					groupsDivider: z.string().nullish(),
					items: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								pic: z.string().nullish(),
								slotLength: z.string().nullish(),
								numberOfSlots: z.number().nullish(),
								price: z.number().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			teamMembers: z
				.looseObject({
					description: z.string().nullish(),
					active: z.boolean().nullish(),
					includeNoPreferenceOption: z.boolean().nullish(),
					assumeNoPreferenceOption: z.boolean().nullish(),
					allocationStrategy: z.string().nullish(),
					allocationStrategyOnReschedule: z.string().nullish(),
					items: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								pic: z.string().nullish(),
								email: z.string().nullish(),
								calendarId: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			tentative: z.looseObject({ active: z.boolean().nullish() }).nullish(),
			workingTimes: z
				.looseObject({
					fixedStart: z.string().nullish(),
					fixedEnd: z.string().nullish(),
					bookingPadding: z.string().nullish(),
					maxNoticeDays: z.number().nullish(),
					minNotice: z.string().nullish(),
					unitsPerSlot: z.number().nullish(),
					customAvailabilityToken: z.string().nullish(),
					workingDays: z
						.record(
							z.string(),
							z.array(
								z.looseObject({
									startTime: z.unknown().nullish(),
									endTime: z.unknown().nullish(),
								}),
							),
						)
						.nullish(),
					slotIncrement: z.string().nullish(),
					defaultDuration: z.string().nullish(),
					durations: z.string().nullish(),
					active: z.boolean().nullish(),
				})
				.nullish(),
			timeZone: z.string().nullish(),
			locale: z.string().nullish(),
			profileId: z.string().nullish(),
			status: z.string().nullish(),
			actions: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						created: z.string().nullish(),
						updated: z.string().nullish(),
						accountId: z.string().nullish(),
						profileId: z.string().nullish(),
						bookingId: z.string().nullish(),
						type: z.string().nullish(),
						status: z.string().nullish(),
						anchor: z.string().nullish(),
						offsetMinutes: z.number().nullish(),
						firedAt: z.string().nullish(),
						title: z.string().nullish(),
						to: z.string().nullish(),
						fromName: z.string().nullish(),
						fromAddress: z.string().nullish(),
						subject: z.string().nullish(),
						body: z.string().nullish(),
						creditsUsed: z.number().nullish(),
						attachIcs: z.boolean().nullish(),
						failureCode: z.string().nullish(),
						displayTimeZone: z.string().nullish(),
						withinQuota: z.boolean().nullish(),
						timeZone: z.string().nullish(),
						ycbmBranded: z.boolean().nullish(),
					}),
				)
				.nullish(),
			brandingType: z.string().nullish(),
		}),
		{ query: ['fields'], body: true },
	),
	'teamMembers.create': define(
		'POST',
		'/v1/profiles/{profileId}/teammembers/items',
		{
			fields: z.string().optional(),
			order: z.int().optional(),
			profileId: z.string().min(1),
			body: z.strictObject({
				account: z.string().min(1).optional(),
				id: z.string().optional(),
				name: z.string().optional(),
				description: z.string().optional(),
				pic: z.string().optional(),
				email: z.string().optional(),
				calendarId: z.string().optional(),
			}),
		},
		z.looseObject({
			value: z.looseObject({}).nullish(),
			filters: z.looseObject({}).nullish(),
		}),
		{ query: ['fields', 'order'], body: true },
	),
	'appointmentTypes.create': define(
		'POST',
		'/v1/profiles/{profileId}/appointmenttypes/items',
		{
			fields: z.string().optional(),
			order: z.int().optional(),
			profileId: z.string().min(1),
			body: z.strictObject({
				id: z.string().optional(),
				name: z.string().optional(),
				description: z.string().optional(),
				pic: z.string().optional(),
				slotLength: z.string().optional(),
				numberOfSlots: z.int().optional(),
				price: z.int().optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			pic: z.string().nullish(),
			slotLength: z.string().nullish(),
			numberOfSlots: z.number().nullish(),
			price: z.number().nullish(),
		}),
		{ query: ['fields', 'order'], body: true },
	),
	'bookings.create': define(
		'POST',
		'/v1/bookings',
		{
			fields: z.string().optional(),
			body: z.strictObject({
				title: z.string().optional(),
				startsAt: z.iso.datetime({ offset: true }).optional(),
				endsAt: z.iso.datetime({ offset: true }).optional(),
				noShow: z.boolean().optional(),
				locale: z.string().optional(),
				timeZone: z.string().optional(),
				cancelled: z.boolean().optional(),
				units: z.int().optional(),
				teamMember: z
					.strictObject({
						id: z.string().optional(),
						name: z.string().optional(),
						description: z.string().optional(),
						pic: z.string().optional(),
						email: z.string().optional(),
						calendarId: z.string().optional(),
					})
					.optional(),
				appointmentTypes: z
					.array(
						z.strictObject({
							id: z.string().optional(),
							name: z.string().optional(),
							description: z.string().optional(),
							pic: z.string().optional(),
							slotLength: z.string().optional(),
							numberOfSlots: z.int().optional(),
							price: z.int().optional(),
						}),
					)
					.optional(),
				answers: z
					.array(
						z.strictObject({
							code: z.string().optional(),
							string: z.string().optional(),
						}),
					)
					.optional(),
				linkFields: z.string().optional(),
				teamMemberId: z.string().optional(),
				appointmentTypesIds: z.array(z.string()).optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			accountId: z.string().nullish(),
			profileId: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			startsAt: z.string().nullish(),
			endsAt: z.string().nullish(),
			noShow: z.boolean().nullish(),
			locale: z.string().nullish(),
			timeZone: z.string().nullish(),
			rescheduledAt: z.string().nullish(),
			cancelledAt: z.string().nullish(),
			cancelled: z.boolean().nullish(),
			acceptedAt: z.string().nullish(),
			rejectedAt: z.string().nullish(),
			noShowAt: z.string().nullish(),
			cancelledBy: z.string().nullish(),
			rescheduledBy: z.string().nullish(),
			cancellationReason: z.string().nullish(),
			reviewAt: z.string().nullish(),
			ref: z.string().nullish(),
			units: z.number().nullish(),
			price: z.number().nullish(),
			currency: z.string().nullish(),
			teamMember: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					pic: z.string().nullish(),
					email: z.string().nullish(),
					calendarId: z.string().nullish(),
				})
				.nullish(),
			appointmentTypes: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						pic: z.string().nullish(),
						slotLength: z.string().nullish(),
						numberOfSlots: z.number().nullish(),
						price: z.number().nullish(),
					}),
				)
				.nullish(),
			answers: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						string: z.string().nullish(),
					}),
				)
				.nullish(),
			intentId: z.string().nullish(),
			promotionCode: z.string().nullish(),
			discount: z.number().nullish(),
			currencyFactor: z.number().nullish(),
			teamMemberId: z.string().nullish(),
			cancellable: z.boolean().nullish(),
			cancelReasonRequired: z.boolean().nullish(),
			appointmentTypesIds: z.array(z.string()).nullish(),
		}),
		{ query: ['fields'], body: true },
	),
	'teamMembers.delete': define(
		'DELETE',
		'/v1/profiles/{profileId}/teammembers/items/{teamMemberId}',
		{ profileId: z.string().min(1), teamMemberId: z.string().min(1) },
		z.never(),
		{},
	),
	'teamMembers.update': define(
		'PATCH',
		'/v1/profiles/{profileId}/teammembers/items/{teamMemberId}',
		{
			fields: z.string().optional(),
			order: z.int().optional(),
			profileId: z.string().min(1),
			teamMemberId: z.string().min(1),
			body: z.strictObject({
				id: z.string().optional(),
				name: z.string().optional(),
				description: z.string().optional(),
				pic: z.string().optional(),
				email: z.string().optional(),
				calendarId: z.string().optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			pic: z.string().nullish(),
			email: z.string().nullish(),
			calendarId: z.string().nullish(),
		}),
		{ query: ['fields', 'order'], body: true },
	),
	'appointmentTypes.delete': define(
		'DELETE',
		'/v1/profiles/{profileId}/appointmenttypes/items/{appointmentTypeId}',
		{ profileId: z.string().min(1), appointmentTypeId: z.string().min(1) },
		z.never(),
		{},
	),
	'appointmentTypes.update': define(
		'PATCH',
		'/v1/profiles/{profileId}/appointmenttypes/items/{appointmentTypeId}',
		{
			fields: z.string().optional(),
			order: z.int().optional(),
			profileId: z.string().min(1),
			appointmentTypeId: z.string().min(1),
			body: z.strictObject({
				id: z.string().optional(),
				name: z.string().optional(),
				description: z.string().optional(),
				pic: z.string().optional(),
				slotLength: z.string().optional(),
				numberOfSlots: z.int().optional(),
				price: z.int().optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			pic: z.string().nullish(),
			slotLength: z.string().nullish(),
			numberOfSlots: z.number().nullish(),
			price: z.number().nullish(),
		}),
		{ query: ['fields', 'order'], body: true },
	),
	'profiles.get': define(
		'GET',
		'/v1/profiles/{profileId}',
		{ fields: z.string().optional(), profileId: z.string().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			createdBy: z.string().nullish(),
			accountId: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			subdomain: z.string().nullish(),
			logo: z.string().nullish(),
			timeZoneOverride: z.boolean().nullish(),
			captchaActive: z.boolean().nullish(),
			questions: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						before: z.string().nullish(),
						after: z.string().nullish(),
						required: z.boolean().nullish(),
						options: z.array(z.string()).nullish(),
						validation: z.string().nullish(),
						validationMessage: z.string().nullish(),
					}),
				)
				.nullish(),
			afterwards: z
				.looseObject({
					text: z.string().nullish(),
					url: z.string().nullish(),
					isUrl: z.boolean().nullish(),
					updateWholeBrowserWindow: z.boolean().nullish(),
					eventShouldAppendLinks: z.boolean().nullish(),
					ownerEvent: z
						.looseObject({
							title: z.string().nullish(),
							description: z.string().nullish(),
							location: z.string().nullish(),
							participants: z.array(z.string()).nullish(),
							usingInviteParticipants: z.boolean().nullish(),
						})
						.nullish(),
					bookerEvent: z
						.looseObject({
							title: z.string().nullish(),
							description: z.string().nullish(),
							location: z.string().nullish(),
							participants: z.array(z.string()).nullish(),
							usingInviteParticipants: z.boolean().nullish(),
						})
						.nullish(),
					bookingDescription: z.string().nullish(),
					bookingTitle: z.string().nullish(),
					bookingLocation: z.string().nullish(),
				})
				.nullish(),
			calendars: z
				.looseObject({
					calendarIds: z.array(z.string()).nullish(),
					targetCalendarId: z.string().nullish(),
				})
				.nullish(),
			cancelOrReschedule: z
				.looseObject({
					allowed: z.boolean().nullish(),
					cancellationInstructions: z.string().nullish(),
					limitMinutes: z.number().nullish(),
					limitMessage: z.string().nullish(),
					reasonRequired: z.boolean().nullish(),
					showReasonTextBox: z.boolean().nullish(),
				})
				.nullish(),
			display: z
				.looseObject({
					showTimeZone: z.boolean().nullish(),
					customThemeColor: z.string().nullish(),
					header: z.string().nullish(),
					footer: z.string().nullish(),
					initialAvailabilityLayout: z.string().nullish(),
					dayAvailabilityLayout: z.string().nullish(),
				})
				.nullish(),
			payments: z
				.looseObject({
					active: z.boolean().nullish(),
					currency: z.string().nullish(),
					priceType: z.string().nullish(),
					partner: z.string().nullish(),
					partnerDescription: z.string().nullish(),
					promotionCodeAllowed: z.boolean().nullish(),
					bookerReceiptRequired: z.boolean().nullish(),
					currencyFactor: z.number().nullish(),
					pricePerSlot: z.number().nullish(),
				})
				.nullish(),
			appointmentTypes: z
				.looseObject({
					active: z.boolean().nullish(),
					description: z.string().nullish(),
					combinable: z.boolean().nullish(),
					randomizable: z.boolean().nullish(),
					groupsCollapse: z.boolean().nullish(),
					groupsActive: z.boolean().nullish(),
					groupsDivider: z.string().nullish(),
					items: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								pic: z.string().nullish(),
								slotLength: z.string().nullish(),
								numberOfSlots: z.number().nullish(),
								price: z.number().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			teamMembers: z
				.looseObject({
					description: z.string().nullish(),
					active: z.boolean().nullish(),
					includeNoPreferenceOption: z.boolean().nullish(),
					assumeNoPreferenceOption: z.boolean().nullish(),
					allocationStrategy: z.string().nullish(),
					allocationStrategyOnReschedule: z.string().nullish(),
					items: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								pic: z.string().nullish(),
								email: z.string().nullish(),
								calendarId: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			tentative: z.looseObject({ active: z.boolean().nullish() }).nullish(),
			workingTimes: z
				.looseObject({
					fixedStart: z.string().nullish(),
					fixedEnd: z.string().nullish(),
					bookingPadding: z.string().nullish(),
					maxNoticeDays: z.number().nullish(),
					minNotice: z.string().nullish(),
					unitsPerSlot: z.number().nullish(),
					customAvailabilityToken: z.string().nullish(),
					workingDays: z
						.record(
							z.string(),
							z.array(
								z.looseObject({
									startTime: z.unknown().nullish(),
									endTime: z.unknown().nullish(),
								}),
							),
						)
						.nullish(),
					slotIncrement: z.string().nullish(),
					defaultDuration: z.string().nullish(),
					durations: z.string().nullish(),
					active: z.boolean().nullish(),
				})
				.nullish(),
			timeZone: z.string().nullish(),
			locale: z.string().nullish(),
			profileId: z.string().nullish(),
			status: z.string().nullish(),
			actions: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						created: z.string().nullish(),
						updated: z.string().nullish(),
						accountId: z.string().nullish(),
						profileId: z.string().nullish(),
						bookingId: z.string().nullish(),
						type: z.string().nullish(),
						status: z.string().nullish(),
						anchor: z.string().nullish(),
						offsetMinutes: z.number().nullish(),
						firedAt: z.string().nullish(),
						title: z.string().nullish(),
						to: z.string().nullish(),
						fromName: z.string().nullish(),
						fromAddress: z.string().nullish(),
						subject: z.string().nullish(),
						body: z.string().nullish(),
						creditsUsed: z.number().nullish(),
						attachIcs: z.boolean().nullish(),
						failureCode: z.string().nullish(),
						displayTimeZone: z.string().nullish(),
						withinQuota: z.boolean().nullish(),
						timeZone: z.string().nullish(),
						ycbmBranded: z.boolean().nullish(),
					}),
				)
				.nullish(),
			brandingType: z.string().nullish(),
		}),
		{ query: ['fields'] },
	),
	'profiles.update': define(
		'PATCH',
		'/v1/profiles/{profileId}',
		{
			fields: z.string().optional(),
			profileId: z.string().min(1),
			body: z.strictObject({
				accountId: z.string().optional(),
				title: z.string().optional(),
				description: z.string().optional(),
				subdomain: z.string().optional(),
				logo: z.string().optional(),
				timeZoneOverride: z.boolean().optional(),
				captchaActive: z.boolean().optional(),
				accessCode: z.string().optional(),
				questions: z
					.array(
						z.strictObject({
							code: z.string().optional(),
							before: z.string().optional(),
							after: z.string().optional(),
							required: z.boolean().optional(),
							options: z.array(z.string()).optional(),
							validation: z.string().optional(),
							validationMessage: z.string().optional(),
						}),
					)
					.optional(),
				afterwards: z
					.strictObject({
						text: z.string().optional(),
						url: z.string().optional(),
						isUrl: z.boolean().optional(),
						updateWholeBrowserWindow: z.boolean().optional(),
						eventShouldAppendLinks: z.boolean().optional(),
						ownerEvent: z
							.strictObject({
								title: z.string().optional(),
								description: z.string().optional(),
								location: z.string().optional(),
								participants: z.array(z.string()).optional(),
								usingInviteParticipants: z.boolean().optional(),
							})
							.optional(),
						bookerEvent: z
							.strictObject({
								title: z.string().optional(),
								description: z.string().optional(),
								location: z.string().optional(),
								participants: z.array(z.string()).optional(),
								usingInviteParticipants: z.boolean().optional(),
							})
							.optional(),
						bookingDescription: z.string().optional(),
						bookingTitle: z.string().optional(),
						bookingLocation: z.string().optional(),
					})
					.optional(),
				calendars: z
					.strictObject({
						calendarIds: z.array(z.string()).optional(),
						targetCalendarId: z.string().optional(),
					})
					.optional(),
				cancelOrReschedule: z
					.strictObject({
						allowed: z.boolean().optional(),
						cancellationInstructions: z.string().optional(),
						limitMinutes: z.int().optional(),
						limitMessage: z.string().optional(),
						reasonRequired: z.boolean().optional(),
						showReasonTextBox: z.boolean().optional(),
					})
					.optional(),
				display: z
					.strictObject({
						showTimeZone: z.boolean().optional(),
						customThemeColor: z.string().optional(),
						header: z.string().optional(),
						footer: z.string().optional(),
						initialAvailabilityLayout: z.enum(['MONTH', 'DAY']).optional(),
						dayAvailabilityLayout: z.enum(['AGENDA', 'DAY_ONLY']).optional(),
					})
					.optional(),
				payments: z
					.strictObject({
						active: z.boolean().optional(),
						currency: z.string().optional(),
						priceType: z.enum(['PER_HOUR', 'PER_BOOKING']).optional(),
						partner: z.enum(['STRIPE']).optional(),
						partnerDescription: z.string().optional(),
						promotionCodeAllowed: z.boolean().optional(),
						bookerReceiptRequired: z.boolean().optional(),
						pricePerSlot: z.int().optional(),
					})
					.optional(),
				appointmentTypes: z
					.strictObject({
						active: z.boolean().optional(),
						description: z.string().optional(),
						combinable: z.boolean().optional(),
						randomizable: z.boolean().optional(),
						groupsCollapse: z.boolean().optional(),
						groupsActive: z.boolean().optional(),
						groupsDivider: z.string().optional(),
						items: z
							.array(
								z.strictObject({
									id: z.string().optional(),
									name: z.string().optional(),
									description: z.string().optional(),
									pic: z.string().optional(),
									slotLength: z.string().optional(),
									numberOfSlots: z.int().optional(),
									price: z.int().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				teamMembers: z
					.strictObject({
						description: z.string().optional(),
						active: z.boolean().optional(),
						includeNoPreferenceOption: z.boolean().optional(),
						assumeNoPreferenceOption: z.boolean().optional(),
						allocationStrategy: z
							.enum([
								'ORDERED',
								'RANDOM',
								'ROUND_ROBIN_MAXIMUM_AVAILABILITY',
								'ROUND_ROBIN_EQUAL_DISTRIBUTION',
								'ORDERED_FIRST_FREE',
								'RANDOM_FIRST_FREE',
							])
							.optional(),
						allocationStrategyOnReschedule: z
							.enum(['TRY_KEEPING_ORIGINAL', 'FORCE_ORIGINAL'])
							.optional(),
						items: z
							.array(
								z.strictObject({
									id: z.string().optional(),
									name: z.string().optional(),
									description: z.string().optional(),
									pic: z.string().optional(),
									email: z.string().optional(),
									calendarId: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				tentative: z
					.strictObject({ active: z.boolean().optional() })
					.optional(),
				workingTimes: z
					.strictObject({
						fixedStart: z.iso.date().optional(),
						fixedEnd: z.iso.date().optional(),
						bookingPadding: z.string().optional(),
						maxNoticeDays: z.int().optional(),
						minNotice: z.string().optional(),
						unitsPerSlot: z.int().optional(),
						customAvailabilityToken: z.string().optional(),
						workingDays: z
							.record(
								z.string(),
								z.array(
									z.strictObject({
										startTime: z.string().optional(),
										endTime: z.string().optional(),
									}),
								),
							)
							.optional(),
						slotIncrement: z.string().optional(),
						defaultDuration: z.string().optional(),
						durations: z.string().optional(),
					})
					.optional(),
				timeZone: z.string().optional(),
				locale: z.string().optional(),
				profileId: z.string().optional(),
				status: z.enum(['ONLINE', 'OFFLINE']).optional(),
				actions: z
					.array(
						z.strictObject({
							id: z.string().optional(),
							type: z
								.enum([
									'ZAP',
									'WEBHOOK',
									'EMAIL',
									'SMS',
									'SALESFORCE_TASK',
									'SALESFORCE_UPSERT',
								])
								.optional(),
							anchor: z
								.enum([
									'BOOKING_CREATED',
									'BOOKING_RESCHEDULED',
									'BOOKING_CANCELLED',
									'BOOKING_RESCHEDULED_BY_OWNER',
									'BOOKING_RESCHEDULED_BY_BOOKER',
									'BOOKING_CANCELLED_BY_OWNER',
									'BOOKING_CANCELLED_BY_BOOKER',
									'BOOKING_ACCEPTED',
									'BOOKING_REJECTED',
									'BOOKING_STARTS',
									'BOOKING_ENDS',
									'NO_SHOW',
									'booked',
									'rescheduled',
									'cancelled',
									'start',
									'end',
								])
								.optional(),
							offsetMinutes: z.int().optional(),
							title: z.string().optional(),
							to: z.string().optional(),
							fromName: z.string().optional(),
							fromAddress: z.string().optional(),
							subject: z.string().optional(),
							body: z.string().optional(),
							attachIcs: z.boolean().optional(),
							headers: z.record(z.string(), z.string()).optional(),
							timeZone: z.string().optional(),
						}),
					)
					.optional(),
				brandingType: z
					.enum(['NO_BRANDING', 'PAID_BRANDING', 'FREE_BRANDING'])
					.optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			createdBy: z.string().nullish(),
			accountId: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			subdomain: z.string().nullish(),
			logo: z.string().nullish(),
			timeZoneOverride: z.boolean().nullish(),
			captchaActive: z.boolean().nullish(),
			questions: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						before: z.string().nullish(),
						after: z.string().nullish(),
						required: z.boolean().nullish(),
						options: z.array(z.string()).nullish(),
						validation: z.string().nullish(),
						validationMessage: z.string().nullish(),
					}),
				)
				.nullish(),
			afterwards: z
				.looseObject({
					text: z.string().nullish(),
					url: z.string().nullish(),
					isUrl: z.boolean().nullish(),
					updateWholeBrowserWindow: z.boolean().nullish(),
					eventShouldAppendLinks: z.boolean().nullish(),
					ownerEvent: z
						.looseObject({
							title: z.string().nullish(),
							description: z.string().nullish(),
							location: z.string().nullish(),
							participants: z.array(z.string()).nullish(),
							usingInviteParticipants: z.boolean().nullish(),
						})
						.nullish(),
					bookerEvent: z
						.looseObject({
							title: z.string().nullish(),
							description: z.string().nullish(),
							location: z.string().nullish(),
							participants: z.array(z.string()).nullish(),
							usingInviteParticipants: z.boolean().nullish(),
						})
						.nullish(),
					bookingDescription: z.string().nullish(),
					bookingTitle: z.string().nullish(),
					bookingLocation: z.string().nullish(),
				})
				.nullish(),
			calendars: z
				.looseObject({
					calendarIds: z.array(z.string()).nullish(),
					targetCalendarId: z.string().nullish(),
				})
				.nullish(),
			cancelOrReschedule: z
				.looseObject({
					allowed: z.boolean().nullish(),
					cancellationInstructions: z.string().nullish(),
					limitMinutes: z.number().nullish(),
					limitMessage: z.string().nullish(),
					reasonRequired: z.boolean().nullish(),
					showReasonTextBox: z.boolean().nullish(),
				})
				.nullish(),
			display: z
				.looseObject({
					showTimeZone: z.boolean().nullish(),
					customThemeColor: z.string().nullish(),
					header: z.string().nullish(),
					footer: z.string().nullish(),
					initialAvailabilityLayout: z.string().nullish(),
					dayAvailabilityLayout: z.string().nullish(),
				})
				.nullish(),
			payments: z
				.looseObject({
					active: z.boolean().nullish(),
					currency: z.string().nullish(),
					priceType: z.string().nullish(),
					partner: z.string().nullish(),
					partnerDescription: z.string().nullish(),
					promotionCodeAllowed: z.boolean().nullish(),
					bookerReceiptRequired: z.boolean().nullish(),
					currencyFactor: z.number().nullish(),
					pricePerSlot: z.number().nullish(),
				})
				.nullish(),
			appointmentTypes: z
				.looseObject({
					active: z.boolean().nullish(),
					description: z.string().nullish(),
					combinable: z.boolean().nullish(),
					randomizable: z.boolean().nullish(),
					groupsCollapse: z.boolean().nullish(),
					groupsActive: z.boolean().nullish(),
					groupsDivider: z.string().nullish(),
					items: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								pic: z.string().nullish(),
								slotLength: z.string().nullish(),
								numberOfSlots: z.number().nullish(),
								price: z.number().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			teamMembers: z
				.looseObject({
					description: z.string().nullish(),
					active: z.boolean().nullish(),
					includeNoPreferenceOption: z.boolean().nullish(),
					assumeNoPreferenceOption: z.boolean().nullish(),
					allocationStrategy: z.string().nullish(),
					allocationStrategyOnReschedule: z.string().nullish(),
					items: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								pic: z.string().nullish(),
								email: z.string().nullish(),
								calendarId: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			tentative: z.looseObject({ active: z.boolean().nullish() }).nullish(),
			workingTimes: z
				.looseObject({
					fixedStart: z.string().nullish(),
					fixedEnd: z.string().nullish(),
					bookingPadding: z.string().nullish(),
					maxNoticeDays: z.number().nullish(),
					minNotice: z.string().nullish(),
					unitsPerSlot: z.number().nullish(),
					customAvailabilityToken: z.string().nullish(),
					workingDays: z
						.record(
							z.string(),
							z.array(
								z.looseObject({
									startTime: z.unknown().nullish(),
									endTime: z.unknown().nullish(),
								}),
							),
						)
						.nullish(),
					slotIncrement: z.string().nullish(),
					defaultDuration: z.string().nullish(),
					durations: z.string().nullish(),
					active: z.boolean().nullish(),
				})
				.nullish(),
			timeZone: z.string().nullish(),
			locale: z.string().nullish(),
			profileId: z.string().nullish(),
			status: z.string().nullish(),
			actions: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						created: z.string().nullish(),
						updated: z.string().nullish(),
						accountId: z.string().nullish(),
						profileId: z.string().nullish(),
						bookingId: z.string().nullish(),
						type: z.string().nullish(),
						status: z.string().nullish(),
						anchor: z.string().nullish(),
						offsetMinutes: z.number().nullish(),
						firedAt: z.string().nullish(),
						title: z.string().nullish(),
						to: z.string().nullish(),
						fromName: z.string().nullish(),
						fromAddress: z.string().nullish(),
						subject: z.string().nullish(),
						body: z.string().nullish(),
						creditsUsed: z.number().nullish(),
						attachIcs: z.boolean().nullish(),
						failureCode: z.string().nullish(),
						displayTimeZone: z.string().nullish(),
						withinQuota: z.boolean().nullish(),
						timeZone: z.string().nullish(),
						ycbmBranded: z.boolean().nullish(),
					}),
				)
				.nullish(),
			brandingType: z.string().nullish(),
		}),
		{ query: ['fields'], body: true },
	),
	'bookings.get': define(
		'GET',
		'/v1/bookings/{bookingId}',
		{
			displayTimeZone: z.string().optional(),
			fields: z.string().optional(),
			bookingId: z.string().min(1),
		},
		z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			accountId: z.string().nullish(),
			profileId: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			startsAt: z.string().nullish(),
			endsAt: z.string().nullish(),
			noShow: z.boolean().nullish(),
			locale: z.string().nullish(),
			timeZone: z.string().nullish(),
			rescheduledAt: z.string().nullish(),
			cancelledAt: z.string().nullish(),
			cancelled: z.boolean().nullish(),
			acceptedAt: z.string().nullish(),
			rejectedAt: z.string().nullish(),
			noShowAt: z.string().nullish(),
			cancelledBy: z.string().nullish(),
			rescheduledBy: z.string().nullish(),
			cancellationReason: z.string().nullish(),
			reviewAt: z.string().nullish(),
			ref: z.string().nullish(),
			units: z.number().nullish(),
			price: z.number().nullish(),
			currency: z.string().nullish(),
			teamMember: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					pic: z.string().nullish(),
					email: z.string().nullish(),
					calendarId: z.string().nullish(),
				})
				.nullish(),
			appointmentTypes: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						pic: z.string().nullish(),
						slotLength: z.string().nullish(),
						numberOfSlots: z.number().nullish(),
						price: z.number().nullish(),
					}),
				)
				.nullish(),
			answers: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						string: z.string().nullish(),
					}),
				)
				.nullish(),
			intentId: z.string().nullish(),
			promotionCode: z.string().nullish(),
			discount: z.number().nullish(),
			currencyFactor: z.number().nullish(),
			teamMemberId: z.string().nullish(),
			cancellable: z.boolean().nullish(),
			cancelReasonRequired: z.boolean().nullish(),
			appointmentTypesIds: z.array(z.string()).nullish(),
		}),
		{ query: ['displayTimeZone', 'fields'] },
	),
	'bookings.delete': define(
		'DELETE',
		'/v1/bookings/{bookingId}',
		{ bookingId: z.string().min(1) },
		z.never(),
		{},
	),
	'bookings.update': define(
		'PATCH',
		'/v1/bookings/{bookingId}',
		{
			fields: z.string().optional(),
			displayTimeZone: z.string().optional(),
			bookingId: z.string().min(1),
			body: z.strictObject({
				title: z.string().optional(),
				startsAt: z.iso.datetime({ offset: true }).optional(),
				endsAt: z.iso.datetime({ offset: true }).optional(),
				noShow: z.boolean().optional(),
				locale: z.string().optional(),
				timeZone: z.string().optional(),
				cancelled: z.boolean().optional(),
				units: z.int().optional(),
				teamMember: z
					.strictObject({
						id: z.string().optional(),
						name: z.string().optional(),
						description: z.string().optional(),
						pic: z.string().optional(),
						email: z.string().optional(),
						calendarId: z.string().optional(),
					})
					.optional(),
				appointmentTypes: z
					.array(
						z.strictObject({
							id: z.string().optional(),
							name: z.string().optional(),
							description: z.string().optional(),
							pic: z.string().optional(),
							slotLength: z.string().optional(),
							numberOfSlots: z.int().optional(),
							price: z.int().optional(),
						}),
					)
					.optional(),
				answers: z
					.array(
						z.strictObject({
							code: z.string().optional(),
							string: z.string().optional(),
						}),
					)
					.optional(),
				linkFields: z.string().optional(),
				teamMemberId: z.string().optional(),
				appointmentTypesIds: z.array(z.string()).optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			accountId: z.string().nullish(),
			profileId: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			startsAt: z.string().nullish(),
			endsAt: z.string().nullish(),
			noShow: z.boolean().nullish(),
			locale: z.string().nullish(),
			timeZone: z.string().nullish(),
			rescheduledAt: z.string().nullish(),
			cancelledAt: z.string().nullish(),
			cancelled: z.boolean().nullish(),
			acceptedAt: z.string().nullish(),
			rejectedAt: z.string().nullish(),
			noShowAt: z.string().nullish(),
			cancelledBy: z.string().nullish(),
			rescheduledBy: z.string().nullish(),
			cancellationReason: z.string().nullish(),
			reviewAt: z.string().nullish(),
			ref: z.string().nullish(),
			units: z.number().nullish(),
			price: z.number().nullish(),
			currency: z.string().nullish(),
			teamMember: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					pic: z.string().nullish(),
					email: z.string().nullish(),
					calendarId: z.string().nullish(),
				})
				.nullish(),
			appointmentTypes: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						pic: z.string().nullish(),
						slotLength: z.string().nullish(),
						numberOfSlots: z.number().nullish(),
						price: z.number().nullish(),
					}),
				)
				.nullish(),
			answers: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						string: z.string().nullish(),
					}),
				)
				.nullish(),
			intentId: z.string().nullish(),
			promotionCode: z.string().nullish(),
			discount: z.number().nullish(),
			currencyFactor: z.number().nullish(),
			teamMemberId: z.string().nullish(),
			cancellable: z.boolean().nullish(),
			cancelReasonRequired: z.boolean().nullish(),
			appointmentTypesIds: z.array(z.string()).nullish(),
		}),
		{ query: ['fields', 'displayTimeZone'], body: true },
	),
	'bookings.list': define(
		'GET',
		'/v1/{accountId}/bookings',
		{
			boundaryStartsAt: z.iso.datetime({ offset: true }).optional(),
			boundaryId: z.string().min(1).optional(),
			fields: z.string().optional(),
			displayTimeZone: z.string().optional(),
			direction: z.enum(['forwards', 'backwards']).optional(),
		},
		z.object({
			data: z.array(
				z.looseObject({
					id: z.string().optional(),
					startsAt: z.string().optional(),
					endsAt: z.string().optional(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
		{
			query: [
				'boundaryStartsAt',
				'boundaryId',
				'fields',
				'displayTimeZone',
				'direction',
			],
			account: true,
			links: true,
		},
	),
	'bookings.query': define(
		'GET',
		'/v1/accounts/{accountId}/bookings/query',
		{
			bookingPageIds: z.array(z.string().min(1)).min(1).optional(),
			statuses: z
				.array(
					z.enum([
						'tentative',
						'rejected',
						'cancelled',
						'upcoming',
						'inProgress',
						'finished',
						'noShow',
					]),
				)
				.min(1)
				.optional(),
			fromBookingId: z.string().min(1).optional(),
			from: z.iso.datetime({ offset: true }),
			to: z.iso.datetime({ offset: true }).optional(),
			searchTextCriteria: z
				.array(z.enum(['title', 'form', 'ref']))
				.min(1)
				.optional(),
			searchTimeRangeCriteria: z.enum(['startsAt', 'createdAt']).optional(),
			searchText: z.string().optional(),
			direction: z.enum(['forwards', 'backwards']).optional(),
			sortBy: z.enum(['startsAt', 'createdAt']).optional(),
			pageSize: z.int().min(10).max(500).optional(),
		},
		z.object({
			data: z.array(
				z.looseObject({
					id: z.string().optional(),
					startsAt: z.string().optional(),
					endsAt: z.string().optional(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
		{
			query: [
				'bookingPageIds',
				'statuses',
				'fromBookingId',
				'from',
				'to',
				'searchTextCriteria',
				'searchTimeRangeCriteria',
				'searchText',
				'direction',
				'sortBy',
				'pageSize',
			],
			account: true,
			links: true,
		},
	),
	'permissions.create': define(
		'POST',
		'/v1/permissions',
		{
			body: z
				.strictObject({
					fromAccount: z.strictObject({ email: z.email() }),
					toAccount: z.strictObject({ email: z.email() }),
					type: z.enum(['ORG_CONTRIBUTOR', 'ORG_PROFILE_EDITOR']),
					resource: z.string().min(1).optional(),
				})
				.refine(
					(value) =>
						value.type !== 'ORG_PROFILE_EDITOR' || Boolean(value.resource),
					{ message: 'Profile editors need a booking page resource.' },
				),
		},
		z.looseObject({}),
		{ body: true },
	),
	'permissions.createMany': define(
		'POST',
		'/v1/permissions/batch',
		{
			body: z
				.array(
					z
						.strictObject({
							fromAccount: z.strictObject({ email: z.email() }),
							toAccount: z.strictObject({ email: z.email() }),
							type: z.enum(['ORG_CONTRIBUTOR', 'ORG_PROFILE_EDITOR']),
							resource: z.string().min(1).optional(),
						})
						.refine(
							(value) =>
								value.type !== 'ORG_PROFILE_EDITOR' || Boolean(value.resource),
							{ message: 'Profile editors need a booking page resource.' },
						),
				)
				.min(1),
		},
		z.array(z.looseObject({ id: z.string().optional() })),
		{ body: true },
	),
	'permissions.send': define(
		'PATCH',
		'/v1/permissions/{permissionId}',
		{
			permissionId: z.string().min(1),
			body: z.strictObject({ requestedAction: z.literal('pushRequest') }),
		},
		z.looseObject({}),
		{ body: true },
	),
	'permissions.sendMany': define(
		'PATCH',
		'/v1/permissions/batch',
		{
			permissionIds: z.array(z.string().regex(/^[a-zA-Z0-9_-]+$/)).min(1),
			body: z.strictObject({ requestedAction: z.literal('pushRequest') }),
		},
		z.looseObject({}),
		{ query: ['permissionIds'], body: true },
	),
} as const;
export const endpoints = {
	profiles: {
		list: operations['profiles.list'].endpoint,
		create: operations['profiles.create'].endpoint,
		get: operations['profiles.get'].endpoint,
		update: operations['profiles.update'].endpoint,
	},
	teamMembers: {
		create: operations['teamMembers.create'].endpoint,
		delete: operations['teamMembers.delete'].endpoint,
		update: operations['teamMembers.update'].endpoint,
	},
	appointmentTypes: {
		create: operations['appointmentTypes.create'].endpoint,
		delete: operations['appointmentTypes.delete'].endpoint,
		update: operations['appointmentTypes.update'].endpoint,
	},
	bookings: {
		create: operations['bookings.create'].endpoint,
		get: operations['bookings.get'].endpoint,
		delete: operations['bookings.delete'].endpoint,
		update: operations['bookings.update'].endpoint,
		list: operations['bookings.list'].endpoint,
		query: operations['bookings.query'].endpoint,
	},
	permissions: {
		create: operations['permissions.create'].endpoint,
		createMany: operations['permissions.createMany'].endpoint,
		send: operations['permissions.send'].endpoint,
		sendMany: operations['permissions.sendMany'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'profiles.list': {
		input: operations['profiles.list'].input,
		output: operations['profiles.list'].output,
	},
	'profiles.create': {
		input: operations['profiles.create'].input,
		output: operations['profiles.create'].output,
	},
	'teamMembers.create': {
		input: operations['teamMembers.create'].input,
		output: operations['teamMembers.create'].output,
	},
	'appointmentTypes.create': {
		input: operations['appointmentTypes.create'].input,
		output: operations['appointmentTypes.create'].output,
	},
	'bookings.create': {
		input: operations['bookings.create'].input,
		output: operations['bookings.create'].output,
	},
	'teamMembers.delete': {
		input: operations['teamMembers.delete'].input,
		output: operations['teamMembers.delete'].output,
	},
	'teamMembers.update': {
		input: operations['teamMembers.update'].input,
		output: operations['teamMembers.update'].output,
	},
	'appointmentTypes.delete': {
		input: operations['appointmentTypes.delete'].input,
		output: operations['appointmentTypes.delete'].output,
	},
	'appointmentTypes.update': {
		input: operations['appointmentTypes.update'].input,
		output: operations['appointmentTypes.update'].output,
	},
	'profiles.get': {
		input: operations['profiles.get'].input,
		output: operations['profiles.get'].output,
	},
	'profiles.update': {
		input: operations['profiles.update'].input,
		output: operations['profiles.update'].output,
	},
	'bookings.get': {
		input: operations['bookings.get'].input,
		output: operations['bookings.get'].output,
	},
	'bookings.delete': {
		input: operations['bookings.delete'].input,
		output: operations['bookings.delete'].output,
	},
	'bookings.update': {
		input: operations['bookings.update'].input,
		output: operations['bookings.update'].output,
	},
	'bookings.list': {
		input: operations['bookings.list'].input,
		output: operations['bookings.list'].output,
	},
	'bookings.query': {
		input: operations['bookings.query'].input,
		output: operations['bookings.query'].output,
	},
	'permissions.create': {
		input: operations['permissions.create'].input,
		output: operations['permissions.create'].output,
	},
	'permissions.createMany': {
		input: operations['permissions.createMany'].input,
		output: operations['permissions.createMany'].output,
	},
	'permissions.send': {
		input: operations['permissions.send'].input,
		output: operations['permissions.send'].output,
	},
	'permissions.sendMany': {
		input: operations['permissions.sendMany'].input,
		output: operations['permissions.sendMany'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'profiles.list': {
		riskLevel: 'read',
		description: 'List the booking pages available to your account.',
	},
	'profiles.create': {
		riskLevel: 'destructive',
		description:
			'Create a booking page with its scheduling, notifications, and display settings.',
	},
	'teamMembers.create': {
		riskLevel: 'write',
		description: 'Add a team member to a booking page.',
	},
	'appointmentTypes.create': {
		riskLevel: 'write',
		description: 'Add an appointment type to a booking page.',
	},
	'bookings.create': {
		riskLevel: 'destructive',
		description: 'Create a booking with the supplied time and answers.',
	},
	'teamMembers.delete': {
		riskLevel: 'destructive',
		description: 'Remove a team member from a booking page.',
	},
	'teamMembers.update': {
		riskLevel: 'write',
		description: 'Update a team member assigned to a booking page.',
	},
	'appointmentTypes.delete': {
		riskLevel: 'destructive',
		description: 'Remove an appointment type from a booking page.',
	},
	'appointmentTypes.update': {
		riskLevel: 'write',
		description: 'Change an appointment type on a booking page.',
	},
	'profiles.get': {
		riskLevel: 'read',
		description: 'Get a booking page and its supported settings.',
	},
	'profiles.update': {
		riskLevel: 'destructive',
		description:
			'Change a booking page and its scheduling or notification settings.',
	},
	'bookings.get': { riskLevel: 'read', description: 'Get a booking by ID.' },
	'bookings.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a booking by ID.',
	},
	'bookings.update': {
		riskLevel: 'destructive',
		description: 'Update, cancel, or mark a booking as a no-show.',
	},
	'bookings.list': {
		riskLevel: 'read',
		description:
			'List account bookings, optionally using the cursor from the Link header.',
	},
	'bookings.query': {
		riskLevel: 'read',
		description:
			'Search account bookings by time range, booking page, or status.',
	},
	'permissions.create': {
		riskLevel: 'destructive',
		description: 'Create an invitation or grant a booking page editor role.',
	},
	'permissions.createMany': {
		riskLevel: 'destructive',
		description:
			'Create invitations or grant booking page editor roles in bulk.',
	},
	'permissions.send': {
		riskLevel: 'destructive',
		description: 'Send the invitation email for the given permission.',
	},
	'permissions.sendMany': {
		riskLevel: 'destructive',
		description: 'Send invitation emails for the specified permissions.',
	},
} as const;
