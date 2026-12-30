import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// Values Mautic's reference shows without a shape, or whose shape the customer decides.
// Nothing stricter than unknown would be true for them.
const open = z.unknown();
const identifier = z.union([z.string().min(1), z.number().int()]);
// One path segment: refuse only what could change the route.
const segment = z
	.union([z.string().min(1), z.number().int()])
	.refine(
		(v) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(v)),
		'Use a single ID',
	);
const value = z.union([z.string(), z.number()]);
// Mautic can send amounts as numbers or as text.
const numeric = z.union([z.number(), z.string()]);
const text = z.union([z.string(), z.number(), z.boolean()]);
// An empty object arrives as an empty list.
const none = z.array(open).max(0);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// These have inputs or operations of their own.
const reserved = ['id', 'doNotContact', 'tags', 'owner', 'stage', 'points'];
// Mautic lists records as an object keyed by ID, or as a list when there are none.
const listOf = <T extends z.ZodType>(item: T) =>
	z.union([z.record(z.string(), item), z.array(item)]);
// Values follow the type of each field, which the server's owner defines.
const fieldValues = z
	.record(
		z.string().min(1),
		z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.null(),
			z.array(z.union([z.string(), z.number()])),
		]),
	)
	.refine((fields) => !reserved.some((name) => name in fields), {
		message: `Not here: ${reserved.join(', ')}`,
	});
const settings = z.record(z.string(), open);
// A contact that gets another contact's email address is merged with it for good.
const plainValues = fieldValues.refine((fields) => !('email' in fields), {
	message: 'Change an email address with contacts.updateAndMerge',
});

