import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Metadata is whatever the caller of a checkout gave it.
const open = z.json();
// Named values HelloAsso leaves open.
const map = z.record(z.string(), z.json());

/** An exact moment, such as 2027-06-01T12:00:00+02:00. */
const instant = z.iso.datetime({ offset: true });
/** Such as 1984-05-15. */
const birthday = z.union([z.iso.date(), instant]);

const checkoutTermInput = z.strictObject({
	amount: z
		.number()
		.int()
		.min(1)
		.describe('Term amount, all taxes included, in cents'),
	date: instant.describe('Term date'),
});
const checkoutPayerInput = z.strictObject({
	firstName: z.string().max(255).nullable().optional().describe('FirstName'),
	lastName: z.string().max(255).nullable().optional().describe('LastName'),
	email: z.string().max(255).nullable().optional().describe('Email'),
	dateOfBirth: birthday.nullable().optional().describe('Such as 1984-05-15.'),
	address: z.string().nullable().optional().describe('Address'),
	city: z.string().nullable().optional().describe('City'),
	zipCode: z.string().nullable().optional().describe('ZipCode'),
	country: z
		.string()
		.min(3)
		.max(3)
		.nullable()
		.optional()
		.describe('3 letter country code'),
	companyName: z
		.string()
		.max(255)
		.nullable()
		.optional()
		.describe('Used if the payer is a company'),
});
const checkoutPaymentOptionsInput = z.strictObject({
	enableSepa: z
		.boolean()
		.optional()
		.describe(
			'Metadata (optional) Whether if this checkout is eligible for SEPA payment',
		),
});
const tierLightModelInput = z.strictObject({
	label: z.string().nullable().optional(),
	price: z.number().int().optional(),
});
const helloAssoModelsSharedGeoLocationInput = z.strictObject({
	latitude: z.number().optional(),
	longitude: z.number().optional(),
});
const placeModelInput = z.strictObject({
	address: z.string().nullable().optional().describe('Address'),
	name: z.string().nullable().optional().describe('Name of the place'),
	city: z.string().nullable().optional().describe('City'),
	zipCode: z.string().nullable().optional().describe('ZipCode'),
	country: z
		.string()
		.min(3)
		.max(3)
		.nullable()
		.optional()
		.describe('3 letter country code'),
	geoLocation: helloAssoModelsSharedGeoLocationInput.optional(),
});
const contactModelInput = z.strictObject({
	email: z.string().nullable().optional().describe('Contact email'),
	phoneNumber: z
		.string()
		.nullable()
		.optional()
		.describe('Contact phone number'),
});
const metaModelReply = z.looseObject({
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	authorEmail: text.nullish(),
	expiresAt: text.nullish(),
});
const orderLightReplySchema = z.looseObject({
	id: text.nullish(),
	date: text.nullish(),
	formSlug: text.nullish(),
	formType: text.nullish(),
	organizationName: text.nullish(),
	organizationSlug: text.nullish(),
	organizationType: text.nullish(),
	organizationIsUnderColucheLaw: flag.nullish(),
	checkoutIntentId: text.nullish(),
	meta: metaModelReply.nullish(),
	isAnonymous: flag.nullish(),
	isAmountHidden: flag.nullish(),
});
export interface OrderLightReply
	extends z.infer<typeof orderLightReplySchema> {}
const orderLightReply: z.ZodType<OrderLightReply> = orderLightReplySchema;
const payerReply = z.looseObject({
	email: text.nullish(),
	address: text.nullish(),
	city: text.nullish(),
	zipCode: text.nullish(),
	country: text.nullish(),
	company: text.nullish(),
	dateOfBirth: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
});
const refundOperationLightModelReply = z.looseObject({
	id: text.nullish(),
	amount: count.nullish(),
	amountTip: count.nullish(),
	amountInsurance: count.nullish(),
	status: text.nullish(),
	meta: metaModelReply.nullish(),
});
const itemPaymentReplySchema = z.looseObject({
	cashOutState: text.nullish(),
	shareAmount: count.nullish(),
	id: text.nullish(),
	amount: count.nullish(),
	amountTip: count.nullish(),
	amountInsurance: count.nullish(),
	date: text.nullish(),
	paymentMeans: text.nullish(),
	installmentNumber: count.nullish(),
	state: text.nullish(),
	type: text.nullish(),
	meta: metaModelReply.nullish(),
	paymentOffLineMean: text.nullish(),
	refundOperations: z.array(refundOperationLightModelReply).nullish(),
});
export interface ItemPaymentReply
	extends z.infer<typeof itemPaymentReplySchema> {}
const itemPaymentReply: z.ZodType<ItemPaymentReply> = itemPaymentReplySchema;
const userReply = z.looseObject({
	firstName: text.nullish(),
	lastName: text.nullish(),
});
const itemDiscountReply = z.looseObject({
	code: text.nullish(),
	amount: count.nullish(),
});
const itemCustomFieldReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	answer: text.nullish(),
});
const itemOptionReply = z.looseObject({
	name: text.nullish(),
	amount: count.nullish(),
	priceCategory: text.nullish(),
	isRequired: flag.nullish(),
	customFields: z.array(itemCustomFieldReply).nullish(),
	optionId: text.nullish(),
});
const sharePaymentReply = z.looseObject({
	id: text.nullish(),
	shareAmount: count.nullish(),
});
const orderItemReplySchema = z.looseObject({
	payments: z.array(sharePaymentReply).nullish(),
	name: text.nullish(),
	user: userReply.nullish(),
	priceCategory: text.nullish(),
	minAmount: count.nullish(),
	discount: itemDiscountReply.nullish(),
	customFields: z.array(itemCustomFieldReply).nullish(),
	options: z.array(itemOptionReply).nullish(),
	ticketUrl: text.nullish(),
	qrCode: text.nullish(),
	membershipCardUrl: text.nullish(),
	isScanned: flag.nullish(),
	ticketValidationDate: text.nullish(),
	dayOfLevy: count.nullish(),
	tierDescription: text.nullish(),
	activityLabel: text.nullish(),
	activityId: text.nullish(),
	activityCategoryLabel: text.nullish(),
	activityCategoryId: text.nullish(),
	tierId: text.nullish(),
	comment: text.nullish(),
	id: text.nullish(),
	amount: count.nullish(),
	type: text.nullish(),
	initialAmount: count.nullish(),
	state: text.nullish(),
});
export interface OrderItemReply extends z.infer<typeof orderItemReplySchema> {}
const orderItemReply: z.ZodType<OrderItemReply> = orderItemReplySchema;
const shareItemReply = z.looseObject({
	id: text.nullish(),
	shareAmount: count.nullish(),
	shareItemAmount: count.nullish(),
	shareOptionsAmount: count.nullish(),
});
const orderPaymentReplySchema = z.looseObject({
	items: z.array(shareItemReply).nullish(),
	isRefundable: flag.nullish(),
	cashOutDate: text.nullish(),
	idCashOut: text.nullish(),
	cashOutState: text.nullish(),
	paymentReceiptUrl: text.nullish(),
	fiscalReceiptUrl: text.nullish(),
	id: text.nullish(),
	amount: count.nullish(),
	amountTip: count.nullish(),
	amountInsurance: count.nullish(),
	date: text.nullish(),
	paymentMeans: text.nullish(),
	installmentNumber: count.nullish(),
	state: text.nullish(),
	type: text.nullish(),
	meta: metaModelReply.nullish(),
	paymentOffLineMean: text.nullish(),
	refundOperations: z.array(refundOperationLightModelReply).nullish(),
});
export interface OrderPaymentReply
	extends z.infer<typeof orderPaymentReplySchema> {}
