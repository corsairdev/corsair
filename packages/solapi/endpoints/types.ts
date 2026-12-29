import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One path segment. encodeURIComponent handles the rest.
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) && !/[\\/\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const moment = z
	.string()
	.regex(/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?$/)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// z.json() stands for fields that SOLAPI shows only as null, or as an object without saying what is in it.
// SOLAPI takes digits only: 01012345678, not 010-1234-5678.
const digits = z
	.string()
	.regex(/^\d{3,15}$/)
	.describe('Digits only, without dashes or a country code.');
const id = z.string().min(1);
const next = {
	startKey: id.optional().describe('nextKey of the page before.'),
	limit: z.number().int().min(1).max(500).optional().describe('20 by default.'),
};
// Channels and brand templates name the next page startKey in the reply too.
const nextStart = {
	...next,
	startKey: id.optional().describe('startKey of the page before.'),
};
const period = {
	startDate: moment.optional(),
	endDate: moment.optional(),
	dateType: z.enum(['CREATED', 'UPDATED']).optional(),
};
const created = {
	createdFrom: moment.optional().describe('Made at this time or later.'),
	createdTo: moment.optional().describe('Made at this time or earlier.'),
};
const links = {
	linkMo: z.string().nullable().optional().describe('For phones.'),
	linkPc: z.string().nullable().optional().describe('For computers.'),
	linkAnd: z.string().nullable().optional(),
	linkIos: z.string().nullable().optional(),
	chatExtra: z.string().nullable().optional(),
	targetOut: z.boolean().optional(),
};
const kakaoButton = z.strictObject({
	buttonName: z.string(),
	buttonType: z
		.string()
		.describe('WL web link, AL app link, AC add the channel, and others.'),
	...links,
});
const quickReply = z.strictObject({
	name: z.string(),
	linkType: z.string(),
	...links,
});
const highlight = z.strictObject({
	title: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	imageId: id.nullable().optional(),
});
const itemList = z.strictObject({
	list: z
		.array(
			z.strictObject({ title: z.string().optional(), description: z.string() }),
		)
		.nullable()
		.optional(),
	summary: z
		.strictObject({
			title: z.string().optional(),
			description: z.string().optional(),
		})
		.nullable()
		.optional(),
});
const variables = z.record(z.string(), z.string());
const FALLBACK =
	'true keeps SOLAPI from sending a paid text message when this one fails. From servers outside Korea it has to be true.';
// SOLAPI describes the parts of a brand message only by example, and they differ by chatBubbleType.
const brandPart = z.json();
const kakaoOptions = z.strictObject({
	pfId: id.describe('The channelId from channels.list.'),
	templateId: id
		.optional()
		.describe('From templates.listSendable or brandTemplates.listSendable.'),
	variables: variables
		.optional()
		.describe('Values for the template, such as {"#{name}": "Sam"}.'),
	disableSms: z.boolean().optional().describe(FALLBACK),
	adFlag: z.boolean().optional().describe('Marks it as advertising.'),
	title: z.string().optional(),
	header: z.string().optional(),
	highlight: highlight.optional(),
	item: itemList.optional(),
	buttons: z.array(kakaoButton).optional(),
	quickReplies: z.array(quickReply).max(10).optional(),
	imageId: id.optional(),
	bms: z
		.strictObject({
			targeting: z
				.enum(['M', 'N', 'I'])
				.describe(
					'Who gets a brand message: M people who agreed to marketing, N the same without channel friends, I channel friends.',
				),
			chatBubbleType: z
				.string()
				.optional()
				.describe('For a brand message without a template, such as TEXT.'),
			adult: z.boolean().optional(),
			header: z.string().optional(),
			imageId: id.optional(),
			imageLink: z.string().optional(),
			additionalContent: z.string().optional(),
			content: z.string().optional(),
			carousel: brandPart.optional(),
			mainWideItem: brandPart.optional(),
			subWideItemList: brandPart.optional(),
			buttons: brandPart.optional(),
			commerce: brandPart.optional(),
			coupon: brandPart.optional(),
			video: brandPart.optional(),
		})
		.optional(),
});
const customFields = z
	.record(z.string().max(30), z.string().max(1000))
	.optional();
const outgoing = {
	to: digits,
	from: digits
		.optional()
		.describe(
			'A number from senderNumbers.listActive. Text, voice and fax messages need it.',
		),
	text: z
		.string()
		.optional()
		.describe('Up to 90 bytes go as SMS, longer ones as LMS.'),
	subject: z.string().max(40).optional().describe('For LMS, MMS and fax.'),
	type: z
		.enum([
			'SMS',
			'LMS',
			'MMS',
			'ATA',
			'CTA',
			'CTI',
			'NSA',
			'RCS_SMS',
			'RCS_LMS',
			'RCS_MMS',
			'RCS_TPL',
			'RCS_ITPL',
			'RCS_LTPL',
			'FAX',
			'VOICE',
			'BMS_TEXT',
			'BMS_IMAGE',
			'BMS_WIDE',
			'BMS_WIDE_ITEM_LIST',
			'BMS_CAROUSEL_FEED',
			'BMS_PREMIUM_VIDEO',
			'BMS_COMMERCE',
			'BMS_CAROUSEL_COMMERCE',
			'BMS_FREE',
		])
		.optional()
		.describe(
			'Chosen from the content when you leave it out. ATA is AlimTalk and BMS a brand message.',
		),
	country: z
		.string()
		.regex(/^\d{1,4}$/)
		.optional()
		.describe('82 by default.'),
	imageId: id
		.optional()
		.describe('A picture for MMS, from files.upload with type MMS.'),
	kakaoOptions: kakaoOptions.optional(),
	naverOptions: z
		.strictObject({
			talkId: id,
			templateId: id,
			disableSms: z.boolean().optional().describe(FALLBACK),
			variables: variables.optional(),
			buttons: z.array(z.json()).optional(),
		})
		.optional(),
	rcsOptions: z
		.strictObject({
			brandId: id.optional(),
			templateId: id.optional(),
			copyAllowed: z.boolean().optional(),
			variables: variables.optional(),
			mmsType: z
				.enum(['M3', 'S3', 'M4', 'S4', 'M5', 'S5', 'M6', 'S6'])
				.optional(),
			commercialType: z
				.boolean()
				.optional()
				.describe('Marks it as advertising.'),
			disableSms: z.boolean().optional().describe(FALLBACK),
			additionalBody: z.array(z.json()).optional(),
			buttons: z.array(z.json()).optional(),
		})
		.optional(),
	faxOptions: z
		.strictObject({
			fileIds: z
				.array(id)
				.min(1)
				.describe('From files.upload with type FAX. Each file costs one fax.'),
		})
		.optional(),
	voiceOptions: z
		.strictObject({
			voiceType: z.enum(['MALE', 'FEMALE']).optional(),
			headerMessage: z.string().max(135).optional(),
			tailMessage: z.string().max(135).optional(),
			replyRange: z.number().int().min(1).max(9).optional(),
			counselorNumber: digits
				.optional()
				.describe('Pressing 0 connects the call to this number.'),
		})
		.optional(),
	autoTypeDetect: z.boolean().optional(),
	customFields: customFields.describe(
		'Your own notes, returned with the message.',
	),
};
const message = z.strictObject({
	...outgoing,
	replacements: z
		.array(z.strictObject(outgoing).partial())
		.max(3)
		.optional()
		.describe('Messages to try, in order, when this one fails.'),
});
const sent = z.looseObject({
	messageId: z.string().nullish(),
	groupId: z.string().nullish(),
	to: z.string().nullish(),
	from: z.string().nullish(),
	text: z.string().nullish(),
	type: z.string().nullish(),
	status: z.string().nullish().describe('PENDING, SENDING or COMPLETE.'),
	statusCode: z
		.string()
		.nullish()
		.describe('2000 is accepted, 4000 delivered.'),
	reason: z.string().nullish(),
	replacement: z.boolean().nullish(),
	dateCreated: z.string().nullish(),
	dateReceived: z.string().nullish(),
	customFields: z.json().nullish(),
	kakaoOptions: z.json().nullish(),
	log: z.array(z.json()).nullish(),
});
const accepted = z.looseObject({
	messageId: z.string().nullish(),
	to: z.string().nullish(),
	statusCode: z.string().nullish(),
	statusMessage: z.string().nullish(),
});
const paging = {
	startKey: z.string().nullish(),
	nextKey: z
		.string()
		.nullish()
		.describe(
			'Pass it as startKey for the next page. Missing on the last one.',
		),
	limit: numeric.nullish(),
};
// How many messages of each type.
const counts = z.record(z.string(), numeric).nullish();
const templateBody = {
	content: z
		.string()
		.min(1)
		.max(1000)
		.describe('The text, with variables such as #{name}.'),
	categoryCode: z.string().min(1).describe('From templates.listCategories.'),
	buttons: z.array(kakaoButton).optional(),
	quickReplies: z.array(quickReply).optional(),
	messageType: z
		.enum(['BA', 'EX', 'AD', 'MI'])
		.optional()
		.describe(
			'BA basic, EX with extra text, AD asks to add the channel, MI both.',
		),
	emphasizeType: z.enum(['NONE', 'TEXT', 'IMAGE', 'ITEM_LIST']).optional(),
	header: z.string().max(16).nullable().optional(),
	highlight: highlight.optional(),
	item: itemList.optional(),
	extra: z.string().max(500).nullable().optional(),
	ad: z.string().max(80).nullable().optional(),
	emphasizeTitle: z.string().max(50).nullable().optional(),
	emphasizeSubtitle: z.string().max(50).nullable().optional(),
	securityFlag: z.boolean().optional().describe('true hides it on computers.'),
	imageId: id
		.nullable()
		.optional()
		.describe('From files.upload with type ATA.'),
};
const brandBody = {
	chatBubbleType: z.enum([
		'TEXT',
		'IMAGE',
		'WIDE',
		'WIDE_ITEM_LIST',
		'CAROUSEL_FEED',
		'COMMERCE',
		'CAROUSEL_COMMERCE',
		'PREMIUM_VIDEO',
	]),
	name: z.string().max(100).optional(),
	content: z.string().max(400).nullable().optional(),
	adult: z.boolean().optional(),
	header: z.string().max(20).nullable().optional(),
	imageId: id
		.nullable()
		.optional()
		.describe('From files.upload with type BMS or BMS_WIDE.'),
	imageLink: z.string().max(500).nullable().optional(),
	additionalContent: z.string().nullable().optional(),
	carousel: brandPart.optional(),
	mainWideItem: brandPart.optional(),
	subWideItemList: brandPart.optional(),
	commerce: brandPart.optional(),
	coupon: brandPart.optional(),
	video: brandPart.optional(),
	buttons: z
		.array(
			z.strictObject({
				name: z.string(),
				linkType: z.string(),
				linkMobile: z.string().nullable().optional(),
				linkPc: z.string().nullable().optional(),
				linkAndroid: z.string().nullable().optional(),
				linkIos: z.string().nullable().optional(),
			}),
		)
		.optional(),
};
const oneOwner = (a?: string | null, b?: string | null) =>
	Boolean(a) !== Boolean(b);
const group = z.looseObject({
	groupId: reference.nullish(),
	accountId: reference.nullish(),
	apiVersion: z.string().nullish(),
	serviceMethod: z.string().nullish(),
	status: z.string().nullish(),
	sdkVersion: z.string().nullish(),
	osPlatform: z.string().nullish(),
	strict: z.boolean().nullish(),
	prepaid: z.boolean().nullish(),
	allowDuplicates: z.boolean().nullish(),
	isRefunded: z.boolean().nullish(),
	flagUpdated: z.boolean().nullish(),
	masterAccountId: z.json().nullish(),
	customFields: z.json().nullish(),
	hint: z.json().nullish(),
	dateSent: z.string().nullish(),
	scheduledDate: z.json().nullish(),
	dateCompleted: z.json().nullish(),
	dateCreated: z.string().nullish(),
	dateUpdated: z.string().nullish(),
	count: z
		.looseObject({
			total: numeric.nullish(),
			sentTotal: numeric.nullish(),
			sentFailed: numeric.nullish(),
			sentSuccess: numeric.nullish(),
			sentPending: numeric.nullish(),
			sentReplacement: numeric.nullish(),
			refund: numeric.nullish(),
			registeredFailed: numeric.nullish(),
			registeredSuccess: numeric.nullish(),
		})
		.nullish(),
	countForCharge: z.json().nullish(),
	balance: z
		.looseObject({
			requested: numeric.nullish(),
			replacement: numeric.nullish(),
			additional: numeric.nullish(),
			refund: numeric.nullish(),
			sum: numeric.nullish(),
		})
		.nullish(),
	point: z
		.looseObject({
			requested: numeric.nullish(),
			replacement: numeric.nullish(),
			additional: numeric.nullish(),
			refund: numeric.nullish(),
			sum: numeric.nullish(),
		})
		.nullish(),
	app: z.json().nullish(),
	log: z.json().nullish(),
	price: z.json().nullish(),
});
const template = z.looseObject({
	templateId: reference.nullish(),
	name: z.string().nullish(),
	channelId: reference.nullish(),
	channelGroupId: z.json().nullish(),
	assignType: z.string().nullish(),
	accountId: reference.nullish(),
	securityFlag: z.boolean().nullish(),
	categoryCode: z.string().nullish(),
	isHidden: z.boolean().nullish(),
	isDeleted: z.boolean().nullish(),
	content: z.string().nullish(),
	buttons: z
		.array(
			z.looseObject({
				buttonType: z.string().nullish(),
				buttonName: z.string().nullish(),
				linkMo: z.string().nullish(),
				linkPc: z.string().nullish(),
				linkAnd: z.string().nullish(),
				linkIos: z.string().nullish(),
				chatExtra: z.json().nullish(),
				targetOut: z.boolean().nullish(),
			}),
		)
		.nullish(),
	quickReplies: z.array(z.json()).nullish(),
	highlight: z.record(z.string(), z.json()).nullish(),
	item: z
		.looseObject({
			list: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
			summary: z
				.looseObject({
					title: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	comments: z
		.array(
			z.looseObject({
				content: z.string().nullish(),
				dateCreated: z.string().nullish(),
			}),
		)
		.nullish(),
	code: z.string().nullish(),
	commentable: z.boolean().nullish(),
	status: z.string().nullish(),
	messageType: z.string().nullish(),
	emphasizeType: z.string().nullish(),
	extra: z.string().nullish(),
	ad: z.string().nullish(),
	emphasizeTitle: z.string().nullish(),
	emphasizeSubtitle: z.string().nullish(),
	imageId: reference.nullish(),
	header: z.string().nullish(),
	dateCreated: z.string().nullish(),
	dateUpdated: z.string().nullish(),
	variables: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
});
const brandTemplate = z.looseObject({
	brandTemplateId: reference.nullish(),
	accountId: reference.nullish(),
	name: z.string().nullish(),
	pfId: reference.nullish(),
	pfGroupId: z.json().nullish(),
	assignType: z.string().nullish(),
	chatBubbleType: z.string().nullish(),
	content: z.json().nullish(),
	header: z.string().nullish(),
	imageId: reference.nullish(),
	imageLink: z.string().nullish(),
	additionalContent: z.string().nullish(),
	adult: z.boolean().nullish(),
	allowCopy: z.boolean().nullish(),
	isDeleted: z.boolean().nullish(),
	buttons: z.json().nullish(),
	coupon: z.json().nullish(),
	carousel: z.json().nullish(),
	mainWideItem: z.json().nullish(),
	subWideItemList: z.json().nullish(),
	video: z.json().nullish(),
	commerce: z.json().nullish(),
	codes: z.json().nullish(),
	variables: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
	dateCreated: z.string().nullish(),
	dateUpdated: z.string().nullish(),
});
const file = z.looseObject({
	fileId: reference.nullish(),
	accountId: reference.nullish(),
	name: z.string().nullish(),
	originalName: z.string().nullish(),
	url: z.string().nullish(),
	type: z.string().nullish(),
	link: z.string().nullish(),
	width: numeric.nullish(),
	height: numeric.nullish(),
	fileSize: numeric.nullish(),
	references: z.array(z.json()).nullish(),
	dateCreated: z.string().nullish(),
	dateUpdated: z.string().nullish(),
});
const channel = z.looseObject({
	channelId: reference.nullish(),
	searchId: reference.nullish(),
	accountId: reference.nullish(),
	phoneNumber: z.string().nullish(),
	sharedAccountIds: z.array(z.json()).nullish(),
	isBrand: z.boolean().nullish(),
	channelName: z.string().nullish(),
	dateCreated: z.string().nullish(),
	dateUpdated: z.string().nullish(),
});
const numbers = z.looseObject({
	accountId: reference.nullish(),
	limit: numeric.nullish(),
	senderIds: z
		.array(
			z.looseObject({
				handleKey: z.string().nullish(),
				phoneNumber: z.string().nullish(),
				status: z.string().nullish(),
				method: z.json().nullish(),
				expireAt: z.json().nullish(),
				necessaryMeasures: z.array(z.string()).nullish(),
				consignment: z.boolean().nullish(),
				approvalDocuments: z.json().nullish(),
				unlockDuplicate: z.json().nullish(),
				dateCreated: z.string().nullish(),
				dateUpdated: z.string().nullish(),
			}),
		)
		.nullish(),
	limitationDocuments: z.array(z.json()).nullish(),
	dateCreated: z.string().nullish(),
	dateUpdated: z.string().nullish(),
});
const activeNumber = z.looseObject({
	handleKey: z.string().nullish(),
	phoneNumber: z.string().nullish(),
	status: z.string().nullish(),
	method: z.string().nullish(),
	expireAt: z.string().nullish(),
	dateCreated: z.string().nullish(),
	dateUpdated: z.string().nullish(),
});
const alias = z.looseObject({
	accountId: reference.nullish(),
	memberId: reference.nullish(),
	senderId: reference.nullish(),
	extraInfo: z.looseObject({ alias: z.string().nullish() }).nullish(),
	dateCreated: z.string().nullish(),
	dateUpdated: z.string().nullish(),
});
const rate = z.looseObject({
	countryId: reference.nullish(),
	countryName: z.string().nullish(),
	serviceMethod: z.string().nullish(),
	sms: numeric.nullish(),
	lms: numeric.nullish(),
	mms: numeric.nullish(),
	ata: numeric.nullish(),
	cta: numeric.nullish(),
	cti: numeric.nullish(),
	dateCreated: z.string().nullish(),
	dateUpdated: z.string().nullish(),
});
const history = z.looseObject({
	historyId: reference.nullish(),
	accountId: reference.nullish(),
	oldBalance: numeric.nullish(),
	newBalance: numeric.nullish(),
	oldPoint: numeric.nullish(),
	newPoint: numeric.nullish(),
	balanceAmount: numeric.nullish(),
	pointAmount: numeric.nullish(),
	paymentAmount: numeric.nullish(),
	type: z.string().nullish(),
	groupId: reference.nullish(),
	memo: z.string().nullish(),
	rechargeMethod: z.json().nullish(),
	serviceMethod: z.string().nullish(),
	chargedMethod: z.json().nullish(),
	paymentMethod: z.json().nullish(),
	masterAccountId: z.json().nullish(),
	dateCreated: z.string().nullish(),
});

export const solapiEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'balance.get': z.strictObject({}),
	'balance.listHistory': z.strictObject({
		...next,
		...created,
		type: z.string().optional(),
		groupId: id.optional(),
	}),
	'balance.listTopUps': z.strictObject({
		...next,
		...created,
		type: z.string().optional(),
		groupId: id.optional(),
	}),
	'prices.get': z.strictObject({
		countryId: z.string().optional().describe('82 by default.'),
		serviceMethod: z
			.enum(['MT', 'AUTH'])
			.optional()
			.describe('MT for messages, AUTH for login codes.'),
	}),
	'prices.listByCountry': z.strictObject({
		countryId: z.string().optional(),
		serviceMethod: z
			.enum(['MT', 'AUTH'])
			.optional()
			.describe('MT for messages, AUTH for login codes.'),
		offset: z.number().int().min(0).optional(),
		limit: z.number().int().min(1).optional().describe('20 by default.'),
	}),
	'messages.send': z.strictObject({
		body: z.strictObject({
			messages: z.array(message).min(1).max(10000),
			scheduledDate: moment
				.optional()
				.describe('Send then. A time that has passed sends at once.'),
			strict: z
				.boolean()
				.optional()
				.describe(
					'Refuse messages with odd characters or a wrong template instead of fixing them.',
				),
			allowDuplicates: z
				.boolean()
				.optional()
				.describe('Allow the same number more than once.'),
			showMessageList: z
				.boolean()
				.optional()
				.describe('Return the ID of every message.'),
		}),
	}),
	'messages.list': z.strictObject({
		...next,
		...period,
		messageId: id.optional(),
		groupId: id.optional(),
		to: digits.optional(),
		from: digits.optional(),
		type: z.string().optional(),
		statusCode: z
			.string()
			.regex(/^\d{4}$/)
			.optional()
			.describe('4000 is delivered.'),
	}),
	'statistics.get': z.strictObject({
		startDate: moment.optional(),
		endDate: moment.optional(),
	}),
	'statistics.listDaily': z.strictObject({
		startDate: moment.optional(),
		endDate: moment.optional(),
		offset: z.number().int().min(0).optional(),
		limit: z.number().int().min(1).optional().describe('20 by default.'),
	}),
	'groups.list': z.strictObject({ ...next, ...period }),
	'groups.get': z.strictObject({ groupId: segment }),
	'groups.create': z.strictObject({
		body: z.strictObject({
			strict: z
				.boolean()
				.optional()
				.describe(
					'Refuse messages with odd characters or a wrong template instead of fixing them.',
				),
			allowDuplicates: z
				.boolean()
				.optional()
				.describe('Allow the same number more than once.'),
			customFields,
		}),
	}),
	'groups.listMessages': z.strictObject({ groupId: segment, ...next }),
	'groups.addMessages': z.strictObject({
		groupId: segment,
		body: z.strictObject({ messages: z.array(message).min(1).max(10000) }),
	}),
	'groups.removeMessages': z.strictObject({
		groupId: segment,
		body: z.strictObject({ messageIds: z.array(id).min(1) }),
	}),
	'groups.send': z.strictObject({ groupId: segment }),
	'groups.schedule': z.strictObject({
		groupId: segment,
		body: z.strictObject({
			scheduledDate: moment.describe(
				'With its time zone, such as 2026-06-01T09:00:00+09:00.',
			),
		}),
	}),
	'groups.cancelSchedule': z.strictObject({ groupId: segment }),
	'groups.delete': z.strictObject({ groupId: segment }),
	'senderNumbers.list': z.strictObject({}),
	'senderNumbers.listActive': z.strictObject({}),
	'senderNumbers.check': z.strictObject({ phoneNumber: digits }),
	'senderNumbers.register': z.strictObject({
		body: z.strictObject({
			phoneNumber: z.string().regex(/^\d{8,12}$/),
			documentList: z
				.strictObject({
					certificateDocument: z.array(id).optional(),
					employmentCertificate: id.optional(),
				})
				.optional(),
		}),
	}),
	'senderNumbers.setStatus': z.strictObject({
		phoneNumber: digits,
		body: z.strictObject({ status: z.enum(['ACTIVE', 'INACTIVE']) }),
	}),
	'senderNumbers.delete': z.strictObject({ phoneNumber: digits }),
	'senderAliases.list': z.strictObject({ senderId: digits.optional() }),
	'senderAliases.set': z.strictObject({
		body: z.strictObject({ senderId: digits, alias: z.string().min(1) }),
	}),
	'senderAliases.delete': z.strictObject({
		body: z.strictObject({ senderId: digits }),
	}),
	'channels.list': z.strictObject({
		...nextStart,
		...created,
		channelId: id.optional(),
		searchId: z.string().optional(),
		categoryCode: z.string().optional(),
		isMine: z.boolean().optional(),
	}),
	'channels.get': z.strictObject({ channelId: segment }),
	'channels.listCategories': z.strictObject({}),
	'channels.requestToken': z.strictObject({
		body: z.strictObject({
			searchId: z.string().min(1).describe('Such as @example.'),
			phoneNumber: digits,
		}),
	}),
	'channels.add': z.strictObject({
		body: z.strictObject({
			searchId: z.string().min(1),
			phoneNumber: digits,
			categoryCode: z.string().min(1).describe('From channels.listCategories.'),
			token: z.string().min(1).describe('The code from the phone.'),
		}),
	}),
	'channels.remove': z.strictObject({ channelId: segment }),
	'templates.list': z.strictObject({
		...next,
		...created,
		channelId: id.optional(),
		name: z.string().optional(),
		status: z
			.enum(['PENDING', 'INSPECTING', 'APPROVED', 'REJECTED'])
			.optional(),
		isHidden: z.boolean().optional(),
		isMine: z.boolean().optional(),
	}),
	'templates.get': z.strictObject({ templateId: segment }),
	'templates.listSendable': z.strictObject({
		channelId: id.optional(),
		templateId: id.optional(),
	}),
	'templates.listCategories': z.strictObject({}),
	'templates.create': z.strictObject({
		body: z
			.strictObject({
				channelId: id.optional(),
				channelGroupId: id.optional(),
				name: z.string().min(1),
				...templateBody,
			})
			.refine((v) => oneOwner(v.channelId, v.channelGroupId), {
				path: ['channelId'],
				message: 'Send either channelId or channelGroupId',
			}),
	}),
	'templates.update': z.strictObject({
		templateId: segment,
		body: z
			.strictObject({ name: z.string().min(1), ...templateBody })
			.partial()
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'templates.rename': z.strictObject({
		templateId: segment,
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'templates.requestReview': z.strictObject({
		templateId: segment,
		body: z.strictObject({ comment: z.string().optional() }).default({}),
	}),
	'templates.cancelReview': z.strictObject({ templateId: segment }),
	'templates.reactivate': z.strictObject({ templateId: segment }),
	'templates.delete': z.strictObject({ templateId: segment }),
	'brandTemplates.list': z.strictObject({
		...nextStart,
		...created,
		pfId: id.optional(),
		name: z.string().optional(),
		status: z.enum(['ACTIVE', 'INACTIVE', 'DELETED']).optional(),
	}),
	'brandTemplates.listSendable': z.strictObject({
		pfId: id.optional(),
		brandTemplateId: id.optional(),
	}),
	'brandTemplates.create': z.strictObject({
		body: z
			.strictObject({
				pfId: id.optional(),
				pfGroupId: id.optional(),
				...brandBody,
			})
			.refine((v) => oneOwner(v.pfId, v.pfGroupId), {
				path: ['pfId'],
				message: 'Send either pfId or pfGroupId',
			}),
	}),
	'brandTemplates.update': z.strictObject({
		brandTemplateId: segment,
		body: z.strictObject(brandBody),
	}),
	'brandTemplates.copy': z.strictObject({
		brandTemplateId: segment,
		body: z.strictObject({ pfId: id.describe('Your channel.') }),
	}),
	'brandTemplates.delete': z.strictObject({ brandTemplateId: segment }),
	'files.list': z.strictObject({
		...next,
		...created,
		type: z.string().optional(),
		name: z.string().optional(),
	}),
	'files.get': z.strictObject({ fileId: segment }),
	'files.delete': z.strictObject({ fileId: segment }),
};
export const solapiEndpointOutputSchemas = {
	'account.get': z.looseObject({
		memberId: z.string().nullish(),
		accountId: z.string().nullish(),
		name: z.string().nullish(),
		email: z.string().nullish(),
		status: z.string().nullish(),
	}),
	'balance.get': z.looseObject({
		accountId: reference.nullish(),
		balance: numeric.nullish(),
		point: numeric.nullish(),
		minimumCash: numeric.nullish(),
		rechargeTo: numeric.nullish(),
		autoRecharge: numeric.nullish(),
		lowBalanceAlert: z
			.looseObject({
				notificationBalance: z.string().nullish(),
				currentBalance: z.json().nullish(),
				balances: z.array(numeric).nullish(),
				channels: z.array(z.string()).nullish(),
				enabled: z.boolean().nullish(),
			})
			.nullish(),
		deposit: numeric.nullish(),
		balanceOnly: numeric.nullish(),
	}),
	'balance.listHistory': z.looseObject({
		...paging,
		historyList: z.array(history),
	}),
	'balance.listTopUps': z.looseObject({
		...paging,
		historyList: z.array(history),
	}),
	'prices.get': rate,
	'prices.listByCountry': z.array(rate),
	'messages.send': z.looseObject({
		groupInfo: group,
		failedMessageList: z.array(accepted).nullish(),
		messageList: z.array(accepted).nullish(),
	}),
	'messages.list': z.looseObject({
		...paging,
		messageList: z.record(z.string(), sent),
	}),
	'statistics.get': z.looseObject({
		balance: numeric.nullish(),
		point: numeric.nullish(),
		dailyTotalCountAvg: numeric.nullish(),
		dailySuccessedCountAvg: numeric.nullish(),
		dailyFailedCountAvg: numeric.nullish(),
		total: counts,
		successed: counts,
		failed: counts,
		monthPeriod: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					balance: numeric.nullish(),
					total: counts,
					successed: counts,
					failed: counts,
				}),
			)
			.nullish(),
	}),
	'statistics.listDaily': z.array(
		z.looseObject({
			date: z.string().nullish(),
			count: z.record(z.string(), counts).nullish(),
			balance: numeric.nullish(),
			point: numeric.nullish(),
			refund: z
				.looseObject({ balance: numeric.nullish(), point: numeric.nullish() })
				.nullish(),
		}),
	),
	'groups.list': z.looseObject({
		...paging,
		groupList: z.record(z.string(), group),
	}),
	'groups.get': group,
	'groups.create': group,
	'groups.listMessages': z.looseObject({
		...paging,
		messageList: z.record(z.string(), sent),
	}),
	'groups.addMessages': z.looseObject({
		errorCount: numeric.nullish(),
		resultList: z.array(accepted).nullish(),
	}),
	'groups.removeMessages': z.looseObject({
		groupId: z.string().nullish(),
		errorCount: numeric.nullish(),
		resultList: z
			.array(
				z.looseObject({
					messageId: z.string().nullish(),
					resultCode: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'groups.send': group,
	'groups.schedule': group,
	'groups.cancelSchedule': group,
	'groups.delete': group,
	'senderNumbers.list': numbers,
	'senderNumbers.listActive': z.array(activeNumber),
	'senderNumbers.check': z.looseObject({ duplicateNumber: z.boolean() }),
	'senderNumbers.register': numbers,
	'senderNumbers.setStatus': numbers,
	'senderNumbers.delete': numbers,
	'senderAliases.list': z.looseObject({ list: z.array(alias) }),
	'senderAliases.set': alias,
	'senderAliases.delete': z.looseObject({}),
	'channels.list': z.looseObject({
		channelList: z.array(channel),
		startKey: z.string().nullish(),
		nextKey: z.string().nullish(),
	}),
	'channels.get': channel,
	'channels.listCategories': z.array(
		z.looseObject({ code: z.string(), name: z.string().nullish() }),
	),
	'channels.requestToken': z.looseObject({ success: z.boolean() }),
	'channels.add': channel,
	'channels.remove': channel,
	'templates.list': z.looseObject({
		templateList: z.array(template),
		...paging,
	}),
	'templates.get': template,
	'templates.listSendable': z.array(template),
	'templates.listCategories': z.array(
		z.looseObject({ code: z.string(), name: z.string().nullish() }),
	),
	'templates.create': template,
	'templates.update': template,
	'templates.rename': template,
	'templates.requestReview': template,
	'templates.cancelReview': template,
	'templates.reactivate': template,
	'templates.delete': z.looseObject({ templateId: z.string().nullish() }),
	'brandTemplates.list': z.looseObject({
		brandTemplateList: z.array(brandTemplate),
		startKey: z.string().nullish(),
		nextKey: z.string().nullish(),
	}),
	'brandTemplates.listSendable': z.array(brandTemplate),
	'brandTemplates.create': brandTemplate,
	'brandTemplates.update': brandTemplate,
	'brandTemplates.copy': brandTemplate,
	'brandTemplates.delete': brandTemplate,
	'files.list': z.looseObject({ fileList: z.array(file), ...paging }),
	'files.get': file,
	'files.delete': file,
};
