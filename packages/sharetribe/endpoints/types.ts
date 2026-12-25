import { z } from 'zod';

// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// Below, z.json() and open records stand where the reference gives no fixed shape,
// or where the keys are the customer's own.
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
const moment = z
	.string()
	.regex(/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?$/)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*]+\.[^\s@*]+$/);
const guid = z.guid();
// Extended data has whatever fields the marketplace gave it.
const extended = z.record(z.string(), z.json());
const relationships = z
	.record(z.string(), z.looseObject({ data: z.json().optional() }))
	.nullish();
// Any resource can come along with the one asked for, when include names it.
const included = z
	.array(
		z.looseObject({
			id: z.string(),
			type: z.string(),
			attributes: extended.nullish(),
			relationships,
		}),
	)
	.optional();
const resource = <T extends z.ZodType>(attributes: T) =>
	z.looseObject({
		id: z.string(),
		type: z.string(),
		// Deleted resources, and replies without expand, can lack them.
		attributes: attributes.nullish(),
		relationships,
	});
const meta = z
	.looseObject({
		totalItems: z.number().nullish(),
		totalPages: z.number().nullish(),
		page: z.number().nullish(),
		perPage: z.number().nullish(),
		paginationLimit: z.number().nullish(),
		paginationUnsupported: z.boolean().nullish(),
	})
	.nullish();
const one = <T extends z.ZodType>(data: T) => z.looseObject({ data, included });
const many = <T extends z.ZodType>(data: T) =>
	z.looseObject({ data: z.array(data), included, meta });