// PHP writes an empty record as [], and a filled one as an object.
const entries = z.union([z.array(open), z.record(z.string(), open)]);
const Contact = z.looseObject({
	id: value.nullish(),
	isPublished: flag.nullish(),
	dateAdded: text.nullish(),
	createdBy: numeric.nullish(),
	createdByUser: text.nullish(),
	dateModified: text.nullish(),
	modifiedBy: numeric.nullish(),
	modifiedByUser: text.nullish(),
	owner: z
		.union([
			z.looseObject({
				id: value.nullish(),
				Username: text.nullish(),
				firstName: text.nullish(),
				lastName: text.nullish(),
			}),
			none,
		])
		.nullish(),
	points: numeric.nullish(),
	lastActive: text.nullish(),
	dateIdentified: text.nullish(),
	color: text.nullish(),
	ipAddresses: z
		.union([
			z.looseObject({
				'111.111.111.111': z
					.union([
						z.looseObject({
							ipAddress: text.nullish(),
							ipDetails: z
								.union([
									z.looseObject({
										city: text.nullish(),
										region: text.nullish(),
										country: text.nullish(),
										latitude: text.nullish(),
										longitude: text.nullish(),
										isp: text.nullish(),
										organization: text.nullish(),
										timezone: text.nullish(),
									}),
									none,
								])
								.nullish(),
						}),
						none,
					])
					.nullish(),
			}),
			none,
		])
		.nullish(),
	fields: z
		.union([
			z.looseObject({
				core: z
					.union([
						z.looseObject({
							title: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										value: text.nullish(),
									}),
									none,
								])
								.nullish(),
							firstname: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										value: text.nullish(),
									}),
									none,
								])
								.nullish(),
							'...': z
								.union([z.looseObject({ '...': text.nullish() }), none])
								.nullish(),
						}),
						none,
					])
					.nullish(),
				social: z
					.union([
						z.looseObject({
							twitter: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										value: text.nullish(),
									}),
									none,
								])
								.nullish(),
							'...': z
								.union([z.looseObject({ '...': text.nullish() }), none])
								.nullish(),
						}),
						none,
					])
					.nullish(),
				personal: entries.nullish(),
				professional: entries.nullish(),
				all: z
					.union([
						z.looseObject({
							title: text.nullish(),
							firstname: text.nullish(),
							twitter: text.nullish(),
							'...': text.nullish(),
						}),
						none,
					])
					.nullish(),
			}),
			none,
		])
		.nullish(),
	tags: z.array(z.looseObject({ tag: text.nullish() })).nullish(),
	utmtags: z
		.array(
			z.looseObject({
				id: value.nullish(),
				query: z
					.union([
						z.looseObject({ page: text.nullish(), cid: text.nullish() }),
						none,
					])
					.nullish(),
				referer: text.nullish(),
				remoteHost: text.nullish(),
				UserAgent: text.nullish(),
				utmCampaign: text.nullish(),
				utmContent: text.nullish(),
				utmMedium: text.nullish(),
				utmSource: text.nullish(),
				utmTerm: text.nullish(),
			}),
		)
		.nullish(),
	doNotContact: z
		.array(
			z.looseObject({
				id: value.nullish(),
				reason: numeric.nullish(),
				comments: text.nullish(),
				channel: text.nullish(),
				channelId: open.nullish(),
			}),
		)
		.nullish(),
});
const Company = z.looseObject({
	id: value.nullish(),
	score: numeric.nullish(),
	fields: z
		.union([
			z.looseObject({
				core: z
					.union([
						z.looseObject({
							companyemail: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										object: text.nullish(),
										is_fixed: text.nullish(),
										properties: text.nullish(),
										default_value: open.nullish(),
										value: text.nullish(),
										normalizedValue: text.nullish(),
									}),
									none,
								])
								.nullish(),
							companyaddress1: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										object: text.nullish(),
										is_fixed: text.nullish(),
										properties: text.nullish(),
										default_value: open.nullish(),
										value: text.nullish(),
										normalizedValue: text.nullish(),
									}),
									none,
								])
								.nullish(),
							companyaddress2: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										object: text.nullish(),
										is_fixed: text.nullish(),
										properties: text.nullish(),
										default_value: open.nullish(),
										value: text.nullish(),
										normalizedValue: text.nullish(),
									}),
									none,
								])
								.nullish(),
							companyphone: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										object: text.nullish(),
										is_fixed: text.nullish(),
										properties: text.nullish(),
										default_value: open.nullish(),
										value: text.nullish(),
										normalizedValue: text.nullish(),
									}),
									none,
								])
								.nullish(),
							companycity: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										object: text.nullish(),
										is_fixed: text.nullish(),
										properties: text.nullish(),
										default_value: open.nullish(),
										value: text.nullish(),
										normalizedValue: text.nullish(),
									}),
									none,
								])
								.nullish(),
							companystate: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										object: text.nullish(),
										is_fixed: text.nullish(),
										properties: text.nullish(),
										default_value: open.nullish(),
										value: text.nullish(),
										normalizedValue: text.nullish(),
									}),
									none,
								])
								.nullish(),
							companyzipcode: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										object: text.nullish(),
										is_fixed: text.nullish(),
										properties: text.nullish(),
										default_value: open.nullish(),
										value: text.nullish(),
										normalizedValue: text.nullish(),
									}),
									none,
								])
								.nullish(),
							companycountry: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										object: text.nullish(),
										is_fixed: text.nullish(),
										properties: text.nullish(),
										default_value: open.nullish(),
										value: text.nullish(),
										normalizedValue: text.nullish(),
									}),
									none,
								])
								.nullish(),
							companyname: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										object: text.nullish(),
										is_fixed: text.nullish(),
										properties: text.nullish(),
										default_value: open.nullish(),
										value: text.nullish(),
										normalizedValue: text.nullish(),
									}),
									none,
								])
								.nullish(),
							companywebsite: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										object: text.nullish(),
										is_fixed: text.nullish(),
										properties: text.nullish(),
										default_value: open.nullish(),
										value: text.nullish(),
										normalizedValue: text.nullish(),
									}),
									none,
								])
								.nullish(),
						}),
						none,
					])
					.nullish(),
				professional: z
					.union([
						z.looseObject({
							companyindustry: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										object: text.nullish(),
										is_fixed: text.nullish(),
										properties: text.nullish(),
										default_value: open.nullish(),
										value: text.nullish(),
										normalizedValue: text.nullish(),
									}),
									none,
								])
								.nullish(),
							companydescription: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										object: text.nullish(),
										is_fixed: text.nullish(),
										properties: text.nullish(),
										default_value: open.nullish(),
										value: text.nullish(),
										normalizedValue: text.nullish(),
									}),
									none,
								])
								.nullish(),
							companynumber_of_employees: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										object: text.nullish(),
										is_fixed: text.nullish(),
										properties: text.nullish(),
										default_value: open.nullish(),
										value: numeric.nullish(),
										normalizedValue: numeric.nullish(),
									}),
									none,
								])
								.nullish(),
							companyfax: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										object: text.nullish(),
										is_fixed: text.nullish(),
										properties: text.nullish(),
										default_value: open.nullish(),
										value: text.nullish(),
										normalizedValue: text.nullish(),
									}),
									none,
								])
								.nullish(),
							companyannual_revenue: z
								.union([
									z.looseObject({
										id: value.nullish(),
										label: text.nullish(),
										alias: text.nullish(),
										type: text.nullish(),
										group: text.nullish(),
										object: text.nullish(),
										is_fixed: text.nullish(),
										properties: text.nullish(),
										default_value: open.nullish(),
										value: numeric.nullish(),
										normalizedValue: numeric.nullish(),
									}),
									none,
								])
								.nullish(),
						}),
						none,
					])
					.nullish(),
				other: entries.nullish(),
				all: z
					.union([
						z.looseObject({
							id: value.nullish(),
							companyemail: text.nullish(),
							companyaddress1: text.nullish(),
							companyaddress2: text.nullish(),
							companyphone: text.nullish(),
							companycity: text.nullish(),
							companystate: text.nullish(),
							companyzipcode: text.nullish(),
							companycountry: text.nullish(),
							companyname: text.nullish(),
							companywebsite: text.nullish(),
							companyindustry: text.nullish(),
							companydescription: text.nullish(),
							companynumber_of_employees: numeric.nullish(),
							companyfax: text.nullish(),
							companyannual_revenue: numeric.nullish(),
						}),
						none,
					])
					.nullish(),
			}),
			none,
		])
		.nullish(),
});
const Segment = z.looseObject({
	isPublished: flag.nullish(),
	dateAdded: text.nullish(),
	dateModified: text.nullish(),
	createdBy: numeric.nullish(),
	createdByUser: text.nullish(),
	modifiedBy: numeric.nullish(),
	modifiedByUser: text.nullish(),
	id: value.nullish(),
	name: text.nullish(),
	publicName: text.nullish(),
	alias: text.nullish(),
	description: open.nullish(),
	category: open.nullish(),
	filters: z
		.array(
			z.looseObject({
				glue: text.nullish(),
				field: text.nullish(),
				object: text.nullish(),
				type: text.nullish(),
				operator: text.nullish(),
				properties: z
					.union([z.looseObject({ filter: text.nullish() }), none])
					.nullish(),
			}),
		)
		.nullish(),
	isGlobal: flag.nullish(),
	isPreferenceCenter: flag.nullish(),
});
const Campaign = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
	description: open.nullish(),
	isPublished: flag.nullish(),
	publishUp: open.nullish(),
	publishDown: open.nullish(),
	dateAdded: text.nullish(),
	createdBy: numeric.nullish(),
	createdByUser: text.nullish(),
	dateModified: text.nullish(),
	modifiedBy: numeric.nullish(),
	modifiedByUser: text.nullish(),
	category: open.nullish(),
	events: z
		.union([
			z.looseObject({
				'28': z
					.union([
						z.looseObject({
							id: value.nullish(),
							type: text.nullish(),
							eventType: text.nullish(),
							name: text.nullish(),
							description: open.nullish(),
							order: numeric.nullish(),
							properties: z
								.union([z.looseObject({ points: numeric.nullish() }), none])
								.nullish(),
							triggerDate: open.nullish(),
							triggerInterval: numeric.nullish(),
							triggerIntervalUnit: text.nullish(),
							triggerMode: text.nullish(),
							children: entries.nullish(),
							parent: open.nullish(),
							decisionPath: open.nullish(),
						}),
						none,
					])
					.nullish(),
			}),
			none,
		])
		.nullish(),
});
const Event = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	eventType: text.nullish(),
	order: numeric.nullish(),
	triggerMode: text.nullish(),
	triggerInterval: numeric.nullish(),
	triggerIntervalUnit: text.nullish(),
	properties: z
		.union([z.looseObject({ email: numeric.nullish() }), none])
		.nullish(),
});
const CampaignEventLog = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
	contactLog: z
		.array(
			z.looseObject({
				id: value.nullish(),
				dateTriggered: open.nullish(),
				isScheduled: flag.nullish(),
				triggerDate: text.nullish(),
			}),
		)
		.nullish(),
});
const Email = z.looseObject({
	isPublished: flag.nullish(),
	dateAdded: text.nullish(),
	dateModified: text.nullish(),
	createdBy: numeric.nullish(),
	createdByUser: text.nullish(),
	modifiedBy: numeric.nullish(),
	modifiedByUser: text.nullish(),
	id: value.nullish(),
	name: text.nullish(),
	subject: text.nullish(),
	language: text.nullish(),
	category: open.nullish(),
	fromAddress: text.nullish(),
	fromName: text.nullish(),
	replyToAddress: open.nullish(),
	bccAddress: open.nullish(),
	useOwnerAsMailer: flag.nullish(),
	utmTags: z
		.union([
			z.looseObject({
				utmSource: open.nullish(),
				utmMedium: open.nullish(),
				utmCampaign: open.nullish(),
				utmContent: open.nullish(),
			}),
			none,
		])
		.nullish(),
	preheaderText: open.nullish(),
	customHtml: text.nullish(),
	plainText: open.nullish(),
	template: text.nullish(),
	emailType: text.nullish(),
	publishUp: open.nullish(),
	publishDown: open.nullish(),
	publicPreview: flag.nullish(),
	sendToDnc: flag.nullish(),
	readCount: numeric.nullish(),
	sentCount: numeric.nullish(),
	revision: numeric.nullish(),
	assetAttachments: entries.nullish(),
	variantStartDate: open.nullish(),
	variantSentCount: numeric.nullish(),
	variantReadCount: numeric.nullish(),
	variantParent: open.nullish(),
	variantChildren: entries.nullish(),
	translationParent: open.nullish(),
	translationChildren: entries.nullish(),
	unsubscribeForm: open.nullish(),
	dynamicContent: z
		.array(
			z.looseObject({
				tokenName: text.nullish(),
				content: text.nullish(),
				filters: z
					.array(
						z.looseObject({
							content: open.nullish(),
							filters: entries.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	lists: entries.nullish(),
	headers: entries.nullish(),
	settings: z
		.union([z.looseObject({ pauseFrom: text.nullish() }), none])
		.nullish(),
	grapesjsbuilder: z
		.union([z.looseObject({ customMjml: text.nullish() }), none])
		.nullish(),
});
const TextMessage = z.looseObject({
	isPublished: flag.nullish(),
	dateAdded: text.nullish(),
	createdBy: numeric.nullish(),
	createdByUser: text.nullish(),
	dateModified: open.nullish(),
	modifiedBy: open.nullish(),
	modifiedByUser: open.nullish(),
	id: value.nullish(),
	name: text.nullish(),
	message: text.nullish(),
	language: text.nullish(),
	category: open.nullish(),
	publishUp: open.nullish(),
	publishDown: open.nullish(),
	sentCount: numeric.nullish(),
});
const Notification = z.looseObject({
	isPublished: flag.nullish(),
	dateAdded: text.nullish(),
	createdBy: numeric.nullish(),
	createdByUser: text.nullish(),
	dateModified: text.nullish(),
	modifiedBy: numeric.nullish(),
	modifiedByUser: text.nullish(),
	id: value.nullish(),
	name: text.nullish(),
	heading: text.nullish(),
	message: text.nullish(),
	url: text.nullish(),
	language: text.nullish(),
	category: open.nullish(),
	publishUp: open.nullish(),
	publishDown: open.nullish(),
	readCount: numeric.nullish(),
	sentCount: numeric.nullish(),
});
const Tweet = z.looseObject({
	isPublished: flag.nullish(),
	dateAdded: text.nullish(),
	dateModified: text.nullish(),
	createdBy: numeric.nullish(),
	createdByUser: text.nullish(),
	modifiedBy: numeric.nullish(),
	modifiedByUser: text.nullish(),
	id: value.nullish(),
	name: text.nullish(),
	text: text.nullish(),
	description: text.nullish(),
	language: text.nullish(),
	category: z
		.union([
			z.looseObject({
				createdByUser: text.nullish(),
				modifiedByUser: open.nullish(),
				id: value.nullish(),
				title: text.nullish(),
				alias: text.nullish(),
				description: open.nullish(),
				color: text.nullish(),
				bundle: text.nullish(),
			}),
			none,
		])
		.nullish(),
	mediaId: open.nullish(),
	mediaPath: open.nullish(),
	sentCount: numeric.nullish(),
	favoriteCount: numeric.nullish(),
	retweetCount: numeric.nullish(),
});
const Message = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
	description: open.nullish(),
	isPublished: flag.nullish(),
	channels: z
		.array(
			z.looseObject({
				id: value.nullish(),
				channel: text.nullish(),
				channelId: value.nullish(),
				isEnabled: flag.nullish(),
			}),
		)
		.nullish(),
});
const DynamicContent = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
	slotName: text.nullish(),
	content: text.nullish(),
	isPublished: flag.nullish(),
	filters: entries.nullish(),
	isCampaignBased: flag.nullish(),
});
const Page = z.looseObject({
	id: value.nullish(),
	title: text.nullish(),
	alias: text.nullish(),
	isPublished: flag.nullish(),
	language: text.nullish(),
	hits: numeric.nullish(),
	uniqueHits: numeric.nullish(),
	customHtml: text.nullish(),
	template: text.nullish(),
});
const Focus = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
	description: open.nullish(),
	isPublished: flag.nullish(),
	type: text.nullish(),
	website: text.nullish(),
	style: text.nullish(),
	htmlMode: text.nullish(),
	properties: entries.nullish(),
	cache: open.nullish(),
});
const Form = z.looseObject({
	isPublished: flag.nullish(),
	dateAdded: text.nullish(),
	dateModified: text.nullish(),
	createdBy: numeric.nullish(),
	createdByUser: text.nullish(),
	modifiedBy: numeric.nullish(),
	modifiedByUser: text.nullish(),
	id: value.nullish(),
	name: text.nullish(),
	alias: text.nullish(),
	category: z
		.union([
			z.looseObject({
				createdByUser: text.nullish(),
				modifiedByUser: open.nullish(),
				id: value.nullish(),
				title: text.nullish(),
				alias: text.nullish(),
				description: open.nullish(),
				color: open.nullish(),
				bundle: text.nullish(),
			}),
			none,
		])
		.nullish(),
	description: text.nullish(),
	cachedHtml: text.nullish(),
	publishUp: text.nullish(),
	publishDown: text.nullish(),
	fields: z
		.array(
			z.looseObject({
				id: value.nullish(),
				label: text.nullish(),
				showLabel: flag.nullish(),
				alias: text.nullish(),
				type: text.nullish(),
				defaultValue: open.nullish(),
				isRequired: flag.nullish(),
				validationMessage: open.nullish(),
				helpMessage: text.nullish(),
				order: numeric.nullish(),
				properties: entries.nullish(),
				validation: entries.nullish(),
				parent: open.nullish(),
				conditions: entries.nullish(),
				labelAttributes: open.nullish(),
				inputAttributes: text.nullish(),
				containerAttributes: open.nullish(),
				leadField: open.nullish(),
				saveResult: flag.nullish(),
				isAutoFill: flag.nullish(),
				mappedObject: text.nullish(),
				mappedField: open.nullish(),
			}),
		)
		.nullish(),
	actions: z
		.array(
			z.looseObject({
				id: value.nullish(),
				name: text.nullish(),
				description: open.nullish(),
				type: text.nullish(),
				order: numeric.nullish(),
				properties: z
					.union([z.looseObject({ score: numeric.nullish() }), none])
					.nullish(),
			}),
		)
		.nullish(),
	template: text.nullish(),
	inKioskMode: flag.nullish(),
	renderStyle: flag.nullish(),
	formType: text.nullish(),
	postAction: text.nullish(),
	postActionProperty: text.nullish(),
	noIndex: flag.nullish(),
	formAttributes: open.nullish(),
	language: text.nullish(),
	submissionLimit: numeric.nullish(),
	submissionLimitMessage: text.nullish(),
	submissionCount: numeric.nullish(),
});
const FormSubmission = z.looseObject({
	id: value.nullish(),
	ipAddress: z
		.union([z.looseObject({ ipAddress: text.nullish() }), none])
		.nullish(),
	form: z
		.union([
			z.looseObject({
				id: value.nullish(),
				name: text.nullish(),
				alias: text.nullish(),
				category: entries.nullish(),
			}),
			none,
		])
		.nullish(),
	lead: z
		.union([
			z.looseObject({
				id: value.nullish(),
				points: numeric.nullish(),
				color: open.nullish(),
				title: open.nullish(),
				firstname: text.nullish(),
				lastname: text.nullish(),
				company: text.nullish(),
				position: open.nullish(),
				email: open.nullish(),
				phone: open.nullish(),
				mobile: open.nullish(),
				address1: open.nullish(),
				address2: open.nullish(),
				city: open.nullish(),
				state: open.nullish(),
				zipcode: open.nullish(),
				timezone: open.nullish(),
				country: open.nullish(),
			}),
			none,
		])
		.nullish(),
	trackingId: open.nullish(),
	dateSubmitted: text.nullish(),
	referer: text.nullish(),
	page: open.nullish(),
	results: z
		.union([
			z.looseObject({
				first_name: text.nullish(),
				last_name: text.nullish(),
				company_name: text.nullish(),
				availability: text.nullish(),
				topic_preference: text.nullish(),
			}),
			none,
		])
		.nullish(),
});
const Asset = z.looseObject({
	id: value.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	alias: text.nullish(),
	language: text.nullish(),
	isPublished: flag.nullish(),
	publishUp: text.nullish(),
	publishDown: text.nullish(),
	dateAdded: text.nullish(),
	createdBy: numeric.nullish(),
	createdByUser: text.nullish(),
	dateModified: text.nullish(),
	modifiedBy: numeric.nullish(),
	modifiedByUser: text.nullish(),
	downloadCount: numeric.nullish(),
	uniqueDownloadCount: numeric.nullish(),
	revision: numeric.nullish(),
	category: z
		.union([
			z.looseObject({
				createdByUser: text.nullish(),
				modifiedByUser: text.nullish(),
				id: value.nullish(),
				title: text.nullish(),
				alias: text.nullish(),
				description: open.nullish(),
				color: open.nullish(),
				bundle: text.nullish(),
			}),
			none,
		])
		.nullish(),
	extension: text.nullish(),
	mime: text.nullish(),
	size: numeric.nullish(),
	downloadUrl: text.nullish(),
});
const Note = z.looseObject({
	id: value.nullish(),
	text: text.nullish(),
	type: text.nullish(),
	dateTime: text.nullish(),
	lead: z.union([z.looseObject({ id: value.nullish() }), none]).nullish(),
	dateAdded: text.nullish(),
	createdBy: numeric.nullish(),
	createdByUser: text.nullish(),
});
const Tag = z.looseObject({
	id: value.nullish(),
	tag: text.nullish(),
	description: text.nullish(),
});
const Stage = z.looseObject({
	isPublished: flag.nullish(),
	dateAdded: text.nullish(),
	dateModified: open.nullish(),
	createdBy: numeric.nullish(),
	createdByUser: text.nullish(),
	modifiedBy: numeric.nullish(),
	modifiedByUser: text.nullish(),
	id: value.nullish(),
	name: text.nullish(),
	category: open.nullish(),
	weight: numeric.nullish(),
	description: text.nullish(),
	publishUp: text.nullish(),
	publishDown: text.nullish(),
});
const Category = z.looseObject({
	id: value.nullish(),
	title: text.nullish(),
	alias: text.nullish(),
	description: open.nullish(),
	color: open.nullish(),
	bundle: text.nullish(),
});
const Device = z.looseObject({
	id: value.nullish(),
	lead: z.union([z.looseObject({ id: value.nullish() }), none]).nullish(),
	clientInfo: entries.nullish(),
	device: text.nullish(),
	deviceOsName: text.nullish(),
	deviceOsShortName: text.nullish(),
	deviceOsPlatform: text.nullish(),
});
const Field = z.looseObject({
	isPublished: flag.nullish(),
	dateAdded: text.nullish(),
	createdBy: numeric.nullish(),
	createdByUser: text.nullish(),
	dateModified: open.nullish(),
	modifiedBy: open.nullish(),
	modifiedByUser: open.nullish(),
	id: value.nullish(),
	label: text.nullish(),
	alias: text.nullish(),
	type: text.nullish(),
	group: open.nullish(),
	order: numeric.nullish(),
	object: text.nullish(),
	defaultValue: open.nullish(),
	isRequired: flag.nullish(),
	isPubliclyUpdatable: flag.nullish(),
	isUniqueIdentifier: numeric.nullish(),
	properties: entries.nullish(),
});
const Point = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
	description: open.nullish(),
	type: text.nullish(),
	isPublished: flag.nullish(),
	delta: numeric.nullish(),
	properties: entries.nullish(),
	repeatable: flag.nullish(),
});
const Trigger = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
	description: open.nullish(),
	points: numeric.nullish(),
	color: text.nullish(),
	isPublished: flag.nullish(),
	triggerExistingLeads: flag.nullish(),
	events: z
		.array(
			z.looseObject({
				id: value.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				order: numeric.nullish(),
				properties: entries.nullish(),
			}),
		)
		.nullish(),
});
const PointGroup = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
	description: text.nullish(),
});
const Insight = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
	category: open.nullish(),
	description: open.nullish(),
	insightType: text.nullish(),
	insightAction: text.nullish(),
	customField: text.nullish(),
	pointGroups: z.array(numeric).nullish(),
});
const Report = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	system: flag.nullish(),
	isScheduled: flag.nullish(),
	source: text.nullish(),
	columns: z.array(text).nullish(),
	filters: entries.nullish(),
	tableOrder: z
		.array(z.looseObject({ column: text.nullish(), direction: text.nullish() }))
		.nullish(),
	graphs: z.array(text).nullish(),
	groupBy: entries.nullish(),
	settings: z
		.union([
			z.looseObject({
				showGraphsAboveTable: open.nullish(),
				showDynamicFilters: open.nullish(),
				hideDateRangeFilter: open.nullish(),
			}),
			none,
		])
		.nullish(),
	aggregators: entries.nullish(),
	scheduleUnit: text.nullish(),
	toAddress: text.nullish(),
	scheduleDay: open.nullish(),
	scheduleMonthFrequency: open.nullish(),
});
const User = z.looseObject({
	isPublished: flag.nullish(),
	dateAdded: text.nullish(),
	dateModified: text.nullish(),
	createdBy: numeric.nullish(),
	createdByUser: text.nullish(),
	modifiedBy: numeric.nullish(),
	modifiedByUser: text.nullish(),
	id: value.nullish(),
	username: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	email: text.nullish(),
	position: text.nullish(),
	role: z
		.union([
			z.looseObject({
				createdByUser: text.nullish(),
				modifiedByUser: open.nullish(),
				id: value.nullish(),
				name: text.nullish(),
				description: open.nullish(),
				isAdmin: flag.nullish(),
				rawPermissions: z
					.union([
						z.looseObject({
							'email:categories': z.array(text).nullish(),
							'email:emails': z.array(text).nullish(),
						}),
						none,
					])
					.nullish(),
			}),
			none,
		])
		.nullish(),
	timezone: text.nullish(),
	locale: open.nullish(),
	lastLogin: text.nullish(),
	lastActive: text.nullish(),
	signature: text.nullish(),
});
const Role = z.looseObject({
	isPublished: flag.nullish(),
	dateAdded: text.nullish(),
	dateModified: text.nullish(),
	createdBy: numeric.nullish(),
	createdByUser: text.nullish(),
	modifiedBy: numeric.nullish(),
	modifiedByUser: text.nullish(),
	id: value.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	isAdmin: flag.nullish(),
	rawPermissions: z
		.union([z.looseObject({ 'email:emails': z.array(text).nullish() }), none])
		.nullish(),
});
const Webhook = z.looseObject({
	isPublished: flag.nullish(),
	dateAdded: text.nullish(),
	dateModified: text.nullish(),
	createdBy: numeric.nullish(),
	createdByUser: text.nullish(),
	modifiedBy: numeric.nullish(),
	modifiedByUser: text.nullish(),
	id: value.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	webhookUrl: text.nullish(),
	eventsOrderbyDir: open.nullish(),
	category: z
		.union([
			z.looseObject({
				createdByUser: text.nullish(),
				modifiedByUser: open.nullish(),
				id: value.nullish(),
				title: text.nullish(),
				alias: text.nullish(),
				description: open.nullish(),
				color: open.nullish(),
				bundle: text.nullish(),
			}),
			none,
		])
		.nullish(),
	triggers: z.array(text).nullish(),
});

