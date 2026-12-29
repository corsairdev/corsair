import { z } from 'zod';

export const segment = z
	.string()
	.min(1)
	.refine((value) => value !== '.' && value !== '..');
export const numericId = z.union([
	z.number().int().positive(),
	z.string().regex(/^[1-9]\d*$/),
]);
const identifier = z.union([z.string().min(1), z.number().int()]);
export const object = z.object({}).passthrough();
export const template = object.extend({
	id: identifier,
	name: z.string().nullish(),
	passType: z.string().nullish(),
	formatVersion: z.number().nullish(),
	description: object.nullish(),
	placeholder: z.array(z.string()).nullish(),
});
export const templateList = z.array(template);
export const passType = object.extend({
	id: identifier,
	organizationName: z.string().nullish(),
	teamIdentifier: z.string().nullish(),
	certificateExpirationDate: z.string().nullish(),
});
export const passTypeList = z.array(passType);
export const pass = object.extend({
	serialNumber: z.string().min(1),
	passType: z.string().nullish(),
	passTypeIdentifier: z.string().nullish(),
	url: z.string().nullish(),
});
export const passList = z.array(pass);
export const typedPass = pass.refine(
	(row) => Boolean(row.passTypeIdentifier || row.passType),
	'PassSlot must supply the pass type',
);
export const typedPassList = z.array(typedPass);
export const passJson = object
	.extend({
		serialNumber: z.string().nullish(),
		passTypeIdentifier: z.string().nullish(),
		generic: object.nullish(),
		coupon: object.nullish(),
		storeCard: object.nullish(),
		eventTicket: object.nullish(),
		boardingPass: object.nullish(),
	})
	.refine(
		(row) =>
			Boolean(
				row.generic ||
					row.coupon ||
					row.storeCard ||
					row.eventTicket ||
					row.boardingPass ||
					(row.serialNumber && row.passTypeIdentifier),
			),
		'Expected a Wallet pass description',
	);

// Scanner tokens, authorization links, and pins should not appear in results or storage.
export const scanner = z.object({
	id: identifier,
	name: z.string().nullish(),
	type: z.string().nullish(),
	fullAccess: z.boolean().nullish(),
	allowedTemplates: z.array(identifier).nullish(),
});
export const scannerList = z.array(scanner);
export const image = object.extend({
	type: z.string().nullish(),
	urls: z.record(z.string(), z.string()).nullish(),
});
export const imageList = z.array(image);
export const url = object.extend({ url: z.string().min(1) });
export const status = object.extend({ status: z.string().min(1) });
export const price = object.extend({ price: z.number().nullish() });
export const actions = object.extend({
	redeem: z.boolean().nullish(),
	reactivate: z.boolean().nullish(),
	updateFields: z
		.array(object.extend({ name: z.string().nullish() }))
		.nullish(),
});
export const branding = object.extend({
	titleText: z.string().nullish(),
	headerText: z.string().nullish(),
	bodyTextColor: z.string().nullish(),
	footerTextColor: z.string().nullish(),
	footerBackgroundColor: z.string().nullish(),
	footerImage: z.string().nullish(),
});
// Restriction passwords and payment provider secrets may be echoed by the API.
export const restrictions = z.object({
	quantityRestriction: z.number().nullish(),
	redemptionRestriction: z.number().nullish(),
	dateRestriction: z.string().nullish(),
	sharingRestriction: z.boolean().nullish(),
});
export const payment = z.object({
	enabled: z.boolean().nullish(),
	currency: z.string().nullish(),
	price: z.number().nullish(),
	provider: z.string().nullish(),
});

export const binary = z.object({
	base64: z.base64().min(4),
	contentType: z.string().nullable(),
});
export const empty = z
	.object({
		bytes: z.instanceof(Uint8Array).refine((bytes) => bytes.length === 0),
	})
	.transform(() => ({ acknowledged: true as const }));

export const scannerName = z.string().min(1);
export const scannerType = z.enum(['PassVerifier', 'Browser']);
export const allowTemplates = z.array(z.number().int().positive()).min(1);
export const scannerAccess = (value: {
	fullAccess?: boolean;
	allowedTemplates?: unknown;
}) => value.fullAccess !== false || value.allowedTemplates !== undefined;
export const email = z.object({ email: z.email() });
export const values = z.record(z.string(), z.json());
export const value = z.object({ value: z.json() });
export const statusBody = z.object({
	status: z.enum([
		'valid',
		'invalid',
		'redeemed',
		'unpaid',
		'locked',
		'incomplete',
	]),
});
export const priceBody = z.object({ price: z.number().nonnegative() });
export const templateBody = z
	.object({
		name: z.string().min(1),
		passType: z.string().min(1),
		description: values,
	})
	.passthrough();
export const templateUpdate = templateBody.extend({ id: numericId.optional() });
export const actionsBody = z.object({
	redeem: z.boolean().optional(),
	reactivate: z.boolean().optional(),
	updateFields: z
		.array(z.object({ name: z.string().min(1) }).passthrough())
		.optional(),
});
export const brandingBody = z.object({
	titleText: z.string().optional(),
	headerText: z.string().optional(),
	bodyTextColor: z.string().optional(),
	footerTextColor: z.string().optional(),
	footerBackgroundColor: z.string().optional(),
});
export const restrictionsBody = z.object({
	quantityRestriction: z.number().int().nonnegative().optional(),
	redemptionRestriction: z.number().int().nonnegative().optional(),
	passwordProtection: z.string().optional(),
	dateRestriction: z.iso.datetime({ offset: true }).optional(),
	sharingRestriction: z.boolean().optional(),
});
export const paymentBody = z.object({
	enabled: z.boolean().optional(),
	currency: z
		.string()
		.regex(/^[A-Z]{3}$/)
		.optional(),
	price: z.number().nonnegative().optional(),
	provider: z.enum(['PayPalNVP', 'Stripe', 'PAYMILL']).optional(),
	providerSettings: values.optional(),
});
export const imageType = z.enum([
	'icon',
	'logo',
	'thumbnail',
	'background',
	'footer',
	'strip',
]);
export const imageResolution = z.enum(['normal', 'high']);
export const imageUpload = z.object({ image: z.base64().min(4) });
export const passMultipart = z.object({
	values,
	images: z
		.partialRecord(
			z.enum([
				'icon',
				'icon@2x',
				'logo',
				'logo@2x',
				'thumbnail',
				'thumbnail@2x',
				'background',
				'background@2x',
				'footer',
				'footer@2x',
				'strip',
				'strip@2x',
			]),
			z.base64().min(4),
		)
		.optional(),
});