const orderPaymentReply: z.ZodType<OrderPaymentReply> = orderPaymentReplySchema;
const orderAmountModelReply = z.looseObject({
	total: count.nullish(),
	vat: count.nullish(),
	discount: count.nullish(),
});
const cashoutExportRowModelReplySchema = z.looseObject({
	campaignType: text.nullish(),
	campaignName: text.nullish(),
	operationType: text.nullish(),
	credit: count.nullish(),
	debit: count.nullish(),
	orderId: text.nullish(),
	paymentId: text.nullish(),
	paymentDate: text.nullish(),
	paymentMethod: text.nullish(),
	paymentStatus: text.nullish(),
	cashOutDate: text.nullish(),
	cashOutId: text.nullish(),
	designation: text.nullish(),
	payerCompany: text.nullish(),
	payerLastName: text.nullish(),
	payerFirstName: text.nullish(),
	payerEmail: text.nullish(),
	payerSiren: text.nullish(),
});
export interface CashoutExportRowModelReply
	extends z.infer<typeof cashoutExportRowModelReplySchema> {}
const cashoutExportRowModelReply: z.ZodType<CashoutExportRowModelReply> =
	cashoutExportRowModelReplySchema;
const orderDetailReplySchema = z.looseObject({
	payer: payerReply.nullish(),
	items: z.array(orderItemReply).nullish(),
	payments: z.array(orderPaymentReply).nullish(),
	amount: orderAmountModelReply.nullish(),
	id: text.nullish(),
	date: text.nullish(),
	formSlug: text.nullish(),
	formType: text.nullish(),
	organizationName: text.nullish(),
	organizationSlug: text.nullish(),
	organizationType: text.nullish(),
	organizationIsUnderColucheLaw: flag.nullish(),
	checkoutIntentId: text.nullish(),
	meta: metaModelReply.nullish(),
	isAnonymous: flag.nullish(),
	isAmountHidden: flag.nullish(),
});
export interface OrderDetailReply
	extends z.infer<typeof orderDetailReplySchema> {}
const orderDetailReply: z.ZodType<OrderDetailReply> = orderDetailReplySchema;
const soldItemReplySchema = z.looseObject({
	order: orderLightReply.nullish(),
	payer: payerReply.nullish(),
	payments: z.array(itemPaymentReply).nullish(),
	name: text.nullish(),
	user: userReply.nullish(),
	priceCategory: text.nullish(),
	minAmount: count.nullish(),
	discount: itemDiscountReply.nullish(),
	customFields: z.array(itemCustomFieldReply).nullish(),
	options: z.array(itemOptionReply).nullish(),
	ticketUrl: text.nullish(),
	qrCode: text.nullish(),
	membershipCardUrl: text.nullish(),
	isScanned: flag.nullish(),
	ticketValidationDate: text.nullish(),
	dayOfLevy: count.nullish(),
	tierDescription: text.nullish(),
	activityLabel: text.nullish(),
	activityId: text.nullish(),
	activityCategoryLabel: text.nullish(),
	activityCategoryId: text.nullish(),
	tierId: text.nullish(),
	comment: text.nullish(),
	id: text.nullish(),
	amount: z.union([count, z.record(z.string(), count)]).nullish(),
	type: text.nullish(),
	initialAmount: count.nullish(),
	state: text.nullish(),
});
export interface SoldItemReply extends z.infer<typeof soldItemReplySchema> {}
const soldItemReply: z.ZodType<SoldItemReply> = soldItemReplySchema;
const paginationModelReply = z.looseObject({
	pageSize: count.nullish(),
	totalCount: count.nullish(),
	pageIndex: count.nullish(),
	totalPages: count.nullish(),
	continuationToken: text.nullish(),
});
const orderReplySchema = z.looseObject({
	payer: payerReply.nullish(),
	items: z.array(orderItemReply).nullish(),
	payments: z.array(orderPaymentReply).nullish(),
	amount: orderAmountModelReply.nullish(),
	id: text.nullish(),
	date: text.nullish(),
	formSlug: text.nullish(),
	formType: text.nullish(),
	organizationName: text.nullish(),
	organizationSlug: text.nullish(),
	organizationType: text.nullish(),
	organizationIsUnderColucheLaw: flag.nullish(),
	checkoutIntentId: text.nullish(),
	meta: metaModelReply.nullish(),
	isAnonymous: flag.nullish(),
	isAmountHidden: flag.nullish(),
});
export interface OrderReply extends z.infer<typeof orderReplySchema> {}
const orderReply: z.ZodType<OrderReply> = orderReplySchema;
const paymentItemReply = z.looseObject({
	shareAmount: count.nullish(),
	shareItemAmount: count.nullish(),
	shareOptionsAmount: count.nullish(),
	activityLabel: text.nullish(),
	activityId: text.nullish(),
	id: text.nullish(),
	amount: count.nullish(),
	type: text.nullish(),
	initialAmount: count.nullish(),
	state: text.nullish(),
	name: text.nullish(),
});
const paymentDisplayDataReply = z.looseObject({
	formDisplayType: text.nullish(),
	isTapToPay: flag.nullish(),
});
const paymentReplySchema = z.looseObject({
	order: orderLightReply.nullish(),
	payer: payerReply.nullish(),
	items: z.array(paymentItemReply).nullish(),
	displayData: paymentDisplayDataReply.nullish(),
	cashOutDate: text.nullish(),
	idCashOut: text.nullish(),
	cashOutState: text.nullish(),
	paymentReceiptUrl: text.nullish(),
	fiscalReceiptUrl: text.nullish(),
	id: text.nullish(),
	amount: count.nullish(),
	amountTip: count.nullish(),
	amountInsurance: count.nullish(),
	date: text.nullish(),
	paymentMeans: text.nullish(),
	installmentNumber: count.nullish(),
	state: text.nullish(),
	type: text.nullish(),
	meta: metaModelReply.nullish(),
	paymentOffLineMean: text.nullish(),
	refundOperations: z.array(refundOperationLightModelReply).nullish(),
});
export interface PaymentReply extends z.infer<typeof paymentReplySchema> {}
const paymentReply: z.ZodType<PaymentReply> = paymentReplySchema;
const customFieldPublicModelReply = z.looseObject({
	id: text.nullish(),
	values: z.array(text).nullish(),
	isRequired: flag.nullish(),
	type: text.nullish(),
	label: text.nullish(),
});
const extraOptionPublicModelReply = z.looseObject({
	customFields: z.array(customFieldPublicModelReply).nullish(),
	id: text.nullish(),
	price: count.nullish(),
	vatRate: count.nullish(),
	label: text.nullish(),
	description: text.nullish(),
	isRequired: flag.nullish(),
});
const termModelReply = z.looseObject({
	date: text.nullish(),
	amount: count.nullish(),
});
const documentModelReply = z.looseObject({
	id: text.nullish(),
	fileName: text.nullish(),
	publicUrl: text.nullish(),
	state: text.nullish(),
});
const tierPublicModelReplySchema = z.looseObject({
	customFields: z.array(customFieldPublicModelReply).nullish(),
	extraOptions: z.array(extraOptionPublicModelReply).nullish(),
	id: text.nullish(),
	label: text.nullish(),
	description: text.nullish(),
	tierType: text.nullish(),
	price: count.nullish(),
	vatRate: count.nullish(),
	minAmount: count.nullish(),
	paymentFrequency: text.nullish(),
	maxPerUser: count.nullish(),
	meta: metaModelReply.nullish(),
	saleStartDate: text.nullish(),
	saleEndDate: text.nullish(),
	isEligibleTaxReceipt: flag.nullish(),
	terms: z.array(termModelReply).nullish(),
	picture: documentModelReply.nullish(),
	isExcludedFromFormPaymentTerms: flag.nullish(),
	isFavorite: flag.nullish(),
});
export interface TierPublicModelReply
	extends z.infer<typeof tierPublicModelReplySchema> {}
const tierPublicModelReply: z.ZodType<TierPublicModelReply> =
	tierPublicModelReplySchema;
