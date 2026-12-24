import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);
// Linked records come back whole, as an ID and a few fields, or empty, depending on fields.
const linked = z.looseObject({
	Uid: z.string().nullish(),
	Name: z.string().nullish(),
});
const numeric = z.union([z.number(), z.string()]);
const list = <T extends z.ZodType>(item: T) =>
	z.looseObject({
		metadata: z
			.looseObject({
				limit: numeric.nullish(),
				offset: numeric.nullish(),
				total: numeric.nullish(),
			})
			.nullish(),
		items: z.array(item),
	});
// Outseta reads these query names itself, so a filter must not carry them.
const reserved = new Set(['fields', 'limit', 'offset', 'orderby', 'donotlog']);
const filter = z
	.record(
		z
			.string()
			.regex(/^[A-Za-z]\w*(\.\w+)*$/)
			.refine((k) => !reserved.has(k.toLowerCase())),
		z.union([z.string(), z.number(), z.boolean()]),
	)
	.describe(
		'Property names and values. Add __gt, __gte, __lt, __lte, __ne or __isnull to a name, and * to a text value for a partial match.',
	);
// Outseta mixes custom properties with its own fields. Its own go in body, where each is checked.
const standard = {
	person: [
		'Account',
		'AccountUids',
		'ActivityEventData',
		'Created',
		'DealPeople',
		'DiscordUser',
		'Email',
		'EmailListPerson',
		'FirstName',
		'FullName',
		'HasLoggedIn',
		'HasUnsubscribed',
		'IPAddress',
		'IsConnectedToDiscord',
		'Language',
		'LastLoginDateTime',
		'LastName',
		'LeadFormSubmissions',
		'MailingAddress',
		'OAuthGoogleProfileId',
		'OAuthIntegrationStatus',
		'OptInToEmailList',
		'PasswordLastUpdated',
		'PasswordMustChange',
		'PersonAccount',
		'PhoneMobile',
		'PhoneWork',
		'ProfileImageS3Url',
		'RecaptchaToken',
		'Referer',
		'SchemaLessData',
		'Timezone',
		'Title',
		'Uid',
		'Updated',
		'UserAgent',
		'UserAgentPlatformBrowser',
		'_objectType',
	],
	account: [
		'AccountSpecificPageUrl1',
		'AccountSpecificPageUrl10',
		'AccountSpecificPageUrl2',
		'AccountSpecificPageUrl3',
		'AccountSpecificPageUrl4',
		'AccountSpecificPageUrl5',
		'AccountSpecificPageUrl6',
		'AccountSpecificPageUrl7',
		'AccountSpecificPageUrl8',
		'AccountSpecificPageUrl9',
		'AccountStage',
		'AccountStageLabel',
		'ActivityEventData',
		'BillingAddress',
		'ClientIdentifier',
		'Created',
		'Currency',
		'CurrentStripeProductInstances',
		'CurrentStripeProducts',
		'CurrentSubscription',
		'Deals',
		'DomainName',
		'EngagementMetrics',
		'HasLoggedIn',
		'InvoiceNotes',
		'IsDemo',
		'IsLivemode',
		'LastLoginDateTime',
		'LatestSubscription',
		'LifetimeRevenue',
		'MailingAddress',
		'Name',
		'NextStripeInvoiceDate',
		'Nonce',
		'PaymentInformation',
		'PersonAccount',
		'PrimaryContact',
		'PrimaryStripeSubscription',
		'PrimarySubscription',
		'RecaptchaToken',
		'RewardFulReferralId',
		'SchemaLessData',
		'StripeCheckoutMetadata',
		'StripeDefaultPaymentMethodId',
		'StripeId',
		'StripeInvoices',
		'StripeNextInvoiceSequence',
		'StripePaymentMethods',
		'StripePrice',
		'StripePriceIds',
		'StripePromotionCode',
		'StripeSubscriptions',
		'Subscriptions',
		'TaxId',
		'TaxIdIsInvalid',
		'TaxIdType',
		'TaxIds',
		'TaxStatus',
		'TenantBillingSystem',
		'ToltReferralId',
		'Uid',
		'Updated',
		'WebflowSlug',
		'_objectType',
	],
	deal: [
		'Account',
		'AccountId',
		'ActivityEventData',
		'Amount',
		'AssignedToPersonClientIdentifier',
		'Contacts',
		'Created',
		'DealPeople',
		'DealPipelineStage',
		'DueDate',
		'Name',
		'Owner',
		'PipelineUid',
		'SchemaLessData',
		'Uid',
		'Updated',
		'Weight',
		'_objectType',
	],
};
const custom = (kind: keyof typeof standard) =>
	z.record(
		z
			.string()
			.regex(/^[A-Za-z]\w*$/)
			.refine(
				(k) => !standard[kind].includes(k),
				'That is a standard field, so send it in body',
			),
		z.json(),
	);
