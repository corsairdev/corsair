// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';

const outputSchema1 = z.looseObject({
	data: z
		.looseObject({
			id: z.unknown().nullish(),
			emails: z.unknown().nullish(),
			fullName: z.unknown().nullish(),
			reason: z.unknown().nullish(),
			scope: z.unknown().nullish(),
			locationIds: z.unknown().nullish(),
			locationId: z.unknown().nullish(),
			aliases: z.unknown().nullish(),
			phoneNumbers: z.unknown().nullish(),
			otherKeywords: z.unknown().nullish(),
			description: z.unknown().nullish(),
			externalId: z.unknown().nullish(),
			photoUrl: z.unknown().nullish(),
			createdAt: z.unknown().nullish(),
			updatedAt: z.unknown().nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema2 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				emails: z.unknown().nullish(),
				fullName: z.unknown().nullish(),
				reason: z.unknown().nullish(),
				scope: z.unknown().nullish(),
				locationIds: z.unknown().nullish(),
				locationId: z.unknown().nullish(),
				aliases: z.unknown().nullish(),
				phoneNumbers: z.unknown().nullish(),
				otherKeywords: z.unknown().nullish(),
				description: z.unknown().nullish(),
				externalId: z.unknown().nullish(),
				photoUrl: z.unknown().nullish(),
				createdAt: z.unknown().nullish(),
				updatedAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema3 = z.looseObject({
	data: z
		.looseObject({
			id: z.unknown().nullish(),
			fullName: z.unknown().nullish(),
			email: z.unknown().nullish(),
			isDelivery: z.unknown().nullish(),
			agreementStatus: z.unknown().nullish(),
			notes: z.unknown().nullish(),
			signedOutAt: z.unknown().nullish(),
			SignedInAt: z.unknown().nullish(),
			flowId: z.unknown().nullish(),
			locationId: z.unknown().nullish(),
			customFields: z.unknown().nullish(),
			host: z
				.looseObject({
					name: z.unknown().nullish(),
					email: z.unknown().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema4 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				locationIds: z.array(z.unknown()).nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				subscriptions: z.array(z.unknown()).nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const inputSchema5 = z.strictObject({
	delivery: z.strictObject({
		trackingNumber: z.string().optional(),
		deliveryAreaId: z.string(),
		carrierId: z.string().optional(),
		recipientEmployeeId: z.string().optional(),
	}),
});
const outputSchema6 = z.looseObject({
	data: z
		.looseObject({
			id: z.unknown().nullish(),
			locationId: z.unknown().nullish(),
			deliveryArea: z
				.looseObject({
					id: z.unknown().nullish(),
					name: z.unknown().nullish(),
					locationId: z.unknown().nullish(),
					createdAt: z.unknown().nullish(),
					updatedAt: z.unknown().nullish(),
				})
				.nullish(),
			status: z.unknown().nullish(),
			trackingCode: z.unknown().nullish(),
			carrier: z
				.looseObject({
					id: z.unknown().nullish(),
					slug: z.unknown().nullish(),
					name: z.unknown().nullish(),
					createdAt: z.unknown().nullish(),
					updatedAt: z.unknown().nullish(),
				})
				.nullish(),
			recipient: z
				.looseObject({
					id: z.unknown().nullish(),
					type: z.unknown().nullish(),
					name: z.unknown().nullish(),
				})
				.nullish(),
			pickedUpBy: z
				.looseObject({
					id: z.unknown().nullish(),
					type: z.unknown().nullish(),
					name: z.unknown().nullish(),
				})
				.nullish(),
			pickedUpAt: z.unknown().nullish(),
			labelPhoto: z
				.looseObject({
					full: z.string().nullish(),
					thumbnail: z.string().nullish(),
				})
				.nullish(),
			signOutPhoto: z
				.looseObject({
					full: z.string().nullish(),
					thumbnail: z.string().nullish(),
				})
				.nullish(),
			createdAt: z.unknown().nullish(),
			updatedAt: z.unknown().nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const inputSchema7 = z.strictObject({
	desk: z.strictObject({
		locationId: z.string(),
		floorId: z.string(),
		name: z.string(),
		neighborhoodId: z.string().optional(),
		assignedTo: z.string().optional(),
		enabled: z.boolean().optional(),
		xPos: z.number().optional(),
		yPos: z.number().optional(),
	}),
});
const outputSchema8 = z.looseObject({
	data: z
		.looseObject({
			id: z.unknown().nullish(),
			name: z.unknown().nullish(),
			createdAt: z.unknown().nullish(),
			updatedAt: z.unknown().nullish(),
			isAvailable: z.unknown().nullish(),
			assignedTo: z.unknown().nullish(),
			locationId: z.unknown().nullish(),
			floorId: z.unknown().nullish(),
			floorName: z.unknown().nullish(),
			neighborhoodId: z.unknown().nullish(),
			neighborhoodName: z.unknown().nullish(),
			xPos: z.unknown().nullish(),
			yPos: z.unknown().nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const inputSchema9 = z.strictObject({
	entry: z.strictObject({
		locationId: z.string(),
		flowId: z.string(),
		fullName: z.string(),
		email: z.string().optional(),
		signedInAt: z.iso.datetime({ offset: true }).optional(),
		photoBase64: z.string().optional(),
		printBadge: z.boolean().optional(),
		notifyHost: z.boolean().optional(),
		customFields: z
			.array(z.strictObject({ field: z.string(), value: z.string() }))
			.optional(),
	}),
});
const outputSchema10 = z.looseObject({
	data: z
		.looseObject({
			id: z.unknown().nullish(),
			fullName: z.unknown().nullish(),
			email: z.unknown().nullish(),
			isDelivery: z.unknown().nullish(),
			agreementsStatus: z.unknown().nullish(),
			nda: z.unknown().nullish(),
			notes: z.unknown().nullish(),
			signedOutAt: z.unknown().nullish(),
			signedInAt: z.unknown().nullish(),
			signedInVia: z.unknown().nullish(),
			signedOutVia: z.unknown().nullish(),
			signedInBy: z.unknown().nullish(),
			signedOutBy: z.unknown().nullish(),
			customFields: z.unknown().nullish(),
			host: z
				.looseObject({
					name: z.unknown().nullish(),
					email: z.unknown().nullish(),
				})
				.nullish(),
			invite: z
				.looseObject({
					id: z.unknown().nullish(),
					createdAt: z.unknown().nullish(),
					updatedAt: z.unknown().nullish(),
					expectedArrivalAt: z.unknown().nullish(),
					expectedDepartureAt: z.unknown().nullish(),
					type: z.unknown().nullish(),
					flowId: z.unknown().nullish(),
					locationId: z.unknown().nullish(),
					approvalStatus: z.unknown().nullish(),
					notes: z.unknown().nullish(),
					customFields: z.unknown().nullish(),
					secretToken: z.unknown().nullish(),
					sendEmailToInvitee: z.unknown().nullish(),
					invitee: z.unknown().nullish(),
					host: z.unknown().nullish(),
					photoUrl: z.unknown().nullish(),
					preregistrationLink: z.unknown().nullish(),
				})
				.nullish(),
			flowId: z.unknown().nullish(),
			locationId: z.unknown().nullish(),
			photo: z
				.looseObject({
					large: z.string().nullish(),
					original: z.string().nullish(),
					small: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const inputSchema11 = z.strictObject({
	invite: z.strictObject({
		inviteId: z.string().optional(),
		expectedArrivalAt: z.iso.datetime({ offset: true }),
		expectedDepartureAt: z.iso.datetime({ offset: true }).optional(),
		invitee: z.strictObject({ name: z.string(), email: z.string().optional() }),
		locationId: z.string(),
		flowId: z.string().optional(),
		notes: z.string().optional(),
		sendEmailToInvitee: z.boolean().optional(),
		hostEmployeeId: z.string().optional(),
		customFields: z
			.array(z.strictObject({ field: z.string(), value: z.string() }))
			.optional(),
		photoBase64: z.string().optional(),
	}),
});
const outputSchema12 = z.looseObject({
	data: z
		.looseObject({
			id: z.unknown().nullish(),
			createdAt: z.unknown().nullish(),
			updatedAt: z.unknown().nullish(),
			expectedArrivalAt: z.unknown().nullish(),
			expectedDepartureAt: z.unknown().nullish(),
			type: z.unknown().nullish(),
			flowId: z.unknown().nullish(),
			locationId: z.unknown().nullish(),
			approvalStatus: z.unknown().nullish(),
			notes: z.unknown().nullish(),
			customFields: z.unknown().nullish(),
			secretToken: z.unknown().nullish(),
			sendEmailToInvitee: z.unknown().nullish(),
			invitee: z
				.looseObject({
					name: z.unknown().nullish(),
					email: z.unknown().nullish(),
				})
				.nullish(),
			host: z
				.looseObject({
					name: z.unknown().nullish(),
					email: z.unknown().nullish(),
				})
				.nullish(),
			photoUrl: z.unknown().nullish(),
			preregistrationLink: z.unknown().nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const inputSchema13 = z.strictObject({
	recurringInvite: z.strictObject({
		startTime: z.iso.datetime({ offset: true }),
		recurrenceRule: z.string(),
		notes: z.string().optional(),
		flowId: z.string(),
		locationId: z.string(),
		invitee: z.strictObject({ name: z.string(), email: z.string().optional() }),
		hostEmployeeId: z.string().optional(),
		customFields: z
			.array(z.strictObject({ field: z.string(), value: z.string() }))
			.optional(),
	}),
});
const outputSchema14 = z.looseObject({
	data: z
		.looseObject({
			id: z.unknown().nullish(),
			createdAt: z.unknown().nullish(),
			updatedAt: z.unknown().nullish(),
			startTime: z.unknown().nullish(),
			recurrenceRule: z.unknown().nullish(),
			notes: z.unknown().nullish(),
			customFields: z.unknown().nullish(),
			secretToken: z.unknown().nullish(),
			flowId: z.unknown().nullish(),
			locationId: z.unknown().nullish(),
			invitee: z
				.looseObject({
					name: z.unknown().nullish(),
					email: z.unknown().nullish(),
				})
				.nullish(),
			host: z
				.looseObject({
					name: z.unknown().nullish(),
					email: z.unknown().nullish(),
				})
				.nullish(),
			inviteIds: z.unknown().nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const inputSchema15 = z.strictObject({
	reservation: z.strictObject({
		spaceId: z.string().min(1).optional(),
		locationId: z.string().min(1),
		spaceType: z.enum(['DESK', 'ROOM']),
		userEmail: z.email(),
		startTime: z.iso.datetime(),
		endTime: z.iso.datetime().optional(),
	}),
});
const outputSchema16 = z.looseObject({
	data: z
		.looseObject({
			id: z.unknown().nullish(),
			startTime: z.unknown().nullish(),
			endTime: z.unknown().nullish(),
			checkedInAt: z.unknown().nullish(),
			checkedOutAt: z.unknown().nullish(),
			space: z
				.looseObject({
					id: z.unknown().nullish(),
					name: z.unknown().nullish(),
					type: z.unknown().nullish(),
					createdAt: z.unknown().nullish(),
					updatedAt: z.unknown().nullish(),
					isAvailable: z.unknown().nullish(),
					assignedTo: z.unknown().nullish(),
					locationId: z.unknown().nullish(),
					floorId: z.unknown().nullish(),
					floorName: z.unknown().nullish(),
					neighborhoodId: z.unknown().nullish(),
					neighborhoodName: z.unknown().nullish(),
				})
				.nullish(),
			status: z.unknown().nullish(),
			reservedBy: z
				.looseObject({
					name: z.unknown().nullish(),
					email: z.unknown().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema17 = z.looseObject({
	data: z
		.looseObject({
			id: z.unknown().nullish(),
			expectedArrivalAt: z.unknown().nullish(),
			expectedDepartureAt: z.unknown().nullish(),
			arrivedAt: z.unknown().nullish(),
			departedAt: z.unknown().nullish(),
			flowId: z.unknown().nullish(),
			locationId: z.unknown().nullish(),
			approvalStatus: z.unknown().nullish(),
			registrationURL: z.unknown().nullish(),
			scheduledFor: z
				.looseObject({
					id: z.unknown().nullish(),
					type: z.unknown().nullish(),
					name: z.unknown().nullish(),
					email: z.unknown().nullish(),
				})
				.nullish(),
			createdAt: z.unknown().nullish(),
			updatedAt: z.unknown().nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema18 = z.looseObject({
	data: z.looseObject({}).nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema19 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				locationId: z.unknown().nullish(),
				deliveryArea: z
					.looseObject({
						id: z.unknown().nullish(),
						name: z.unknown().nullish(),
						locationId: z.unknown().nullish(),
						createdAt: z.unknown().nullish(),
						updatedAt: z.unknown().nullish(),
					})
					.nullish(),
				status: z.unknown().nullish(),
				trackingCode: z.unknown().nullish(),
				carrier: z
					.looseObject({
						id: z.unknown().nullish(),
						slug: z.unknown().nullish(),
						name: z.unknown().nullish(),
						createdAt: z.unknown().nullish(),
						updatedAt: z.unknown().nullish(),
					})
					.nullish(),
				recipient: z
					.looseObject({
						id: z.unknown().nullish(),
						type: z.unknown().nullish(),
						name: z.unknown().nullish(),
					})
					.nullish(),
				pickedUpBy: z
					.looseObject({
						id: z.unknown().nullish(),
						type: z.unknown().nullish(),
						name: z.unknown().nullish(),
					})
					.nullish(),
				pickedUpAt: z.unknown().nullish(),
				labelPhoto: z
					.looseObject({
						full: z.unknown().nullish(),
						thumbnail: z.unknown().nullish(),
					})
					.nullish(),
				signOutPhoto: z
					.looseObject({
						full: z.unknown().nullish(),
						thumbnail: z.unknown().nullish(),
					})
					.nullish(),
				createdAt: z.unknown().nullish(),
				updatedAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema20 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				name: z.unknown().nullish(),
				createdAt: z.unknown().nullish(),
				updatedAt: z.unknown().nullish(),
				isAvailable: z.unknown().nullish(),
				assignedTo: z.unknown().nullish(),
				locationId: z.unknown().nullish(),
				floorId: z.unknown().nullish(),
				floorName: z.unknown().nullish(),
				neighborhoodId: z.unknown().nullish(),
				neighborhoodName: z.unknown().nullish(),
				xPos: z.unknown().nullish(),
				yPos: z.unknown().nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema21 = z.looseObject({
	data: z
		.looseObject({
			id: z.unknown().nullish(),
			name: z.unknown().nullish(),
			email: z.unknown().nullish(),
			locationIds: z.unknown().nullish(),
			defaultLocationId: z.unknown().nullish(),
			createdAt: z.unknown().nullish(),
			updatedAt: z.unknown().nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema22 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				name: z.unknown().nullish(),
				email: z.unknown().nullish(),
				locationIds: z.unknown().nullish(),
				defaultLocationId: z.unknown().nullish(),
				createdAt: z.unknown().nullish(),
				updatedAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema23 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				fullName: z.unknown().nullish(),
				email: z.unknown().nullish(),
				isDelivery: z.unknown().nullish(),
				agreementsStatus: z.unknown().nullish(),
				nda: z.unknown().nullish(),
				notes: z.unknown().nullish(),
				signedOutAt: z.unknown().nullish(),
				signedInAt: z.unknown().nullish(),
				signedInVia: z.unknown().nullish(),
				signedOutVia: z.unknown().nullish(),
				signedInBy: z.unknown().nullish(),
				signedOutBy: z.unknown().nullish(),
				customFields: z.unknown().nullish(),
				host: z
					.looseObject({
						name: z.unknown().nullish(),
						email: z.unknown().nullish(),
					})
					.nullish(),
				invite: z
					.looseObject({
						id: z.unknown().nullish(),
						createdAt: z.unknown().nullish(),
						updatedAt: z.unknown().nullish(),
						expectedArrivalAt: z.unknown().nullish(),
						expectedDepartureAt: z.unknown().nullish(),
						type: z.unknown().nullish(),
						flowId: z.unknown().nullish(),
						locationId: z.unknown().nullish(),
						approvalStatus: z.unknown().nullish(),
						notes: z.unknown().nullish(),
						customFields: z.unknown().nullish(),
						secretToken: z.unknown().nullish(),
						sendEmailToInvitee: z.unknown().nullish(),
						invitee: z.unknown().nullish(),
						host: z.unknown().nullish(),
						photoUrl: z.unknown().nullish(),
						preregistrationLink: z.unknown().nullish(),
					})
					.nullish(),
				flowId: z.unknown().nullish(),
				locationId: z.unknown().nullish(),
				photo: z
					.looseObject({
						large: z.unknown().nullish(),
						original: z.unknown().nullish(),
						small: z.unknown().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema24 = z.looseObject({
	data: z
		.looseObject({
			id: z.unknown().nullish(),
			name: z.unknown().nullish(),
			type: z.unknown().nullish(),
			enabled: z.unknown().nullish(),
			locationId: z.unknown().nullish(),
			createdAt: z.unknown().nullish(),
			updatedAt: z.unknown().nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema25 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				name: z.unknown().nullish(),
				type: z.unknown().nullish(),
				enabled: z.unknown().nullish(),
				locationId: z.unknown().nullish(),
				createdAt: z.unknown().nullish(),
				updatedAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema26 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				createdAt: z.unknown().nullish(),
				updatedAt: z.unknown().nullish(),
				expectedArrivalAt: z.unknown().nullish(),
				expectedDepartureAt: z.unknown().nullish(),
				type: z.unknown().nullish(),
				flowId: z.unknown().nullish(),
				locationId: z.unknown().nullish(),
				approvalStatus: z.unknown().nullish(),
				notes: z.unknown().nullish(),
				customFields: z.unknown().nullish(),
				secretToken: z.unknown().nullish(),
				sendEmailToInvitee: z.unknown().nullish(),
				invitee: z
					.looseObject({
						name: z.unknown().nullish(),
						email: z.unknown().nullish(),
					})
					.nullish(),
				host: z
					.looseObject({
						name: z.unknown().nullish(),
						email: z.unknown().nullish(),
					})
					.nullish(),
				photoUrl: z.unknown().nullish(),
				preregistrationLink: z.unknown().nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema27 = z.looseObject({
	data: z
		.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			address: z
				.looseObject({
					line1: z.string().nullish(),
					line2: z.string().nullish(),
					city: z.string().nullish(),
					state: z.string().nullish(),
					postalCode: z.string().nullish(),
					country: z.string().nullish(),
					latitude: z.number().nullish(),
					longitude: z.number().nullish(),
				})
				.nullish(),
			enabled: z.string().nullish(),
			companyId: z.string().nullish(),
			locale: z.string().nullish(),
			logoUrl: z.string().nullish(),
			timezone: z.string().nullish(),
			capacityLimit: z.number().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema28 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				address: z
					.looseObject({
						line1: z.string().nullish(),
						line2: z.string().nullish(),
						city: z.string().nullish(),
						state: z.string().nullish(),
						postalCode: z.string().nullish(),
						country: z.string().nullish(),
						latitude: z.number().nullish(),
						longitude: z.number().nullish(),
					})
					.nullish(),
				enabled: z.string().nullish(),
				companyId: z.string().nullish(),
				locale: z.string().nullish(),
				logoUrl: z.string().nullish(),
				timezone: z.string().nullish(),
				capacityLimit: z.number().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema29 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				startTime: z.unknown().nullish(),
				endTime: z.unknown().nullish(),
				checkedInAt: z.unknown().nullish(),
				checkedOutAt: z.unknown().nullish(),
				space: z
					.looseObject({
						id: z.unknown().nullish(),
						name: z.unknown().nullish(),
						type: z.unknown().nullish(),
						createdAt: z.unknown().nullish(),
						updatedAt: z.unknown().nullish(),
						isAvailable: z.unknown().nullish(),
						assignedTo: z.unknown().nullish(),
						locationId: z.unknown().nullish(),
						floorId: z.unknown().nullish(),
						floorName: z.unknown().nullish(),
						neighborhoodId: z.unknown().nullish(),
						neighborhoodName: z.unknown().nullish(),
					})
					.nullish(),
				status: z.unknown().nullish(),
				reservedBy: z
					.looseObject({
						name: z.unknown().nullish(),
						email: z.unknown().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema30 = z.looseObject({
	data: z
		.looseObject({
			id: z.unknown().nullish(),
			name: z.unknown().nullish(),
			type: z.unknown().nullish(),
			createdAt: z.unknown().nullish(),
			updatedAt: z.unknown().nullish(),
			isAvailable: z.unknown().nullish(),
			assignedTo: z.unknown().nullish(),
			locationId: z.unknown().nullish(),
			floorId: z.unknown().nullish(),
			floorName: z.unknown().nullish(),
			neighborhoodId: z.unknown().nullish(),
			neighborhoodName: z.unknown().nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema31 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				name: z.unknown().nullish(),
				type: z.unknown().nullish(),
				createdAt: z.unknown().nullish(),
				updatedAt: z.unknown().nullish(),
				isAvailable: z.unknown().nullish(),
				assignedTo: z.unknown().nullish(),
				locationId: z.unknown().nullish(),
				floorId: z.unknown().nullish(),
				floorName: z.unknown().nullish(),
				neighborhoodId: z.unknown().nullish(),
				neighborhoodName: z.unknown().nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const inputSchema32 = z.strictObject({
	blocklist: z.strictObject({
		emails: z.array(z.string()).optional(),
		fullName: z.string().optional(),
		reason: z.string().optional(),
		allLocations: z.boolean().optional(),
		locationIds: z.array(z.string()).optional(),
		locationId: z.string().optional(),
		aliases: z.array(z.string()).optional(),
		phoneNumbers: z.array(z.string()).optional(),
		otherKeywords: z.array(z.string()).optional(),
		description: z.string().optional(),
		externalId: z.string().optional(),
		photoBase64: z.string().optional(),
	}),
});
const inputSchema33 = z.strictObject({
	desk: z.strictObject({
		name: z.string().optional(),
		neighborhoodId: z.string().optional(),
		assignedTo: z.string().optional(),
		enabled: z.boolean().optional(),
	}),
});
const inputSchema34 = z.strictObject({
	entry: z.strictObject({
		fullName: z.string().optional(),
		email: z.string().optional(),
		signedOutAt: z.iso.datetime({ offset: true }).optional(),
		locationId: z.string().optional(),
		flowId: z.string().optional(),
		photoBase64: z.string().optional(),
		customFields: z
			.array(z.strictObject({ field: z.string(), value: z.string() }))
			.optional(),
	}),
});
const inputSchema35 = z.strictObject({
	invite: z.strictObject({
		expectedArrivalAt: z.iso.datetime({ offset: true }).optional(),
		expectedDepartureAt: z.iso.datetime({ offset: true }).optional(),
		invitee: z
			.strictObject({ name: z.string(), email: z.string().optional() })
			.optional(),
		locationId: z.string().optional(),
		flowId: z.string().optional(),
		notes: z.string().optional(),
		hostEmployeeId: z.string().optional(),
		customFields: z
			.array(z.strictObject({ field: z.string(), value: z.string() }))
			.optional(),
		photoBase64: z.string().optional(),
	}),
});
const inputSchema36 = z.strictObject({
	recurringInvite: z.strictObject({
		startTime: z.iso.datetime({ offset: true }),
		recurrenceRule: z.string().optional(),
		notes: z.string().optional(),
		flowId: z.string().optional(),
		locationId: z.string().optional(),
		invitee: z
			.strictObject({ name: z.string(), email: z.string().optional() })
			.optional(),
		hostEmployeeId: z.string().optional(),
		customFields: z
			.array(z.strictObject({ field: z.string(), value: z.string() }))
			.optional(),
	}),
});
const outputSchema37 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				expectedArrivalAt: z.unknown().nullish(),
				expectedDepartureAt: z.unknown().nullish(),
				arrivedAt: z.unknown().nullish(),
				departedAt: z.unknown().nullish(),
				flowId: z.unknown().nullish(),
				locationId: z.unknown().nullish(),
				approvalStatus: z.unknown().nullish(),
				registrationURL: z.unknown().nullish(),
				scheduledFor: z
					.looseObject({
						id: z.unknown().nullish(),
						type: z.unknown().nullish(),
						name: z.unknown().nullish(),
						email: z.unknown().nullish(),
					})
					.nullish(),
				createdAt: z.unknown().nullish(),
				updatedAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			relationships: z.array(z.string()).nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const operations = {
	'blocklists.get': define(
		'GET',
		'/v1/blocklists/{id}',
		{ id: z.string() },
		outputSchema1,
		{ read: true },
	),
	'blocklists.list': define(
		'GET',
		'/v1/blocklists',
		{
			locationIds: z.array(z.string()).optional(),
			email: z.string().optional(),
			name: z.string().optional(),
		},
		outputSchema2,
		{
			query: ['locationIds', 'email', 'name'],
			csv: ['locationIds'],
			read: true,
		},
	),
	'reservations.cancel': define(
		'POST',
		'/v1/reservations/{id}/cancel',
		{ id: z.string() },
		z.never(),
		{ emptyStatus: 204 },
	),
	'invites.checkIn': define(
		'POST',
		'/v1/invites/{id}/checkin',
		{
			id: z.string(),
			body: z.strictObject({ printBadges: z.boolean().optional() }).optional(),
		},
		outputSchema3,
		{ body: true },
	),
	'reservations.checkIn': define(
		'POST',
		'/v1/reservations/{Id}/checkin',
		{ id: z.string() },
		z.never(),
		{ emptyStatus: 204 },
	),
	'workSchedules.checkIn': define(
		'POST',
		'/v1/work-schedules/{id}/checkin',
		{ id: z.string() },
		z.never(),
		{ emptyStatus: 204 },
	),
	'reservations.checkOut': define(
		'POST',
		'/v1/reservations/{id}/checkout',
		{ id: z.string() },
		z.never(),
		{ emptyStatus: 204 },
	),
	'workSchedules.checkOut': define(
		'POST',
		'/v1/work-schedules/{id}/checkout',
		{ id: z.string() },
		z.never(),
		{ emptyStatus: 204 },
	),
	'companies.list': define('GET', '/rest/v1/companies', {}, outputSchema4, {
		read: true,
	}),
	'blocklists.create': define(
		'POST',
		'/v1/blocklists',
		{
			body: z.strictObject({
				blocklist: z
					.strictObject({
						emails: z.array(z.email()),
						reason: z.string(),
						fullName: z.string().optional(),
						allLocations: z.literal(true).optional(),
						locationIds: z.array(z.string().min(1)).min(1).optional(),
						locationId: z.string().min(1).optional(),
						aliases: z.array(z.string()).optional(),
						phoneNumbers: z.array(z.string()).optional(),
						otherKeywords: z.array(z.string()).optional(),
						description: z.string().optional(),
						externalId: z.string().optional(),
						photoBase64: z.string().optional(),
					})
					.refine(
						({ allLocations, locationIds, locationId }) =>
							[allLocations, locationIds, locationId].filter(Boolean).length ===
							1,
						'Provide exactly one Envoy blocklist location scope.',
					),
			}),
		},
		outputSchema1,
		{ body: true },
	),
	'deliveries.create': define(
		'POST',
		'/v1/deliveries',
		{ body: inputSchema5 },
		outputSchema6,
		{ body: true },
	),
	'desks.create': define(
		'POST',
		'/v1/desks',
		{ body: inputSchema7 },
		outputSchema8,
		{ body: true },
	),
	'entries.create': define(
		'POST',
		'/v1/entries',
		{ body: inputSchema9 },
		outputSchema10,
		{ body: true },
	),
	'invites.create': define(
		'POST',
		'/v1/invites',
		{ body: inputSchema11 },
		outputSchema12,
		{ body: true },
	),
	'recurringInvites.create': define(
		'POST',
		'/v1/recurring-invites',
		{ body: inputSchema13 },
		outputSchema14,
		{ body: true },
	),
	'reservations.create': define(
		'POST',
		'/v1/reservations',
		{ body: inputSchema15 },
		outputSchema16,
		{ body: true },
	),
	'workSchedules.create': define(
		'POST',
		'/v1/work-schedules',
		{
			body: z.strictObject({
				workSchedule: z.strictObject({
					locationId: z.string(),
					email: z.string(),
					expectedArrivalAt: z.iso.datetime({ offset: true }),
				}),
			}),
		},
		outputSchema17,
		{ body: true },
	),
	'blocklists.delete': define(
		'DELETE',
		'/v1/blocklists/{id}',
		{ id: z.string() },
		outputSchema18,
		{},
	),
	'deliveries.delete': define(
		'DELETE',
		'/v1/deliveries/{id}',
		{ id: z.string() },
		outputSchema18,
		{},
	),
	'desks.delete': define(
		'DELETE',
		'/v1/desks/{id}',
		{ id: z.string() },
		outputSchema18,
		{},
	),
	'invites.delete': define(
		'DELETE',
		'/v1/invites/{id}',
		{ id: z.string() },
		outputSchema18,
		{},
	),
	'workSchedules.delete': define(
		'DELETE',
		'/v1/work-schedules/{id}',
		{ id: z.string() },
		z.never(),
		{ emptyStatus: 204 },
	),
	'deliveries.list': define(
		'GET',
		'/v1/deliveries',
		{ page: z.number().optional() },
		outputSchema19,
		{ query: ['page'], read: true },
	),
	'deliveries.get': define(
		'GET',
		'/v1/deliveries/{id}',
		{ id: z.string() },
		outputSchema6,
		{ read: true },
	),
	'desks.get': define(
		'GET',
		'/v1/desks/{id}',
		{ id: z.string() },
		outputSchema8,
		{ read: true },
	),
	'desks.list': define(
		'GET',
		'/v1/desks',
		{
			locationIds: z.array(z.string()).optional(),
			floorIds: z.array(z.string()).optional(),
			neighborhoodIds: z.array(z.string()).optional(),
			name: z.string().optional(),
			startDate: z.string().optional(),
			endDate: z.string().optional(),
			page: z.number().optional(),
			perPage: z.number().optional(),
		},
		outputSchema20,
		{
			query: [
				'locationIds',
				'floorIds',
				'neighborhoodIds',
				'name',
				'startDate',
				'endDate',
				'page',
				'perPage',
			],
			csv: ['locationIds', 'floorIds', 'neighborhoodIds'],
			read: true,
		},
	),
	'employees.get': define(
		'GET',
		'/v1/employees/{id}',
		{ id: z.string() },
		outputSchema21,
		{ read: true },
	),
	'employees.list': define(
		'GET',
		'/v1/employees',
		{
			ids: z.array(z.string()).optional(),
			name: z.string().optional(),
			email: z.string().optional(),
			page: z.number().optional(),
			perPage: z.number().optional(),
			sort: z.enum(['NAME', 'EMAIL']).optional(),
			order: z.enum(['ASC', 'DESC']).optional(),
		},
		outputSchema22,
		{
			query: ['ids', 'name', 'email', 'page', 'perPage', 'sort', 'order'],
			csv: ['ids'],
			read: true,
		},
	),
	'entries.list': define(
		'GET',
		'/v1/entries',
		{
			locationIds: z.array(z.string()).optional(),
			signedInAtAfter: z.iso.datetime({ offset: true }).optional(),
			signedInAtBefore: z.iso.datetime({ offset: true }).optional(),
			email: z.string().optional(),
			page: z.number().optional(),
			perPage: z.number().optional(),
			sort: z.enum(['CREATED_AT', 'SIGNED_IN_AT']).optional(),
			order: z.enum(['ASC', 'DESC']).optional(),
		},
		outputSchema23,
		{
			query: [
				'locationIds',
				'signedInAtAfter',
				'signedInAtBefore',
				'email',
				'page',
				'perPage',
				'sort',
				'order',
			],
			csv: ['locationIds'],
			read: true,
		},
	),
	'entries.get': define(
		'GET',
		'/v1/entries/{id}',
		{ id: z.string() },
		outputSchema10,
		{ read: true },
	),
	'flows.get': define(
		'GET',
		'/v1/flows/{id}',
		{ id: z.string() },
		outputSchema24,
		{ read: true },
	),
	'flows.list': define(
		'GET',
		'/v1/flows',
		{
			ids: z.array(z.string()).optional(),
			enabled: z.boolean().optional(),
			name: z.string().optional(),
			locationIds: z.array(z.string()).optional(),
			type: z.enum(['VISITOR', 'EMPLOYEE']).optional(),
			page: z.number().optional(),
			perPage: z.number().optional(),
			sort: z.enum(['NAME', 'CREATED_AT']).optional(),
			order: z.enum(['ASC', 'DESC']).optional(),
		},
		outputSchema25,
		{
			query: [
				'ids',
				'enabled',
				'name',
				'locationIds',
				'type',
				'page',
				'perPage',
				'sort',
				'order',
			],
			csv: ['ids', 'locationIds'],
			read: true,
		},
	),
	'invites.get': define(
		'GET',
		'/v1/invites/{id}',
		{ id: z.string() },
		outputSchema12,
		{ read: true },
	),
	'invites.list': define(
		'GET',
		'/v1/invites',
		{
			locationIds: z.array(z.string()).optional(),
			expectedArrivalAtBefore: z.iso.datetime({ offset: true }).optional(),
			expectedArrivalAtAfter: z.iso.datetime({ offset: true }).optional(),
			createdAtBefore: z.iso.datetime({ offset: true }).optional(),
			createdAtAfter: z.iso.datetime({ offset: true }).optional(),
			hostEmail: z.string().optional(),
			inviteeEmail: z.string().optional(),
			type: z.enum(['VISITOR', 'EMPLOYEE']).optional(),
			approvalStatus: z
				.enum(['PENDING', 'APPROVED', 'DENIED', 'AWAITING_REVIEW'])
				.optional(),
			page: z.number().optional(),
			perPage: z.number().optional(),
			sort: z.enum(['EXPECTED_ARRIVAL_AT', 'CREATED_AT']).optional(),
			order: z.enum(['ASC', 'DESC']).optional(),
		},
		outputSchema26,
		{
			query: [
				'locationIds',
				'expectedArrivalAtBefore',
				'expectedArrivalAtAfter',
				'createdAtBefore',
				'createdAtAfter',
				'hostEmail',
				'inviteeEmail',
				'type',
				'approvalStatus',
				'page',
				'perPage',
				'sort',
				'order',
			],
			csv: ['locationIds'],
			read: true,
		},
	),
	'locations.get': define(
		'GET',
		'/rest/v1/locations/{id}',
		{ id: z.string() },
		outputSchema27,
		{ read: true },
	),
	'locations.list': define(
		'GET',
		'/rest/v1/locations',
		{
			ids: z.array(z.string()).optional(),
			createdAtAfter: z.string().optional(),
			createdAtBefore: z.string().optional(),
			sort: z.enum(['createdAt', 'updatedAt']).optional(),
			order: z.enum(['ASC', 'DESC']).optional(),
			enabled: z.boolean().optional(),
			page: z.int().min(1).optional(),
			perPage: z.int().min(1).max(100).optional(),
		},
		outputSchema28,
		{
			query: [
				'ids',
				'createdAtAfter',
				'createdAtBefore',
				'sort',
				'order',
				'enabled',
				'page',
				'perPage',
			],
			read: true,
		},
	),
	'recurringInvites.get': define(
		'GET',
		'/v1/recurring-invites/{id}',
		{ id: z.string() },
		outputSchema14,
		{ read: true },
	),
	'reservations.get': define(
		'GET',
		'/v1/reservations/{id}',
		{ id: z.string() },
		outputSchema16,
		{ read: true },
	),
	'reservations.list': define(
		'GET',
		'/v1/reservations',
		{
			floorIds: z.array(z.string()).optional(),
			neighborhoodIds: z.array(z.string()).optional(),
			emails: z.array(z.string()).optional(),
			startTime: z.string().optional(),
			endTime: z.string().optional(),
			startDate: z.string().optional(),
			endDate: z.string().optional(),
			status: z.enum(['PENDING', 'ACTIVE', 'COMPLETED']).optional(),
			type: z.enum(['DESK', 'ROOM']).optional(),
			page: z.string().optional(),
			perPage: z.number().optional(),
		},
		outputSchema29,
		{
			query: [
				'floorIds',
				'neighborhoodIds',
				'emails',
				'startTime',
				'endTime',
				'startDate',
				'endDate',
				'status',
				'type',
				'page',
				'perPage',
			],
			csv: ['floorIds', 'neighborhoodIds', 'emails'],
			read: true,
		},
	),
	'spaces.get': define(
		'GET',
		'/v1/spaces/{id}',
		{ id: z.string() },
		outputSchema30,
		{ read: true },
	),
	'spaces.list': define(
		'GET',
		'/v1/spaces',
		{
			locationIds: z.array(z.string()).optional(),
			type: z.enum(['DESK', 'ROOM']).optional(),
			neighborhoodIds: z.array(z.string()).optional(),
			floorIds: z.array(z.string()).optional(),
			name: z.string().optional(),
			page: z.number().optional(),
			perPage: z.number().optional(),
		},
		outputSchema31,
		{
			query: [
				'locationIds',
				'type',
				'neighborhoodIds',
				'floorIds',
				'name',
				'page',
				'perPage',
			],
			csv: ['locationIds', 'neighborhoodIds', 'floorIds'],
			read: true,
		},
	),
	'blocklists.update': define(
		'POST',
		'/v1/blocklists/{id}',
		{ id: z.string(), body: inputSchema32 },
		outputSchema1,
		{ body: true },
	),
	'desks.update': define(
		'PATCH',
		'/v1/desks/{id}',
		{ id: z.string(), body: inputSchema33 },
		outputSchema8,
		{ body: true },
	),
	'entries.update': define(
		'POST',
		'/v1/entries/{id}',
		{ id: z.string(), body: inputSchema34 },
		outputSchema10,
		{ body: true },
	),
	'invites.update': define(
		'POST',
		'/v1/invites/{id}',
		{ id: z.string(), body: inputSchema35 },
		outputSchema12,
		{ body: true },
	),
	'recurringInvites.update': define(
		'POST',
		'/v1/recurring-invites/{id}',
		{ id: z.string(), body: inputSchema36 },
		outputSchema14,
		{ body: true },
	),
	'workSchedules.get': define(
		'GET',
		'/v1/work-schedules/{id}',
		{ id: z.string() },
		outputSchema17,
		{ read: true },
	),
	'workSchedules.list': define(
		'GET',
		'/v1/work-schedules',
		{
			createdAtAfter: z.iso.datetime({ offset: true }).optional(),
			createdAtBefore: z.iso.datetime({ offset: true }).optional(),
			expectedArrivalAtAfter: z.iso.datetime({ offset: true }).optional(),
			expectedArrivalAtBefore: z.iso.datetime({ offset: true }).optional(),
			locationIds: z.array(z.string()).optional(),
			userEmails: z.array(z.string()).optional(),
			page: z.number().optional(),
			perPage: z.number().optional(),
		},
		outputSchema37,
		{
			query: [
				'createdAtAfter',
				'createdAtBefore',
				'expectedArrivalAtAfter',
				'expectedArrivalAtBefore',
				'locationIds',
				'userEmails',
				'page',
				'perPage',
			],
			csv: ['locationIds', 'userEmails'],
			read: true,
		},
	),
} as const;
export const endpoints = {
	blocklists: {
		get: operations['blocklists.get'].endpoint,
		list: operations['blocklists.list'].endpoint,
		create: operations['blocklists.create'].endpoint,
		delete: operations['blocklists.delete'].endpoint,
		update: operations['blocklists.update'].endpoint,
	},
	reservations: {
		cancel: operations['reservations.cancel'].endpoint,
		checkIn: operations['reservations.checkIn'].endpoint,
		checkOut: operations['reservations.checkOut'].endpoint,
		create: operations['reservations.create'].endpoint,
		get: operations['reservations.get'].endpoint,
		list: operations['reservations.list'].endpoint,
	},
	invites: {
		checkIn: operations['invites.checkIn'].endpoint,
		create: operations['invites.create'].endpoint,
		delete: operations['invites.delete'].endpoint,
		get: operations['invites.get'].endpoint,
		list: operations['invites.list'].endpoint,
		update: operations['invites.update'].endpoint,
	},
	workSchedules: {
		checkIn: operations['workSchedules.checkIn'].endpoint,
		checkOut: operations['workSchedules.checkOut'].endpoint,
		create: operations['workSchedules.create'].endpoint,
		delete: operations['workSchedules.delete'].endpoint,
		get: operations['workSchedules.get'].endpoint,
		list: operations['workSchedules.list'].endpoint,
	},
	companies: {
		list: operations['companies.list'].endpoint,
	},
	deliveries: {
		create: operations['deliveries.create'].endpoint,
		delete: operations['deliveries.delete'].endpoint,
		list: operations['deliveries.list'].endpoint,
		get: operations['deliveries.get'].endpoint,
	},
	desks: {
		create: operations['desks.create'].endpoint,
		delete: operations['desks.delete'].endpoint,
		get: operations['desks.get'].endpoint,
		list: operations['desks.list'].endpoint,
		update: operations['desks.update'].endpoint,
	},
	entries: {
		create: operations['entries.create'].endpoint,
		list: operations['entries.list'].endpoint,
		get: operations['entries.get'].endpoint,
		update: operations['entries.update'].endpoint,
	},
	recurringInvites: {
		create: operations['recurringInvites.create'].endpoint,
		get: operations['recurringInvites.get'].endpoint,
		update: operations['recurringInvites.update'].endpoint,
	},
	employees: {
		get: operations['employees.get'].endpoint,
		list: operations['employees.list'].endpoint,
	},
	flows: {
		get: operations['flows.get'].endpoint,
		list: operations['flows.list'].endpoint,
	},
	locations: {
		get: operations['locations.get'].endpoint,
		list: operations['locations.list'].endpoint,
	},
	spaces: {
		get: operations['spaces.get'].endpoint,
		list: operations['spaces.list'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'blocklists.get': {
		input: operations['blocklists.get'].input,
		output: operations['blocklists.get'].output,
	},
	'blocklists.list': {
		input: operations['blocklists.list'].input,
		output: operations['blocklists.list'].output,
	},
	'reservations.cancel': {
		input: operations['reservations.cancel'].input,
		output: operations['reservations.cancel'].output,
	},
	'invites.checkIn': {
		input: operations['invites.checkIn'].input,
		output: operations['invites.checkIn'].output,
	},
	'reservations.checkIn': {
		input: operations['reservations.checkIn'].input,
		output: operations['reservations.checkIn'].output,
	},
	'workSchedules.checkIn': {
		input: operations['workSchedules.checkIn'].input,
		output: operations['workSchedules.checkIn'].output,
	},
	'reservations.checkOut': {
		input: operations['reservations.checkOut'].input,
		output: operations['reservations.checkOut'].output,
	},
	'workSchedules.checkOut': {
		input: operations['workSchedules.checkOut'].input,
		output: operations['workSchedules.checkOut'].output,
	},
	'companies.list': {
		input: operations['companies.list'].input,
		output: operations['companies.list'].output,
	},
	'blocklists.create': {
		input: operations['blocklists.create'].input,
		output: operations['blocklists.create'].output,
	},
	'deliveries.create': {
		input: operations['deliveries.create'].input,
		output: operations['deliveries.create'].output,
	},
	'desks.create': {
		input: operations['desks.create'].input,
		output: operations['desks.create'].output,
	},
	'entries.create': {
		input: operations['entries.create'].input,
		output: operations['entries.create'].output,
	},
	'invites.create': {
		input: operations['invites.create'].input,
		output: operations['invites.create'].output,
	},
	'recurringInvites.create': {
		input: operations['recurringInvites.create'].input,
		output: operations['recurringInvites.create'].output,
	},
	'reservations.create': {
		input: operations['reservations.create'].input,
		output: operations['reservations.create'].output,
	},
	'workSchedules.create': {
		input: operations['workSchedules.create'].input,
		output: operations['workSchedules.create'].output,
	},
	'blocklists.delete': {
		input: operations['blocklists.delete'].input,
		output: operations['blocklists.delete'].output,
	},
	'deliveries.delete': {
		input: operations['deliveries.delete'].input,
		output: operations['deliveries.delete'].output,
	},
	'desks.delete': {
		input: operations['desks.delete'].input,
		output: operations['desks.delete'].output,
	},
	'invites.delete': {
		input: operations['invites.delete'].input,
		output: operations['invites.delete'].output,
	},
	'workSchedules.delete': {
		input: operations['workSchedules.delete'].input,
		output: operations['workSchedules.delete'].output,
	},
	'deliveries.list': {
		input: operations['deliveries.list'].input,
		output: operations['deliveries.list'].output,
	},
	'deliveries.get': {
		input: operations['deliveries.get'].input,
		output: operations['deliveries.get'].output,
	},
	'desks.get': {
		input: operations['desks.get'].input,
		output: operations['desks.get'].output,
	},
	'desks.list': {
		input: operations['desks.list'].input,
		output: operations['desks.list'].output,
	},
	'employees.get': {
		input: operations['employees.get'].input,
		output: operations['employees.get'].output,
	},
	'employees.list': {
		input: operations['employees.list'].input,
		output: operations['employees.list'].output,
	},
	'entries.list': {
		input: operations['entries.list'].input,
		output: operations['entries.list'].output,
	},
	'entries.get': {
		input: operations['entries.get'].input,
		output: operations['entries.get'].output,
	},
	'flows.get': {
		input: operations['flows.get'].input,
		output: operations['flows.get'].output,
	},
	'flows.list': {
		input: operations['flows.list'].input,
		output: operations['flows.list'].output,
	},
	'invites.get': {
		input: operations['invites.get'].input,
		output: operations['invites.get'].output,
	},
	'invites.list': {
		input: operations['invites.list'].input,
		output: operations['invites.list'].output,
	},
	'locations.get': {
		input: operations['locations.get'].input,
		output: operations['locations.get'].output,
	},
	'locations.list': {
		input: operations['locations.list'].input,
		output: operations['locations.list'].output,
	},
	'recurringInvites.get': {
		input: operations['recurringInvites.get'].input,
		output: operations['recurringInvites.get'].output,
	},
	'reservations.get': {
		input: operations['reservations.get'].input,
		output: operations['reservations.get'].output,
	},
	'reservations.list': {
		input: operations['reservations.list'].input,
		output: operations['reservations.list'].output,
	},
	'spaces.get': {
		input: operations['spaces.get'].input,
		output: operations['spaces.get'].output,
	},
	'spaces.list': {
		input: operations['spaces.list'].input,
		output: operations['spaces.list'].output,
	},
	'blocklists.update': {
		input: operations['blocklists.update'].input,
		output: operations['blocklists.update'].output,
	},
	'desks.update': {
		input: operations['desks.update'].input,
		output: operations['desks.update'].output,
	},
	'entries.update': {
		input: operations['entries.update'].input,
		output: operations['entries.update'].output,
	},
	'invites.update': {
		input: operations['invites.update'].input,
		output: operations['invites.update'].output,
	},
	'recurringInvites.update': {
		input: operations['recurringInvites.update'].input,
		output: operations['recurringInvites.update'].output,
	},
	'workSchedules.get': {
		input: operations['workSchedules.get'].input,
		output: operations['workSchedules.get'].output,
	},
	'workSchedules.list': {
		input: operations['workSchedules.list'].input,
		output: operations['workSchedules.list'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'blocklists.get': {
		riskLevel: 'read',
		description: 'Fetch a single Blocklist entry.',
	},
	'blocklists.list': {
		riskLevel: 'read',
		description: 'Fetch a list of Blocklist entries.',
	},
	'reservations.cancel': {
		riskLevel: 'destructive',
		description: 'Reservation Cancel.',
	},
	'invites.checkIn': {
		riskLevel: 'destructive',
		description: 'Check in an invite.',
	},
	'reservations.checkIn': {
		riskLevel: 'destructive',
		description: 'Reservation Check-in.',
	},
	'workSchedules.checkIn': {
		riskLevel: 'write',
		description: 'Check in a WorkSchedule.',
	},
	'reservations.checkOut': {
		riskLevel: 'destructive',
		description: 'Reservation Checkout.',
	},
	'workSchedules.checkOut': {
		riskLevel: 'write',
		description: 'Check out a WorkSchedule.',
	},
	'companies.list': { riskLevel: 'read', description: 'Get a company.' },
	'blocklists.create': {
		riskLevel: 'destructive',
		description: 'Create a Blocklist entry.',
	},
	'deliveries.create': {
		riskLevel: 'write',
		description: 'Create a Delivery.',
	},
	'desks.create': { riskLevel: 'write', description: 'Create a Desk.' },
	'entries.create': {
		riskLevel: 'destructive',
		description: 'Create an Entry.',
	},
	'invites.create': {
		riskLevel: 'destructive',
		description: 'Create an Invite.',
	},
	'recurringInvites.create': {
		riskLevel: 'destructive',
		description: 'Create a RecurringInvite.',
	},
	'reservations.create': {
		riskLevel: 'destructive',
		description: 'Create a reservation.',
	},
	'workSchedules.create': {
		riskLevel: 'write',
		description: 'Create WorkSchedules.',
	},
	'blocklists.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Blocklist entry.',
	},
	'deliveries.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Delivery.',
	},
	'desks.delete': { riskLevel: 'destructive', description: 'Delete a Desk.' },
	'invites.delete': {
		riskLevel: 'destructive',
		description: 'Delete an Invite.',
	},
	'workSchedules.delete': {
		riskLevel: 'destructive',
		description: 'Delete a WorkSchedule.',
	},
	'deliveries.list': {
		riskLevel: 'read',
		description: 'Fetch a list of Deliveries.',
	},
	'deliveries.get': { riskLevel: 'read', description: 'Fetch a Delivery.' },
	'desks.get': { riskLevel: 'read', description: 'Get a desk.' },
	'desks.list': { riskLevel: 'read', description: 'Get desks.' },
	'employees.get': {
		riskLevel: 'read',
		description: 'Look up an Employee by ID.',
	},
	'employees.list': {
		riskLevel: 'read',
		description: 'Fetch a list of Employees.',
	},
	'entries.list': {
		riskLevel: 'read',
		description: 'Fetch a list of Entries.',
	},
	'entries.get': { riskLevel: 'read', description: 'Get an Entry by ID.' },
	'flows.get': { riskLevel: 'read', description: 'Look up a Flow by ID.' },
	'flows.list': { riskLevel: 'read', description: 'Fetch a list of Flows.' },
	'invites.get': { riskLevel: 'read', description: 'Get an Invite by ID.' },
	'invites.list': {
		riskLevel: 'read',
		description: 'Fetch a list of Invites.',
	},
	'locations.get': { riskLevel: 'read', description: 'Get a location.' },
	'locations.list': { riskLevel: 'read', description: 'Get locations.' },
	'recurringInvites.get': {
		riskLevel: 'read',
		description: 'Look up a RecurringInvite.',
	},
	'reservations.get': { riskLevel: 'read', description: 'Get a reservation.' },
	'reservations.list': { riskLevel: 'read', description: 'Get reservations.' },
	'spaces.get': { riskLevel: 'read', description: 'Get a space.' },
	'spaces.list': { riskLevel: 'read', description: 'Get spaces.' },
	'blocklists.update': {
		riskLevel: 'destructive',
		description: 'Update a Blocklist entry.',
	},
	'desks.update': { riskLevel: 'write', description: 'Update a Desk.' },
	'entries.update': {
		riskLevel: 'destructive',
		description: 'Update an Entry.',
	},
	'invites.update': {
		riskLevel: 'destructive',
		description: 'Update an Invite.',
	},
	'recurringInvites.update': {
		riskLevel: 'destructive',
		description: 'Update a RecurringInvite.',
	},
	'workSchedules.get': {
		riskLevel: 'read',
		description: 'Get a WorkSchedule.',
	},
	'workSchedules.list': {
		riskLevel: 'read',
		description: 'Get WorkSchedules.',
	},
} as const;