const activityPublicModelReplySchema = z.looseObject({
	categoryId: text.nullish(),
	tiers: z.array(tierPublicModelReply).nullish(),
	id: text.nullish(),
	label: text.nullish(),
	description: text.nullish(),
	picture: documentModelReply.nullish(),
	state: text.nullish(),
	validityType: text.nullish(),
	validityStartDate: text.nullish(),
	validityEndDate: text.nullish(),
	maxEntries: count.nullish(),
	maxEntriesPerCart: count.nullish(),
	showMaxEntries: flag.nullish(),
	usePriceGrid: flag.nullish(),
	isEligibleTaxReceipt: flag.nullish(),
	allowInstallmentPayment: flag.nullish(),
});
export interface ActivityPublicModelReply
	extends z.infer<typeof activityPublicModelReplySchema> {}
const activityPublicModelReply: z.ZodType<ActivityPublicModelReply> =
	activityPublicModelReplySchema;
const activityCategoryPublicModelReply = z.looseObject({
	id: text.nullish(),
	label: text.nullish(),
	description: text.nullish(),
	picture: documentModelReply.nullish(),
});
const helloAssoModelsSharedGeoLocationReply = z.looseObject({
	latitude: count.nullish(),
	longitude: count.nullish(),
});
const placeModelReply = z.looseObject({
	address: text.nullish(),
	name: text.nullish(),
	city: text.nullish(),
	zipCode: text.nullish(),
	country: text.nullish(),
	geoLocation: helloAssoModelsSharedGeoLocationReply.nullish(),
});
const formPublicModelReplySchema = z.looseObject({
	organizationLogo: text.nullish(),
	organizationName: text.nullish(),
	tiers: z.array(tierPublicModelReply).nullish(),
	activities: z.array(activityPublicModelReply).nullish(),
	activityCategories: z.array(activityCategoryPublicModelReply).nullish(),
	activityType: text.nullish(),
	activityTypeId: text.nullish(),
	place: placeModelReply.nullish(),
	saleEndDate: text.nullish(),
	saleStartDate: text.nullish(),
	validityType: text.nullish(),
	personalizedMessage: text.nullish(),
	banner: documentModelReply.nullish(),
	currency: text.nullish(),
	description: text.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	logo: documentModelReply.nullish(),
	meta: metaModelReply.nullish(),
	state: text.nullish(),
	title: text.nullish(),
	privateTitle: text.nullish(),
	widgetButtonUrl: text.nullish(),
	widgetFullUrl: text.nullish(),
	widgetVignetteHorizontalUrl: text.nullish(),
	widgetVignetteVerticalUrl: text.nullish(),
	widgetCounterUrl: text.nullish(),
	formSlug: text.nullish(),
	formType: text.nullish(),
	url: text.nullish(),
	organizationSlug: text.nullish(),
});
export interface FormPublicModelReply
	extends z.infer<typeof formPublicModelReplySchema> {}
const formPublicModelReply: z.ZodType<FormPublicModelReply> =
	formPublicModelReplySchema;
const tierStatsModelReplySchema = z.looseObject({
	id: text.nullish(),
	label: text.nullish(),
	description: text.nullish(),
	entriesTaken: count.nullish(),
	maxEntries: count.nullish(),
	price: count.nullish(),
	minAmount: count.nullish(),
	priceCategory: text.nullish(),
	tierType: text.nullish(),
	isEnabled: flag.nullish(),
	activityId: text.nullish(),
	activityLabel: text.nullish(),
	categoryId: text.nullish(),
	categoryLabel: text.nullish(),
});
export interface TierStatsModelReply
	extends z.infer<typeof tierStatsModelReplySchema> {}
const tierStatsModelReply: z.ZodType<TierStatsModelReply> =
	tierStatsModelReplySchema;
const formStatsModelReply = z.looseObject({
	totalParticipant: count.nullish(),
	unGroupedTiers: z.array(tierStatsModelReply).nullish(),
	additionalOptions: z.array(tierStatsModelReply).nullish(),
});
const formLightModelReplySchema = z.looseObject({
	banner: documentModelReply.nullish(),
	currency: text.nullish(),
	description: text.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	logo: documentModelReply.nullish(),
	meta: metaModelReply.nullish(),
	state: text.nullish(),
	title: text.nullish(),
	privateTitle: text.nullish(),
	widgetButtonUrl: text.nullish(),
	widgetFullUrl: text.nullish(),
	widgetVignetteHorizontalUrl: text.nullish(),
	widgetVignetteVerticalUrl: text.nullish(),
	widgetCounterUrl: text.nullish(),
	formSlug: text.nullish(),
	formType: text.nullish(),
	url: text.nullish(),
	organizationSlug: text.nullish(),
});
export interface FormLightModelReply
	extends z.infer<typeof formLightModelReplySchema> {}
const formLightModelReply: z.ZodType<FormLightModelReply> =
	formLightModelReplySchema;
const imageModelReply = z.looseObject({
	caption: text.nullish(),
	id: text.nullish(),
	url: text.nullish(),
});
const videoModelReply = z.looseObject({
	id: text.nullish(),
	url: text.nullish(),
});
const organizationPublicModelReplySchema = z.looseObject({
	facebookPage: text.nullish(),
	galleryImages: z.array(imageModelReply).nullish(),
	longDescription: text.nullish(),
	twitterPage: text.nullish(),
	videos: z.array(videoModelReply).nullish(),
	webSite: text.nullish(),
	isAuthenticated: flag.nullish(),
	displayCoordinates: flag.nullish(),
	isCashInCompliant: flag.nullish(),
	banner: text.nullish(),
	fiscalReceiptEligibility: flag.nullish(),
	fiscalReceiptIssuanceEnabled: flag.nullish(),
	type: text.nullish(),
	category: text.nullish(),
	address: text.nullish(),
	geolocation: helloAssoModelsSharedGeoLocationReply.nullish(),
	rnaNumber: text.nullish(),
	logo: text.nullish(),
	name: text.nullish(),
	role: text.nullish(),
	city: text.nullish(),
	zipCode: text.nullish(),
	description: text.nullish(),
	updateDate: text.nullish(),
	categoryJoId: text.nullish(),
	url: text.nullish(),
	organizationSlug: text.nullish(),
});
export interface OrganizationPublicModelReply
	extends z.infer<typeof organizationPublicModelReplySchema> {}
const organizationPublicModelReply: z.ZodType<OrganizationPublicModelReply> =
	organizationPublicModelReplySchema;
const directoryOrganizationPublicModelReplySchema = z.looseObject({
	tags: z.array(text).nullish(),
	linkedPartners: z.array(text).nullish(),
	isAuthenticated: flag.nullish(),
	displayCoordinates: flag.nullish(),
	isCashInCompliant: flag.nullish(),
	banner: text.nullish(),
	fiscalReceiptEligibility: flag.nullish(),
	fiscalReceiptIssuanceEnabled: flag.nullish(),
	type: text.nullish(),
	category: text.nullish(),
	address: text.nullish(),
	geolocation: helloAssoModelsSharedGeoLocationReply.nullish(),
	rnaNumber: text.nullish(),
	logo: text.nullish(),
	name: text.nullish(),
	role: text.nullish(),
	city: text.nullish(),
	zipCode: text.nullish(),
	description: text.nullish(),
	updateDate: text.nullish(),
	categoryJoId: text.nullish(),
	url: text.nullish(),
	organizationSlug: text.nullish(),
});
export interface DirectoryOrganizationPublicModelReply
	extends z.infer<typeof directoryOrganizationPublicModelReplySchema> {}
const directoryOrganizationPublicModelReply: z.ZodType<DirectoryOrganizationPublicModelReply> =
	directoryOrganizationPublicModelReplySchema;
