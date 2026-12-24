import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const metadataInput = z.strictObject({
	name: z.string(),
	type: z.enum(['boolean', 'number', 'string', 'object', 'array']),
	subtype: z
		.enum(['boolean', 'number', 'string', 'object'])
		.optional()
		.describe('Type of the array entries. Needed for arrays'),
	visibility: z
		.array(z.enum(['api', 'dashboard', 'worker']))
		.optional()
		.describe('Who sees the entry. Only the API by default'),
	value: open.describe('Must match type'),
});
const metadataChangeInput = z.strictObject({
	$set: z
		.array(metadataInput)
		.optional()
		.describe('Entries to add, or to change by name. Other entries stay'),
	$pop: z
		.array(z.strictObject({ name: z.string() }))
		.optional()
		.describe('Names of entries to remove'),
});
const metadataQueryInput = z.strictObject({
	name: z.string(),
	type: z.enum(['boolean', 'number', 'string', 'object', 'array']),
	subtype: z.enum(['boolean', 'number', 'string', 'object']).optional(),
	value: open.describe('The exact value to look for'),
});
const metadataAddInput = z.strictObject({
	$set: z
		.array(metadataInput)
		.describe('Entries to add, or to change by name. Other entries stay'),
});
const addressInput = z.strictObject({
	unparsed: z
		.string()
		.optional()
		.describe(
			'The whole address in one line. Used instead of the separate parts',
		),
	name: z.string().optional().describe('Name of the place'),
	number: z.string().optional().describe('House number. May hold letters'),
	street: z.string().optional().describe('Street name'),
	apartment: z.string().optional().describe('Apartment, suite or floor'),
	city: z.string().optional(),
	state: z.string().optional(),
	postalCode: z.string().optional(),
	country: z.string().optional().describe('Country'),
});
const vehicleInput = z.strictObject({
	type: z.enum(['CAR', 'MOTORCYCLE', 'BICYCLE', 'TRUCK']),
	description: z.string().optional().describe('Make, model or other details'),
	licensePlate: z.string().optional(),
	color: z.string().optional(),
	maxDistance: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Longest route in the distance unit of the organization, for route optimization',
		),
});
const capacitiesInput = z.strictObject({
	capacityA: z.number().optional(),
	capacityB: z.number().optional(),
	capacityC: z.number().optional(),
});
const destinationInput = z.strictObject({
	address: addressInput.optional(),
	location: z
		.array(z.number())
		.min(2)
		.max(2)
		.optional()
		.describe(
			'Longitude and latitude, in that order. Without it, Onfleet looks the address up. Cannot go with address.unparsed',
		),
	notes: z
		.string()
		.optional()
		.describe('Notes about the place, shown to the driver'),
});
const recipientInput = z.strictObject({
	name: z.string(),
	phone: z
		.string()
		.optional()
		.describe('Phone number. With a leading + it can be from any country'),
	notes: z.string().optional(),
	skipSMSNotifications: z
		.boolean()
		.optional()
		.describe('Send this person no text messages'),
	skipPhoneNumberValidation: z
		.boolean()
		.optional()
		.describe('Accept any number that starts with +'),
	useLongCodeForText: z
		.boolean()
		.optional()
		.describe('Text from a toll-free long number. Canadian organizations only'),
});
const quantitiesInput = z.strictObject({
	quantityA: z.number().optional(),
	quantityB: z.number().optional(),
	quantityC: z.number().optional(),
});
const requirementsInput = z.strictObject({
	signature: z.boolean().optional(),
	photo: z.boolean().optional(),
	notes: z.boolean().optional(),
	minimumAge: z
		.number()
		.optional()
		.describe('Check that the recipient is at least this old'),
	pin: z
		.boolean()
		.optional()
		.describe(
			'true: the driver must enter a PIN. false: a PIN is made but not needed',
		),
});
const barcodeInput = z.strictObject({
	data: z
		.string()
		.optional()
		.describe(
			'Base64 of the barcode content, up to 500 characters. Leave out to accept any barcode',
		),
	blockCompletion: z
		.boolean()
		.optional()
		.describe('The task cannot be completed before this one is scanned'),
});
const customFieldInput = z.strictObject({
	key: z
		.string()
		.describe('Key set up in the dashboard. An unknown key is ignored'),
	value: open.describe('The value, in the type of the field'),
});
const weightInput = z.strictObject({
	units: z.enum(['lb', 'kg']),
	value: z.number(),
});
const slotInput = z.strictObject({
	date: z.number().describe('Day. Unix time in milliseconds.'),
	slots: z.array(z.strictObject({ start: z.string(), end: z.string() })),
	owner: z.string().describe('Organization id'),
	timezone: z.string(),
});
const vehicleTypeInput = z.strictObject({
	selected: z.boolean(),
	count: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Vehicles of this type'),
	maxTasksPerRoute: z.number().nullable().optional(),
	capacity: z.number().nullable().optional(),
	maxDistance: z.number().optional(),
	routeEnd: z
		.string()
		.optional()
		.describe('teams://DEFAULT or hub:// and a hub id'),
});
const templateConditionInput = z.strictObject({
	fieldName: z.enum(['pickupTask']),
	comparison: z.enum(['equal_to']),
	targetValue: z
		.boolean()
		.describe('true for pickup tasks, false for dropoff tasks'),
});
const adminReplyReply = z.looseObject({
	id: id.nullish(),
	timeCreated: count.nullish(),
	timeLastModified: count.nullish(),
	organization: text.nullish(),
	email: text.nullish(),
	type: text.nullish(),
	name: text.nullish(),
	isActive: flag.nullish(),
	isReadOnly: flag.nullish(),
	phone: text.nullish(),
	teams: z.array(text).nullish(),
	metadata: z.array(open).nullish(),
	isAccountOwner: flag.nullish(),
});
const recipientReplyReply = z.looseObject({
	id: id.nullish(),
	organization: text.nullish(),
	timeCreated: count.nullish(),
	timeLastModified: count.nullish(),
	name: text.nullish(),
	phone: text.nullish(),
	notes: text.nullish(),
	skipSMSNotifications: flag.nullish(),
	metadata: z.array(open).nullish(),
});
const hubReplyReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	location: z.array(count).nullish(),
	address: z
		.looseObject({
			number: text.nullish(),
			street: text.nullish(),
			city: text.nullish(),
			state: text.nullish(),
			country: text.nullish(),
			postalCode: text.nullish(),
			apartment: text.nullish(),
			county: text.nullish(),
			name: text.nullish(),
		})
		.nullish(),
	teams: z.array(text).nullish(),
	phone: text.nullish(),
});
const workerReplyReply = z.looseObject({
	id: id.nullish(),
	timeCreated: count.nullish(),
	timeLastModified: count.nullish(),
	organization: text.nullish(),
	name: text.nullish(),
	displayName: text.nullish(),
	phone: text.nullish(),
	activeTask: text.nullish(),
	tasks: z.array(text).nullish(),
	onDuty: flag.nullish(),
	timeLastSeen: count.nullish(),
	capacity: count.nullish(),
	userData: z
		.looseObject({
			appVersion: text.nullish(),
			batteryLevel: count.nullish(),
			deviceDescription: text.nullish(),
			platform: text.nullish(),
		})
		.nullish(),
	accountStatus: text.nullish(),
	metadata: z
		.array(
			z.looseObject({
				name: text.nullish(),
				type: text.nullish(),
				value: open.nullish(),
				visibility: z.array(text).nullish(),
			}),
		)
		.nullish(),
	imageUrl: open.nullish(),
	teams: z.array(text).nullish(),
	delayTime: count.nullish(),
	location: z.array(count).nullish(),
	vehicle: z
		.looseObject({
			id: id.nullish(),
			type: text.nullish(),
			description: text.nullish(),
			licensePlate: text.nullish(),
			color: text.nullish(),
			timeLastModified: count.nullish(),
			maxDistance: count.nullish(),
		})
		.nullish(),
	analytics: z
		.looseObject({
			events: z
				.array(z.looseObject({ action: text.nullish(), time: count.nullish() }))
				.nullish(),
			distances: z
				.looseObject({ enroute: count.nullish(), idle: count.nullish() })
				.nullish(),
			times: z
				.looseObject({ enroute: count.nullish(), idle: count.nullish() })
				.nullish(),
			taskCounts: z
				.looseObject({ succeeded: count.nullish(), failed: count.nullish() })
				.nullish(),
		})
		.nullish(),
	isResponding: flag.nullish(),
});
const taskReplyReply = z.looseObject({
	id: id.nullish(),
	timeCreated: count.nullish(),
	timeLastModified: count.nullish(),
	organization: text.nullish(),
	shortId: id.nullish(),
	orderShortId: id.nullish(),
	trackingURL: text.nullish(),
	worker: text.nullish(),
	merchant: text.nullish(),
	executor: text.nullish(),
	creator: text.nullish(),
	dependencies: z.array(text).nullish(),
	state: count.nullish(),
	completeAfter: count.nullish(),
	completeBefore: count.nullish(),
	pickupTask: flag.nullish(),
	type: count.nullish(),
	notes: text.nullish(),
	completionDetails: z
		.looseObject({
			failureNotes: text.nullish(),
			successNotes: text.nullish(),
			failureReason: text.nullish(),
			events: z
				.array(
					z.looseObject({
						name: text.nullish(),
						time: count.nullish(),
						location: z.array(count).nullish(),
					}),
				)
				.nullish(),
			actions: z.array(open).nullish(),
			time: count.nullish(),
			signatureUploadId: id.nullish(),
			photoUploadId: id.nullish(),
			photoUploadIds: z.array(open).nullish(),
			firstLocation: z.array(count).nullish(),
			lastLocation: z.array(count).nullish(),
			unavailableAttachments: z.array(open).nullish(),
			notes: text.nullish(),
			success: flag.nullish(),
			distance: count.nullish(),
		})
		.nullish(),
	feedback: z.array(open).nullish(),
	metadata: z
		.array(
			z.looseObject({
				visibility: z.array(text).nullish(),
				name: text.nullish(),
				type: text.nullish(),
				subtype: text.nullish(),
				value: open.nullish(),
			}),
		)
		.nullish(),
	overrides: z
		.looseObject({
			recipientSkipSMSNotifications: open.nullish(),
			recipientNotes: open.nullish(),
			recipientName: text.nullish(),
			useMerchantForProxy: open.nullish(),
		})
		.nullish(),
	quantity: count.nullish(),
	additionalQuantities: z
		.looseObject({
			quantityA: count.nullish(),
			quantityB: count.nullish(),
			quantityC: count.nullish(),
		})
		.nullish(),
	serviceTime: count.nullish(),
	identity: z
		.looseObject({ failedScanCount: count.nullish(), checksum: open.nullish() })
		.nullish(),
	appearance: z.looseObject({ triangleColor: open.nullish() }).nullish(),
	scanOnlyRequiredBarcodes: flag.nullish(),
	customFieldGroup: open.nullish(),
	customRequirements: z
		.array(
			z.looseObject({
				key: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				type: text.nullish(),
				asArray: flag.nullish(),
				contexts: z
					.array(
						z.looseObject({
							name: text.nullish(),
							isRequired: flag.nullish(),
							conditions: z
								.array(
									z.looseObject({
										fieldName: open.nullish(),
										comparison: open.nullish(),
										targetValue: open.nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				visibility: z.array(text).nullish(),
				editability: z.array(text).nullish(),
				fieldRules: z
					.looseObject({ taskCompletionField: flag.nullish() })
					.nullish(),
				requiredOnSuccess: flag.nullish(),
			}),
		)
		.nullish(),
	customFields: z
		.array(
			z.looseObject({
				description: text.nullish(),
				asArray: flag.nullish(),
				visibility: z.array(text).nullish(),
				editability: z.array(text).nullish(),
				key: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				contexts: z
					.array(
						z.looseObject({
							isRequired: flag.nullish(),
							conditions: z.array(open).nullish(),
							name: text.nullish(),
						}),
					)
					.nullish(),
				value: open.nullish(),
			}),
		)
		.nullish(),
	container: z
		.looseObject({
			type: text.nullish(),
			organization: text.nullish(),
			worker: text.nullish(),
			team: text.nullish(),
		})
		.nullish(),
	trackingViewed: flag.nullish(),
	packages: z
		.array(
			z.looseObject({
				organization: text.nullish(),
				pickupTask: text.nullish(),
				dropoffTask: text.nullish(),
				barcode: open.nullish(),
				pickupCompletionStatus: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				capturedBarcode: z
					.looseObject({
						symbology: text.nullish(),
						data: text.nullish(),
						location: z.array(count).nullish(),
						time: text.nullish(),
						deviceId: id.nullish(),
						platform: text.nullish(),
						wasRequested: flag.nullish(),
						id: id.nullish(),
					})
					.nullish(),
				id: id.nullish(),
			}),
		)
		.nullish(),
	delayTime: count.nullish(),
	estimatedCompletionTime: count.nullish(),
	estimatedArrivalTime: count.nullish(),
	eta: open.nullish(),
	recipients: z
		.array(
			z.looseObject({
				id: id.nullish(),
				organization: text.nullish(),
				timeCreated: count.nullish(),
				timeLastModified: count.nullish(),
				name: text.nullish(),
				phone: text.nullish(),
				notes: text.nullish(),
				skipSMSNotifications: flag.nullish(),
				metadata: z.array(open).nullish(),
			}),
		)
		.nullish(),
	order: z
		.looseObject({
			id: id.nullish(),
			shortId: id.nullish(),
			timeCreated: count.nullish(),
			timeLastModified: count.nullish(),
			source: text.nullish(),
			events: z.array(open).nullish(),
			pickupTask: text.nullish(),
			dropoffTask: text.nullish(),
			organization: text.nullish(),
			deliveryService: text.nullish(),
			orchestrationDetails: open.nullish(),
			price: count.nullish(),
			priceBreakdown: z
				.array(
					z.looseObject({
						name: text.nullish(),
						ratingType: text.nullish(),
						isBaseRate: flag.nullish(),
						cost: count.nullish(),
						id: id.nullish(),
					}),
				)
				.nullish(),
			currency: text.nullish(),
			deliveryServiceInvoice: open.nullish(),
			status: text.nullish(),
		})
		.nullish(),
	destination: open.nullish(),
	barcodes: z
		.looseObject({
			required: z
				.array(
					z.looseObject({
						data: text.nullish(),
						blockCompletion: flag.nullish(),
						id: id.nullish(),
						noBarcode: flag.nullish(),
						dropoffTask: text.nullish(),
						pickupCompletionStatus: text.nullish(),
					}),
				)
				.nullish(),
			captured: z
				.array(
					z.looseObject({
						id: id.nullish(),
						symbology: text.nullish(),
						data: text.nullish(),
						wasRequested: flag.nullish(),
						time: count.nullish(),
						location: z.array(count).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	routePlan: text.nullish(),
	assignmentHistory: z
		.array(
			z.looseObject({
				actionContext: z
					.looseObject({ type: text.nullish(), id: id.nullish() })
					.nullish(),
				containerDescription: z
					.looseObject({
						type: text.nullish(),
						organization: text.nullish(),
						worker: text.nullish(),
					})
					.nullish(),
				time: count.nullish(),
			}),
		)
		.nullish(),
	didAutoAssign: flag.nullish(),
	sourceTaskId: id.nullish(),
	priority: open.nullish(),
	group: open.nullish(),
	bulkTasks: z.array(open).nullish(),
	requirements: z
		.looseObject({
			signature: flag.nullish(),
			notes: flag.nullish(),
			photo: flag.nullish(),
			minimumAge: count.nullish(),
		})
		.nullish(),
	isActive: flag.nullish(),
	commConfig: z.looseObject({ doProxy: flag.nullish() }).nullish(),
	computed: z
		.looseObject({
			arrival: z.looseObject({ location: z.array(open).nullish() }).nullish(),
			departure: z.looseObject({ location: z.array(open).nullish() }).nullish(),
			firstLocation: z.array(open).nullish(),
			lastLocation: z.array(open).nullish(),
		})
		.nullish(),
	lastModifiedBy: text.nullish(),
	isFulfilled: flag.nullish(),
	attachments: z.array(open).nullish(),
	recipientFirstViewedTime: open.nullish(),
	recipientFeedbackTime: open.nullish(),
	startTime: open.nullish(),
	completionPreference: count.nullish(),
	optimizationId: open.nullish(),
	isSelfAssigned: flag.nullish(),
	isSelfAssignable: flag.nullish(),
	weight: z
		.looseObject({ value: open.nullish(), units: text.nullish() })
		.nullish(),
	pinVerification: open.nullish(),
});
const teamReplyReply = z.looseObject({
	id: id.nullish(),
	timeCreated: count.nullish(),
	timeLastModified: count.nullish(),
	name: text.nullish(),
	workers: z.array(text).nullish(),
	managers: z.array(text).nullish(),
	hub: text.nullish(),
	tasks: z.array(text).nullish(),
	enableSelfAssignment: flag.nullish(),
	metadata: z
		.array(
			z.looseObject({
				type: text.nullish(),
				visibility: z.array(text).nullish(),
				value: open.nullish(),
				name: text.nullish(),
			}),
		)
		.nullish(),
});
const destinationReplyReply = z.looseObject({
	id: id.nullish(),
	timeCreated: count.nullish(),
	timeLastModified: count.nullish(),
	location: z.array(count).nullish(),
	address: z
		.looseObject({
			apartment: text.nullish(),
			state: text.nullish(),
			postalCode: text.nullish(),
			country: text.nullish(),
			city: text.nullish(),
			street: text.nullish(),
			number: text.nullish(),
		})
		.nullish(),
	notes: text.nullish(),
	metadata: z.array(open).nullish(),
	googlePlaceId: id.nullish(),
	warnings: z.array(text).nullish(),
});
const webhookReplyReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	count: count.nullish(),
	url: text.nullish(),
	trigger: count.nullish(),
	isEnabled: flag.nullish(),
	scopeId: open.nullish(),
	canReceiveConnectionEvents: flag.nullish(),
});
const routePlanReplyReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	state: text.nullish(),
	color: text.nullish(),
	tasks: z.array(text).nullish(),
	organization: text.nullish(),
	team: text.nullish(),
	worker: text.nullish(),
	vehicleType: text.nullish(),
	startTime: count.nullish(),
	endTime: open.nullish(),
	actualStartTime: open.nullish(),
	actualEndTime: open.nullish(),
	startAt: text.nullish(),
	endAt: text.nullish(),
	startingHubId: id.nullish(),
	endingHubId: id.nullish(),
	shortId: id.nullish(),
	timeCreated: count.nullish(),
	timeLastModified: count.nullish(),
	timezone: text.nullish(),
	plannedDistance: count.nullish(),
	plannedDuration: count.nullish(),
	isOverdue: flag.nullish(),
	taskStates: z.array(count).nullish(),
	status: text.nullish(),
	statusTimeDifference: count.nullish(),
});
const templateReplyReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	contextSaveConditions: z
		.array(
			z.looseObject({
				fieldName: text.nullish(),
				comparison: text.nullish(),
				targetValue: flag.nullish(),
			}),
		)
		.nullish(),
	fields: z.array(text).nullish(),
	deletedAt: open.nullish(),
	isDefault: flag.nullish(),
});

export const onfleetEndpointInputSchemas = {
	'auth.test': z.strictObject({}),
	'organization.get': z.strictObject({}),
	'organization.getConnected': z.strictObject({ id: segment.describe('Id') }),
	'admins.list': z.strictObject({}),
	'admins.create': z.strictObject({
		name: z.string(),
		email: z.string(),
		phone: z.string().optional(),
		type: z
			.enum(['super', 'standard'])
			.optional()
			.describe('super may do everything, standard is a dispatcher'),
		isReadOnly: z
			.boolean()
			.optional()
			.describe('May look but not change anything'),
		teams: z.array(z.string()).optional().describe('Teams this admin manages'),
		metadata: z.array(metadataInput).optional(),
	}),
	'admins.update': z.strictObject({
		id: segment.describe('Id'),
		name: z.string().optional(),
		email: z.string().optional(),
		phone: z.string().optional(),
		isReadOnly: z.boolean().optional(),
		metadata: metadataChangeInput.optional(),
	}),
	'admins.delete': z.strictObject({ id: segment.describe('Id') }),
	'admins.searchMetadata': z.strictObject({
		body: z.array(metadataQueryInput).min(1),
	}),
	'recipients.create': z.strictObject({
		name: z.string(),
		phone: z
			.string()
			.describe('Phone number. With a leading + it can be from any country'),
		notes: z.string().optional(),
		skipSMSNotifications: z
			.boolean()
			.optional()
			.describe('Send this person no text messages'),
		skipPhoneNumberValidation: z
			.boolean()
			.optional()
			.describe('Accept any number that starts with +'),
		useLongCodeForText: z
			.boolean()
			.optional()
			.describe(
				'Text from a toll-free long number. Canadian organizations only',
			),
		metadata: z.array(metadataInput).optional(),
	}),
	'recipients.get': z.strictObject({ id: segment.describe('Id') }),
	'recipients.update': z.strictObject({
		id: segment.describe('Id'),
		name: z.string().optional(),
		notes: z.string().optional(),
		skipSMSNotifications: z
			.boolean()
			.optional()
			.describe('Send this person no text messages'),
		metadata: metadataAddInput.optional(),
	}),
	'recipients.findByName': z.strictObject({
		name: segment.describe('The exact name. Capitals do not matter'),
	}),
	'recipients.findByPhone': z.strictObject({
		phone: segment.describe('The exact phone number'),
		skipPhoneNumberValidation: z
			.boolean()
			.optional()
			.describe('Needed for a number that was stored without a check'),
	}),
	'recipients.searchMetadata': z.strictObject({
		body: z.array(metadataQueryInput).min(1),
	}),
	'hubs.list': z.strictObject({}),
	'hubs.create': z.strictObject({
		name: z.string(),
		address: addressInput,
		phone: z.string().optional(),
		teams: z.array(z.string()).optional().describe('Teams that get this hub'),
	}),
	'hubs.update': z.strictObject({
		id: segment.describe('Id'),
		name: z.string().optional(),
		address: addressInput.optional(),
		phone: z.string().optional(),
		teams: z
			.array(z.string())
			.optional()
			.describe('All teams of this hub. Replaces the earlier ones'),
	}),
	'workers.list': z.strictObject({
		filter: z
			.array(z.string())
			.optional()
			.describe('Fields to return, such as name and location. All by default'),
		teams: z
			.array(z.string())
			.optional()
			.describe('Only drivers of these teams'),
		states: z
			.array(z.number().int().min(0).max(2))
			.optional()
			.describe('0 off duty, 1 on duty without a task, 2 on a task'),
		phones: z.array(z.string()).optional().describe('Only these phone numbers'),
	}),
	'workers.create': z.strictObject({
		name: z.string(),
		teams: z.array(z.string()).min(1).describe('Team ids'),
		vehicle: vehicleInput
			.optional()
			.describe('Without a vehicle the driver is on foot'),
		capacity: z.number().optional().describe('Units the driver can carry'),
		additionalCapacities: capacitiesInput.optional(),
		displayName: z.string().optional().describe('Name recipients see'),
		addresses: z
			.strictObject({
				routing: z
					.union([
						z.string(),
						z.strictObject({
							address: addressInput,
							location: z.array(z.number()).min(2).max(2),
						}),
					])
					.optional()
					.describe(
						'Where the driver starts or ends: a destination id, or an address with its location',
					),
			})
			.optional()
			.describe('Address of the driver'),
		phone: z.string().describe('Mobile number. Cannot be changed later'),
		metadata: z.array(metadataInput).optional(),
	}),
	'workers.get': z.strictObject({
		id: segment.describe('Id'),
		filter: z
			.array(z.string())
			.optional()
			.describe('Fields to return, such as name and location. All by default'),
		analytics: z
			.boolean()
			.optional()
			.describe('Also return time and distance on duty and delivery counts'),
		from: z
			.number()
			.optional()
			.describe('Start for analytics. Unix time in milliseconds.'),
		to: z
			.number()
			.optional()
			.describe(
				'End for analytics. Unix time in milliseconds. At most 24 hours after from. Without both, the last week counts',
			),
	}),
	'workers.update': z.strictObject({
		id: segment.describe('Id'),
		name: z.string().optional(),
		teams: z
			.array(z.string())
			.optional()
			.describe('All teams of the driver. Replaces the earlier ones'),
		vehicle: vehicleInput
			.optional()
			.describe('Replaces the whole vehicle: fields you leave out are cleared'),
		capacity: z.number().optional().describe('Units the driver can carry'),
		additionalCapacities: capacitiesInput.optional(),
		displayName: z.string().optional().describe('Name recipients see'),
		addresses: z
			.strictObject({
				routing: z
					.union([
						z.string(),
						z.strictObject({
							address: addressInput,
							location: z.array(z.number()).min(2).max(2),
						}),
					])
					.optional()
					.describe(
						'Where the driver starts or ends: a destination id, or an address with its location',
					),
			})
			.optional()
			.describe('Address of the driver'),
		metadata: metadataChangeInput.optional(),
	}),
	'workers.delete': z.strictObject({ id: segment.describe('Id') }),
	'workers.findNearby': z.strictObject({
		longitude: z.number().describe('Longitude'),
		latitude: z.number().describe('Latitude'),
		radius: z
			.number()
			.max(10000)
			.optional()
			.describe('Metres. 1000 by default'),
	}),
	'workers.getSchedule': z.strictObject({ id: segment.describe('Id') }),
	'workers.setSchedule': z.strictObject({
		id: segment.describe('Id'),
		entries: z.array(
			z.strictObject({
				date: z.string(),
				timezone: z.string(),
				shifts: z.array(z.array(z.number()).min(2).max(2)),
			}),
		),
	}),
	'workers.listTasks': z.strictObject({
		id: segment.describe('Id'),
		isPickupTask: z
			.boolean()
			.optional()
			.describe('true for pickups only, false for dropoffs only'),
		from: z
			.number()
			.optional()
			.describe(
				'Start of the time range. Unix time in milliseconds. Seven days ago by default',
			),
		to: z
			.number()
			.optional()
			.describe(
				'End of the time range. Unix time in milliseconds. Now by default',
			),
		lastId: id.optional().describe('lastId of the previous page'),
	}),
	'workers.searchMetadata': z.strictObject({
		body: z.array(metadataQueryInput).min(1),
	}),
	'workers.getManifest': z.strictObject({
		hubId: id.describe('Hub the route starts from'),
		workerId: id.describe('Driver'),
		lastId: id.optional().describe('lastId of the previous page'),
	}),
	'teams.list': z.strictObject({}),
	'teams.create': z.strictObject({
		name: z.string().describe('Unique in the organization'),
		workers: z.array(z.string()).describe('Driver ids'),
		managers: z.array(z.string()).describe('Admin ids'),
		hub: z.string().optional().describe('Hub id'),
		enableSelfAssignment: z
			.boolean()
			.optional()
			.describe('Drivers may take unassigned tasks of the team'),
		metadata: z.array(metadataInput).optional(),
	}),
	'teams.get': z.strictObject({ id: segment.describe('Id') }),
	'teams.update': z.strictObject({
		id: segment.describe('Id'),
		name: z.string().optional().describe('Unique in the organization'),
		workers: z
			.array(z.string())
			.optional()
			.describe('All drivers of the team. Replaces the earlier ones'),
		managers: z
			.array(z.string())
			.optional()
			.describe('All managers of the team. Replaces the earlier ones'),
		hub: z.string().optional().describe('Hub id'),
		enableSelfAssignment: z
			.boolean()
			.optional()
			.describe('Drivers may take unassigned tasks of the team'),
		metadata: metadataChangeInput.optional(),
	}),
	'teams.delete': z.strictObject({ id: segment.describe('Id') }),
	'teams.listTasks': z.strictObject({
		id: segment.describe('Id'),
		isPickupTask: z
			.boolean()
			.optional()
			.describe('true for pickups only, false for dropoffs only'),
		from: z
			.number()
			.optional()
			.describe(
				'Start of the time range. Unix time in milliseconds. Seven days ago by default',
			),
		to: z
			.number()
			.optional()
			.describe(
				'End of the time range. Unix time in milliseconds. Now by default',
			),
		lastId: id.optional().describe('lastId of the previous page'),
	}),
	'teams.estimate': z
		.strictObject({
			id: segment.describe('Id'),
			dropoffLocation: z
				.array(z.number())
				.min(2)
				.max(2)
				.optional()
				.describe(
					'Longitude and latitude, in that order. Give this, pickupLocation or both',
				),
			pickupLocation: z
				.array(z.number())
				.min(2)
				.max(2)
				.optional()
				.describe('Longitude and latitude, in that order'),
			pickupTime: z
				.number()
				.optional()
				.describe(
					'Unix time in seconds. Needed for a pickup less than 3 hours ahead',
				),
			restrictedVehiclesTypes: z
				.array(z.enum(['CAR', 'MOTORCYCLE', 'BICYCLE', 'TRUCK']))
				.optional()
				.describe('Vehicle types to leave out'),
			serviceTime: z
				.number()
				.optional()
				.describe('Seconds at each stop. 120 by default'),
		})
		.refine(
			(value) => value.dropoffLocation || value.pickupLocation,
			'Give dropoffLocation, pickupLocation or both',
		),
	'teams.dispatch': z.strictObject({
		id: segment.describe('Id'),
		maxTasksPerRoute: z
			.number()
			.int()
			.min(0)
			.max(200)
			.optional()
			.describe('100 by default'),
		taskTimeWindow: z
			.array(z.number())
			.min(2)
			.max(2)
			.optional()
			.describe(
				'Which tasks to include. 4 hours before and after now by default. Start and end in Unix time in seconds',
			),
		scheduleTimeWindow: z
			.array(z.number())
			.min(2)
			.max(2)
			.optional()
			.describe(
				'When the drivers work. The next 6 hours by default. Start and end in Unix time in seconds',
			),
		serviceTime: z
			.number()
			.int()
			.optional()
			.describe('Minutes at a stop that has no service time. 2 by default'),
		routeEnd: z
			.string()
			.nullable()
			.optional()
			.describe(
				'teams://DEFAULT for the hub of the team, workers://ROUTING_ADDRESS for the address of the driver, hub:// and a hub id, or null for anywhere',
			),
		maxAllowedDelay: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Minutes a task may be late. 10 by default'),
		filters: z
			.strictObject({
				workers: z
					.strictObject({
						maxContainerSize: z.number().int().optional(),
						vehicleType: z
							.enum(['CAR', 'MOTORCYCLE', 'BICYCLE', 'TRUCK'])
							.optional(),
					})
					.optional(),
			})
			.optional(),
	}),
	'teams.searchMetadata': z.strictObject({
		body: z.array(metadataQueryInput).min(1),
	}),
	'destinations.create': z.strictObject({
		address: addressInput,
		location: z
			.array(z.number())
			.min(2)
			.max(2)
			.optional()
			.describe(
				'Longitude and latitude, in that order. Without it, Onfleet looks the address up. Cannot go with address.unparsed',
			),
		notes: z
			.string()
			.optional()
			.describe('Notes about the place, shown to the driver'),
		options: z
			.strictObject({
				language: z
					.string()
					.optional()
					.describe('Two letters, such as en. Language of the address found'),
			})
			.optional(),
		metadata: z.array(metadataInput).optional(),
	}),
	'destinations.get': z.strictObject({ id: segment.describe('Id') }),
	'destinations.searchMetadata': z.strictObject({
		body: z.array(metadataQueryInput).min(1),
	}),
	'tasks.create': z
		.strictObject({
			destination: z
				.union([z.string(), destinationInput])
				.describe('Id of a stored destination, or the address of a new one'),
			recipients: z
				.array(z.union([z.string(), recipientInput]))
				.max(1)
				.describe(
					'Nobody, or one recipient: the id of a stored one or the details of a new one. A phone number that is already stored updates that recipient',
				),
			pickupTask: z
				.boolean()
				.optional()
				.describe('true for a pickup, false for a dropoff'),
			completeAfter: z
				.number()
				.nullable()
				.optional()
				.describe('Earliest time. Unix time in milliseconds.'),
			completeBefore: z
				.number()
				.nullable()
				.optional()
				.describe('Latest time. Unix time in milliseconds.'),
			notes: z.string().optional().describe('Up to 10,000 characters'),
			container: z
				.strictObject({
					type: z.enum(['WORKER', 'TEAM', 'ORGANIZATION']),
					worker: z.string().optional().describe('Driver id, for type WORKER'),
					team: z.string().optional().describe('Team id, for type TEAM'),
				})
				.optional()
				.describe(
					'Who gets the task: a driver, a team, or the organization (unassigned)',
				),
			dependencies: z
				.array(z.string())
				.optional()
				.describe('Tasks to complete first, such as the pickup of a dropoff'),
			merchant: z
				.string()
				.optional()
				.describe('Organization shown to the recipient'),
			executor: z
				.string()
				.optional()
				.describe('Organization that delivers. Your own by default'),
			quantity: z
				.number()
				.optional()
				.describe('Units dropped off, for route optimization'),
			additionalQuantities: quantitiesInput.optional(),
			serviceTime: z.number().optional().describe('Minutes at the stop'),
			recipientName: z
				.string()
				.optional()
				.describe('Name shown for this task only'),
			recipientNotes: z
				.string()
				.optional()
				.describe('Notes shown for this task only'),
			recipientSkipSMSNotifications: z
				.boolean()
				.optional()
				.describe('Send the recipient no text messages for this task'),
			useMerchantForProxy: z.boolean().optional(),
			requirements: requirementsInput
				.optional()
				.describe('What the driver must collect to complete the task'),
			barcodes: z
				.array(barcodeInput)
				.optional()
				.describe('Barcodes the driver must scan'),
			scanOnlyRequiredBarcodes: z.boolean().optional(),
			appearance: z
				.strictObject({
					triangleColor: z
						.number()
						.int()
						.min(0)
						.max(2)
						.nullable()
						.optional()
						.describe('Pin colour on the map: 0, 1 or 2'),
				})
				.optional(),
			customFields: z.array(customFieldInput).optional(),
			customFieldGroup: z.string().optional().describe('Task template id'),
			priority: z
				.number()
				.min(0)
				.max(499)
				.optional()
				.describe('Lower goes earlier in the route'),
			group: z
				.string()
				.optional()
				.describe(
					'Tasks of one group go on the same route. Up to 100 characters',
				),
			autoAssign: z
				.strictObject({
					mode: z
						.enum(['distance', 'load'])
						.describe('Nearest driver, or the one with the least work'),
					team: z.string().optional(),
					maxAssignedTaskCount: z.number().optional(),
					considerDependencies: z.boolean().optional(),
					excludedWorkerIds: z.array(id).optional(),
				})
				.optional()
				.describe('Assign to a driver on duty. Cannot go with container'),
			metadata: z.array(metadataInput).optional(),
		})
		.refine(
			(value) => !(value.container && value.autoAssign),
			'Give container or autoAssign, not both',
		),
	'tasks.deleteMany': z.strictObject({
		tasks: z.array(z.string()).min(1).describe('Task ids'),
	}),
	'tasks.list': z.strictObject({
		from: z
			.number()
			.describe(
				'Start of the time range: tasks created or completed since then. Unix time in milliseconds.',
			),
		to: z
			.number()
			.optional()
			.describe(
				'End of the time range. Unix time in milliseconds. Now by default',
			),
		lastId: id.optional().describe('lastId of the previous page'),
		state: z
			.array(z.number().int().min(0).max(3))
			.optional()
			.describe('0 unassigned, 1 assigned, 2 active, 3 completed'),
		worker: z
			.string()
			.optional()
			.describe('Driver who holds or completed the tasks'),
		containers: z
			.array(z.string())
			.optional()
			.describe(
				'Driver, team or organization ids. Has no effect together with worker or state',
			),
		dependencies: z
			.array(z.string())
			.optional()
			.describe('Tasks that depend on one of these tasks'),
		completeBeforeBefore: z
			.number()
			.optional()
			.describe(
				'Only tasks whose completeBefore is before this. Unix time in milliseconds.',
			),
		completeAfterAfter: z
			.number()
			.optional()
			.describe(
				'Only tasks whose completeAfter is after this. Unix time in milliseconds.',
			),
		assignmentHistory: z
			.boolean()
			.optional()
			.describe(
				'Also show which drivers, teams and organizations held the task',
			),
	}),
	'tasks.get': z.strictObject({
		id: segment.describe('Id'),
		assignmentHistory: z
			.boolean()
			.optional()
			.describe(
				'Also show which drivers, teams and organizations held the task',
			),
	}),
	'tasks.update': z.strictObject({
		id: segment.describe('Id'),
		destination: z
			.union([z.string(), destinationInput])
			.optional()
			.describe('Id of a stored destination, or the address of a new one'),
		recipients: z
			.array(z.union([z.string(), recipientInput]))
			.max(1)
			.optional()
			.describe(
				'Nobody, or one recipient: the id of a stored one or the details of a new one. A phone number that is already stored updates that recipient',
			),
		pickupTask: z
			.boolean()
			.optional()
			.describe('true for a pickup, false for a dropoff'),
		completeAfter: z
			.number()
			.nullable()
			.optional()
			.describe('Earliest time. Unix time in milliseconds.'),
		completeBefore: z
			.number()
			.nullable()
			.optional()
			.describe('Latest time. Unix time in milliseconds.'),
		notes: z.string().optional().describe('Up to 10,000 characters'),
		container: z
			.strictObject({
				type: z.enum(['WORKER', 'TEAM', 'ORGANIZATION']),
				worker: z.string().optional().describe('Driver id, for type WORKER'),
				team: z.string().optional().describe('Team id, for type TEAM'),
			})
			.optional()
			.describe(
				'Who gets the task: a driver, a team, or the organization (unassigned)',
			),
		dependencies: z
			.array(z.string())
			.optional()
			.describe('Tasks to complete first, such as the pickup of a dropoff'),
		merchant: z
			.string()
			.optional()
			.describe('Organization shown to the recipient'),
		executor: z
			.string()
			.optional()
			.describe('Organization that delivers. Your own by default'),
		quantity: z
			.number()
			.optional()
			.describe('Units dropped off, for route optimization'),
		additionalQuantities: quantitiesInput.optional(),
		serviceTime: z.number().optional().describe('Minutes at the stop'),
		recipientName: z
			.string()
			.optional()
			.describe('Name shown for this task only'),
		recipientNotes: z
			.string()
			.optional()
			.describe('Notes shown for this task only'),
		recipientSkipSMSNotifications: z
			.boolean()
			.optional()
			.describe('Send the recipient no text messages for this task'),
		useMerchantForProxy: z.boolean().optional(),
		requirements: requirementsInput
			.optional()
			.describe('What the driver must collect to complete the task'),
		barcodes: z
			.array(barcodeInput)
			.optional()
			.describe('Barcodes the driver must scan. Replaces the earlier ones'),
		scanOnlyRequiredBarcodes: z.boolean().optional(),
		appearance: z
			.strictObject({
				triangleColor: z
					.number()
					.int()
					.min(0)
					.max(2)
					.nullable()
					.optional()
					.describe('Pin colour on the map: 0, 1 or 2'),
			})
			.optional(),
		customFields: z.array(customFieldInput).optional(),
		customFieldGroup: z.string().optional().describe('Task template id'),
		priority: z
			.number()
			.min(0)
			.max(499)
			.optional()
			.describe('Lower goes earlier in the route'),
		group: z
			.string()
			.optional()
			.describe(
				'Tasks of one group go on the same route. Up to 100 characters',
			),
		metadata: metadataChangeInput.optional(),
	}),
	'tasks.delete': z.strictObject({ id: segment.describe('Id') }),
	'tasks.getByShortId': z.strictObject({
		shortId: segment.describe(
			'The 8 characters shown in the dashboard and at the start of the tracking link',
		),
		assignmentHistory: z
			.boolean()
			.optional()
			.describe(
				'Also show which drivers, teams and organizations held the task',
			),
	}),
	'tasks.clone': z.strictObject({
		id: segment.describe('Id'),
		options: z
			.strictObject({
				includeMetadata: z.boolean().optional(),
				includeBarcodes: z.boolean().optional(),
				includeDependencies: z.boolean().optional(),
				overrides: z
					.strictObject({
						destination: z.union([z.string(), destinationInput]).optional(),
						recipients: z
							.array(z.union([z.string(), recipientInput]))
							.max(1)
							.optional(),
						notes: z.string().optional(),
						pickupTask: z.boolean().optional(),
						serviceTime: z.number().optional(),
						metadata: z.array(metadataInput).optional(),
						completeAfter: z.number().nullable().optional(),
						completeBefore: z.number().nullable().optional(),
					})
					.optional()
					.describe('Values that differ from the original'),
			})
			.optional(),
	}),
	'tasks.complete': z.strictObject({
		id: segment.describe('Id'),
		completionDetails: z.strictObject({
			success: z.boolean().describe('false marks the delivery as failed'),
			notes: z.string().optional(),
		}),
	}),
	'tasks.createBatch': z.strictObject({
		tasks: z
			.array(
				z.strictObject({
					destination: z.union([z.string(), destinationInput]),
					recipients: z.array(z.union([z.string(), recipientInput])).max(1),
					pickupTask: z.boolean().optional(),
					completeAfter: z.number().nullable().optional(),
					completeBefore: z.number().nullable().optional(),
					notes: z.string().optional(),
					container: z
						.strictObject({
							type: z.enum(['WORKER', 'TEAM', 'ORGANIZATION']),
							worker: z.string().optional(),
							team: z.string().optional(),
						})
						.optional(),
					dependencies: z.array(z.string()).optional(),
					merchant: z.string().optional(),
					executor: z.string().optional(),
					quantity: z.number().optional(),
					additionalQuantities: quantitiesInput.optional(),
					serviceTime: z.number().optional(),
					recipientName: z.string().optional(),
					recipientNotes: z.string().optional(),
					recipientSkipSMSNotifications: z.boolean().optional(),
					useMerchantForProxy: z.boolean().optional(),
					requirements: requirementsInput.optional(),
					barcodes: z.array(barcodeInput).optional(),
					scanOnlyRequiredBarcodes: z.boolean().optional(),
					appearance: z
						.strictObject({
							triangleColor: z
								.number()
								.int()
								.min(0)
								.max(2)
								.nullable()
								.optional(),
						})
						.optional(),
					customFields: z.array(customFieldInput).optional(),
					customFieldGroup: z.string().optional(),
					priority: z.number().min(0).max(499).optional(),
					group: z.string().optional(),
					metadata: z.array(metadataInput).optional(),
				}),
			)
			.min(1)
			.max(500),
	}),
	'tasks.getBatch': z.strictObject({
		jobId: segment.describe('jobId from tasks.createBatch'),
	}),
	'tasks.autoAssign': z.strictObject({
		tasks: z.array(z.string()).min(1).describe('Task ids'),
		options: z
			.strictObject({
				mode: z
					.enum(['distance', 'load'])
					.describe('Nearest driver, or the one with the least work'),
				teams: z
					.array(z.string())
					.optional()
					.describe('Take drivers from these teams first'),
				restrictAutoAssignmentToTeam: z
					.boolean()
					.optional()
					.describe('Take drivers from those teams only'),
				maxAssignedTaskCount: z.number().optional(),
				considerDependencies: z
					.boolean()
					.optional()
					.describe('Assign linked tasks along'),
				excludedWorkerIds: z.array(id).optional(),
			})
			.optional(),
	}),
	'tasks.searchMetadata': z.strictObject({
		body: z.array(metadataQueryInput).min(1),
	}),
	'tasks.searchCustomFields': z.strictObject({
		body: z.array(customFieldInput).min(1),
	}),
	'containers.get': z.strictObject({
		type: z
			.enum(['workers', 'teams', 'organizations'])
			.describe('workers, teams or organizations'),
		id: segment.describe('Id of the driver, team or organization'),
	}),
	'containers.insertTasks': z.strictObject({
		type: z
			.enum(['workers', 'teams', 'organizations'])
			.describe('workers, teams or organizations'),
		id: segment.describe('Id of the driver, team or organization'),
		index: z
			.number()
			.int()
			.min(-1)
			.describe('Place in the list: 0 for the start, -1 for the end'),
		taskIds: z.array(id).min(1).describe('Task ids, in order'),
	}),
	'containers.replaceTasks': z.strictObject({
		workerId: segment.describe('Driver id'),
		tasks: z
			.array(z.string())
			.describe('All task ids the driver should have, in order'),
	}),
	'webhooks.list': z.strictObject({}),
	'webhooks.create': z.strictObject({
		url: z
			.string()
			.describe('https address that answers the check request of Onfleet'),
		name: z.string(),
		trigger: z
			.number()
			.int()
			.min(0)
			.max(31)
			.describe(
				'The event: 0 taskStarted, 1 taskEta, 2 taskArrival, 3 taskCompleted, 4 taskFailed, 5 workerDuty, 6 taskCreated, 7 taskUpdated, 8 taskDeleted, 9 taskAssigned, 10 taskUnassigned, 12 taskDelayed, 13 taskCloned, 14 smsRecipientResponseMissed, 15 workerCreated, 16 workerDeleted, 17 SMSRecipientOptOut, 18 autoDispatchJobCompleted, 19 taskBatchCreateJobCompleted, 20 routeOptimizationJobCompleted, 22 routePlanCreated, 23 routePlanStarted, 24 routePlanCompleted, 25 workerUpdated, 26…',
			),
		threshold: z
			.number()
			.optional()
			.describe('Seconds for triggers 1, 12, 30 and 31, metres for trigger 2'),
		canReceiveConnectionEvents: z
			.boolean()
			.optional()
			.describe('Also for tasks of connected organizations'),
	}),
	'webhooks.update': z.strictObject({
		id: segment.describe('Id'),
		url: z
			.string()
			.optional()
			.describe('https address that answers the check request of Onfleet'),
		name: z.string().optional(),
		trigger: z
			.number()
			.int()
			.min(0)
			.max(31)
			.optional()
			.describe(
				'The event: 0 taskStarted, 1 taskEta, 2 taskArrival, 3 taskCompleted, 4 taskFailed, 5 workerDuty, 6 taskCreated, 7 taskUpdated, 8 taskDeleted, 9 taskAssigned, 10 taskUnassigned, 12 taskDelayed, 13 taskCloned, 14 smsRecipientResponseMissed, 15 workerCreated, 16 workerDeleted, 17 SMSRecipientOptOut, 18 autoDispatchJobCompleted, 19 taskBatchCreateJobCompleted, 20 routeOptimizationJobCompleted, 22 routePlanCreated, 23 routePlanStarted, 24 routePlanCompleted, 25 workerUpdated, 26…',
			),
		canReceiveConnectionEvents: z
			.boolean()
			.optional()
			.describe('Also for tasks of connected organizations'),
	}),
	'webhooks.delete': z.strictObject({ id: segment.describe('Id') }),
	'orders.create': z.strictObject({
		pickupTask: z.strictObject({
			destination: destinationInput,
			recipients: z
				.array(recipientInput)
				.max(1)
				.describe('Nobody, or one recipient'),
			notes: z.string().optional(),
			completeAfter: z
				.number()
				.optional()
				.describe(
					'Earliest time, the same for both tasks. Unix time in milliseconds.',
				),
			completeBefore: z
				.number()
				.optional()
				.describe(
					'Latest time, the same for both tasks. Unix time in milliseconds.',
				),
			quantity: z.number().optional(),
			weight: weightInput.optional(),
			requirements: requirementsInput.optional(),
		}),
		dropoffTask: z.strictObject({
			destination: destinationInput,
			recipients: z
				.array(recipientInput)
				.max(1)
				.describe('Nobody, or one recipient'),
			notes: z.string().optional(),
			completeAfter: z
				.number()
				.optional()
				.describe(
					'Earliest time, the same for both tasks. Unix time in milliseconds.',
				),
			completeBefore: z
				.number()
				.optional()
				.describe(
					'Latest time, the same for both tasks. Unix time in milliseconds.',
				),
			quantity: z.number().optional(),
			weight: weightInput.optional(),
			requirements: requirementsInput.optional(),
		}),
		courier: z.string().optional().describe('Organization id of the courier'),
		client: z
			.string()
			.optional()
			.describe(
				'Organization id of the client. Needed when a courier orders for a client',
			),
		deliveryServiceId: id
			.optional()
			.describe(
				'Service id from orders.quote. Needed when the client has services set up',
			),
		price: z.number().optional(),
		currency: z.string().optional().describe('Such as USD'),
		quantity: z.number().optional(),
		weight: weightInput.optional(),
	}),
	'orders.get': z.strictObject({
		shortId: segment.describe('Short id of the order, not of one of its tasks'),
	}),
	'orders.update': z.strictObject({
		id: segment.describe('Id or short id of the order'),
		pickupTask: z.strictObject({
			destination: destinationInput
				.optional()
				.describe('A new address needs its location too'),
			recipients: z
				.array(recipientInput)
				.max(1)
				.optional()
				.describe('Nobody, or one recipient'),
			notes: z.string().optional(),
			completeAfter: z
				.number()
				.optional()
				.describe(
					'Earliest time, the same for both tasks. Unix time in milliseconds.',
				),
			completeBefore: z
				.number()
				.optional()
				.describe(
					'Latest time, the same for both tasks. Unix time in milliseconds.',
				),
			quantity: z.number().optional(),
			weight: weightInput.optional(),
			requirements: requirementsInput.optional(),
		}),
		dropoffTask: z.strictObject({
			destination: destinationInput
				.optional()
				.describe('A new address needs its location too'),
			recipients: z
				.array(recipientInput)
				.max(1)
				.optional()
				.describe('Nobody, or one recipient'),
			notes: z.string().optional(),
			completeAfter: z
				.number()
				.optional()
				.describe(
					'Earliest time, the same for both tasks. Unix time in milliseconds.',
				),
			completeBefore: z
				.number()
				.optional()
				.describe(
					'Latest time, the same for both tasks. Unix time in milliseconds.',
				),
			quantity: z.number().optional(),
			weight: weightInput.optional(),
			requirements: requirementsInput.optional(),
		}),
	}),
	'orders.cancel': z.strictObject({
		orderIds: z.array(id).min(1),
		client: z
			.string()
			.optional()
			.describe('Organization id of the client. Needed when a courier cancels'),
	}),
	'orders.clone': z.strictObject({ id: segment.describe('Id') }),
	'orders.reject': z.strictObject({
		shortId: segment.describe('Short id of the order'),
		reason: z.string(),
	}),
	'orders.setLineItems': z.strictObject({
		id: segment.describe('Id'),
		lineItems: z
			.array(
				z.strictObject({
					id: id.optional(),
					name: z.string().optional(),
					cost: z.number(),
				}),
			)
			.min(1),
	}),
	'orders.quote': z.strictObject({
		clientId: id
			.optional()
			.describe(
				'Organization id of the client. Needed when a courier asks for a client',
			),
		readyBy: z.number().describe('Earliest time. Unix time in milliseconds.'),
		dueBy: z
			.number()
			.optional()
			.describe('Latest time. Unix time in milliseconds.'),
		quantity: z.number().int(),
		weight: weightInput,
		pickup: z
			.strictObject({
				address: addressInput,
				location: z.array(z.number()).min(2).max(2).optional(),
			})
			.describe('Address, with its location if known'),
		dropoff: z
			.strictObject({
				address: addressInput,
				location: z.array(z.number()).min(2).max(2).optional(),
			})
			.describe('Address, with its location if known'),
	}),
	'routePlans.list': z.strictObject({
		workerId: id.optional().describe('Driver id'),
		startTimeFrom: z
			.number()
			.optional()
			.describe('Planned to start since. Unix time in milliseconds.'),
		startTimeTo: z
			.number()
			.optional()
			.describe('Planned to start before. Unix time in milliseconds.'),
		createdTimeFrom: z
			.number()
			.optional()
			.describe('Created since. Unix time in milliseconds.'),
		createdTimeTo: z
			.number()
			.optional()
			.describe('Created before. Unix time in milliseconds.'),
		hasTasks: z
			.boolean()
			.optional()
			.describe('true for route plans with tasks, false for empty ones'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('500 by default'),
	}),
	'routePlans.create': z.strictObject({
		name: z.string(),
		startTime: z.number().describe('Planned start. Unix time in milliseconds.'),
		endTime: z
			.number()
			.nullable()
			.optional()
			.describe('Planned end. Unix time in milliseconds.'),
		timezone: z.string().optional().describe('Such as America/Los_Angeles'),
		color: z.string().optional().describe('Such as #52A9FF'),
		vehicleType: z.enum(['CAR', 'MOTORCYCLE', 'BICYCLE', 'TRUCK']).optional(),
		worker: z.string().nullable().optional().describe('Driver id'),
		team: z.string().nullable().optional().describe('Team id'),
		startAt: z
			.enum(['HUB', 'WORKER_LOCATION', 'WORKER_ADDRESS'])
			.nullable()
			.optional()
			.describe('Where the route starts. null for anywhere'),
		endAt: z
			.enum(['HUB', 'WORKER_LOCATION', 'WORKER_ADDRESS'])
			.nullable()
			.optional()
			.describe('Where the route ends. null for anywhere'),
		startingHubId: id
			.nullable()
			.optional()
			.describe('Needed when startAt is HUB'),
		endingHubId: id.nullable().optional().describe('Needed when endAt is HUB'),
		tasks: z.array(z.string()).optional().describe('Task ids, in order'),
	}),
	'routePlans.get': z.strictObject({ id: segment.describe('Id') }),
	'routePlans.update': z.strictObject({
		id: segment.describe('Id'),
		name: z.string().optional(),
		startTime: z
			.number()
			.optional()
			.describe('Planned start. Unix time in milliseconds.'),
		endTime: z
			.number()
			.nullable()
			.optional()
			.describe('Planned end. Unix time in milliseconds.'),
		timezone: z.string().optional().describe('Such as America/Los_Angeles'),
		color: z.string().optional().describe('Such as #52A9FF'),
		vehicleType: z.enum(['CAR', 'MOTORCYCLE', 'BICYCLE', 'TRUCK']).optional(),
		worker: z.string().nullable().optional().describe('Driver id'),
		team: z.string().nullable().optional().describe('Team id'),
		startAt: z
			.enum(['HUB', 'WORKER_LOCATION', 'WORKER_ADDRESS'])
			.nullable()
			.optional()
			.describe('Where the route starts. null for anywhere'),
		endAt: z
			.enum(['HUB', 'WORKER_LOCATION', 'WORKER_ADDRESS'])
			.nullable()
			.optional()
			.describe('Where the route ends. null for anywhere'),
		startingHubId: id
			.nullable()
			.optional()
			.describe('Needed when startAt is HUB'),
		endingHubId: id.nullable().optional().describe('Needed when endAt is HUB'),
	}),
	'routePlans.delete': z.strictObject({ id: segment.describe('Id') }),
	'routePlans.setTasks': z.strictObject({
		id: segment.describe('Id'),
		tasks: z.array(z.string()).describe('All task ids of the route, in order'),
	}),
	'optimizations.schedule': z
		.strictObject({
			tasks: z.array(z.string()).min(1).describe('Ids of unassigned tasks'),
			teams: z
				.record(z.string(), z.array(z.string()))
				.describe('Driver ids by team id'),
			date: z.number().describe('Day to plan. Unix time in milliseconds.'),
			timezone: z.string().describe('Such as America/Los_Angeles'),
			mode: z
				.number()
				.int()
				.min(0)
				.max(3)
				.optional()
				.describe(
					'0 least distance, 1 always on time, 2 batch linked tasks, 3 balance of distance and time. Give mode or costParams, not both',
				),
			costParams: z
				.strictObject({
					costPerOrder: z.number().min(0).optional(),
					costPerPickup: z.number().min(0).optional(),
					costPerDropoff: z.number().min(0).optional(),
					costPerUnitTime: z.number().min(0).optional(),
					costPerUnitDistance: z.number().min(0).optional(),
					costPerUnitLateTime: z.number().min(0).optional(),
					costPerOverorder: z.number().min(0).optional(),
					costPerUnitOvertime: z.number().min(0).optional(),
					costPerUnitOverdistance: z.number().min(0).optional(),
					overAdjacentDistanceCost: z.number().min(0).optional(),
					fixedCost: z.number().min(0).optional(),
					overorderStart: z.number().optional().describe('Above 0'),
					overtimeStart: z.number().optional().describe('Above 0'),
					overdistanceStart: z.number().optional().describe('Above 0'),
					overAdjacentDistanceStart: z.number().optional().describe('Above 0'),
				})
				.optional()
				.describe(
					'Own cost model instead of mode. Needs route optimization v3',
				),
			serviceTime: z.number().optional().describe('Minutes at each stop'),
			maxViolationTime: z
				.number()
				.optional()
				.describe('Minutes a task may be late'),
			maxTasksPerRoute: z.number().optional(),
			schedulingMethod: z
				.number()
				.int()
				.min(1)
				.max(2)
				.optional()
				.describe('1 for defaultSchedule, 2 for the schedules of the drivers'),
			defaultSchedule: z
				.array(slotInput)
				.optional()
				.describe('Working hours. Needed for schedulingMethod 1'),
			defaultScheduleTimestamps: z
				.array(z.array(z.number()).min(2).max(2))
				.optional()
				.describe(
					'Start and end of working hours. Used instead of defaultSchedule. Unix time in milliseconds.',
				),
			routeStart: z
				.string()
				.optional()
				.describe(
					'teams://DEFAULT for the hub of the team, workers://ROUTING_ADDRESS for the address of the driver, or hub:// and a hub id. Give routeStart, routeEnd or both',
				),
			routeEnd: z.string().optional().describe('Same values as routeStart'),
			jobType: z
				.enum(['DEFAULT', 'ON-DEMAND'])
				.optional()
				.describe('ON-DEMAND adds tasks to routes that have started'),
			optimizationType: z
				.enum(['VEHICLES'])
				.optional()
				.describe(
					'Plan for vehicle types instead of drivers. Needs optimizationByVehicle',
				),
			optimizationByVehicle: z
				.strictObject({
					team: z.string().nullable().optional().describe('Team id'),
					vehicleTypes: z
						.strictObject({
							walking: vehicleTypeInput.optional(),
							bicycle: vehicleTypeInput.optional(),
							motorcycle: vehicleTypeInput.optional(),
							car: vehicleTypeInput.optional(),
							truck: vehicleTypeInput.optional(),
						})
						.optional(),
				})
				.optional(),
			autoApplyAssignment: z
				.boolean()
				.optional()
				.describe(
					'Assign the tasks to the drivers as soon as the calculation ends, without optimizations.apply',
				),
			avoidTolls: z.boolean().optional(),
			allowMissingLinkedTasks: z
				.boolean()
				.optional()
				.describe(
					'Plan a pickup or dropoff even when the task it is linked to is missing here',
				),
			createEndRouteTask: z
				.boolean()
				.optional()
				.describe('Add an end task at the hub'),
			balanceRoutes: z
				.boolean()
				.optional()
				.describe('Give every driver a route of about the same time'),
			clusteringLevel: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
			minimizeCrossing: z
				.enum(['main_road', 'rivers'])
				.optional()
				.describe(
					'Cross these as little as possible. Needs route optimization v3',
				),
			maxDistance: z
				.number()
				.optional()
				.describe(
					'Longest route, in the distance unit of the organization. Needs route optimization v3',
				),
			maxDistanceBetweenStops: z
				.number()
				.optional()
				.describe(
					'Longest drive between two stops, in the distance unit of the organization. Needs route optimization v3',
				),
			maxDistanceBetweenStopTypes: z
				.enum(['PICKUP', 'DROPOFF', 'ALL'])
				.optional()
				.describe('Stops maxDistanceBetweenStops counts for'),
			boundaries: z
				.array(
					z.strictObject({
						name: z.string(),
						polygon: z
							.array(z.strictObject({ lat: z.number(), lon: z.number() }))
							.min(3),
					}),
				)
				.optional()
				.describe(
					'Leave out tasks outside these areas. Needs route optimization v3',
				),
			bypassManualAssignments: z
				.boolean()
				.optional()
				.describe(
					'Leave out tasks a dispatcher assigned by hand. Only for ON-DEMAND',
				),
			optimizationServiceArea: z
				.string()
				.optional()
				.describe('Service area id'),
			osaRouteZoneCount: z.number().optional(),
		})
		.refine(
			(value) => value.mode === undefined || !value.costParams,
			'Give mode or costParams, not both',
		),
	'optimizations.start': z.strictObject({ id: segment.describe('Id') }),
	'optimizations.getStatus': z.strictObject({ id: segment.describe('Id') }),
	'optimizations.abort': z.strictObject({ id: segment.describe('Id') }),
	'optimizations.apply': z.strictObject({ id: segment.describe('Id') }),
	'taskTemplates.list': z.strictObject({}),
	'taskTemplates.create': z.strictObject({
		name: z.string(),
		contextSaveConditions: z
			.array(templateConditionInput)
			.describe(
				'Which tasks the template is for: one condition on pickupTask, or an empty list for all',
			),
		fields: z.array(z.string()).describe('Keys of custom fields'),
	}),
	'taskTemplates.update': z.strictObject({
		id: segment.describe('Id'),
		name: z.string().optional(),
		contextSaveConditions: z
			.array(templateConditionInput)
			.optional()
			.describe(
				'Which tasks the template is for: one condition on pickupTask, or an empty list for all',
			),
		fields: z
			.array(z.string())
			.describe('All keys of custom fields. A key you leave out is removed'),
	}),
	'taskTemplates.delete': z.strictObject({ id: segment.describe('Id') }),
	'taskTemplates.listFields': z.strictObject({
		conditions: z
			.array(templateConditionInput)
			.describe(
				'Which tasks the template is for: one condition on pickupTask, or an empty list for all',
			),
	}),
};

export const onfleetEndpointOutputSchemas = {
	'auth.test': z.looseObject({ message: text }),
	'organization.get': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		image: text.nullish(),
		timezone: text.nullish(),
		country: text.nullish(),
		delegatees: z.array(text).nullish(),
	}),
	'organization.getConnected': z.looseObject({
		id: id,
		name: text.nullish(),
		email: text.nullish(),
		timezone: text.nullish(),
		country: text.nullish(),
	}),
	'admins.list': z.array(adminReplyReply),
	'admins.create': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		organization: text.nullish(),
		email: text.nullish(),
		type: text.nullish(),
		name: text.nullish(),
		isActive: flag.nullish(),
		isReadOnly: flag.nullish(),
		phone: text.nullish(),
		teams: z.array(text).nullish(),
		metadata: z.array(open).nullish(),
		isAccountOwner: flag.nullish(),
	}),
	'admins.update': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		organization: text.nullish(),
		email: text.nullish(),
		type: text.nullish(),
		name: text.nullish(),
		isActive: flag.nullish(),
		isReadOnly: flag.nullish(),
		phone: text.nullish(),
		teams: z.array(text).nullish(),
		metadata: z.array(open).nullish(),
		isAccountOwner: flag.nullish(),
	}),
	'admins.delete': z.null(),
	'admins.searchMetadata': z.array(adminReplyReply),
	'recipients.create': z.looseObject({
		id: id,
		organization: text.nullish(),
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		name: text.nullish(),
		phone: text.nullish(),
		notes: text.nullish(),
		skipSMSNotifications: flag.nullish(),
		metadata: z.array(open).nullish(),
	}),
	'recipients.get': z.looseObject({
		id: id,
		organization: text.nullish(),
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		name: text.nullish(),
		phone: text.nullish(),
		notes: text.nullish(),
		skipSMSNotifications: flag.nullish(),
		metadata: z.array(open).nullish(),
	}),
	'recipients.update': z.looseObject({
		id: id,
		organization: text.nullish(),
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		name: text.nullish(),
		phone: text.nullish(),
		notes: text.nullish(),
		skipSMSNotifications: flag.nullish(),
		metadata: z.array(open).nullish(),
	}),
	'recipients.findByName': z.looseObject({
		id: id,
		organization: text.nullish(),
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		name: text.nullish(),
		phone: text.nullish(),
		notes: text.nullish(),
		skipSMSNotifications: flag.nullish(),
		metadata: z.array(open).nullish(),
	}),
	'recipients.findByPhone': z.looseObject({
		id: id,
		organization: text.nullish(),
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		name: text.nullish(),
		phone: text.nullish(),
		notes: text.nullish(),
		skipSMSNotifications: flag.nullish(),
		metadata: z.array(open).nullish(),
	}),
	'recipients.searchMetadata': z.array(recipientReplyReply),
	'hubs.list': z.array(hubReplyReply),
	'hubs.create': z.looseObject({
		id: id,
		name: text.nullish(),
		location: z.array(count).nullish(),
		address: z
			.looseObject({
				number: text.nullish(),
				street: text.nullish(),
				city: text.nullish(),
				state: text.nullish(),
				country: text.nullish(),
				postalCode: text.nullish(),
				apartment: text.nullish(),
				county: text.nullish(),
				name: text.nullish(),
			})
			.nullish(),
		teams: z.array(text).nullish(),
		phone: text.nullish(),
	}),
	'hubs.update': z.looseObject({
		id: id,
		name: text.nullish(),
		location: z.array(count).nullish(),
		address: z
			.looseObject({
				number: text.nullish(),
				street: text.nullish(),
				city: text.nullish(),
				state: text.nullish(),
				country: text.nullish(),
				postalCode: text.nullish(),
				apartment: text.nullish(),
				county: text.nullish(),
				name: text.nullish(),
			})
			.nullish(),
		teams: z.array(text).nullish(),
		phone: text.nullish(),
	}),
	'workers.list': z.array(workerReplyReply),
	'workers.create': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		organization: text.nullish(),
		name: text.nullish(),
		displayName: text.nullish(),
		phone: text.nullish(),
		activeTask: text.nullish(),
		tasks: z.array(text).nullish(),
		onDuty: flag.nullish(),
		timeLastSeen: count.nullish(),
		capacity: count.nullish(),
		userData: z
			.looseObject({
				appVersion: text.nullish(),
				batteryLevel: count.nullish(),
				deviceDescription: text.nullish(),
				platform: text.nullish(),
			})
			.nullish(),
		accountStatus: text.nullish(),
		metadata: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					value: open.nullish(),
					visibility: z.array(text).nullish(),
				}),
			)
			.nullish(),
		imageUrl: open.nullish(),
		teams: z.array(text).nullish(),
		delayTime: count.nullish(),
		location: z.array(count).nullish(),
		vehicle: z
			.looseObject({
				id: id.nullish(),
				type: text.nullish(),
				description: text.nullish(),
				licensePlate: text.nullish(),
				color: text.nullish(),
				timeLastModified: count.nullish(),
				maxDistance: count.nullish(),
			})
			.nullish(),
		analytics: z
			.looseObject({
				events: z
					.array(
						z.looseObject({ action: text.nullish(), time: count.nullish() }),
					)
					.nullish(),
				distances: z
					.looseObject({ enroute: count.nullish(), idle: count.nullish() })
					.nullish(),
				times: z
					.looseObject({ enroute: count.nullish(), idle: count.nullish() })
					.nullish(),
				taskCounts: z
					.looseObject({ succeeded: count.nullish(), failed: count.nullish() })
					.nullish(),
			})
			.nullish(),
		isResponding: flag.nullish(),
	}),
	'workers.get': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		organization: text.nullish(),
		name: text.nullish(),
		displayName: text.nullish(),
		phone: text.nullish(),
		activeTask: text.nullish(),
		tasks: z.array(text).nullish(),
		onDuty: flag.nullish(),
		timeLastSeen: count.nullish(),
		capacity: count.nullish(),
		userData: z
			.looseObject({
				appVersion: text.nullish(),
				batteryLevel: count.nullish(),
				deviceDescription: text.nullish(),
				platform: text.nullish(),
			})
			.nullish(),
		accountStatus: text.nullish(),
		metadata: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					value: open.nullish(),
					visibility: z.array(text).nullish(),
				}),
			)
			.nullish(),
		imageUrl: open.nullish(),
		teams: z.array(text).nullish(),
		delayTime: count.nullish(),
		location: z.array(count).nullish(),
		vehicle: z
			.looseObject({
				id: id.nullish(),
				type: text.nullish(),
				description: text.nullish(),
				licensePlate: text.nullish(),
				color: text.nullish(),
				timeLastModified: count.nullish(),
				maxDistance: count.nullish(),
			})
			.nullish(),
		analytics: z
			.looseObject({
				events: z
					.array(
						z.looseObject({ action: text.nullish(), time: count.nullish() }),
					)
					.nullish(),
				distances: z
					.looseObject({ enroute: count.nullish(), idle: count.nullish() })
					.nullish(),
				times: z
					.looseObject({ enroute: count.nullish(), idle: count.nullish() })
					.nullish(),
				taskCounts: z
					.looseObject({ succeeded: count.nullish(), failed: count.nullish() })
					.nullish(),
			})
			.nullish(),
		isResponding: flag.nullish(),
	}),
	'workers.update': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		organization: text.nullish(),
		name: text.nullish(),
		displayName: text.nullish(),
		phone: text.nullish(),
		activeTask: text.nullish(),
		tasks: z.array(text).nullish(),
		onDuty: flag.nullish(),
		timeLastSeen: count.nullish(),
		capacity: count.nullish(),
		userData: z
			.looseObject({
				appVersion: text.nullish(),
				batteryLevel: count.nullish(),
				deviceDescription: text.nullish(),
				platform: text.nullish(),
			})
			.nullish(),
		accountStatus: text.nullish(),
		metadata: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					value: open.nullish(),
					visibility: z.array(text).nullish(),
				}),
			)
			.nullish(),
		imageUrl: open.nullish(),
		teams: z.array(text).nullish(),
		delayTime: count.nullish(),
		location: z.array(count).nullish(),
		vehicle: z
			.looseObject({
				id: id.nullish(),
				type: text.nullish(),
				description: text.nullish(),
				licensePlate: text.nullish(),
				color: text.nullish(),
				timeLastModified: count.nullish(),
				maxDistance: count.nullish(),
			})
			.nullish(),
		analytics: z
			.looseObject({
				events: z
					.array(
						z.looseObject({ action: text.nullish(), time: count.nullish() }),
					)
					.nullish(),
				distances: z
					.looseObject({ enroute: count.nullish(), idle: count.nullish() })
					.nullish(),
				times: z
					.looseObject({ enroute: count.nullish(), idle: count.nullish() })
					.nullish(),
				taskCounts: z
					.looseObject({ succeeded: count.nullish(), failed: count.nullish() })
					.nullish(),
			})
			.nullish(),
		isResponding: flag.nullish(),
	}),
	'workers.delete': z.null(),
	'workers.findNearby': z.looseObject({ workers: z.array(workerReplyReply) }),
	'workers.getSchedule': z.looseObject({
		entries: z.array(
			z.looseObject({
				date: text.nullish(),
				timezone: text.nullish(),
				shifts: z.array(z.array(count)).nullish(),
			}),
		),
	}),
	'workers.setSchedule': z.looseObject({
		entries: z.array(
			z.looseObject({
				date: text.nullish(),
				timezone: text.nullish(),
				shifts: z.array(z.array(count)).nullish(),
			}),
		),
	}),
	'workers.listTasks': z.looseObject({
		lastId: id.nullish(),
		tasks: z.array(taskReplyReply),
	}),
	'workers.searchMetadata': z.array(workerReplyReply),
	'workers.getManifest': z.looseObject({
		manifestDate: count.nullish(),
		departureTime: count.nullish(),
		driver: z
			.looseObject({ name: text.nullish(), phone: text.nullish() })
			.nullish(),
		vehicle: z
			.looseObject({
				type: text.nullish(),
				description: text.nullish(),
				licensePlate: text.nullish(),
				color: text.nullish(),
				timeLastModified: count.nullish(),
			})
			.nullish(),
		hubAddress: text.nullish(),
		tasks: z.array(taskReplyReply),
		lastId: id.nullish(),
	}),
	'teams.list': z.array(teamReplyReply),
	'teams.create': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		name: text.nullish(),
		workers: z.array(text).nullish(),
		managers: z.array(text).nullish(),
		hub: text.nullish(),
		tasks: z.array(text).nullish(),
		enableSelfAssignment: flag.nullish(),
		metadata: z
			.array(
				z.looseObject({
					type: text.nullish(),
					visibility: z.array(text).nullish(),
					value: open.nullish(),
					name: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'teams.get': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		name: text.nullish(),
		workers: z.array(text).nullish(),
		managers: z.array(text).nullish(),
		hub: text.nullish(),
		tasks: z.array(text).nullish(),
		enableSelfAssignment: flag.nullish(),
		metadata: z
			.array(
				z.looseObject({
					type: text.nullish(),
					visibility: z.array(text).nullish(),
					value: open.nullish(),
					name: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'teams.update': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		name: text.nullish(),
		workers: z.array(text).nullish(),
		managers: z.array(text).nullish(),
		hub: text.nullish(),
		tasks: z.array(text).nullish(),
		enableSelfAssignment: flag.nullish(),
		metadata: z
			.array(
				z.looseObject({
					type: text.nullish(),
					visibility: z.array(text).nullish(),
					value: open.nullish(),
					name: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'teams.delete': z.null(),
	'teams.listTasks': z.looseObject({
		lastId: id.nullish(),
		tasks: z.array(taskReplyReply),
	}),
	'teams.estimate': z.looseObject({
		workerId: id.nullish(),
		vehicle: text.nullish(),
		steps: z
			.array(
				z.looseObject({
					location: z.array(count).nullish(),
					travelTime: count.nullish(),
					distance: count.nullish(),
					serviceTime: count.nullish(),
					arrivalTime: count.nullish(),
					completionTime: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'teams.dispatch': z.looseObject({ dispatchId: id }),
	'teams.searchMetadata': z.array(teamReplyReply),
	'destinations.create': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		location: z.array(count).nullish(),
		address: z
			.looseObject({
				apartment: text.nullish(),
				state: text.nullish(),
				postalCode: text.nullish(),
				country: text.nullish(),
				city: text.nullish(),
				street: text.nullish(),
				number: text.nullish(),
			})
			.nullish(),
		notes: text.nullish(),
		metadata: z.array(open).nullish(),
		googlePlaceId: id.nullish(),
		warnings: z.array(text).nullish(),
	}),
	'destinations.get': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		location: z.array(count).nullish(),
		address: z
			.looseObject({
				apartment: text.nullish(),
				state: text.nullish(),
				postalCode: text.nullish(),
				country: text.nullish(),
				city: text.nullish(),
				street: text.nullish(),
				number: text.nullish(),
			})
			.nullish(),
		notes: text.nullish(),
		metadata: z.array(open).nullish(),
		googlePlaceId: id.nullish(),
		warnings: z.array(text).nullish(),
	}),
	'destinations.searchMetadata': z.array(destinationReplyReply),
	'tasks.create': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		organization: text.nullish(),
		shortId: id.nullish(),
		orderShortId: id.nullish(),
		trackingURL: text.nullish(),
		worker: text.nullish(),
		merchant: text.nullish(),
		executor: text.nullish(),
		creator: text.nullish(),
		dependencies: z.array(text).nullish(),
		state: count.nullish(),
		completeAfter: count.nullish(),
		completeBefore: count.nullish(),
		pickupTask: flag.nullish(),
		type: count.nullish(),
		notes: text.nullish(),
		completionDetails: z
			.looseObject({
				failureNotes: text.nullish(),
				successNotes: text.nullish(),
				failureReason: text.nullish(),
				events: z
					.array(
						z.looseObject({
							name: text.nullish(),
							time: count.nullish(),
							location: z.array(count).nullish(),
						}),
					)
					.nullish(),
				actions: z.array(open).nullish(),
				time: count.nullish(),
				signatureUploadId: id.nullish(),
				photoUploadId: id.nullish(),
				photoUploadIds: z.array(open).nullish(),
				firstLocation: z.array(count).nullish(),
				lastLocation: z.array(count).nullish(),
				unavailableAttachments: z.array(open).nullish(),
				notes: text.nullish(),
				success: flag.nullish(),
				distance: count.nullish(),
			})
			.nullish(),
		feedback: z.array(open).nullish(),
		metadata: z
			.array(
				z.looseObject({
					visibility: z.array(text).nullish(),
					name: text.nullish(),
					type: text.nullish(),
					subtype: text.nullish(),
					value: open.nullish(),
				}),
			)
			.nullish(),
		overrides: z
			.looseObject({
				recipientSkipSMSNotifications: open.nullish(),
				recipientNotes: open.nullish(),
				recipientName: text.nullish(),
				useMerchantForProxy: open.nullish(),
			})
			.nullish(),
		quantity: count.nullish(),
		additionalQuantities: z
			.looseObject({
				quantityA: count.nullish(),
				quantityB: count.nullish(),
				quantityC: count.nullish(),
			})
			.nullish(),
		serviceTime: count.nullish(),
		identity: z
			.looseObject({
				failedScanCount: count.nullish(),
				checksum: open.nullish(),
			})
			.nullish(),
		appearance: z.looseObject({ triangleColor: open.nullish() }).nullish(),
		scanOnlyRequiredBarcodes: flag.nullish(),
		customFieldGroup: open.nullish(),
		customRequirements: z
			.array(
				z.looseObject({
					key: text.nullish(),
					name: text.nullish(),
					description: text.nullish(),
					type: text.nullish(),
					asArray: flag.nullish(),
					contexts: z
						.array(
							z.looseObject({
								name: text.nullish(),
								isRequired: flag.nullish(),
								conditions: z
									.array(
										z.looseObject({
											fieldName: open.nullish(),
											comparison: open.nullish(),
											targetValue: open.nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
					visibility: z.array(text).nullish(),
					editability: z.array(text).nullish(),
					fieldRules: z
						.looseObject({ taskCompletionField: flag.nullish() })
						.nullish(),
					requiredOnSuccess: flag.nullish(),
				}),
			)
			.nullish(),
		customFields: z
			.array(
				z.looseObject({
					description: text.nullish(),
					asArray: flag.nullish(),
					visibility: z.array(text).nullish(),
					editability: z.array(text).nullish(),
					key: text.nullish(),
					name: text.nullish(),
					type: text.nullish(),
					contexts: z
						.array(
							z.looseObject({
								isRequired: flag.nullish(),
								conditions: z.array(open).nullish(),
								name: text.nullish(),
							}),
						)
						.nullish(),
					value: open.nullish(),
				}),
			)
			.nullish(),
		container: z
			.looseObject({
				type: text.nullish(),
				organization: text.nullish(),
				worker: text.nullish(),
				team: text.nullish(),
			})
			.nullish(),
		trackingViewed: flag.nullish(),
		packages: z
			.array(
				z.looseObject({
					organization: text.nullish(),
					pickupTask: text.nullish(),
					dropoffTask: text.nullish(),
					barcode: open.nullish(),
					pickupCompletionStatus: text.nullish(),
					createdAt: text.nullish(),
					updatedAt: text.nullish(),
					capturedBarcode: z
						.looseObject({
							symbology: text.nullish(),
							data: text.nullish(),
							location: z.array(count).nullish(),
							time: text.nullish(),
							deviceId: id.nullish(),
							platform: text.nullish(),
							wasRequested: flag.nullish(),
							id: id.nullish(),
						})
						.nullish(),
					id: id.nullish(),
				}),
			)
			.nullish(),
		delayTime: count.nullish(),
		estimatedCompletionTime: count.nullish(),
		estimatedArrivalTime: count.nullish(),
		eta: open.nullish(),
		recipients: z
			.array(
				z.looseObject({
					id: id.nullish(),
					organization: text.nullish(),
					timeCreated: count.nullish(),
					timeLastModified: count.nullish(),
					name: text.nullish(),
					phone: text.nullish(),
					notes: text.nullish(),
					skipSMSNotifications: flag.nullish(),
					metadata: z.array(open).nullish(),
				}),
			)
			.nullish(),
		order: z
			.looseObject({
				id: id.nullish(),
				shortId: id.nullish(),
				timeCreated: count.nullish(),
				timeLastModified: count.nullish(),
				source: text.nullish(),
				events: z.array(open).nullish(),
				pickupTask: text.nullish(),
				dropoffTask: text.nullish(),
				organization: text.nullish(),
				deliveryService: text.nullish(),
				orchestrationDetails: open.nullish(),
				price: count.nullish(),
				priceBreakdown: z
					.array(
						z.looseObject({
							name: text.nullish(),
							ratingType: text.nullish(),
							isBaseRate: flag.nullish(),
							cost: count.nullish(),
							id: id.nullish(),
						}),
					)
					.nullish(),
				currency: text.nullish(),
				deliveryServiceInvoice: open.nullish(),
				status: text.nullish(),
			})
			.nullish(),
		destination: open.nullish(),
		barcodes: z
			.looseObject({
				required: z
					.array(
						z.looseObject({
							data: text.nullish(),
							blockCompletion: flag.nullish(),
							id: id.nullish(),
							noBarcode: flag.nullish(),
							dropoffTask: text.nullish(),
							pickupCompletionStatus: text.nullish(),
						}),
					)
					.nullish(),
				captured: z
					.array(
						z.looseObject({
							id: id.nullish(),
							symbology: text.nullish(),
							data: text.nullish(),
							wasRequested: flag.nullish(),
							time: count.nullish(),
							location: z.array(count).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		routePlan: text.nullish(),
		assignmentHistory: z
			.array(
				z.looseObject({
					actionContext: z
						.looseObject({ type: text.nullish(), id: id.nullish() })
						.nullish(),
					containerDescription: z
						.looseObject({
							type: text.nullish(),
							organization: text.nullish(),
							worker: text.nullish(),
						})
						.nullish(),
					time: count.nullish(),
				}),
			)
			.nullish(),
		didAutoAssign: flag.nullish(),
		sourceTaskId: id.nullish(),
		priority: open.nullish(),
		group: open.nullish(),
		bulkTasks: z.array(open).nullish(),
		requirements: z
			.looseObject({
				signature: flag.nullish(),
				notes: flag.nullish(),
				photo: flag.nullish(),
				minimumAge: count.nullish(),
			})
			.nullish(),
		isActive: flag.nullish(),
		commConfig: z.looseObject({ doProxy: flag.nullish() }).nullish(),
		computed: z
			.looseObject({
				arrival: z.looseObject({ location: z.array(open).nullish() }).nullish(),
				departure: z
					.looseObject({ location: z.array(open).nullish() })
					.nullish(),
				firstLocation: z.array(open).nullish(),
				lastLocation: z.array(open).nullish(),
			})
			.nullish(),
		lastModifiedBy: text.nullish(),
		isFulfilled: flag.nullish(),
		attachments: z.array(open).nullish(),
		recipientFirstViewedTime: open.nullish(),
		recipientFeedbackTime: open.nullish(),
		startTime: open.nullish(),
		completionPreference: count.nullish(),
		optimizationId: open.nullish(),
		isSelfAssigned: flag.nullish(),
		isSelfAssignable: flag.nullish(),
		weight: z
			.looseObject({ value: open.nullish(), units: text.nullish() })
			.nullish(),
		pinVerification: open.nullish(),
	}),
	'tasks.deleteMany': z.looseObject({
		status: text.nullish(),
		totalTasksRemoved: count.nullish(),
		totalTasksAlreadyRemoved: count.nullish(),
	}),
	'tasks.list': z.looseObject({
		lastId: id.nullish(),
		tasks: z.array(taskReplyReply),
	}),
	'tasks.get': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		organization: text.nullish(),
		shortId: id.nullish(),
		orderShortId: id.nullish(),
		trackingURL: text.nullish(),
		worker: text.nullish(),
		merchant: text.nullish(),
		executor: text.nullish(),
		creator: text.nullish(),
		dependencies: z.array(text).nullish(),
		state: count.nullish(),
		completeAfter: count.nullish(),
		completeBefore: count.nullish(),
		pickupTask: flag.nullish(),
		type: count.nullish(),
		notes: text.nullish(),
		completionDetails: z
			.looseObject({
				failureNotes: text.nullish(),
				successNotes: text.nullish(),
				failureReason: text.nullish(),
				events: z
					.array(
						z.looseObject({
							name: text.nullish(),
							time: count.nullish(),
							location: z.array(count).nullish(),
						}),
					)
					.nullish(),
				actions: z.array(open).nullish(),
				time: count.nullish(),
				signatureUploadId: id.nullish(),
				photoUploadId: id.nullish(),
				photoUploadIds: z.array(open).nullish(),
				firstLocation: z.array(count).nullish(),
				lastLocation: z.array(count).nullish(),
				unavailableAttachments: z.array(open).nullish(),
				notes: text.nullish(),
				success: flag.nullish(),
				distance: count.nullish(),
			})
			.nullish(),
		feedback: z.array(open).nullish(),
		metadata: z
			.array(
				z.looseObject({
					visibility: z.array(text).nullish(),
					name: text.nullish(),
					type: text.nullish(),
					subtype: text.nullish(),
					value: open.nullish(),
				}),
			)
			.nullish(),
		overrides: z
			.looseObject({
				recipientSkipSMSNotifications: open.nullish(),
				recipientNotes: open.nullish(),
				recipientName: text.nullish(),
				useMerchantForProxy: open.nullish(),
			})
			.nullish(),
		quantity: count.nullish(),
		additionalQuantities: z
			.looseObject({
				quantityA: count.nullish(),
				quantityB: count.nullish(),
				quantityC: count.nullish(),
			})
			.nullish(),
		serviceTime: count.nullish(),
		identity: z
			.looseObject({
				failedScanCount: count.nullish(),
				checksum: open.nullish(),
			})
			.nullish(),
		appearance: z.looseObject({ triangleColor: open.nullish() }).nullish(),
		scanOnlyRequiredBarcodes: flag.nullish(),
		customFieldGroup: open.nullish(),
		customRequirements: z
			.array(
				z.looseObject({
					key: text.nullish(),
					name: text.nullish(),
					description: text.nullish(),
					type: text.nullish(),
					asArray: flag.nullish(),
					contexts: z
						.array(
							z.looseObject({
								name: text.nullish(),
								isRequired: flag.nullish(),
								conditions: z
									.array(
										z.looseObject({
											fieldName: open.nullish(),
											comparison: open.nullish(),
											targetValue: open.nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
					visibility: z.array(text).nullish(),
					editability: z.array(text).nullish(),
					fieldRules: z
						.looseObject({ taskCompletionField: flag.nullish() })
						.nullish(),
					requiredOnSuccess: flag.nullish(),
				}),
			)
			.nullish(),
		customFields: z
			.array(
				z.looseObject({
					description: text.nullish(),
					asArray: flag.nullish(),
					visibility: z.array(text).nullish(),
					editability: z.array(text).nullish(),
					key: text.nullish(),
					name: text.nullish(),
					type: text.nullish(),
					contexts: z
						.array(
							z.looseObject({
								isRequired: flag.nullish(),
								conditions: z.array(open).nullish(),
								name: text.nullish(),
							}),
						)
						.nullish(),
					value: open.nullish(),
				}),
			)
			.nullish(),
		container: z
			.looseObject({
				type: text.nullish(),
				organization: text.nullish(),
				worker: text.nullish(),
				team: text.nullish(),
			})
			.nullish(),
		trackingViewed: flag.nullish(),
		packages: z
			.array(
				z.looseObject({
					organization: text.nullish(),
					pickupTask: text.nullish(),
					dropoffTask: text.nullish(),
					barcode: open.nullish(),
					pickupCompletionStatus: text.nullish(),
					createdAt: text.nullish(),
					updatedAt: text.nullish(),
					capturedBarcode: z
						.looseObject({
							symbology: text.nullish(),
							data: text.nullish(),
							location: z.array(count).nullish(),
							time: text.nullish(),
							deviceId: id.nullish(),
							platform: text.nullish(),
							wasRequested: flag.nullish(),
							id: id.nullish(),
						})
						.nullish(),
					id: id.nullish(),
				}),
			)
			.nullish(),
		delayTime: count.nullish(),
		estimatedCompletionTime: count.nullish(),
		estimatedArrivalTime: count.nullish(),
		eta: open.nullish(),
		recipients: z
			.array(
				z.looseObject({
					id: id.nullish(),
					organization: text.nullish(),
					timeCreated: count.nullish(),
					timeLastModified: count.nullish(),
					name: text.nullish(),
					phone: text.nullish(),
					notes: text.nullish(),
					skipSMSNotifications: flag.nullish(),
					metadata: z.array(open).nullish(),
				}),
			)
			.nullish(),
		order: z
			.looseObject({
				id: id.nullish(),
				shortId: id.nullish(),
				timeCreated: count.nullish(),
				timeLastModified: count.nullish(),
				source: text.nullish(),
				events: z.array(open).nullish(),
				pickupTask: text.nullish(),
				dropoffTask: text.nullish(),
				organization: text.nullish(),
				deliveryService: text.nullish(),
				orchestrationDetails: open.nullish(),
				price: count.nullish(),
				priceBreakdown: z
					.array(
						z.looseObject({
							name: text.nullish(),
							ratingType: text.nullish(),
							isBaseRate: flag.nullish(),
							cost: count.nullish(),
							id: id.nullish(),
						}),
					)
					.nullish(),
				currency: text.nullish(),
				deliveryServiceInvoice: open.nullish(),
				status: text.nullish(),
			})
			.nullish(),
		destination: open.nullish(),
		barcodes: z
			.looseObject({
				required: z
					.array(
						z.looseObject({
							data: text.nullish(),
							blockCompletion: flag.nullish(),
							id: id.nullish(),
							noBarcode: flag.nullish(),
							dropoffTask: text.nullish(),
							pickupCompletionStatus: text.nullish(),
						}),
					)
					.nullish(),
				captured: z
					.array(
						z.looseObject({
							id: id.nullish(),
							symbology: text.nullish(),
							data: text.nullish(),
							wasRequested: flag.nullish(),
							time: count.nullish(),
							location: z.array(count).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		routePlan: text.nullish(),
		assignmentHistory: z
			.array(
				z.looseObject({
					actionContext: z
						.looseObject({ type: text.nullish(), id: id.nullish() })
						.nullish(),
					containerDescription: z
						.looseObject({
							type: text.nullish(),
							organization: text.nullish(),
							worker: text.nullish(),
						})
						.nullish(),
					time: count.nullish(),
				}),
			)
			.nullish(),
		didAutoAssign: flag.nullish(),
		sourceTaskId: id.nullish(),
		priority: open.nullish(),
		group: open.nullish(),
		bulkTasks: z.array(open).nullish(),
		requirements: z
			.looseObject({
				signature: flag.nullish(),
				notes: flag.nullish(),
				photo: flag.nullish(),
				minimumAge: count.nullish(),
			})
			.nullish(),
		isActive: flag.nullish(),
		commConfig: z.looseObject({ doProxy: flag.nullish() }).nullish(),
		computed: z
			.looseObject({
				arrival: z.looseObject({ location: z.array(open).nullish() }).nullish(),
				departure: z
					.looseObject({ location: z.array(open).nullish() })
					.nullish(),
				firstLocation: z.array(open).nullish(),
				lastLocation: z.array(open).nullish(),
			})
			.nullish(),
		lastModifiedBy: text.nullish(),
		isFulfilled: flag.nullish(),
		attachments: z.array(open).nullish(),
		recipientFirstViewedTime: open.nullish(),
		recipientFeedbackTime: open.nullish(),
		startTime: open.nullish(),
		completionPreference: count.nullish(),
		optimizationId: open.nullish(),
		isSelfAssigned: flag.nullish(),
		isSelfAssignable: flag.nullish(),
		weight: z
			.looseObject({ value: open.nullish(), units: text.nullish() })
			.nullish(),
		pinVerification: open.nullish(),
	}),
	'tasks.update': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		organization: text.nullish(),
		shortId: id.nullish(),
		orderShortId: id.nullish(),
		trackingURL: text.nullish(),
		worker: text.nullish(),
		merchant: text.nullish(),
		executor: text.nullish(),
		creator: text.nullish(),
		dependencies: z.array(text).nullish(),
		state: count.nullish(),
		completeAfter: count.nullish(),
		completeBefore: count.nullish(),
		pickupTask: flag.nullish(),
		type: count.nullish(),
		notes: text.nullish(),
		completionDetails: z
			.looseObject({
				failureNotes: text.nullish(),
				successNotes: text.nullish(),
				failureReason: text.nullish(),
				events: z
					.array(
						z.looseObject({
							name: text.nullish(),
							time: count.nullish(),
							location: z.array(count).nullish(),
						}),
					)
					.nullish(),
				actions: z.array(open).nullish(),
				time: count.nullish(),
				signatureUploadId: id.nullish(),
				photoUploadId: id.nullish(),
				photoUploadIds: z.array(open).nullish(),
				firstLocation: z.array(count).nullish(),
				lastLocation: z.array(count).nullish(),
				unavailableAttachments: z.array(open).nullish(),
				notes: text.nullish(),
				success: flag.nullish(),
				distance: count.nullish(),
			})
			.nullish(),
		feedback: z.array(open).nullish(),
		metadata: z
			.array(
				z.looseObject({
					visibility: z.array(text).nullish(),
					name: text.nullish(),
					type: text.nullish(),
					subtype: text.nullish(),
					value: open.nullish(),
				}),
			)
			.nullish(),
		overrides: z
			.looseObject({
				recipientSkipSMSNotifications: open.nullish(),
				recipientNotes: open.nullish(),
				recipientName: text.nullish(),
				useMerchantForProxy: open.nullish(),
			})
			.nullish(),
		quantity: count.nullish(),
		additionalQuantities: z
			.looseObject({
				quantityA: count.nullish(),
				quantityB: count.nullish(),
				quantityC: count.nullish(),
			})
			.nullish(),
		serviceTime: count.nullish(),
		identity: z
			.looseObject({
				failedScanCount: count.nullish(),
				checksum: open.nullish(),
			})
			.nullish(),
		appearance: z.looseObject({ triangleColor: open.nullish() }).nullish(),
		scanOnlyRequiredBarcodes: flag.nullish(),
		customFieldGroup: open.nullish(),
		customRequirements: z
			.array(
				z.looseObject({
					key: text.nullish(),
					name: text.nullish(),
					description: text.nullish(),
					type: text.nullish(),
					asArray: flag.nullish(),
					contexts: z
						.array(
							z.looseObject({
								name: text.nullish(),
								isRequired: flag.nullish(),
								conditions: z
									.array(
										z.looseObject({
											fieldName: open.nullish(),
											comparison: open.nullish(),
											targetValue: open.nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
					visibility: z.array(text).nullish(),
					editability: z.array(text).nullish(),
					fieldRules: z
						.looseObject({ taskCompletionField: flag.nullish() })
						.nullish(),
					requiredOnSuccess: flag.nullish(),
				}),
			)
			.nullish(),
		customFields: z
			.array(
				z.looseObject({
					description: text.nullish(),
					asArray: flag.nullish(),
					visibility: z.array(text).nullish(),
					editability: z.array(text).nullish(),
					key: text.nullish(),
					name: text.nullish(),
					type: text.nullish(),
					contexts: z
						.array(
							z.looseObject({
								isRequired: flag.nullish(),
								conditions: z.array(open).nullish(),
								name: text.nullish(),
							}),
						)
						.nullish(),
					value: open.nullish(),
				}),
			)
			.nullish(),
		container: z
			.looseObject({
				type: text.nullish(),
				organization: text.nullish(),
				worker: text.nullish(),
				team: text.nullish(),
			})
			.nullish(),
		trackingViewed: flag.nullish(),
		packages: z
			.array(
				z.looseObject({
					organization: text.nullish(),
					pickupTask: text.nullish(),
					dropoffTask: text.nullish(),
					barcode: open.nullish(),
					pickupCompletionStatus: text.nullish(),
					createdAt: text.nullish(),
					updatedAt: text.nullish(),
					capturedBarcode: z
						.looseObject({
							symbology: text.nullish(),
							data: text.nullish(),
							location: z.array(count).nullish(),
							time: text.nullish(),
							deviceId: id.nullish(),
							platform: text.nullish(),
							wasRequested: flag.nullish(),
							id: id.nullish(),
						})
						.nullish(),
					id: id.nullish(),
				}),
			)
			.nullish(),
		delayTime: count.nullish(),
		estimatedCompletionTime: count.nullish(),
		estimatedArrivalTime: count.nullish(),
		eta: open.nullish(),
		recipients: z
			.array(
				z.looseObject({
					id: id.nullish(),
					organization: text.nullish(),
					timeCreated: count.nullish(),
					timeLastModified: count.nullish(),
					name: text.nullish(),
					phone: text.nullish(),
					notes: text.nullish(),
					skipSMSNotifications: flag.nullish(),
					metadata: z.array(open).nullish(),
				}),
			)
			.nullish(),
		order: z
			.looseObject({
				id: id.nullish(),
				shortId: id.nullish(),
				timeCreated: count.nullish(),
				timeLastModified: count.nullish(),
				source: text.nullish(),
				events: z.array(open).nullish(),
				pickupTask: text.nullish(),
				dropoffTask: text.nullish(),
				organization: text.nullish(),
				deliveryService: text.nullish(),
				orchestrationDetails: open.nullish(),
				price: count.nullish(),
				priceBreakdown: z
					.array(
						z.looseObject({
							name: text.nullish(),
							ratingType: text.nullish(),
							isBaseRate: flag.nullish(),
							cost: count.nullish(),
							id: id.nullish(),
						}),
					)
					.nullish(),
				currency: text.nullish(),
				deliveryServiceInvoice: open.nullish(),
				status: text.nullish(),
			})
			.nullish(),
		destination: open.nullish(),
		barcodes: z
			.looseObject({
				required: z
					.array(
						z.looseObject({
							data: text.nullish(),
							blockCompletion: flag.nullish(),
							id: id.nullish(),
							noBarcode: flag.nullish(),
							dropoffTask: text.nullish(),
							pickupCompletionStatus: text.nullish(),
						}),
					)
					.nullish(),
				captured: z
					.array(
						z.looseObject({
							id: id.nullish(),
							symbology: text.nullish(),
							data: text.nullish(),
							wasRequested: flag.nullish(),
							time: count.nullish(),
							location: z.array(count).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		routePlan: text.nullish(),
		assignmentHistory: z
			.array(
				z.looseObject({
					actionContext: z
						.looseObject({ type: text.nullish(), id: id.nullish() })
						.nullish(),
					containerDescription: z
						.looseObject({
							type: text.nullish(),
							organization: text.nullish(),
							worker: text.nullish(),
						})
						.nullish(),
					time: count.nullish(),
				}),
			)
			.nullish(),
		didAutoAssign: flag.nullish(),
		sourceTaskId: id.nullish(),
		priority: open.nullish(),
		group: open.nullish(),
		bulkTasks: z.array(open).nullish(),
		requirements: z
			.looseObject({
				signature: flag.nullish(),
				notes: flag.nullish(),
				photo: flag.nullish(),
				minimumAge: count.nullish(),
			})
			.nullish(),
		isActive: flag.nullish(),
		commConfig: z.looseObject({ doProxy: flag.nullish() }).nullish(),
		computed: z
			.looseObject({
				arrival: z.looseObject({ location: z.array(open).nullish() }).nullish(),
				departure: z
					.looseObject({ location: z.array(open).nullish() })
					.nullish(),
				firstLocation: z.array(open).nullish(),
				lastLocation: z.array(open).nullish(),
			})
			.nullish(),
		lastModifiedBy: text.nullish(),
		isFulfilled: flag.nullish(),
		attachments: z.array(open).nullish(),
		recipientFirstViewedTime: open.nullish(),
		recipientFeedbackTime: open.nullish(),
		startTime: open.nullish(),
		completionPreference: count.nullish(),
		optimizationId: open.nullish(),
		isSelfAssigned: flag.nullish(),
		isSelfAssignable: flag.nullish(),
		weight: z
			.looseObject({ value: open.nullish(), units: text.nullish() })
			.nullish(),
		pinVerification: open.nullish(),
	}),
	'tasks.delete': z.null(),
	'tasks.getByShortId': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		organization: text.nullish(),
		shortId: id.nullish(),
		orderShortId: id.nullish(),
		trackingURL: text.nullish(),
		worker: text.nullish(),
		merchant: text.nullish(),
		executor: text.nullish(),
		creator: text.nullish(),
		dependencies: z.array(text).nullish(),
		state: count.nullish(),
		completeAfter: count.nullish(),
		completeBefore: count.nullish(),
		pickupTask: flag.nullish(),
		type: count.nullish(),
		notes: text.nullish(),
		completionDetails: z
			.looseObject({
				failureNotes: text.nullish(),
				successNotes: text.nullish(),
				failureReason: text.nullish(),
				events: z
					.array(
						z.looseObject({
							name: text.nullish(),
							time: count.nullish(),
							location: z.array(count).nullish(),
						}),
					)
					.nullish(),
				actions: z.array(open).nullish(),
				time: count.nullish(),
				signatureUploadId: id.nullish(),
				photoUploadId: id.nullish(),
				photoUploadIds: z.array(open).nullish(),
				firstLocation: z.array(count).nullish(),
				lastLocation: z.array(count).nullish(),
				unavailableAttachments: z.array(open).nullish(),
				notes: text.nullish(),
				success: flag.nullish(),
				distance: count.nullish(),
			})
			.nullish(),
		feedback: z.array(open).nullish(),
		metadata: z
			.array(
				z.looseObject({
					visibility: z.array(text).nullish(),
					name: text.nullish(),
					type: text.nullish(),
					subtype: text.nullish(),
					value: open.nullish(),
				}),
			)
			.nullish(),
		overrides: z
			.looseObject({
				recipientSkipSMSNotifications: open.nullish(),
				recipientNotes: open.nullish(),
				recipientName: text.nullish(),
				useMerchantForProxy: open.nullish(),
			})
			.nullish(),
		quantity: count.nullish(),
		additionalQuantities: z
			.looseObject({
				quantityA: count.nullish(),
				quantityB: count.nullish(),
				quantityC: count.nullish(),
			})
			.nullish(),
		serviceTime: count.nullish(),
		identity: z
			.looseObject({
				failedScanCount: count.nullish(),
				checksum: open.nullish(),
			})
			.nullish(),
		appearance: z.looseObject({ triangleColor: open.nullish() }).nullish(),
		scanOnlyRequiredBarcodes: flag.nullish(),
		customFieldGroup: open.nullish(),
		customRequirements: z
			.array(
				z.looseObject({
					key: text.nullish(),
					name: text.nullish(),
					description: text.nullish(),
					type: text.nullish(),
					asArray: flag.nullish(),
					contexts: z
						.array(
							z.looseObject({
								name: text.nullish(),
								isRequired: flag.nullish(),
								conditions: z
									.array(
										z.looseObject({
											fieldName: open.nullish(),
											comparison: open.nullish(),
											targetValue: open.nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
					visibility: z.array(text).nullish(),
					editability: z.array(text).nullish(),
					fieldRules: z
						.looseObject({ taskCompletionField: flag.nullish() })
						.nullish(),
					requiredOnSuccess: flag.nullish(),
				}),
			)
			.nullish(),
		customFields: z
			.array(
				z.looseObject({
					description: text.nullish(),
					asArray: flag.nullish(),
					visibility: z.array(text).nullish(),
					editability: z.array(text).nullish(),
					key: text.nullish(),
					name: text.nullish(),
					type: text.nullish(),
					contexts: z
						.array(
							z.looseObject({
								isRequired: flag.nullish(),
								conditions: z.array(open).nullish(),
								name: text.nullish(),
							}),
						)
						.nullish(),
					value: open.nullish(),
				}),
			)
			.nullish(),
		container: z
			.looseObject({
				type: text.nullish(),
				organization: text.nullish(),
				worker: text.nullish(),
				team: text.nullish(),
			})
			.nullish(),
		trackingViewed: flag.nullish(),
		packages: z
			.array(
				z.looseObject({
					organization: text.nullish(),
					pickupTask: text.nullish(),
					dropoffTask: text.nullish(),
					barcode: open.nullish(),
					pickupCompletionStatus: text.nullish(),
					createdAt: text.nullish(),
					updatedAt: text.nullish(),
					capturedBarcode: z
						.looseObject({
							symbology: text.nullish(),
							data: text.nullish(),
							location: z.array(count).nullish(),
							time: text.nullish(),
							deviceId: id.nullish(),
							platform: text.nullish(),
							wasRequested: flag.nullish(),
							id: id.nullish(),
						})
						.nullish(),
					id: id.nullish(),
				}),
			)
			.nullish(),
		delayTime: count.nullish(),
		estimatedCompletionTime: count.nullish(),
		estimatedArrivalTime: count.nullish(),
		eta: open.nullish(),
		recipients: z
			.array(
				z.looseObject({
					id: id.nullish(),
					organization: text.nullish(),
					timeCreated: count.nullish(),
					timeLastModified: count.nullish(),
					name: text.nullish(),
					phone: text.nullish(),
					notes: text.nullish(),
					skipSMSNotifications: flag.nullish(),
					metadata: z.array(open).nullish(),
				}),
			)
			.nullish(),
		order: z
			.looseObject({
				id: id.nullish(),
				shortId: id.nullish(),
				timeCreated: count.nullish(),
				timeLastModified: count.nullish(),
				source: text.nullish(),
				events: z.array(open).nullish(),
				pickupTask: text.nullish(),
				dropoffTask: text.nullish(),
				organization: text.nullish(),
				deliveryService: text.nullish(),
				orchestrationDetails: open.nullish(),
				price: count.nullish(),
				priceBreakdown: z
					.array(
						z.looseObject({
							name: text.nullish(),
							ratingType: text.nullish(),
							isBaseRate: flag.nullish(),
							cost: count.nullish(),
							id: id.nullish(),
						}),
					)
					.nullish(),
				currency: text.nullish(),
				deliveryServiceInvoice: open.nullish(),
				status: text.nullish(),
			})
			.nullish(),
		destination: open.nullish(),
		barcodes: z
			.looseObject({
				required: z
					.array(
						z.looseObject({
							data: text.nullish(),
							blockCompletion: flag.nullish(),
							id: id.nullish(),
							noBarcode: flag.nullish(),
							dropoffTask: text.nullish(),
							pickupCompletionStatus: text.nullish(),
						}),
					)
					.nullish(),
				captured: z
					.array(
						z.looseObject({
							id: id.nullish(),
							symbology: text.nullish(),
							data: text.nullish(),
							wasRequested: flag.nullish(),
							time: count.nullish(),
							location: z.array(count).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		routePlan: text.nullish(),
		assignmentHistory: z
			.array(
				z.looseObject({
					actionContext: z
						.looseObject({ type: text.nullish(), id: id.nullish() })
						.nullish(),
					containerDescription: z
						.looseObject({
							type: text.nullish(),
							organization: text.nullish(),
							worker: text.nullish(),
						})
						.nullish(),
					time: count.nullish(),
				}),
			)
			.nullish(),
		didAutoAssign: flag.nullish(),
		sourceTaskId: id.nullish(),
		priority: open.nullish(),
		group: open.nullish(),
		bulkTasks: z.array(open).nullish(),
		requirements: z
			.looseObject({
				signature: flag.nullish(),
				notes: flag.nullish(),
				photo: flag.nullish(),
				minimumAge: count.nullish(),
			})
			.nullish(),
		isActive: flag.nullish(),
		commConfig: z.looseObject({ doProxy: flag.nullish() }).nullish(),
		computed: z
			.looseObject({
				arrival: z.looseObject({ location: z.array(open).nullish() }).nullish(),
				departure: z
					.looseObject({ location: z.array(open).nullish() })
					.nullish(),
				firstLocation: z.array(open).nullish(),
				lastLocation: z.array(open).nullish(),
			})
			.nullish(),
		lastModifiedBy: text.nullish(),
		isFulfilled: flag.nullish(),
		attachments: z.array(open).nullish(),
		recipientFirstViewedTime: open.nullish(),
		recipientFeedbackTime: open.nullish(),
		startTime: open.nullish(),
		completionPreference: count.nullish(),
		optimizationId: open.nullish(),
		isSelfAssigned: flag.nullish(),
		isSelfAssignable: flag.nullish(),
		weight: z
			.looseObject({ value: open.nullish(), units: text.nullish() })
			.nullish(),
		pinVerification: open.nullish(),
	}),
	'tasks.clone': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		organization: text.nullish(),
		shortId: id.nullish(),
		orderShortId: id.nullish(),
		trackingURL: text.nullish(),
		worker: text.nullish(),
		merchant: text.nullish(),
		executor: text.nullish(),
		creator: text.nullish(),
		dependencies: z.array(text).nullish(),
		state: count.nullish(),
		completeAfter: count.nullish(),
		completeBefore: count.nullish(),
		pickupTask: flag.nullish(),
		type: count.nullish(),
		notes: text.nullish(),
		completionDetails: z
			.looseObject({
				failureNotes: text.nullish(),
				successNotes: text.nullish(),
				failureReason: text.nullish(),
				events: z
					.array(
						z.looseObject({
							name: text.nullish(),
							time: count.nullish(),
							location: z.array(count).nullish(),
						}),
					)
					.nullish(),
				actions: z.array(open).nullish(),
				time: count.nullish(),
				signatureUploadId: id.nullish(),
				photoUploadId: id.nullish(),
				photoUploadIds: z.array(open).nullish(),
				firstLocation: z.array(count).nullish(),
				lastLocation: z.array(count).nullish(),
				unavailableAttachments: z.array(open).nullish(),
				notes: text.nullish(),
				success: flag.nullish(),
				distance: count.nullish(),
			})
			.nullish(),
		feedback: z.array(open).nullish(),
		metadata: z
			.array(
				z.looseObject({
					visibility: z.array(text).nullish(),
					name: text.nullish(),
					type: text.nullish(),
					subtype: text.nullish(),
					value: open.nullish(),
				}),
			)
			.nullish(),
		overrides: z
			.looseObject({
				recipientSkipSMSNotifications: open.nullish(),
				recipientNotes: open.nullish(),
				recipientName: text.nullish(),
				useMerchantForProxy: open.nullish(),
			})
			.nullish(),
		quantity: count.nullish(),
		additionalQuantities: z
			.looseObject({
				quantityA: count.nullish(),
				quantityB: count.nullish(),
				quantityC: count.nullish(),
			})
			.nullish(),
		serviceTime: count.nullish(),
		identity: z
			.looseObject({
				failedScanCount: count.nullish(),
				checksum: open.nullish(),
			})
			.nullish(),
		appearance: z.looseObject({ triangleColor: open.nullish() }).nullish(),
		scanOnlyRequiredBarcodes: flag.nullish(),
		customFieldGroup: open.nullish(),
		customRequirements: z
			.array(
				z.looseObject({
					key: text.nullish(),
					name: text.nullish(),
					description: text.nullish(),
					type: text.nullish(),
					asArray: flag.nullish(),
					contexts: z
						.array(
							z.looseObject({
								name: text.nullish(),
								isRequired: flag.nullish(),
								conditions: z
									.array(
										z.looseObject({
											fieldName: open.nullish(),
											comparison: open.nullish(),
											targetValue: open.nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
					visibility: z.array(text).nullish(),
					editability: z.array(text).nullish(),
					fieldRules: z
						.looseObject({ taskCompletionField: flag.nullish() })
						.nullish(),
					requiredOnSuccess: flag.nullish(),
				}),
			)
			.nullish(),
		customFields: z
			.array(
				z.looseObject({
					description: text.nullish(),
					asArray: flag.nullish(),
					visibility: z.array(text).nullish(),
					editability: z.array(text).nullish(),
					key: text.nullish(),
					name: text.nullish(),
					type: text.nullish(),
					contexts: z
						.array(
							z.looseObject({
								isRequired: flag.nullish(),
								conditions: z.array(open).nullish(),
								name: text.nullish(),
							}),
						)
						.nullish(),
					value: open.nullish(),
				}),
			)
			.nullish(),
		container: z
			.looseObject({
				type: text.nullish(),
				organization: text.nullish(),
				worker: text.nullish(),
				team: text.nullish(),
			})
			.nullish(),
		trackingViewed: flag.nullish(),
		packages: z
			.array(
				z.looseObject({
					organization: text.nullish(),
					pickupTask: text.nullish(),
					dropoffTask: text.nullish(),
					barcode: open.nullish(),
					pickupCompletionStatus: text.nullish(),
					createdAt: text.nullish(),
					updatedAt: text.nullish(),
					capturedBarcode: z
						.looseObject({
							symbology: text.nullish(),
							data: text.nullish(),
							location: z.array(count).nullish(),
							time: text.nullish(),
							deviceId: id.nullish(),
							platform: text.nullish(),
							wasRequested: flag.nullish(),
							id: id.nullish(),
						})
						.nullish(),
					id: id.nullish(),
				}),
			)
			.nullish(),
		delayTime: count.nullish(),
		estimatedCompletionTime: count.nullish(),
		estimatedArrivalTime: count.nullish(),
		eta: open.nullish(),
		recipients: z
			.array(
				z.looseObject({
					id: id.nullish(),
					organization: text.nullish(),
					timeCreated: count.nullish(),
					timeLastModified: count.nullish(),
					name: text.nullish(),
					phone: text.nullish(),
					notes: text.nullish(),
					skipSMSNotifications: flag.nullish(),
					metadata: z.array(open).nullish(),
				}),
			)
			.nullish(),
		order: z
			.looseObject({
				id: id.nullish(),
				shortId: id.nullish(),
				timeCreated: count.nullish(),
				timeLastModified: count.nullish(),
				source: text.nullish(),
				events: z.array(open).nullish(),
				pickupTask: text.nullish(),
				dropoffTask: text.nullish(),
				organization: text.nullish(),
				deliveryService: text.nullish(),
				orchestrationDetails: open.nullish(),
				price: count.nullish(),
				priceBreakdown: z
					.array(
						z.looseObject({
							name: text.nullish(),
							ratingType: text.nullish(),
							isBaseRate: flag.nullish(),
							cost: count.nullish(),
							id: id.nullish(),
						}),
					)
					.nullish(),
				currency: text.nullish(),
				deliveryServiceInvoice: open.nullish(),
				status: text.nullish(),
			})
			.nullish(),
		destination: open.nullish(),
		barcodes: z
			.looseObject({
				required: z
					.array(
						z.looseObject({
							data: text.nullish(),
							blockCompletion: flag.nullish(),
							id: id.nullish(),
							noBarcode: flag.nullish(),
							dropoffTask: text.nullish(),
							pickupCompletionStatus: text.nullish(),
						}),
					)
					.nullish(),
				captured: z
					.array(
						z.looseObject({
							id: id.nullish(),
							symbology: text.nullish(),
							data: text.nullish(),
							wasRequested: flag.nullish(),
							time: count.nullish(),
							location: z.array(count).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		routePlan: text.nullish(),
		assignmentHistory: z
			.array(
				z.looseObject({
					actionContext: z
						.looseObject({ type: text.nullish(), id: id.nullish() })
						.nullish(),
					containerDescription: z
						.looseObject({
							type: text.nullish(),
							organization: text.nullish(),
							worker: text.nullish(),
						})
						.nullish(),
					time: count.nullish(),
				}),
			)
			.nullish(),
		didAutoAssign: flag.nullish(),
		sourceTaskId: id.nullish(),
		priority: open.nullish(),
		group: open.nullish(),
		bulkTasks: z.array(open).nullish(),
		requirements: z
			.looseObject({
				signature: flag.nullish(),
				notes: flag.nullish(),
				photo: flag.nullish(),
				minimumAge: count.nullish(),
			})
			.nullish(),
		isActive: flag.nullish(),
		commConfig: z.looseObject({ doProxy: flag.nullish() }).nullish(),
		computed: z
			.looseObject({
				arrival: z.looseObject({ location: z.array(open).nullish() }).nullish(),
				departure: z
					.looseObject({ location: z.array(open).nullish() })
					.nullish(),
				firstLocation: z.array(open).nullish(),
				lastLocation: z.array(open).nullish(),
			})
			.nullish(),
		lastModifiedBy: text.nullish(),
		isFulfilled: flag.nullish(),
		attachments: z.array(open).nullish(),
		recipientFirstViewedTime: open.nullish(),
		recipientFeedbackTime: open.nullish(),
		startTime: open.nullish(),
		completionPreference: count.nullish(),
		optimizationId: open.nullish(),
		isSelfAssigned: flag.nullish(),
		isSelfAssignable: flag.nullish(),
		weight: z
			.looseObject({ value: open.nullish(), units: text.nullish() })
			.nullish(),
		pinVerification: open.nullish(),
	}),
	'tasks.complete': z.null(),
	'tasks.createBatch': z.looseObject({ status: text.nullish(), jobId: id }),
	'tasks.getBatch': z.looseObject({
		status: text,
		submitted: text.nullish(),
		tasksReceived: count.nullish(),
		tasksCreated: count.nullish(),
		tasksErrored: count.nullish(),
		errors: z
			.array(
				z.looseObject({
					statusCode: count.nullish(),
					errorCode: count.nullish(),
					message: text.nullish(),
					cause: text.nullish(),
					taskData: z
						.looseObject({
							destination: z
								.looseObject({
									address: z
										.looseObject({
											number: text.nullish(),
											street: text.nullish(),
											city: text.nullish(),
											state: text.nullish(),
											country: text.nullish(),
										})
										.nullish(),
								})
								.nullish(),
							recipients: z
								.array(
									z.looseObject({
										name: text.nullish(),
										phone: text.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		failedTasks: z
			.array(
				z.looseObject({
					destination: z
						.looseObject({
							address: z
								.looseObject({
									number: text.nullish(),
									street: text.nullish(),
									city: text.nullish(),
									state: text.nullish(),
									country: text.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					recipients: z
						.array(
							z.looseObject({ name: text.nullish(), phone: text.nullish() }),
						)
						.nullish(),
				}),
			)
			.nullish(),
		newTasks: z.array(taskReplyReply).nullish(),
		newTasksWithWarnings: z.array(taskReplyReply).nullish(),
	}),
	'tasks.autoAssign': z.looseObject({
		assignedTasksCount: count.nullish(),
		assignedTasks: z.record(z.string(), text).nullish(),
	}),
	'tasks.searchMetadata': z.array(taskReplyReply),
	'tasks.searchCustomFields': z.array(taskReplyReply),
	'containers.get': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		organization: text.nullish(),
		type: text.nullish(),
		activeTask: text.nullish(),
		tasks: z.array(text).nullish(),
		worker: text.nullish(),
		team: text.nullish(),
	}),
	'containers.insertTasks': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		organization: text.nullish(),
		type: text.nullish(),
		activeTask: text.nullish(),
		tasks: z.array(text).nullish(),
		worker: text.nullish(),
		team: text.nullish(),
	}),
	'containers.replaceTasks': z.looseObject({
		id: id,
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		organization: text.nullish(),
		type: text.nullish(),
		activeTask: text.nullish(),
		tasks: z.array(text).nullish(),
		worker: text.nullish(),
		team: text.nullish(),
	}),
	'webhooks.list': z.array(webhookReplyReply),
	'webhooks.create': z.looseObject({
		id: id,
		name: text.nullish(),
		count: count.nullish(),
		url: text.nullish(),
		trigger: count.nullish(),
		isEnabled: flag.nullish(),
		scopeId: open.nullish(),
		canReceiveConnectionEvents: flag.nullish(),
	}),
	'webhooks.update': z.looseObject({
		id: id,
		name: text.nullish(),
		count: count.nullish(),
		url: text.nullish(),
		trigger: count.nullish(),
		isEnabled: flag.nullish(),
		scopeId: open.nullish(),
		canReceiveConnectionEvents: flag.nullish(),
	}),
	'webhooks.delete': z.null(),
	'orders.create': z.looseObject({
		id: id,
		shortId: id.nullish(),
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		source: text.nullish(),
		events: z
			.array(
				z.looseObject({
					event: text.nullish(),
					time: count.nullish(),
					data: z
						.looseObject({
							active: flag.nullish(),
							adminId: id.nullish(),
							action: text.nullish(),
							itemId: id.nullish(),
							prop: text.nullish(),
							oldValue: count.nullish(),
							newValue: count.nullish(),
							name: text.nullish(),
							cost: count.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		pickupTask: taskReplyReply.nullish(),
		dropoffTask: taskReplyReply.nullish(),
		organization: text.nullish(),
		deliveryService: text.nullish(),
		orchestrationDetails: open.nullish(),
		priceBreakdown: z
			.array(
				z.looseObject({
					name: text.nullish(),
					ratingType: text.nullish(),
					isBaseRate: flag.nullish(),
					cost: count.nullish(),
					id: id.nullish(),
				}),
			)
			.nullish(),
		deliveryServiceInvoice: open.nullish(),
		status: text.nullish(),
		price: count.nullish(),
		currency: text.nullish(),
		clientId: id.nullish(),
		courierId: id.nullish(),
		clientName: text.nullish(),
		pickupTime: open.nullish(),
		dropoffTime: open.nullish(),
		notes: map.nullish(),
	}),
	'orders.get': z.looseObject({
		id: id,
		shortId: id.nullish(),
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		source: text.nullish(),
		events: z
			.array(
				z.looseObject({
					event: text.nullish(),
					time: count.nullish(),
					data: z
						.looseObject({
							active: flag.nullish(),
							adminId: id.nullish(),
							action: text.nullish(),
							itemId: id.nullish(),
							prop: text.nullish(),
							oldValue: count.nullish(),
							newValue: count.nullish(),
							name: text.nullish(),
							cost: count.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		pickupTask: taskReplyReply.nullish(),
		dropoffTask: taskReplyReply.nullish(),
		organization: text.nullish(),
		deliveryService: text.nullish(),
		orchestrationDetails: open.nullish(),
		priceBreakdown: z
			.array(
				z.looseObject({
					name: text.nullish(),
					ratingType: text.nullish(),
					isBaseRate: flag.nullish(),
					cost: count.nullish(),
					id: id.nullish(),
				}),
			)
			.nullish(),
		deliveryServiceInvoice: open.nullish(),
		status: text.nullish(),
		price: count.nullish(),
		currency: text.nullish(),
		clientId: id.nullish(),
		courierId: id.nullish(),
		clientName: text.nullish(),
		pickupTime: open.nullish(),
		dropoffTime: open.nullish(),
		notes: map.nullish(),
	}),
	'orders.update': z.looseObject({
		id: id,
		shortId: id.nullish(),
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		source: text.nullish(),
		events: z
			.array(
				z.looseObject({
					event: text.nullish(),
					time: count.nullish(),
					data: z
						.looseObject({
							active: flag.nullish(),
							adminId: id.nullish(),
							action: text.nullish(),
							itemId: id.nullish(),
							prop: text.nullish(),
							oldValue: count.nullish(),
							newValue: count.nullish(),
							name: text.nullish(),
							cost: count.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		pickupTask: taskReplyReply.nullish(),
		dropoffTask: taskReplyReply.nullish(),
		organization: text.nullish(),
		deliveryService: text.nullish(),
		orchestrationDetails: open.nullish(),
		priceBreakdown: z
			.array(
				z.looseObject({
					name: text.nullish(),
					ratingType: text.nullish(),
					isBaseRate: flag.nullish(),
					cost: count.nullish(),
					id: id.nullish(),
				}),
			)
			.nullish(),
		deliveryServiceInvoice: open.nullish(),
		status: text.nullish(),
		price: count.nullish(),
		currency: text.nullish(),
		clientId: id.nullish(),
		courierId: id.nullish(),
		clientName: text.nullish(),
		pickupTime: open.nullish(),
		dropoffTime: open.nullish(),
		notes: map.nullish(),
	}),
	'orders.cancel': z.looseObject({
		status: text.nullish(),
		totalOrdersRemoved: count.nullish(),
	}),
	'orders.clone': z.looseObject({
		id: id,
		shortId: id.nullish(),
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		source: text.nullish(),
		events: z
			.array(
				z.looseObject({
					event: text.nullish(),
					time: count.nullish(),
					data: z
						.looseObject({
							active: flag.nullish(),
							adminId: id.nullish(),
							action: text.nullish(),
							itemId: id.nullish(),
							prop: text.nullish(),
							oldValue: count.nullish(),
							newValue: count.nullish(),
							name: text.nullish(),
							cost: count.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		pickupTask: taskReplyReply.nullish(),
		dropoffTask: taskReplyReply.nullish(),
		organization: text.nullish(),
		deliveryService: text.nullish(),
		orchestrationDetails: open.nullish(),
		priceBreakdown: z
			.array(
				z.looseObject({
					name: text.nullish(),
					ratingType: text.nullish(),
					isBaseRate: flag.nullish(),
					cost: count.nullish(),
					id: id.nullish(),
				}),
			)
			.nullish(),
		deliveryServiceInvoice: open.nullish(),
		status: text.nullish(),
		price: count.nullish(),
		currency: text.nullish(),
		clientId: id.nullish(),
		courierId: id.nullish(),
		clientName: text.nullish(),
		pickupTime: open.nullish(),
		dropoffTime: open.nullish(),
		notes: map.nullish(),
	}),
	'orders.reject': z.null(),
	'orders.setLineItems': z.looseObject({
		id: id,
		shortId: id.nullish(),
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		source: text.nullish(),
		events: z
			.array(
				z.looseObject({
					event: text.nullish(),
					time: count.nullish(),
					data: z
						.looseObject({
							active: flag.nullish(),
							adminId: id.nullish(),
							action: text.nullish(),
							itemId: id.nullish(),
							prop: text.nullish(),
							oldValue: count.nullish(),
							newValue: count.nullish(),
							name: text.nullish(),
							cost: count.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		pickupTask: taskReplyReply.nullish(),
		dropoffTask: taskReplyReply.nullish(),
		organization: text.nullish(),
		deliveryService: text.nullish(),
		orchestrationDetails: open.nullish(),
		priceBreakdown: z
			.array(
				z.looseObject({
					name: text.nullish(),
					ratingType: text.nullish(),
					isBaseRate: flag.nullish(),
					cost: count.nullish(),
					id: id.nullish(),
				}),
			)
			.nullish(),
		deliveryServiceInvoice: open.nullish(),
		status: text.nullish(),
		price: count.nullish(),
		currency: text.nullish(),
		clientId: id.nullish(),
		courierId: id.nullish(),
		clientName: text.nullish(),
		pickupTime: open.nullish(),
		dropoffTime: open.nullish(),
		notes: map.nullish(),
	}),
	'orders.quote': z.array(
		z.looseObject({
			id: id.nullish(),
			rateId: id.nullish(),
			organization: text.nullish(),
			displayName: text.nullish(),
			dueBy: count.nullish(),
			estimatedCost: count.nullish(),
			estimatedCostBreakdown: z
				.array(
					z.looseObject({
						name: text.nullish(),
						ratingType: text.nullish(),
						isBaseRate: flag.nullish(),
						cost: count.nullish(),
					}),
				)
				.nullish(),
			currency: text.nullish(),
		}),
	),
	'routePlans.list': z.array(routePlanReplyReply),
	'routePlans.create': z.looseObject({
		id: id,
		name: text.nullish(),
		state: text.nullish(),
		color: text.nullish(),
		tasks: z.array(text).nullish(),
		organization: text.nullish(),
		team: text.nullish(),
		worker: text.nullish(),
		vehicleType: text.nullish(),
		startTime: count.nullish(),
		endTime: open.nullish(),
		actualStartTime: open.nullish(),
		actualEndTime: open.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
		startingHubId: id.nullish(),
		endingHubId: id.nullish(),
		shortId: id.nullish(),
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		timezone: text.nullish(),
		plannedDistance: count.nullish(),
		plannedDuration: count.nullish(),
		isOverdue: flag.nullish(),
		taskStates: z.array(count).nullish(),
		status: text.nullish(),
		statusTimeDifference: count.nullish(),
	}),
	'routePlans.get': z.looseObject({
		id: id,
		name: text.nullish(),
		state: text.nullish(),
		color: text.nullish(),
		tasks: z.array(text).nullish(),
		organization: text.nullish(),
		team: text.nullish(),
		worker: text.nullish(),
		vehicleType: text.nullish(),
		startTime: count.nullish(),
		endTime: open.nullish(),
		actualStartTime: open.nullish(),
		actualEndTime: open.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
		startingHubId: id.nullish(),
		endingHubId: id.nullish(),
		shortId: id.nullish(),
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		timezone: text.nullish(),
		plannedDistance: count.nullish(),
		plannedDuration: count.nullish(),
		isOverdue: flag.nullish(),
		taskStates: z.array(count).nullish(),
		status: text.nullish(),
		statusTimeDifference: count.nullish(),
	}),
	'routePlans.update': z.looseObject({
		id: id,
		name: text.nullish(),
		state: text.nullish(),
		color: text.nullish(),
		tasks: z.array(text).nullish(),
		organization: text.nullish(),
		team: text.nullish(),
		worker: text.nullish(),
		vehicleType: text.nullish(),
		startTime: count.nullish(),
		endTime: open.nullish(),
		actualStartTime: open.nullish(),
		actualEndTime: open.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
		startingHubId: id.nullish(),
		endingHubId: id.nullish(),
		shortId: id.nullish(),
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		timezone: text.nullish(),
		plannedDistance: count.nullish(),
		plannedDuration: count.nullish(),
		isOverdue: flag.nullish(),
		taskStates: z.array(count).nullish(),
		status: text.nullish(),
		statusTimeDifference: count.nullish(),
	}),
	'routePlans.delete': z.null(),
	'routePlans.setTasks': z.looseObject({
		id: id,
		name: text.nullish(),
		state: text.nullish(),
		color: text.nullish(),
		tasks: z.array(text).nullish(),
		organization: text.nullish(),
		team: text.nullish(),
		worker: text.nullish(),
		vehicleType: text.nullish(),
		startTime: count.nullish(),
		endTime: open.nullish(),
		actualStartTime: open.nullish(),
		actualEndTime: open.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
		startingHubId: id.nullish(),
		endingHubId: id.nullish(),
		shortId: id.nullish(),
		timeCreated: count.nullish(),
		timeLastModified: count.nullish(),
		timezone: text.nullish(),
		plannedDistance: count.nullish(),
		plannedDuration: count.nullish(),
		isOverdue: flag.nullish(),
		taskStates: z.array(count).nullish(),
		status: text.nullish(),
		statusTimeDifference: count.nullish(),
	}),
	'optimizations.schedule': z.looseObject({
		id: id,
		issues: z
			.array(
				z.looseObject({
					type: text.nullish(),
					message: text.nullish(),
					entityType: text.nullish(),
					entityId: id.nullish(),
					shortId: id.nullish(),
					reason: text.nullish(),
				}),
			)
			.nullish(),
		summary: z
			.looseObject({
				workers: z.looseObject({ count: count.nullish() }).nullish(),
				tasks: z
					.looseObject({ count: count.nullish(), cost: count.nullish() })
					.nullish(),
				routeZones: z.looseObject({ count: count.nullish() }).nullish(),
				total: count.nullish(),
				vehicles: z
					.looseObject({
						bicycle: count.nullish(),
						car: count.nullish(),
						motorcycle: count.nullish(),
						truck: count.nullish(),
						walking: count.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		shortId: id.nullish(),
	}),
	'optimizations.start': z.null(),
	'optimizations.getStatus': z.looseObject({
		status: text.nullish(),
		progress: count.nullish(),
	}),
	'optimizations.abort': z.null(),
	'optimizations.apply': z.null(),
	'taskTemplates.list': z.array(templateReplyReply),
	'taskTemplates.create': z.looseObject({
		id: id.nullable(),
		name: text.nullish(),
		contextSaveConditions: z
			.array(
				z.looseObject({
					fieldName: text.nullish(),
					comparison: text.nullish(),
					targetValue: flag.nullish(),
				}),
			)
			.nullish(),
		fields: z.array(text).nullish(),
		deletedAt: open.nullish(),
		isDefault: flag.nullish(),
	}),
	'taskTemplates.update': z.looseObject({
		id: id.nullable(),
		name: text.nullish(),
		contextSaveConditions: z
			.array(
				z.looseObject({
					fieldName: text.nullish(),
					comparison: text.nullish(),
					targetValue: flag.nullish(),
				}),
			)
			.nullish(),
		fields: z.array(text).nullish(),
		deletedAt: open.nullish(),
		isDefault: flag.nullish(),
	}),
	'taskTemplates.delete': z.null(),
	'taskTemplates.listFields': z.array(
		z.looseObject({
			asArray: flag.nullish(),
			contexts: z
				.array(
					z.looseObject({
						conditions: z
							.array(
								z.looseObject({
									comparison: text.nullish(),
									fieldName: text.nullish(),
									targetValue: flag.nullish(),
								}),
							)
							.nullish(),
						isRequired: flag.nullish(),
						name: text.nullish(),
					}),
				)
				.nullish(),
			deletedAt: open.nullish(),
			description: text.nullish(),
			editability: z.array(text).nullish(),
			fieldRules: z.array(open).nullish(),
			key: text.nullish(),
			name: text.nullish(),
			type: text.nullish(),
			visibility: z.array(text).nullish(),
		}),
	),
};