export const mauticEndpointInputSchemas = {
	'contacts.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
		where: z
			.array(settings)
			.describe(
				'Filters, such as [{"col":"dateAdded","expr":"gt","val":"2026-01-01"}]',
			)
			.optional(),
		order: z
			.array(settings)
			.describe('Sorting, such as [{"col":"dateAdded","dir":"desc"}]')
			.optional(),
	}),
	'contacts.get': z.strictObject({ id: segment }),
	'contacts.create': z.strictObject({
		fields: fieldValues.describe(
			'Field values by alias, such as firstname or email. Mautic skips a value of 0',
		),
		tags: z
			.array(z.string().min(1))
			.describe('Tags to add. A minus in front removes one, such as -lead')
			.optional(),
		owner: identifier
			.describe(
				'User ID of the owner. An ID that does not exist clears the owner',
			)
			.optional(),
		ipAddress: z.string().optional(),
		lastActive: z.string().describe('Date and time in UTC').optional(),
		overwriteWithBlank: z
			.boolean()
			.describe('true lets empty values clear fields')
			.optional(),
	}),
	'contacts.update': z.strictObject({
		id: segment,
		fields: plainValues
			.describe(
				'Field values by alias, such as firstname. Fields that identify a contact, such as email, go through contacts.updateAndMerge. Mautic skips a value of 0',
			)
			.optional(),
		tags: z
			.array(z.string().min(1))
			.describe('Tags to add. A minus in front removes one, such as -lead')
			.optional(),
		owner: identifier
			.describe(
				'User ID of the owner. An ID that does not exist clears the owner',
			)
			.optional(),
		ipAddress: z.string().optional(),
		lastActive: z.string().describe('Date and time in UTC').optional(),
		overwriteWithBlank: z
			.boolean()
			.describe('true lets empty values clear fields')
			.optional(),
	}),
	'contacts.delete': z.strictObject({ id: segment }),
	'contacts.updateAndMerge': z.strictObject({
		id: segment,
		fields: fieldValues
			.describe(
				'Field values by alias, such as firstname or email. Mautic skips a value of 0',
			)
			.optional(),
		tags: z
			.array(z.string().min(1))
			.describe('Tags to add. A minus in front removes one, such as -lead')
			.optional(),
		owner: identifier
			.describe(
				'User ID of the owner. An ID that does not exist clears the owner',
			)
			.optional(),
		ipAddress: z.string().optional(),
		lastActive: z.string().describe('Date and time in UTC').optional(),
		overwriteWithBlank: z
			.boolean()
			.describe('true lets empty values clear fields')
			.optional(),
	}),
	'contacts.createMany': z.strictObject({
		contacts: z
			.array(
				z.strictObject({
					fields: fieldValues,
					tags: z.array(z.string().min(1)).optional(),
					owner: identifier.optional(),
					overwriteWithBlank: z.boolean().optional(),
				}),
			)
			.min(1)
			.max(200)
			.describe('Up to 200 records'),
	}),
	'contacts.updateMany': z.strictObject({
		contacts: z
			.array(
				z.strictObject({
					id: identifier,
					fields: plainValues.optional(),
					tags: z.array(z.string().min(1)).optional(),
					owner: identifier.optional(),
					overwriteWithBlank: z.boolean().optional(),
				}),
			)
			.min(1)
			.max(200)
			.describe('Up to 200 records'),
	}),
	'contacts.deleteMany': z.strictObject({
		ids: z.array(identifier).min(1).max(200).describe('Up to 200 IDs'),
	}),
	'contacts.stopMessages': z.strictObject({
		id: segment,
		channel: z.enum(['email', 'sms', 'notification']).describe('Channel'),
		reason: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe('1 unsubscribed, 2 bounced, 3 by hand')
			.optional(),
		channelId: identifier
			.describe('The email or text that led to it')
			.optional(),
		comments: z.string().optional(),
	}),
	'contacts.allowMessages': z.strictObject({
		id: segment,
		channel: z.enum(['email', 'sms', 'notification']).describe('Channel'),
	}),
	'contacts.changePoints': z.strictObject({
		id: segment,
		operator: z.enum(['plus', 'minus']),
		points: z.number().int().min(0),
		eventName: z.string().describe('Text for the point log').optional(),
		actionName: z.string().describe('Text for the point log').optional(),
	}),
	'contacts.changeGroupPoints': z
		.strictObject({
			id: segment,
			groupId: segment,
			operator: z.enum(['plus', 'minus', 'times', 'divide', 'set']),
			points: z.number().int().min(0),
			eventName: z.string().describe('Text for the point log').optional(),
			actionName: z.string().describe('Text for the point log').optional(),
		})
		.refine((v) => v.operator !== 'divide' || v.points !== 0, {
			message: 'Points can not be divided by 0',
			path: ['points'],
		}),
	'contacts.listGroupPoints': z.strictObject({ id: segment }),
	'contacts.getGroupPoints': z.strictObject({ id: segment, groupId: segment }),
	'contacts.listNotes': z.strictObject({
		id: segment,
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
	}),
	'contacts.listSegments': z.strictObject({ id: segment }),
	'contacts.listCampaigns': z.strictObject({ id: segment }),
	'contacts.listCompanies': z.strictObject({ id: segment }),
	'contacts.listDevices': z.strictObject({ id: segment }),
	'contacts.listActivity': z.strictObject({
		id: segment,
		filters: settings
			.describe('search, includeEvents, excludeEvents, dateFrom and dateTo')
			.optional(),
		orderBy: z
			.string()
			.describe('Field to sort by, such as timestamp')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		page: z.number().int().min(1).optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
	}),
	'contacts.listAllActivity': z.strictObject({
		filters: settings
			.describe('search, includeEvents, excludeEvents, dateFrom and dateTo')
			.optional(),
		orderBy: z
			.string()
			.describe('Field to sort by, such as timestamp')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		page: z.number().int().min(1).optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
	}),
	'contacts.listOwners': z.strictObject({}),
	'contacts.listFields': z.strictObject({}),
	'contacts.listAvailableSegments': z.strictObject({}),
	'contacts.addUtmTags': z.strictObject({
		id: segment,
		utm_campaign: z.string().describe('The UTM Campaign parameter').optional(),
		utm_source: z.string().describe('The UTM Source parameter').optional(),
		utm_medium: z.string().describe('The UTM Medium parameter').optional(),
		utm_content: z.string().describe('The UTM Content parameter').optional(),
		utm_term: z.string().describe('The UTM Term parameter').optional(),
		url: z.string().describe('The page URL').optional(),
		referer: z.string().describe('The URL of the referrer,').optional(),
		query: z
			.union([z.string(), settings])
			.describe('More query parameters')
			.optional(),
		remotehost: z.string().describe('The Host name').optional(),
		lastActive: z
			.string()
			.describe(
				'The date that the action occured. Contact’s lastActive date gets updated if included. Date format required 2017-01-17T00:30:08+00:00 .',
			)
			.optional(),
		useragent: z.string().optional(),
	}),
	'contacts.removeUtmTags': z.strictObject({ id: segment, utmId: segment }),
	'companies.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'companies.get': z.strictObject({ id: segment }),
	'companies.create': z.strictObject({
		companyname: z.string().describe('Company name'),
		companyemail: z.string().describe('Company Email address').optional(),
		companyphone: z.string().describe('Company phone number').optional(),
		companywebsite: z.string().describe('Company website URL').optional(),
		companyaddress1: z
			.string()
			.describe('Company primary address line - such as street name and number')
			.optional(),
		companyaddress2: z
			.string()
			.describe(
				'Supplemental Company address details - such as suite, unit, building, or floor',
			)
			.optional(),
		companycity: z.string().describe('Company city name').optional(),
		companystate: z
			.string()
			.describe('Company state, province, or region')
			.optional(),
		companyzipcode: z
			.string()
			.describe('Company zip or postal code')
			.optional(),
		companycountry: z.string().describe('Company country name').optional(),
		companynumber_of_employees: z
			.number()
			.int()
			.describe('Total number of employees in the Company')
			.optional(),
		companyfax: z.string().describe('Company fax number').optional(),
		companyannual_revenue: z
			.number()
			.describe('Annual revenue of the Company - for example, 1000000.0')
			.optional(),
		companyindustry: z
			.string()
			.describe('Company business sector or vertical')
			.optional(),
		companydescription: z
			.string()
			.describe('Summary of the Company')
			.optional(),
		score: z
			.number()
			.int()
			.describe('Score assigned to the Company')
			.optional(),
		custom_fields: fieldValues
			.describe('Other company fields by alias')
			.optional(),
		owner: identifier
			.describe(
				'User ID of the owner. An ID that does not exist clears the owner',
			)
			.optional(),
		overwriteWithBlank: z
			.boolean()
			.describe('true lets empty values clear fields')
			.optional(),
	}),
	'companies.update': z.strictObject({
		id: segment,
		companyname: z.string().describe('Company name').optional(),
		companyemail: z.string().describe('Company Email address').optional(),
		companyphone: z.string().describe('Company phone number').optional(),
		companywebsite: z.string().describe('Company website URL').optional(),
		companyaddress1: z
			.string()
			.describe('Company primary address line - such as street name and number')
			.optional(),
		companyaddress2: z
			.string()
			.describe(
				'Supplemental Company address details - such as suite, unit, building, or floor',
			)
			.optional(),
		companycity: z.string().describe('Company city name').optional(),
		companystate: z
			.string()
			.describe('Company state, province, or region')
			.optional(),
		companyzipcode: z
			.string()
			.describe('Company zip or postal code')
			.optional(),
		companycountry: z.string().describe('Company country name').optional(),
		companynumber_of_employees: z
			.number()
			.int()
			.describe('Total number of employees in the Company')
			.optional(),
		companyfax: z.string().describe('Company fax number').optional(),
		companyannual_revenue: z
			.number()
			.describe('Annual revenue of the Company - for example, 1000000.0')
			.optional(),
		companyindustry: z
			.string()
			.describe('Company business sector or vertical')
			.optional(),
		companydescription: z
			.string()
			.describe('Summary of the Company')
			.optional(),
		score: z
			.number()
			.int()
			.describe('Score assigned to the Company')
			.optional(),
		custom_fields: fieldValues
			.describe('Other company fields by alias')
			.optional(),
		owner: identifier
			.describe(
				'User ID of the owner. An ID that does not exist clears the owner',
			)
			.optional(),
		overwriteWithBlank: z
			.boolean()
			.describe('true lets empty values clear fields')
			.optional(),
	}),
	'companies.delete': z.strictObject({ id: segment }),
	'companies.addContact': z.strictObject({ id: segment, contactId: segment }),
	'companies.removeContact': z.strictObject({
		id: segment,
		contactId: segment,
	}),
	'segments.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'segments.get': z.strictObject({ id: segment }),
	'segments.create': z.strictObject({
		name: z.string().describe('Segment name'),
		publicName: z
			.string()
			.describe('Public name of the Segment displayed to Contacts')
			.optional(),
		alias: z
			.string()
			.describe('The auto-generated alias or slug of the Segment')
			.optional(),
		description: z.string().describe('Description of the Segment').optional(),
		isPublished: z.boolean().describe('Segment publication status').optional(),
		category: identifier.describe('Category ID').optional(),
		filters: z
			.array(settings)
			.describe(
				'Conditions that fill the segment, as segments.get returns them',
			)
			.optional(),
	}),
	'segments.update': z.strictObject({
		id: segment,
		name: z.string().describe('Segment name').optional(),
		publicName: z
			.string()
			.describe('Public name of the Segment displayed to Contacts')
			.optional(),
		alias: z
			.string()
			.describe('The auto-generated alias or slug of the Segment')
			.optional(),
		description: z.string().describe('Description of the Segment').optional(),
		isPublished: z.boolean().describe('Segment publication status').optional(),
		category: identifier.describe('Category ID').optional(),
		filters: z
			.array(settings)
			.describe(
				'Conditions that fill the segment, as segments.get returns them',
			)
			.optional(),
		isGlobal: z
			.boolean()
			.describe(
				'Global visibility status - set to true to share the Segment with all Users',
			)
			.optional(),
		isPreferenceCenter: z
			.boolean()
			.describe(
				'Preference center status - set to true to include the Segment in preference centers',
			)
			.optional(),
	}),
	'segments.delete': z.strictObject({ id: segment }),
	'segments.addContact': z.strictObject({ id: segment, contactId: segment }),
	'segments.addContacts': z.strictObject({
		id: segment,
		ids: z.array(identifier).min(1).max(200).describe('Up to 200 IDs'),
	}),
	'segments.removeContact': z.strictObject({ id: segment, contactId: segment }),
	'campaigns.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'campaigns.get': z.strictObject({ id: segment }),
	'campaigns.create': z
		.strictObject({
			name: z.string().describe('Name of the campaign'),
			alias: z
				.string()
				.describe('Used to generate the URL for the Campaign')
				.optional(),
			description: z
				.string()
				.describe('A description of the Campaign.')
				.optional(),
			events: z
				.array(settings)
				.describe(
					'Steps as a list, each with an id, such as new1 for a new one. Mautic saves them only together with canvasSettings. campaigns.get returns them keyed by ID, so pass Object.values() of its events',
				),
			forms: z
				.array(settings)
				.describe('Forms that add contacts, such as [{"id":1}]')
				.optional(),
			lists: z
				.array(settings)
				.describe('Segments that add contacts, such as [{"id":1}]')
				.optional(),
			canvasSettings: settings.describe('Layout of the steps in the editor'),
			category: identifier.describe('Category ID').optional(),
			publishUp: z.string().describe('When it starts').optional(),
			publishDown: z.string().describe('When it stops').optional(),
		})
		.refine((v) => v.lists?.length || v.forms?.length, {
			message: 'Pass lists or forms',
		}),
	'campaigns.update': z
		.strictObject({
			id: segment,
			name: z.string().describe('Name of the campaign').optional(),
			alias: z
				.string()
				.describe('Used to generate the URL for the Campaign')
				.optional(),
			description: z
				.string()
				.describe('A description of the Campaign.')
				.optional(),
			isPublished: z
				.boolean()
				.describe(
					'true publishes it, false takes it offline. Mautic ignores it without the publish permission, so check the reply',
				)
				.optional(),
			events: z
				.array(settings)
				.describe(
					'Steps as a list, each with an id, such as new1 for a new one. Mautic saves them only together with canvasSettings. campaigns.get returns them keyed by ID, so pass Object.values() of its events',
				)
				.optional(),
			forms: z
				.array(settings)
				.describe('Forms that add contacts, such as [{"id":1}]')
				.optional(),
			lists: z
				.array(settings)
				.describe('Segments that add contacts, such as [{"id":1}]')
				.optional(),
			canvasSettings: settings
				.describe('Layout of the steps in the editor')
				.optional(),
			category: identifier.describe('Category ID').optional(),
			publishUp: z.string().describe('When it starts').optional(),
			publishDown: z.string().describe('When it stops').optional(),
		})
		.refine((v) => !v.events || v.canvasSettings, {
			message: 'Send canvasSettings with events',
		}),
	'campaigns.delete': z.strictObject({ id: segment }),
	'campaigns.listContacts': z.strictObject({
		id: segment,
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
	}),
	'campaigns.export': z.strictObject({ id: segment }),
	'campaigns.import': z.strictObject({
		data: z.array(settings).min(1).describe('The reply of campaigns.export'),
	}),
	'campaigns.addContact': z.strictObject({ id: segment, contactId: segment }),
	'campaigns.removeContact': z.strictObject({
		id: segment,
		contactId: segment,
	}),
	'campaignEvents.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'campaignEvents.get': z.strictObject({ id: segment }),
	'campaignEvents.listForContact': z.strictObject({
		contactId: segment,
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
	}),
	'campaignEvents.listForContactInCampaign': z.strictObject({
		id: segment,
		contactId: segment,
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
	}),
	'campaignEvents.reschedule': z.strictObject({
		eventId: segment,
		contactId: segment,
		triggerDate: z.string().describe('When the step should run').optional(),
		dateTriggered: z
			.string()
			.describe('When it ran, to mark it as done')
			.optional(),
		nonActionPathTaken: z.boolean().optional(),
	}),
	'emails.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'emails.get': z.strictObject({ id: segment }),
	'emails.create': z.strictObject({
		name: z.string().describe('Name of the Email'),
		subject: z.string().describe('Subject of the Email'),
		language: z
			.string()
			.describe('The language code for the Email, such as en , fr , and so on')
			.optional(),
		lists: z
			.array(identifier)
			.describe('Segment IDs. Needed for emailType list')
			.optional(),
		category: identifier.describe('Category ID').optional(),
		fromAddress: z.string().describe('From Email address').optional(),
		fromName: z.string().describe('From name').optional(),
		replyToAddress: z.string().describe('Reply-to Email address').optional(),
		bccAddress: z.string().describe('BCC Email address').optional(),
		useOwnerAsMailer: z
			.boolean()
			.describe(
				'Contact owner mailer status - set to true to use the Contact owner as the mailer',
			)
			.optional(),
		utmTags: settings
			.describe('Associative array of Email UTM tags')
			.optional(),
		preheaderText: z
			.string()
			.describe('Summary text that appears after the subject line')
			.optional(),
		customHtml: z
			.string()
			.describe('Custom HTML content of the Email')
			.optional(),
		plainText: z
			.string()
			.describe('Plain text version of the Email')
			.optional(),
		template: z.string().describe('Theme used to style the Email').optional(),
		emailType: z
			.string()
			.describe('Type of the Email - list or template')
			.optional(),
		publishUp: z
			.string()
			.describe('Activation date and time for the Email')
			.optional(),
		publishDown: z
			.string()
			.describe('Deactivation date and time for the Email')
			.optional(),
		assetAttachments: z
			.array(identifier)
			.describe('Asset IDs to attach')
			.optional(),
		unsubscribeForm: z
			.number()
			.int()
			.describe('ID of the Unsubscribe Form for the Email')
			.optional(),
		dynamicContent: z
			.array(z.union([identifier, settings]))
			.describe('Array of Dynamic Content variants')
			.optional(),
		headers: settings.optional(),
		settings: settings
			.describe(
				'Associative array of per-Email settings stored as key-value pairs',
			)
			.optional(),
	}),
	'emails.update': z.strictObject({
		id: segment,
		name: z.string().describe('Name of the Email').optional(),
		subject: z.string().describe('Subject of the Email').optional(),
		language: z
			.string()
			.describe('The language code for the Email, such as en , fr , and so on')
			.optional(),
		lists: z
			.array(identifier)
			.describe('Segment IDs. Needed for emailType list')
			.optional(),
		isPublished: z
			.boolean()
			.describe(
				'true publishes it, false takes it offline. Mautic ignores it without the publish permission, so check the reply',
			)
			.optional(),
		category: identifier.describe('Category ID').optional(),
		fromAddress: z.string().describe('From Email address').optional(),
		fromName: z.string().describe('From name').optional(),
		replyToAddress: z.string().describe('Reply-to Email address').optional(),
		bccAddress: z.string().describe('BCC Email address').optional(),
		useOwnerAsMailer: z
			.boolean()
			.describe(
				'Contact owner mailer status - set to true to use the Contact owner as the mailer',
			)
			.optional(),
		utmTags: settings
			.describe('Associative array of Email UTM tags')
			.optional(),
		preheaderText: z
			.string()
			.describe('Summary text that appears after the subject line')
			.optional(),
		customHtml: z
			.string()
			.describe('Custom HTML content of the Email')
			.optional(),
		plainText: z
			.string()
			.describe('Plain text version of the Email')
			.optional(),
		template: z.string().describe('Theme used to style the Email').optional(),
		emailType: z
			.string()
			.describe('Type of the Email - list or template')
			.optional(),
		publishUp: z
			.string()
			.describe('Activation date and time for the Email')
			.optional(),
		publishDown: z
			.string()
			.describe('Deactivation date and time for the Email')
			.optional(),
		publicPreview: z.boolean().describe('Public preview status').optional(),
		assetAttachments: z
			.array(identifier)
			.describe('Asset IDs to attach')
			.optional(),
		unsubscribeForm: z
			.number()
			.int()
			.describe('ID of the Unsubscribe Form for the Email')
			.optional(),
		dynamicContent: z
			.array(z.union([identifier, settings]))
			.describe('Array of Dynamic Content variants')
			.optional(),
		headers: settings.optional(),
		sendToDnc: z
			.boolean()
			.describe(
				'Do Not Contact send status - set to true to send the Email to Contacts with Unsubscribed or Manual status, while still respecting Bounced status. Defaults to false .',
			)
			.optional(),
		settings: settings
			.describe(
				'Associative array of per-Email settings stored as key-value pairs',
			)
			.optional(),
	}),
	'emails.delete': z.strictObject({ id: segment }),
	'emails.send': z.strictObject({
		id: segment,
		lists: z
			.array(identifier)
			.min(1)
			.describe("Segment IDs, in place of the email's own")
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Most emails to send now')
			.optional(),
		batch: z.number().int().min(1).describe('Emails per batch').optional(),
	}),
	'emails.sendToContact': z.strictObject({
		id: segment,
		contactId: segment,
		tokens: settings
			.describe('Values for tokens, such as {"{custom}":"text"}')
			.optional(),
	}),
	'emails.logReply': z.strictObject({ trackingHash: segment }),
	'textMessages.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'textMessages.get': z.strictObject({ id: segment }),
	'textMessages.create': z.strictObject({
		name: z.string().describe('Title of the SMS'),
		message: z.string().describe('Message of the SMS'),
		publishUp: z
			.string()
			.nullable()
			.describe('Date/time when the SMS should gets published')
			.optional(),
		publishDown: z
			.string()
			.nullable()
			.describe('Date/time the SMS should gets unpublished')
			.optional(),
		language: z.string().describe('Language locale of the SMS').optional(),
		smsType: z
			.enum(['template', 'list'])
			.describe('template for campaigns, list for segments')
			.optional(),
		lists: z.array(identifier).describe('Segment IDs').optional(),
	}),
	'textMessages.update': z.strictObject({
		id: segment,
		name: z.string().describe('Title of the SMS').optional(),
		message: z.string().describe('Message of the SMS').optional(),
		isPublished: z
			.boolean()
			.describe(
				'true publishes it, false takes it offline. Mautic ignores it without the publish permission, so check the reply',
			)
			.optional(),
		publishUp: z
			.string()
			.nullable()
			.describe('Date/time when the SMS should gets published')
			.optional(),
		publishDown: z
			.string()
			.nullable()
			.describe('Date/time the SMS should gets unpublished')
			.optional(),
		language: z.string().describe('Language locale of the SMS').optional(),
		smsType: z
			.enum(['template', 'list'])
			.describe('template for campaigns, list for segments')
			.optional(),
		lists: z.array(identifier).describe('Segment IDs').optional(),
	}),
	'textMessages.delete': z.strictObject({ id: segment }),
	'textMessages.send': z.strictObject({ id: segment, contactId: segment }),
	'notifications.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'notifications.get': z.strictObject({ id: segment }),
	'notifications.create': z.strictObject({
		name: z.string().describe('Title of the notification'),
		heading: z.string().describe('Heading of the notification'),
		message: z.string().describe('Message of the notification'),
		url: z
			.string()
			.describe('URL to go to when the notification gets clicked')
			.optional(),
		publishUp: z
			.string()
			.nullable()
			.describe('Notification publish date/time')
			.optional(),
		publishDown: z
			.string()
			.nullable()
			.describe('Notification unpublish date/time')
			.optional(),
		language: z
			.string()
			.describe('Language locale of the notification')
			.optional(),
	}),
	'notifications.update': z.strictObject({
		id: segment,
		name: z.string().describe('Title of the notification').optional(),
		heading: z.string().describe('Heading of the notification').optional(),
		message: z.string().describe('Message of the notification').optional(),
		url: z
			.string()
			.describe('URL to go to when the notification gets clicked')
			.optional(),
		isPublished: z
			.boolean()
			.describe(
				'true publishes it, false takes it offline. Mautic ignores it without the publish permission, so check the reply',
			)
			.optional(),
		publishUp: z
			.string()
			.nullable()
			.describe('Notification publish date/time')
			.optional(),
		publishDown: z
			.string()
			.nullable()
			.describe('Notification unpublish date/time')
			.optional(),
		language: z
			.string()
			.describe('Language locale of the notification')
			.optional(),
	}),
	'notifications.delete': z.strictObject({ id: segment }),
	'tweets.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'tweets.get': z.strictObject({ id: segment }),
	'tweets.create': z.strictObject({
		name: z.string().describe('Title of the Tweet. Required.'),
		text: z
			.string()
			.describe(
				'Message content of the Tweet. Maximum 280 characters. Required.',
			),
		description: z
			.string()
			.describe('Internal description for the Tweet')
			.optional(),
		publishUp: z
			.string()
			.describe('Activation date and time for the Tweet')
			.optional(),
		publishDown: z
			.string()
			.describe('Deactivation date and time for the Tweet')
			.optional(),
		language: z
			.string()
			.describe('The language code for the Tweet, such as en , fr , and so on')
			.optional(),
		category: z
			.number()
			.int()
			.describe('ID of the Category for the Tweet')
			.optional(),
		asset: z
			.number()
			.int()
			.describe('ID of an Asset to link to the Tweet')
			.optional(),
		page: z
			.number()
			.int()
			.describe('ID of a Page to link to the Tweet')
			.optional(),
	}),
	'tweets.update': z.strictObject({
		id: segment,
		name: z.string().describe('Title of the Tweet. Required.').optional(),
		text: z
			.string()
			.describe(
				'Message content of the Tweet. Maximum 280 characters. Required.',
			)
			.optional(),
		description: z
			.string()
			.describe('Internal description for the Tweet')
			.optional(),
		isPublished: z
			.boolean()
			.describe(
				'true publishes it, false takes it offline. Mautic ignores it without the publish permission, so check the reply',
			)
			.optional(),
		publishUp: z
			.string()
			.describe('Activation date and time for the Tweet')
			.optional(),
		publishDown: z
			.string()
			.describe('Deactivation date and time for the Tweet')
			.optional(),
		language: z
			.string()
			.describe('The language code for the Tweet, such as en , fr , and so on')
			.optional(),
		category: z
			.number()
			.int()
			.describe('ID of the Category for the Tweet')
			.optional(),
		asset: z
			.number()
			.int()
			.describe('ID of an Asset to link to the Tweet')
			.optional(),
		page: z
			.number()
			.int()
			.describe('ID of a Page to link to the Tweet')
			.optional(),
	}),
	'tweets.delete': z.strictObject({ id: segment }),
	'marketingMessages.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'marketingMessages.get': z.strictObject({ id: segment }),
	'marketingMessages.create': z.strictObject({
		name: z.string().min(1),
		description: z.string().optional(),
		channels: settings
			.describe(
				'By channel name, such as {"email":{"channelId":7,"isEnabled":true}}. The email, text or notification to send on each channel. Channels you leave out are turned off',
			)
			.optional(),
		category: identifier.describe('Category ID').optional(),
	}),
	'marketingMessages.update': z.strictObject({
		id: segment,
		name: z.string().min(1).optional(),
		description: z.string().optional(),
		channels: settings
			.describe(
				'By channel name, such as {"email":{"channelId":7,"isEnabled":true}}. The email, text or notification to send on each channel. Channels you leave out are turned off',
			)
			.optional(),
		category: identifier.describe('Category ID').optional(),
		isPublished: z
			.boolean()
			.describe(
				'true publishes it, false takes it offline. Mautic ignores it without the publish permission, so check the reply',
			)
			.optional(),
	}),
	'marketingMessages.delete': z.strictObject({ id: segment }),
	'dynamicContent.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'dynamicContent.get': z.strictObject({ id: segment }),
	'dynamicContent.create': z.strictObject({
		name: z.string().min(1),
		content: z.string().describe('HTML shown to visitors who match').optional(),
		slotName: z.string().describe('Where it appears').optional(),
		filters: z.array(settings).optional(),
		isCampaignBased: z.boolean().optional(),
		language: z.string().optional(),
		category: identifier.describe('Category ID').optional(),
	}),
	'dynamicContent.update': z.strictObject({
		id: segment,
		name: z.string().min(1).optional(),
		content: z.string().describe('HTML shown to visitors who match').optional(),
		slotName: z.string().describe('Where it appears').optional(),
		filters: z.array(settings).optional(),
		isCampaignBased: z.boolean().optional(),
		language: z.string().optional(),
		category: identifier.describe('Category ID').optional(),
		isPublished: z
			.boolean()
			.describe(
				'true publishes it, false takes it offline. Mautic ignores it without the publish permission, so check the reply',
			)
			.optional(),
	}),
	'dynamicContent.delete': z.strictObject({ id: segment }),
	'pages.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'pages.get': z.strictObject({ id: segment }),
	'pages.create': z.strictObject({
		title: z.string().min(1),
		alias: z.string().describe('Last part of its address').optional(),
		customHtml: z.string().optional(),
		template: z.string().describe('Theme name').optional(),
		language: z.string().optional(),
		metaDescription: z.string().optional(),
		redirectType: z.string().optional(),
		redirectUrl: z.string().optional(),
		category: identifier.describe('Category ID').optional(),
		publishUp: z.string().optional(),
		publishDown: z.string().optional(),
	}),
	'pages.update': z.strictObject({
		id: segment,
		title: z.string().min(1).optional(),
		alias: z.string().describe('Last part of its address').optional(),
		customHtml: z.string().optional(),
		template: z.string().describe('Theme name').optional(),
		language: z.string().optional(),
		metaDescription: z.string().optional(),
		redirectType: z.string().optional(),
		redirectUrl: z.string().optional(),
		category: identifier.describe('Category ID').optional(),
		publishUp: z.string().optional(),
		publishDown: z.string().optional(),
		isPublished: z
			.boolean()
			.describe(
				'true publishes it, false takes it offline. Mautic ignores it without the publish permission, so check the reply',
			)
			.optional(),
	}),
	'pages.delete': z.strictObject({ id: segment }),
	'focusItems.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'focusItems.get': z.strictObject({ id: segment }),
	'focusItems.create': z.strictObject({
		name: z.string().min(1),
		type: z
			.enum(['form', 'notice', 'link'])
			.describe('Collect data, show a notice, or drive traffic'),
		style: z.enum(['bar', 'modal', 'notification', 'page']),
		website: z.string().optional(),
		htmlMode: z.string().optional(),
		html: z.string().optional(),
		editor: z.string().optional(),
		form: identifier.describe('Form ID').optional(),
		properties: settings.optional(),
		utmTags: settings.optional(),
		category: identifier.describe('Category ID').optional(),
	}),
	'focusItems.update': z.strictObject({
		id: segment,
		name: z.string().min(1).optional(),
		type: z
			.enum(['form', 'notice', 'link'])
			.describe('Collect data, show a notice, or drive traffic')
			.optional(),
		style: z.enum(['bar', 'modal', 'notification', 'page']).optional(),
		website: z.string().optional(),
		htmlMode: z.string().optional(),
		html: z.string().optional(),
		editor: z.string().optional(),
		form: identifier.describe('Form ID').optional(),
		properties: settings.optional(),
		utmTags: settings.optional(),
		category: identifier.describe('Category ID').optional(),
		isPublished: z
			.boolean()
			.describe(
				'true publishes it, false takes it offline. Mautic ignores it without the publish permission, so check the reply',
			)
			.optional(),
	}),
	'focusItems.delete': z.strictObject({ id: segment }),
	'focusItems.getScript': z.strictObject({ id: segment }),
	'forms.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'forms.get': z.strictObject({ id: segment }),
	'forms.create': z.strictObject({
		name: z.string().describe('Form name'),
		postActionProperty: z
			.string()
			.describe('Message or address for postAction')
			.optional(),
		fields: z
			.array(settings)
			.describe('Fields, each with label, type and mappedField')
			.optional(),
		actions: z
			.array(settings)
			.describe('What happens on a submission, each with type and properties')
			.optional(),
		formType: z
			.string()
			.describe(
				'Type of the Form - standalone or campaign Warning Mautic deprecates formType since Mautic 7.1 and removes it in Mautic 8. When you upgrade to Mautic 8, update your code as described in the UPGRADE-8.0.md guide .',
			)
			.optional(),
		postAction: z
			.string()
			.describe(
				'Action to perform after submission. Must be one of: return : no action taken redirect : redirects to a specified URL message : displays a success message',
			)
			.optional(),
		submissionLimit: z
			.number()
			.int()
			.describe(
				'Maximum number of submissions allowed for the Form. When the Form reaches this limit, it stops accepting new submissions',
			)
			.optional(),
		submissionLimitMessage: z
			.string()
			.describe(
				'Custom message displayed when the Form reaches its submission limit',
			)
			.optional(),
	}),
	'forms.update': z.strictObject({
		id: segment,
		name: z.string().describe('Form name').optional(),
		postActionProperty: z
			.string()
			.describe('Message or address for postAction')
			.optional(),
		fields: z
			.array(settings)
			.describe('Fields, each with label, type and mappedField')
			.optional(),
		actions: z
			.array(settings)
			.describe('What happens on a submission, each with type and properties')
			.optional(),
		formType: z
			.string()
			.describe(
				'Type of the Form - standalone or campaign Warning Mautic deprecates formType since Mautic 7.1 and removes it in Mautic 8. When you upgrade to Mautic 8, update your code as described in the UPGRADE-8.0.md guide .',
			)
			.optional(),
		postAction: z
			.string()
			.describe(
				'Action to perform after submission. Must be one of: return : no action taken redirect : redirects to a specified URL message : displays a success message',
			)
			.optional(),
		isPublished: z
			.boolean()
			.describe(
				'true publishes it, false takes it offline. Mautic ignores it without the publish permission, so check the reply',
			)
			.optional(),
		submissionLimit: z
			.number()
			.int()
			.describe(
				'Maximum number of submissions allowed for the Form. When the Form reaches this limit, it stops accepting new submissions',
			)
			.optional(),
		submissionLimitMessage: z
			.string()
			.describe(
				'Custom message displayed when the Form reaches its submission limit',
			)
			.optional(),
		description: z.string().optional(),
	}),
	'forms.delete': z.strictObject({ id: segment }),
	'forms.listSubmissions': z.strictObject({
		id: segment,
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		where: z
			.array(settings)
			.describe(
				'Filters, such as [{"col":"dateAdded","expr":"gt","val":"2026-01-01"}]',
			)
			.optional(),
		order: z
			.array(settings)
			.describe('Sorting, such as [{"col":"dateAdded","dir":"desc"}]')
			.optional(),
	}),
	'forms.getSubmission': z.strictObject({ id: segment, submissionId: segment }),
	'forms.listContactSubmissions': z.strictObject({
		id: segment,
		contactId: segment,
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
	}),
	'forms.deleteFields': z.strictObject({
		id: segment,
		fields: z.array(identifier).min(1).describe('IDs from forms.get'),
	}),
	'forms.deleteActions': z.strictObject({
		id: segment,
		actions: z.array(identifier).min(1).describe('IDs from forms.get'),
	}),
	'assets.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'assets.get': z.strictObject({ id: segment }),
	'assets.create': z.strictObject({
		title: z.string().describe('Asset title'),
		storageLocation: z.enum(['local', 'remote']),
		file: z
			.string()
			.describe(
				'Web address for storageLocation remote, or the file name from files.upload for local',
			),
		description: z.string().optional(),
		category: identifier.describe('Category ID').optional(),
		language: z.string().optional(),
	}),
	'assets.update': z
		.strictObject({
			id: segment,
			title: z.string().describe('Asset title').optional(),
			storageLocation: z.enum(['local', 'remote']).optional(),
			file: z
				.string()
				.describe(
					'Web address for storageLocation remote, or the file name from files.upload for local',
				)
				.optional(),
			description: z.string().optional(),
			category: identifier.describe('Category ID').optional(),
			language: z.string().optional(),
			isPublished: z
				.boolean()
				.describe(
					'true publishes it, false takes it offline. Mautic ignores it without the publish permission, so check the reply',
				)
				.optional(),
		})
		.refine(
			(v) =>
				!v.file ||
				v.storageLocation === 'local' ||
				(v.storageLocation === 'remote' && v.title),
			{ message: 'Send storageLocation with file, and title too for remote' },
		),
	'assets.delete': z.strictObject({ id: segment }),
	'files.list': z.strictObject({
		dir: segment.describe(
			'media for assets, or images. Subfolders follow a dot, such as images.logos',
		),
	}),
	'files.upload': z.strictObject({
		dir: segment.describe(
			'media for assets, or images. Subfolders follow a dot, such as images.logos',
		),
		file: FileInputSchema,
	}),
	'files.delete': z.strictObject({
		dir: segment.describe(
			'media for assets, or images. Subfolders follow a dot, such as images.logos',
		),
		file: segment,
	}),
	'themes.list': z.strictObject({}),
	'themes.download': z.strictObject({
		theme: segment.describe('Theme key from themes.list'),
	}),
	'themes.install': z.strictObject({ file: FileInputSchema }),
	'themes.delete': z.strictObject({
		theme: segment.describe('Theme key from themes.list'),
	}),
	'notes.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'notes.get': z.strictObject({ id: segment }),
	'notes.create': z.strictObject({
		lead: identifier.describe('Contact ID'),
		text: z.string().min(1),
		type: z.enum(['general', 'email', 'call', 'meeting']).optional(),
		dateTime: z.string().optional(),
	}),
	'notes.update': z.strictObject({
		id: segment,
		lead: identifier.describe('Contact ID').optional(),
		text: z.string().min(1).optional(),
		type: z.enum(['general', 'email', 'call', 'meeting']).optional(),
		dateTime: z.string().optional(),
	}),
	'notes.delete': z.strictObject({ id: segment }),
	'tags.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'tags.get': z.strictObject({ id: segment }),
	'tags.create': z.strictObject({
		tag: z.string().min(1),
		description: z.string().optional(),
	}),
	'tags.update': z.strictObject({
		id: segment,
		tag: z.string().min(1).optional(),
		description: z.string().optional(),
	}),
	'tags.delete': z.strictObject({ id: segment }),
	'stages.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'stages.get': z.strictObject({ id: segment }),
	'stages.create': z.strictObject({
		name: z.string().describe('Stage name'),
		weight: z
			.number()
			.int()
			.describe(
				'Stage weight. Each Stage must have a unique weight. The request fails with 400 Bad Request when the weight matches another Stage.',
			)
			.optional(),
		description: z.string().describe('Description of the Stage').optional(),
		isPublished: z
			.boolean()
			.describe(
				'Stage publication status - set to false to turn it off. When not set, it defaults to active.',
			)
			.optional(),
		category: identifier.describe('Category ID').optional(),
		publishUp: z
			.string()
			.describe('Activation date and time for the Stage')
			.optional(),
		publishDown: z
			.string()
			.describe('Deactivation date and time for the Stage')
			.optional(),
	}),
	'stages.update': z.strictObject({
		id: segment,
		name: z.string().describe('Stage name').optional(),
		weight: z
			.number()
			.int()
			.describe(
				'Stage weight. Each Stage must have a unique weight. The request fails with 400 Bad Request when the weight matches another Stage.',
			)
			.optional(),
		description: z.string().describe('Description of the Stage').optional(),
		isPublished: z
			.boolean()
			.describe('Stage publication status - set to false to turn it off')
			.optional(),
		category: identifier.describe('Category ID').optional(),
		publishUp: z
			.string()
			.describe('Activation date and time for the Stage')
			.optional(),
		publishDown: z
			.string()
			.describe('Deactivation date and time for the Stage')
			.optional(),
	}),
	'stages.delete': z.strictObject({ id: segment }),
	'stages.addContact': z.strictObject({ id: segment, contactId: segment }),
	'stages.removeContact': z.strictObject({ id: segment, contactId: segment }),
	'categories.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'categories.get': z.strictObject({ id: segment }),
	'categories.create': z.strictObject({
		title: z.string().min(1),
		bundle: z
			.string()
			.describe('What it sorts, such as email, page, asset or global'),
		description: z.string().optional(),
		color: z.string().describe('Such as b36262').optional(),
	}),
	'categories.update': z.strictObject({
		id: segment,
		title: z.string().min(1).optional(),
		bundle: z
			.string()
			.describe('What it sorts, such as email, page, asset or global')
			.optional(),
		description: z.string().optional(),
		color: z.string().describe('Such as b36262').optional(),
	}),
	'categories.delete': z.strictObject({ id: segment }),
	'devices.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'devices.get': z.strictObject({ id: segment }),
	'devices.create': z.strictObject({
		device: z.string().describe('desktop, smartphone and so on'),
		deviceOsName: z.string().optional(),
		deviceBrand: z.string().optional(),
		deviceModel: z.string().optional(),
		lead: identifier.describe('Contact ID'),
	}),
	'devices.update': z.strictObject({
		id: segment,
		device: z.string().describe('desktop, smartphone and so on').optional(),
		deviceOsName: z.string().optional(),
		deviceBrand: z.string().optional(),
		deviceModel: z.string().optional(),
		lead: identifier.describe('Contact ID').optional(),
	}),
	'devices.delete': z.strictObject({ id: segment }),
	'customFields.list': z.strictObject({
		object: z.enum(['contact', 'company']).describe('Whose fields'),
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'customFields.get': z.strictObject({
		object: z.enum(['contact', 'company']).describe('Whose fields'),
		id: segment,
	}),
	'customFields.create': z.strictObject({
		object: z.enum(['contact', 'company']).describe('Whose fields'),
		label: z.string().describe('Name of the field'),
		alias: z
			.string()
			.describe(
				'Unique alias of the field used in the Form Field name attributes',
			)
			.optional(),
		description: z
			.string()
			.nullable()
			.describe('Description of the field')
			.optional(),
		type: z.string().describe('Field type'),
		group: z
			.string()
			.describe('Group of the fields where the field belongs')
			.optional(),
		order: z.number().int().describe('Order number of the field').optional(),
		defaultValue: z.string().describe('Default value of the field').optional(),
		isRequired: z
			.boolean()
			.describe('true if this is a required field')
			.optional(),
		properties: settings.optional(),
	}),
	'customFields.update': z.strictObject({
		object: z.enum(['contact', 'company']).describe('Whose fields'),
		id: segment,
		label: z.string().describe('Name of the field').optional(),
		alias: z
			.string()
			.describe(
				'Unique alias of the field used in the Form Field name attributes',
			)
			.optional(),
		description: z
			.string()
			.nullable()
			.describe('Description of the field')
			.optional(),
		type: z.string().describe('Field type').optional(),
		group: z
			.string()
			.describe('Group of the fields where the field belongs')
			.optional(),
		order: z.number().int().describe('Order number of the field').optional(),
		defaultValue: z.string().describe('Default value of the field').optional(),
		isRequired: z
			.boolean()
			.describe('true if this is a required field')
			.optional(),
		isPubliclyUpdatable: z
			.boolean()
			.describe(
				'true if public requests can change the field value - the tracking pixel query for example',
			)
			.optional(),
		isUniqueIdentifier: z
			.boolean()
			.describe(
				'true if the field is unique identifier and so the Contacts should merge if the value of this field is the same',
			)
			.optional(),
		properties: settings.optional(),
	}),
	'customFields.delete': z.strictObject({
		object: z.enum(['contact', 'company']).describe('Whose fields'),
		id: segment,
	}),
	'pointActions.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'pointActions.get': z.strictObject({ id: segment }),
	'pointActions.create': z.strictObject({
		name: z.string().min(1),
		type: z.string().describe('A type from pointActions.listTypes'),
		delta: z.number().int().describe('Points to add or take off'),
		description: z.string().optional(),
		properties: settings.optional(),
		repeatable: z.boolean().optional(),
		category: identifier.describe('Category ID').optional(),
	}),
	'pointActions.update': z.strictObject({
		id: segment,
		name: z.string().min(1).optional(),
		type: z.string().describe('A type from pointActions.listTypes').optional(),
		delta: z.number().int().describe('Points to add or take off').optional(),
		description: z.string().optional(),
		properties: settings.optional(),
		repeatable: z.boolean().optional(),
		category: identifier.describe('Category ID').optional(),
		isPublished: z
			.boolean()
			.describe(
				'true publishes it, false takes it offline. Mautic ignores it without the publish permission, so check the reply',
			)
			.optional(),
	}),
	'pointActions.delete': z.strictObject({ id: segment }),
	'pointActions.listTypes': z.strictObject({}),
	'pointTriggers.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'pointTriggers.get': z.strictObject({ id: segment }),
	'pointTriggers.create': z.strictObject({
		name: z.string().min(1),
		points: z.number().int().describe('Points needed'),
		description: z.string().optional(),
		color: z.string().optional(),
		triggerExistingLeads: z
			.boolean()
			.describe('Also run for contacts who already have the points')
			.optional(),
		events: z
			.array(settings)
			.describe('What it does, each with name, type and properties')
			.optional(),
		category: identifier.describe('Category ID').optional(),
	}),
	'pointTriggers.update': z.strictObject({
		id: segment,
		name: z.string().min(1).optional(),
		points: z.number().int().describe('Points needed').optional(),
		description: z.string().optional(),
		color: z.string().optional(),
		triggerExistingLeads: z
			.boolean()
			.describe('Also run for contacts who already have the points')
			.optional(),
		events: z
			.array(settings)
			.describe('What it does, each with name, type and properties')
			.optional(),
		category: identifier.describe('Category ID').optional(),
		isPublished: z
			.boolean()
			.describe(
				'true publishes it, false takes it offline. Mautic ignores it without the publish permission, so check the reply',
			)
			.optional(),
	}),
	'pointTriggers.delete': z.strictObject({ id: segment }),
	'pointTriggers.listEventTypes': z.strictObject({}),
	'pointGroups.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'pointGroups.get': z.strictObject({ id: segment }),
	'pointGroups.create': z.strictObject({
		name: z.string().min(1),
		description: z.string().optional(),
	}),
	'pointGroups.update': z.strictObject({
		id: segment,
		name: z.string().min(1).optional(),
		description: z.string().optional(),
	}),
	'pointGroups.delete': z.strictObject({ id: segment }),
	'pointInsights.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'pointInsights.get': z.strictObject({ id: segment }),
	'pointInsights.create': z.strictObject({
		name: z.string().describe('Point Insight name.'),
		description: z
			.string()
			.describe('A description of the Point Insight')
			.optional(),
		insightType: z
			.string()
			.describe('Type of comparison. Defaults to compare_point_groups')
			.optional(),
		insightAction: z
			.string()
			.describe('Action taken with the result. Defaults to set_custom_field')
			.optional(),
		customField: z
			.string()
			.describe(
				'Alias of the text Custom Field that receives the winning Point Group',
			)
			.optional(),
		pointGroups: z
			.array(identifier)
			.describe('Point groups to compare')
			.optional(),
	}),
	'pointInsights.update': z.strictObject({
		id: segment,
		name: z.string().describe('Point Insight name.').optional(),
		description: z
			.string()
			.describe('A description of the Point Insight')
			.optional(),
		insightType: z
			.string()
			.describe('Type of comparison. Defaults to compare_point_groups')
			.optional(),
		insightAction: z
			.string()
			.describe('Action taken with the result. Defaults to set_custom_field')
			.optional(),
		customField: z
			.string()
			.describe(
				'Alias of the text Custom Field that receives the winning Point Group',
			)
			.optional(),
		pointGroups: z
			.array(identifier)
			.describe('Point groups to compare')
			.optional(),
	}),
	'pointInsights.delete': z.strictObject({ id: segment }),
	'reports.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'reports.create': z.strictObject({
		name: z.string().describe('The Report name'),
		description: z.string().describe('The Report description').optional(),
		system: z
			.boolean()
			.describe(
				'If true then the Report is visible to all Users. If false then only creator can see this Report',
			)
			.optional(),
		source: z.string().describe('Report data source type'),
		columns: z
			.array(z.string().min(1))
			.describe('Columns such as es.date_sent')
			.optional(),
		filters: z
			.array(
				z.strictObject({
					column: z.string().min(1),
					condition: z.string().min(1),
					value: z
						.union([
							z.string(),
							z.number(),
							z.boolean(),
							z.array(z.union([z.string(), z.number()])),
							z.null(),
						])
						.optional(),
					glue: z.enum(['and', 'or']).optional(),
					dynamic: z.union([z.boolean(), z.number()]).nullable().optional(),
				}),
			)
			.describe('Such as [{"column":"es.is_read","condition":"eq","value":1}]')
			.optional(),
		tableOrder: z
			.array(
				z.strictObject({
					column: z.string().min(1),
					direction: z.enum(['ASC', 'DESC']),
				}),
			)
			.describe('Such as [{"column":"es.date_sent","direction":"ASC"}]')
			.optional(),
		graphs: z
			.array(z.string().min(1))
			.describe("Graphs to show. The API doesn't return them")
			.optional(),
		groupBy: z
			.array(z.string().min(1))
			.describe('Columns to group by')
			.optional(),
		settings: z
			.strictObject({
				showGraphsAboveTable: z.boolean().optional(),
				showDynamicFilters: z.boolean().optional(),
				hideDateRangeFilter: z.boolean().optional(),
			})
			.optional(),
		aggregators: z
			.array(
				z.strictObject({
					column: z.string().min(1),
					function: z.enum(['COUNT', 'AVG', 'SUM', 'MIN', 'MAX']),
				}),
			)
			.describe(
				'A figure per group, such as [{"column":"es.id","function":"COUNT"}]',
			)
			.optional(),
	}),
	'reports.update': z.strictObject({
		id: segment,
		name: z.string().describe('The Report name').optional(),
		description: z.string().describe('The Report description').optional(),
		system: z
			.boolean()
			.describe(
				'If true then the Report is visible to all Users. If false then only creator can see this Report',
			)
			.optional(),
		isScheduled: z
			.boolean()
			.describe('Scheduled Reports send Report Emails as the User defines')
			.optional(),
		source: z.string().describe('Report data source type').optional(),
		columns: z
			.array(z.string().min(1))
			.describe('Columns such as es.date_sent')
			.optional(),
		filters: z
			.array(
				z.strictObject({
					column: z.string().min(1),
					condition: z.string().min(1),
					value: z
						.union([
							z.string(),
							z.number(),
							z.boolean(),
							z.array(z.union([z.string(), z.number()])),
							z.null(),
						])
						.optional(),
					glue: z.enum(['and', 'or']).optional(),
					dynamic: z.union([z.boolean(), z.number()]).nullable().optional(),
				}),
			)
			.describe('Such as [{"column":"es.is_read","condition":"eq","value":1}]')
			.optional(),
		tableOrder: z
			.array(
				z.strictObject({
					column: z.string().min(1),
					direction: z.enum(['ASC', 'DESC']),
				}),
			)
			.describe('Such as [{"column":"es.date_sent","direction":"ASC"}]')
			.optional(),
		graphs: z
			.array(z.string().min(1))
			.describe("Graphs to show. The API doesn't return them")
			.optional(),
		groupBy: z
			.array(z.string().min(1))
			.describe('Columns to group by')
			.optional(),
		settings: z
			.strictObject({
				showGraphsAboveTable: z.boolean().optional(),
				showDynamicFilters: z.boolean().optional(),
				hideDateRangeFilter: z.boolean().optional(),
			})
			.optional(),
		aggregators: z
			.array(
				z.strictObject({
					column: z.string().min(1),
					function: z.enum(['COUNT', 'AVG', 'SUM', 'MIN', 'MAX']),
				}),
			)
			.describe(
				'A figure per group, such as [{"column":"es.id","function":"COUNT"}]',
			)
			.optional(),
		scheduleUnit: z
			.string()
			.nullable()
			.describe('Unit for the scheduler')
			.optional(),
		toAddress: z
			.string()
			.nullable()
			.describe('Email address for the scheduler')
			.optional(),
		scheduleDay: z
			.string()
			.nullable()
			.describe('Day for the scheduler')
			.optional(),
		scheduleMonthFrequency: z
			.string()
			.nullable()
			.describe('Frequency for the scheduler')
			.optional(),
	}),
	'reports.delete': z.strictObject({ id: segment }),
	'reports.run': z.strictObject({
		id: segment,
		dateFrom: z.string().describe('Such as 2026-11-01').optional(),
		dateTo: z.string().optional(),
		page: z.number().int().min(1).optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
	}),
	'stats.listTables': z.strictObject({}),
	'stats.get': z.strictObject({
		table: segment.describe('A name from stats.listTables'),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		order: z
			.array(settings)
			.describe('Such as [{"col":"id","dir":"desc"}]')
			.optional(),
		where: z
			.array(settings)
			.describe('Such as [{"col":"lead_id","expr":"eq","val":47}]')
			.optional(),
	}),
	'dashboard.listWidgets': z.strictObject({}),
	'dashboard.get': z.strictObject({
		type: segment.describe('A key from dashboard.listWidgets'),
		dateFrom: z.string().describe('Such as 2026-11-01').optional(),
		dateTo: z.string().optional(),
		timeUnit: z.string().describe('i, H, d, W, m, q or Y').optional(),
		timezone: z.string().optional(),
		dateFormat: z.string().optional(),
		dataFormat: z.enum(['map', 'raw']).optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		filter: settings.optional(),
	}),
	'users.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'users.get': z.strictObject({ id: segment }),
	'users.create': z.strictObject({
		firstName: z.string().describe('First name of the User'),
		lastName: z.string().describe('Last name of the User'),
		username: z.string().describe('Must be unique. Username for login'),
		email: z.string().describe('Must be unique. Email address of the User'),
		plainPassword: z
			.strictObject({ password: z.string().min(1), confirm: z.string().min(1) })
			.describe('The password, twice'),
		role: identifier.describe('Role ID'),
		timezone: z.string().describe('Timezone preference of the User').optional(),
		locale: z
			.string()
			.describe('Language or locale preference of the User')
			.optional(),
		isPublished: z
			.boolean()
			.describe(
				'User publication status. Set to false to turn off the User account - true by default',
			)
			.optional(),
		position: z.string().describe('Job position or title').optional(),
		signature: z.string().describe('Email signature in HTML format').optional(),
	}),
	'users.update': z.strictObject({
		id: segment,
		firstName: z.string().describe('First name of the User').optional(),
		lastName: z.string().describe('Last name of the User').optional(),
		email: z
			.string()
			.describe('Must be unique. Email address of the User')
			.optional(),
		role: identifier.describe('Role ID').optional(),
		timezone: z.string().describe('Timezone preference of the User').optional(),
		locale: z
			.string()
			.describe('Language or locale preference of the User')
			.optional(),
		isPublished: z
			.boolean()
			.describe(
				'User publication status. Set to false to turn off the User account',
			)
			.optional(),
		position: z.string().describe('Job position or title').optional(),
		signature: z.string().describe('Email signature in HTML format').optional(),
	}),
	'users.delete': z.strictObject({ id: segment }),
	'users.me': z.strictObject({}),
	'users.listRoles': z.strictObject({
		filter: z.string().describe('Text in the name').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
	}),
	'users.checkPermissions': z.strictObject({
		id: segment,
		permissions: z
			.array(z.string().min(1))
			.min(1)
			.describe('Such as user:users:view'),
	}),
	'roles.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'roles.get': z.strictObject({ id: segment }),
	'roles.create': z.strictObject({
		name: z.string().describe('Name of the Role'),
		description: z.string().describe('Description of the Role').optional(),
		isAdmin: z
			.boolean()
			.describe(
				'Admin status - set to true to give the Role full system access. Defaults to false',
			)
			.optional(),
		rawPermissions: z
			.record(z.string(), z.array(z.string().min(1)))
			.describe('Rights by area, such as {"email:emails":["viewown"]}')
			.optional(),
	}),
	'roles.update': z.strictObject({
		id: segment,
		name: z.string().describe('Name of the Role').optional(),
		description: z.string().describe('Description of the Role').optional(),
		isAdmin: z
			.boolean()
			.describe(
				'Admin status - set to true to give the Role full system access. Defaults to false',
			)
			.optional(),
		rawPermissions: z
			.record(z.string(), z.array(z.string().min(1)))
			.describe('Rights by area, such as {"email:emails":["viewown"]}')
			.optional(),
	}),
	'roles.delete': z.strictObject({ id: segment }),
	'webhooks.list': z.strictObject({
		search: z
			.string()
			.describe('Text or a Mautic search command, such as name:Sales')
			.optional(),
		start: z.number().int().min(0).describe('Rows to skip').optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, 30 by default')
			.optional(),
		orderBy: z
			.string()
			.describe('Column to sort by, such as date_added')
			.optional(),
		orderByDir: z.enum(['asc', 'desc']).optional(),
		published: z.boolean().describe('Only published items').optional(),
		minimal: z.boolean().describe('Leave out nested lists').optional(),
	}),
	'webhooks.get': z.strictObject({ id: segment }),
	'webhooks.create': z.strictObject({
		name: z.string().describe('Name of the Webhook'),
		webhookUrl: z
			.string()
			.describe('The URL that receives the Webhook payload'),
		triggers: z
			.array(z.string().min(1))
			.min(1)
			.describe('Event names from webhooks.listTriggers'),
		description: z.string().describe('Description of the Webhook').optional(),
		secret: z
			.string()
			.describe('Secret used for Webhook authentication or verification')
			.optional(),
		isPublished: z.boolean().describe('Webhook publication status').optional(),
		eventsOrderbyDir: z
			.string()
			.describe('Order direction for events - asc or desc')
			.optional(),
		category: identifier.describe('Category ID').optional(),
	}),
	'webhooks.update': z.strictObject({
		id: segment,
		name: z.string().describe('Name of the Webhook').optional(),
		webhookUrl: z
			.string()
			.describe('The URL that receives the Webhook payload')
			.optional(),
		triggers: z
			.array(z.string().min(1))
			.min(1)
			.describe('Event names from webhooks.listTriggers')
			.optional(),
		description: z.string().describe('Description of the Webhook').optional(),
		secret: z
			.string()
			.describe('Secret used for Webhook authentication or verification')
			.optional(),
		isPublished: z.boolean().describe('Webhook publication status').optional(),
		eventsOrderbyDir: z
			.string()
			.describe('Order direction for events - asc or desc')
			.optional(),
		category: identifier.describe('Category ID').optional(),
	}),
	'webhooks.delete': z.strictObject({ id: segment }),
	'webhooks.listTriggers': z.strictObject({}),
} as const;