// The names of extended data fields, and the values to look for.
const filter = z.record(
	z.string().regex(/^[\w-]+$/),
	z.union([z.string(), z.number(), z.boolean()]),
);
const names = z.array(z.string().min(1)).min(1);
const money = z.strictObject({
	amount: z
		.number()
		.int()
		.min(0)
		.describe('In the minor unit of the currency, such as cents. 0 is free.'),
	currency: z.string().length(3),
});
const place = z.strictObject({
	lat: z.number().min(-90).max(90),
	lng: z.number().min(-180).max(180),
});
const plan = z.strictObject({
	type: z.enum(['availability-plan/day', 'availability-plan/time']),
	timezone: z
		.string()
		.optional()
		.describe('Only for availability-plan/time, such as Europe/Berlin.'),
	entries: z.array(
		z.strictObject({
			dayOfWeek: z.enum(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']),
			seats: z.number().int().min(0),
			startTime: z.string().optional(),
			endTime: z.string().optional(),
		}),
	),
});
const attachments = z.array(z.strictObject({ fileId: guid }));
// Two times with a comma between them. One of them can be left out.
const span = z.string().refine((v) => {
	const ends = v.split(',');
	return (
		ends.length === 2 &&
		ends.some(Boolean) &&
		ends.every((end) => !end || moment.safeParse(end).success)
	);
}, 'Send from,below');
const permission = z.enum(['permission/allow', 'permission/deny']);
const user = resource(
	z.looseObject({
		banned: z.boolean().nullish(),
		deleted: z.boolean().nullish(),
		state: z.string().nullish(),
		createdAt: z.string().nullish(),
		email: z.string().nullish(),
		emailVerified: z.boolean().nullish(),
		pendingEmail: z.json().nullish(),
		stripeConnected: z.boolean().nullish(),
		identityProviders: z
			.array(
				z.looseObject({
					idpId: reference.nullish(),
					userId: reference.nullish(),
				}),
			)
			.nullish(),
		profile: z
			.looseObject({
				firstName: z.string().nullish(),
				lastName: z.string().nullish(),
				displayName: z.string().nullish(),
				abbreviatedName: z.string().nullish(),
				bio: z.string().nullish(),
				publicData: extended.nullish(),
				protectedData: extended.nullish(),
				privateData: extended.nullish(),
				metadata: extended.nullish(),
			})
			.nullish(),
		permissions: extended.nullish(),
		stripePayoutsEnabled: z.boolean().nullish(),
		stripeChargesEnabled: z.boolean().nullish(),
		relationships: z
			.looseObject({
				profileImage: z
					.looseObject({
						data: z
							.looseObject({
								id: reference.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
);
const listing = resource(
	z.looseObject({
		description: z.string().nullish(),
		deleted: z.boolean().nullish(),
		geolocation: z
			.looseObject({ lat: numeric.nullish(), lng: numeric.nullish() })
			.nullish(),
		createdAt: z.string().nullish(),
		state: z.string().nullish(),
		title: z.string().nullish(),
		availabilityPlan: z
			.looseObject({
				type: z.string().nullish(),
				entries: z
					.array(
						z.looseObject({
							dayOfWeek: z.string().nullish(),
							seats: numeric.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		privateData: extended.nullish(),
		publicData: extended.nullish(),
		metadata: extended.nullish(),
		price: z
			.looseObject({
				amount: numeric.nullish(),
				currency: z.string().nullish(),
			})
			.nullish(),
	}),
);
const availabilityException = resource(
	z.looseObject({
		seats: numeric.nullish(),
		start: z.string().nullish(),
		end: z.string().nullish(),
	}),
);
const image = resource(z.looseObject({ variants: extended.nullish() }));
const transaction = resource(
	z.looseObject({
		createdAt: z.string().nullish(),
		processName: z.string().nullish(),
		processVersion: numeric.nullish(),
		lastTransition: z.string().nullish(),
		lastTransitionedAt: z.string().nullish(),
		state: z.string().nullish(),
		payinTotal: z
			.looseObject({
				amount: numeric.nullish(),
				currency: z.string().nullish(),
			})
			.nullish(),
		payoutTotal: z
			.looseObject({
				amount: numeric.nullish(),
				currency: z.string().nullish(),
			})
			.nullish(),
		lineItems: z
			.array(
				z.looseObject({
					code: z.string().nullish(),
					quantity: numeric.nullish(),
					units: numeric.nullish(),
					seats: numeric.nullish(),
					reversal: z.boolean().nullish(),
					unitPrice: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					lineTotal: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					includeFor: z.array(z.string()).nullish(),
					percentage: numeric.nullish(),
				}),
			)
			.nullish(),
		protectedData: extended.nullish(),
		metadata: extended.nullish(),
		transitions: z
			.array(
				z.looseObject({
					transition: z.string().nullish(),
					createdAt: z.string().nullish(),
					by: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
);
const message = resource(
	z.looseObject({
		content: z.string().nullish(),
		createdAt: z.string().nullish(),
		deleted: z.boolean().nullish(),
	}),
);
const file = resource(
	z.looseObject({
		name: z.string().nullish(),
		size: numeric.nullish(),
		state: z.string().nullish(),
		verificationChecks: z
			.array(
				z.looseObject({
					type: z.string().nullish(),
					result: z.string().nullish(),
				}),
			)
			.nullish(),
		requiredVerificationChecks: z.array(z.string()).nullish(),
		createdAt: z.string().nullish(),
		stateUpdatedAt: z.string().nullish(),
		deleted: z.boolean().nullish(),
	}),
);
const fileAttachment = resource(
	z.looseObject({
		scope: z.string().nullish(),
		deleted: z.boolean().nullish(),
	}),
);
const fileDownload = resource(
	z.looseObject({
		fileId: reference.nullish(),
		url: z.string().nullish(),
		expiresAt: z.string().nullish(),
	}),
);
const stock = resource(z.looseObject({ quantity: numeric.nullish() }));
const stockAdjustment = resource(
	z.looseObject({ at: z.string().nullish(), quantity: numeric.nullish() }),
);
const stockReservation = resource(
	z.looseObject({ quantity: numeric.nullish(), state: z.string().nullish() }),
);
const marketplace = resource(
	z.looseObject({
		name: z.string().nullish(),
		description: z.string().nullish(),
	}),
);
const event = resource(
	z.looseObject({
		eventType: z.string().nullish(),
		sequenceId: reference.nullish(),
		createdAt: z.string().nullish(),
		marketplaceId: reference.nullish(),
		source: z.string().nullish(),
		resourceId: reference.nullish(),
		resourceType: z.string().nullish(),
		resource: extended.nullish(),
		previousValues: extended.nullish(),
		auditData: extended.nullish(),
	}),
);

export const sharetribeEndpointInputSchemas = {
	'marketplace.get': z.strictObject({
		fields: z
			.record(z.string().regex(/^\w+$/), names)
			.optional()
			.describe(
				'Only these attributes for a resource type, such as {"listing":["title","price"]}.',
			),
	}),
	'users.list': z.strictObject({
		createdAtStart: moment.optional(),
		createdAtEnd: moment.optional(),
		publicData: filter
			.optional()
			.describe(
				'Fields of the public data that have a data schema of their own. Sharetribe can only filter by those, so no results can also mean a field without one.',
			),
		protectedData: filter
			.optional()
			.describe(
				'Fields of the protected data that have a data schema of their own. Sharetribe can only filter by those, so no results can also mean a field without one.',
			),
		privateData: filter
			.optional()
			.describe(
				'Fields of the private data that have a data schema of their own. Sharetribe can only filter by those, so no results can also mean a field without one.',
			),
		metadata: filter
			.optional()
			.describe(
				'Fields of the metadata that have a data schema of their own. Sharetribe can only filter by those, so no results can also mean a field without one.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Up to 3 attributes, with a comma between them. The highest or newest comes first, and a minus sign before one turns it around: -createdAt.',
			),
		page: z.number().int().min(1).optional(),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('100 by default.'),
		include: names
			.optional()
			.describe(
				'Related resources to return too, such as profileImage, stripeAccount or effectivePermissionSet.',
			),
		fields: z
			.record(z.string().regex(/^\w+$/), names)
			.optional()
			.describe(
				'Only these attributes for a resource type, such as {"listing":["title","price"]}.',
			),
	}),
	'users.get': z
		.strictObject({
			id: guid.optional(),
			email: email.optional(),
			include: names
				.optional()
				.describe(
					'Related resources to return too, such as profileImage or effectivePermissionSet.',
				),
			fields: z
				.record(z.string().regex(/^\w+$/), names)
				.optional()
				.describe(
					'Only these attributes for a resource type, such as {"listing":["title","price"]}.',
				),
		})
		.refine((v) => (v.id === undefined) !== (v.email === undefined), {
			path: ['id'],
			message: 'Send the ID or the email',
		}),
	'users.updateProfile': z.strictObject({
		include: names
			.optional()
			.describe('Related resources to return too, such as profileImage.'),
		body: z.strictObject({
			id: guid,
			firstName: z.string().min(1).optional(),
			lastName: z.string().min(1).optional(),
			displayName: z
				.string()
				.nullable()
				.optional()
				.describe('null goes back to the first name and an initial.'),
			bio: z
				.string()
				.max(5000)
				.nullable()
				.optional()
				.describe('null removes it.'),
			publicData: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Joined with what is stored at the top level only: fields you leave out stay, null removes one, and a nested object or list you send replaces the stored one. Everyone can see it.',
				),
			protectedData: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Joined with what is stored at the top level only: fields you leave out stay, null removes one, and a nested object or list you send replaces the stored one. Shown to the other side of a transaction.',
				),
			privateData: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Joined with what is stored at the top level only: fields you leave out stay, null removes one, and a nested object or list you send replaces the stored one. Only the user and the operator see it.',
				),
			metadata: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Joined with what is stored at the top level only: fields you leave out stay, null removes one, and a nested object or list you send replaces the stored one. Everyone can see it, and only the operator can change it.',
				),
		}),
	}),
	'users.updateProfileFiles': z.strictObject({
		include: names
			.optional()
			.describe('Related resources to return too, such as profileImage.'),
		body: z
			.strictObject({
				id: guid,
				profileImageId: guid
					.nullable()
					.optional()
					.describe('From images.upload. null removes the image.'),
				privateFileAttachments: attachments.optional(),
			})
			.refine(
				(v) =>
					v.profileImageId !== undefined ||
					v.privateFileAttachments !== undefined,
				{ path: ['profileImageId'], message: 'Send an image or files' },
			),
	}),
	'users.approve': z.strictObject({ body: z.strictObject({ id: guid }) }),
	'users.updatePermissions': z.strictObject({
		body: z
			.strictObject({
				id: guid,
				postListings: permission.optional(),
				initiateTransactions: permission.optional(),
				read: permission.optional(),
			})
			.refine(
				(v) =>
					[v.postListings, v.initiateTransactions, v.read].some(
						(x) => x !== undefined,
					),
				{ path: ['postListings'], message: 'Send at least one permission' },
			),
	}),
	'users.verifyEmail': z.strictObject({
		body: z.strictObject({ id: guid, email }),
	}),
	'listings.list': z
		.strictObject({
			authorId: guid.optional(),
			ids: z.array(guid).min(1).max(100).optional(),
			states: z
				.array(z.enum(['draft', 'pendingApproval', 'published', 'closed']))
				.min(1)
				.optional()
				.describe('All of them if you leave it out.'),
			createdAtStart: moment.optional(),
			createdAtEnd: moment.optional(),
			keywords: z
				.string()
				.min(1)
				.optional()
				.describe('Searches title, description and text fields.'),
			origin: z
				.string()
				.regex(/^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/)
				.optional()
				.describe(
					'Latitude and longitude, such as 40.12,-70.33. The nearest come first.',
				),
			bounds: z
				.string()
				.regex(/^-?\d+(\.\d+)?(,-?\d+(\.\d+)?){3}$/)
				.optional()
				.describe(
					'A box as NE latitude, NE longitude, SW latitude, SW longitude.',
				),
			price: z
				.string()
				.regex(/^(\d+(,\d*)?|,\d+)$/)
				.optional()
				.describe(
					'In cents or the like: 1400, or a range from,below such as 1400,1600 or 1400,',
				),
			start: moment
				.optional()
				.describe('Only listings that are free from here to end.'),
			end: moment.optional(),
			seats: z.number().int().min(1).optional(),
			availability: z
				.enum(['day-full', 'day-partial', 'time-full', 'time-partial'])
				.optional(),
			minDuration: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Days for day-partial, minutes for time-partial.'),
			publicData: filter
				.optional()
				.describe(
					'Fields of the public data that have a data schema of their own. Sharetribe can only filter by those, so no results can also mean a field without one.',
				),
			metadata: filter
				.optional()
				.describe(
					'Fields of the metadata that have a data schema of their own. Sharetribe can only filter by those, so no results can also mean a field without one.',
				),
			sort: z
				.string()
				.optional()
				.describe(
					'Up to 3 attributes, with a comma between them. The highest or newest comes first, and a minus sign before one turns it around: price,-createdAt.',
				),
			page: z.number().int().min(1).optional(),
			perPage: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('100 by default.'),
			include: names
				.optional()
				.describe(
					'Related resources to return too, such as author, images, currentStock or protectedFileAttachments.file.',
				),
			fields: z
				.record(z.string().regex(/^\w+$/), names)
				.optional()
				.describe(
					'Only these attributes for a resource type, such as {"listing":["title","price"]}.',
				),
		})
		.refine((v) => !(v.keywords && v.origin), {
			path: ['origin'],
			message: 'Send keywords or origin',
		})
		.refine((v) => (v.start === undefined) === (v.end === undefined), {
			path: ['end'],
			message: 'Send start and end',
		}),
	'listings.get': z.strictObject({
		id: guid,
		include: names
			.optional()
			.describe(
				'Related resources to return too, such as author, images or currentStock.',
			),
		fields: z
			.record(z.string().regex(/^\w+$/), names)
			.optional()
			.describe(
				'Only these attributes for a resource type, such as {"listing":["title","price"]}.',
			),
	}),
	'listings.createPending': z.strictObject({
		include: names
			.optional()
			.describe('Related resources to return too, such as images.'),
		body: z.strictObject({
			title: z.string().min(1).max(1000),
			description: z.string().min(1).max(5000).optional(),
			authorId: guid.describe('The user the listing belongs to.'),
			geolocation: place.optional(),
			price: money.optional(),
			availabilityPlan: plan.optional(),
			images: z.array(guid).optional(),
			protectedFileAttachments: attachments.optional(),
			publicData: z
				.record(z.string(), z.json())
				.optional()
				.describe('Everyone can see it.'),
			privateData: z
				.record(z.string(), z.json())
				.optional()
				.describe('Only the author and the operator see it.'),
			metadata: z
				.record(z.string(), z.json())
				.optional()
				.describe('Everyone can see it, and only the operator can change it.'),
		}),
	}),
	'listings.create': z.strictObject({
		include: names
			.optional()
			.describe('Related resources to return too, such as images.'),
		body: z.strictObject({
			title: z.string().min(1).max(1000),
			description: z.string().min(1).max(5000).optional(),
			authorId: guid.describe('The user the listing belongs to.'),
			geolocation: place.optional(),
			price: money.optional(),
			availabilityPlan: plan.optional(),
			images: z.array(guid).optional(),
			protectedFileAttachments: attachments.optional(),
			publicData: z
				.record(z.string(), z.json())
				.optional()
				.describe('Everyone can see it.'),
			privateData: z
				.record(z.string(), z.json())
				.optional()
				.describe('Only the author and the operator see it.'),
			metadata: z
				.record(z.string(), z.json())
				.optional()
				.describe('Everyone can see it, and only the operator can change it.'),
			state: z.enum(['published', 'pendingApproval']),
		}),
	}),
	'listings.updateDetails': z.strictObject({
		include: names
			.optional()
			.describe('Related resources to return too, such as images.'),
		body: z.strictObject({
			id: guid,
			title: z.string().min(1).max(1000).optional(),
			description: z.string().min(1).max(5000).optional(),
			geolocation: place.nullable().optional().describe('null removes it.'),
			publicData: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Joined with what is stored at the top level only: fields you leave out stay, null removes one, and a nested object or list you send replaces the stored one. Everyone can see it.',
				),
			privateData: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Joined with what is stored at the top level only: fields you leave out stay, null removes one, and a nested object or list you send replaces the stored one. Only the author and the operator see it.',
				),
			metadata: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Joined with what is stored at the top level only: fields you leave out stay, null removes one, and a nested object or list you send replaces the stored one. Everyone can see it, and only the operator can change it.',
				),
		}),
	}),
	'listings.update': z.strictObject({
		include: names
			.optional()
			.describe('Related resources to return too, such as images.'),
		body: z.strictObject({
			id: guid,
			title: z.string().min(1).max(1000).optional(),
			description: z.string().min(1).max(5000).optional(),
			geolocation: place.nullable().optional().describe('null removes it.'),
			publicData: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Joined with what is stored at the top level only: fields you leave out stay, null removes one, and a nested object or list you send replaces the stored one. Everyone can see it.',
				),
			privateData: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Joined with what is stored at the top level only: fields you leave out stay, null removes one, and a nested object or list you send replaces the stored one. Only the author and the operator see it.',
				),
			metadata: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Joined with what is stored at the top level only: fields you leave out stay, null removes one, and a nested object or list you send replaces the stored one. Everyone can see it, and only the operator can change it.',
				),
			price: money.nullable().optional().describe('null removes it.'),
			availabilityPlan: plan
				.nullable()
				.optional()
				.describe(
					'null means one seat every day. 0 seats means not available.',
				),
			images: z
				.array(guid)
				.optional()
				.describe(
					'From images.upload, in order. An empty list deletes all images.',
				),
			protectedFileAttachments: attachments.optional(),
		}),
	}),
	'listings.close': z.strictObject({ body: z.strictObject({ id: guid }) }),
	'listings.open': z.strictObject({ body: z.strictObject({ id: guid }) }),
	'listings.approve': z.strictObject({ body: z.strictObject({ id: guid }) }),
	'availabilityExceptions.list': z.strictObject({
		listingId: guid,
		start: moment.describe('At most 366 days back.'),
		end: moment.describe('At most 366 days after the start.'),
		page: z.number().int().min(1).optional(),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('100 by default.'),
		include: names
			.optional()
			.describe('Related resources to return too, such as listing.'),
		fields: z
			.record(z.string().regex(/^\w+$/), names)
			.optional()
			.describe(
				'Only these attributes for a resource type, such as {"listing":["title","price"]}.',
			),
	}),
	'availabilityExceptions.create': z.strictObject({
		body: z.strictObject({
			listingId: guid,
			seats: z.number().int().min(0),
			start: moment.describe(
				'Minutes in steps of 5, seconds 0. Midnight UTC for a plan by days.',
			),
			end: moment.describe('Not included.'),
		}),
	}),
	'availabilityExceptions.delete': z.strictObject({
		body: z.strictObject({ id: guid }),
	}),
	'transactions.list': z.strictObject({
		createdAtStart: moment.optional(),
		createdAtEnd: moment.optional(),
		userId: guid.optional().describe('As customer or as provider.'),
		customerId: guid.optional(),
		providerId: guid.optional(),
		listingId: guid.optional(),
		lastTransitions: names
			.optional()
			.describe('Such as transition/confirm-payment.'),
		processNames: names.optional(),
		states: names.optional().describe('Such as state/preauthorized.'),
		hasBooking: z.boolean().optional(),
		hasStockReservation: z.boolean().optional(),
		hasPayin: z.boolean().optional(),
		hasMessage: z.boolean().optional(),
		bookingStates: z
			.array(
				z.enum(['pending', 'proposed', 'accepted', 'declined', 'cancelled']),
			)
			.min(1)
			.optional(),
		stockReservationStates: z
			.array(
				z.enum(['pending', 'proposed', 'accepted', 'declined', 'cancelled']),
			)
			.min(1)
			.optional(),
		bookingStart: span
			.optional()
			.describe(
				'A range of times as from,below. Leave one side empty for an open end.',
			),
		bookingEnd: span.optional().describe('A range like bookingStart.'),
		protectedData: filter
			.optional()
			.describe(
				'Fields of the protected data that have a data schema of their own. Sharetribe can only filter by those, so no results can also mean a field without one.',
			),
		metadata: filter
			.optional()
			.describe(
				'Fields of the metadata that have a data schema of their own. Sharetribe can only filter by those, so no results can also mean a field without one.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Up to 3 attributes, with a comma between them. The highest or newest comes first, and a minus sign before one turns it around: lastMessageAt or -bookingStart.',
			),
		page: z.number().int().min(1).optional(),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('100 by default.'),
		include: names
			.optional()
			.describe(
				'Related resources to return too, such as customer, provider, listing, booking, stockReservation, reviews or messages.',
			),
		fields: z
			.record(z.string().regex(/^\w+$/), names)
			.optional()
			.describe(
				'Only these attributes for a resource type, such as {"listing":["title","price"]}.',
			),
	}),
	'transactions.get': z.strictObject({
		id: guid,
		include: names
			.optional()
			.describe(
				'Related resources to return too, such as customer, provider, listing, booking, stockReservation, reviews or messages.',
			),
		fields: z
			.record(z.string().regex(/^\w+$/), names)
			.optional()
			.describe(
				'Only these attributes for a resource type, such as {"listing":["title","price"]}.',
			),
	}),
	'transactions.transition': z.strictObject({
		include: names
			.optional()
			.describe('Related resources to return too, such as booking.'),
		body: z.strictObject({
			id: guid,
			transition: z
				.string()
				.min(1)
				.describe(
					'A transition of the operator in your transaction process, such as transition/accept.',
				),
			params: z
				.record(z.string(), z.json())
				.describe(
					'What the transition asks for. Send an empty object if nothing.',
				),
		}),
	}),
	'transactions.simulateTransition': z.strictObject({
		include: names
			.optional()
			.describe('Related resources to return too, such as booking.'),
		body: z.strictObject({
			id: guid,
			transition: z
				.string()
				.min(1)
				.describe(
					'A transition of the operator in your transaction process, such as transition/accept.',
				),
			params: z
				.record(z.string(), z.json())
				.describe(
					'What the transition asks for. Send an empty object if nothing.',
				),
		}),
	}),
	'transactions.updateMetadata': z.strictObject({
		body: z.strictObject({
			id: guid,
			metadata: z.record(z.string(), z.json()),
		}),
	}),
	'stock.compareAndSet': z.strictObject({
		body: z.strictObject({
			listingId: guid,
			oldTotal: z
				.number()
				.int()
				.nullable()
				.describe('null if the listing has no stock yet.'),
			newTotal: z.number().int().min(0),
		}),
	}),
	'stockAdjustments.list': z.strictObject({
		listingId: guid,
		start: moment.describe('At most 366 days back.'),
		end: moment,
		page: z.number().int().min(1).optional(),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('100 by default.'),
		include: names
			.optional()
			.describe(
				'Related resources to return too, such as listing.currentStock or stockReservation.transaction.',
			),
		fields: z
			.record(z.string().regex(/^\w+$/), names)
			.optional()
			.describe(
				'Only these attributes for a resource type, such as {"listing":["title","price"]}.',
			),
	}),
	'stockAdjustments.create': z.strictObject({
		include: names
			.optional()
			.describe(
				'Related resources to return too, such as listing.currentStock.',
			),
		body: z.strictObject({
			listingId: guid,
			quantity: z
				.number()
				.int()
				.refine((v) => v !== 0, '0 changes nothing'),
		}),
	}),
	'stockReservations.get': z.strictObject({
		id: guid,
		include: names
			.optional()
			.describe(
				'Related resources to return too, such as listing, transaction or stockAdjustments.',
			),
		fields: z
			.record(z.string().regex(/^\w+$/), names)
			.optional()
			.describe(
				'Only these attributes for a resource type, such as {"listing":["title","price"]}.',
			),
	}),
	'messages.list': z
		.strictObject({
			transactionId: guid.optional(),
			ids: z.array(guid).min(1).max(100).optional(),
			page: z.number().int().min(1).optional(),
			perPage: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('100 by default.'),
			include: names
				.optional()
				.describe(
					'Related resources to return too, such as sender or publicFileAttachments.file.',
				),
			fields: z
				.record(z.string().regex(/^\w+$/), names)
				.optional()
				.describe(
					'Only these attributes for a resource type, such as {"listing":["title","price"]}.',
				),
		})
		.refine((v) => (v.transactionId === undefined) !== (v.ids === undefined), {
			path: ['transactionId'],
			message: 'Send transactionId or ids',
		}),
	'files.list': z.strictObject({
		ids: z.array(guid).min(1).max(100).optional(),
		ownerId: guid.optional(),
		createdAtStart: moment.optional(),
		createdAtEnd: moment.optional(),
		page: z.number().int().min(1).optional(),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('100 by default.'),
		include: names
			.optional()
			.describe('Related resources to return too, such as owner.'),
		fields: z
			.record(z.string().regex(/^\w+$/), names)
			.optional()
			.describe(
				'Only these attributes for a resource type, such as {"listing":["title","price"]}.',
			),
	}),
	'files.getDownloadUrl': z.strictObject({
		body: z.strictObject({ fileId: guid }),
	}),
	'fileAttachments.list': z.strictObject({
		ids: z.array(guid).min(1).max(100).optional(),
		fileIds: z.array(guid).min(1).max(100).optional(),
		messageId: guid.optional(),
		listingId: guid.optional(),
		transactionId: guid.optional(),
		page: z.number().int().min(1).optional(),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('100 by default.'),
		include: names
			.optional()
			.describe(
				'Related resources to return too, such as file, message or listing.',
			),
		fields: z
			.record(z.string().regex(/^\w+$/), names)
			.optional()
			.describe(
				'Only these attributes for a resource type, such as {"listing":["title","price"]}.',
			),
	}),
	'events.list': z
		.strictObject({
			startAfterSequenceId: z.number().int().optional(),
			createdAtStart: moment.optional(),
			resourceId: guid.optional(),
			relatedResourceId: guid
				.optional()
				.describe(
					'Also events of records that belong to it, such as transactions of a listing.',
				),
			eventTypes: names
				.optional()
				.describe(
					'Such as transaction/initiated, or listing for all events of listings.',
				),
			perPage: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('100 by default.'),
			fields: z
				.record(z.string().regex(/^\w+$/), names)
				.optional()
				.describe(
					'Only these attributes for a resource type, such as {"listing":["title","price"]}.',
				),
		})
		.refine(
			(v) =>
				v.startAfterSequenceId === undefined || v.createdAtStart === undefined,
			{ path: ['createdAtStart'], message: 'Send one starting point' },
		)
		.refine(
			(v) => v.resourceId === undefined || v.relatedResourceId === undefined,
			{ path: ['relatedResourceId'], message: 'Send one of the two' },
		),
};
export const sharetribeEndpointOutputSchemas = {
	'marketplace.get': one(marketplace),
	'users.list': many(user),
	'users.get': one(user),
	'users.updateProfile': one(user),
	'users.updateProfileFiles': one(user),
	'users.approve': one(user),
	'users.updatePermissions': one(user),
	'users.verifyEmail': one(user),
	'listings.list': many(listing),
	'listings.get': one(listing),
	'listings.createPending': one(listing),
	'listings.create': one(listing),
	'listings.updateDetails': one(listing),
	'listings.update': one(listing),
	'listings.close': one(listing),
	'listings.open': one(listing),
	'listings.approve': one(listing),
	'availabilityExceptions.list': many(availabilityException),
	'availabilityExceptions.create': one(availabilityException),
	'availabilityExceptions.delete': one(availabilityException),
	'transactions.list': many(transaction),
	'transactions.get': one(transaction),
	'transactions.transition': one(transaction),
	'transactions.simulateTransition': one(transaction),
	'transactions.updateMetadata': one(transaction),
	'stock.compareAndSet': one(stock),
	'stockAdjustments.list': many(stockAdjustment),
	'stockAdjustments.create': one(stockAdjustment),
	'stockReservations.get': one(stockReservation),
	'messages.list': many(message),
	'files.list': many(file),
	'files.getDownloadUrl': one(fileDownload),
	'fileAttachments.list': many(fileAttachment),
	'events.list': many(event),
};