const tag = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	Name: z.string().nullish(),
	SystemName: z.string().nullish(),
	SystemDescription: z.string().nullish(),
	TagColor: numeric.nullish(),
	EntityType: numeric.nullish(),
});
const customProperty = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	ControlType: z.string().nullish(),
	ControlParams: z.string().nullish(),
	Label: z.string().nullish(),
	SystemName: z.string().nullish(),
	EntityType: numeric.nullish(),
	UserAccess: numeric.nullish(),
	Position: numeric.nullish(),
	Hidden: z.boolean().nullish(),
});
const ticket = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	SubmittedDateTime: z.string().nullish(),
	LastActivity: z.string().nullish(),
	FromPerson: linked.nullish(),
	AssignedToPersonClientIdentifier: z.string().nullish(),
	Subject: z.string().nullish(),
	Body: z.string().nullish(),
	UserAgent: z.string().nullish(),
	Status: numeric.nullish(),
	Source: numeric.nullish(),
	CaseHistories: z.array(linked).nullish(),
	CaseTags: z.array(linked).nullish(),
	HasUnread: z.boolean().nullish(),
	IsOnline: z.boolean().nullish(),
	LastCaseHistory: linked.nullish(),
	Participants: z.string().nullish(),
	Score: numeric.nullish(),
});
const ticketResult = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	HistoryDateTime: z.string().nullish(),
	Case: linked.nullish(),
	AgentName: z.string().nullish(),
	Comment: z.string().nullish(),
	Type: numeric.nullish(),
	SeenDateTime: z.string().nullish(),
	ClickDateTime: z.string().nullish(),
	UniqueIdentifier: z.string().nullish(),
	PersonEmail: z.string().nullish(),
	NewUvi: z.string().nullish(),
});
const article = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	Weight: numeric.nullish(),
	Title: z.string().nullish(),
	Body: z.string().nullish(),
	SupportArticleStatus: numeric.nullish(),
	Category: linked.nullish(),
	Keywords: z.string().nullish(),
	Tags: z.array(linked).nullish(),
});
const articleResult = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	Weight: numeric.nullish(),
	Articles: z.array(linked).nullish(),
});
const template = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	Name: z.string().nullish(),
	Subject: z.string().nullish(),
	Body: z.string().nullish(),
	Design: z.string().nullish(),
	Description: z.string().nullish(),
	SystemName: z.string().nullish(),
	IsInternal: z.boolean().nullish(),
	AvailableTokens: z.string().nullish(),
	RequiredTokens: z.string().nullish(),
	Tag: z.string().nullish(),
	Tags: z.array(linked).nullish(),
});
const templateResult = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	Template: linked.nullish(),
	Recipient: linked.nullish(),
	UniqueMessageId: z.string().nullish(),
	Subject: z.string().nullish(),
	FromEmail: z.string().nullish(),
	FromName: z.string().nullish(),
	SendDateTime: z.string().nullish(),
	ProcessDateTime: z.string().nullish(),
	DeliverDateTime: z.string().nullish(),
	BounceDateTime: z.string().nullish(),
	SpamDateTime: z.string().nullish(),
	OpenDateTime: z.string().nullish(),
	ClickDateTime: z.string().nullish(),
	UnsubscribeDateTime: z.string().nullish(),
	SendError: z.string().nullish(),
});
const templateResultResult = z.looseObject({
	Key: z.string().nullish(),
	Name: z.string().nullish(),
	SentWhen: z.string().nullish(),
	TemplateSystemNames: z.array(z.json()).nullish(),
	IsEnabled: z.boolean().nullish(),
});
const drip = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	IsActive: z.boolean().nullish(),
	Campaign: linked.nullish(),
	TriggerId: numeric.nullish(),
	TriggerStartValue: z.string().nullish(),
	TriggerStopValue: z.string().nullish(),
	DripCampaignMessages: z.array(linked).nullish(),
	AllowRepeatProcessing: z.boolean().nullish(),
	StartDripToExistingMembers: z.boolean().nullish(),
	MarkExistingRecipientsDone: z.boolean().nullish(),
});
const dripResult = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	DripCampaign: linked.nullish(),
	Message: linked.nullish(),
	DelayFromPriorDay: numeric.nullish(),
	DelayInHours: numeric.nullish(),
	Weight: numeric.nullish(),
});
const broadcast = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	SendDateTime: z.string().nullish(),
	NextRunDateTime: z.string().nullish(),
	Campaign: linked.nullish(),
	Message: linked.nullish(),
	RecipientData: z.string().nullish(),
	EmailListUids: z.array(z.json()).nullish(),
	SegmentUids: z.array(z.json()).nullish(),
	TemplateUid: z.string().nullish(),
	Status: numeric.nullish(),
	ErrorMessage: z.string().nullish(),
	Tags: z.array(linked).nullish(),
});
const emailList = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	WelcomeSubject: z.string().nullish(),
	WelcomeBody: z.string().nullish(),
	WelcomeFromName: z.string().nullish(),
	WelcomeFromEmail: z.string().nullish(),
	RequiresDoubleOptIn: z.boolean().nullish(),
	IsInternal: z.boolean().nullish(),
	EmailListPerson: z.array(linked).nullish(),
	FieldConfigurationDataJSON: z.string().nullish(),
	CountSubscriptionsActive: numeric.nullish(),
	CountSubscriptionsBounce: numeric.nullish(),
	CountSubscriptionsIssues: numeric.nullish(),
	CountSubscriptionsNotConfirmed: numeric.nullish(),
	CountSubscriptionsSpam: numeric.nullish(),
	CountSubscriptionsUnsubscribed: numeric.nullish(),
});
const emailListResult = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	EmailList: linked.nullish(),
	Person: linked.nullish(),
	EmailListSubscriberStatus: numeric.nullish(),
	SubscribedDate: z.string().nullish(),
	ConfirmedDate: z.string().nullish(),
	ConfirmationNotes: z.string().nullish(),
	UnsubscribedDate: z.string().nullish(),
	CleanedDate: z.string().nullish(),
	WelcomeEmailDeliverDateTime: z.string().nullish(),
	WelcomeEmailOpenDateTime: z.string().nullish(),
	UnsubscribeReason: z.string().nullish(),
	UnsubscribeReasonOther: z.string().nullish(),
	SendWelcomeEmail: z.boolean().nullish(),
	Source: z.string().nullish(),
});
const deal = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	Name: z.string().nullish(),
	Amount: numeric.nullish(),
	DueDate: z.string().nullish(),
	AssignedToPersonClientIdentifier: z.string().nullish(),
	Weight: numeric.nullish(),
	DealPipelineStage: linked.nullish(),
	Account: linked.nullish(),
	DealPeople: z.array(linked).nullish(),
	Contacts: z.string().nullish(),
	AccountId: numeric.nullish(),
	Owner: linked.nullish(),
	PipelineUid: z.string().nullish(),
});
const registration = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	StripeId: z.string().nullish(),
	IsLivemode: z.boolean().nullish(),
	Name: z.string().nullish(),
	ClientIdentifier: z.string().nullish(),
	Currency: z.string().nullish(),
	InvoiceNotes: z.string().nullish(),
	IsDemo: z.boolean().nullish(),
	BillingAddress: linked.nullish(),
	MailingAddress: linked.nullish(),
	AccountStage: numeric.nullish(),
	PaymentInformation: linked.nullish(),
	PersonAccount: z.array(linked).nullish(),
	StripeDefaultPaymentMethodId: z.string().nullish(),
	StripeInvoices: z.array(linked).nullish(),
	StripePaymentMethods: z.array(linked).nullish(),
	StripeSubscriptions: z.array(linked).nullish(),
	Subscriptions: z.array(linked).nullish(),
	Deals: z.array(linked).nullish(),
	LastLoginDateTime: z.string().nullish(),
	AccountSpecificPageUrl1: z.string().nullish(),
	AccountSpecificPageUrl2: z.string().nullish(),
	AccountSpecificPageUrl3: z.string().nullish(),
	AccountSpecificPageUrl4: z.string().nullish(),
	AccountSpecificPageUrl5: z.string().nullish(),
	AccountSpecificPageUrl6: z.string().nullish(),
	AccountSpecificPageUrl7: z.string().nullish(),
	AccountSpecificPageUrl8: z.string().nullish(),
	AccountSpecificPageUrl9: z.string().nullish(),
	AccountSpecificPageUrl10: z.string().nullish(),
	RewardFulReferralId: z.string().nullish(),
	ToltReferralId: z.string().nullish(),
	TaxIds: z.array(linked).nullish(),
	TaxStatus: z.string().nullish(),
	AccountStageLabel: z.string().nullish(),
	CurrentStripeProducts: z.string().nullish(),
	CurrentStripeProductInstances: z.array(linked).nullish(),
	CurrentSubscription: linked.nullish(),
	DomainName: z.string().nullish(),
	TenantBillingSystem: numeric.nullish(),
	HasLoggedIn: z.boolean().nullish(),
	LatestSubscription: linked.nullish(),
	LifetimeRevenue: numeric.nullish(),
	NextStripeInvoiceDate: z.string().nullish(),
	PrimaryContact: linked.nullish(),
	PrimarySubscription: linked.nullish(),
	PrimaryStripeSubscription: linked.nullish(),
	EngagementMetrics: z.json().nullish(),
	StripeCheckoutMetadata: z.json().nullish(),
	StripeNextInvoiceSequence: numeric.nullish(),
	StripePrice: z.array(z.json()).nullish(),
	StripePriceIds: z.string().nullish(),
	StripePromotionCode: z.string().nullish(),
	TaxId: z.string().nullish(),
	TaxIdIsInvalid: z.boolean().nullish(),
	TaxIdType: z.string().nullish(),
	WebflowSlug: z.string().nullish(),
});
const account = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	Person: linked.nullish(),
	Account: linked.nullish(),
	IsPrimary: z.boolean().nullish(),
	ReceiveInvoices: z.boolean().nullish(),
	Role: numeric.nullish(),
});
const person = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	Email: z.string().nullish(),
	FirstName: z.string().nullish(),
	LastName: z.string().nullish(),
	MailingAddress: linked.nullish(),
	PasswordLastUpdated: z.string().nullish(),
	PasswordMustChange: z.boolean().nullish(),
	PhoneMobile: z.string().nullish(),
	PhoneWork: z.string().nullish(),
	ProfileImageS3Url: z.string().nullish(),
	Title: z.string().nullish(),
	Timezone: z.string().nullish(),
	Language: z.string().nullish(),
	IPAddress: z.string().nullish(),
	Referer: z.string().nullish(),
	UserAgent: z.string().nullish(),
	LastLoginDateTime: z.string().nullish(),
	OAuthGoogleProfileId: z.string().nullish(),
	PersonAccount: z.array(linked).nullish(),
	DealPeople: z.array(linked).nullish(),
	LeadFormSubmissions: z.array(linked).nullish(),
	Account: linked.nullish(),
	AccountUids: z.string().nullish(),
	EmailListPerson: z.array(linked).nullish(),
	FullName: z.string().nullish(),
	HasLoggedIn: z.boolean().nullish(),
	OAuthIntegrationStatus: numeric.nullish(),
	OptInToEmailList: z.boolean().nullish(),
	UserAgentPlatformBrowser: z.string().nullish(),
	HasUnsubscribed: z.boolean().nullish(),
	DiscordUser: linked.nullish(),
	IsConnectedToDiscord: z.boolean().nullish(),
});
const activity = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	Title: z.string().nullish(),
	Description: z.string().nullish(),
	ActivityData: z.string().nullish(),
	ActivityDateTime: z.string().nullish(),
	ActivityType: numeric.nullish(),
	EntityType: numeric.nullish(),
	EntityUid: z.string().nullish(),
	Message: z.string().nullish(),
});
const subscription = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	BillingRenewalTerm: numeric.nullish(),
	Account: linked.nullish(),
	Plan: linked.nullish(),
	Quantity: numeric.nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.string().nullish(),
	ExpirationDate: z.string().nullish(),
	RenewalDate: z.string().nullish(),
	NewRequiredQuantity: numeric.nullish(),
	IsPlanUpgradeRequired: z.boolean().nullish(),
	PlanUpgradeRequiredMessage: z.string().nullish(),
	SubscriptionAddOns: z.array(linked).nullish(),
	DiscountCouponSubscriptions: z.array(linked).nullish(),
	DiscountCode: z.string().nullish(),
	DiscountCouponExpirationDate: z.string().nullish(),
	LatestInvoice: linked.nullish(),
	Rate: numeric.nullish(),
});
const subscriptionResult = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	InvoiceDate: z.string().nullish(),
	PaymentReminderSentDate: z.string().nullish(),
	Number: numeric.nullish(),
	BillingInvoiceStatus: numeric.nullish(),
	Subscription: linked.nullish(),
	Amount: numeric.nullish(),
	AmountOutstanding: numeric.nullish(),
	InvoiceLineItems: z.array(linked).nullish(),
	IsUserGenerated: z.boolean().nullish(),
	StripeTaxCalculationId: z.string().nullish(),
	StripeTaxBehavior: z.string().nullish(),
	AmountCredit: numeric.nullish(),
	AmountDiscount: numeric.nullish(),
	AmountPaid: numeric.nullish(),
	AmountRefunded: numeric.nullish(),
	AmountSubtotal: numeric.nullish(),
	AmountTax: numeric.nullish(),
	AmountTaxRefunded: numeric.nullish(),
	IsTaxable: z.boolean().nullish(),
	HasPaymentGatewayTransactions: z.boolean().nullish(),
	StripePaymentTransactionIds: z.string().nullish(),
	StripeRefundTransactionIds: z.string().nullish(),
	StripeTaxRefundTransactionIds: z.string().nullish(),
});
const subscriptionAddOn = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	BillingRenewalTerm: numeric.nullish(),
	Subscription: linked.nullish(),
	AddOn: linked.nullish(),
	Quantity: numeric.nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.string().nullish(),
	ExpirationDate: z.string().nullish(),
	RenewalDate: z.string().nullish(),
	NewRequiredQuantity: numeric.nullish(),
	Rate: numeric.nullish(),
});
const usage = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	UsageDate: z.string().nullish(),
	Invoice: linked.nullish(),
	SubscriptionAddOn: linked.nullish(),
	Amount: numeric.nullish(),
	AdditionalUsageData: z.string().nullish(),
});
const payment = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	TransactionDate: z.string().nullish(),
	BillingTransactionType: numeric.nullish(),
	Account: linked.nullish(),
	Invoice: linked.nullish(),
	Amount: numeric.nullish(),
	IsCaptured: z.boolean().nullish(),
	IsElectronicTransaction: z.boolean().nullish(),
});
const plan = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	PlanFamily: linked.nullish(),
	AccountRegistrationMode: numeric.nullish(),
	IsQuantityEditable: z.boolean().nullish(),
	MinimumQuantity: numeric.nullish(),
	MaximumPeople: numeric.nullish(),
	MonthlyRate: numeric.nullish(),
	AnnualRate: numeric.nullish(),
	QuarterlyRate: numeric.nullish(),
	OneTimeRate: numeric.nullish(),
	SetupFee: numeric.nullish(),
	SkipSetupFeeOnPlanChange: z.boolean().nullish(),
	IsTaxable: z.boolean().nullish(),
	IsActive: z.boolean().nullish(),
	IsPerUser: z.boolean().nullish(),
	RequirePaymentInformation: z.boolean().nullish(),
	TrialPeriodDays: numeric.nullish(),
	TrialUntilDate: z.string().nullish(),
	ExpiresAfterMonths: numeric.nullish(),
	ExpirationDate: z.string().nullish(),
	PostLoginPath: z.string().nullish(),
	StripeTaxCodeId: z.string().nullish(),
	UnitOfMeasure: z.string().nullish(),
	PlanAddOns: z.array(linked).nullish(),
	ContentGroups: z.array(linked).nullish(),
	NumberOfSubscriptions: numeric.nullish(),
});
const planResult = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	Plan: linked.nullish(),
	AddOn: linked.nullish(),
	IsUserSelectable: z.boolean().nullish(),
});
const planFamily = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	Name: z.string().nullish(),
	IsActive: z.boolean().nullish(),
	IsDefault: z.boolean().nullish(),
	Plans: z.array(linked).nullish(),
});
const discount = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	UniqueIdentifier: z.string().nullish(),
	Name: z.string().nullish(),
	IsActive: z.boolean().nullish(),
	AmountOff: numeric.nullish(),
	PercentOff: numeric.nullish(),
	RedeemBy: z.string().nullish(),
	Duration: numeric.nullish(),
	DurationInMonths: numeric.nullish(),
	TimesRedeemed: numeric.nullish(),
	MaxRedemptions: numeric.nullish(),
	DiscountCouponPlans: z.array(linked).nullish(),
	ApplyToAddOns: z.boolean().nullish(),
	IsInUse: z.boolean().nullish(),
	PlanUids: z.string().nullish(),
});
const discountResult = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	RedeemedDate: z.string().nullish(),
	ExpireDate: z.string().nullish(),
	Subscription: linked.nullish(),
	DiscountCoupon: linked.nullish(),
});
const stripeSubscription = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	StripeId: z.string().nullish(),
	IsLivemode: z.boolean().nullish(),
	ApplicationFeePercent: numeric.nullish(),
	BillingCycleAnchor: z.string().nullish(),
	CancelAt: z.string().nullish(),
	CancelAtPeriodEnd: z.boolean().nullish(),
	StripeSubscriptionCancellation: linked.nullish(),
	Currency: z.string().nullish(),
	EndedAt: z.string().nullish(),
	PauseCollection_Behavior: z.string().nullish(),
	PauseCollection_ResumesAt: z.string().nullish(),
	StartDate: z.string().nullish(),
	Status: z.string().nullish(),
	TrialEnd: z.string().nullish(),
	StripeDiscounts: z.array(linked).nullish(),
	StripeSubscriptionItems: z.array(linked).nullish(),
	StripeSubscriptionSchedules: z.array(linked).nullish(),
	Account: linked.nullish(),
	ExpirationDate: z.string().nullish(),
	IsCancelling: z.boolean().nullish(),
	AccountUid: z.string().nullish(),
	CollectionMethod: z.string().nullish(),
	CustomerId: z.string().nullish(),
	DaysUntilDue: numeric.nullish(),
	PaymentUrl: z.string().nullish(),
	ScheduleId: z.string().nullish(),
	StripeDiscountIds: z.array(z.json()).nullish(),
	StripePriceIds: z.string().nullish(),
	TrialPeriodDays: numeric.nullish(),
	CurrentStripeSubscriptionSchedule: linked.nullish(),
});
const stripeSubscriptionResult = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	StripeId: z.string().nullish(),
	IsLivemode: z.boolean().nullish(),
	AmountDue: numeric.nullish(),
	AmountPaid: numeric.nullish(),
	AmountShipping: numeric.nullish(),
	AttemptCount: numeric.nullish(),
	Attempted: z.boolean().nullish(),
	Currency: z.string().nullish(),
	Description: z.string().nullish(),
	FinalizedAt: z.string().nullish(),
	HostedInvoiceUrl: z.string().nullish(),
	InvoicePdf: z.string().nullish(),
	NextPaymentAttempt: z.string().nullish(),
	Number: z.string().nullish(),
	PeriodEnd: z.string().nullish(),
	PeriodStart: z.string().nullish(),
	Status: z.string().nullish(),
	StripeDiscounts: z.array(linked).nullish(),
	StripeInvoiceDiscountAmounts: z.array(linked).nullish(),
	StripeInvoiceLineItems: z.array(linked).nullish(),
	StripeInvoicePayments: z.array(linked).nullish(),
	SubTotal: numeric.nullish(),
	SubTotalExcludingTax: numeric.nullish(),
	SubscriptionId: z.string().nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
	TotalExcludingTax: numeric.nullish(),
	Account: linked.nullish(),
	IsImported: z.boolean().nullish(),
	IsRefunded: z.boolean().nullish(),
	CurrencyAmountCreditedPostPayment: numeric.nullish(),
	CurrencyAmountCreditedPrePayment: numeric.nullish(),
	CurrencyAmountDue: numeric.nullish(),
	CurrencyAmountPaid: numeric.nullish(),
	CurrencySymbol: z.string().nullish(),
	CurrencyTotal: numeric.nullish(),
	CurrencyTotalExcludingTax: numeric.nullish(),
	CurrencySubTotal: numeric.nullish(),
	CurrencySubTotalExcludingTax: numeric.nullish(),
	CurrencyTax: numeric.nullish(),
	DaysUntilDue: numeric.nullish(),
	CustomerId: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	PaymentStatus: z.string().nullish(),
	StripeCreditNotes: z.array(linked).nullish(),
	StripePaymentMethodId: z.string().nullish(),
});
const stripeInvoice = z.looseObject({
	CountImported: numeric.nullish(),
	CountError: numeric.nullish(),
	CountTotal: numeric.nullish(),
	ErrorMessages: z.array(z.json()).nullish(),
});
const stripeInvoiceResult = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	StripeId: z.string().nullish(),
	IsLivemode: z.boolean().nullish(),
	StripeInvoice: linked.nullish(),
	Amount: numeric.nullish(),
	Currency: z.string().nullish(),
	Description: z.string().nullish(),
	PeriodStart: z.string().nullish(),
	PeriodEnd: z.string().nullish(),
	Quantity: numeric.nullish(),
	StripeDiscounts: z.array(linked).nullish(),
	StripePrice: linked.nullish(),
	EndDate: z.string().nullish(),
	LineType: z.string().nullish(),
	CurrencyAmount: numeric.nullish(),
	PriceId: z.string().nullish(),
	Proration: z.boolean().nullish(),
});
const stripePaymentMethod = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	StripeId: z.string().nullish(),
	IsLivemode: z.boolean().nullish(),
	Account: linked.nullish(),
	Card_Brand: z.string().nullish(),
	Card_ExpMonth: numeric.nullish(),
	Card_ExpYear: numeric.nullish(),
	Card_Wallet_Type: z.string().nullish(),
	BankName: z.string().nullish(),
	Last4: z.string().nullish(),
	Type: z.string().nullish(),
	Label: z.string().nullish(),
});
const stripePrice = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	StripeId: z.string().nullish(),
	IsLivemode: z.boolean().nullish(),
	BillingScheme: z.string().nullish(),
	Currency: z.string().nullish(),
	CustomUnitAmount_Maximum: numeric.nullish(),
	CustomUnitAmount_Minimum: numeric.nullish(),
	CustomUnitAmount_Preset: numeric.nullish(),
	IsActive: z.boolean().nullish(),
	Nickname: z.string().nullish(),
	Recurring_Interval: z.string().nullish(),
	Recurring_IntervalCount: numeric.nullish(),
	Recurring_StripeMeter: linked.nullish(),
	Recurring_UsageType: z.string().nullish(),
	StripeProduct: linked.nullish(),
	TaxBehavior: z.string().nullish(),
	TiersMode: z.string().nullish(),
	TransformQuantity_DivideBy: numeric.nullish(),
	Type: z.string().nullish(),
	UnitAmount: numeric.nullish(),
	UnitAmountDecimal: numeric.nullish(),
	ShowInSignUpForm: z.boolean().nullish(),
	CurrencySymbol: z.string().nullish(),
	CurrencyUnitAmount: numeric.nullish(),
	CurrencyUnitAmountDecimal: numeric.nullish(),
	Recurring_IntervalDays: numeric.nullish(),
	Recurring_Description: z.string().nullish(),
	StripeMeterId: z.string().nullish(),
	StripeProductId: z.string().nullish(),
});
const stripeProduct = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	StripeId: z.string().nullish(),
	IsLivemode: z.boolean().nullish(),
	Name: z.string().nullish(),
	DefaultPriceId: z.string().nullish(),
	Description: z.string().nullish(),
	IsActive: z.boolean().nullish(),
	TaxCodeId: z.string().nullish(),
	UnitLabel: z.string().nullish(),
	ContentGroups: z.array(linked).nullish(),
	StripePrices: z.array(linked).nullish(),
	AccountRegistrationMode: numeric.nullish(),
	ExpiresAfterMonths: numeric.nullish(),
	ExpirationDate: z.string().nullish(),
	IsPerUser: z.boolean().nullish(),
	IsQuantityEditable: z.boolean().nullish(),
	MaximumPeople: numeric.nullish(),
	MinimumQuantity: numeric.nullish(),
	PostLoginPath: z.string().nullish(),
	PostPurchaseUrl: z.string().nullish(),
	RequirePaymentInformation: z.boolean().nullish(),
	StripeProductCrossSells: z.array(linked).nullish(),
	TrialPeriodDays: numeric.nullish(),
	TrialUntilDate: z.string().nullish(),
	NumberOfPurchases: numeric.nullish(),
	NumberOfSubscriptions: numeric.nullish(),
	Quantity: numeric.nullish(),
	StripeProductFamily: linked.nullish(),
});
const stripeProductFamily = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	Name: z.string().nullish(),
	IsActive: z.boolean().nullish(),
	IsDefault: z.boolean().nullish(),
	BillingCycleAnchorDayOfMonth: numeric.nullish(),
	BillingCycleAnchorHour: numeric.nullish(),
	BillingCycleAnchorMonth: numeric.nullish(),
	ExpirationDate: z.string().nullish(),
	ExpiresAfterMonths: numeric.nullish(),
	StripeProducts: z.array(linked).nullish(),
});
const stripeCoupon = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	StripeId: z.string().nullish(),
	IsLivemode: z.boolean().nullish(),
	AmountOff: numeric.nullish(),
	AppliesToProducts: z.array(linked).nullish(),
	Currency: z.string().nullish(),
	Duration: z.string().nullish(),
	DurationInMonths: numeric.nullish(),
	MaxRedemptions: numeric.nullish(),
	Name: z.string().nullish(),
	PercentOff: numeric.nullish(),
	RedeemBy: z.string().nullish(),
	TimesRedeemed: numeric.nullish(),
	Valid: z.boolean().nullish(),
	AppliesToProductIds: z.array(z.json()).nullish(),
	CanDelete: z.boolean().nullish(),
	CurrencySymbol: z.string().nullish(),
	CurrencyAmountOff: numeric.nullish(),
});
const stripeCouponResult = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	StripeId: z.string().nullish(),
	IsLivemode: z.boolean().nullish(),
	Account: linked.nullish(),
	CheckoutSessionId: z.string().nullish(),
	End: z.string().nullish(),
	InvoiceId: z.string().nullish(),
	InvoiceItemId: z.string().nullish(),
	IsDeleted: z.boolean().nullish(),
	Start: z.string().nullish(),
	StripeCoupon: linked.nullish(),
	StripePromotionCode: linked.nullish(),
	SubscriptionId: z.string().nullish(),
	SubscriptionItemId: z.string().nullish(),
	CouponId: z.string().nullish(),
	CustomerId: z.string().nullish(),
	StripeInvoice: linked.nullish(),
	StripeSubscription: linked.nullish(),
	PromotionCodeId: z.string().nullish(),
});
const stripePromotionCode = z.looseObject({
	Uid: z.string().nullish(),
	_objectType: z.string().nullish(),
	Created: z.string().nullish(),
	Updated: z.string().nullish(),
	StripeId: z.string().nullish(),
	IsLivemode: z.boolean().nullish(),
	Account: linked.nullish(),
	Active: z.boolean().nullish(),
	Code: z.string().nullish(),
	ExpiresAt: z.string().nullish(),
	MaxRedemptions: numeric.nullish(),
	Restrictions_FirstTimeTransaction: z.boolean().nullish(),
	StripeCoupon: linked.nullish(),
	TimesRedeemed: numeric.nullish(),
	Valid: z.boolean().nullish(),
	CustomerId: z.string().nullish(),
	CouponId: z.string().nullish(),
});
export const outsetaEndpointInputSchemas = {
	'tags.list': z.strictObject({
		entityType: z
			.string()
			.optional()
			.describe(
				'The entity type whose tags to retrieve, as the name or the numeric value (for example Case or 4)',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'tags.get': z.strictObject({
		tagUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'tags.create': z.strictObject({
		body: z.strictObject({
			Name: z.string(),
			EntityType: z
				.union([
					z.literal(4),
					z.literal(11),
					z.literal(12),
					z.literal(13),
					z.literal(14),
				])
				.describe(
					'What the tag goes on: 4 tickets, 11 segments, 12 broadcasts, 13 articles, 14 templates.',
				),
			TagColor: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
					z.literal(8),
					z.literal(9),
					z.literal(10),
				])
				.nullish()
				.describe(
					'1 red, 2 orange, 3 amber, 4 green, 5 teal, 6 blue, 7 indigo, 8 purple, 9 pink, 10 gray.',
				),
		}),
	}),
	'tags.update': z.strictObject({
		tagUid: segment,
		body: z.strictObject({
			Name: z.string(),
			TagColor: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
					z.literal(8),
					z.literal(9),
					z.literal(10),
				])
				.nullish()
				.describe(
					'1 red, 2 orange, 3 amber, 4 green, 5 teal, 6 blue, 7 indigo, 8 purple, 9 pink, 10 gray.',
				),
		}),
	}),
	'tags.remove': z.strictObject({ tagUid: segment }),
	'customProperties.list': z.strictObject({
		entityType: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'customProperties.get': z.strictObject({
		entityType: segment,
		definitionUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'customProperties.create': z.strictObject({
		entityType: segment,
		body: z.strictObject({
			Label: z
				.string()
				.describe(
					'The name of the property shown in Outseta, for example "T-shirt size". Unique among the entity type\'s custom properties, and not the label of a standard property.',
				),
			SystemName: z
				.string()
				.nullish()
				.describe(
					'The name of the property in the API, webhooks and forms, for example TShirtSize. Starts with a letter and holds only letters, numbers and _. Unique for the entity type, and not the name of a standard property. Derived from Label when left out.',
				),
			ControlType: z
				.string()
				.nullish()
				.describe(
					'The control used to fill in the property: Text (the default), TextArea, Number, Date, Checkbox (True or False), Select (a dropdown with one choice), RadioList (one choice) or CheckboxList (several choices).',
				),
			ControlParams: z
				.string()
				.nullish()
				.describe(
					'The control\'s settings: a JSON object serialized into a string, not a nested object. Select, RadioList and CheckboxList need their options, for example "{\\"Options\\":[\\"Small\\",\\"Medium\\",\\"Large\\"]}". Number may set a Step, for example "{\\"Step\\":0.01}"; Text may set HintText and Pattern (a regular expression).',
				),
			UserAccess: z
				.union([z.literal(0), z.literal(1), z.literal(2)])
				.nullish()
				.describe(
					'What a user can do with the property on their own person and account: 0 (ReadWrite, the default), 1 (ReadOnly) or 2 (None). Must be 0 for a Deal property.',
				),
		}),
	}),
	'customProperties.update': z.strictObject({
		entityType: segment,
		definitionUid: segment,
		body: z
			.strictObject({
				Label: z
					.string()
					.nullish()
					.describe(
						"The name of the property shown in Outseta. Unique among the entity type's custom properties, and not the label of a standard property. Cannot be null.",
					),
				SystemName: z
					.string()
					.nullish()
					.describe(
						'The name of the property in the API, webhooks and forms. Starts with a letter and holds only letters, numbers and _. Changing it keeps the stored values under the new name; anything that uses the old name has to be updated. Cannot be null.',
					),
				ControlType: z
					.string()
					.nullish()
					.describe(
						'The control used to fill in the property: Text, TextArea, Number, Date, Checkbox, Select, RadioList or CheckboxList. Cannot be null.',
					),
				ControlParams: z
					.string()
					.nullish()
					.describe(
						'The control\'s settings: a JSON object serialized into a string, replaced as a whole. To add an option, send the full list, for example "{\\"Options\\":[\\"Small\\",\\"Medium\\",\\"Large\\",\\"X-Large\\"]}".',
					),
				UserAccess: z
					.union([z.literal(0), z.literal(1), z.literal(2)])
					.nullish()
					.describe(
						'What a user can do with the property on their own person and account: 0 (ReadWrite), 1 (ReadOnly) or 2 (None). Must be 0 for a Deal property.',
					),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'tickets.list': z.strictObject({
		q: z.string().optional().describe('Search string'),
		tagUid: z.string().optional().describe('Uid of tag that is on the case'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'tickets.get': z.strictObject({
		caseUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'tickets.create': z.strictObject({
		sendautoresponder: z.literal('false').default('false'),
		body: z.strictObject({
			FromPerson: z.union([
				z.strictObject({ Uid: z.string().min(1) }),
				z.strictObject({
					Email: z.string().min(1),
					FirstName: z.string().optional(),
					LastName: z.string().optional(),
				}),
			]),
			Subject: z.string(),
			Body: z.string(),
			AssignedToPersonClientIdentifier: z.string().nullish(),
			Status: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.default(1)
				.describe('1 open, 2 closed, 3 spam.'),
			Source: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				])
				.default(1)
				.describe('1 website, 2 email, 3 Facebook, 4 Twitter, 5 chat.'),
		}),
	}),
	'tickets.createAndNotify': z.strictObject({
		sendautoresponder: z.literal('true').default('true'),
		body: z.strictObject({
			FromPerson: z.union([
				z.strictObject({ Uid: z.string().min(1) }),
				z.strictObject({
					Email: z.string().min(1),
					FirstName: z.string().optional(),
					LastName: z.string().optional(),
				}),
			]),
			Subject: z.string(),
			Body: z.string(),
			AssignedToPersonClientIdentifier: z.string().nullish(),
			Status: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.default(1)
				.describe('1 open, 2 closed, 3 spam.'),
			Source: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				])
				.default(1)
				.describe('1 website, 2 email, 3 Facebook, 4 Twitter, 5 chat.'),
		}),
	}),
	'tickets.update': z.strictObject({
		caseUid: segment,
		body: z
			.strictObject({
				Subject: z.string().nullish(),
				Status: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.nullish()
					.describe('1 open, 2 closed, 3 spam.'),
				AssignedToPersonClientIdentifier: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'tickets.replaceTags': z.strictObject({
		caseUid: segment,
		body: z.strictObject({
			CaseTags: z.array(
				z.strictObject({
					Uid: z.string().optional(),
					Tag: z.strictObject({ Uid: z.string().min(1) }),
				}),
			),
		}),
	}),
	'tickets.remove': z.strictObject({ caseUid: segment }),
	'tickets.reply': z.strictObject({
		caseUid: segment,
		body: z.strictObject({
			AgentName: z.string().min(1).describe('The name the customer sees.'),
			Case: z.strictObject({ Uid: z.string().min(1) }),
			Comment: z.string().min(1),
		}),
	}),
	'tickets.addCustomerResponse': z.strictObject({
		caseUid: segment,
		comment: z
			.string()
			.min(1)
			.refine((v) => v !== '.' && v !== '..')
			.describe('The message.'),
	}),
	'articles.list': z.strictObject({
		q: z
			.string()
			.optional()
			.describe('Matches on title or body of the article'),
		tagUid: z
			.string()
			.optional()
			.describe(
				'Keep only the records that carry one of these tags. Separate several tag uids with commas. The value none keeps the records that carry no tag at all.',
			),
		withoutTagUid: z
			.string()
			.optional()
			.describe(
				'Keep only the records that carry none of these tags. Separate several tag uids with commas. Combined with tagUid, the two widen the result instead of narrowing it: a record is kept when it matches either one.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'articles.get': z.strictObject({
		articleUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'articles.createDraft': z.strictObject({
		body: z.strictObject({
			Title: z.string(),
			Body: z.string(),
			Category: z.strictObject({ Uid: z.string().min(1) }).nullish(),
			Keywords: z.string().nullish(),
			Weight: z.number().int().nullish(),
			SupportArticleStatus: z.literal(1).default(1),
		}),
	}),
	'articles.publish': z.strictObject({
		body: z.strictObject({
			Title: z.string(),
			Body: z.string(),
			Category: z.strictObject({ Uid: z.string().min(1) }).nullish(),
			Keywords: z.string().nullish(),
			Weight: z.number().int().nullish(),
			SupportArticleStatus: z.literal(3).default(3),
		}),
	}),
	'articles.listCategories': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'articles.listTags': z.strictObject({
		entityUid: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'articles.addTags': z.strictObject({
		entityUid: segment,
		body: z.strictObject({ TagUids: z.array(z.string().min(1)).min(1) }),
	}),
	'articles.replaceTags': z.strictObject({
		entityUid: segment,
		body: z.strictObject({ TagUids: z.array(z.string().min(1)) }),
	}),
	'articles.removeTag': z.strictObject({ entityUid: segment, tagUid: segment }),
	'segments.listTags': z.strictObject({
		entityUid: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'segments.addTags': z.strictObject({
		entityUid: segment,
		body: z.strictObject({ TagUids: z.array(z.string().min(1)).min(1) }),
	}),
	'segments.replaceTags': z.strictObject({
		entityUid: segment,
		body: z.strictObject({ TagUids: z.array(z.string().min(1)) }),
	}),
	'segments.removeTag': z.strictObject({ entityUid: segment, tagUid: segment }),
	'templates.list': z.strictObject({
		tagUid: z
			.string()
			.optional()
			.describe(
				'Keep only the records that carry one of these tags. Separate several tag uids with commas. The value none keeps the records that carry no tag at all.',
			),
		withoutTagUid: z
			.string()
			.optional()
			.describe(
				'Keep only the records that carry none of these tags. Separate several tag uids with commas. Combined with tagUid, the two widen the result instead of narrowing it: a record is kept when it matches either one.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'templates.get': z.strictObject({
		templateUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'templates.create': z.strictObject({
		body: z.strictObject({
			Name: z
				.string()
				.describe(
					'The name of the template, shown in the Outseta app. Required.',
				),
			Body: z
				.string()
				.describe(
					'The HTML of the template. May use Liquid tokens, for example {{ Person.FirstName }}. Required.',
				),
			Subject: z
				.string()
				.nullish()
				.describe(
					'The subject line of the email. May use Liquid tokens, for example {{ CompanyName }}.',
				),
			Description: z.string().nullish().describe('What the template is for.'),
			Tag: z
				.string()
				.nullish()
				.describe(
					'The kind of template: template (Email > Email templates), layout (email layout) or savedReply (saved support reply). Send template for a template that shows in Email > Email templates and can be sent with the send endpoint.',
				),
			Design: z
				.string()
				.nullish()
				.describe(
					'The design of the template in the drag-and-drop editor, as JSON. Leave it out for a template that is plain HTML.',
				),
		}),
	}),
	'templates.update': z.strictObject({
		templateUid: segment,
		body: z
			.strictObject({
				Name: z
					.string()
					.nullish()
					.describe(
						'The name of the template, shown in the Outseta app. Cannot be changed for a system email. Cannot be null.',
					),
				Subject: z
					.string()
					.nullish()
					.describe(
						'The subject line of the email. May use Liquid tokens, for example {{ CompanyName }}.',
					),
				Body: z
					.string()
					.nullish()
					.describe(
						"The HTML of the template. May use Liquid tokens, for example {{ Person.FirstName }}, and must keep every token in the template's RequiredTokens. Cannot be null.",
					),
				Description: z
					.string()
					.nullish()
					.describe(
						'What the template is for. Cannot be changed for a system email.',
					),
				Design: z
					.string()
					.nullish()
					.describe(
						'The design of the template in the drag-and-drop editor, as JSON. Send null with a new Body so the editor opens the new Body as HTML instead of the old design.',
					),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'templates.remove': z.strictObject({ templateUid: segment }),
	'templates.send': z.strictObject({
		templateUid: segment,
		body: z.strictObject({
			PersonUid: z
				.string()
				.describe('The Uid of the person to send the email to. Required.'),
			FromName: z
				.string()
				.nullish()
				.describe('The from name. Defaults to the company name.'),
			FromEmail: z
				.string()
				.nullish()
				.describe(
					'The from address. Defaults to the support email address for the account.',
				),
			Subject: z
				.string()
				.nullish()
				.describe('Overrides the subject of the template.'),
		}),
	}),
	'templates.listSentEmails': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'templates.listSentEmailsByTemplate': z.strictObject({
		templateUid: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'templates.listTransactionalSettings': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'templates.updateTransactionalSettings': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		body: z.strictObject({
			Settings: z
				.array(
					z.strictObject({ Key: z.string().min(1), IsEnabled: z.boolean() }),
				)
				.min(1),
		}),
	}),
	'templates.listTags': z.strictObject({
		entityUid: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'templates.addTags': z.strictObject({
		entityUid: segment,
		body: z.strictObject({ TagUids: z.array(z.string().min(1)).min(1) }),
	}),
	'templates.replaceTags': z.strictObject({
		entityUid: segment,
		body: z.strictObject({ TagUids: z.array(z.string().min(1)) }),
	}),
	'templates.removeTag': z.strictObject({
		entityUid: segment,
		tagUid: segment,
	}),
	'drips.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'drips.get': z.strictObject({
		dripCampaignUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'drips.create': z.strictObject({
		body: z.strictObject({
			IsActive: z.literal(false).default(false),
			Campaign: z.strictObject({
				Name: z.string(),
				FromName: z.string().nullish(),
				FromEmail: z.string().nullish(),
			}),
			TriggerId: z.number().int().optional(),
			TriggerStartValue: z.string().nullish(),
			TriggerStopValue: z.string().nullish(),
			AllowRepeatProcessing: z.boolean().optional(),
			DripCampaignMessages: z
				.array(
					z.strictObject({
						Message: z.strictObject({
							Name: z.string().nullish(),
							Subject: z.string().nullish(),
							PreviewText: z.string().nullish(),
							Body: z.string().nullish(),
							Design: z.string().nullish(),
						}),
						DelayInHours: z.number().int().min(0),
						Weight: z.number().int().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'drips.update': z.strictObject({
		dripCampaignUid: segment,
		body: z
			.strictObject({
				IsActive: z.boolean().nullish(),
				TriggerId: z.number().int().nullish(),
				TriggerStartValue: z.string().nullish(),
				TriggerStopValue: z.string().nullish(),
				AllowRepeatProcessing: z.boolean().nullish(),
				StartDripToExistingMembers: z.boolean().nullish(),
				MarkExistingRecipientsDone: z.boolean().nullish(),
				Campaign: z
					.strictObject({
						Name: z.string().optional(),
						FromName: z.string().nullish(),
						FromEmail: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'drips.remove': z.strictObject({ dripCampaignUid: segment }),
	'drips.getMessage': z.strictObject({
		dripCampaignUid: segment,
		dripCampaignMessageUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'drips.addMessage': z.strictObject({
		dripCampaignUid: segment,
		body: z.strictObject({
			Message: z.strictObject({
				Name: z.string().nullish(),
				Subject: z.string().nullish(),
				PreviewText: z.string().nullish(),
				Body: z.string().nullish(),
				Design: z.string().nullish(),
			}),
			DelayInHours: z.number().int(),
			Weight: z.number().int().nullish(),
		}),
	}),
	'drips.updateMessage': z.strictObject({
		dripCampaignUid: segment,
		dripCampaignMessageUid: segment,
		body: z
			.strictObject({
				Message: z
					.strictObject({
						Name: z.string().nullish(),
						Subject: z.string().nullish(),
						PreviewText: z.string().nullish(),
						Body: z.string().nullish(),
						Design: z.string().nullish(),
					})
					.nullish(),
				DelayInHours: z.number().int().nullish(),
				Weight: z.number().int().nullish(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'drips.removeMessage': z.strictObject({
		dripCampaignUid: segment,
		dripCampaignMessageUid: segment,
	}),
	'drips.sendTest': z.strictObject({
		body: z.strictObject({
			DripCampaign: z.strictObject({ Uid: z.string().min(1) }),
			AdditionalRecipients: z.array(z.string()).nullish(),
		}),
	}),
	'broadcasts.list': z.strictObject({
		tagUid: z
			.string()
			.optional()
			.describe(
				'Keep only the records that carry one of these tags. Separate several tag uids with commas. The value none keeps the records that carry no tag at all.',
			),
		withoutTagUid: z
			.string()
			.optional()
			.describe(
				'Keep only the records that carry none of these tags. Separate several tag uids with commas. Combined with tagUid, the two widen the result instead of narrowing it: a record is kept when it matches either one.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'broadcasts.get': z.strictObject({
		broadcastCampaignUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'broadcasts.create': z.strictObject({
		body: z.strictObject({
			Campaign: z.strictObject({
				Name: z.string(),
				FromName: z.string().nullish(),
				FromEmail: z.string().nullish(),
			}),
			Message: z
				.strictObject({
					Name: z.string().nullish(),
					Subject: z.string().nullish(),
					PreviewText: z.string().nullish(),
					Body: z.string().nullish(),
					Design: z.string().nullish(),
				})
				.nullish(),
			EmailListUids: z.array(z.string()).nullish(),
			SegmentUids: z.array(z.string()).nullish(),
			TemplateUid: z.string().nullish(),
		}),
	}),
	'broadcasts.updateContent': z.strictObject({
		broadcastCampaignUid: segment,
		body: z
			.strictObject({
				Campaign: z
					.strictObject({
						Name: z.string().optional(),
						FromName: z.string().nullish(),
						FromEmail: z.string().nullish(),
					})
					.nullish(),
				Message: z
					.strictObject({
						Name: z.string().nullish(),
						Subject: z.string().nullish(),
						PreviewText: z.string().nullish(),
						Body: z.string().nullish(),
						Design: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'broadcasts.update': z.strictObject({
		broadcastCampaignUid: segment,
		body: z
			.strictObject({
				SendDateTime: z
					.string()
					.nullish()
					.describe('ISO 8601 date and time, in UTC.'),
				EmailListUids: z.array(z.string()).nullish(),
				SegmentUids: z.array(z.string()).nullish(),
				RecipientData: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'broadcasts.unschedule': z.strictObject({ broadcastCampaignUid: segment }),
	'broadcasts.archive': z.strictObject({ broadcastCampaignUid: segment }),
	'broadcasts.unarchive': z.strictObject({ broadcastCampaignUid: segment }),
	'broadcasts.remove': z.strictObject({ broadcastCampaignUid: segment }),
	'broadcasts.sendTest': z.strictObject({
		body: z.strictObject({
			BroadcastCampaign: z.strictObject({ Uid: z.string().min(1) }),
			AdditionalRecipients: z.array(z.string()).nullish(),
		}),
	}),
	'broadcasts.listTags': z.strictObject({
		entityUid: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'broadcasts.addTags': z.strictObject({
		entityUid: segment,
		body: z.strictObject({ TagUids: z.array(z.string().min(1)).min(1) }),
	}),
	'broadcasts.replaceTags': z.strictObject({
		entityUid: segment,
		body: z.strictObject({ TagUids: z.array(z.string().min(1)) }),
	}),
	'broadcasts.removeTag': z.strictObject({
		entityUid: segment,
		tagUid: segment,
	}),
	'emailLists.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'emailLists.get': z.strictObject({
		emailListUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'emailLists.create': z.strictObject({
		body: z.strictObject({
			Name: z.string(),
			Description: z.string().nullish(),
			RequiresDoubleOptIn: z.boolean().nullish(),
			IsInternal: z.boolean().nullish(),
			WelcomeSubject: z.string().nullish(),
			WelcomeBody: z.string().nullish(),
			WelcomeFromName: z.string().nullish(),
			WelcomeFromEmail: z.string().nullish(),
		}),
	}),
	'emailLists.update': z.strictObject({
		emailListUid: segment,
		body: z.strictObject({
			Name: z.string(),
			Description: z.string().nullish(),
			RequiresDoubleOptIn: z.boolean().nullish(),
			IsInternal: z.boolean().nullish(),
			WelcomeSubject: z.string().nullish(),
			WelcomeBody: z.string().nullish(),
			WelcomeFromName: z.string().nullish(),
			WelcomeFromEmail: z.string().nullish(),
		}),
	}),
	'emailLists.remove': z.strictObject({ emailListUid: segment }),
	'emailLists.listSubscribers': z.strictObject({
		emailListUid: segment,
		q: z
			.string()
			.optional()
			.describe("Matches person's first name or last name or email address."),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'emailLists.addSubscriber': z.strictObject({
		emailListUid: segment,
		body: z.strictObject({
			Person: z.union([
				z.strictObject({ Uid: z.string().min(1) }),
				z.strictObject({
					Email: z.string().min(1),
					FirstName: z.string().optional(),
					LastName: z.string().optional(),
				}),
			]),
			SendWelcomeEmail: z.boolean().nullish(),
			Source: z.string().nullish(),
		}),
	}),
	'emailLists.removeSubscriber': z.strictObject({
		emailListUid: segment,
		subscriptionUid: segment,
	}),
	'deals.list': z.strictObject({
		ownerUid: z
			.string()
			.optional()
			.describe(
				'Uid of the owner of the deal, or -1 for unassigned deals and -2 for all assigned deals.',
			),
		q: z
			.string()
			.optional()
			.describe(
				'Match on the deal name, the pipeline stage name, or the account name.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'deals.get': z.strictObject({
		dealUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'deals.create': z.strictObject({
		body: z.strictObject({
			Name: z.string(),
			Amount: z.number().nullish(),
			DueDate: z.string().nullish().describe('ISO 8601 date and time, in UTC.'),
			AssignedToPersonClientIdentifier: z.string().nullish(),
			Weight: z.number().int().nullish(),
			DealPipelineStage: z.strictObject({ Uid: z.string().min(1) }).nullish(),
			Account: z.strictObject({ Uid: z.string().min(1) }).nullish(),
			DealPeople: z
				.array(
					z.strictObject({
						Person: z.strictObject({ Uid: z.string().min(1) }),
					}),
				)
				.nullish(),
		}),
		custom: custom('deal')
			.optional()
			.describe('Your own custom properties, by system name.'),
	}),
	'deals.update': z.strictObject({
		dealUid: segment,
		body: z.strictObject({
			Name: z.string(),
			Amount: z.number().nullish(),
			DueDate: z.string().nullish().describe('ISO 8601 date and time, in UTC.'),
			AssignedToPersonClientIdentifier: z.string().nullish(),
			Weight: z.number().int().nullish(),
			DealPipelineStage: z.strictObject({ Uid: z.string().min(1) }).nullish(),
			Account: z.strictObject({ Uid: z.string().min(1) }).nullish(),
			DealPeople: z
				.array(
					z.strictObject({
						Person: z.strictObject({ Uid: z.string().min(1) }),
					}),
				)
				.nullish(),
		}),
		custom: custom('deal')
			.optional()
			.describe('Your own custom properties, by system name.'),
	}),
	'deals.remove': z.strictObject({ dealUid: segment }),
	'registrations.create': z.strictObject({
		body: z.strictObject({
			Name: z.string().optional(),
			PersonAccount: z
				.array(
					z.strictObject({
						IsPrimary: z.boolean(),
						Person: z.union([
							z.strictObject({ Uid: z.string().min(1) }),
							z.strictObject({
								Email: z.string().min(1),
								FirstName: z.string().nullish(),
								LastName: z.string().nullish(),
								PhoneMobile: z.string().nullish(),
							}),
						]),
					}),
				)
				.min(1),
			Subscriptions: z
				.array(
					z.strictObject({
						Plan: z.strictObject({ Uid: z.string().min(1) }),
						BillingRenewalTerm: z
							.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
							.describe('1 monthly, 2 yearly, 3 quarterly, 4 one time.'),
					}),
				)
				.optional(),
			StripePrice: z.array(z.string()).optional(),
		}),
	}),
	'accounts.list': z.strictObject({
		segmentUid: z
			.string()
			.optional()
			.describe(
				'Accounts are filtered based on whether they are associated with the segment',
			),
		q: z
			.string()
			.optional()
			.describe('Partial match on account name or exact account Uid'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'accounts.get': z.strictObject({
		accountUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'accounts.create': z.strictObject({
		isImported: z.boolean().optional(),
		body: z.strictObject({
			Name: z.string(),
			ClientIdentifier: z.string().nullish(),
			Currency: z.string().nullish(),
			InvoiceNotes: z.string().nullish(),
			BillingAddress: z
				.strictObject({
					AddressLine1: z.string().nullish(),
					AddressLine2: z.string().nullish(),
					AddressLine3: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string().nullish(),
					Country: z.string().nullish(),
				})
				.nullish(),
			MailingAddress: z
				.strictObject({
					AddressLine1: z.string().nullish(),
					AddressLine2: z.string().nullish(),
					AddressLine3: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string().nullish(),
					Country: z.string().nullish(),
				})
				.nullish(),
			PersonAccount: z
				.array(
					z.strictObject({
						Person: z.union([
							z.strictObject({ Uid: z.string().min(1) }),
							z.strictObject({
								Email: z.string().min(1),
								FirstName: z.string().nullish(),
								LastName: z.string().nullish(),
								PhoneMobile: z.string().nullish(),
							}),
						]),
						IsPrimary: z.boolean().optional(),
					}),
				)
				.nullish(),
		}),
		custom: custom('account')
			.optional()
			.describe('Your own custom properties, by system name.'),
	}),
	'accounts.update': z.strictObject({
		accountUid: segment,
		body: z.strictObject({
			Name: z.string().nullish(),
			ClientIdentifier: z.string().nullish(),
			Currency: z.string().nullish(),
			InvoiceNotes: z.string().nullish(),
			BillingAddress: z
				.strictObject({
					AddressLine1: z.string().nullish(),
					AddressLine2: z.string().nullish(),
					AddressLine3: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string().nullish(),
					Country: z.string().nullish(),
				})
				.nullish(),
			MailingAddress: z
				.strictObject({
					AddressLine1: z.string().nullish(),
					AddressLine2: z.string().nullish(),
					AddressLine3: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string().nullish(),
					Country: z.string().nullish(),
				})
				.nullish(),
		}),
		custom: custom('account')
			.optional()
			.describe('Your own custom properties, by system name.'),
	}),
	'accounts.remove': z.strictObject({ accountUid: segment }),
	'accounts.addPerson': z.strictObject({
		accountUid: segment,
		sendWelcomeEmail: z
			.boolean()
			.optional()
			.describe('true emails them a welcome.'),
		body: z.strictObject({
			Person: z.union([
				z.strictObject({ Uid: z.string().min(1) }),
				z.strictObject({
					Email: z.string().min(1),
					FirstName: z.string().nullish(),
					LastName: z.string().nullish(),
					PhoneMobile: z.string().nullish(),
				}),
			]),
			IsPrimary: z.boolean().nullish(),
			ReceiveInvoices: z.boolean().nullish(),
			Role: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.nullish()
				.describe('1 admin, 2 member, 3 operator.'),
		}),
	}),
	'accounts.updatePerson': z.strictObject({
		accountUid: segment,
		membershipUid: segment,
		body: z
			.strictObject({
				IsPrimary: z.boolean().nullish(),
				ReceiveInvoices: z.boolean().nullish(),
				Role: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.nullish()
					.describe('1 admin, 2 member, 3 operator.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'accounts.removePerson': z.strictObject({
		accountUid: segment,
		membershipUid: segment,
	}),
	'accounts.cancel': z.strictObject({
		accountUid: segment,
		body: z.strictObject({
			CancelationReason: z.string().nullish(),
			Comment: z.string().nullish(),
		}),
	}),
	'accounts.removeCancellation': z.strictObject({ accountUid: segment }),
	'accounts.extendTrial': z.strictObject({
		accountUid: segment,
		body: z.strictObject({
			ToDate: z.string().describe('ISO 8601 date and time, in UTC.'),
		}),
	}),
	'accounts.extendRenewal': z.strictObject({
		accountUid: segment,
		body: z
			.strictObject({
				ToDate: z
					.string()
					.nullish()
					.describe('ISO 8601 date and time, in UTC.'),
				ExpirationDate: z
					.string()
					.nullish()
					.describe('ISO 8601 date and time, in UTC.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'accounts.sendConfirmationEmail': z.strictObject({
		accountUid: segment,
		personUid: z.string().optional(),
	}),
	'accounts.expireSubscription': z.strictObject({
		accountUid: segment,
		body: z.strictObject({
			CancelationReason: z.string().nullish(),
			Comment: z.string().nullish(),
		}),
	}),
	'people.list': z.strictObject({
		q: z
			.string()
			.optional()
			.describe("Match on the person's first or last name or email address"),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'people.get': z.strictObject({
		personUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'people.create': z.strictObject({
		body: z.strictObject({
			Email: z.string(),
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			PhoneMobile: z.string().nullish(),
			PhoneWork: z.string().nullish(),
			Title: z.string().nullish(),
			Timezone: z.string().nullish(),
			Language: z.string().nullish(),
			ProfileImageS3Url: z.string().nullish(),
			MailingAddress: z
				.strictObject({
					AddressLine1: z.string().nullish(),
					AddressLine2: z.string().nullish(),
					AddressLine3: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string().nullish(),
					Country: z.string().nullish(),
				})
				.nullish(),
		}),
		custom: custom('person')
			.optional()
			.describe('Your own custom properties, by system name.'),
	}),
	'people.update': z.strictObject({
		personUid: segment,
		body: z.strictObject({
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			PhoneMobile: z.string().nullish(),
			PhoneWork: z.string().nullish(),
			Title: z.string().nullish(),
			Timezone: z.string().nullish(),
			Language: z.string().nullish(),
			ProfileImageS3Url: z.string().nullish(),
			MailingAddress: z
				.strictObject({
					AddressLine1: z.string().nullish(),
					AddressLine2: z.string().nullish(),
					AddressLine3: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string().nullish(),
					Country: z.string().nullish(),
				})
				.nullish(),
		}),
		custom: custom('person')
			.optional()
			.describe('Your own custom properties, by system name.'),
	}),
	'people.updateEmail': z.strictObject({
		personUid: segment,
		body: z.strictObject({ Email: z.string() }),
	}),
	'people.remove': z.strictObject({ personUid: segment }),
	'people.setTemporaryPassword': z.strictObject({
		personUid: segment,
		body: z.strictObject({ temporaryPassword: z.string().min(1) }),
	}),
	'people.sendPasswordReset': z.strictObject({
		body: z.strictObject({ Email: z.string().min(1) }),
	}),
	'people.sendMagicLink': z.strictObject({
		body: z.strictObject({ Email: z.string().min(1) }),
	}),
	'activities.list': z.strictObject({
		ActivityType: z.string().optional(),
		EntityType: z.string().optional(),
		EntityUid: z.string().optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'activities.create': z.strictObject({
		body: z.strictObject({
			Title: z.string().min(1),
			Description: z.string().optional(),
			ActivityData: z.string().optional(),
			ActivityDateTime: z.string().optional(),
			EntityType: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.describe('1 account, 2 person, 3 deal.'),
			EntityUid: z.string().min(1),
		}),
	}),
	'subscriptions.list': z.strictObject({
		current: z
			.string()
			.optional()
			.describe(
				'Pass 1 to return only the most recent subscription per account, expired or not',
			),
		status: z
			.string()
			.optional()
			.describe(
				"Filters by the subscription's lifecycle: current, future, or past",
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'subscriptions.get': z.strictObject({
		subscriptionUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'subscriptions.createFirst': z.strictObject({
		body: z.strictObject({
			Plan: z.strictObject({ Uid: z.string().min(1) }),
			BillingRenewalTerm: z
				.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.describe('1 monthly, 2 yearly, 3 quarterly, 4 one time.'),
			Account: z.strictObject({ Uid: z.string().min(1) }),
			Quantity: z.number().int().nullish(),
			ExpirationDate: z
				.string()
				.nullish()
				.describe('ISO 8601 date and time, in UTC.'),
			SubscriptionAddOns: z
				.array(
					z.strictObject({
						AddOn: z.strictObject({ Uid: z.string().min(1) }),
						Quantity: z.number().int().optional(),
					}),
				)
				.nullish(),
			DiscountCouponSubscriptions: z
				.array(
					z.strictObject({
						DiscountCoupon: z.strictObject({
							UniqueIdentifier: z
								.string()
								.min(1)
								.describe('The code, not the Uid.'),
						}),
					}),
				)
				.nullish(),
		}),
	}),
	'subscriptions.previewCharge': z.strictObject({
		asOf: z
			.string()
			.optional()
			.describe(
				'Set to "renewal" to see the renewal invoice. Defaults to "now".',
			),
		body: z.strictObject({
			Plan: z.strictObject({ Uid: z.string().min(1) }),
			BillingRenewalTerm: z
				.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.describe('1 monthly, 2 yearly, 3 quarterly, 4 one time.'),
			Account: z.strictObject({ Uid: z.string().min(1) }).nullish(),
			Quantity: z.number().int().nullish(),
			ExpirationDate: z
				.string()
				.nullish()
				.describe('ISO 8601 date and time, in UTC.'),
			SubscriptionAddOns: z
				.array(
					z.strictObject({
						AddOn: z.strictObject({ Uid: z.string().min(1) }),
						Quantity: z.number().int().optional(),
					}),
				)
				.nullish(),
			DiscountCouponSubscriptions: z
				.array(
					z.strictObject({
						DiscountCoupon: z.strictObject({
							UniqueIdentifier: z
								.string()
								.min(1)
								.describe('The code, not the Uid.'),
						}),
					}),
				)
				.nullish(),
		}),
	}),
	'subscriptions.previewChange': z.strictObject({
		subscriptionUid: segment,
		startImmediately: z
			.boolean()
			.optional()
			.describe('If true, the subscription change takes effect immediately'),
		body: z.strictObject({
			Plan: z.strictObject({ Uid: z.string().min(1) }),
			BillingRenewalTerm: z
				.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.describe('1 monthly, 2 yearly, 3 quarterly, 4 one time.'),
			Account: z.strictObject({ Uid: z.string().min(1) }).nullish(),
			Quantity: z.number().int().nullish(),
			ExpirationDate: z
				.string()
				.nullish()
				.describe('ISO 8601 date and time, in UTC.'),
			SubscriptionAddOns: z
				.array(
					z.strictObject({
						AddOn: z.strictObject({ Uid: z.string().min(1) }),
						Quantity: z.number().int().optional(),
					}),
				)
				.nullish(),
			DiscountCouponSubscriptions: z
				.array(
					z.strictObject({
						DiscountCoupon: z.strictObject({
							UniqueIdentifier: z
								.string()
								.min(1)
								.describe('The code, not the Uid.'),
						}),
					}),
				)
				.nullish(),
		}),
	}),
	'subscriptions.change': z.strictObject({
		subscriptionUid: segment,
		startImmediately: z
			.boolean()
			.optional()
			.describe('If true, the subscription change takes effect immediately'),
		body: z.strictObject({
			Plan: z.strictObject({ Uid: z.string().min(1) }),
			BillingRenewalTerm: z
				.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.describe('1 monthly, 2 yearly, 3 quarterly, 4 one time.'),
			Account: z.strictObject({ Uid: z.string().min(1) }).nullish(),
			Quantity: z.number().int().nullish(),
			ExpirationDate: z
				.string()
				.nullish()
				.describe('ISO 8601 date and time, in UTC.'),
			SubscriptionAddOns: z
				.array(
					z.strictObject({
						AddOn: z.strictObject({ Uid: z.string().min(1) }),
						Quantity: z.number().int().optional(),
					}),
				)
				.nullish(),
			DiscountCouponSubscriptions: z
				.array(
					z.strictObject({
						DiscountCoupon: z.strictObject({
							UniqueIdentifier: z
								.string()
								.min(1)
								.describe('The code, not the Uid.'),
						}),
					}),
				)
				.nullish(),
		}),
	}),
	'subscriptions.remove': z.strictObject({ subscriptionUid: segment }),
	'subscriptions.addDiscount': z.strictObject({
		subscriptionUid: segment,
		discountUid: segment,
	}),
	'subscriptions.removeDiscount': z.strictObject({
		subscriptionUid: segment,
		discountUid: segment,
	}),
	'subscriptions.requireUpgrade': z.strictObject({
		subscriptionUid: segment,
		body: z.strictObject({
			IsPlanUpgradeRequired: z.boolean(),
			PlanUpgradeRequiredMessage: z.string().nullish(),
			NewRequiredQuantity: z.number().int().nullish(),
		}),
	}),
	'subscriptionAddOns.list': z.strictObject({
		status: z
			.string()
			.optional()
			.describe("Filters by the add-on's lifecycle: current, future, or past"),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'subscriptionAddOns.get': z.strictObject({
		subscriptionAddOnUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'subscriptionAddOns.preview': z.strictObject({
		body: z.strictObject({
			Subscription: z.strictObject({ Uid: z.string().min(1) }),
			AddOn: z.strictObject({ Uid: z.string().min(1) }),
			BillingRenewalTerm: z
				.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.describe('1 monthly, 2 yearly, 3 quarterly, 4 one time.')
				.nullish(),
			Quantity: z.number().int().nullish(),
		}),
	}),
	'subscriptionAddOns.create': z.strictObject({
		body: z.strictObject({
			Subscription: z.strictObject({ Uid: z.string().min(1) }),
			AddOn: z.strictObject({ Uid: z.string().min(1) }),
			BillingRenewalTerm: z
				.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.describe('1 monthly, 2 yearly, 3 quarterly, 4 one time.')
				.nullish(),
			Quantity: z.number().int().nullish(),
		}),
	}),
	'subscriptionAddOns.requireUpgrade': z.strictObject({
		subscriptionAddOnUid: segment,
		body: z.strictObject({ NewRequiredQuantity: z.number().int().nullish() }),
	}),
	'subscriptionAddOns.end': z.strictObject({ subscriptionAddOnUid: segment }),
	'subscriptionAddOns.expire': z.strictObject({
		subscriptionAddOnUid: segment,
	}),
	'usage.create': z.strictObject({
		body: z.strictObject({
			UsageDate: z.string().describe('ISO 8601 date and time, in UTC.'),
			SubscriptionAddOn: z.strictObject({ Uid: z.string().min(1) }),
			Amount: z.number(),
		}),
	}),
	'invoices.list': z.strictObject({
		excludeInvoiceUid: z
			.string()
			.optional()
			.describe('The invoice Uid to omit from the result set.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'invoices.get': z.strictObject({
		invoiceUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'invoices.create': z.strictObject({
		body: z.strictObject({
			Subscription: z.strictObject({ Uid: z.string().min(1) }),
			InvoiceDate: z.string().describe('ISO 8601 date and time, in UTC.'),
			InvoiceLineItems: z
				.array(
					z.strictObject({
						Description: z.string().min(1),
						Amount: z.number(),
						StartDate: z.string().optional(),
						EndDate: z.string().optional(),
						Quantity: z.number().optional(),
						Rate: z.number().optional(),
					}),
				)
				.min(1),
		}),
	}),
	'invoices.update': z.strictObject({
		invoiceUid: segment,
		body: z
			.strictObject({
				Subscription: z.strictObject({ Uid: z.string().min(1) }).nullish(),
				InvoiceDate: z
					.string()
					.nullish()
					.describe('ISO 8601 date and time, in UTC.'),
				InvoiceLineItems: z
					.array(
						z.strictObject({
							Description: z.string().min(1),
							Amount: z.number(),
							StartDate: z.string().optional(),
							EndDate: z.string().optional(),
							Quantity: z.number().optional(),
							Rate: z.number().optional(),
						}),
					)
					.min(1)
					.nullish(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'invoices.remove': z.strictObject({ invoiceUid: segment }),
	'invoices.getPdf': z.strictObject({ invoiceUid: segment }),
	'invoices.send': z.strictObject({
		invoiceUid: segment,
		note: z.string().optional(),
		bcc: z.string().optional().describe('Comma-separated emails.'),
	}),
	'invoices.sendReceipt': z.strictObject({ invoiceUid: segment }),
	'invoices.charge': z.strictObject({ invoiceUid: segment }),
	'payments.list': z.strictObject({
		accountUid: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'payments.record': z.strictObject({
		body: z.strictObject({
			Invoice: z.strictObject({ Uid: z.string().min(1) }),
			Account: z.strictObject({ Uid: z.string().min(1) }).nullish(),
			Amount: z.number(),
			TransactionDate: z
				.string()
				.nullish()
				.describe('ISO 8601 date and time, in UTC.'),
			IsElectronicTransaction: z.boolean().nullish(),
		}),
	}),
	'plans.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'plans.get': z.strictObject({
		planUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'plans.create': z.strictObject({
		body: z.strictObject({
			Name: z.string(),
			IsQuantityEditable: z.boolean(),
			IsTaxable: z.boolean(),
			PlanFamily: z.strictObject({ Uid: z.string().min(1) }).nullish(),
			Description: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			IsPerUser: z.boolean().nullish(),
			MonthlyRate: z.number().nullish(),
			QuarterlyRate: z.number().nullish(),
			AnnualRate: z.number().nullish(),
			OneTimeRate: z.number().nullish(),
			SetupFee: z.number().nullish(),
			SkipSetupFeeOnPlanChange: z.boolean().nullish(),
			MinimumQuantity: z.number().int().nullish(),
			MaximumPeople: z.number().int().nullish(),
			RequirePaymentInformation: z.boolean().nullish(),
			TrialPeriodDays: z.number().int().nullish(),
			TrialUntilDate: z
				.string()
				.nullish()
				.describe('ISO 8601 date and time, in UTC.'),
			ExpiresAfterMonths: z.number().int().nullish(),
			ExpirationDate: z
				.string()
				.nullish()
				.describe('ISO 8601 date and time, in UTC.'),
			PostLoginPath: z.string().nullish(),
			UnitOfMeasure: z.string().nullish(),
			AccountRegistrationMode: z
				.union([z.literal(1), z.literal(2)])
				.nullish()
				.describe('1 individual, 2 team.'),
		}),
	}),
	'plans.update': z.strictObject({
		planUid: segment,
		body: z.strictObject({
			Name: z.string(),
			IsQuantityEditable: z.boolean(),
			IsTaxable: z.boolean(),
			PlanFamily: z.strictObject({ Uid: z.string().min(1) }).nullish(),
			Description: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			IsPerUser: z.boolean().nullish(),
			MonthlyRate: z.number().nullish(),
			QuarterlyRate: z.number().nullish(),
			AnnualRate: z.number().nullish(),
			OneTimeRate: z.number().nullish(),
			SetupFee: z.number().nullish(),
			SkipSetupFeeOnPlanChange: z.boolean().nullish(),
			MinimumQuantity: z.number().int().nullish(),
			MaximumPeople: z.number().int().nullish(),
			RequirePaymentInformation: z.boolean().nullish(),
			TrialPeriodDays: z.number().int().nullish(),
			TrialUntilDate: z
				.string()
				.nullish()
				.describe('ISO 8601 date and time, in UTC.'),
			ExpiresAfterMonths: z.number().int().nullish(),
			ExpirationDate: z
				.string()
				.nullish()
				.describe('ISO 8601 date and time, in UTC.'),
			PostLoginPath: z.string().nullish(),
			UnitOfMeasure: z.string().nullish(),
			AccountRegistrationMode: z
				.union([z.literal(1), z.literal(2)])
				.nullish()
				.describe('1 individual, 2 team.'),
		}),
	}),
	'plans.remove': z.strictObject({ planUid: segment }),
	'plans.listAddOns': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'planFamilies.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'planFamilies.get': z.strictObject({
		planFamilyUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'planFamilies.create': z.strictObject({
		body: z.strictObject({
			Name: z.string(),
			IsActive: z.boolean().nullish(),
			IsDefault: z.boolean().nullish(),
		}),
	}),
	'planFamilies.update': z.strictObject({
		planFamilyUid: segment,
		body: z.strictObject({
			Name: z.string(),
			IsActive: z.boolean().nullish(),
			IsDefault: z.boolean().nullish(),
		}),
	}),
	'planFamilies.remove': z.strictObject({ planFamilyUid: segment }),
	'discounts.list': z.strictObject({
		canRedeem: z
			.boolean()
			.optional()
			.describe('When true, returns only coupons that can still be redeemed'),
		q: z.string().optional().describe('Searches coupons by name or code'),
		planUid: z
			.string()
			.optional()
			.describe(
				'Returns only coupons that apply to the plan with this unique identifier',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'discounts.get': z.strictObject({
		discountCouponUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'discounts.check': z.strictObject({
		code: segment,
		planUid: z
			.string()
			.describe(
				'The unique identifier of the plan to validate the coupon against',
			),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'discounts.create': z.strictObject({
		body: z.strictObject({
			UniqueIdentifier: z.string(),
			Name: z.string(),
			IsActive: z.boolean().nullish(),
			AmountOff: z.number().nullish(),
			PercentOff: z.number().nullish(),
			Duration: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.describe('1 forever, 2 once, 3 for DurationInMonths.'),
			DurationInMonths: z.number().int().nullish(),
			RedeemBy: z
				.string()
				.nullish()
				.describe('ISO 8601 date and time, in UTC.'),
			MaxRedemptions: z.number().int().nullish(),
			ApplyToAddOns: z.boolean().nullish(),
			DiscountCouponPlans: z
				.array(
					z.strictObject({ Plan: z.strictObject({ Uid: z.string().min(1) }) }),
				)
				.nullish(),
		}),
	}),
	'discounts.update': z.strictObject({
		discountCouponUid: segment,
		body: z.strictObject({
			UniqueIdentifier: z.string(),
			Name: z.string(),
			IsActive: z.boolean().nullish(),
			AmountOff: z.number().nullish(),
			PercentOff: z.number().nullish(),
			Duration: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.describe('1 forever, 2 once, 3 for DurationInMonths.'),
			DurationInMonths: z.number().int().nullish(),
			RedeemBy: z
				.string()
				.nullish()
				.describe('ISO 8601 date and time, in UTC.'),
			MaxRedemptions: z.number().int().nullish(),
			ApplyToAddOns: z.boolean().nullish(),
			DiscountCouponPlans: z
				.array(
					z.strictObject({ Plan: z.strictObject({ Uid: z.string().min(1) }) }),
				)
				.nullish(),
		}),
	}),
	'discounts.remove': z.strictObject({ discountCouponUid: segment }),
	'discounts.listRedemptions': z.strictObject({
		discountCouponUid: segment,
		q: z
			.string()
			.optional()
			.describe('Searches redemptions by account or plan name'),
		isActive: z
			.boolean()
			.optional()
			.describe('When set, filters by whether the redemption is still active'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripeSubscriptions.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripeSubscriptions.create': z.strictObject({
		body: z.strictObject({
			Account: z.strictObject({ Uid: z.string().min(1) }),
			StripeSubscriptionItems: z
				.array(
					z.strictObject({
						Uid: z.string().optional(),
						StripePrice: z.union([
							z.strictObject({ Uid: z.string().min(1) }),
							z.strictObject({ StripeId: z.string().min(1) }),
						]),
						Quantity: z.number().int().min(1).optional(),
					}),
				)
				.min(1),
			StripeDiscounts: z
				.array(
					z.union([
						z.strictObject({
							StripeCoupon: z.strictObject({ Uid: z.string().min(1) }),
						}),
						z.strictObject({
							StripePromotionCode: z.strictObject({ Uid: z.string().min(1) }),
						}),
					]),
				)
				.nullish(),
			TrialPeriodDays: z.number().int().nullish(),
			TrialEnd: z
				.string()
				.nullish()
				.describe('ISO 8601 date and time, in UTC.'),
			CollectionMethod: z.string().nullish(),
			DaysUntilDue: z.number().int().nullish(),
		}),
	}),
	'stripeSubscriptions.previewChange': z.strictObject({
		subscriptionUid: segment,
		asOf: z.string().optional(),
		body: z.strictObject({
			StripeSubscriptionItems: z
				.array(
					z.strictObject({
						Uid: z.string().optional(),
						StripePrice: z.union([
							z.strictObject({ Uid: z.string().min(1) }),
							z.strictObject({ StripeId: z.string().min(1) }),
						]),
						Quantity: z.number().int().min(1).optional(),
					}),
				)
				.min(1),
			StripeDiscounts: z
				.array(
					z.union([
						z.strictObject({
							StripeCoupon: z.strictObject({ Uid: z.string().min(1) }),
						}),
						z.strictObject({
							StripePromotionCode: z.strictObject({ Uid: z.string().min(1) }),
						}),
					]),
				)
				.nullish(),
		}),
	}),
	'stripeSubscriptions.change': z.strictObject({
		subscriptionUid: segment,
		body: z.strictObject({
			StripeSubscriptionItems: z
				.array(
					z.strictObject({
						Uid: z.string().optional(),
						StripePrice: z.union([
							z.strictObject({ Uid: z.string().min(1) }),
							z.strictObject({ StripeId: z.string().min(1) }),
						]),
						Quantity: z.number().int().min(1).optional(),
					}),
				)
				.min(1),
			StripeDiscounts: z
				.array(
					z.union([
						z.strictObject({
							StripeCoupon: z.strictObject({ Uid: z.string().min(1) }),
						}),
						z.strictObject({
							StripePromotionCode: z.strictObject({ Uid: z.string().min(1) }),
						}),
					]),
				)
				.nullish(),
		}),
	}),
	'stripeSubscriptions.cancel': z.strictObject({
		subscriptionUid: segment,
		cancelImmediately: z.boolean().optional(),
	}),
	'stripeSubscriptions.uncancel': z.strictObject({ subscriptionUid: segment }),
	'stripeSubscriptions.pause': z.strictObject({
		subscriptionUid: segment,
		body: z.strictObject({
			Behavior: z.enum(['keep_as_draft', 'mark_uncollectible', 'void']),
			ResumesAt: z
				.string()
				.nullish()
				.describe('ISO 8601 date and time, in UTC.'),
		}),
	}),
	'stripeSubscriptions.resume': z.strictObject({ subscriptionUid: segment }),
	'stripeSubscriptions.start': z.strictObject({ subscriptionUid: segment }),
	'stripeSubscriptions.extend': z.strictObject({
		subscriptionUid: segment,
		body: z.strictObject({
			ToDate: z.string().describe('ISO 8601 date and time, in UTC.'),
		}),
	}),
	'stripeSubscriptions.releaseSchedule': z.strictObject({
		subscriptionUid: segment,
	}),
	'stripeSubscriptions.sync': z.strictObject({
		productUid: z.string().optional(),
	}),
	'stripeInvoices.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripeInvoices.get': z.strictObject({
		invoiceUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripeInvoices.create': z.strictObject({
		body: z.strictObject({
			Account: z.strictObject({ Uid: z.string().min(1) }),
			StripeInvoiceLineItems: z
				.array(
					z.strictObject({
						Description: z.string().optional(),
						CurrencyAmount: z
							.number()
							.optional()
							.describe('Amount in whole currency, such as 12.50.'),
						Quantity: z.number().int().optional(),
						StripePrice: z
							.union([
								z.strictObject({ Uid: z.string().min(1) }),
								z.strictObject({ StripeId: z.string().min(1) }),
							])
							.optional(),
					}),
				)
				.min(1),
			Currency: z.string().nullish(),
			Description: z.string().nullish(),
			DaysUntilDue: z.number().int().nullish(),
			StripeDiscounts: z
				.array(
					z.union([
						z.strictObject({
							StripeCoupon: z.strictObject({ Uid: z.string().min(1) }),
						}),
						z.strictObject({
							StripePromotionCode: z.strictObject({ Uid: z.string().min(1) }),
						}),
					]),
				)
				.nullish(),
		}),
	}),
	'stripeInvoices.getPdfLink': z.strictObject({ invoiceUid: segment }),
	'stripeInvoices.changeStatus': z.strictObject({
		invoiceUid: segment,
		body: z.strictObject({
			NewStatus: z.enum(['paid', 'uncollectible', 'void']),
		}),
	}),
	'stripeInvoices.issueCredit': z.strictObject({
		invoiceUid: segment,
		body: z.strictObject({
			CreditAmount: z.number(),
			CreditType: z.enum(['account_balance', 'payment_method', 'out_of_band']),
			CreditReason: z.string().nullish(),
		}),
	}),
	'stripeInvoices.send': z.strictObject({ invoiceUid: segment }),
	'stripeInvoices.sync': z.strictObject({}),
	'stripeInvoices.listLineItems': z.strictObject({
		accountUid: z.string().optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripeInvoices.endLineItemAccess': z.strictObject({ lineItemUid: segment }),
	'stripePaymentMethods.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripePaymentMethods.get': z.strictObject({
		uid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripePrices.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripePrices.get': z.strictObject({
		uid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripeProducts.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripeProducts.get': z.strictObject({
		uid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripeProducts.create': z.strictObject({
		body: z.strictObject({
			Name: z.string(),
			Description: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			UnitLabel: z.string().nullish(),
			StripePrices: z
				.array(
					z.strictObject({
						Uid: z.string().optional(),
						CurrencyUnitAmount: z
							.number()
							.optional()
							.describe('Price in whole currency, such as 49.00.'),
						Currency: z.string().optional(),
						Recurring_Interval: z
							.enum(['day', 'week', 'month', 'year'])
							.nullish(),
						Recurring_IntervalCount: z.number().int().nullish(),
						Nickname: z.string().nullish(),
						IsActive: z.boolean().optional(),
						ShowInSignUpForm: z.boolean().optional(),
					}),
				)
				.nullish(),
			TrialPeriodDays: z.number().int().nullish(),
			RequirePaymentInformation: z.boolean().nullish(),
			IsPerUser: z.boolean().nullish(),
			IsQuantityEditable: z.boolean().nullish(),
			MinimumQuantity: z.number().int().nullish(),
			MaximumPeople: z.number().int().nullish(),
			PostLoginPath: z.string().nullish(),
			PostPurchaseUrl: z.string().nullish(),
			StripeProductFamily: z.strictObject({ Uid: z.string().min(1) }).nullish(),
		}),
	}),
	'stripeProducts.update': z.strictObject({
		uid: segment,
		body: z
			.strictObject({
				Name: z.string().nullish(),
				Description: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				UnitLabel: z.string().nullish(),
				StripePrices: z
					.array(
						z.strictObject({
							Uid: z.string().optional(),
							CurrencyUnitAmount: z
								.number()
								.optional()
								.describe('Price in whole currency, such as 49.00.'),
							Currency: z.string().optional(),
							Recurring_Interval: z
								.enum(['day', 'week', 'month', 'year'])
								.nullish(),
							Recurring_IntervalCount: z.number().int().nullish(),
							Nickname: z.string().nullish(),
							IsActive: z.boolean().optional(),
							ShowInSignUpForm: z.boolean().optional(),
						}),
					)
					.nullish(),
				TrialPeriodDays: z.number().int().nullish(),
				RequirePaymentInformation: z.boolean().nullish(),
				IsPerUser: z.boolean().nullish(),
				IsQuantityEditable: z.boolean().nullish(),
				MinimumQuantity: z.number().int().nullish(),
				MaximumPeople: z.number().int().nullish(),
				PostLoginPath: z.string().nullish(),
				PostPurchaseUrl: z.string().nullish(),
				StripeProductFamily: z
					.strictObject({ Uid: z.string().min(1) })
					.nullish(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'stripeProducts.sync': z.strictObject({ uid: segment }),
	'stripeProducts.syncAll': z.strictObject({}),
	'stripeProductFamilies.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripeProductFamilies.get': z.strictObject({
		uid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripeProductFamilies.create': z.strictObject({
		body: z.strictObject({
			Name: z.string(),
			IsActive: z.boolean().nullish(),
			IsDefault: z.boolean().nullish(),
			StripeProducts: z
				.array(z.strictObject({ Uid: z.string().min(1) }))
				.nullish(),
		}),
	}),
	'stripeProductFamilies.update': z.strictObject({
		productFamilyUid: segment,
		body: z.strictObject({
			Name: z.string(),
			IsActive: z.boolean().nullish(),
			IsDefault: z.boolean().nullish(),
			StripeProducts: z
				.array(z.strictObject({ Uid: z.string().min(1) }))
				.nullish(),
		}),
	}),
	'stripeProductFamilies.remove': z.strictObject({ productFamilyUid: segment }),
	'stripeCoupons.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripeCoupons.get': z.strictObject({
		couponUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripeCoupons.create': z.strictObject({
		body: z.strictObject({
			Name: z.string(),
			Duration: z.enum(['forever', 'once', 'repeating']),
			PercentOff: z.number().nullish(),
			CurrencyAmountOff: z.number().nullish(),
			Currency: z.string().nullish(),
			DurationInMonths: z.number().int().nullish(),
			MaxRedemptions: z.number().int().nullish(),
			RedeemBy: z
				.string()
				.nullish()
				.describe('ISO 8601 date and time, in UTC.'),
			AppliesToProducts: z
				.array(z.strictObject({ Uid: z.string().min(1) }))
				.nullish(),
		}),
	}),
	'stripeCoupons.remove': z.strictObject({ couponUid: segment }),
	'stripeCoupons.listRedemptions': z.strictObject({
		couponUid: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripeCoupons.sync': z.strictObject({ uid: segment }),
	'stripeCoupons.syncAll': z.strictObject({}),
	'stripePromotionCodes.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 25 unless you say otherwise.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number, counted from 0.'),
		orderBy: z
			.string()
			.regex(/^[\w.]+( (ASC|DESC))?$/i)
			.optional()
			.describe('A property and ASC or DESC, such as Created DESC.'),
		filter: filter.optional(),
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripePromotionCodes.get': z.strictObject({
		promotionCodeUid: segment,
		fields: z
			.string()
			.regex(/^[\w.*,]+$/)
			.optional()
			.describe(
				'Comma-separated paths to return, such as *,PersonAccount.Account.Name. Leave out for the record and its direct links.',
			),
	}),
	'stripePromotionCodes.find': z.strictObject({ promotionCode: segment }),
	'stripePromotionCodes.create': z.strictObject({
		body: z.strictObject({
			Code: z.string(),
			StripeCoupon: z.strictObject({ Uid: z.string().min(1) }),
			MaxRedemptions: z.number().int().nullish(),
			ExpiresAt: z
				.string()
				.nullish()
				.describe('ISO 8601 date and time, in UTC.'),
			Restrictions_FirstTimeTransaction: z.boolean().nullish(),
			Account: z.strictObject({ Uid: z.string().min(1) }).nullish(),
		}),
	}),
	'stripePromotionCodes.end': z.strictObject({
		promotionCodeUid: segment,
		body: z.strictObject({ Uid: z.string().min(1) }),
	}),
};
export const outsetaEndpointOutputSchemas = {
	'tags.list': list(tag),
	'tags.get': tag,
	'tags.create': tag,
	'tags.update': tag,
	'tags.remove': z.json().nullable(),
	'customProperties.list': list(customProperty),
	'customProperties.get': customProperty,
	'customProperties.create': customProperty,
	'customProperties.update': customProperty,
	'tickets.list': list(ticket),
	'tickets.get': ticket,
	'tickets.create': ticket,
	'tickets.createAndNotify': ticket,
	'tickets.update': ticket,
	'tickets.replaceTags': ticket,
	'tickets.remove': z.json().nullable(),
	'tickets.reply': z.json().nullable(),
	'tickets.addCustomerResponse': ticketResult,
	'articles.list': list(article),
	'articles.get': article,
	'articles.createDraft': article,
	'articles.publish': article,
	'articles.listCategories': list(articleResult),
	'articles.listTags': list(tag),
	'articles.addTags': z.json().nullable(),
	'articles.replaceTags': z.json().nullable(),
	'articles.removeTag': z.json().nullable(),
	'segments.listTags': list(tag),
	'segments.addTags': z.json().nullable(),
	'segments.replaceTags': z.json().nullable(),
	'segments.removeTag': z.json().nullable(),
	'templates.list': list(template),
	'templates.get': template,
	'templates.create': template,
	'templates.update': template,
	'templates.remove': z.json().nullable(),
	'templates.send': templateResult,
	'templates.listSentEmails': list(templateResult),
	'templates.listSentEmailsByTemplate': list(templateResult),
	'templates.listTransactionalSettings': list(templateResultResult),
	'templates.updateTransactionalSettings': list(templateResultResult),
	'templates.listTags': list(tag),
	'templates.addTags': z.json().nullable(),
	'templates.replaceTags': z.json().nullable(),
	'templates.removeTag': z.json().nullable(),
	'drips.list': list(drip),
	'drips.get': drip,
	'drips.create': drip,
	'drips.update': drip,
	'drips.remove': z.json().nullable(),
	'drips.getMessage': dripResult,
	'drips.addMessage': dripResult,
	'drips.updateMessage': dripResult,
	'drips.removeMessage': z.json().nullable(),
	'drips.sendTest': z.json().nullable(),
	'broadcasts.list': list(broadcast),
	'broadcasts.get': broadcast,
	'broadcasts.create': broadcast,
	'broadcasts.updateContent': broadcast,
	'broadcasts.update': broadcast,
	'broadcasts.unschedule': broadcast,
	'broadcasts.archive': z.json().nullable(),
	'broadcasts.unarchive': broadcast,
	'broadcasts.remove': z.json().nullable(),
	'broadcasts.sendTest': z.json().nullable(),
	'broadcasts.listTags': list(tag),
	'broadcasts.addTags': z.json().nullable(),
	'broadcasts.replaceTags': z.json().nullable(),
	'broadcasts.removeTag': z.json().nullable(),
	'emailLists.list': list(emailList),
	'emailLists.get': emailList,
	'emailLists.create': emailList,
	'emailLists.update': emailList,
	'emailLists.remove': z.json().nullable(),
	'emailLists.listSubscribers': list(emailListResult),
	'emailLists.addSubscriber': emailListResult,
	'emailLists.removeSubscriber': z.json().nullable(),
	'deals.list': list(deal),
	'deals.get': deal,
	'deals.create': deal,
	'deals.update': deal,
	'deals.remove': z.json().nullable(),
	'registrations.create': registration,
	'accounts.list': list(registration),
	'accounts.get': registration,
	'accounts.create': z.json().nullable(),
	'accounts.update': registration,
	'accounts.remove': z.json().nullable(),
	'accounts.addPerson': account,
	'accounts.updatePerson': z.json().nullable(),
	'accounts.removePerson': z.json().nullable(),
	'accounts.cancel': z.json().nullable(),
	'accounts.removeCancellation': z.json().nullable(),
	'accounts.extendTrial': z.json().nullable(),
	'accounts.extendRenewal': z.json().nullable(),
	'accounts.sendConfirmationEmail': z.json().nullable(),
	'accounts.expireSubscription': z.json().nullable(),
	'people.list': list(person),
	'people.get': person,
	'people.create': person,
	'people.update': person,
	'people.updateEmail': person,
	'people.remove': z.json().nullable(),
	'people.setTemporaryPassword': z.json().nullable(),
	'people.sendPasswordReset': z.json().nullable(),
	'people.sendMagicLink': z.json().nullable(),
	'activities.list': list(activity),
	'activities.create': z.json().nullable(),
	'subscriptions.list': list(subscription),
	'subscriptions.get': subscription,
	'subscriptions.createFirst': subscription,
	'subscriptions.previewCharge': subscriptionResult,
	'subscriptions.previewChange': subscriptionResult,
	'subscriptions.change': subscription,
	'subscriptions.remove': z.json().nullable(),
	'subscriptions.addDiscount': z.json().nullable(),
	'subscriptions.removeDiscount': z.json().nullable(),
	'subscriptions.requireUpgrade': subscription,
	'subscriptionAddOns.list': list(subscriptionAddOn),
	'subscriptionAddOns.get': subscriptionAddOn,
	'subscriptionAddOns.preview': subscriptionResult,
	'subscriptionAddOns.create': z.json().nullable(),
	'subscriptionAddOns.requireUpgrade': subscriptionAddOn,
	'subscriptionAddOns.end': subscription,
	'subscriptionAddOns.expire': z.json().nullable(),
	'usage.create': usage,
	'invoices.list': list(subscriptionResult),
	'invoices.get': subscriptionResult,
	'invoices.create': subscriptionResult,
	'invoices.update': subscriptionResult,
	'invoices.remove': z.json().nullable(),
	'invoices.getPdf': FileOutputSchema,
	'invoices.send': z.json().nullable(),
	'invoices.sendReceipt': z.json().nullable(),
	'invoices.charge': z.json().nullable(),
	'payments.list': list(payment),
	'payments.record': payment,
	'plans.list': list(plan),
	'plans.get': plan,
	'plans.create': plan,
	'plans.update': plan,
	'plans.remove': z.json().nullable(),
	'plans.listAddOns': list(planResult),
	'planFamilies.list': list(planFamily),
	'planFamilies.get': planFamily,
	'planFamilies.create': planFamily,
	'planFamilies.update': planFamily,
	'planFamilies.remove': z.json().nullable(),
	'discounts.list': list(discount),
	'discounts.get': discount,
	'discounts.check': discount,
	'discounts.create': discount,
	'discounts.update': discount,
	'discounts.remove': z.json().nullable(),
	'discounts.listRedemptions': list(discountResult),
	'stripeSubscriptions.list': list(stripeSubscription),
	'stripeSubscriptions.create': stripeSubscription,
	'stripeSubscriptions.previewChange': stripeSubscriptionResult,
	'stripeSubscriptions.change': stripeSubscription,
	'stripeSubscriptions.cancel': stripeSubscription,
	'stripeSubscriptions.uncancel': stripeSubscription,
	'stripeSubscriptions.pause': stripeSubscription,
	'stripeSubscriptions.resume': stripeSubscription,
	'stripeSubscriptions.start': stripeSubscription,
	'stripeSubscriptions.extend': z.json().nullable(),
	'stripeSubscriptions.releaseSchedule': stripeSubscription,
	'stripeSubscriptions.sync': z.json().nullable(),
	'stripeInvoices.list': list(stripeSubscriptionResult),
	'stripeInvoices.get': stripeSubscriptionResult,
	'stripeInvoices.create': stripeSubscriptionResult,
	'stripeInvoices.getPdfLink': z.object({ url: z.string() }),
	'stripeInvoices.changeStatus': z.json().nullable(),
	'stripeInvoices.issueCredit': z.json().nullable(),
	'stripeInvoices.send': z.json().nullable(),
	'stripeInvoices.sync': stripeInvoice,
	'stripeInvoices.listLineItems': list(stripeInvoiceResult),
	'stripeInvoices.endLineItemAccess': stripeInvoiceResult,
	'stripePaymentMethods.list': list(stripePaymentMethod),
	'stripePaymentMethods.get': stripePaymentMethod,
	'stripePrices.list': list(stripePrice),
	'stripePrices.get': stripePrice,
	'stripeProducts.list': list(stripeProduct),
	'stripeProducts.get': stripeProduct,
	'stripeProducts.create': stripeProduct,
	'stripeProducts.update': stripeProduct,
	'stripeProducts.sync': z.json().nullable(),
	'stripeProducts.syncAll': stripeInvoice,
	'stripeProductFamilies.list': list(stripeProductFamily),
	'stripeProductFamilies.get': stripeProductFamily,
	'stripeProductFamilies.create': stripeProductFamily,
	'stripeProductFamilies.update': stripeProductFamily,
	'stripeProductFamilies.remove': z.json().nullable(),
	'stripeCoupons.list': list(stripeCoupon),
	'stripeCoupons.get': stripeCoupon,
	'stripeCoupons.create': stripeCoupon,
	'stripeCoupons.remove': z.json().nullable(),
	'stripeCoupons.listRedemptions': list(stripeCouponResult),
	'stripeCoupons.sync': z.json().nullable(),
	'stripeCoupons.syncAll': stripeInvoice,
	'stripePromotionCodes.list': list(stripePromotionCode),
	'stripePromotionCodes.get': stripePromotionCode,
	'stripePromotionCodes.find': z.looseObject({
		Code: z.string().nullish(),
		StripeCoupon: linked.nullish(),
	}),
	'stripePromotionCodes.create': stripePromotionCode,
	'stripePromotionCodes.end': stripePromotionCode,
};