export const mauticEndpointOutputSchemas = {
	'contacts.list': z.looseObject({
		total: numeric.nullish(),
		contacts: listOf(Contact),
	}),
	'contacts.get': z.looseObject({ contact: Contact }),
	'contacts.create': z.looseObject({ contact: Contact }),
	'contacts.update': z.looseObject({ contact: Contact }),
	'contacts.delete': z.looseObject({ contact: Contact }),
	'contacts.updateAndMerge': z.looseObject({ contact: Contact }),
	'contacts.createMany': z.looseObject({
		contacts: listOf(Contact.nullable()),
		statusCodes: listOf(numeric).nullish(),
		errors: open.optional(),
	}),
	'contacts.updateMany': z.looseObject({
		contacts: listOf(Contact.nullable()),
		statusCodes: listOf(numeric).nullish(),
		errors: open.optional(),
	}),
	'contacts.deleteMany': z.looseObject({
		contacts: listOf(Contact.nullable()),
		statusCodes: listOf(numeric).nullish(),
		errors: open.optional(),
	}),
	'contacts.stopMessages': z.looseObject({
		contact: Contact.nullish(),
		channels: open.optional(),
	}),
	'contacts.allowMessages': z.looseObject({
		contact: Contact.nullish(),
		recordFound: flag.nullish(),
	}),
	'contacts.changePoints': z.looseObject({ success: flag.nullish() }),
	'contacts.changeGroupPoints': z.looseObject({
		groupScore: z
			.union([
				z.looseObject({
					score: numeric.nullish(),
					group: z
						.union([
							z.looseObject({ id: value.nullish(), name: text.nullish() }),
							none,
						])
						.nullish(),
				}),
				none,
			])
			.nullish(),
	}),
	'contacts.listGroupPoints': z.looseObject({
		total: numeric.nullish(),
		groupScores: listOf(
			z.looseObject({
				score: numeric.nullish(),
				group: z
					.union([
						z.looseObject({ id: value.nullish(), name: text.nullish() }),
						none,
					])
					.nullish(),
			}),
		),
	}),
	'contacts.getGroupPoints': z.looseObject({
		groupScore: z
			.union([
				z.looseObject({
					score: numeric.nullish(),
					group: z
						.union([
							z.looseObject({ id: value.nullish(), name: text.nullish() }),
							none,
						])
						.nullish(),
				}),
				none,
			])
			.nullish(),
	}),
	'contacts.listNotes': z.looseObject({
		total: numeric.nullish(),
		notes: listOf(
			z.looseObject({
				id: value.nullish(),
				text: text.nullish(),
				type: text.nullish(),
				dateTime: text.nullish(),
				isPublished: flag.nullish(),
				dateAdded: text.nullish(),
				createdBy: numeric.nullish(),
				createdByUser: text.nullish(),
				dateModified: text.nullish(),
				modifiedBy: numeric.nullish(),
				modifiedByUser: text.nullish(),
			}),
		),
	}),
	'contacts.listSegments': z.looseObject({
		total: numeric.nullish(),
		segments: listOf(
			z.looseObject({
				id: value.nullish(),
				name: text.nullish(),
				alias: text.nullish(),
			}),
		),
	}),
	'contacts.listCampaigns': z.looseObject({
		total: numeric.nullish(),
		campaigns: listOf(
			z.looseObject({
				id: value.nullish(),
				name: text.nullish(),
				dateAdded: text.nullish(),
				manuallyRemoved: flag.nullish(),
				manuallyAdded: flag.nullish(),
				list_membership: z.array(numeric).nullish(),
			}),
		),
	}),
	'contacts.listCompanies': z.looseObject({
		total: numeric.nullish(),
		companies: listOf(
			z.looseObject({
				company_id: value.nullish(),
				date_associated: text.nullish(),
				is_primary: text.nullish(),
				companyname: text.nullish(),
				companyemail: text.nullish(),
				companycity: text.nullish(),
				score: text.nullish(),
				date_added: text.nullish(),
			}),
		),
	}),
	'contacts.listDevices': z.looseObject({
		total: numeric.nullish(),
		devices: listOf(
			z.looseObject({
				id: value.nullish(),
				lead: entries.nullish(),
				clientInfo: entries.nullish(),
				device: text.nullish(),
				deviceOsName: text.nullish(),
				deviceOsShortName: text.nullish(),
				deviceOsPlatform: text.nullish(),
			}),
		),
	}),
	'contacts.listActivity': z.looseObject({
		total: numeric.nullish(),
		events: listOf(
			z.looseObject({
				event: text.nullish(),
				icon: text.nullish(),
				eventType: text.nullish(),
				eventPriority: numeric.nullish(),
				timestamp: text.nullish(),
				featured: flag.nullish(),
			}),
		),
	}),
	'contacts.listAllActivity': z.looseObject({
		total: numeric.nullish(),
		events: listOf(
			z.looseObject({
				event: text.nullish(),
				eventId: value.nullish(),
				eventLabel: open.nullish(),
				eventType: text.nullish(),
				timestamp: text.nullish(),
				contactId: value.nullish(),
				details: open.nullish(),
			}),
		),
	}),
	'contacts.listOwners': listOf(
		z.looseObject({
			id: value.nullish(),
			firstName: text.nullish(),
			lastName: text.nullish(),
		}),
	),
	'contacts.listFields': listOf(
		z.looseObject({
			id: value.nullish(),
			label: text.nullish(),
			alias: text.nullish(),
			type: text.nullish(),
			group: text.nullish(),
			order: numeric.nullish(),
		}),
	),
	'contacts.listAvailableSegments': listOf(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			alias: text.nullish(),
		}),
	),
	'contacts.addUtmTags': z.looseObject({ contact: Contact }),
	'contacts.removeUtmTags': z.looseObject({ contact: Contact }),
	'companies.list': z.looseObject({
		total: numeric.nullish(),
		companies: listOf(Company),
	}),
	'companies.get': z.looseObject({ company: Company }),
	'companies.create': z.looseObject({ company: Company }),
	'companies.update': z.looseObject({ company: Company }),
	'companies.delete': z.looseObject({ company: Company }),
	'companies.addContact': z.looseObject({ success: flag.nullish() }),
	'companies.removeContact': z.looseObject({ success: flag.nullish() }),
	'segments.list': z.looseObject({
		total: numeric.nullish(),
		lists: listOf(Segment),
	}),
	'segments.get': z.looseObject({ list: Segment }),
	'segments.create': z.looseObject({ list: Segment }),
	'segments.update': z.looseObject({ list: Segment }),
	'segments.delete': z.looseObject({ list: Segment }),
	'segments.addContact': z.looseObject({ success: flag.nullish() }),
	'segments.addContacts': z.looseObject({
		success: flag.nullish(),
		details: listOf(z.looseObject({ success: flag.nullish() })).nullish(),
	}),
	'segments.removeContact': z.looseObject({ success: flag.nullish() }),
	'campaigns.list': z.looseObject({
		total: numeric.nullish(),
		campaigns: listOf(Campaign),
	}),
	'campaigns.get': z.looseObject({ campaign: Campaign }),
	'campaigns.create': z.looseObject({ campaign: Campaign }),
	'campaigns.update': z.looseObject({ campaign: Campaign }),
	'campaigns.delete': z.looseObject({ campaign: Campaign }),
	'campaigns.listContacts': z.looseObject({
		total: numeric.nullish(),
		contacts: listOf(
			z.looseObject({
				campaign_id: value.nullish(),
				lead_id: value.nullish(),
				date_added: text.nullish(),
				manually_removed: text.nullish(),
				manually_added: text.nullish(),
			}),
		),
	}),
	'campaigns.export': z.array(open),
	'campaigns.import': z.array(open),
	'campaigns.addContact': z.looseObject({ success: flag.nullish() }),
	'campaigns.removeContact': z.looseObject({ success: flag.nullish() }),
	'campaignEvents.list': z.looseObject({
		total: numeric.nullish(),
		events: listOf(Event),
	}),
	'campaignEvents.get': z.looseObject({ event: Event }),
	'campaignEvents.listForContact': z.looseObject({
		total: numeric.nullish(),
		events: listOf(CampaignEventLog),
	}),
	'campaignEvents.listForContactInCampaign': z.looseObject({
		total: numeric.nullish(),
		events: listOf(CampaignEventLog),
	}),
	'campaignEvents.reschedule': z.looseObject({
		message: z.string().nullish(),
		event: CampaignEventLog.nullish(),
	}),
	'emails.list': z.looseObject({
		total: numeric.nullish(),
		emails: listOf(Email),
	}),
	'emails.get': z.looseObject({ email: Email }),
	'emails.create': z.looseObject({ email: Email }),
	'emails.update': z.looseObject({ email: Email }),
	'emails.delete': z.looseObject({ email: Email }),
	'emails.send': z.looseObject({
		success: flag.nullish(),
		sentCount: numeric.nullish(),
		failedRecipients: open.optional(),
	}),
	'emails.sendToContact': z.looseObject({
		success: flag.nullish(),
		failed: open.optional(),
	}),
	'emails.logReply': z.looseObject({ success: flag.nullish() }),
	'textMessages.list': z.looseObject({
		total: numeric.nullish(),
		smses: listOf(TextMessage),
	}),
	'textMessages.get': z.looseObject({ sms: TextMessage }),
	'textMessages.create': z.looseObject({ sms: TextMessage }),
	'textMessages.update': z.looseObject({ sms: TextMessage }),
	'textMessages.delete': z.looseObject({ sms: TextMessage }),
	'textMessages.send': z.looseObject({
		success: flag.nullish(),
		status: z.string().nullish(),
	}),
	'notifications.list': z.looseObject({
		total: numeric.nullish(),
		notifications: listOf(Notification),
	}),
	'notifications.get': z.looseObject({ notification: Notification }),
	'notifications.create': z.looseObject({ notification: Notification }),
	'notifications.update': z.looseObject({ notification: Notification }),
	'notifications.delete': z.looseObject({ notification: Notification }),
	'tweets.list': z.looseObject({
		total: numeric.nullish(),
		tweets: listOf(Tweet),
	}),
	'tweets.get': z.looseObject({ tweet: Tweet }),
	'tweets.create': z.looseObject({ tweet: Tweet }),
	'tweets.update': z.looseObject({ tweet: Tweet }),
	'tweets.delete': z.looseObject({ tweet: Tweet }),
	'marketingMessages.list': z.looseObject({
		total: numeric.nullish(),
		messages: listOf(Message),
	}),
	'marketingMessages.get': z.looseObject({ message: Message }),
	'marketingMessages.create': z.looseObject({ message: Message }),
	'marketingMessages.update': z.looseObject({ message: Message }),
	'marketingMessages.delete': z.looseObject({ message: Message }),
	'dynamicContent.list': z.looseObject({
		total: numeric.nullish(),
		dynamicContents: listOf(DynamicContent),
	}),
	'dynamicContent.get': z.looseObject({ dynamicContent: DynamicContent }),
	'dynamicContent.create': z.looseObject({ dynamicContent: DynamicContent }),
	'dynamicContent.update': z.looseObject({ dynamicContent: DynamicContent }),
	'dynamicContent.delete': z.looseObject({ dynamicContent: DynamicContent }),
	'pages.list': z.looseObject({
		total: numeric.nullish(),
		pages: listOf(Page),
	}),
	'pages.get': z.looseObject({ page: Page }),
	'pages.create': z.looseObject({ page: Page }),
	'pages.update': z.looseObject({ page: Page }),
	'pages.delete': z.looseObject({ page: Page }),
	'focusItems.list': z.looseObject({
		total: numeric.nullish(),
		focus: listOf(Focus),
	}),
	'focusItems.get': z.looseObject({ focus: Focus }),
	'focusItems.create': z.looseObject({ focus: Focus }),
	'focusItems.update': z.looseObject({ focus: Focus }),
	'focusItems.delete': z.looseObject({ focus: Focus }),
	'focusItems.getScript': open,
	'forms.list': z.looseObject({
		total: numeric.nullish(),
		forms: listOf(Form),
	}),
	'forms.get': z.looseObject({ form: Form }),
	'forms.create': z.looseObject({ form: Form }),
	'forms.update': z.looseObject({ form: Form }),
	'forms.delete': z.looseObject({ form: Form }),
	'forms.listSubmissions': z.looseObject({
		total: numeric.nullish(),
		submissions: listOf(FormSubmission),
	}),
	'forms.getSubmission': z.looseObject({ submission: FormSubmission }),
	'forms.listContactSubmissions': z.looseObject({
		total: numeric.nullish(),
		submissions: listOf(FormSubmission),
	}),
	'forms.deleteFields': z.looseObject({ form: Form.nullish() }),
	'forms.deleteActions': z.looseObject({ form: Form.nullish() }),
	'assets.list': z.looseObject({
		total: numeric.nullish(),
		assets: listOf(Asset),
	}),
	'assets.get': z.looseObject({ asset: Asset }),
	'assets.create': z.looseObject({ asset: Asset }),
	'assets.update': z.looseObject({ asset: Asset }),
	'assets.delete': z.looseObject({ asset: Asset }),
	'files.list': z.looseObject({ files: listOf(open) }),
	'files.upload': z.looseObject({
		file: z.looseObject({
			name: z.string().nullish(),
			link: z.string().nullish(),
		}),
	}),
	'files.delete': z.looseObject({ success: flag.nullish() }),
	'themes.list': z.looseObject({
		themes: listOf(
			z.looseObject({
				name: z.string().nullish(),
				key: z.string().nullish(),
				config: open.optional(),
			}),
		),
	}),
	'themes.download': FileOutputSchema,
	'themes.install': z.looseObject({ success: flag.nullish() }),
	'themes.delete': z.looseObject({ success: flag.nullish() }),
	'notes.list': z.looseObject({
		total: numeric.nullish(),
		notes: listOf(Note),
	}),
	'notes.get': z.looseObject({ note: Note }),
	'notes.create': z.looseObject({ note: Note }),
	'notes.update': z.looseObject({ note: Note }),
	'notes.delete': z.looseObject({ note: Note }),
	'tags.list': z.looseObject({ total: numeric.nullish(), tags: listOf(Tag) }),
	'tags.get': z.looseObject({ tag: Tag }),
	'tags.create': z.looseObject({ tag: Tag }),
	'tags.update': z.looseObject({ tag: Tag }),
	'tags.delete': z.looseObject({ tag: Tag }),
	'stages.list': z.looseObject({
		total: numeric.nullish(),
		stages: listOf(Stage),
	}),
	'stages.get': z.looseObject({ stage: Stage }),
	'stages.create': z.looseObject({ stage: Stage }),
	'stages.update': z.looseObject({ stage: Stage }),
	'stages.delete': z.looseObject({ stage: Stage }),
	'stages.addContact': z.looseObject({ success: flag.nullish() }),
	'stages.removeContact': z.looseObject({ success: flag.nullish() }),
	'categories.list': z.looseObject({
		total: numeric.nullish(),
		categories: listOf(Category),
	}),
	'categories.get': z.looseObject({ category: Category }),
	'categories.create': z.looseObject({ category: Category }),
	'categories.update': z.looseObject({ category: Category }),
	'categories.delete': z.looseObject({ category: Category }),
	'devices.list': z.looseObject({
		total: numeric.nullish(),
		devices: listOf(Device),
	}),
	'devices.get': z.looseObject({ device: Device }),
	'devices.create': z.looseObject({ device: Device }),
	'devices.update': z.looseObject({ device: Device }),
	'devices.delete': z.looseObject({ device: Device }),
	'customFields.list': z.looseObject({
		total: numeric.nullish(),
		fields: listOf(Field),
	}),
	'customFields.get': z.looseObject({ field: Field }),
	'customFields.create': z.looseObject({ field: Field }),
	'customFields.update': z.looseObject({ field: Field }),
	'customFields.delete': z.looseObject({ field: Field }),
	'pointActions.list': z.looseObject({
		total: numeric.nullish(),
		points: listOf(Point),
	}),
	'pointActions.get': z.looseObject({ point: Point }),
	'pointActions.create': z.looseObject({ point: Point }),
	'pointActions.update': z.looseObject({ point: Point }),
	'pointActions.delete': z.looseObject({ point: Point }),
	'pointActions.listTypes': z.looseObject({
		pointActionTypes: listOf(open).nullish(),
	}),
	'pointTriggers.list': z.looseObject({
		total: numeric.nullish(),
		triggers: listOf(Trigger),
	}),
	'pointTriggers.get': z.looseObject({ trigger: Trigger }),
	'pointTriggers.create': z.looseObject({ trigger: Trigger }),
	'pointTriggers.update': z.looseObject({ trigger: Trigger }),
	'pointTriggers.delete': z.looseObject({ trigger: Trigger }),
	'pointTriggers.listEventTypes': z.looseObject({
		eventTypes: listOf(open).nullish(),
	}),
	'pointGroups.list': z.looseObject({
		total: numeric.nullish(),
		pointGroups: listOf(PointGroup),
	}),
	'pointGroups.get': z.looseObject({ pointGroup: PointGroup }),
	'pointGroups.create': z.looseObject({ pointGroup: PointGroup }),
	'pointGroups.update': z.looseObject({ pointGroup: PointGroup }),
	'pointGroups.delete': z.looseObject({ pointGroup: PointGroup }),
	'pointInsights.list': z.looseObject({
		total: numeric.nullish(),
		insights: listOf(Insight),
	}),
	'pointInsights.get': z.looseObject({ insight: Insight }),
	'pointInsights.create': z.looseObject({ insight: Insight }),
	'pointInsights.update': z.looseObject({ insight: Insight }),
	'pointInsights.delete': z.looseObject({ insight: Insight }),
	'reports.list': z.looseObject({
		total: numeric.nullish(),
		reports: listOf(Report),
	}),
	'reports.create': z.looseObject({ report: Report }),
	'reports.update': z.looseObject({ report: Report }),
	'reports.delete': z.looseObject({ report: Report }),
	'reports.run': z.looseObject({
		totalResults: numeric.nullish(),
		data: listOf(z.record(z.string(), open)),
		report: Report.nullish(),
	}),
	'stats.listTables': z.looseObject({ availableTables: listOf(z.string()) }),
	'stats.get': z.looseObject({
		total: numeric.nullish(),
		stats: listOf(z.record(z.string(), open)),
	}),
	'dashboard.listWidgets': z.looseObject({
		success: flag.nullish(),
		types: listOf(open).nullish(),
	}),
	'dashboard.get': z.looseObject({
		success: flag.nullish(),
		data: open.optional(),
	}),
	'users.list': z.looseObject({
		total: numeric.nullish(),
		users: listOf(User),
	}),
	'users.get': z.looseObject({ user: User }),
	'users.create': z.looseObject({ user: User }),
	'users.update': z.looseObject({ user: User }),
	'users.delete': z.looseObject({ user: User }),
	'users.me': User,
	'users.listRoles': listOf(
		z.looseObject({ id: value.nullish(), name: z.string().nullish() }),
	),
	'users.checkPermissions': z.record(z.string(), flag),
	'roles.list': z.looseObject({
		total: numeric.nullish(),
		roles: listOf(Role),
	}),
	'roles.get': z.looseObject({ role: Role }),
	'roles.create': z.looseObject({ role: Role }),
	'roles.update': z.looseObject({ role: Role }),
	'roles.delete': z.looseObject({ role: Role }),
	'webhooks.list': z.looseObject({
		total: numeric.nullish(),
		hooks: listOf(Webhook),
	}),
	'webhooks.get': z.looseObject({ hook: Webhook }),
	'webhooks.create': z.looseObject({ hook: Webhook }),
	'webhooks.update': z.looseObject({ hook: Webhook }),
	'webhooks.delete': z.looseObject({ hook: Webhook }),
	'webhooks.listTriggers': z.looseObject({
		triggers: listOf(
			z.looseObject({
				label: z.string().nullish(),
				description: z.string().nullish(),
			}),
		),
	}),
} as const;