const partnerOrganizationModelReply = z.looseObject({
	organization: directoryOrganizationPublicModelReply.nullish(),
	availableAccessToken: flag.nullish(),
});
const apiClientModelReply = z.looseObject({
	id: text.nullish(),
	secret: text.nullish(),
	partnerName: text.nullish(),
	privileges: z.array(text).nullish(),
	domain: text.nullish(),
});
const apiUrlNotificationModelReply = z.looseObject({
	url: text.nullish(),
	apiNotificationType: text.nullish(),
	signatureKey: text.nullish(),
});
const partnerStatisticsModelReply = z.looseObject({
	linkedOrganizationsCount: count.nullish(),
	linkedOrganizationsCollectedAmount: count.nullish(),
	checkoutCollectedAmount: count.nullish(),
	organizationsUsingCheckout: count.nullish(),
	availableOrganizationsAccessTokenCount: count.nullish(),
});
const partnerPublicModelReply = z.looseObject({
	name: text.nullish(),
	displayName: text.nullish(),
	description: text.nullish(),
	url: text.nullish(),
	logo: text.nullish(),
	logoRectangle: text.nullish(),
	apiClient: apiClientModelReply.nullish(),
	urlNotificationList: z.array(apiUrlNotificationModelReply).nullish(),
	partnerStatistics: partnerStatisticsModelReply.nullish(),
});
const disputeOperationLightModelReply = z.looseObject({
	id: text.nullish(),
	status: text.nullish(),
	date: text.nullish(),
});
const internalTagModelReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	formCount: count.nullish(),
	organizationCount: count.nullish(),
	tagType: text.nullish(),
	tagParent: open.nullish(),
	amountCollected: count.nullish(),
});
const organizationLightModelReply = z.looseObject({
	logo: text.nullish(),
	name: text.nullish(),
	role: text.nullish(),
	city: text.nullish(),
	zipCode: text.nullish(),
	description: text.nullish(),
	updateDate: text.nullish(),
	categoryJoId: text.nullish(),
	url: text.nullish(),
	organizationSlug: text.nullish(),
});
const companyLegalStatusModelReply = z.looseObject({
	id: text.nullish(),
	label: text.nullish(),
});
const formActivityModelReply = z.looseObject({
	id: text.nullish(),
	label: text.nullish(),
	shortLabel: text.nullish(),
});
const organismCategoryModelReply = z.looseObject({
	id: text.nullish(),
	label: text.nullish(),
	shortLabel: text.nullish(),
});
const publicTagModelReply = z.looseObject({
	name: text.nullish(),
	score: count.nullish(),
});
const formBasicModelReply = z.looseObject({
	formSlug: text.nullish(),
	formType: text.nullish(),
	url: text.nullish(),
	organizationSlug: text.nullish(),
});
const synchronizableFormModelReply = z.looseObject({
	action: text.nullish(),
	record: formBasicModelReply.nullish(),
});
const organizationBasicModelReply = z.looseObject({
	url: text.nullish(),
	organizationSlug: text.nullish(),
});
const synchronizableOrganizationModelReply = z.looseObject({
	action: text.nullish(),
	record: organizationBasicModelReply.nullish(),
});

export const helloassoEndpointInputSchemas = {
	'files.getAnswer': z.strictObject({
		id: segment.describe('The id of the answer.'),
	}),
	'partner.setOrganizationNotifications': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		url: z.url({ protocol: /^https$/ }).describe('An https address.'),
		notificationType: z
			.enum(['Payment', 'Order', 'Form', 'Organization'])
			.optional()
			.describe('Only this type. Leave it out for every type.'),
	}),
	'partner.deleteOrganizationNotifications': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		notificationType: z
			.enum(['Payment', 'Order', 'Form', 'Organization'])
			.optional()
			.describe(
				'The type whose address goes. Leave it out for the address of all types.',
			),
	}),
	'partner.setNotifications': z.strictObject({
		url: z.url({ protocol: /^https$/ }).describe('An https address.'),
		notificationType: z
			.enum(['Payment', 'Order', 'Form', 'Organization'])
			.optional()
			.describe('Only this type. Leave it out for every type.'),
	}),
	'partner.deleteNotifications': z.strictObject({
		notificationType: z
			.enum(['Payment', 'Order', 'Form', 'Organization'])
			.optional()
			.describe(
				'The type whose address goes. Leave it out for the address of all types.',
			),
	}),
	'items.get': z.strictObject({
		itemId: segment.describe('The item ID'),
		withDetails: z
			.boolean()
			.optional()
			.describe(
				'Whether to return the custom fields and options. Left out, HelloAsso uses false.',
			),
	}),
	'orders.get': z.strictObject({
		orderId: segment.describe('The order ID'),
		withFormData: z
			.boolean()
			.optional()
			.describe(
				'Set to true to include form data in the response. Left out, HelloAsso uses false.',
			),
		checkPaymentsRefundEligibility: z
			.boolean()
			.optional()
			.describe(
				'Set to true to check if payments are eligible to refund or not. Left out, HelloAsso uses false.',
			),
	}),
	'orders.getLinks': z.strictObject({
		orderId: segment.describe('The order ID'),
		withFormData: z
			.boolean()
			.optional()
			.describe(
				'Set to true to include form data in the response. Left out, HelloAsso uses false.',
			),
		checkPaymentsRefundEligibility: z
			.boolean()
			.optional()
			.describe(
				'Set to true to check if payments are eligible to refund or not. Left out, HelloAsso uses false.',
			),
	}),
	'payouts.get': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		cashOutId: segment.describe('idCashOut of a payment.'),
	}),
	'checkouts.get': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		checkoutIntentId: segment.describe('The id checkouts.create returned.'),
		withFailedRefundOperation: z
			.boolean()
			.default(true)
			.describe(
				'Whether to return refunds that failed too. This plugin asks for them unless you say false. Left out, HelloAsso uses false.',
			),
	}),
	'items.listByForm': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		formSlug: segment.describe(
			'The name of the campaign in web addresses, from forms.list.',
		),
		formType: z
			.enum([
				'CrowdFunding',
				'Membership',
				'Event',
				'Donation',
				'PaymentForm',
				'Checkout',
				'Shop',
			])
			.describe('The type of the campaign.'),
		from: instant.optional().describe('Only from this moment on.'),
		to: instant.optional().describe('Only before this moment.'),
		userSearchKey: z
			.string()
			.optional()
			.describe(
				'First name, last name or email address of the person or payer.',
			),
		pageIndex: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Left out, HelloAsso uses 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 20.'),
		continuationToken: z
			.string()
			.optional()
			.describe('pagination.continuationToken of the page before.'),
		tierTypes: z
			.array(
				z.enum([
					'Donation',
					'Payment',
					'Registration',
					'Membership',
					'MonthlyDonation',
					'MonthlyPayment',
					'OfflineDonation',
					'Contribution',
					'Bonus',
					'Product',
					'Insurance',
				]),
			)
			.min(1)
			.optional()
			.describe('The type of tiers'),
		itemStates: z
			.array(
				z.enum([
					'Waiting',
					'Processed',
					'Registered',
					'Deleted',
					'Unknown',
					'Canceled',
					'Refused',
					'Abandoned',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'The item states Available values: Processed: The item is paid and is valid Registered: The item has been registered manually by the organization and is valid Unknown. Canceled: The item has been canceled, and is no longer valid',
			),
		tierName: z.string().optional().describe('The name of a tier'),
		withDetails: z
			.boolean()
			.optional()
			.describe(
				'Whether to return the custom fields and options. Left out, HelloAsso uses false.',
			),
		sortOrder: z
			.enum(['Asc', 'Desc'])
			.optional()
			.describe('Order of the list. Default: Desc.'),
		sortField: z
			.enum(['Date', 'UpdateDate', 'CreationDate'])
			.optional()
			.describe('What to sort by. Default: Date.'),
	}),
	'orders.listByForm': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		formSlug: segment.describe(
			'The name of the campaign in web addresses, from forms.list.',
		),
		formType: z
			.enum([
				'CrowdFunding',
				'Membership',
				'Event',
				'Donation',
				'PaymentForm',
				'Checkout',
				'Shop',
			])
			.describe('The type of the campaign.'),
		from: instant.optional().describe('Only from this moment on.'),
		to: instant.optional().describe('Only before this moment.'),
		userSearchKey: z
			.string()
			.optional()
			.describe(
				'First name, last name or email address of the person or payer.',
			),
		pageIndex: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Left out, HelloAsso uses 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 20.'),
		continuationToken: z
			.string()
			.optional()
			.describe('pagination.continuationToken of the page before.'),
		withDetails: z
			.boolean()
			.optional()
			.describe(
				'Whether to return the custom fields and options. Left out, HelloAsso uses false.',
			),
		sortOrder: z
			.enum(['Asc', 'Desc'])
			.optional()
			.describe('Order of the list. Default: Desc.'),
	}),
	'payments.listByForm': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		formSlug: segment.describe(
			'The name of the campaign in web addresses, from forms.list.',
		),
		formType: z
			.enum([
				'CrowdFunding',
				'Membership',
				'Event',
				'Donation',
				'PaymentForm',
				'Checkout',
				'Shop',
			])
			.describe('The type of the campaign.'),
		from: instant.optional().describe('Only from this moment on.'),
		to: instant.optional().describe('Only before this moment.'),
		userSearchKey: z
			.string()
			.optional()
			.describe(
				'First name, last name or email address of the person or payer.',
			),
		pageIndex: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Left out, HelloAsso uses 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 20.'),
		continuationToken: z
			.string()
			.optional()
			.describe('pagination.continuationToken of the page before.'),
		states: z
			.array(
				z.enum([
					'Pending',
					'Authorized',
					'Refused',
					'Unknown',
					'Registered',
					'Error',
					'Refunded',
					'Refunding',
					'Waiting',
					'Canceled',
					'Contested',
					'WaitingBankValidation',
					'WaitingBankWithdraw',
					'Abandoned',
					'WaitingAuthentication',
					'AuthorizedPreprod',
					'Corrected',
					'Deleted',
					'Inconsistent',
					'NoDonation',
					'Init',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'Filter results by states of payments Available values: Pending: A payment scheduled at a later date, not yet processed. Authorized: The payment has been authorized, validated, processed. Refused: The payment has been refused by the bank. Unknown. Registered: Represents a payment made offline. Probably for an item of type Refunded: The payment has been refunded. Refunding: The payment is being refunded.',
			),
		sortOrder: z
			.enum(['Asc', 'Desc'])
			.optional()
			.describe('Order of the list. Default: Desc.'),
		sortField: z
			.enum(['Date', 'UpdateDate', 'CreationDate'])
			.optional()
			.describe('What to sort by. Default: Date.'),
	}),
	'forms.get': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		formType: z
			.enum([
				'CrowdFunding',
				'Membership',
				'Event',
				'Donation',
				'PaymentForm',
				'Checkout',
				'Shop',
			])
			.describe('The type of the campaign.'),
		formSlug: segment.describe(
			'The name of the campaign in web addresses, from forms.list.',
		),
	}),
	'forms.getStats': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		formSlug: segment.describe(
			'The name of the campaign in web addresses, from forms.list.',
		),
		formType: z
			.enum([
				'CrowdFunding',
				'Membership',
				'Event',
				'Donation',
				'PaymentForm',
				'Checkout',
				'Shop',
			])
			.describe('The type of the campaign.'),
	}),
	'forms.list': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		states: z
			.array(z.enum(['Public', 'Private', 'Draft', 'Deleted', 'Disabled']))
			.min(1)
			.optional()
			.describe(
				'States to filter Available values: Public: The form is publicly visible and findable on search engines Private: The form is visible only with the URL, you cannot find it on search engines Draft: The form is not yet published but visible if you have admin rights Disabled: The form is disabled and can be reenabled by changing state to public or private',
			),
		formTypes: z
			.array(
				z.enum([
					'CrowdFunding',
					'Membership',
					'Event',
					'Donation',
					'PaymentForm',
					'Checkout',
					'Shop',
				]),
			)
			.min(1)
			.optional()
			.describe('Types to filter'),
		pageIndex: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Left out, HelloAsso uses 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 20.'),
		continuationToken: z
			.string()
			.optional()
			.describe('pagination.continuationToken of the page before.'),
	}),
	'forms.listTypes': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		states: z
			.array(z.enum(['Public', 'Private', 'Draft', 'Deleted', 'Disabled']))
			.min(1)
			.optional()
			.describe(
				"List of Form States to filter with. If none specified, it won't filter results. Available values: Public: The form is publicly visible and findable on search engines Private: The form is visible only with the URL, you cannot find it on search engines Draft: The form is not yet published but visible if you have admin rights Disabled: The form is disabled and can be reenabled by changing state to public or private",
			),
	}),
	'items.listByOrganization': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		from: instant.optional().describe('Only from this moment on.'),
		to: instant.optional().describe('Only before this moment.'),
		userSearchKey: z
			.string()
			.optional()
			.describe(
				'First name, last name or email address of the person or payer.',
			),
		pageIndex: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Left out, HelloAsso uses 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 20.'),
		continuationToken: z
			.string()
			.optional()
			.describe('pagination.continuationToken of the page before.'),
		tierTypes: z
			.array(
				z.enum([
					'Donation',
					'Payment',
					'Registration',
					'Membership',
					'MonthlyDonation',
					'MonthlyPayment',
					'OfflineDonation',
					'Contribution',
					'Bonus',
					'Product',
					'Insurance',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'The type of tiers Donation, Payment, Registration, Membership, MonthlyDonation, MonthlyPayment, OfflineDonation, Contribution, Bonus',
			),
		itemStates: z
			.array(
				z.enum([
					'Waiting',
					'Processed',
					'Registered',
					'Deleted',
					'Unknown',
					'Canceled',
					'Refused',
					'Abandoned',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'The item states Available values: Processed: The item is paid and is valid Registered: The item has been registered manually by the organization and is valid Unknown. Canceled: The item has been canceled, and is no longer valid',
			),
		tierName: z.string().optional().describe('The name of a tier'),
		withDetails: z
			.boolean()
			.optional()
			.describe(
				'Whether to return the custom fields and options. Left out, HelloAsso uses false.',
			),
		sortOrder: z
			.enum(['Asc', 'Desc'])
			.optional()
			.describe('Order of the list. Default: Desc.'),
		sortField: z
			.enum(['Date', 'UpdateDate', 'CreationDate'])
			.optional()
			.describe('What to sort by. Default: Date.'),
	}),
	'orders.listByOrganization': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		from: instant.optional().describe('Only from this moment on.'),
		to: instant.optional().describe('Only before this moment.'),
		userSearchKey: z
			.string()
			.optional()
			.describe(
				'First name, last name or email address of the person or payer.',
			),
		pageIndex: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Left out, HelloAsso uses 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 20.'),
		continuationToken: z
			.string()
			.optional()
			.describe('pagination.continuationToken of the page before.'),
		formTypes: z
			.array(
				z.enum([
					'CrowdFunding',
					'Membership',
					'Event',
					'Donation',
					'PaymentForm',
					'Checkout',
					'Shop',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'The type of the form CrowdFunding, Membership, Event, Donation, PaymentForm, Checkout, Shop',
			),
		withDetails: z
			.boolean()
			.optional()
			.describe(
				'Whether to return the custom fields and options. Left out, HelloAsso uses false.',
			),
		sortOrder: z
			.enum(['Asc', 'Desc'])
			.optional()
			.describe('Order of the list. Default: Desc.'),
	}),
	'payments.listByOrganization': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		from: instant.optional().describe('Only from this moment on.'),
		to: instant.optional().describe('Only before this moment.'),
		userSearchKey: z
			.string()
			.optional()
			.describe(
				'First name, last name or email address of the person or payer.',
			),
		pageIndex: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Left out, HelloAsso uses 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 20.'),
		continuationToken: z
			.string()
			.optional()
			.describe('pagination.continuationToken of the page before.'),
		states: z
			.array(
				z.enum([
					'Pending',
					'Authorized',
					'Refused',
					'Unknown',
					'Registered',
					'Error',
					'Refunded',
					'Refunding',
					'Waiting',
					'Canceled',
					'Contested',
					'WaitingBankValidation',
					'WaitingBankWithdraw',
					'Abandoned',
					'WaitingAuthentication',
					'AuthorizedPreprod',
					'Corrected',
					'Deleted',
					'Inconsistent',
					'NoDonation',
					'Init',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'The payment states Available values: Pending: A payment scheduled at a later date, not yet processed. Authorized: The payment has been authorized, validated, processed. Refused: The payment has been refused by the bank. Unknown. Registered: Represents a payment made offline. Probably for an item of type Refunded: The payment has been refunded. Refunding: The payment is being refunded.',
			),
		sortOrder: z
			.enum(['Asc', 'Desc'])
			.optional()
			.describe('Order of the list. Default: Desc.'),
		sortField: z
			.enum(['Date', 'UpdateDate', 'CreationDate'])
			.optional()
			.describe('What to sort by. Default: Date.'),
	}),
	'organizations.get': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
	}),
	'partner.listOrganizations': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 20.'),
		continuationToken: z
			.string()
			.optional()
			.describe('pagination.continuationToken of the page before.'),
	}),
	'partner.get': z.strictObject({}),
	'payments.get': z.strictObject({
		paymentId: segment.describe('The payment identifier.'),
		withFailedRefundOperation: z
			.boolean()
			.default(true)
			.describe(
				'Whether to return refunds that failed too. This plugin asks for them unless you say false. Left out, HelloAsso uses false.',
			),
	}),
	'tags.get': z.strictObject({
		tagName: segment.describe('The name of the tag.'),
		withCount: z
			.boolean()
			.optional()
			.describe(
				'If true : Count of times Tag is used. Left out, HelloAsso uses false.',
			),
		withAmount: z
			.boolean()
			.optional()
			.describe(
				'If true : Amount collected by all forms linked to this Tag. Left out, HelloAsso uses false.',
			),
	}),
	'organizations.listMine': z.strictObject({}),
	'organizations.listLegalStatuses': z.strictObject({}),
	'forms.listActivityTypes': z.strictObject({
		formType: z
			.enum([
				'CrowdFunding',
				'Membership',
				'Event',
				'Donation',
				'PaymentForm',
				'Checkout',
				'Shop',
			])
			.describe('The type of the campaign.'),
	}),
	'organizations.listCategories': z.strictObject({}),
	'tags.list': z.strictObject({}),
	'directory.searchForms': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 20.'),
		continuationToken: z
			.string()
			.optional()
			.describe('pagination.continuationToken of the page before.'),
		formName: z
			.string()
			.nullable()
			.optional()
			.describe('Textual search for form name'),
		formDescription: z
			.string()
			.nullable()
			.optional()
			.describe('Textual search for form description'),
		formZipCodes: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The zip codes where the forms are located'),
		formCities: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The cities where the forms are located'),
		formRegions: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The regions where the forms are located'),
		formDepartments: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The departments where the forms are located'),
		formCountries: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The countries where the forms are located'),
		formTypes: z
			.array(
				z.enum([
					'CrowdFunding',
					'Membership',
					'Event',
					'Donation',
					'PaymentForm',
					'Checkout',
					'Shop',
				]),
			)
			.nullable()
			.optional()
			.describe(
				'The form types : CrowdFunding, Membership, Event, Donation, PaymentForm ...',
			),
		formActivityType: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The Activity Type of the form'),
		formPublicationStartDateMin: instant
			.nullable()
			.optional()
			.describe(
				'The inclusive minimum publication date of the forms, format "yyyy-MM-ddTHH:mm:ss.fffK"',
			),
		formPublicationStartDateMax: instant
			.nullable()
			.optional()
			.describe(
				'The exclusive maximum publication date of the forms, format "yyyy-MM-ddTHH:mm:ss.fffK"',
			),
		formStartDateMin: instant
			.nullable()
			.optional()
			.describe(
				'The inclusive minimum start date of the forms, format "yyyy-MM-ddTHH:mm:ss.fffK"',
			),
		formStartDateMax: instant
			.nullable()
			.optional()
			.describe(
				'The exclusive maximum start date of the forms, format "yyyy-MM-ddTHH:mm:ss.fffK"',
			),
		formEndDateMax: instant
			.nullable()
			.optional()
			.describe(
				'The exclusive maximum end date of the forms, format "yyyy-MM-ddTHH:mm:ss.fffK"',
			),
		formEndDateMin: instant
			.nullable()
			.optional()
			.describe(
				'The inclusive minimum end date of the forms, format "yyyy-MM-ddTHH:mm:ss.fffK"',
			),
		formIsFree: z
			.boolean()
			.nullable()
			.optional()
			.describe('Allow only free forms if true'),
		formHasRemainingEntries: z
			.boolean()
			.nullable()
			.optional()
			.describe('Allow only forms with remaning entries if true'),
		formInternalTags: z
			.array(z.string())
			.nullable()
			.optional()
			.describe(
				'Allow only forms with internal tags this filter is for special operations only',
			),
		formPublicTags: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('Allow only forms with public tags'),
		organizationName: z
			.string()
			.nullable()
			.optional()
			.describe('Textual search for organization name'),
		organizationDescription: z
			.string()
			.nullable()
			.optional()
			.describe('Textual search for organization description'),
		organizationCategories: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The categories of the forms'),
		organizationTypes: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The organization types'),
		organizationZipCodes: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The zip codes where the organizations are located'),
		organizationCities: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The cities where the organizations are located'),
		organizationRegions: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The regions where the organizations are located'),
		organizationDepartments: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The departments where the organizations are located'),
		organizationFiscalReceiptEligibility: z
			.boolean()
			.nullable()
			.optional()
			.describe('Allow only organization with a fiscal receipt eligibility'),
		organizationLinkedPartners: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('Organization linked partners'),
	}),
	'directory.searchOrganizations': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records per page. Default: 20.'),
		continuationToken: z
			.string()
			.optional()
			.describe('pagination.continuationToken of the page before.'),
		name: z
			.string()
			.nullable()
			.optional()
			.describe('Textual search for organization name'),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('Textual search for organization description'),
		categories: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The categories of the organizations'),
		types: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The organization types'),
		zipCodes: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The zip codes where the organizations are located'),
		cities: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The cities where the organizations are located'),
		regions: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The regions where the organizations are located'),
		departments: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The departments where the organizations are located'),
		fiscalReceiptEligibility: z
			.boolean()
			.nullable()
			.optional()
			.describe('Allow only organization with a fiscal receipt eligibility'),
		internalTags: z
			.array(z.string())
			.nullable()
			.optional()
			.describe(
				'Allow only Organization with internal tags this filter is for special operations only',
			),
		tags: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('Allow only Organization with public tags'),
		linkedPartners: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('Allow only Organization with linked partners'),
	}),
	'orders.cancelFuturePayments': z.strictObject({
		orderId: segment.describe('The order identifier.'),
	}),
	'checkouts.create': z
		.strictObject({
			organizationSlug: segment.describe(
				'The name of the association in web addresses, from organizations.listMine.',
			),
			totalAmount: z
				.number()
				.int()
				.min(1)
				.describe(
					'What the payer pays in all, in cents. It is initialAmount plus all terms.',
				),
			initialAmount: z
				.number()
				.int()
				.min(0)
				.describe('What is paid now, in cents.'),
			itemName: z
				.string()
				.min(1)
				.max(250)
				.describe('What the payment is for, such as Adhésion 2027.'),
			backUrl: z
				.url({ protocol: /^https$/ })
				.describe('Where the payer goes when they turn back. https only.'),
			errorUrl: z
				.url({ protocol: /^https$/ })
				.describe('Where the payer goes after an error. https only.'),
			returnUrl: z
				.url({ protocol: /^https$/ })
				.describe(
					'Where the payer goes after paying. https only. Its code is no proof of payment: use checkouts.get.',
				),
			containsDonation: z
				.boolean()
				.describe('Whether a part of it is a donation.'),
			terms: z
				.array(checkoutTermInput)
				.nullable()
				.optional()
				.describe(
					'Later payments, each with an amount in cents and a date. At most one a month, none after the 27th, none in the month of the first payment and none more than 12 months later.',
				),
			payer: checkoutPayerInput.optional(),
			metadata: map
				.nullable()
				.optional()
				.describe(
					'Your own values as a JSON object, up to 20,000 characters. Notifications carry them back.',
				),
			paymentOptions: checkoutPaymentOptionsInput.optional(),
		})
		.refine(
			(value) =>
				value.totalAmount ===
				value.initialAmount +
					(value.terms ?? []).reduce((sum, term) => sum + term.amount, 0),
			'totalAmount has to be initialAmount plus all terms',
		)
		.refine(
			(value) =>
				(value.terms ?? []).every(
					(term) => Number(term.date.slice(8, 10)) <= 27,
				),
			'HelloAsso takes no later payment after the 27th of a month',
		)
		.refine(
			(value) =>
				new Set((value.terms ?? []).map((term) => term.date.slice(0, 7)))
					.size === (value.terms ?? []).length,
			'HelloAsso takes one later payment a month',
		),
	'forms.createEvent': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		formType: z.enum(['Event']).describe('Only Event works.'),
		tierList: z
			.array(tierLightModelInput)
			.nullable()
			.optional()
			.describe(
				'The prices, each with a label and a price in cents. 0 is free.',
			),
		banner: z.string().nullable().optional().describe('The banner of the form'),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('The description of form'),
		endDate: instant
			.nullable()
			.optional()
			.describe('The datetime of the activity end'),
		logo: z.string().nullable().optional().describe('The logo of the form'),
		privateTitle: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Private Title : displayed only in the organization back office',
			),
		startDate: instant
			.nullable()
			.optional()
			.describe('The datetime of the activity start'),
		title: z
			.string()
			.min(1)
			.describe(
				'The title. The web address is made from it and cannot change.',
			),
		activityTypeId: id
			.nullable()
			.optional()
			.describe('From forms.listActivityTypes.'),
		place: placeModelInput.optional().describe('PlaceModel class'),
		saleEndDate: instant
			.nullable()
			.optional()
			.describe(
				'The datetime (Inclusive) at which the sales end. If null the orders will be available until the end of the campaign.',
			),
		saleStartDate: instant
			.nullable()
			.optional()
			.describe(
				'The datetime (Inclusive) at which the users can start placing orders. If null the orders will be available as soon as the campaign is published.',
			),
		validityType: z
			.enum(['MovingYear', 'Custom', 'Illimited'])
			.optional()
			.describe('Enum which represents the membership validity type'),
		acceptOpenDonation: z
			.boolean()
			.optional()
			.describe(
				'Whether the user will be allowed to make a single open donation with an order. The amount of the donation is open, but 3 presets can be set in OpenDonationPresetAmount',
			),
		acceptOpenMonthlyDonation: z
			.boolean()
			.optional()
			.describe(
				'Whether the user will be allowed to make a monthly open donation for donation forms',
			),
		allowComment: z.boolean().optional().describe('allowComment'),
		amountVisible: z.boolean().optional().describe('amountVisible'),
		color: z.string().nullable().optional().describe('The color of the form'),
		widgetButtonText: z
			.string()
			.nullable()
			.optional()
			.describe('The text displayed in the widget button'),
		contact: contactModelInput.optional().describe('Contact class'),
		displayContributorName: z
			.boolean()
			.optional()
			.describe('Display contributor name for fundraiser and donation forms.'),
		displayParticipantsCount: z
			.boolean()
			.optional()
			.describe(
				'Indicates that the members count must be displayed on the form.',
			),
		displayRemainingEntries: z
			.boolean()
			.optional()
			.describe(
				'Indicates that the remaining entries must be displayed on the form.',
			),
		financialGoal: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The amount to raise, in cents. null means no goal.'),
		generateMembershipCards: z
			.boolean()
			.describe('Whether HelloAsso emails membership cards to members.'),
		generateTickets: z
			.boolean()
			.describe('Whether HelloAsso emails tickets to participants.'),
		invertDescriptions: z
			.boolean()
			.optional()
			.describe(
				'Allows you to add the long description above the store catalog.',
			),
		labelConditionsAndTermsFile: z
			.string()
			.nullable()
			.optional()
			.describe('Label conditions and terms file'),
		longDescription: z
			.string()
			.nullable()
			.optional()
			.describe('The long description of the form (rich Html)'),
		openDonationPresetAmounts: z
			.array(z.number().int())
			.nullable()
			.optional()
			.describe('Up to 3 amounts to propose, in cents.'),
		personalizedMessage: z
			.string()
			.nullable()
			.optional()
			.describe('Personalized message for participants'),
		projectBeneficiaries: z
			.string()
			.nullable()
			.optional()
			.describe('The project beneficiaries of the form (rich Html)'),
		projectExpensesDetails: z
			.string()
			.nullable()
			.optional()
			.describe('Details of the project expenses (rich Html)'),
		projectOwners: z
			.string()
			.nullable()
			.optional()
			.describe('Description of the project owners (rich Html)'),
		suggestMonthlyDonation: z
			.boolean()
			.optional()
			.describe('Suggest monthly donation for donation forms.'),
		displayMonthlyDonationsFirst: z
			.boolean()
			.optional()
			.describe(
				'The monthly donation option should be displayed or selected by default for donation forms.',
			),
		projectTargetCountry: z
			.string()
			.min(3)
			.max(3)
			.nullable()
			.optional()
			.describe('3 letter country code'),
		allowOrganismPayer: z
			.boolean()
			.optional()
			.describe(
				'Whether users are allowed to contribute to this form through an organism (only for donation and crowdfunding).',
			),
		allowIndividualPayer: z
			.boolean()
			.optional()
			.describe(
				'Whether user are allowed to personally contribute to this form (only for donation and crowdfunding).',
			),
		remindAbandonedCart: z
			.boolean()
			.describe('Whether HelloAsso emails people who leave without paying.'),
		displayVersion: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The form display version (only for membership and event).'),
		maxEntries: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('How many places there are in all. null means no limit.'),
	}),
	'payments.refund': z
		.strictObject({
			paymentId: segment.describe('The payment identifier.'),
			comment: z.string().optional().describe('The comment about this refund.'),
			cancelOrder: z
				.boolean()
				.describe(
					'Whether to cancel the payments still to come and the items of the order too. Only with a full refund.',
				),
			sendRefundMail: z
				.boolean()
				.describe('Whether HelloAsso emails the payer about the refund.'),
			amount: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'The part to refund, in cents, for a payment that went through Stripe. Leave it out to refund the whole payment. 0 is refused, because HelloAsso reads it as the whole payment.',
				),
		})
		.refine(
			(value) => !(value.cancelOrder && value.amount !== undefined),
			'cancelOrder works only with a full refund, so leave out amount',
		),
	'forms.setState': z.strictObject({
		organizationSlug: segment.describe(
			'The name of the association in web addresses, from organizations.listMine.',
		),
		formSlug: segment.describe(
			'The name of the campaign in web addresses, from forms.list.',
		),
		formType: z
			.enum([
				'CrowdFunding',
				'Membership',
				'Event',
				'Donation',
				'PaymentForm',
				'Checkout',
				'Shop',
			])
			.describe('The type of the campaign.'),
		state: z
			.enum(['Public', 'Private', 'Draft', 'Disabled'])
			.describe('Public, Private, Draft or Disabled.'),
	}),
	'partner.setDomain': z.strictObject({
		domain: z.string().describe('Such as example.org.'),
	}),
};

export const helloassoEndpointOutputSchemas = {
	'files.getAnswer': FileOutputSchema,
	'partner.setOrganizationNotifications': z.looseObject({
		url: text.nullish(),
		apiNotificationType: text.nullish(),
		signatureKey: text.nullable(),
	}),
	'partner.deleteOrganizationNotifications': z.null(),
	'partner.setNotifications': z.looseObject({
		url: text.nullish(),
		apiNotificationType: text.nullish(),
		signatureKey: text.nullable(),
	}),
	'partner.deleteNotifications': z.null(),
	'items.get': z.looseObject({
		order: orderLightReply.nullish(),
		payer: payerReply.nullish(),
		payments: z.array(itemPaymentReply).nullish(),
		name: text.nullish(),
		user: userReply.nullish(),
		priceCategory: text.nullish(),
		minAmount: count.nullish(),
		discount: itemDiscountReply.nullish(),
		customFields: z.array(itemCustomFieldReply).nullish(),
		options: z.array(itemOptionReply).nullish(),
		ticketUrl: text.nullish(),
		qrCode: text.nullish(),
		membershipCardUrl: text.nullish(),
		isScanned: flag.nullish(),
		ticketValidationDate: text.nullish(),
		dayOfLevy: count.nullish(),
		tierDescription: text.nullish(),
		activityLabel: text.nullish(),
		activityId: text.nullish(),
		activityCategoryLabel: text.nullish(),
		activityCategoryId: text.nullish(),
		tierId: text.nullish(),
		comment: text.nullish(),
		id: text,
		amount: count.nullish(),
		type: text.nullish(),
		initialAmount: count.nullish(),
		state: text.nullish(),
	}),
	'orders.get': z.looseObject({
		payer: payerReply.nullish(),
		items: z.array(orderItemReply).nullish(),
		payments: z.array(orderPaymentReply).nullish(),
		amount: orderAmountModelReply.nullish(),
		id: text,
		date: text.nullish(),
		formSlug: text.nullish(),
		formType: text.nullish(),
		organizationName: text.nullish(),
		organizationSlug: text.nullish(),
		organizationType: text.nullish(),
		organizationIsUnderColucheLaw: flag.nullish(),
		checkoutIntentId: text.nullish(),
		meta: metaModelReply.nullish(),
		isAnonymous: flag.nullish(),
		isAmountHidden: flag.nullish(),
	}),
	'orders.getLinks': z.looseObject({
		payer: payerReply.nullish(),
		items: z.array(orderItemReply).nullish(),
		payments: z.array(orderPaymentReply).nullish(),
		amount: orderAmountModelReply.nullish(),
		id: text,
		date: text.nullish(),
		formSlug: text.nullish(),
		formType: text.nullish(),
		organizationName: text.nullish(),
		organizationSlug: text.nullish(),
		organizationType: text.nullish(),
		organizationIsUnderColucheLaw: flag.nullish(),
		checkoutIntentId: text.nullish(),
		meta: metaModelReply.nullish(),
		isAnonymous: flag.nullish(),
		isAmountHidden: flag.nullish(),
	}),
	'payouts.get': z.array(cashoutExportRowModelReply),
	'checkouts.get': z.looseObject({
		metadata: open.nullish(),
		order: orderDetailReply.nullish(),
		id: text,
		redirectUrl: text.nullish(),
	}),
	'items.listByForm': z.looseObject({
		data: z.array(soldItemReply),
		pagination: paginationModelReply.nullish(),
	}),
	'orders.listByForm': z.looseObject({
		data: z.array(orderReply).nullable(),
		pagination: paginationModelReply.nullish(),
	}),
	'payments.listByForm': z.looseObject({
		data: z.array(paymentReply).nullable(),
		pagination: paginationModelReply.nullish(),
	}),
	'forms.get': formPublicModelReply,
	'forms.getStats': formStatsModelReply,
	'forms.list': z.looseObject({
		data: z.array(formLightModelReply).nullable(),
		pagination: paginationModelReply.nullish(),
	}),
	'forms.listTypes': z.array(text),
	'items.listByOrganization': z.looseObject({
		data: z.array(soldItemReply),
		pagination: paginationModelReply.nullish(),
	}),
	'orders.listByOrganization': z.looseObject({
		data: z.array(orderReply).nullable(),
		pagination: paginationModelReply.nullish(),
	}),
	'payments.listByOrganization': z.looseObject({
		data: z.array(paymentReply).nullable(),
		pagination: paginationModelReply.nullish(),
	}),
	'organizations.get': organizationPublicModelReply,
	'partner.listOrganizations': z.looseObject({
		data: z.array(partnerOrganizationModelReply).nullable(),
		pagination: paginationModelReply.nullish(),
	}),
	'partner.get': partnerPublicModelReply,
	'payments.get': z.looseObject({
		cardExpirationDate: text.nullish(),
		disputes: z.array(disputeOperationLightModelReply).nullish(),
		order: orderLightReply.nullish(),
		payer: payerReply.nullish(),
		items: z.array(paymentItemReply).nullish(),
		displayData: paymentDisplayDataReply.nullish(),
		cashOutDate: text.nullish(),
		idCashOut: text.nullish(),
		cashOutState: text.nullish(),
		paymentReceiptUrl: text.nullish(),
		fiscalReceiptUrl: text.nullish(),
		id: text,
		amount: count.nullish(),
		amountTip: count.nullish(),
		amountInsurance: count.nullish(),
		date: text.nullish(),
		paymentMeans: text.nullish(),
		installmentNumber: count.nullish(),
		state: text.nullish(),
		type: text.nullish(),
		meta: metaModelReply.nullish(),
		paymentOffLineMean: text.nullish(),
		refundOperations: z.array(refundOperationLightModelReply).nullish(),
	}),
	'tags.get': z.looseObject({
		id: text,
		name: text.nullish(),
		formCount: count.nullish(),
		organizationCount: count.nullish(),
		tagType: text.nullish(),
		tagParent: internalTagModelReply.nullish(),
		amountCollected: count.nullish(),
	}),
	'organizations.listMine': z.array(organizationLightModelReply),
	'organizations.listLegalStatuses': z.array(companyLegalStatusModelReply),
	'forms.listActivityTypes': z.array(formActivityModelReply),
	'organizations.listCategories': z.array(organismCategoryModelReply),
	'tags.list': z.array(publicTagModelReply),
	'directory.searchForms': z.looseObject({
		data: z.array(synchronizableFormModelReply).nullable(),
		pagination: paginationModelReply.nullish(),
	}),
	'directory.searchOrganizations': z.looseObject({
		data: z.array(synchronizableOrganizationModelReply).nullable(),
		pagination: paginationModelReply.nullish(),
	}),
	'orders.cancelFuturePayments': z.null(),
	'checkouts.create': z.looseObject({ id: text, redirectUrl: text.nullish() }),
	'forms.createEvent': z.looseObject({
		formSlug: text.nullable(),
		organizationSlug: text.nullish(),
		publicUrl: text.nullish(),
	}),
	'payments.refund': z.looseObject({
		id: text,
		amount: count.nullish(),
		cancelOrder: flag.nullish(),
		creationDate: text.nullish(),
		state: text.nullish(),
		sendRefundMail: flag.nullish(),
		paymentId: text.nullish(),
	}),
	'forms.setState': z.null(),
	'partner.setDomain': z.null(),
};
