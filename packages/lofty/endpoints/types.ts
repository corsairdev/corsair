import { z } from 'zod';

// Lofty leaves these shapes open: custom fields, page modules and website settings.
const value = z.unknown();
const map = z.record(z.string(), z.unknown());
const id = z.union([z.string().min(1), z.number().int()]);
const number = z.union([z.number(), z.string()]);
// Lofty names these fields and gives no example.
const area = z.looseObject({ name: z.string().nullish() });
// Lofty shows no fields for these three replies. They come as rows, or as an object that holds them.
const rows = z.union([z.array(map), map]);
const AgentLicense = z.looseObject({
	label: z.string().nullish(),
	value: z.string().nullish(),
});
const AgentInfo = z.looseObject({
	licenseId: number.nullish(),
	position: z.string().nullish(),
	companyName: z.string().nullish(),
	companyAddress: z.string().nullish(),
	agentPid: z.string().nullish(),
	licenses: z.array(AgentLicense).nullish(),
	mlsAgentId: number.nullish(),
});
const OfficeBo = z.looseObject({
	id: number.nullish(),
	teamId: number.nullish(),
	parentId: number.nullish(),
	websiteOwnerId: number.nullish(),
	name: z.string().nullish(),
	type: number.nullish(),
	phone: z.string().nullish(),
	phoneCode: z.string().nullish(),
	phoneCountry: z.string().nullish(),
	email: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zipcode: z.string().nullish(),
	streetAddress: z.string().nullish(),
	webSiteUrl: z.string().nullish(),
	createTime: z.string().nullish(),
	updateTime: z.string().nullish(),
	path: z.string().nullish(),
	showInSite: z.boolean().nullish(),
	defaultFlag: z.boolean().nullish(),
	allowManageSub: z.boolean().nullish(),
	agentCount: number.nullish(),
	boundNumber: z.string().nullish(),
	status: z.string().nullish(),
	layer: number.nullish(),
	childPath: z.string().nullish(),
	creatorId: number.nullish(),
	payerId: number.nullish(),
	chargePlanServiceId: number.nullish(),
	image: z.string().nullish(),
	unit: z.boolean().nullish(),
	notUnit: z.boolean().nullish(),
});
const UserResponse = z.looseObject({
	id: number.nullish(),
	teamId: number.nullish(),
	invitorUserId: number.nullish(),
	memberUserId: number.nullish(),
	role: number.nullish(),
	roleName: z.string().nullish(),
	firstLetter: z.string().nullish(),
	email: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	phoneNumber: z.string().nullish(),
	status: number.nullish(),
	virtualNumber: z.string().nullish(),
	newLeadCount: number.nullish(),
	assignedLeadCount: number.nullish(),
	isAdmin: z.boolean().nullish(),
	agentInfo: AgentInfo.nullish(),
	timeZoneId: number.nullish(),
	groupId: number.nullish(),
	groupName: z.string().nullish(),
	group: OfficeBo.nullish(),
	accountStatus: z.string().nullish(),
	accountType: z.string().nullish(),
	headUrl: z.string().nullish(),
});
const MetaData = z.looseObject({
	collection: z.string().nullish(),
	limit: number.nullish(),
	offset: number.nullish(),
	total: number.nullish(),
	scrollId: number.nullish(),
});
const MemberListResponse = z.looseObject({
	get_metadata: MetaData.nullish(),
	members: z.array(UserResponse).nullish(),
});
const VisibleOrgInfo = z.looseObject({
	groupId: number.nullish(),
	groupName: z.string().nullish(),
	parentId: number.nullish(),
});
const EnterpriseInfo = z.looseObject({
	groupId: number.nullish(),
	groupName: z.string().nullish(),
	profileId: number.nullish(),
	profileName: z.string().nullish(),
	visibleOrgInfoList: z.array(VisibleOrgInfo).nullish(),
});
const MultiTeamInfo = z.looseObject({
	multiTeamId: number.nullish(),
	multiTeamName: z.string().nullish(),
});
const OrganizationInfo = z.looseObject({
	orgType: number.nullish(),
	enterpriseInfo: EnterpriseInfo.nullish(),
	multiTeamInfo: MultiTeamInfo.nullish(),
});
const PermissionProfile = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
});
const companyRequestInput = z.strictObject({
	name: z.string().optional().describe('Company name.'),
	phone: z.string().optional().describe('Primary phone number, digits only.'),
	phoneCode: z
		.string()
		.optional()
		.describe('Phone country calling code without the leading +.'),
	phoneCountry: z
		.string()
		.optional()
		.describe('ISO 3166-1 alpha-2 country code for the phone.'),
	email: z.string().optional().describe('Primary contact email.'),
	city: z.string().optional().describe('City.'),
	state: z.string().optional().describe('State or province.'),
	zipcode: z.string().optional().describe('Postal / ZIP code.'),
	streetAddress: z.string().optional().describe('Street address line.'),
	header: z.string().optional().describe('Header / display banner image URL.'),
});
const OrganizationOpResponse = z.looseObject({
	code: number.nullish(),
	message: z.string().nullish(),
	data: map.nullish(),
});
const accountInfoInput = z.strictObject({
	headUrl: z.string().optional().describe('The head url of the agent'),
	lastName: z.string().describe('last name of the agent'),
	firstName: z.string().describe('first name of the agent'),
	emailAddress: z.string().describe('email address of the agent'),
	phoneNumber: z.string().optional().describe('phone number of the agent'),
	phoneCode: z.string().optional().describe('phone code of the agent'),
	phoneCountry: z.string().optional().describe('phone country of the agent'),
	tagIds: z.array(id).optional().describe('tags of the agent'),
	sendingEmail: z.string().optional(),
	domain: z.string().optional(),
	allowChangeDomain: z.boolean().optional(),
	roleName: z.string().optional().describe('roleName'),
	groupId: id.optional(),
	roleId: id.optional(),
	seatTypeName: z
		.string()
		.optional()
		.describe('the seat type code of the agent'),
});
const fileInfoInput = z.strictObject({
	fileName: z.string().optional(),
	size: z.number().int().optional(),
	queryLink: z.string().optional(),
	contentType: z.string().optional(),
});
const agentLicenseInput = z.strictObject({
	label: z.string().optional().describe('License label, free text'),
	value: z.string().optional().describe('License number'),
});
const workInfoInput = z.strictObject({
	streetAddress: z.string().optional().describe('Street Address'),
	city: z.string().optional().describe('City'),
	country: z.string().optional().describe('Country'),
	state: z.string().optional().describe('State'),
	zipcode: z.string().optional().describe('Zipcode'),
	licenseId: id.optional().describe('DEPRECATED - use licenses instead.'),
	companyName: z.string().optional().describe('Company Name'),
	companyAddress: z.string().optional().describe('Company Address'),
	position: z.string().optional().describe('position'),
	personalWebsite: z.string().optional().describe('Personal Website'),
	personalAttachments: z.array(fileInfoInput).optional(),
	personalDisclaimers: z.array(fileInfoInput).optional(),
	personalIntroduction: z.string().optional().describe('Personal Introduction'),
	licenses: z
		.array(agentLicenseInput)
		.optional()
		.describe(
			'License entries of the agent (up to 5). When provided it replaces the whole list ([] clears all); when absent the existing entries are left untouched.',
		),
});
const itemInput = z.strictObject({
	type: z.string().optional(),
	name: z.string().optional(),
	value: z.string().optional(),
});
const socialMediasInput = z.strictObject({
	items: z.array(itemInput).optional(),
});
const personalPhotosInput = z.strictObject({
	urls: z.array(z.string()).optional(),
});
const agentProfileInput = z.strictObject({
	accountType: z.number().int().describe('The account type of the agent'),
	accountInfo: accountInfoInput.describe(
		'Account Base Info of agent, like name , email or phone and something else',
	),
	workInfo: workInfoInput
		.optional()
		.describe('Work Info of agent, include company info etc..'),
	socialMedias: socialMediasInput
		.optional()
		.describe('Social media of agent, include company info'),
	personalPhotos: personalPhotosInput
		.optional()
		.describe('Personal photos of agent'),
	hasBackOffice: z.boolean().optional(),
	agentPid: z.string().optional(),
	fullSync: z.boolean().optional(),
	shouldSync: z.boolean().optional(),
	checkRosterNum: z.boolean().optional(),
});
const AddAgentResponse = z.looseObject({
	data: number.nullish(),
	errorCode: number.nullish(),
	errorMsg: z.string().nullish(),
});
const ApiCommonResponse = z.looseObject({
	code: number.nullish(),
	message: z.string().nullish(),
	data: map.nullish(),
});
const agentTagRequestInput = z.strictObject({
	tagNames: z
		.array(z.string())
		.optional()
		.describe('Tag names to add to the agent.'),
	autoCreate: z
		.boolean()
		.optional()
		.describe(
			'When true, tag names that do not yet exist on the team are created automatically.',
		),
});
const AddAgentTagResponse = z.looseObject({
	data: z.boolean().nullish(),
	errorCode: number.nullish(),
	errorMsg: z.string().nullish(),
});
const UserLeadTagVo = z.looseObject({
	leadId: number.nullish(),
	tagId: number.nullish(),
	createTime: z.string().nullish(),
	updateTime: z.string().nullish(),
	tagName: z.string().nullish(),
	creatorUserId: number.nullish(),
	visibleType: number.nullish(),
});
const Location = z.looseObject({
	stateCode: z.string().nullish(),
	city: z.string().nullish(),
	zipCode: z.string().nullish(),
	county: z.string().nullish(),
	streetAddress: z.string().nullish(),
	description: z.string().nullish(),
});
const LeadInquiry = z.looseObject({
	priceMin: number.nullish(),
	priceMax: number.nullish(),
	propertyType: z.array(z.string()).nullish(),
	bedroomsMin: number.nullish(),
	bathroomsMin: z.string().nullish(),
	locations: z.array(Location).nullish(),
	id: number.nullish(),
	leadUserId: number.nullish(),
	bedroomsMax: number.nullish(),
	bathroomsMax: z.string().nullish(),
	modifyByAgent: z.boolean().nullish(),
	createTime: z.string().nullish(),
	updateTime: z.string().nullish(),
	defaultValue: z.boolean().nullish(),
});
const LeadProperty = z.looseObject({
	price: number.nullish(),
	state: z.string().nullish(),
	city: z.string().nullish(),
	streetAddress: z.string().nullish(),
	zipCode: z.string().nullish(),
	county: z.string().nullish(),
	propertyType: z.string().nullish(),
	bedrooms: number.nullish(),
	bathrooms: number.nullish(),
	squareFeet: number.nullish(),
	lotSize: number.nullish(),
	parkingSpace: number.nullish(),
	floors: number.nullish(),
	mailAddress: z.boolean().nullish(),
	id: number.nullish(),
	leadUserId: number.nullish(),
	listingId: number.nullish(),
	autoListingId: number.nullish(),
	label: z.string().nullish(),
	note: z.string().nullish(),
	listingStatus: z.string().nullish(),
	labelList: z.string().nullish(),
	pictureUrl: z.string().nullish(),
	siteListingUrl: z.string().nullish(),
	labelType: z.string().nullish(),
	priceMax: number.nullish(),
	priceMin: number.nullish(),
});
const CustomAttribute = z.looseObject({
	attributeName: z.string().nullish(),
	attributeType: z.string().nullish(),
	value: z.string().nullish(),
	params: z.string().nullish(),
});
const LeadFamilyMember = z.looseObject({
	relationship: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	phones: z.array(z.string()).nullish(),
	emails: z.array(z.string()).nullish(),
	birthday: z.string().nullish(),
});
const CustomRole = z.looseObject({
	roleId: number.nullish(),
	role: z.string().nullish(),
	assigneeId: number.nullish(),
	assignee: z.string().nullish(),
});
const LeadResponse = z.looseObject({
	cannotText: z.boolean().nullish(),
	cannotCall: z.boolean().nullish(),
	cannotEmail: z.boolean().nullish(),
	leadId: number.nullish(),
	leadUserId: number.nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	birthday: z.string().nullish(),
	emails: z.array(z.string()).nullish(),
	phones: z.array(z.string()).nullish(),
	leadSource: number.nullish(),
	source: z.string().nullish(),
	stageId: number.nullish(),
	stage: z.string().nullish(),
	assignedUserId: number.nullish(),
	assignedUser: z.string().nullish(),
	lenderUserId: number.nullish(),
	score: number.nullish(),
	tags: z.array(UserLeadTagVo).nullish(),
	teamId: number.nullish(),
	streetAddress: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zipCode: z.string().nullish(),
	createTime: z.string().nullish(),
	assignTime: z.string().nullish(),
	facebook: z.string().nullish(),
	twitter: z.string().nullish(),
	hiddenFlag: z.boolean().nullish(),
	referredBy: z.string().nullish(),
	leadInquiry: LeadInquiry.nullish(),
	leadPropertyList: z.array(LeadProperty).nullish(),
	customAttributes: z.array(CustomAttribute).nullish(),
	lastUpdateTime: z.string().nullish(),
	groups: z.array(z.string()).nullish(),
	segments: z.array(z.string()).nullish(),
	unsubscription: z.boolean().nullish(),
	leadTypes: z.array(number).nullish(),
	lastTouch: z.string().nullish(),
	lastVisit: z.string().nullish(),
	phoneStatuses: z.array(number).nullish(),
	phoneConsentStates: z.array(z.string()).nullish(),
	assignCompletionStatus: z.boolean().nullish(),
	buyingTimeFrame: z.string().nullish(),
	preQual: z.string().nullish(),
	houseToSell: z.string().nullish(),
	fthb: z.string().nullish(),
	withBuyerAgent: z.string().nullish(),
	sellingTimeFrame: z.string().nullish(),
	mortgage: z.string().nullish(),
	buyHouse: z.string().nullish(),
	withListingAgent: z.string().nullish(),
	opportunity: z.string().nullish(),
	leadFamilyMemberList: z.array(LeadFamilyMember).nullish(),
	pondId: number.nullish(),
	pondName: z.string().nullish(),
	customRoleList: z.array(CustomRole).nullish(),
	language: z.string().nullish(),
	ownershipId: number.nullish(),
	ownershipScope: z.string().nullish(),
});
const LeadListResponse = z.looseObject({
	get_metadata: MetaData.nullish(),
	leads: z.array(LeadResponse).nullish(),
});
const locationInput = z.strictObject({
	stateCode: z
		.string()
		.optional()
		.describe(
			'The state code of city Applies to lead routing if the leadType field is not Seller(1) in the lead creation request.',
		),
	city: z
		.string()
		.optional()
		.describe(
			'The city Applies to lead routing if the leadType field is not Seller(1) in the lead creation request.',
		),
	zipCode: z
		.string()
		.optional()
		.describe(
			'The zip code Applies to lead routing if the leadType field is not Seller(1) in the lead creation request.',
		),
	county: z
		.string()
		.optional()
		.describe(
			'The county Applies to lead routing if the leadType field is not Seller(1) in the lead creation request.',
		),
	streetAddress: z
		.string()
		.optional()
		.describe(
			'The street address Applies to lead routing if the leadType field is not Seller(1) in the lead creation request.',
		),
	description: z.string().optional().describe('Description of location.'),
});
const leadInquiryInput = z.strictObject({
	priceMin: id.optional().describe('Price range lower end'),
	priceMax: id.optional().describe('Price range higher end'),
	propertyType: z
		.array(z.string())
		.optional()
		.describe(
			'Property types: Single Family Home, Multi-Family, Condo, Townhouse, Mobile Home, Manufactured Home, Vacant Land, Commercial.',
		),
	bedroomsMin: z.number().int().optional().describe('Bed Rooms'),
	bathroomsMin: z.string().optional().describe('Bath Rooms'),
	locations: z
		.array(locationInput)
		.optional()
		.describe('Areas the lead is interested in.'),
	id: id.optional(),
	leadUserId: id.optional(),
	bedroomsMax: z.number().int().optional(),
	bathroomsMax: z.string().optional(),
	modifyByAgent: z.boolean().optional(),
	createTime: z.string().optional(),
	updateTime: z.string().optional(),
	defaultValue: z.boolean().optional(),
});
const leadPropertyInput = z.strictObject({
	price: id
		.optional()
		.describe(
			'The price Applies to lead routing only if the leadType field is Seller(1)',
		),
	state: z
		.string()
		.optional()
		.describe(
			'The state Applies to lead routing only if the leadType field is Seller(1)',
		),
	city: z
		.string()
		.optional()
		.describe(
			'The city Applies to lead routing only if the leadType field is Seller(1)',
		),
	streetAddress: z
		.string()
		.optional()
		.describe(
			'The street address Applies to lead routing only if the leadType field is Seller(1)',
		),
	zipCode: z
		.string()
		.optional()
		.describe(
			'The zip code Applies to lead routing only if the leadType field is Seller(1)',
		),
	county: z
		.string()
		.optional()
		.describe(
			'The county Applies to lead routing only if the leadType field is Seller(1)',
		),
	propertyType: z
		.string()
		.optional()
		.describe(
			'Property type: Single Family Home, Multi-Family, Condo, Townhouse, Mobile Home, Manufactured Home, Vacant Land, Commercial.',
		),
	bedrooms: z.number().int().optional().describe('The bed rooms.'),
	bathrooms: z.number().optional().describe('The bath rooms.'),
	squareFeet: id.optional().describe('The square feet.'),
	lotSize: z.number().optional().describe('The lot size (acreage).'),
	parkingSpace: id.optional().describe('The parking space.'),
	floors: z.number().int().optional().describe('The floors.'),
	mailAddress: z
		.boolean()
		.optional()
		.describe(
			'If set to true, the address is a mailing address; otherwise, it is a property address.',
		),
	id: id.optional().describe('The property ID.'),
	leadUserId: id.optional(),
	listingId: id.optional(),
	autoListingId: id.optional(),
	label: z.string().optional(),
	note: z.string().optional(),
	listingStatus: z.string().optional(),
	labelList: z.string().optional(),
	pictureUrl: z.string().optional(),
	siteListingUrl: z.string().optional(),
	labelType: z.string().optional(),
	priceMax: id
		.optional()
		.describe(
			'The max price Applies to lead routing only if the leadType field is Seller(1)',
		),
	priceMin: id
		.optional()
		.describe(
			'The min price Applies to lead routing only if the leadType field is Seller(1)',
		),
});
const customAttributeInput = z.strictObject({
	attributeName: z.string().describe('The name of this custom field'),
	attributeType: z.string().describe('The type of the field'),
	value: z
		.string()
		.describe(
			'The content of the field for lead, value for multi-select,such as "[\\"item1\\",\\"item2\\s",...]" .It\'s unnecessary when adding a new custom field for team',
		),
	params: z
		.string()
		.optional()
		.describe('options for select, such as {"option":["item1","item2",...]}'),
});
const customFieldRequestInput = z.strictObject({
	id: id.optional().describe('Custom field id'),
	value: z
		.string()
		.optional()
		.describe(
			'Custom field value For multi_select, the format is:["Item1","Item2", ...]',
		),
});
const commissionInput = z.strictObject({
	id: id.optional(),
	splitPayType: z
		.enum([
			'TEAM',
			'AGENT',
			'VENDOR_PARTNER',
			'LEAD',
			'OTHER',
			'BROKERAGE',
			'UPLINE',
		])
		.optional(),
	splitPayTo: id.optional(),
	splitPayToName: z.string().optional(),
	payType: z
		.enum([
			'TEAM',
			'AGENT',
			'VENDOR_PARTNER',
			'LEAD',
			'OTHER',
			'BROKERAGE',
			'UPLINE',
		])
		.optional(),
	payTo: id.optional(),
	payToName: z.string().optional(),
	value: id.optional(),
	calculateType: z.enum(['PERCENT', 'AMOUNT']).optional(),
	desc: z.string().optional(),
});
const commissionsInput = z.strictObject({
	preSplit: z.array(commissionInput).optional(),
	split: z.array(commissionInput).optional(),
	postSplit: z.array(commissionInput).optional(),
});
const leadTransactionInput = z.strictObject({
	transactionName: z.string().describe('Property address or deal name.'),
	leadName: z
		.string()
		.optional()
		.describe('Name of the lead this transaction belongs to.'),
	assignedAgent: id
		.optional()
		.describe('User ID of the agent this transaction is assigned to.'),
	transactionType: z
		.enum(['Purchase', 'Listing', 'Lease', 'Other'])
		.optional()
		.describe(
			"Transaction type. Values not matching the team's configured pipeline types fall back silently to the first pipeline (typically 'Purchase / Pre-contract'); always pass a valid type to avoid this silent behavior.",
		),
	homePrice: z.number().optional().describe('Home price of the transaction.'),
	transactionStatus: z
		.string()
		.optional()
		.describe(
			"Transaction status name. Must match one of the statuses configured in the team's pipeline for the given transactionType; unmatched values silently fall back to the first status of that type.",
		),
	expectedCloseDate: id
		.optional()
		.describe('Expected close date, in milliseconds since Unix epoch (UTC).'),
	closeDate: id
		.optional()
		.describe('Actual close date, in milliseconds since Unix epoch (UTC).'),
	commissionRate: z
		.number()
		.optional()
		.describe('Commission rate, expressed as a percentage (e.g. 3 for 3%).'),
	gci: z
		.number()
		.optional()
		.describe('Gross Commission Income (GCI) of the transaction.'),
	teamRevenue: z
		.number()
		.optional()
		.describe('Portion of the GCI attributed to the team.'),
	agentRevenue: z
		.number()
		.optional()
		.describe('Portion of the GCI attributed to the agent.'),
	appointmentDate: id
		.optional()
		.describe('Appointment date, in milliseconds since Unix epoch (UTC).'),
	agreementSignedDate: id
		.optional()
		.describe('Agreement-signed date, in milliseconds since Unix epoch (UTC).'),
	offerDate: id
		.optional()
		.describe('Offer date, in milliseconds since Unix epoch (UTC).'),
	contractDate: id
		.optional()
		.describe('Contract date, in milliseconds since Unix epoch (UTC).'),
	appraisalDate: id
		.optional()
		.describe('Appraisal date, in milliseconds since Unix epoch (UTC).'),
	homeInspectionDate: id
		.optional()
		.describe('Home-inspection date, in milliseconds since Unix epoch (UTC).'),
	escrowDate: id
		.optional()
		.describe('Escrow date, in milliseconds since Unix epoch (UTC).'),
	expiration: id
		.optional()
		.describe(
			'Expiration date (listing / contract), in milliseconds since Unix epoch (UTC).',
		),
	customFields: z
		.array(customFieldRequestInput)
		.optional()
		.describe(
			"Custom field values; full-coverage update or insertion. See GET /v1.0/transaction/customfields for the team's custom field definitions.",
		),
	commissions: commissionsInput
		.optional()
		.describe('Commission structure (preSplit / split / postSplit).'),
});
const leadFamilyMemberInput = z.strictObject({
	relationship: z
		.string()
		.optional()
		.describe('The relationship of this family member to primary lead.'),
	firstName: z.string().describe('The first name of the family member'),
	lastName: z
		.string()
		.optional()
		.describe('The last name of the family member'),
	phones: z
		.array(z.string())
		.optional()
		.describe('A list of phone numbers associated with the family member.'),
	emails: z
		.array(z.string())
		.optional()
		.describe('A list of email addresses associated with the lead'),
	birthday: z
		.string()
		.optional()
		.describe('The birthday of the family member(pattern:MMM d, yyyy)'),
});
const LeadIdResponse = z.looseObject({ leadId: number.nullish() });
const leadAssigineeRequestInput = z.strictObject({
	role: z.string().describe('Role, Agent, Assistant, Lender'),
	assignee: z.string().optional().describe('Account of assignee'),
	pondId: id
		.optional()
		.describe(
			'ID of the lead pond to move the lead into, as returned by GET /v1.0/team-features/lead-ponds. Only valid on an Agent entry and in place of assignee: the pond replaces the agent assignee.',
		),
});
const leadAssigneeRequestInput = z.strictObject({
	firstName: z.string().describe('The first name of the lead'),
	lastName: z.string().optional().describe('The last name of the lead'),
	email: z.string().describe('The email address associated with the lead'),
	phone: z
		.string()
		.optional()
		.describe('The phone number associated with the lead.'),
	birthday: z
		.string()
		.optional()
		.describe('The birthday of the lead(pattern:MMM d, yyyy)'),
});
const CustomRoleAssignee = z.looseObject({
	agentFullName: z.string().nullish(),
	roleId: number.nullish(),
	role: z.string().nullish(),
	assigneeId: number.nullish(),
	assignee: z.string().nullish(),
	permissionProfileName: z.string().nullish(),
});
const LeadCustomRoleAssigneeInfo = z.looseObject({
	leadId: number.nullish(),
	leadUserId: number.nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	customRoleAssignees: z.array(CustomRoleAssignee).nullish(),
});
const leadActivityInput = z.strictObject({
	type: z
		.string()
		.describe('Specifies the type of activity being logged for the lead.'),
	text: z.string().describe('Search Text'),
	link: z.string().describe('Url for web page'),
	picture: z.string().describe('Preview picture url'),
	listing: leadPropertyInput
		.optional()
		.describe('Lead property or mailing address details'),
	created: id.describe('created time in milliseconds'),
	scheduledDate: z
		.string()
		.optional()
		.describe('Scheduled date about this showing request'),
	pageName: z
		.string()
		.optional()
		.describe("The page name of the lead's submission(re-inquiry) page"),
});
const LeadActivity = z.looseObject({
	type: z.string().nullish(),
	text: z.string().nullish(),
	link: z.string().nullish(),
	picture: z.string().nullish(),
	listing: LeadProperty.nullish(),
	created: number.nullish(),
	scheduledDate: z.string().nullish(),
	pageName: z.string().nullish(),
});
const ActivityItem = z.looseObject({
	id: number.nullish(),
	leadId: number.nullish(),
	agentId: number.nullish(),
	activityTime: z.string().nullish(),
	channel: z.string().nullish(),
	communicationType: z.string().nullish(),
	direction: z.string().nullish(),
	callingOutcome: z.string().nullish(),
	leadPhoneNumber: z.string().nullish(),
	emailEventType: z.string().nullish(),
	emailSubject: z.string().nullish(),
	note: z.string().nullish(),
});
const ActivityListResponse = z.looseObject({
	activities: z.array(ActivityItem).nullish(),
});
const SystemLogResponse = z.looseObject({
	id: number.nullish(),
	leadId: number.nullish(),
	agentId: number.nullish(),
	timelineType: number.nullish(),
	timelineTypeDesc: z.string().nullish(),
	timelineTime: z.string().nullish(),
	createTime: z.string().nullish(),
	updateTime: z.string().nullish(),
	fromId: number.nullish(),
	fromType: number.nullish(),
	toId: number.nullish(),
	toType: number.nullish(),
	fromFirstName: z.string().nullish(),
	fromLastName: z.string().nullish(),
	toFirstName: z.string().nullish(),
	toLastName: z.string().nullish(),
	refId: number.nullish(),
	sticky: z.boolean().nullish(),
	canSticky: z.boolean().nullish(),
	content: map.nullish(),
});
const SystemLogPageResponse = z.looseObject({
	hasMore: number.nullish(),
	timeLines: z.array(SystemLogResponse).nullish(),
});
const UserLeadTag = z.looseObject({
	leadId: number.nullish(),
	tagId: number.nullish(),
	createTime: z.string().nullish(),
	updateTime: z.string().nullish(),
	tagName: z.string().nullish(),
	creatorUserId: number.nullish(),
	visibleType: number.nullish(),
});
const PipelineResponse = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
});
const PipelineListResponse = z.looseObject({
	get_metadata: MetaData.nullish(),
	pipelines: z.array(PipelineResponse).nullish(),
});
const LeadPond = z.looseObject({
	id: number.nullish(),
	pondName: z.string().nullish(),
	pondOwnerId: number.nullish(),
	agentIds: z.array(number).nullish(),
});
const NoteResponse = z.looseObject({
	id: number.nullish(),
	noteId: number.nullish(),
	creatorId: number.nullish(),
	leadId: number.nullish(),
	createTime: z.string().nullish(),
	deleteFlag: z.boolean().nullish(),
	content: z.string().nullish(),
	lastUpdate: z.string().nullish(),
	lastEditorId: number.nullish(),
	creatorName: z.string().nullish(),
	lastEditorName: z.string().nullish(),
	isPin: z.boolean().nullish(),
	systemNote: z.boolean().nullish(),
});
const NoteListResponse = z.looseObject({
	notes: z.array(NoteResponse).nullish(),
});
const NoteSingleResponse = z.looseObject({ note: NoteResponse.nullish() });
const noteRequestInput = z.strictObject({
	content: z.string().max(2000).describe('Note content.'),
	leadId: id.describe(
		'ID of the lead this note belongs to. Must be accessible to the caller.',
	),
	isPin: z
		.boolean()
		.describe("Whether to pin this note to the top of the lead's timeline."),
});
const NoteIdResponse = z.looseObject({ noteId: number.nullish() });
const TaskResponseV2 = z.looseObject({
	id: number.nullish(),
	leadId: number.nullish(),
	creatorId: number.nullish(),
	content: z.string().nullish(),
	type: z.string().nullish(),
	startAt: z.string().nullish(),
	endAt: z.string().nullish(),
	timeZoneCode: z.string().nullish(),
	allDay: z.boolean().nullish(),
	finishFlag: z.boolean().nullish(),
	overdueFlag: z.boolean().nullish(),
	finishTime: z.string().nullish(),
	createTime: z.string().nullish(),
	lastUpdate: z.string().nullish(),
	leadName: z.string().nullish(),
	leadEmail: z.string().nullish(),
	leadPhone: z.string().nullish(),
	leadFirstName: z.string().nullish(),
	leadLastName: z.string().nullish(),
	reminderType: number.nullish(),
	assignedRole: z.string().nullish(),
	assignedUser: z.string().nullish(),
	teamId: number.nullish(),
	subject: z.string().nullish(),
	body: z.string().nullish(),
	assignedUserId: number.nullish(),
	pipelineId: number.nullish(),
	queryInfo: z.string().nullish(),
	leadUserId: number.nullish(),
	queryId: number.nullish(),
	address: z.string().nullish(),
});
const TaskV2ListResponse = z.looseObject({
	tasks: z.array(TaskResponseV2).nullish(),
});
const TaskV2SingleResponse = z.looseObject({ task: TaskResponseV2.nullish() });
const participantsRequestV2Input = z.strictObject({
	agents: z
		.array(id)
		.optional()
		.describe(
			"Lofty user IDs of the agents attending. Each must be a member of the caller's team. Replaces the current agent attendees when supplied.",
		),
	leads: z
		.array(id)
		.optional()
		.describe(
			"Lead IDs attending in addition to the entry's own lead. Replaces the current extra lead attendees when supplied.",
		),
});
const taskRequestV2Input = z.strictObject({
	content: z.string().optional().describe('Description of the task'),
	leadId: id.optional().describe('The ID of the lead this task is related to'),
	type: z.string().describe('The type of the task.'),
	assignedRole: z
		.string()
		.optional()
		.describe('Role the task should be assigned to (Agent or Assistant)'),
	startAt: z
		.string()
		.optional()
		.describe('When this task/appointment should start.'),
	endAt: z
		.string()
		.optional()
		.describe('When this task/appointment should end.'),
	timeZoneCode: z
		.string()
		.optional()
		.describe('Timezone code for this task/appointment'),
	address: z
		.string()
		.optional()
		.describe('Address/location for appointment type tasks'),
	assignedRoleId: id
		.optional()
		.describe('Lead role the task is assigned to, custom roles included.'),
	ownerUserId: id
		.optional()
		.describe(
			"Lofty user ID owning the appointment. Must be a member of the caller's team.",
		),
	participants: participantsRequestV2Input
		.optional()
		.describe('Extra attendees of the appointment.'),
});
const TaskV2IdResponse = z.looseObject({ taskId: number.nullish() });
const updateTaskRequestV2Input = z.strictObject({
	content: z.string().optional().describe('Description of the task'),
	startAt: z
		.string()
		.optional()
		.describe('When this task/appointment should start.'),
	endAt: z
		.string()
		.optional()
		.describe('When this task/appointment should end.'),
	timeZoneCode: z
		.string()
		.optional()
		.describe('Timezone code for this task/appointment'),
	address: z
		.string()
		.optional()
		.describe('Address/location for appointment type tasks'),
	assignedRoleId: id
		.optional()
		.describe('Lead role the task is assigned to, custom roles included.'),
	ownerUserId: id
		.optional()
		.describe(
			"Lofty user ID owning the appointment. Must be a member of the caller's team.",
		),
	participants: participantsRequestV2Input
		.optional()
		.describe('Extra attendees of the appointment.'),
});
const MessageResponse = z.looseObject({ message: z.string().nullish() });
const CalendarItemV2 = z.looseObject({
	id: number.nullish(),
	type: z.string().nullish(),
	taskId: number.nullish(),
	sourceType: number.nullish(),
	content: z.string().nullish(),
	title: z.string().nullish(),
	finished: z.boolean().nullish(),
	startAt: z.string().nullish(),
	endAt: z.string().nullish(),
	startAtMs: number.nullish(),
	endAtMs: number.nullish(),
	timeZoneCode: z.string().nullish(),
	leadId: number.nullish(),
	address: z.string().nullish(),
});
const CalendarListResponseV2 = z.looseObject({
	total: number.nullish(),
	page: number.nullish(),
	pageSize: number.nullish(),
	items: z.array(CalendarItemV2).nullish(),
});
const CalendarListResponseEnvelope = z.looseObject({
	data: CalendarListResponseV2.nullish(),
});
const CalendarItemResponseEnvelope = z.looseObject({
	data: CalendarItemV2.nullish(),
});
const calendarRequestV2Input = z.strictObject({
	type: z.string().describe('Calendar type: TASK or APPOINTMENT'),
	content: z.string().describe('Content/Description of the calendar event'),
	leadId: id.describe('Lead ID associated with this calendar event'),
	startAt: z
		.string()
		.optional()
		.describe('Start time in ISO8601 format with timezone.'),
	endAt: z.string().optional().describe('End time in ISO8601 format.'),
	startAtMs: id
		.optional()
		.describe('Start time as Unix timestamp in milliseconds.'),
	endAtMs: id
		.optional()
		.describe('End time as Unix timestamp in milliseconds.'),
	timeZoneCode: z.string().describe('Timezone code'),
	taskWay: z
		.string()
		.optional()
		.describe('Task way type: Call, Email, Text, Other (only for TASK)'),
	assignedRole: z
		.string()
		.optional()
		.describe('Assigned role: Agent or Assistant (only for TASK)'),
	address: z
		.string()
		.optional()
		.describe('Location/Address (only for APPOINTMENT)'),
	assignedRoleId: id
		.optional()
		.describe('Lead role the task is assigned to, custom roles included.'),
	ownerUserId: id
		.optional()
		.describe(
			"Lofty user ID owning the appointment. Must be a member of the caller's team.",
		),
	participants: participantsRequestV2Input
		.optional()
		.describe('Extra attendees of the appointment.'),
});
const CalendarCreateResult = z.looseObject({
	id: number.nullish(),
	type: z.string().nullish(),
	message: z.string().nullish(),
});
const CreateCalendarResponseEnvelope = z.looseObject({
	data: CalendarCreateResult.nullish(),
});
const calendarUpdateRequestV2Input = z.strictObject({
	content: z.string().optional().describe('Updated content/description'),
	startAt: z
		.string()
		.optional()
		.describe('Updated start time in ISO8601 format.'),
	endAt: z.string().optional().describe('Updated end time in ISO8601 format.'),
	startAtMs: id
		.optional()
		.describe('Updated start time as Unix timestamp in milliseconds.'),
	endAtMs: id
		.optional()
		.describe('Updated end time as Unix timestamp in milliseconds.'),
	timeZoneCode: z.string().optional().describe('Updated timezone code'),
	reminderType: z.string().optional().describe('Updated reminder type'),
	reminderTime: z.string().optional().describe('Updated reminder time'),
	leadId: id.optional().describe('Updated lead ID'),
	address: z.string().optional().describe('Updated address (for APPOINTMENT)'),
	assignedRoleId: id
		.optional()
		.describe('Lead role the task is assigned to, custom roles included.'),
	ownerUserId: id
		.optional()
		.describe(
			"Lofty user ID owning the appointment. Must be a member of the caller's team.",
		),
	participants: participantsRequestV2Input
		.optional()
		.describe('Extra attendees of the appointment.'),
});
const CalendarMessageResponseEnvelope = z.looseObject({
	message: z.string().nullish(),
});
const AvailableMeetingSlotV2 = z.looseObject({
	startTime: z.string().nullish(),
	endTime: z.string().nullish(),
	startTimeMs: number.nullish(),
	endTimeMs: number.nullish(),
});
const AvailableMeetingsResponseV2 = z.looseObject({
	total: number.nullish(),
	slots: z.array(AvailableMeetingSlotV2).nullish(),
});
const AvailableMeetingsResponseEnvelope = z.looseObject({
	data: AvailableMeetingsResponseV2.nullish(),
});
const ShowingListingV2 = z.looseObject({
	listingId: number.nullish(),
	external: z.boolean().nullish(),
	address: z.string().nullish(),
	streetAddress: z.string().nullish(),
	mlsOrgId: number.nullish(),
	price: number.nullish(),
	beds: number.nullish(),
	baths: number.nullish(),
	sqft: number.nullish(),
	listingUrl: z.string().nullish(),
	picture: z.string().nullish(),
	sold: z.boolean().nullish(),
});
const ShowingPersonV2 = z.looseObject({
	id: number.nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
});
const ShowingV2 = z.looseObject({
	id: number.nullish(),
	leadId: number.nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	startAt: z.string().nullish(),
	endAt: z.string().nullish(),
	note: z.string().nullish(),
	source: z.string().nullish(),
	externalId: number.nullish(),
	privateLead: z.boolean().nullish(),
	listing: ShowingListingV2.nullish(),
	buyerAgent: ShowingPersonV2.nullish(),
	listingAgent: ShowingPersonV2.nullish(),
	lead: ShowingPersonV2.nullish(),
});
const ShowingListResponseV2 = z.looseObject({
	showings: z.array(ShowingV2).nullish(),
	page: number.nullish(),
	pageSize: number.nullish(),
	total: number.nullish(),
	hasMore: z.boolean().nullish(),
});
const ShowingListResponseEnvelope = z.looseObject({
	data: ShowingListResponseV2.nullish(),
});
const ShowingItemResponseEnvelope = z.looseObject({
	data: ShowingV2.nullish(),
});
const showingListingRefInput = z.strictObject({
	listingId: id.optional().describe('Lofty listing id.'),
	mlsOrgId: id
		.optional()
		.describe('MLS organisation id, paired with mlsListingId.'),
	mlsListingId: id
		.optional()
		.describe('MLS listing number, paired with mlsOrgId.'),
	address: z.string().optional().describe('Full street address.'),
});
const showingCreateRequestV2Input = z.strictObject({
	leadId: id.describe('Lead the showing is for.'),
	listing: showingListingRefInput.describe(
		'Which property the showing is for.',
	),
	startAt: z.string().describe('Showing start, ISO 8601 with offset.'),
	endAt: z.string().describe('Showing end, ISO 8601 with offset.'),
	status: z
		.enum([
			'requested',
			'scheduled',
			'in_progress',
			'completed',
			'denied',
			'expired',
			'cancelled',
		])
		.optional()
		.describe(
			'Initial status. Defaults to scheduled. completed allows a past time range.',
		),
	note: z
		.string()
		.optional()
		.describe('Free-text note shown with the showing.'),
	externalId: id.optional().describe("The partner's own id for this showing."),
	timeZone: z
		.string()
		.optional()
		.describe(
			"IANA timezone of the listing's location, used when the listing has no showing settings yet.",
		),
});
const ShowingCreateResultV2 = z.looseObject({
	id: number.nullish(),
	created: z.boolean().nullish(),
});
const ShowingCreateResponseEnvelope = z.looseObject({
	data: ShowingCreateResultV2.nullish(),
});
const showingUpdateRequestV2Input = z.strictObject({
	startAt: z.string().optional().describe('New start, ISO 8601 with offset.'),
	endAt: z.string().optional().describe('New end, ISO 8601 with offset.'),
	status: z
		.enum([
			'requested',
			'scheduled',
			'in_progress',
			'completed',
			'denied',
			'expired',
			'cancelled',
		])
		.optional()
		.describe('New status.'),
	note: z.string().optional().describe('Replaces the note.'),
});
const ShowingFeedbackV2 = z.looseObject({
	id: number.nullish(),
	showingId: number.nullish(),
	authorType: z.string().nullish(),
	authorName: z.string().nullish(),
	content: z.string().nullish(),
	payload: map.nullish(),
	source: z.string().nullish(),
	externalId: number.nullish(),
	createdAt: z.string().nullish(),
});
const ShowingFeedbackListResponseEnvelope = z.looseObject({
	data: z.array(ShowingFeedbackV2).nullish(),
});
const showingFeedbackRequestV2Input = z.strictObject({
	authorType: z
		.enum(['buyer_agent', 'lead', 'listing_agent', 'partner'])
		.optional()
		.describe('Who gave the feedback.'),
	authorName: z
		.string()
		.optional()
		.describe(
			'Display name of the author. Do not send an email address or phone number.',
		),
	content: z.string().optional().describe('Feedback text.'),
	payload: map.optional().describe('Structured feedback exactly as submitted.'),
	externalId: id.optional().describe("The partner's own id for this feedback."),
});
const ShowingFeedbackItemResponseEnvelope = z.looseObject({
	data: ShowingFeedbackV2.nullish(),
});
const smsRequestInput = z.strictObject({
	phoneNumber: z.string().optional().describe('Recipient phone number'),
	phoneCode: z.string().optional().describe('Recipient phone code'),
	content: z.string().describe('SMS content'),
	leadId: id.describe(
		'Lead ID. When phoneNumber and phoneCode are not provided or no matching phone is found for the lead, the system will use the primary phone number of this lead.',
	),
});
const SmsResponse = z.looseObject({
	messageId: number.nullish(),
	phoneNumber: z.string().nullish(),
	phoneCode: z.string().nullish(),
});
const emailSendRequestInput = z.strictObject({
	subject: z.string().describe('Email subject'),
	content: z.string().describe('Email content'),
	leadId: id.describe(
		'Lead ID. When toEmail is not provided or no matching email is found for the lead, the system will use the primary email address of this lead.',
	),
	toEmail: z.string().optional().describe('Recipient email address.'),
});
const EmailSendResponse = z.looseObject({
	messageId: number.nullish(),
	toEmail: z.string().nullish(),
	subject: z.string().nullish(),
});
const sendTaskReminderPushRequestInput = z.strictObject({
	taskId: id.describe('Task ID or Appointment ID'),
	type: z
		.enum(['TASK', 'APPOINTMENT'])
		.describe('Task type. APPOINTMENT or TASK.'),
});
const sendSmsToAgentRequestInput = z.strictObject({
	content: z
		.string()
		.describe("SMS content to send to the agent's phone number"),
	agentId: id
		.optional()
		.describe(
			"User ID of the teammate to notify. Must belong to the caller's own team.",
		),
});
const sendEmailToAgentRequestInput = z.strictObject({
	subject: z.string().describe('Email subject'),
	content: z.string().describe('Email body content (HTML supported)'),
	agentId: id
		.optional()
		.describe(
			"User ID of the teammate to notify. Must belong to the caller's own team.",
		),
});
const opportunityNotificationRequestInput = z.strictObject({
	leadId: id.describe("Lead ID. Must belong to the caller's team."),
	description: z
		.string()
		.optional()
		.describe(
			'Free-text description shown in the notification body. description and link form a combo; both must be non-empty for the details block to render.',
		),
	link: z
		.string()
		.optional()
		.describe('Companion URL to description (see description field).'),
	message: z
		.string()
		.optional()
		.describe(
			'Optional free-text message. Rendered only for notificationType values that carry a leave-message context (e.g. 65); ignored by all other types.',
		),
	notificationType: z
		.literal([
			9, 10, 11, 27, 46, 47, 48, 50, 52, 65, 66, 89, 136, 137, 138, 139, 140,
			141, 162, 164, 165, 166, 167, 168,
		])
		.describe('Opportunity trigger type.'),
});
const SendOpportunityNotificationResponseStatus = z.looseObject({
	code: number.nullish(),
	msg: z.string().nullish(),
});
const SendOpportunityNotificationResponse = z.looseObject({
	status: SendOpportunityNotificationResponseStatus.nullish(),
	data: z.boolean().nullish(),
});
const CommunicationResponse = z.looseObject({
	id: number.nullish(),
	leadId: number.nullish(),
	agentId: number.nullish(),
	direction: z.string().nullish(),
	callOutcome: z.string().nullish(),
	callDuration: z.string().nullish(),
	status: z.string().nullish(),
	communicationTime: z.string().nullish(),
	communicationType: z.string().nullish(),
	eventType: z.string().nullish(),
	fromPond: z.boolean().nullish(),
});
const CommunicationCursorPage = z.looseObject({
	data: z.array(CommunicationResponse).nullish(),
	nextCursor: z.string().nullish(),
	hasMore: z.boolean().nullish(),
	limit: number.nullish(),
	totalCount: number.nullish(),
});
const TextResponse = z.looseObject({
	id: number.nullish(),
	leadId: number.nullish(),
	direction: z.string().nullish(),
	agentId: number.nullish(),
	textOutcome: z.string().nullish(),
	textTime: z.string().nullish(),
	textType: z.string().nullish(),
	textContent: z.string().nullish(),
});
const EmailResponse = z.looseObject({
	id: number.nullish(),
	leadId: number.nullish(),
	direction: z.string().nullish(),
	agentId: number.nullish(),
	eventType: z.string().nullish(),
	emailEventTime: z.string().nullish(),
	emailType: z.string().nullish(),
	emailSubject: z.string().nullish(),
	fromPond: z.boolean().nullish(),
});
const CallResponse = z.looseObject({
	id: number.nullish(),
	dialerCallRecordId: number.nullish(),
	userId: number.nullish(),
	userPhoneNumber: z.string().nullish(),
	leadId: number.nullish(),
	leadPhoneNumber: z.string().nullish(),
	direction: z.string().nullish(),
	status: z.string().nullish(),
	startTime: z.string().nullish(),
	endTime: z.string().nullish(),
	duration: number.nullish(),
	callingOutcome: z.string().nullish(),
	rateScore: number.nullish(),
	recordingSwitch: z.boolean().nullish(),
	showUserNumber: z.string().nullish(),
	createTime: z.string().nullish(),
	updateTime: z.string().nullish(),
	note: z.string().nullish(),
	isMachineAnswered: z.boolean().nullish(),
	price: number.nullish(),
	agentId: number.nullish(),
	elapsedTime: z.string().nullish(),
	recordingUrl: z.string().nullish(),
});
const CommunicationTextListResponse = z.looseObject({
	texts: z.array(TextResponse).nullish(),
});
const CommunicationEmailListResponse = z.looseObject({
	emails: z.array(EmailResponse).nullish(),
});
const CallHistory = z.looseObject({
	id: number.nullish(),
	agentId: number.nullish(),
	leadId: number.nullish(),
	createTime: z.string().nullish(),
	direction: z.string().nullish(),
	leadPhoneNumber: z.string().nullish(),
});
const CommunicationCallV2ListResponse = z.looseObject({
	calls: z.array(CallHistory).nullish(),
});
const CallListResponseV1 = z.looseObject({
	get_metadata: MetaData.nullish(),
	calls: z.array(CallResponse).nullish(),
});
const CallDetailResponse = z.looseObject({ calls: CallResponse.nullish() });
const CallRecordingUrl = z.looseObject({
	id: number.nullish(),
	url: z.string().nullish(),
});
const CallUrlResponse = z.looseObject({ calls: CallRecordingUrl.nullish() });
const LogTypeResponse = z.looseObject({
	id: number.nullish(),
	leadId: number.nullish(),
	leadPhoneNumber: z.string().nullish(),
	callingOutcome: z.string().nullish(),
	content: z.string().nullish(),
	createTime: z.string().nullish(),
	outboundOrInbound: z.string().nullish(),
	isPin: z.boolean().nullish(),
	agentId: number.nullish(),
	emailSubject: z.string().nullish(),
	toEmail: z.string().nullish(),
	fromEmail: z.string().nullish(),
});
const LogTypeListResponse = z.looseObject({
	logType: z.array(LogTypeResponse).nullish(),
});
const LogTypeSingleResponse = z.looseObject({
	logType: LogTypeResponse.nullish(),
});
const logTypeRequestInput = z.strictObject({
	leadId: id.describe(
		'ID of the lead to attach this log to. Must be accessible to the caller.',
	),
	logType: z
		.enum(['logCall', 'logEmail', 'logText'])
		.describe('Channel of the manual log entry.'),
	leadPhoneNumber: z
		.string()
		.max(20)
		.optional()
		.describe('Phone number that was called.'),
	callingOutcome: z
		.enum([
			'Talked',
			'VoiceMessage',
			'NoAnswer',
			'BadNumber',
			'DNCNumber',
			'DNCContact',
		])
		.optional()
		.describe('Outcome of the call.'),
	content: z
		.string()
		.max(5000)
		.describe(
			'Free-text body of the log entry: call notes, email body, or SMS content.',
		),
	outboundOrInbound: z
		.enum(['outbound', 'inbound'])
		.optional()
		.describe("Direction of the communication from the agent's point of view."),
	isPin: z
		.boolean()
		.optional()
		.describe("Whether to pin this entry to the top of the lead's timeline."),
	emailSubject: z.string().optional().describe('Email subject.'),
	toEmail: z.string().optional().describe('Recipient email address.'),
	fromEmail: z.string().optional().describe('Sender email address.'),
});
const CustomFieldRequest = z.looseObject({
	id: number.nullish(),
	value: z.string().nullish(),
});
const TransactionV2Item = z.looseObject({
	created: number.nullish(),
	updated: number.nullish(),
	transactionId: number.nullish(),
	leadId: number.nullish(),
	propertyId: number.nullish(),
	transactionName: z.string().nullish(),
	leadName: z.string().nullish(),
	agentName: z.string().nullish(),
	assignedAgent: number.nullish(),
	transactionType: z.string().nullish(),
	transactionStatus: z.string().nullish(),
	homePrice: number.nullish(),
	expectedCloseDate: number.nullish(),
	closeDate: number.nullish(),
	commissionRate: number.nullish(),
	gci: number.nullish(),
	teamRevenue: number.nullish(),
	agentRevenue: number.nullish(),
	appointmentDate: number.nullish(),
	agreementSignedDate: number.nullish(),
	offerDate: number.nullish(),
	contractDate: number.nullish(),
	appraisalDate: number.nullish(),
	homeInspectionDate: number.nullish(),
	escrowDate: number.nullish(),
	expiration: number.nullish(),
	customFields: z.array(CustomFieldRequest).nullish(),
});
const TransactionV2PageResponse = z.looseObject({
	pageNum: number.nullish(),
	pageSize: number.nullish(),
	totalCount: number.nullish(),
	pageData: z.array(TransactionV2Item).nullish(),
});
const PipelineStageV2Item = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	default: z.boolean().nullish(),
});
const PipelineV2Item = z.looseObject({
	transactionType: z.string().nullish(),
	stages: z.array(PipelineStageV2Item).nullish(),
});
const TransactionPipelinesV2Response = z.looseObject({
	pipelines: z.array(PipelineV2Item).nullish(),
});
const Commission = z.looseObject({
	id: number.nullish(),
	splitPayType: z.string().nullish(),
	splitPayTo: number.nullish(),
	splitPayToName: z.string().nullish(),
	payType: z.string().nullish(),
	payTo: number.nullish(),
	payToName: z.string().nullish(),
	value: number.nullish(),
	calculateType: z.string().nullish(),
	desc: z.string().nullish(),
});
const Commissions = z.looseObject({
	preSplit: z.array(Commission).nullish(),
	split: z.array(Commission).nullish(),
	postSplit: z.array(Commission).nullish(),
});
const LeadTransaction = z.looseObject({
	created: number.nullish(),
	updated: number.nullish(),
	transactionId: number.nullish(),
	transactionName: z.string().nullish(),
	leadName: z.string().nullish(),
	assignedAgent: number.nullish(),
	transactionType: z.string().nullish(),
	homePrice: number.nullish(),
	transactionStatus: z.string().nullish(),
	expectedCloseDate: number.nullish(),
	closeDate: number.nullish(),
	commissionRate: number.nullish(),
	gci: number.nullish(),
	teamRevenue: number.nullish(),
	agentRevenue: number.nullish(),
	appointmentDate: number.nullish(),
	agreementSignedDate: number.nullish(),
	offerDate: number.nullish(),
	contractDate: number.nullish(),
	appraisalDate: number.nullish(),
	homeInspectionDate: number.nullish(),
	escrowDate: number.nullish(),
	expiration: number.nullish(),
	customFields: z.array(CustomFieldRequest).nullish(),
	commissions: Commissions.nullish(),
});
const LeadTransactionPropertyAddress = z.looseObject({
	transactionId: number.nullish(),
	unit: z.string().nullish(),
	label: z.string().nullish(),
	state: z.string().nullish(),
	city: z.string().nullish(),
	zipCode: z.string().nullish(),
	streetAddress: z.string().nullish(),
	county: z.string().nullish(),
});
const leadTransactionPropertyAddressInput = z.strictObject({
	transactionId: id.describe(
		'Transaction ID whose property address is being queried or updated.',
	),
	unit: z.string().optional().describe('Unit / apartment number.'),
	label: z
		.string()
		.optional()
		.describe(
			"Free-form label for the address (e.g. 'Investment', 'Primary Residence').",
		),
	state: z.string().optional().describe('State or province code.'),
	city: z.string().optional().describe('City.'),
	zipCode: z.string().optional().describe('Postal / ZIP code.'),
	streetAddress: z.string().optional().describe('Street address.'),
	county: z.string().optional().describe('County.'),
});
const TransactionCallbackResponse = z.looseObject({
	code: number.nullish(),
	message: z.string().nullish(),
});
const CustomFieldResponse = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	params: z.string().nullish(),
});
const transactionCustomFieldRequestInput = z.strictObject({
	attributeName: z.string().describe('Display name for the new field.'),
	attributeType: z
		.enum([
			'text',
			'number',
			'date',
			'percentage',
			'currency',
			'single_select',
			'multi_select',
		])
		.describe('Field data type.'),
	params: z
		.string()
		.optional()
		.describe(
			'Option list, required for single_select and multi_select and ignored otherwise.',
		),
	formIds: z
		.array(id)
		.optional()
		.describe(
			'Field groups to place the new field in, from GET /v1.0/transaction/forms. A field in no group is invisible - it will not appear on the transaction detail page, as a list column, or in filters.',
		),
});
const TransactionFormResponse = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	type: number.nullish(),
});
const ListingMetaData = z.looseObject({
	collection: z.string().nullish(),
	limit: number.nullish(),
	total: number.nullish(),
	activeTotal: number.nullish(),
	soldTotal: number.nullish(),
	nextPageKey: z.string().nullish(),
	soldNextPageKey: z.string().nullish(),
});
const ListingSearchResponse = z.looseObject({
	listIng: map.nullish(),
	soldListing: map.nullish(),
	get_listingMetadata: ListingMetaData.nullish(),
});
const GeoPoint = z.looseObject({
	lat: number.nullish(),
	lng: number.nullish(),
});
const MapCircle = z.looseObject({
	center: GeoPoint.nullish(),
	radius: number.nullish(),
	unit: z.string().nullish(),
});
const SavedSearchLocations = z.looseObject({
	cities: z.array(z.string()).nullish(),
	zipCodes: z.array(z.string()).nullish(),
	excludedZipCodes: z.array(z.string()).nullish(),
	counties: z.array(z.string()).nullish(),
	neighborhoods: z.array(z.string()).nullish(),
	subdivisions: z.array(z.string()).nullish(),
	communities: z.array(z.string()).nullish(),
	areas: z.array(z.string()).nullish(),
	schoolDistricts: z.array(z.string()).nullish(),
	schools: z.array(z.string()).nullish(),
	streetNames: z.array(z.string()).nullish(),
	states: z.array(z.string()).nullish(),
	mapPath: z.array(GeoPoint).nullish(),
	mapCircles: z.array(MapCircle).nullish(),
	elementarySchools: z.array(z.string()).nullish(),
	middleSchools: z.array(z.string()).nullish(),
	highSchools: z.array(z.string()).nullish(),
});
const SavedSearchCriteria = z.looseObject({
	locations: SavedSearchLocations.nullish(),
	priceMin: number.nullish(),
	priceMax: number.nullish(),
	soldPriceMin: number.nullish(),
	soldPriceMax: number.nullish(),
	bedsMin: number.nullish(),
	bedsMax: number.nullish(),
	bathsMin: number.nullish(),
	bathsMax: number.nullish(),
	sqftMin: number.nullish(),
	sqftMax: number.nullish(),
	lotSizeMin: number.nullish(),
	lotSizeMax: number.nullish(),
	yearBuiltMin: number.nullish(),
	yearBuiltMax: number.nullish(),
	daysOnSite: number.nullish(),
	daysSold: number.nullish(),
	listingType: z.string().nullish(),
	propertyTypes: z.array(z.string()).nullish(),
	propertySubTypes: z.array(z.string()).nullish(),
	listingStatuses: z.array(z.string()).nullish(),
	purchaseTypes: z.array(z.string()).nullish(),
	keywords: z.array(z.string()).nullish(),
	includeOpenHouse: z.boolean().nullish(),
});
const SavedSearch = z.looseObject({
	id: number.nullish(),
	leadId: number.nullish(),
	name: z.string().nullish(),
	source: z.string().nullish(),
	saleType: z.string().nullish(),
	status: z.string().nullish(),
	alertFrequency: z.string().nullish(),
	schedule: map.nullish(),
	lastSentAt: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	criteria: SavedSearchCriteria.nullish(),
	unmappedCriteria: z.array(z.string()).nullish(),
	hasUnmappedCriteria: z.boolean().nullish(),
	category: z.string().nullish(),
	frequencyBeforePause: z.string().nullish(),
	recipientEmails: z.array(z.string()).nullish(),
	emailSubject: z.string().nullish(),
	sendCopyToAgent: z.boolean().nullish(),
});
const SavedSearchListResponse = z.looseObject({
	savedSearches: z.array(SavedSearch).nullish(),
});
const geoPointInput = z.strictObject({
	lat: z.number().min(-90).max(90).optional().describe('Latitude, -90 to 90'),
	lng: z
		.number()
		.min(-180)
		.max(180)
		.optional()
		.describe('Longitude, -180 to 180'),
});
const mapCircleInput = z.strictObject({
	center: geoPointInput.optional().describe('Centre of the search circle'),
	radius: z.number().optional().describe('Radius, in the unit given by unit.'),
	unit: z
		.enum(['miles', 'kilometers'])
		.optional()
		.describe(
			'Unit the radius is expressed in: miles or kilometers, in any letter case and stored lower case.',
		),
});
const savedSearchLocationsInput = z.strictObject({
	cities: z.array(z.string()).optional().describe('Cities'),
	zipCodes: z.array(z.string()).optional().describe('Zip codes'),
	excludedZipCodes: z
		.array(z.string())
		.optional()
		.describe('Zip codes explicitly excluded from the search'),
	counties: z.array(z.string()).optional().describe('Counties'),
	neighborhoods: z
		.array(z.string())
		.optional()
		.describe('Neighborhoods, merging MLS-sourced and Lofty-maintained ones'),
	subdivisions: z.array(z.string()).optional().describe('Subdivisions'),
	communities: z.array(z.string()).optional().describe('Communities'),
	areas: z.array(z.string()).optional().describe('MLS areas'),
	schoolDistricts: z.array(z.string()).optional().describe('School districts'),
	schools: z
		.array(z.string())
		.optional()
		.describe('Named schools (elementary, middle and high combined).'),
	streetNames: z.array(z.string()).optional().describe('Street names'),
	states: z.array(z.string()).optional().describe('States'),
	mapPath: z
		.array(geoPointInput)
		.optional()
		.describe(
			'Vertices of a map-drawn search polygon; empty when the search is not map-drawn.',
		),
	mapCircles: z
		.array(mapCircleInput)
		.optional()
		.describe(
			'Circles of a radius-based search; empty when the search is not radius-based.',
		),
	elementarySchools: z
		.array(z.string())
		.optional()
		.describe('Elementary schools'),
	middleSchools: z.array(z.string()).optional().describe('Middle schools'),
	highSchools: z.array(z.string()).optional().describe('High schools'),
});
const savedSearchCriteriaInput = z.strictObject({
	locations: savedSearchLocationsInput
		.optional()
		.describe(
			'Where the search looks. When writing: optional - omit it or send an empty object for a search without a location filter.',
		),
	priceMin: id.nullable().optional().describe('Minimum list price.'),
	priceMax: id.nullable().optional().describe('Maximum list price.'),
	soldPriceMin: id.nullable().optional().describe('Minimum sold price.'),
	soldPriceMax: id.nullable().optional().describe('Maximum sold price.'),
	bedsMin: z.number().int().nullable().optional().describe('Minimum bedrooms'),
	bedsMax: z.number().int().nullable().optional().describe('Maximum bedrooms'),
	bathsMin: z.number().nullable().optional().describe('Minimum bathrooms'),
	bathsMax: z.number().nullable().optional().describe('Maximum bathrooms'),
	sqftMin: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Minimum living area in square feet'),
	sqftMax: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Maximum living area in square feet'),
	lotSizeMin: z
		.number()
		.nullable()
		.optional()
		.describe('Minimum lot size in square feet (one acre is 43560)'),
	lotSizeMax: z
		.number()
		.nullable()
		.optional()
		.describe('Maximum lot size in square feet (one acre is 43560)'),
	yearBuiltMin: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Earliest year built'),
	yearBuiltMax: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Latest year built'),
	daysOnSite: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Only listings added within this many days.'),
	daysSold: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Only listings sold within this many days.'),
	listingType: z
		.string()
		.nullable()
		.optional()
		.describe('Listing type filter as stored by the source site.'),
	propertyTypes: z.array(z.string()).optional().describe('Property types.'),
	propertySubTypes: z
		.array(z.string())
		.optional()
		.describe('Property sub types.'),
	listingStatuses: z.array(z.string()).optional().describe('Listing statuses.'),
	purchaseTypes: z
		.array(z.enum(['FOR_SALE', 'FOR_RENT']))
		.optional()
		.describe('Whether the search targets for-sale or for-rent listings.'),
	keywords: z.array(z.string()).optional().describe('Free-text keywords'),
	includeOpenHouse: z
		.boolean()
		.nullable()
		.optional()
		.describe('When true, only listings with an open house are matched.'),
});
const savedSearchWriteRequestInput = z.strictObject({
	category: z
		.enum(['PROPERTY_ALERT', 'MARKET_SNAPSHOT'])
		.optional()
		.describe('Which emails the search sends.'),
	name: z
		.string()
		.max(255)
		.optional()
		.describe('Name given to the search, up to 255 characters.'),
	alertFrequency: z
		.enum(['INSTANTLY', 'DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY', 'NEVER'])
		.optional()
		.describe(
			'Delivery cadence: INSTANTLY, DAILY, WEEKLY, BIWEEKLY, MONTHLY, or NEVER to keep the search paused. Setting NEVER on update works like the pause endpoint and keeps the schedule, so resume can switch it back on.',
		),
	schedule: z
		.strictObject({
			SUN: z.enum(['AM', 'PM']).optional(),
			MON: z.enum(['AM', 'PM']).optional(),
			TUE: z.enum(['AM', 'PM']).optional(),
			WED: z.enum(['AM', 'PM']).optional(),
			THU: z.enum(['AM', 'PM']).optional(),
			FRI: z.enum(['AM', 'PM']).optional(),
			SAT: z.enum(['AM', 'PM']).optional(),
		})
		.optional()
		.describe(
			"Delivery slots keyed by weekday (SUN to SAT), AM or PM, in the team owner's time zone. When omitted on an update that changes alertFrequency, the slots follow the new cadence: NEVER keeps them for a later resume, INSTANTLY clears them, DAILY keeps the days (Monday and Thursday morning if there were none), and WEEKLY, BIWEEKLY and MONTHLY keep the earliest day of the week (Monday morning if there were none).",
		),
	criteria: savedSearchCriteriaInput
		.optional()
		.describe(
			'Filters of a saved search. Shared by reads and writes; rules marked "When writing" apply to create and update only. On update, sending criteria replaces every writable filter at once.',
		),
	recipientEmails: z
		.array(z.string())
		.optional()
		.describe(
			"Email addresses of the lead (or the lead's family members) who receive the alerts.",
		),
	emailSubject: z
		.string()
		.max(255)
		.optional()
		.describe(
			'Subject line of the alert emails, up to 255 characters; blank uses the default subject',
		),
	sendCopyToAgent: z
		.boolean()
		.optional()
		.describe('Whether the assigned agent gets a copy of every alert email.'),
	sendFirstEmailNow: z
		.boolean()
		.optional()
		.describe(
			'Send the first alert email right away instead of waiting for the schedule.',
		),
});
const SavedSearchResponse = z.looseObject({
	savedSearch: SavedSearch.nullish(),
});
const SavedSearchDeleteResponse = z.looseObject({
	savedSearchId: number.nullish(),
});
const savedSearchPauseRequestInput = z.strictObject({
	categories: z
		.array(z.enum(['PROPERTY_ALERT', 'MARKET_SNAPSHOT']))
		.optional()
		.describe('Pause every saved search of the lead of the given kinds.'),
	savedSearchIds: z
		.array(id)
		.optional()
		.describe(
			'Pause the listed saved searches of the lead, whatever their kind.',
		),
});
const SavedSearchStatusChange = z.looseObject({
	id: number.nullish(),
	category: z.string().nullish(),
	result: z.string().nullish(),
	previousAlertFrequency: z.string().nullish(),
	alertFrequency: z.string().nullish(),
	status: z.string().nullish(),
	message: z.string().nullish(),
});
const SavedSearchStatusChangesResponse = z.looseObject({
	results: z.array(SavedSearchStatusChange).nullish(),
});
const savedSearchResumeRequestInput = z.strictObject({
	savedSearchIds: z
		.array(id)
		.describe('The saved searches of the lead to switch back on.'),
});
const LocationRule = z.looseObject({
	locationMatchType: number.nullish(),
	state: z.string().nullish(),
	county: z.string().nullish(),
	city: z.string().nullish(),
	zipcode: z.string().nullish(),
	streetAddress: z.string().nullish(),
});
const ActiveHours = z.looseObject({
	activeDays: z.array(number).nullish(),
	hoursStart: number.nullish(),
	hoursEnd: number.nullish(),
});
const RoutingStrategy = z.looseObject({
	strategyType: number.nullish(),
	groupId: number.nullish(),
	groupName: z.string().nullish(),
	touchMinutes: number.nullish(),
	memberWeights: z
		.looseObject({
			memberId: number.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			weight: number.nullish(),
		})
		.nullish(),
});
const RoutingRule = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	locationRule: LocationRule.nullish(),
	sourceName: z.string().nullish(),
	sourceMatchType: number.nullish(),
	tagNames: z.array(z.string()).nullish(),
	tagMatchType: number.nullish(),
	groupNames: z.array(z.string()).nullish(),
	groupMatchType: number.nullish(),
	phone: z.string().nullish(),
	priceMin: number.nullish(),
	priceMax: number.nullish(),
	leadType: z.string().nullish(),
	leadTypeFilters: z.string().nullish(),
	activeHours: ActiveHours.nullish(),
	routingStrategy: RoutingStrategy.nullish(),
	ruleSwitch: z.boolean().nullish(),
	updateTime: number.nullish(),
});
const activeHoursInput = z.strictObject({
	activeDays: z
		.array(z.number().int())
		.optional()
		.describe('Active day list, between 1 and 7'),
	hoursStart: z
		.number()
		.int()
		.optional()
		.describe('Active hours start, between 0 and 23'),
	hoursEnd: z
		.number()
		.int()
		.optional()
		.describe('Active hours end, between 0 and 23'),
});
const routingStrategyInput = z.strictObject({
	strategyType: z.number().int().optional().describe('Strategy type'),
	groupId: id.optional().describe('Only lead pond are affected'),
	groupName: z
		.string()
		.optional()
		.describe("Edit method don't need this params"),
	touchMinutes: z
		.number()
		.int()
		.optional()
		.describe('Only next up and blast alert are affected'),
	memberWeights: z
		.strictObject({
			memberId: id.optional().describe('Member id'),
			firstName: z
				.string()
				.optional()
				.describe("Member first name, edit don't need this param"),
			lastName: z
				.string()
				.optional()
				.describe("Member last name, edit don't need this param"),
			weight: z.number().int().optional().describe('Member weight'),
		})
		.optional()
		.describe('Except for the lead pond type'),
});
const routingRuleRequestInput = z.strictObject({
	id: id.optional().describe('Rule id'),
	activeHours: activeHoursInput.optional().describe('Active hours setting'),
	routingStrategy: routingStrategyInput
		.optional()
		.describe('Active hours setting'),
});
const SupplementRoutingRule = z.looseObject({
	roleId: number.nullish(),
	businessType: number.nullish(),
	strategyType: number.nullish(),
	touchMinutes: number.nullish(),
	assigneeAgentName: z.string().nullish(),
	assigneeAgentId: number.nullish(),
	assigneeGroupName: z.string().nullish(),
	assigneeGroupId: number.nullish(),
	updateTime: number.nullish(),
});
const supplementRoutingRuleRequestInput = z.strictObject({
	roleId: id
		.optional()
		.describe('Role id, This parameter is required when type == 4'),
	strategyType: z.number().int().optional().describe('Strategy type'),
	touchMinutes: z
		.number()
		.int()
		.optional()
		.describe('Only next up and blast alert are affected'),
	assigneeAgentId: id.optional().describe('Only default assignee are affected'),
	assigneeGroupId: id
		.optional()
		.describe(
			'Only default assignee and routing type is AGENT_LEAD are affected',
		),
});
const AssignRole = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
});
const AssignMember = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	type: number.nullish(),
});
const createMassActionRequestInput = z.strictObject({
	type: z
		.enum(['sms', 'email', 'tag', 'pipeline'])
		.describe('Which bulk operation to run.'),
	leadIds: z.array(id).describe('The leads to target.'),
	params: z
		.record(z.string(), map)
		.describe(
			'Action-specific payload. - tag: tagsAdd and/or tagsRemove (string arrays; at least one non-empty).',
		),
});
const MassActionResponse = z.looseObject({
	planId: number.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
});
const SalesAgentResponseV2 = z.looseObject({
	id: number.nullish(),
	assistantName: z.string().nullish(),
	assistantHeadUrl: z.string().nullish(),
	virtualNumber: z.string().nullish(),
	virtualNumberCountry: z.string().nullish(),
	status: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	ownerUserId: number.nullish(),
	ownerName: z.string().nullish(),
	salesAgentType: z.string().nullish(),
	salesAgentIdentity: z.string().nullish(),
	planType: z.string().nullish(),
	websiteChannel: z.boolean().nullish(),
	textChannel: z.boolean().nullish(),
	emailChannel: z.boolean().nullish(),
	callChannel: z.boolean().nullish(),
});
const SalesAgentListResponseV2 = z.looseObject({
	salesAgents: z.array(SalesAgentResponseV2).nullish(),
});
const SalesAgentQuotaResponseV2 = z.looseObject({
	totalQuota: number.nullish(),
	usedQuota: number.nullish(),
	remainingQuota: number.nullish(),
	salesAgentType: z.string().nullish(),
	ownerUserId: number.nullish(),
	ownerName: z.string().nullish(),
	assistantName: z.string().nullish(),
});
const SalesAgentQuotaListResponseV2 = z.looseObject({
	quotas: z.array(SalesAgentQuotaResponseV2).nullish(),
});
const LeadSalesAgentResponseV2 = z.looseObject({
	workingStatus: z.string().nullish(),
	workingStartedAt: z.string().nullish(),
	id: number.nullish(),
	ownerUserId: number.nullish(),
	ownerName: z.string().nullish(),
	salesAgentType: z.string().nullish(),
	assistantName: z.string().nullish(),
	assistantHeadUrl: z.string().nullish(),
	virtualNumber: z.string().nullish(),
	virtualNumberCountry: z.string().nullish(),
	planType: z.string().nullish(),
	status: z.string().nullish(),
	hasQuotaSeat: z.boolean().nullish(),
});
const WorkingLeadV2 = z.looseObject({
	leadId: number.nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	workingStartedAt: z.string().nullish(),
	salesAgentType: z.string().nullish(),
	ownerUserId: number.nullish(),
	ownerName: z.string().nullish(),
	assistantName: z.string().nullish(),
});
const PaginationMetadata = z.looseObject({
	total: number.nullish(),
	count: number.nullish(),
	offset: number.nullish(),
	limit: number.nullish(),
});
const WorkingLeadListResponseV2 = z.looseObject({
	workingLeads: z.array(WorkingLeadV2).nullish(),
	metadata: PaginationMetadata.nullish(),
});
const assignWorkingLeadsRequestV2Input = z.strictObject({
	leadIds: z.array(id).describe('Leads to assign, 1 to 100'),
	salesAgent: z
		.enum(['personal', 'team'])
		.optional()
		.describe(
			"Optional: which of the caller's Sales Agents works every lead. Omit to pick by lead ownership (a team lead goes to the team Sales Agent, a personal lead to the personal one).",
		),
});
const AssignWorkingLeadsResultV2SucceededLead = z.looseObject({
	leadId: number.nullish(),
	alreadyWorking: z.boolean().nullish(),
	salesAgentType: z.string().nullish(),
	ownerUserId: number.nullish(),
	ownerName: z.string().nullish(),
	assistantName: z.string().nullish(),
});
const AssignWorkingLeadsResultV2FailedLead = z.looseObject({
	leadId: number.nullish(),
	reason: z.string().nullish(),
	message: z.string().nullish(),
});
const AssignWorkingLeadsResultV2RemainingQuota = z.looseObject({
	salesAgentType: z.string().nullish(),
	ownerUserId: number.nullish(),
	ownerName: z.string().nullish(),
	assistantName: z.string().nullish(),
	remainingQuota: number.nullish(),
});
const AssignWorkingLeadsResultV2 = z.looseObject({
	succeededLeads: z.array(AssignWorkingLeadsResultV2SucceededLead).nullish(),
	failedLeads: z.array(AssignWorkingLeadsResultV2FailedLead).nullish(),
	remainingQuota: z.array(AssignWorkingLeadsResultV2RemainingQuota).nullish(),
});
const StopWorkingLeadResultV2 = z.looseObject({
	success: z.boolean().nullish(),
});
const generatePrepareInsightRequestInput = z.strictObject({
	leadId: id.describe('Lead ID'),
	appointmentId: id.describe('Appointment ID'),
});
const createLeadAnalysisRequestInput = z.strictObject({
	leadIds: z
		.array(id)
		.describe('Lead IDs to analyze (required, cannot be empty)'),
});
const Status = z.looseObject({
	code: number.nullish(),
	msg: z.string().nullish(),
});
const Keyword = z.looseObject({
	content: z.string().nullish(),
	type: z.string().nullish(),
	params: z.array(map).nullish(),
});
const RecordingSummary = z.looseObject({
	id: number.nullish(),
	recordingId: number.nullish(),
	status: number.nullish(),
	userId: number.nullish(),
	text: z.string().nullish(),
	summary: z.string().nullish(),
	keywords: z.array(Keyword).nullish(),
	score: number.nullish(),
	comment: z.string().nullish(),
});
const CallSummaryResponse = z.looseObject({
	status: Status.nullish(),
	data: RecordingSummary.nullish(),
});
const generateCallSummaryRequestInput = z.strictObject({
	callRecordId: id.describe('Call record ID'),
	leadId: id.describe('Lead ID'),
});
const generateCallScriptRequestInput = z.strictObject({
	leadId: id.describe('Lead ID'),
	taskId: id.describe('Task ID'),
});
const KeyTalkingPoint = z.looseObject({
	title: z.string().nullish(),
	value: z.array(z.string()).nullish(),
});
const CallScriptResponse = z.looseObject({
	context: z.string().nullish(),
	objectiveSuggestion: z.array(z.string()).nullish(),
	keyTalkingPoints: z.array(KeyTalkingPoint).nullish(),
});
const VendorInfo = z.looseObject({
	id: number.nullish(),
	agentUserId: number.nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	phoneNumber: z.string().nullish(),
	phoneCode: z.string().nullish(),
	phoneCountry: z.string().nullish(),
	email: z.string().nullish(),
	roleName: z.string().nullish(),
	companyName: z.string().nullish(),
	companyAddress: z.string().nullish(),
});
const WebhookWarning = z.looseObject({
	code: z.string().nullish(),
	message: z.string().nullish(),
});
const WebhookResponse = z.looseObject({
	subscribeId: number.nullish(),
	teamId: number.nullish(),
	listId: number.nullish(),
	vendorId: number.nullish(),
	callbackUrl: z.string().nullish(),
	limit: number.nullish(),
	permissionMode: number.nullish(),
	secret: z.string().nullish(),
	warnings: z.array(WebhookWarning).nullish(),
});
const webhookAuthHeaderInput = z.strictObject({
	name: z
		.string()
		.describe('Header name, for example Authorization or X-Api-Key.'),
	value: z
		.string()
		.describe('Header value, printable ASCII, up to 512 characters.'),
});
const webhookRequestInput = z.strictObject({
	listId: z
		.literal([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13])
		.describe('Event type to subscribe to.'),
	callbackUrl: z
		.string()
		.describe('Callback URL that receives event payloads.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(5000)
		.optional()
		.describe(
			'Maximum number of events to include in a single callback batch. From 1 to 5000.',
		),
	permissionMode: z
		.literal([0, 1])
		.optional()
		.describe(
			'Recipient resolution mode. 0 = assignment-based (default): callbacks fire for leads assigned to the subscribing user, or for company owners/admins. 1 = ownership-based: callbacks also fire for any lead the subscribing user manages by ownership (their team / office / personally owned), regardless of direct assignment.',
		),
	authHeader: webhookAuthHeaderInput
		.optional()
		.describe(
			'Optional. A header Lofty adds to every delivery of this subscription, for receivers behind an API gateway that only accepts a fixed credential. It is in addition to the signature headers, not a replacement for them.',
		),
});
const WebhookSecretResponse = z.looseObject({
	subscribeId: number.nullish(),
	secret: z.string().nullish(),
	previousSecretExpiresAt: z.string().nullish(),
});
const SiteOverview = z.looseObject({
	siteId: number.nullish(),
	domainName: z.string().nullish(),
	templateId: number.nullish(),
	status: number.nullish(),
	statusText: z.string().nullish(),
	pageCount: number.nullish(),
	featureAreaCount: number.nullish(),
});
const SiteOverviewSection = z.looseObject({
	section: z.string().nullish(),
	siteId: number.nullish(),
	generatedAt: number.nullish(),
	partial: z.boolean().nullish(),
	data: SiteOverview.nullish(),
});
const PageItem = z.looseObject({
	pageId: number.nullish(),
	name: z.string().nullish(),
	path: z.string().nullish(),
	url: z.string().nullish(),
	pageKey: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	keywords: z.string().nullish(),
	rawTitle: z.string().nullish(),
	rawDescription: z.string().nullish(),
	rawKeywords: z.string().nullish(),
	titleLength: number.nullish(),
	descriptionLength: number.nullish(),
	h1: z.string().nullish(),
	h1Count: number.nullish(),
	heroImageAltMissing: z.boolean().nullish(),
	hasSchema: z.boolean().nullish(),
	schemaTypes: z.array(z.string()).nullish(),
	updatedAt: number.nullish(),
	fetchError: z.string().nullish(),
});
const PageResultPageItem = z.looseObject({
	page: number.nullish(),
	size: number.nullish(),
	total: number.nullish(),
	items: z.array(PageItem).nullish(),
});
const PageListSection = z.looseObject({
	section: z.string().nullish(),
	siteId: number.nullish(),
	generatedAt: number.nullish(),
	partial: z.boolean().nullish(),
	data: PageResultPageItem.nullish(),
});
const PageDetail = z.looseObject({
	pageId: number.nullish(),
	name: z.string().nullish(),
	path: z.string().nullish(),
	url: z.string().nullish(),
	pageKey: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	keywords: z.string().nullish(),
	rawTitle: z.string().nullish(),
	rawDescription: z.string().nullish(),
	rawKeywords: z.string().nullish(),
	titleLength: number.nullish(),
	descriptionLength: number.nullish(),
	h1: z.string().nullish(),
	h1Count: number.nullish(),
	heroImageAltMissing: z.boolean().nullish(),
	hasSchema: z.boolean().nullish(),
	schemaTypes: z.array(z.string()).nullish(),
	updatedAt: number.nullish(),
	fetchError: z.string().nullish(),
	schemaJson: z.array(z.string()).nullish(),
});
const PageDetailSection = z.looseObject({
	section: z.string().nullish(),
	siteId: number.nullish(),
	generatedAt: number.nullish(),
	partial: z.boolean().nullish(),
	data: PageDetail.nullish(),
});
const FeaturedAreaRef = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	source: z.string().nullish(),
});
const SeoSettings = z.looseObject({
	brandName: z.string().nullish(),
	introVideoLink: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	featuredAreas: z.array(FeaturedAreaRef).nullish(),
	featuredAreaCount: number.nullish(),
	featureAreaVersion: z.string().nullish(),
});
const SeoSettingsSection = z.looseObject({
	section: z.string().nullish(),
	siteId: number.nullish(),
	generatedAt: number.nullish(),
	partial: z.boolean().nullish(),
	data: SeoSettings.nullish(),
});
const NavigationNode = z.looseObject({
	label: z.string().nullish(),
	url: z.string().nullish(),
	external: z.boolean().nullish(),
	children: z.array(value).nullish(),
});
const Matched = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	via: z.array(z.string()).nullish(),
});
const FeatureAreaHomeLinks = z.looseObject({
	state: z.string().nullish(),
	count: number.nullish(),
	matched: z.array(Matched).nullish(),
});
const SiteStructure = z.looseObject({
	navigation: z.array(NavigationNode).nullish(),
	totalPages: number.nullish(),
	pageTypeCounts: z.record(z.string(), number).nullish(),
	featureAreaHomeLinks: FeatureAreaHomeLinks.nullish(),
});
const SiteStructureSection = z.looseObject({
	section: z.string().nullish(),
	siteId: number.nullish(),
	generatedAt: number.nullish(),
	partial: z.boolean().nullish(),
	data: SiteStructure.nullish(),
});
const TechnicalFile = z.looseObject({
	key: z.string().nullish(),
	url: z.string().nullish(),
	httpStatus: number.nullish(),
	exists: z.boolean().nullish(),
	sizeBytes: number.nullish(),
	lastModified: number.nullish(),
	fetchError: z.string().nullish(),
});
const RobotsGroup = z.looseObject({
	userAgents: z.array(z.string()).nullish(),
	disallow: z.array(z.string()).nullish(),
});
const RobotsInfo = z.looseObject({
	groups: z.array(RobotsGroup).nullish(),
	sitemapDeclared: z.boolean().nullish(),
});
const SitemapInfo = z.looseObject({ urlCount: number.nullish() });
const TechnicalFiles = z.looseObject({
	files: z.array(TechnicalFile).nullish(),
	robots: RobotsInfo.nullish(),
	sitemap: SitemapInfo.nullish(),
});
const TechnicalFilesSection = z.looseObject({
	section: z.string().nullish(),
	siteId: number.nullish(),
	generatedAt: number.nullish(),
	partial: z.boolean().nullish(),
	data: TechnicalFiles.nullish(),
});
const GoogleSearchConsole = z.looseObject({
	connected: z.boolean().nullish(),
	verified: z.boolean().nullish(),
	accountEmail: z.string().nullish(),
});
const BingWebmasterTools = z.looseObject({
	connected: z.boolean().nullish(),
	verified: z.boolean().nullish(),
	expired: z.boolean().nullish(),
	expiresAt: number.nullish(),
	accountEmail: z.string().nullish(),
});
const GoogleBusinessProfile = z.looseObject({
	connected: z.boolean().nullish(),
	businessName: z.string().nullish(),
	viewUrl: z.string().nullish(),
});
const NapRow = z.looseObject({
	field: z.string().nullish(),
	siteValue: z.string().nullish(),
	googleBusinessProfileValue: z.string().nullish(),
	same: z.boolean().nullish(),
});
const Integrations = z.looseObject({
	googleSearchConsole: GoogleSearchConsole.nullish(),
	bingWebmasterTools: BingWebmasterTools.nullish(),
	googleBusinessProfile: GoogleBusinessProfile.nullish(),
	napConsistency: z.array(NapRow).nullish(),
});
const IntegrationsSection = z.looseObject({
	section: z.string().nullish(),
	siteId: number.nullish(),
	generatedAt: number.nullish(),
	partial: z.boolean().nullish(),
	data: Integrations.nullish(),
});
const pageInput = z.strictObject({
	pageId: id.describe("Page id on the caller's website."),
	title: z.string().optional().describe('SEO title, at most 255 characters.'),
	description: z
		.string()
		.optional()
		.describe('Meta description, at most 1000 characters.'),
	keywords: z
		.string()
		.optional()
		.describe('Meta keywords, comma separated, at most 500 characters.'),
});
const websitePageSeoUpdateRequestInput = z.strictObject({
	pages: z
		.array(pageInput)
		.min(1)
		.max(10)
		.optional()
		.describe('1-10 pages, each listed once.'),
});
const PageSeoValues = z.looseObject({
	title: z.string().nullish(),
	description: z.string().nullish(),
	keywords: z.string().nullish(),
});
const PageSeoResult = z.looseObject({
	pageId: number.nullish(),
	path: z.string().nullish(),
	status: z.string().nullish(),
	before: PageSeoValues.nullish(),
	after: PageSeoValues.nullish(),
});
const UpdatePageSeoResponse = z.looseObject({
	results: z.array(PageSeoResult).nullish(),
});
const websiteFeatureAreaCreateRequestInput = z.strictObject({
	type: z
		.literal([0, 1, 2, 4, 5])
		.describe(
			'Area type: 0 = City, 1 = Subdivision, 2 = Community, 4 = Neighborhood, 5 = SubArea.',
		),
	city: z.string().describe('City name.'),
	state: z.string().optional().describe('State or province code.'),
	neighborhood: z
		.string()
		.optional()
		.describe('Neighborhood / subdivision / community name.'),
	displayName: z
		.string()
		.optional()
		.describe(
			'Optional name shown on the website instead of the neighborhood name.',
		),
});
const FeatureAreaPageItem = z.looseObject({
	relationId: number.nullish(),
	type: number.nullish(),
	typeName: z.string().nullish(),
	pageId: number.nullish(),
	url: z.string().nullish(),
	useDefaultPage: z.boolean().nullish(),
});
const FeatureAreaDetail = z.looseObject({
	id: number.nullish(),
	type: number.nullish(),
	name: z.string().nullish(),
	displayName: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	neighborhood: z.string().nullish(),
	tag: z.string().nullish(),
	backPic: z.string().nullish(),
	detail: z.string().nullish(),
	faq: z.string().nullish(),
	updateTime: number.nullish(),
	pages: z.array(FeatureAreaPageItem).nullish(),
	version: z.string().nullish(),
	url: z.string().nullish(),
});
const MetricWithChange = z.looseObject({
	value: number.nullish(),
	lastValue: number.nullish(),
	changeRate: number.nullish(),
});
const TrafficOverview = z.looseObject({
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	timeZone: z.string().nullish(),
	visitors: MetricWithChange.nullish(),
	pageViews: MetricWithChange.nullish(),
	pageViewsPerVisitor: MetricWithChange.nullish(),
});
const PageTypeRow = z.looseObject({
	pageType: z.string().nullish(),
	paid: number.nullish(),
	organicSearch: number.nullish(),
	organicSocial: number.nullish(),
	email: number.nullish(),
	ai: number.nullish(),
	direct: number.nullish(),
	other: number.nullish(),
	total: number.nullish(),
});
const PageTypeTraffic = z.looseObject({
	pageViews: z.array(PageTypeRow).nullish(),
	visitors: z.array(PageTypeRow).nullish(),
	pageViewsPerVisitor: z.array(PageTypeRow).nullish(),
});
const DeviceItem = z.looseObject({
	pageViews: number.nullish(),
	ratio: number.nullish(),
	changeRate: number.nullish(),
});
const DeviceBreakdown = z.looseObject({
	hasData: z.boolean().nullish(),
	mobile: DeviceItem.nullish(),
	desktop: DeviceItem.nullish(),
});
const VisitorTypeItem = z.looseObject({
	count: number.nullish(),
	ratio: number.nullish(),
	changeRate: number.nullish(),
});
const VisitorTypeBreakdown = z.looseObject({
	newVisitors: VisitorTypeItem.nullish(),
	returningVisitors: VisitorTypeItem.nullish(),
});
const SourceActivity = z.looseObject({
	channel: z.string().nullish(),
	viewedPageViews: number.nullish(),
	viewedVisitors: number.nullish(),
	avgViewed: number.nullish(),
	searchedPageViews: number.nullish(),
	searchedVisitors: number.nullish(),
	avgSearched: number.nullish(),
});
const VisitorActivityBySource = z.looseObject({
	avgViewed: number.nullish(),
	avgSearched: number.nullish(),
	bySource: z.array(SourceActivity).nullish(),
});
const HourlyActivityCell = z.looseObject({
	dayOfWeek: number.nullish(),
	hour: number.nullish(),
	visitors: number.nullish(),
});
const HourlyActivity = z.looseObject({
	maxVisitors: number.nullish(),
	cells: z.array(HourlyActivityCell).nullish(),
});
const WebsiteLeadEvent = z.looseObject({
	type: z.string().nullish(),
	time: z.string().nullish(),
	listing: z.string().nullish(),
	pageUrl: z.string().nullish(),
	message: z.string().nullish(),
	description: z.string().nullish(),
});
const WebsiteLeadItem = z.looseObject({
	leadId: number.nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	emails: z.array(z.string()).nullish(),
	phones: z.array(z.string()).nullish(),
	registeredAt: z.string().nullish(),
	siteId: number.nullish(),
	channel: z.string().nullish(),
	utmSource: z.string().nullish(),
	landingPageUrl: z.string().nullish(),
	referrerUrl: z.string().nullish(),
	latestInquiry: WebsiteLeadEvent.nullish(),
	lastVisit: z.string().nullish(),
});
const WebsiteLeadListResponse = z.looseObject({
	siteId: number.nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	total: number.nullish(),
	inquiryTypeCounts: z.record(z.string(), number).nullish(),
	leads: z.array(WebsiteLeadItem).nullish(),
	nextCursor: z.string().nullish(),
});
const WebsiteLeadActivityResponse = z.looseObject({
	leadId: number.nullish(),
	registration: WebsiteLeadItem.nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	lastVisit: z.string().nullish(),
	activeDays: number.nullish(),
	counts: z.record(z.string(), number).nullish(),
	countsComplete: z.boolean().nullish(),
	activities: z.array(WebsiteLeadEvent).nullish(),
	nextCursor: z.string().nullish(),
});
const ModuleSummary = z.looseObject({
	index: number.nullish(),
	name: z.string().nullish(),
	uuid: z.string().nullish(),
	theme: z.string().nullish(),
	title: z.string().nullish(),
	chars: number.nullish(),
});
const PageContent = z.looseObject({
	siteId: number.nullish(),
	pageId: number.nullish(),
	name: z.string().nullish(),
	uri: z.string().nullish(),
	updatedAt: number.nullish(),
	total: number.nullish(),
	baseHash: z.string().nullish(),
	modules: z.array(ModuleSummary).nullish(),
	draft: z.boolean().nullish(),
	landing: z.boolean().nullish(),
	previewUrl: z.string().nullish(),
	cmsEditUrl: z.string().nullish(),
});
const ElidedField = z.looseObject({
	path: z.string().nullish(),
	chars: number.nullish(),
});
const ModuleContent = z.looseObject({
	siteId: number.nullish(),
	pageId: number.nullish(),
	index: number.nullish(),
	total: number.nullish(),
	name: z.string().nullish(),
	module: z.record(z.string(), map).nullish(),
	elided: z.array(ElidedField).nullish(),
	fields: z.record(z.string(), map).nullish(),
	baseHash: z.string().nullish(),
	draft: z.boolean().nullish(),
});
const pageOperationRequestInput = z.strictObject({
	name: z.string().optional(),
	url: z.string().optional(),
	template: z.string().optional(),
	theme: z.string().optional(),
	listingId: id.optional(),
	listingType: z.string().optional(),
	listingSource: z.string().optional(),
	areaId: id.optional(),
	openTime: z.string().optional(),
	locations: z.array(z.string()).optional(),
	leadSource: z.string().optional(),
	css: z.string().optional(),
	script: z.string().optional(),
});
const PageOperationResult = z.looseObject({
	siteId: number.nullish(),
	pageId: number.nullish(),
	name: z.string().nullish(),
	uri: z.string().nullish(),
	menuChanged: z.boolean().nullish(),
	live: z.boolean().nullish(),
	neverPublished: z.boolean().nullish(),
	previewUrl: z.string().nullish(),
	cmsEditUrl: z.string().nullish(),
	notes: z.array(z.string()).nullish(),
});
const moduleEditInput = z.strictObject({
	op: z.string().optional(),
	index: z.number().int().optional(),
	from: z.number().int().optional(),
	to: z.number().int().optional(),
	module: map.optional(),
	unset: z.array(z.string()).optional(),
	allowDropKeys: z.boolean().optional(),
});
const editPageRequestInput = z.strictObject({
	baseHash: z.string().optional(),
	edits: z.array(moduleEditInput).optional(),
});
const PageEditResult = z.looseObject({
	siteId: number.nullish(),
	pageId: number.nullish(),
	total: number.nullish(),
	modules: z.array(ModuleSummary).nullish(),
	baseHash: z.string().nullish(),
	notes: z.array(z.string()).nullish(),
	previewUrl: z.string().nullish(),
	cmsEditUrl: z.string().nullish(),
});
const PageTemplate = z.looseObject({
	template: z.string().nullish(),
	title: z.string().nullish(),
	defaultUrl: z.string().nullish(),
	themes: z.array(z.string()).nullish(),
	defaultTheme: z.string().nullish(),
});
const LandingPageType = z.looseObject({
	type: z.string().nullish(),
	needs: z.array(z.string()).nullish(),
});
const PageTemplates = z.looseObject({
	siteId: number.nullish(),
	siteTemplate: z.string().nullish(),
	pageTemplates: z.array(PageTemplate).nullish(),
	landingPageTypes: z.array(LandingPageType).nullish(),
});
const Guide = z.looseObject({
	topic: z.string().nullish(),
	title: z.string().nullish(),
});
const Module = z.looseObject({
	name: z.string().nullish(),
	display: z.string().nullish(),
	summary: z.string().nullish(),
	addBlock: z.boolean().nullish(),
	defaultVariant: z.string().nullish(),
	variants: z.array(z.string()).nullish(),
});
const ContentDocCatalog = z.looseObject({
	usage: z.string().nullish(),
	guides: z.array(Guide).nullish(),
	modules: z.array(Module).nullish(),
});
const ContentDoc = z.looseObject({
	module: z.string().nullish(),
	doc: z.string().nullish(),
	format: z.string().nullish(),
	text: z.string().nullish(),
	data: z.record(z.string(), map).nullish(),
	title: z.string().nullish(),
	preview: z.string().nullish(),
});
const DraftPage = z.looseObject({
	pageId: number.nullish(),
	name: z.string().nullish(),
	uri: z.string().nullish(),
	deleted: z.boolean().nullish(),
	updatedAt: number.nullish(),
	previewUrl: z.string().nullish(),
	new: z.boolean().nullish(),
});
const ContentDraft = z.looseObject({
	siteId: number.nullish(),
	draftId: number.nullish(),
	pages: z.array(DraftPage).nullish(),
	globals: z.array(z.string()).nullish(),
	previewUrl: z.string().nullish(),
	cmsEditUrl: z.string().nullish(),
	affectedPages: number.nullish(),
});
const SiteTheme = z.looseObject({
	siteId: number.nullish(),
	draft: z.boolean().nullish(),
	baseHash: z.string().nullish(),
	vars: z.record(z.string(), z.string()).nullish(),
	known: z.record(z.string(), z.string()).nullish(),
	fonts: z.record(z.string(), z.string()).nullish(),
});
const siteThemeEditInput = z.strictObject({
	baseHash: z.string().optional(),
	vars: z.record(z.string(), z.string()).optional(),
	fontStyle: z.string().optional(),
	titleFont: z.string().optional(),
	buttonFont: z.string().optional(),
	paragraphFont: z.string().optional(),
});
const SiteEditResult = z.looseObject({
	siteId: number.nullish(),
	part: z.string().nullish(),
	baseHash: z.string().nullish(),
	changes: z.array(z.string()).nullish(),
	previewUrl: z.string().nullish(),
	cmsEditUrl: z.string().nullish(),
});
const FontFamily = z.looseObject({
	family: z.string().nullish(),
	titleFont: z.string().nullish(),
	paragraphFont: z.string().nullish(),
	buttonFont: z.string().nullish(),
	fonts: z.array(z.string()).nullish(),
});
const SiteFonts = z.looseObject({
	siteId: number.nullish(),
	total: number.nullish(),
	families: z.array(FontFamily).nullish(),
});
const SitePart = z.looseObject({
	siteId: number.nullish(),
	source: z.string().nullish(),
	draft: z.boolean().nullish(),
	baseHash: z.string().nullish(),
	data: map.nullish(),
	notes: z.array(z.string()).nullish(),
});
const sitePartEditInput = z.strictObject({
	baseHash: z.string().optional(),
	data: map.optional(),
	unset: z.array(z.string()).optional(),
});
const menuOpInput = z.strictObject({
	op: z.string().optional(),
	path: z.string().optional(),
	name: z.string().optional(),
	link: z.string().optional(),
	target: z.string().optional(),
	visible: z.boolean().optional(),
	parent: z.string().optional(),
	list: z.string().optional(),
	index: z.number().int().optional(),
});
const menuEditInput = z.strictObject({
	baseHash: z.string().optional(),
	ops: z.array(menuOpInput).optional(),
});
const SiteCode = z.looseObject({
	siteId: number.nullish(),
	script: z.string().nullish(),
	style: z.string().nullish(),
	draft: z.boolean().nullish(),
});
const siteCodeEditInput = z.strictObject({
	script: z.string().optional(),
	style: z.string().optional(),
});
const BuiltSite = z.looseObject({
	siteId: number.nullish(),
	domain: z.string().nullish(),
	siteUrl: z.string().nullish(),
	previewUrl: z.string().nullish(),
	cmsEditUrl: z.string().nullish(),
	comingSoon: z.boolean().nullish(),
});
const BuildStep = z.looseObject({
	step: z.string().nullish(),
	status: z.string().nullish(),
	message: z.string().nullish(),
});
const BuildTestimonial = z.looseObject({
	reviewer: z.string().nullish(),
	content: z.string().nullish(),
	rating: z.string().nullish(),
});
const BuildProfile = z.looseObject({
	fullName: z.string().nullish(),
	company: z.string().nullish(),
	logoUrl: z.string().nullish(),
	bio: z.string().nullish(),
	specialties: z.array(z.string()).nullish(),
	serviceAreas: z.array(z.string()).nullish(),
	testimonials: z.array(BuildTestimonial).nullish(),
	notes: z.array(z.string()).nullish(),
});
const BuildStatus = z.looseObject({
	target: z.string().nullish(),
	level: z.string().nullish(),
	websitePackage: z.string().nullish(),
	canBuild: z.boolean().nullish(),
	existingSite: BuiltSite.nullish(),
	buildStatus: z.string().nullish(),
	flowId: number.nullish(),
	steps: z.array(BuildStep).nullish(),
	profile: BuildProfile.nullish(),
	site: BuiltSite.nullish(),
	nextAction: z.string().nullish(),
});
const BuildTemplate = z.looseObject({
	templateId: number.nullish(),
	name: z.string().nullish(),
	templateValue: z.string().nullish(),
	styles: z.array(z.string()).nullish(),
	thumbnail: z.string().nullish(),
	custom: z.boolean().nullish(),
});
const Usable = z.looseObject({
	target: z.string().nullish(),
	siteId: number.nullish(),
	domain: z.string().nullish(),
});
const UpgradeInfo = z.looseObject({
	status: z.string().nullish(),
	message: z.string().nullish(),
	purchaseUrl: z.string().nullish(),
	usable: z.array(Usable).nullish(),
});
const BuildPreview = z.looseObject({
	target: z.string().nullish(),
	level: z.string().nullish(),
	websitePackage: z.string().nullish(),
	template: BuildTemplate.nullish(),
	replacesSite: BuiltSite.nullish(),
	profile: BuildProfile.nullish(),
});
const buildTargetRequestInput = z.strictObject({
	target: z.string().optional(),
});
const BuildStarted = z.looseObject({
	target: z.string().nullish(),
	flowId: number.nullish(),
});
const buildTestimonialInput = z.strictObject({
	reviewer: z.string().optional(),
	content: z.string().optional(),
	rating: z.string().optional(),
});
const updateBuildProfileRequestInput = z.strictObject({
	target: z.string().optional(),
	fullName: z.string().optional(),
	company: z.string().optional(),
	bio: z.string().optional(),
	specialties: z.array(z.string()).optional(),
	serviceAreas: z.array(z.string()).optional(),
	testimonials: z.array(buildTestimonialInput).optional(),
	logoUrl: z.string().optional(),
});
const startBuildRequestInput = z.strictObject({
	target: z.string().optional(),
	templateId: id.optional(),
});

export const loftyEndpointInputSchemas = {
	'users.current': z.strictObject({}),
	'members.list': z.strictObject({
		groupIds: z
			.array(id)
			.optional()
			.describe(
				'Office / group IDs to filter members by. When omitted, all visible members are returned.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Zero-based index of the first entry to return.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Number of entries to return per page. Starts at 1.'),
		accountTypes: z
			.array(z.enum(['normal', 'roster']))
			.optional()
			.describe(
				'Account types to return: normal (platform users) and / or roster (Display Only members).',
			),
	}),
	'members.getByEmail': z.strictObject({
		account: z.string().describe('Login email of the team member to retrieve.'),
	}),
	'organization.get': z.strictObject({}),
	'organization.listPermissionProfiles': z.strictObject({}),
	'organization.updateCompany': z.strictObject({ body: companyRequestInput }),
	'offices.create': z.strictObject({
		body: z.strictObject({
			id: id
				.optional()
				.describe(
					'Office ID. Required on update (POST /v1.0/org/office); ignored on create.',
				),
			parentId: id
				.optional()
				.describe(
					'Parent office ID. Use 0 or null when creating a top-level office under the team.',
				),
			name: z.string().optional().describe('Office name.'),
			phone: z
				.string()
				.optional()
				.describe('Office phone number, digits only.'),
			phoneCode: z
				.string()
				.optional()
				.describe('Phone country calling code without the leading +.'),
			phoneCountry: z
				.string()
				.optional()
				.describe('ISO 3166-1 alpha-2 country code for the phone.'),
			email: z.string().optional().describe('Office contact email.'),
			city: z.string().optional().describe('City.'),
			state: z.string().optional().describe('State or province.'),
			zipcode: z.string().optional().describe('Postal / ZIP code.'),
			streetAddress: z.string().optional().describe('Street address line.'),
		}),
	}),
	'offices.update': z.strictObject({
		body: z.strictObject({
			id: id
				.optional()
				.describe(
					'Office ID. Required on update (POST /v1.0/org/office); ignored on create.',
				),
			parentId: id
				.optional()
				.describe(
					'Parent office ID. Use 0 or null when creating a top-level office under the team.',
				),
			name: z.string().optional().describe('Office name.'),
			phone: z
				.string()
				.optional()
				.describe('Office phone number, digits only.'),
			phoneCode: z
				.string()
				.optional()
				.describe('Phone country calling code without the leading +.'),
			phoneCountry: z
				.string()
				.optional()
				.describe('ISO 3166-1 alpha-2 country code for the phone.'),
			email: z.string().optional().describe('Office contact email.'),
			city: z.string().optional().describe('City.'),
			state: z.string().optional().describe('State or province.'),
			zipcode: z.string().optional().describe('Postal / ZIP code.'),
			streetAddress: z.string().optional().describe('Street address line.'),
		}),
	}),
	'agents.create': z.strictObject({ body: agentProfileInput }),
	'agents.reactivate': z.strictObject({
		agentId: id.describe('User ID of the agent to reactivate. Starts at 1.'),
	}),
	'agents.deactivate': z.strictObject({
		agentId: id.describe('User ID of the agent to deactivate. Starts at 1.'),
	}),
	'agents.addTags': z.strictObject({
		agentId: id.describe('User ID of the agent to tag. Starts at 1.'),
		body: agentTagRequestInput,
	}),
	'leads.list': z.strictObject({
		stage: z
			.string()
			.optional()
			.describe('Search for lead by pipeline stage names.'),
		source: z.string().optional().describe('Search for lead by source name.'),
		phone: z
			.string()
			.optional()
			.describe('Precise search for lead by phone number.'),
		email: z
			.string()
			.optional()
			.describe('Precise search for lead by email address.'),
		assignedUserId: id
			.optional()
			.describe('Search for contacts by user that is assigned to them.'),
		contacted: z
			.boolean()
			.optional()
			.describe(
				'Search for contacts by if they have or have not been contacted.',
			),
		groups: z
			.string()
			.optional()
			.describe(
				'Search for lead by group names. deprecated, use segments instead.',
			),
		segments: z
			.string()
			.optional()
			.describe('Search for lead by segment names.'),
		allTags: z
			.string()
			.optional()
			.describe('Search for lead with all tag names.'),
		anyTags: z
			.string()
			.optional()
			.describe('Search for lead with any tag names.'),
		groupIds: id.optional().describe('Search for lead by office ids.'),
		querySubGroup: z
			.boolean()
			.optional()
			.describe('Query sub group leads or not'),
		scrollId: id.optional().describe('Scroll ID for the search.'),
		offset: z
			.number()
			.int()
			.optional()
			.describe('Start index of the responded leads'),
		limit: z
			.number()
			.int()
			.optional()
			.describe('Quantitative limitation of responded leads, range: [1, 100]'),
		sort: z
			.string()
			.optional()
			.describe(
				'The sort order can be one of the following: Default, LastContact, LastCall, LastEmail, LastActivity, CreateTime, Inquries, DeleteTime, AssignTime, Score,...',
			),
		desc: z
			.boolean()
			.optional()
			.describe('Descending sort(true) or ascending sort(false)'),
		languages: z
			.string()
			.optional()
			.describe('Search for lead with any languages (abbreviation)'),
		preciseSearchFlag: z
			.boolean()
			.optional()
			.describe('Whether to precise search for leads based on email or phone'),
		roleAssigneeFilters: z
			.string()
			.optional()
			.describe(
				'[{"roleName":"Lead assign role name","assigneeToIds":[111,222]}]',
			),
		key: z.string().optional().describe('Search by name, phone or email'),
		otherFilters: z
			.string()
			.optional()
			.describe('URL-encoded JSON object with extra filter criteria.'),
		returnFields: z
			.string()
			.optional()
			.describe(
				'Comma-separated source paths to load for each lead, for example data.lead,data.emailList,data.phoneList.',
			),
	}),
	'leads.get': z.strictObject({
		leadId: id.describe('ID of the lead to retrieve. Starts at 1.'),
		withTrash: z
			.boolean()
			.optional()
			.describe('When true, include trashed leads in the lookup.'),
	}),
	'leads.create': z.strictObject({
		body: z.strictObject({
			cannotText: z
				.boolean()
				.optional()
				.describe('false: can send message to the lead'),
			cannotCall: z
				.boolean()
				.optional()
				.describe('false: can call to the lead'),
			cannotEmail: z
				.boolean()
				.optional()
				.describe('false: can email to the lead'),
			firstName: z
				.string()
				.describe(
					'The first/given name of the lead Caution: Max limit 30 characters.',
				),
			lastName: z
				.string()
				.optional()
				.describe(
					'The last/family name of the lead Caution: Max limit 30 characters.',
				),
			emails: z
				.array(z.string())
				.optional()
				.describe('A list of email addresses associated with the lead'),
			phones: z
				.array(z.string())
				.optional()
				.describe('A list of phone numbers associated with the lead.'),
			leadTypes: z
				.array(z.number().int())
				.optional()
				.describe('Types of lead, expressed by ID.'),
			assignedUserId: id
				.optional()
				.describe(
					'ID of the agent to directly assign this lead to. When provided, automatic lead routing is skipped. When omitted or empty, the lead is routed automatically based on routing rules.',
				),
			referredBy: z.string().optional().describe('The referee of the lead'),
			stage: z
				.string()
				.optional()
				.describe('The stage the lead is in, less than 20 characters'),
			segments: z
				.array(z.string())
				.optional()
				.describe('The segments the lead is in.'),
			tags: z
				.array(z.string())
				.optional()
				.describe('The tags associated with the lead.'),
			tagsAdd: z
				.array(z.string())
				.optional()
				.describe('The tags associated with the lead.'),
			source: z.string().optional().describe('The source of the lead'),
			inquiry: leadInquiryInput.optional().describe('LeadInquirys'),
			property: leadPropertyInput
				.optional()
				.describe('Lead property or mailing address details'),
			unsubscription: z
				.boolean()
				.optional()
				.describe('Unsubscription the email'),
			customAttributeList: z
				.array(customAttributeInput)
				.optional()
				.describe('User customized field'),
			birthday: z
				.string()
				.optional()
				.describe('The birthday of the lead(pattern:MMM d, yyyy)'),
			assignGroupId: id
				.optional()
				.describe(
					'Specifies which routing rule scope to apply when automatic lead routing is triggered (i.e., assignedUserId is not provided).',
				),
			buyingTimeFrame: z
				.string()
				.optional()
				.describe(
					'buying time frame, 1-3, 3-6, 6-12, 12+, Just Looking, Refinancing.',
				),
			preQual: z.string().optional().describe('Pre-qual, Yes or No.'),
			houseToSell: z.string().optional().describe('House to Sell, Yes or No.'),
			fthb: z.string().optional().describe('first time home buyer, Yes or No.'),
			withBuyerAgent: z
				.string()
				.optional()
				.describe('With buyer Agent, Yes or No.'),
			sellingTimeFrame: z
				.string()
				.optional()
				.describe(
					'selling time frame, 1-3, 3-6, 6-12, 12+, Just Looking, Refinancing.',
				),
			mortgage: z.string().optional().describe('Mortgage, Yes or No.'),
			buyHouse: z.string().optional().describe('Buy a house, Yes or No.'),
			withListingAgent: z
				.string()
				.optional()
				.describe('With listing agent, Yes or No.'),
			leadTransaction: leadTransactionInput.optional(),
			leadFamilyMemberList: z
				.array(leadFamilyMemberInput)
				.optional()
				.describe('A list of family members associated with the lead.'),
			language: z
				.string()
				.optional()
				.describe(
					"The lead's abbreviated language, en, fr, de, es, zh-CN, zh-TW, ja",
				),
			country: z
				.string()
				.optional()
				.describe(
					"Country of the lead's market, used only by lead routing to match the country of routing rules; applies to all lead types and is only supported on lead creation.",
				),
			content: z.string().optional().describe('Note content'),
			isPin: z.boolean().optional().describe('Pin this note or not'),
			defaultInquiryParam: z.boolean().optional(),
			specifiedAssignGroupId: z.boolean().optional(),
			pondId: id
				.optional()
				.describe(
					'ID of the lead pond to put this lead into, as returned by GET /v1.0/team-features/lead-ponds. When provided, automatic lead routing is skipped and the lead has no agent assignee.',
				),
		}),
	}),
	'leads.update': z.strictObject({
		leadId: id.describe('ID of the lead to update. Starts at 1.'),
		body: z.strictObject({
			cannotText: z
				.boolean()
				.optional()
				.describe('false: can send message to the lead'),
			cannotCall: z
				.boolean()
				.optional()
				.describe('false: can call to the lead'),
			cannotEmail: z
				.boolean()
				.optional()
				.describe('false: can email to the lead'),
			firstName: z
				.string()
				.optional()
				.describe(
					'The first/given name of the lead Caution: Max limit 30 characters.',
				),
			lastName: z
				.string()
				.optional()
				.describe(
					'The last/family name of the lead Caution: Max limit 30 characters.',
				),
			emails: z
				.array(z.string())
				.optional()
				.describe('A list of email addresses associated with the lead'),
			phones: z
				.array(z.string())
				.optional()
				.describe('A list of phone numbers associated with the lead.'),
			leadTypes: z
				.array(z.number().int())
				.optional()
				.describe('Types of lead, expressed by ID.'),
			assignedUserId: id
				.optional()
				.describe('Id of the agent assigned to this contact'),
			referredBy: z.string().optional().describe('The referee of the lead'),
			stage: z
				.string()
				.optional()
				.describe('The stage the lead is in, less than 20 characters'),
			segments: z
				.array(z.string())
				.optional()
				.describe(
					'The segments the lead is in Caution: Max limit 30 characters.If you exceed the limit,the import will success , but only import 30 characters in front.',
				),
			tagsAdd: z
				.array(z.string())
				.optional()
				.describe('The tags associated with the lead.'),
			source: z.string().optional().describe('The source of the lead'),
			inquiry: leadInquiryInput.optional().describe('LeadInquirys'),
			property: leadPropertyInput
				.optional()
				.describe('Lead property or mailing address details'),
			customAttributeList: z
				.array(customAttributeInput)
				.optional()
				.describe('User customized field'),
			birthday: z
				.string()
				.optional()
				.describe('The birthday of the lead(pattern:MMM d, yyyy)'),
			buyingTimeFrame: z
				.string()
				.optional()
				.describe(
					'buying time frame, 1-3, 3-6, 6-12, 12+, Just Looking, Refinancing.',
				),
			preQual: z.string().optional().describe('Pre-qual, Yes or No.'),
			houseToSell: z.string().optional().describe('House to Sell, Yes or No.'),
			fthb: z.string().optional().describe('first time home buyer, Yes or No.'),
			withBuyerAgent: z
				.string()
				.optional()
				.describe('With buyer Agent, Yes or No.'),
			sellingTimeFrame: z
				.string()
				.optional()
				.describe(
					'selling time frame, 1-3, 3-6, 6-12, 12+, Just Looking, Refinancing.',
				),
			mortgage: z.string().optional().describe('Mortgage, Yes or No.'),
			buyHouse: z.string().optional().describe('Buy a house, Yes or No.'),
			withListingAgent: z
				.string()
				.optional()
				.describe('With listing agent, Yes or No.'),
			leadFamilyMemberList: z
				.array(leadFamilyMemberInput)
				.optional()
				.describe('A list of family members associated with the lead.'),
			language: z
				.string()
				.optional()
				.describe(
					"The lead's abbreviated language, en, fr, de, es, zh-CN, zh-TW, ja",
				),
			unsubscription: z
				.boolean()
				.optional()
				.describe('Unsubscription the email'),
			leadTransaction: leadTransactionInput.optional(),
			tagsRemove: z
				.array(z.string())
				.optional()
				.describe(
					'Tags to remove from the lead, by literal name. Names are matched literally, so a tag named "" is removed like any other. To remove ALL tags use the clearAllTags flag instead.',
				),
			pondId: id
				.optional()
				.describe(
					"ID of the lead pond to move this lead into, as returned by GET /v1.0/team-features/lead-ponds. The pond replaces the lead's agent assignee.",
				),
		}),
	}),
	'leads.trash': z.strictObject({
		leadId: id.describe('ID of the lead to trash. Starts at 1.'),
		reason: z
			.string()
			.describe('Free-text reason recorded with the trash operation.'),
	}),
	'leads.addProperty': z.strictObject({
		leadId: id.describe(
			'ID of the lead whose property/address to update. Starts at 1.',
		),
		body: leadPropertyInput,
	}),
	'leads.setInquiry': z.strictObject({
		leadId: id.describe('ID of the lead whose inquiry to set. Starts at 1.'),
		body: leadInquiryInput,
	}),
	'leads.assign': z.strictObject({
		leadId: id.describe('ID of the lead to assign. Starts at 1.'),
		body: z.array(leadAssigineeRequestInput),
	}),
	'leads.previewRouting': z.strictObject({ body: leadAssigneeRequestInput }),
	'leads.logWebsiteActivity': z.strictObject({
		leadId: id.describe(
			'ID of the lead the activity happened on. Starts at 1.',
		),
		body: leadActivityInput,
	}),
	'leads.listWebsiteActivities': z.strictObject({
		leadId: id.describe(
			'ID of the lead whose activities to return. Starts at 1.',
		),
		curPage: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Zero-based page index; page size is fixed at 100.'),
	}),
	'leads.listTimeline': z.strictObject({
		leadId: id.describe(
			'ID of the lead whose activities to return. Starts at 1.',
		),
		currentId: id.optional().describe('Cursor-based pagination anchor.'),
		offset: z
			.number()
			.int()
			.optional()
			.describe('Offset for offset-based pagination.'),
		limit: z.number().int().optional().describe('Page size, 1–1000.'),
		timeZoneCode: z
			.string()
			.nullable()
			.optional()
			.describe('Timezone in IANA format (e.g. America/Los_Angeles).'),
	}),
	'leads.listChangeLog': z.strictObject({
		leadId: id.describe('ID of the lead. Starts at 1.'),
		startTime: id
			.optional()
			.describe('Inclusive lower bound (milliseconds since Unix epoch, UTC).'),
		endTime: id
			.optional()
			.describe('Inclusive upper bound (milliseconds since Unix epoch, UTC).'),
		pageNumber: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('0-based page index.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of entries per page. From 1 to 1000.'),
	}),
	'leadSettings.listTags': z.strictObject({}),
	'leadSettings.listCustomFields': z.strictObject({}),
	'leadSettings.createCustomField': z.strictObject({
		body: customAttributeInput,
	}),
	'leadSettings.listPipelines': z.strictObject({
		name: z
			.string()
			.optional()
			.describe('Optional lead pipeline name filter (substring match).'),
		currPage: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Zero-based page index.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Number of entries to return per page. Starts at 1.'),
	}),
	'leadPonds.list': z.strictObject({}),
	'leadPonds.get': z.strictObject({
		id: id.describe('ID of the lead pond. Starts at 1.'),
	}),
	'notes.list': z.strictObject({
		leadId: id.describe('ID of the lead whose notes to return. Starts at 1.'),
		includeSystemNote: z
			.boolean()
			.optional()
			.describe(
				'When true, include system-generated notes alongside user-created notes.',
			),
	}),
	'notes.get': z.strictObject({
		noteId: id.describe('ID of the note to retrieve. Starts at 1.'),
	}),
	'notes.create': z.strictObject({ body: noteRequestInput }),
	'notes.update': z.strictObject({
		noteId: id.describe('ID of the note to update. Starts at 1.'),
		body: noteRequestInput,
	}),
	'notes.delete': z.strictObject({
		noteId: id.describe('ID of the note to delete. Starts at 1.'),
	}),
	'tasks.listForLead': z.strictObject({
		leadId: id.describe(
			'ID of the lead whose tasks and appointments to return. Starts at 1.',
		),
	}),
	'tasks.listMine': z.strictObject({
		userId: id.nullable().optional().describe('User ID to query tasks for.'),
		currentId: id.optional().describe('Cursor-based pagination anchor.'),
		limit: z.number().int().optional().describe('Page size, 1–100.'),
		timeZoneCode: z
			.string()
			.nullable()
			.optional()
			.describe("IANA timezone code (e.g. 'America/New_York')."),
	}),
	'tasks.get': z.strictObject({
		taskId: id.describe(
			'ID of the task or appointment to retrieve. Starts at 1.',
		),
	}),
	'tasks.create': z.strictObject({ body: taskRequestV2Input }),
	'tasks.update': z.strictObject({
		taskId: id.describe(
			'ID of the task or appointment to update. Starts at 1.',
		),
		body: updateTaskRequestV2Input,
	}),
	'tasks.finish': z.strictObject({
		taskId: id.describe(
			'ID of the task or appointment to finish. Starts at 1.',
		),
	}),
	'tasks.reopen': z.strictObject({
		taskId: id.describe(
			'ID of the task or appointment to revert to not-completed. Starts at 1.',
		),
	}),
	'tasks.delete': z.strictObject({
		taskId: id.describe(
			'ID of the task or appointment to delete. Starts at 1.',
		),
	}),
	'calendar.list': z.strictObject({
		leadId: id
			.optional()
			.describe('Lead ID (optional, filter by specific lead)'),
		startTime: z
			.string()
			.optional()
			.describe('Start time, ISO 8601 with offset.'),
		endTime: z.string().optional().describe('End time, ISO 8601 with offset.'),
		startTimeMs: z
			.string()
			.optional()
			.describe('Start time as Unix timestamp in milliseconds.'),
		endTimeMs: z
			.string()
			.optional()
			.describe('End time as Unix timestamp in milliseconds.'),
		timeZoneCode: z
			.string()
			.optional()
			.describe('Timezone code (IANA format, e.g., America/Los_Angeles)'),
		includeFinished: z
			.string()
			.optional()
			.describe('Include finished calendars'),
		page: z.string().optional().describe('Page number (starts from 0)'),
		pageSize: z.string().optional().describe('Page size (max 500)'),
		sort: z.string().optional().describe('Sort field (e.g., startTime)'),
		desc: z.string().optional().describe('Sort in descending order'),
		sourceType: z.string().optional().describe('Filter by source type codes.'),
	}),
	'calendar.get': z.strictObject({
		calendarId: id.describe(
			"Composite calendar ID of the form ' -task' or ' -appointment'.",
		),
		timeZoneCode: z
			.string()
			.optional()
			.describe('IANA timezone identifier for formatting start/end times.'),
	}),
	'calendar.create': z.strictObject({ body: calendarRequestV2Input }),
	'calendar.update': z.strictObject({
		calendarId: id.describe(
			"Composite calendar ID returned by POST /v2.0/calendar, of the form ' -task' or ' -appointment'.",
		),
		body: calendarUpdateRequestV2Input,
	}),
	'calendar.finish': z.strictObject({
		calendarId: id.describe(
			"Composite calendar ID of the form ' -task' or ' -appointment'.",
		),
	}),
	'calendar.reopen': z.strictObject({
		calendarId: id.describe(
			"Composite calendar ID of the form ' -task' or ' -appointment'.",
		),
	}),
	'calendar.delete': z.strictObject({
		calendarId: id.describe(
			"Composite calendar ID of the form ' -task' or ' -appointment'.",
		),
	}),
	'calendar.listAvailableSlots': z.strictObject({
		startTime: z
			.string()
			.optional()
			.describe('Start time in ISO 8601 format with offset.'),
		endTime: z
			.string()
			.optional()
			.describe('End time in ISO 8601 format with offset.'),
		startTimeMs: id
			.optional()
			.describe('Start time as Unix timestamp in milliseconds.'),
		endTimeMs: id
			.optional()
			.describe('End time as Unix timestamp in milliseconds.'),
		timeZoneCode: z.string().optional().describe('IANA timezone identifier.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum number of slots to return. Starts at 1.'),
	}),
	'showings.list': z.strictObject({
		leadId: id.optional().describe('Restrict to one lead.'),
		externalId: id
			.optional()
			.describe(
				'Restrict to the showing the calling partner created under this externalId.',
			),
		status: z
			.enum([
				'requested',
				'scheduled',
				'in_progress',
				'completed',
				'denied',
				'expired',
				'cancelled',
			])
			.optional()
			.describe('Restrict to one status.'),
		startAt: z
			.string()
			.optional()
			.describe(
				'Only showings starting at or after this time, ISO 8601 with offset.',
			),
		endAt: z
			.string()
			.optional()
			.describe(
				'Only showings starting at or before this time, ISO 8601 with offset.',
			),
		includeShowingRequests: z
			.boolean()
			.optional()
			.describe(
				"Also list the showing requests the lead raised on the agent's website (type showing_request, read-only).",
			),
		page: z.string().optional().describe('Page number, starting at 0.'),
		pageSize: z.string().optional().describe('Page size, 1-100.'),
	}),
	'showings.get': z.strictObject({ showingId: id.describe('Showing id.') }),
	'showings.create': z.strictObject({ body: showingCreateRequestV2Input }),
	'showings.update': z.strictObject({
		showingId: id.describe('Showing id.'),
		body: showingUpdateRequestV2Input,
	}),
	'showings.cancel': z.strictObject({ showingId: id.describe('Showing id.') }),
	'showings.listFeedback': z.strictObject({
		showingId: id.describe('Showing id.'),
	}),
	'showings.addFeedback': z.strictObject({
		showingId: id.describe('Showing id.'),
		body: showingFeedbackRequestV2Input,
	}),
	'messages.sendSms': z.strictObject({ body: smsRequestInput }),
	'messages.sendEmail': z.strictObject({ body: emailSendRequestInput }),
	'messages.sendTaskReminder': z.strictObject({
		body: sendTaskReminderPushRequestInput,
	}),
	'messages.sendSmsToAgent': z.strictObject({
		body: sendSmsToAgentRequestInput,
	}),
	'messages.sendEmailToAgent': z.strictObject({
		body: sendEmailToAgentRequestInput,
	}),
	'messages.sendOpportunityAlert': z.strictObject({
		body: opportunityNotificationRequestInput,
	}),
	'communications.searchByAgent': z.strictObject({
		type: z
			.enum(['CALL', 'TEXT', 'EMAIL', 'ALL'])
			.optional()
			.describe('Communication type to query: CALL, TEXT, EMAIL or ALL.'),
		startTime: id.describe('Start timestamp (epoch milliseconds), inclusive.'),
		endTime: id.describe('End timestamp (epoch milliseconds), inclusive.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of entries per page. From 1 to 1000.'),
		cursor: z
			.string()
			.optional()
			.describe(
				'Opaque pagination token returned as nextCursor by the previous page.',
			),
		teamView: z
			.boolean()
			.optional()
			.describe(
				"Search the team leads' communications. Requires ACCESS_ALL_TEAM_LEADS permission.",
			),
	}),
	'communications.getText': z.strictObject({
		communicationId: id.describe(
			'Communication ID of the text message. Starts at 1.',
		),
	}),
	'communications.getEmail': z.strictObject({
		communicationId: id.describe('Communication ID of the email. Starts at 1.'),
	}),
	'communications.getCall': z.strictObject({
		communicationId: id.describe('Communication ID of the call. Starts at 1.'),
	}),
	'communications.listTexts': z.strictObject({
		leadId: id.describe(
			'ID of the lead whose text history to return. Starts at 1.',
		),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Zero-based index of the first entry to return.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of entries per page. From 1 to 1000.'),
		currentId: id
			.optional()
			.describe(
				'This parameter is used for page turning. It is recommended to use this parameter as a replacement for offset to turn the page within the limit.',
			),
	}),
	'communications.listEmails': z.strictObject({
		leadId: id.describe(
			'ID of the lead whose email history to return. Starts at 1.',
		),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Zero-based index of the first entry to return.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of entries per page. From 1 to 1000.'),
		currentId: id
			.optional()
			.describe(
				'This parameter is used for page turning. It is recommended to use this parameter as a replacement for offset to turn the page within the limit.',
			),
	}),
	'communications.listCalls': z.strictObject({
		leadId: id.describe(
			'ID of the lead whose call history to return. Starts at 1.',
		),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Zero-based index of the first entry to return.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of entries per page. From 1 to 1000.'),
		currentId: id
			.optional()
			.describe(
				'This parameter is used for page turning. It is recommended to use this parameter as a replacement for offset to turn the page within the limit.',
			),
	}),
	'calls.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Number of results to return per page. Starts at 1.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Zero-based index of the first entry to return.'),
		leadId: id.describe('ID of the lead whose calls to return. Starts at 1.'),
	}),
	'calls.get': z.strictObject({
		callId: id.describe('ID of the call. Starts at 1.'),
	}),
	'calls.getRecordingUrl': z.strictObject({
		callId: id.describe('ID of the call. Starts at 1.'),
	}),
	'manualLogs.list': z.strictObject({
		leadId: id.describe(
			'ID of the lead whose manual logs to return. Starts at 1.',
		),
		logType: z
			.enum(['logCall', 'logEmail', 'logText'])
			.describe('Channel filter.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Zero-based index of the first entry to return.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of entries to return per page. From 1 to 1000.'),
		currentId: id
			.optional()
			.describe(
				'This parameter is used for page turning. It is recommended to use this parameter as a replacement for offset to turn the page within the limit.',
			),
		sort: z
			.enum(['createTime', 'id'])
			.optional()
			.describe(
				"Sort field. 'createTime' orders by the entry's logged time; 'id' orders by the entry's ID.",
			),
		order: z.enum(['asc', 'desc']).optional().describe('Sort direction.'),
	}),
	'manualLogs.get': z.strictObject({
		logTypeId: id.describe(
			'ID of the manual log entry to retrieve. Starts at 1.',
		),
	}),
	'manualLogs.create': z.strictObject({ body: logTypeRequestInput }),
	'manualLogs.delete': z.strictObject({
		logTypeId: id.describe(
			'ID of the manual log entry to delete. Starts at 1.',
		),
	}),
	'transactions.search': z.strictObject({
		pageSize: z
			.number()
			.int()
			.optional()
			.describe('Page size; must be between 1 and 100.'),
		pageNum: z
			.number()
			.int()
			.optional()
			.describe('Page number (0-based); must be >= 0.'),
		queryKey: z.string().optional().describe('Search keyword.'),
		leadId: id
			.optional()
			.describe(
				'Optional. Restrict results to transactions belonging to this lead.',
			),
		transactionType: z
			.enum(['Purchase', 'Listing', 'Lease', 'Other', 'All'])
			.optional()
			.describe(
				'Optional. Filter by transaction type: Purchase, Listing, Lease, Other, or All to return every type in a single call.',
			),
	}),
	'transactions.listPipelines': z.strictObject({}),
	'transactions.listForLead': z.strictObject({
		leadId: id.describe(
			"Lead ID. Must belong to the caller's team and be manageable by the caller.",
		),
	}),
	'transactions.get': z.strictObject({
		leadId: id.describe('Lead ID. Must be manageable by the caller.'),
		transactionId: id.describe('Transaction ID.'),
	}),
	'transactions.create': z.strictObject({
		leadId: id.describe('Lead ID. Must be manageable by the caller.'),
		body: leadTransactionInput,
	}),
	'transactions.update': z.strictObject({
		leadId: id.describe('Lead ID. Must be manageable by the caller.'),
		transactionId: id.describe('Transaction ID.'),
		body: z.strictObject({
			transactionName: z
				.string()
				.optional()
				.describe('Property address or deal name.'),
			leadName: z
				.string()
				.optional()
				.describe('Name of the lead this transaction belongs to.'),
			assignedAgent: id
				.optional()
				.describe('User ID of the agent this transaction is assigned to.'),
			transactionType: z
				.enum(['Purchase', 'Listing', 'Lease', 'Other'])
				.optional()
				.describe(
					"Transaction type. Values not matching the team's configured pipeline types fall back silently to the first pipeline (typically 'Purchase / Pre-contract'); always pass a valid type to avoid this silent behavior.",
				),
			homePrice: z
				.number()
				.optional()
				.describe('Home price of the transaction.'),
			transactionStatus: z
				.string()
				.optional()
				.describe(
					"Transaction status name. Must match one of the statuses configured in the team's pipeline for the given transactionType; unmatched values silently fall back to the first status of that type.",
				),
			expectedCloseDate: id
				.optional()
				.describe(
					'Expected close date, in milliseconds since Unix epoch (UTC).',
				),
			closeDate: id
				.optional()
				.describe('Actual close date, in milliseconds since Unix epoch (UTC).'),
			commissionRate: z
				.number()
				.optional()
				.describe(
					'Commission rate, expressed as a percentage (e.g. 3 for 3%).',
				),
			gci: z
				.number()
				.optional()
				.describe('Gross Commission Income (GCI) of the transaction.'),
			teamRevenue: z
				.number()
				.optional()
				.describe('Portion of the GCI attributed to the team.'),
			agentRevenue: z
				.number()
				.optional()
				.describe('Portion of the GCI attributed to the agent.'),
			appointmentDate: id
				.optional()
				.describe('Appointment date, in milliseconds since Unix epoch (UTC).'),
			agreementSignedDate: id
				.optional()
				.describe(
					'Agreement-signed date, in milliseconds since Unix epoch (UTC).',
				),
			offerDate: id
				.optional()
				.describe('Offer date, in milliseconds since Unix epoch (UTC).'),
			contractDate: id
				.optional()
				.describe('Contract date, in milliseconds since Unix epoch (UTC).'),
			appraisalDate: id
				.optional()
				.describe('Appraisal date, in milliseconds since Unix epoch (UTC).'),
			homeInspectionDate: id
				.optional()
				.describe(
					'Home-inspection date, in milliseconds since Unix epoch (UTC).',
				),
			escrowDate: id
				.optional()
				.describe('Escrow date, in milliseconds since Unix epoch (UTC).'),
			expiration: id
				.optional()
				.describe(
					'Expiration date (listing / contract), in milliseconds since Unix epoch (UTC).',
				),
			customFields: z
				.array(customFieldRequestInput)
				.optional()
				.describe(
					"Custom field values; full-coverage update or insertion. See GET /v1.0/transaction/customfields for the team's custom field definitions.",
				),
			commissions: commissionsInput
				.optional()
				.describe('Commission structure (preSplit / split / postSplit).'),
		}),
	}),
	'transactions.getAddress': z.strictObject({
		leadId: id.describe('Lead ID. Must be manageable by the caller.'),
		transactionId: id.describe('Transaction ID.'),
	}),
	'transactions.replaceAddress': z.strictObject({
		leadId: id.describe('Lead ID. Must be manageable by the caller.'),
		body: leadTransactionPropertyAddressInput,
	}),
	'transactions.listCustomFields': z.strictObject({}),
	'transactions.createCustomField': z.strictObject({
		body: transactionCustomFieldRequestInput,
	}),
	'transactions.listFieldGroups': z.strictObject({
		type: z.number().int().describe('Transaction type to list groups for.'),
	}),
	'listings.search': z.strictObject({
		userId: id.optional(),
		listingId: id.optional(),
		nextPageKey: z.string().optional(),
		soldNextPageKey: z.string().optional(),
		mlsListingIds: id.optional(),
		street: z.string().optional(),
		limit: z.number().int().optional(),
		soldListingId: id.optional(),
		officeListings: z.boolean().optional(),
		agentListings: z.boolean().optional(),
		buildingName: z.string().optional(),
		buildingAddress: z.string().optional(),
		showCondition: z.boolean().optional(),
	}),
	'savedSearches.list': z.strictObject({
		leadId: id.describe(
			'ID of the lead whose saved searches to list. Starts at 1.',
		),
		source: z
			.string()
			.optional()
			.describe(
				'Comma separated origins to keep: AGENT_CREATED, LEAD_CREATED, SYSTEM_CREATED.',
			),
		includeInactive: z
			.boolean()
			.optional()
			.describe('Include searches whose alerts are switched off.'),
	}),
	'savedSearches.create': z.strictObject({
		leadId: id.describe(
			'ID of the lead to create the saved search for. Starts at 1.',
		),
		body: savedSearchWriteRequestInput,
	}),
	'savedSearches.update': z.strictObject({
		leadId: id.describe(
			'ID of the lead the saved search belongs to. Starts at 1.',
		),
		savedSearchId: id.describe(
			'ID of the saved search to update. Starts at 1.',
		),
		body: savedSearchWriteRequestInput,
	}),
	'savedSearches.delete': z.strictObject({
		leadId: id.describe(
			'ID of the lead the saved search belongs to. Starts at 1.',
		),
		savedSearchId: id.describe(
			'ID of the saved search to delete. Starts at 1.',
		),
	}),
	'savedSearches.pause': z.strictObject({
		leadId: id.describe('ID of the lead whose alerts to pause. Starts at 1.'),
		body: savedSearchPauseRequestInput,
	}),
	'savedSearches.resume': z.strictObject({
		leadId: id.describe('ID of the lead whose alerts to resume. Starts at 1.'),
		body: savedSearchResumeRequestInput,
	}),
	'routing.listRules': z.strictObject({
		type: z.enum(['1', '2', '4']).describe('Routing business type.'),
		roleId: id
			.optional()
			.describe('Role ID. Required when type = 4 (ASSISTANT_LEAD).'),
	}),
	'routing.updateRule': z.strictObject({
		type: z.enum(['1', '2', '4']).describe('Routing business type.'),
		body: routingRuleRequestInput,
	}),
	'routing.getDefaultRule': z.strictObject({
		type: z.enum(['1', '2', '4']).describe('Routing business type.'),
		roleId: id
			.optional()
			.describe('Role ID. Required when type = 4 (ASSISTANT_LEAD).'),
	}),
	'routing.updateDefaultRule': z.strictObject({
		type: z.enum(['1', '2', '4']).describe('Routing business type.'),
		body: supplementRoutingRuleRequestInput,
	}),
	'routing.listRoles': z.strictObject({}),
	'routing.listMembers': z.strictObject({
		type: z.enum(['1', '2', '4']).describe('Routing business type.'),
		roleId: id
			.optional()
			.describe('Role ID. Required when type = 4 (ASSISTANT_LEAD).'),
	}),
	'massActions.create': z.strictObject({ body: createMassActionRequestInput }),
	'massActions.get': z.strictObject({
		planId: id.describe(
			'ID of the plan, from the create response. Starts at 1.',
		),
		showParams: z
			.boolean()
			.optional()
			.describe("Include the plan's original params/filter in the response."),
	}),
	'salesAgents.list': z.strictObject({}),
	'salesAgents.getQuota': z.strictObject({}),
	'salesAgents.getForLead': z.strictObject({ leadId: id.describe('Lead ID') }),
	'salesAgents.listWorkingLeads': z.strictObject({
		limit: z
			.string()
			.optional()
			.describe('Page size, 1 to 100; offset + limit must not exceed 10000'),
		offset: z
			.string()
			.optional()
			.describe(
				'Start index of the responded leads, 0 or more; offset + limit must not exceed 10000',
			),
	}),
	'salesAgents.assignLeads': z.strictObject({
		body: assignWorkingLeadsRequestV2Input,
	}),
	'salesAgents.stopLead': z.strictObject({ leadId: id.describe('Lead ID') }),
	'ai.prepareInsight': z.strictObject({
		body: generatePrepareInsightRequestInput,
	}),
	'ai.listLeadAnalyses': z.strictObject({
		pageNum: z.number().int().optional(),
		pageSize: z.number().int().optional(),
	}),
	'ai.analyzeLeads': z.strictObject({ body: createLeadAnalysisRequestInput }),
	'ai.getCallSummary': z.strictObject({
		callRecordId: id.describe(
			'ID of the call recording whose summary to retrieve.',
		),
	}),
	'ai.generateCallSummary': z.strictObject({
		body: generateCallSummaryRequestInput,
	}),
	'ai.generateCallScript': z.strictObject({
		body: generateCallScriptRequestInput,
	}),
	'vendors.list': z.strictObject({}),
	'webhookSubscriptions.list': z.strictObject({}),
	'webhookSubscriptions.create': z.strictObject({ body: webhookRequestInput }),
	'webhookSubscriptions.rotateSecret': z.strictObject({
		subscribeId: id.describe('ID of the webhook to rotate. Starts at 1.'),
	}),
	'webhookSubscriptions.delete': z.strictObject({
		subscribeId: id.describe(
			'ID of the webhook subscription to delete. Starts at 1.',
		),
	}),
	'websiteAudit.getOverview': z.strictObject({}),
	'websiteAudit.listPages': z.strictObject({
		landing: z
			.boolean()
			.optional()
			.describe('true lists the live landing pages instead of the menu pages.'),
		keyword: z
			.string()
			.optional()
			.describe(
				'With landing=true: part of the name or address, at most 100 characters.',
			),
		page: z.number().int().optional().describe('Page number, from 1.'),
		size: z.number().int().optional().describe('Page size, clamped to 1-50.'),
	}),
	'websiteAudit.getPage': z.strictObject({
		pageId: id.describe('Page id, as listed by the pages endpoint.'),
	}),
	'websiteAudit.getSeoSettings': z.strictObject({}),
	'websiteAudit.getStructure': z.strictObject({}),
	'websiteAudit.getTechnicalFiles': z.strictObject({}),
	'websiteAudit.getIntegrations': z.strictObject({}),
	'websitePages.updateSeo': z.strictObject({
		body: websitePageSeoUpdateRequestInput,
	}),
	'featureAreas.list': z.strictObject({
		page: z.number().int().optional().describe('Page number, from 1.'),
		size: z.number().int().optional().describe('Page size, 1-100.'),
	}),
	'featureAreas.create': z.strictObject({
		body: websiteFeatureAreaCreateRequestInput,
	}),
	'featureAreas.get': z.strictObject({
		featureAreaId: id.describe('Feature Area id.'),
	}),
	'featureAreas.listPages': z.strictObject({
		featureAreaId: id.describe('Feature Area id.'),
	}),
	'websiteAnalytics.getTraffic': z.strictObject({
		siteId: id.optional().describe('Website to read.'),
		startDate: z
			.string()
			.optional()
			.describe(
				"First day of the period, yyyy-MM-dd, in the agent's CRM time zone.",
			),
		endDate: z
			.string()
			.optional()
			.describe('Last day of the period, yyyy-MM-dd.'),
	}),
	'websiteAnalytics.getTrafficTrend': z.strictObject({
		siteId: id.optional().describe('Website to read.'),
		startDate: z
			.string()
			.optional()
			.describe(
				"First day of the period, yyyy-MM-dd, in the agent's CRM time zone.",
			),
		endDate: z
			.string()
			.optional()
			.describe('Last day of the period, yyyy-MM-dd.'),
	}),
	'websiteAnalytics.getTrafficByPageType': z.strictObject({
		siteId: id.optional().describe('Website to read.'),
		startDate: z
			.string()
			.optional()
			.describe(
				"First day of the period, yyyy-MM-dd, in the agent's CRM time zone.",
			),
		endDate: z
			.string()
			.optional()
			.describe('Last day of the period, yyyy-MM-dd.'),
	}),
	'websiteAnalytics.getPageViewsByDevice': z.strictObject({
		siteId: id.optional().describe('Website to read.'),
		startDate: z
			.string()
			.optional()
			.describe(
				"First day of the period, yyyy-MM-dd, in the agent's CRM time zone.",
			),
		endDate: z
			.string()
			.optional()
			.describe('Last day of the period, yyyy-MM-dd.'),
	}),
	'websiteAnalytics.getVisitorTypes': z.strictObject({
		siteId: id.optional().describe('Website to read.'),
		startDate: z
			.string()
			.optional()
			.describe(
				"First day of the period, yyyy-MM-dd, in the agent's CRM time zone.",
			),
		endDate: z
			.string()
			.optional()
			.describe('Last day of the period, yyyy-MM-dd.'),
	}),
	'websiteAnalytics.getVisitorsBySource': z.strictObject({
		siteId: id.optional().describe('Website to read.'),
		startDate: z
			.string()
			.optional()
			.describe(
				"First day of the period, yyyy-MM-dd, in the agent's CRM time zone.",
			),
		endDate: z
			.string()
			.optional()
			.describe('Last day of the period, yyyy-MM-dd.'),
	}),
	'websiteAnalytics.getActivityBySource': z.strictObject({
		siteId: id.optional().describe('Website to read.'),
		startDate: z
			.string()
			.optional()
			.describe(
				"First day of the period, yyyy-MM-dd, in the agent's CRM time zone.",
			),
		endDate: z
			.string()
			.optional()
			.describe('Last day of the period, yyyy-MM-dd.'),
	}),
	'websiteAnalytics.getActivityByHour': z.strictObject({
		siteId: id.optional().describe('Website to read.'),
		startDate: z
			.string()
			.optional()
			.describe(
				"First day of the period, yyyy-MM-dd, in the agent's CRM time zone.",
			),
		endDate: z
			.string()
			.optional()
			.describe('Last day of the period, yyyy-MM-dd.'),
	}),
	'websiteLeads.list': z.strictObject({
		siteId: id.optional().describe('Website to read.'),
		startDate: z
			.string()
			.optional()
			.describe(
				"First day of the period, yyyy-MM-dd, in the agent's CRM time zone.",
			),
		endDate: z
			.string()
			.optional()
			.describe('Last day of the period, yyyy-MM-dd.'),
		inquiryType: z
			.string()
			.optional()
			.describe(
				'Only leads whose latest inquiry is of this type: registration, message, showing_request, form_submit or valuation.',
			),
		keyword: z
			.string()
			.optional()
			.describe('Only leads whose name, email or phone contains this text.'),
		cursor: z
			.string()
			.optional()
			.describe('nextCursor of the previous page; omit for the first page.'),
		limit: z.number().int().optional().describe('Items per page, 1-50.'),
	}),
	'websiteLeads.listActivities': z.strictObject({
		leadId: id.describe('CRM lead id, e.g. from List website leads.'),
		siteId: id.optional().describe('Website to read.'),
		startDate: z
			.string()
			.optional()
			.describe(
				"First day of the period, yyyy-MM-dd, in the agent's CRM time zone.",
			),
		endDate: z
			.string()
			.optional()
			.describe('Last day of the period, yyyy-MM-dd.'),
		type: z
			.string()
			.optional()
			.describe(
				'Only this activity type: view_listing, favorite, search, saved_search, showing_request, message, form_submit, valuation or registration.',
			),
		cursor: z
			.string()
			.optional()
			.describe('nextCursor of the previous page; omit for the first page.'),
		limit: z.number().int().optional().describe('Items per page, 1-50.'),
	}),
	'websitePages.get': z.strictObject({
		pageId: id.describe('Page id, as listed by Audit pages.'),
		version: z
			.string()
			.optional()
			.describe(
				"published (default): the live page. draft: the page as the site's draft has it, which is the live page where the draft did not change it; read this before editing.",
			),
	}),
	'websitePages.getModule': z.strictObject({
		pageId: id.describe('Page id, as listed by Audit pages.'),
		index: z
			.number()
			.int()
			.describe('Position of the module on the page, from 0.'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated dot paths inside the module to return in full, for example data.css,data.html; at most 20.',
			),
		version: z
			.string()
			.optional()
			.describe(
				"published (default): the live page. draft: the page as the site's draft has it, which is the live page where the draft did not change it; read this before editing.",
			),
	}),
	'websitePages.create': z.strictObject({ body: pageOperationRequestInput }),
	'websitePages.edit': z.strictObject({
		pageId: id.describe('Page id, as listed by Audit pages.'),
		body: editPageRequestInput,
	}),
	'websitePages.rename': z.strictObject({
		pageId: id.describe('Page id, as listed by Audit pages.'),
		body: pageOperationRequestInput,
	}),
	'websitePages.duplicate': z.strictObject({
		pageId: id.describe('Page id, as listed by Audit pages.'),
		body: pageOperationRequestInput,
	}),
	'websitePages.delete': z.strictObject({
		pageId: id.describe('Page id, as listed by Audit pages.'),
	}),
	'websitePages.updateCode': z.strictObject({
		pageId: id.describe('Page id, as listed by Audit pages.'),
		body: pageOperationRequestInput,
	}),
	'websitePages.createLandingPage': z.strictObject({
		body: pageOperationRequestInput,
	}),
	'websiteDraft.listTemplates': z.strictObject({}),
	'websiteDraft.listGuides': z.strictObject({}),
	'websiteDraft.getGuide': z.strictObject({
		module: z.string().describe('guides, or a module name such as md-hero.'),
		doc: z
			.string()
			.describe("A guide topic, overview, or one of the module's variants."),
	}),
	'websiteDraft.get': z.strictObject({}),
	'websiteDraft.publish': z.strictObject({}),
	'websiteDraft.discard': z.strictObject({}),
	'websiteDraft.getTheme': z.strictObject({}),
	'websiteDraft.updateTheme': z.strictObject({ body: siteThemeEditInput }),
	'websiteDraft.listFonts': z.strictObject({}),
	'websiteDraft.getPart': z.strictObject({
		source: z.string().describe('header, footer, logo or menu.'),
	}),
	'websiteDraft.editPart': z.strictObject({
		source: z.string().describe('header, footer or logo.'),
		body: sitePartEditInput,
	}),
	'websiteDraft.editMenu': z.strictObject({ body: menuEditInput }),
	'websiteDraft.getCode': z.strictObject({}),
	'websiteDraft.replaceCode': z.strictObject({ body: siteCodeEditInput }),
	'blogPosts.list': z.strictObject({
		status: z
			.string()
			.optional()
			.describe('all (default), draft, published or scheduled.'),
		keyword: z
			.string()
			.optional()
			.describe('Words in the title; needs a status other than all.'),
		page: z.number().int().optional().describe('Page number from 1.'),
		size: z.number().int().optional().describe('1-50, default 20.'),
	}),
	'blogPosts.get': z.strictObject({
		postId: id.describe('Post id, as listed by Blog posts.'),
	}),
	'blogPosts.listCategories': z.strictObject({}),
	'blogPosts.saveDraft': z.strictObject({
		body: z.strictObject({
			title: z.string().optional().describe('Required for a new post.'),
			content: z
				.string()
				.optional()
				.describe(
					'The post body as HTML; required for a new post. Scripts, forms and event handlers are removed.',
				),
			slug: z
				.string()
				.optional()
				.describe('The address under /blog/, lower case with hyphens.'),
			author: z
				.string()
				.optional()
				.describe("The byline; defaults to the website owner's name."),
			featuredImage: z
				.string()
				.optional()
				.describe('Cover image URL (https); defaults to the site logo.'),
			imageAltText: z
				.string()
				.optional()
				.describe('Alt text of the cover image.'),
			showFeatureImage: z
				.boolean()
				.optional()
				.describe('Whether the post page shows the cover image.'),
			categoryIds: z
				.array(id)
				.optional()
				.describe(
					'Category ids from Blog categories; an empty list clears them.',
				),
			seoTitle: z
				.string()
				.optional()
				.describe('SEO title; may use variables such as {{Blog Title}}.'),
			seoDescription: z.string().optional().describe('Meta description.'),
			seoKeyword: z
				.string()
				.optional()
				.describe('Meta keywords, comma separated.'),
		}),
	}),
	'blogPosts.unpublish': z.strictObject({
		postId: id.describe('Post id, as listed by Blog posts.'),
	}),
	'blogPosts.delete': z.strictObject({
		postId: id.describe('Post id, as listed by Blog posts.'),
	}),
	'websiteBuild.getStatus': z.strictObject({
		target: z
			.string()
			.optional()
			.describe(
				'A target value from the build targets: site: for an existing website, new for the package without one.',
			),
	}),
	'websiteBuild.listTemplates': z.strictObject({
		target: z
			.string()
			.describe(
				'A target value from the build targets: site: for an existing website, new for the package without one.',
			),
		style: z
			.string()
			.optional()
			.describe(
				"Only templates of this style, as named by a template's styles.",
			),
	}),
	'websiteBuild.getUpgrade': z.strictObject({
		target: z
			.string()
			.optional()
			.describe(
				'What was refused, as Build targets writes it: site: for a website, new for a package without a website.',
			),
	}),
	'websiteBuild.preview': z.strictObject({
		target: z
			.string()
			.describe(
				'A target value from the build targets: site: for an existing website, new for the package without one.',
			),
		templateId: id
			.optional()
			.describe(
				'A templateId from Build templates; omit to let the build pick a template from the profile.',
			),
	}),
	'websiteBuild.collectProfile': z.strictObject({
		body: buildTargetRequestInput,
	}),
	'websiteBuild.updateProfile': z.strictObject({
		body: updateBuildProfileRequestInput,
	}),
	'websiteBuild.start': z.strictObject({ body: startBuildRequestInput }),
	'leads.createAndWelcome': z.strictObject({
		body: z.strictObject({
			cannotText: z
				.boolean()
				.optional()
				.describe('false: can send message to the lead'),
			cannotCall: z
				.boolean()
				.optional()
				.describe('false: can call to the lead'),
			cannotEmail: z
				.boolean()
				.optional()
				.describe('false: can email to the lead'),
			firstName: z
				.string()
				.describe(
					'The first/given name of the lead Caution: Max limit 30 characters.',
				),
			lastName: z
				.string()
				.optional()
				.describe(
					'The last/family name of the lead Caution: Max limit 30 characters.',
				),
			emails: z
				.array(z.string())
				.optional()
				.describe('A list of email addresses associated with the lead'),
			phones: z
				.array(z.string())
				.optional()
				.describe('A list of phone numbers associated with the lead.'),
			leadTypes: z
				.array(z.number().int())
				.optional()
				.describe('Types of lead, expressed by ID.'),
			assignedUserId: id
				.optional()
				.describe(
					'ID of the agent to directly assign this lead to. When provided, automatic lead routing is skipped. When omitted or empty, the lead is routed automatically based on routing rules.',
				),
			referredBy: z.string().optional().describe('The referee of the lead'),
			stage: z
				.string()
				.optional()
				.describe('The stage the lead is in, less than 20 characters'),
			segments: z
				.array(z.string())
				.optional()
				.describe('The segments the lead is in.'),
			tags: z
				.array(z.string())
				.optional()
				.describe('The tags associated with the lead.'),
			tagsAdd: z
				.array(z.string())
				.optional()
				.describe('The tags associated with the lead.'),
			source: z.string().optional().describe('The source of the lead'),
			inquiry: leadInquiryInput.optional().describe('LeadInquirys'),
			property: leadPropertyInput
				.optional()
				.describe('Lead property or mailing address details'),
			unsubscription: z
				.boolean()
				.optional()
				.describe('Unsubscription the email'),
			welcomeEmail: z.boolean().optional().describe('send Welcome Email.'),
			leadAlert: z.boolean().optional().describe('send new lead alert email.'),
			customAttributeList: z
				.array(customAttributeInput)
				.optional()
				.describe('User customized field'),
			birthday: z
				.string()
				.optional()
				.describe('The birthday of the lead(pattern:MMM d, yyyy)'),
			assignGroupId: id
				.optional()
				.describe(
					'Specifies which routing rule scope to apply when automatic lead routing is triggered (i.e., assignedUserId is not provided).',
				),
			buyingTimeFrame: z
				.string()
				.optional()
				.describe(
					'buying time frame, 1-3, 3-6, 6-12, 12+, Just Looking, Refinancing.',
				),
			preQual: z.string().optional().describe('Pre-qual, Yes or No.'),
			houseToSell: z.string().optional().describe('House to Sell, Yes or No.'),
			fthb: z.string().optional().describe('first time home buyer, Yes or No.'),
			withBuyerAgent: z
				.string()
				.optional()
				.describe('With buyer Agent, Yes or No.'),
			sellingTimeFrame: z
				.string()
				.optional()
				.describe(
					'selling time frame, 1-3, 3-6, 6-12, 12+, Just Looking, Refinancing.',
				),
			mortgage: z.string().optional().describe('Mortgage, Yes or No.'),
			buyHouse: z.string().optional().describe('Buy a house, Yes or No.'),
			withListingAgent: z
				.string()
				.optional()
				.describe('With listing agent, Yes or No.'),
			leadTransaction: leadTransactionInput.optional(),
			leadFamilyMemberList: z
				.array(leadFamilyMemberInput)
				.optional()
				.describe('A list of family members associated with the lead.'),
			language: z
				.string()
				.optional()
				.describe(
					"The lead's abbreviated language, en, fr, de, es, zh-CN, zh-TW, ja",
				),
			country: z
				.string()
				.optional()
				.describe(
					"Country of the lead's market, used only by lead routing to match the country of routing rules; applies to all lead types and is only supported on lead creation.",
				),
			content: z.string().optional().describe('Note content'),
			isPin: z.boolean().optional().describe('Pin this note or not'),
			ownershipId: id
				.optional()
				.describe(
					'The entity ID for the ownership scope. Ignored when ownershipScope is TEAM.',
				),
			ownershipScope: z
				.string()
				.optional()
				.describe(
					'Controls the visibility scope of the lead. TEAM — Account-wide: visible to all users in this Lofty client account. OFFICE — visible only within the specified office (requires ownershipId). PERSONAL — visible only to the specified agent (requires ownershipId). Note: ownershipScope = TEAM refers to the entire client account (the organization), not the Lofty "Team add-on" product.',
				),
			defaultInquiryParam: z.boolean().optional(),
			specifiedAssignGroupId: z.boolean().optional(),
			pondId: id
				.optional()
				.describe(
					'ID of the lead pond to put this lead into, as returned by GET /v1.0/team-features/lead-ponds. When provided, automatic lead routing is skipped and the lead has no agent assignee.',
				),
		}),
	}),
	'leads.replaceTags': z.strictObject({
		leadId: id.describe('ID of the lead to update. Starts at 1.'),
		body: z.strictObject({
			tags: z
				.array(z.string())
				.optional()
				.describe('The tags associated with the lead.'),
			clearAllTags: z
				.boolean()
				.optional()
				.describe(
					'Set to true to remove ALL tags from the lead. Takes precedence over tags / tagsAdd / tagsRemove.',
				),
		}),
	}),
	'leads.updateAndMerge': z.strictObject({
		leadId: id.describe('ID of the lead to update. Starts at 1.'),
		body: z.strictObject({
			cannotText: z
				.boolean()
				.optional()
				.describe('false: can send message to the lead'),
			cannotCall: z
				.boolean()
				.optional()
				.describe('false: can call to the lead'),
			cannotEmail: z
				.boolean()
				.optional()
				.describe('false: can email to the lead'),
			firstName: z
				.string()
				.optional()
				.describe(
					'The first/given name of the lead Caution: Max limit 30 characters.',
				),
			lastName: z
				.string()
				.optional()
				.describe(
					'The last/family name of the lead Caution: Max limit 30 characters.',
				),
			emails: z
				.array(z.string())
				.optional()
				.describe('A list of email addresses associated with the lead'),
			phones: z
				.array(z.string())
				.optional()
				.describe('A list of phone numbers associated with the lead.'),
			leadTypes: z
				.array(z.number().int())
				.optional()
				.describe('Types of lead, expressed by ID.'),
			assignedUserId: id
				.optional()
				.describe('Id of the agent assigned to this contact'),
			referredBy: z.string().optional().describe('The referee of the lead'),
			stage: z
				.string()
				.optional()
				.describe('The stage the lead is in, less than 20 characters'),
			segments: z
				.array(z.string())
				.optional()
				.describe(
					'The segments the lead is in Caution: Max limit 30 characters.If you exceed the limit,the import will success , but only import 30 characters in front.',
				),
			tagsAdd: z
				.array(z.string())
				.optional()
				.describe('The tags associated with the lead.'),
			source: z.string().optional().describe('The source of the lead'),
			inquiry: leadInquiryInput.optional().describe('LeadInquirys'),
			property: leadPropertyInput
				.optional()
				.describe('Lead property or mailing address details'),
			customAttributeList: z
				.array(customAttributeInput)
				.optional()
				.describe('User customized field'),
			birthday: z
				.string()
				.optional()
				.describe('The birthday of the lead(pattern:MMM d, yyyy)'),
			buyingTimeFrame: z
				.string()
				.optional()
				.describe(
					'buying time frame, 1-3, 3-6, 6-12, 12+, Just Looking, Refinancing.',
				),
			preQual: z.string().optional().describe('Pre-qual, Yes or No.'),
			houseToSell: z.string().optional().describe('House to Sell, Yes or No.'),
			fthb: z.string().optional().describe('first time home buyer, Yes or No.'),
			withBuyerAgent: z
				.string()
				.optional()
				.describe('With buyer Agent, Yes or No.'),
			sellingTimeFrame: z
				.string()
				.optional()
				.describe(
					'selling time frame, 1-3, 3-6, 6-12, 12+, Just Looking, Refinancing.',
				),
			mortgage: z.string().optional().describe('Mortgage, Yes or No.'),
			buyHouse: z.string().optional().describe('Buy a house, Yes or No.'),
			withListingAgent: z
				.string()
				.optional()
				.describe('With listing agent, Yes or No.'),
			leadFamilyMemberList: z
				.array(leadFamilyMemberInput)
				.optional()
				.describe('A list of family members associated with the lead.'),
			language: z
				.string()
				.optional()
				.describe(
					"The lead's abbreviated language, en, fr, de, es, zh-CN, zh-TW, ja",
				),
			unsubscription: z
				.boolean()
				.optional()
				.describe('Unsubscription the email'),
			leadTransaction: leadTransactionInput.optional(),
			tagsRemove: z
				.array(z.string())
				.optional()
				.describe(
					'Tags to remove from the lead, by literal name. Names are matched literally, so a tag named "" is removed like any other. To remove ALL tags use the clearAllTags flag instead.',
				),
		}),
	}),
	'leads.setVisibility': z
		.strictObject({
			leadId: id.describe('ID of the lead to update. Starts at 1.'),
			body: z.strictObject({
				isHidden: z.boolean().optional().describe('The lead is hidden or not'),
				ownershipId: id
					.optional()
					.describe(
						'The entity ID for the ownership scope. Ignored when ownershipScope is TEAM.',
					),
				ownershipScope: z
					.string()
					.optional()
					.describe(
						'Controls the visibility scope of the lead. TEAM — Account-wide: visible to all users in this Lofty client account. OFFICE — visible only within the specified office (requires ownershipId). PERSONAL — visible only to the specified agent (requires ownershipId). Note: TEAM refers to the entire client account (the organization), not the Lofty "Team add-on" product.',
					),
			}),
		})
		.refine(
			(v) =>
				v.body.ownershipScope === undefined ||
				v.body.ownershipScope === 'TEAM' ||
				v.body.ownershipId !== undefined,
			{
				message: 'OFFICE and PERSONAL need an ownershipId',
				path: ['body', 'ownershipId'],
			},
		),
	'blogPosts.edit': z.strictObject({
		body: z.strictObject({
			postId: id.describe('The post to change; leave out to create one.'),
			title: z.string().optional().describe('Required for a new post.'),
			content: z
				.string()
				.optional()
				.describe(
					'The post body as HTML; required for a new post. Scripts, forms and event handlers are removed.',
				),
			slug: z
				.string()
				.optional()
				.describe('The address under /blog/, lower case with hyphens.'),
			author: z
				.string()
				.optional()
				.describe("The byline; defaults to the website owner's name."),
			featuredImage: z
				.string()
				.optional()
				.describe('Cover image URL (https); defaults to the site logo.'),
			imageAltText: z
				.string()
				.optional()
				.describe('Alt text of the cover image.'),
			showFeatureImage: z
				.boolean()
				.optional()
				.describe('Whether the post page shows the cover image.'),
			categoryIds: z
				.array(id)
				.optional()
				.describe(
					'Category ids from Blog categories; an empty list clears them.',
				),
			seoTitle: z
				.string()
				.optional()
				.describe('SEO title; may use variables such as {{Blog Title}}.'),
			seoDescription: z.string().optional().describe('Meta description.'),
			seoKeyword: z
				.string()
				.optional()
				.describe('Meta keywords, comma separated.'),
		}),
	}),
	'blogPosts.publish': z
		.strictObject({
			body: z.strictObject({
				postId: id
					.optional()
					.describe('The post to change; leave out to create one.'),
				title: z.string().optional().describe('Required for a new post.'),
				content: z
					.string()
					.optional()
					.describe(
						'The post body as HTML; required for a new post. Scripts, forms and event handlers are removed.',
					),
				publish: z
					.enum(['now', 'schedule'])
					.describe('now publishes at once. schedule publishes at publishAt.'),
				publishAt: id
					.optional()
					.describe(
						'With publish=schedule: when to publish, epoch milliseconds, in the future.',
					),
			}),
		})
		.refine(
			(v) =>
				v.body.postId !== undefined || Boolean(v.body.title && v.body.content),
			{
				message:
					'Give the postId of a post, or a title and content for a new one',
				path: ['body'],
			},
		),
} as const;
export const loftyEndpointOutputSchemas = {
	'users.current': UserResponse.extend({ id: number }),
	'members.list': MemberListResponse.extend({ members: z.array(UserResponse) }),
	'members.getByEmail': UserResponse,
	'organization.get': OrganizationInfo,
	'organization.listPermissionProfiles': z.array(PermissionProfile),
	'organization.updateCompany': OrganizationOpResponse,
	'offices.create': OrganizationOpResponse,
	'offices.update': OrganizationOpResponse,
	'agents.create': AddAgentResponse,
	'agents.reactivate': ApiCommonResponse,
	'agents.deactivate': ApiCommonResponse,
	'agents.addTags': AddAgentTagResponse,
	'leads.list': LeadListResponse.extend({ leads: z.array(LeadResponse) }),
	'leads.get': LeadResponse,
	'leads.create': LeadIdResponse,
	'leads.update': LeadIdResponse,
	'leads.trash': map,
	'leads.addProperty': LeadIdResponse,
	'leads.setInquiry': LeadIdResponse,
	'leads.assign': LeadIdResponse,
	'leads.previewRouting': z.array(LeadCustomRoleAssigneeInfo),
	'leads.logWebsiteActivity': LeadIdResponse,
	'leads.listWebsiteActivities': z.array(LeadActivity),
	'leads.listTimeline': ActivityListResponse.extend({
		activities: z.array(ActivityItem),
	}),
	'leads.listChangeLog': SystemLogPageResponse.extend({
		timeLines: z.array(SystemLogResponse),
	}),
	'leadSettings.listTags': z.array(UserLeadTag),
	'leadSettings.listCustomFields': z.array(CustomAttribute),
	'leadSettings.createCustomField': z.string(),
	'leadSettings.listPipelines': PipelineListResponse.extend({
		pipelines: z.array(PipelineResponse),
	}),
	'leadPonds.list': z.array(LeadPond),
	'leadPonds.get': LeadPond,
	'notes.list': NoteListResponse.extend({ notes: z.array(NoteResponse) }),
	'notes.get': NoteSingleResponse,
	'notes.create': NoteIdResponse,
	'notes.update': z.null(),
	'notes.delete': z.null(),
	'tasks.listForLead': TaskV2ListResponse.extend({
		tasks: z.array(TaskResponseV2),
	}),
	'tasks.listMine': TaskV2ListResponse.extend({
		tasks: z.array(TaskResponseV2),
	}),
	'tasks.get': TaskV2SingleResponse,
	'tasks.create': TaskV2IdResponse,
	'tasks.update': MessageResponse,
	'tasks.finish': MessageResponse,
	'tasks.reopen': MessageResponse,
	'tasks.delete': MessageResponse,
	'calendar.list': CalendarListResponseEnvelope,
	'calendar.get': CalendarItemResponseEnvelope,
	'calendar.create': CreateCalendarResponseEnvelope,
	'calendar.update': CalendarMessageResponseEnvelope,
	'calendar.finish': CalendarMessageResponseEnvelope,
	'calendar.reopen': CalendarMessageResponseEnvelope,
	'calendar.delete': CalendarMessageResponseEnvelope,
	'calendar.listAvailableSlots': AvailableMeetingsResponseEnvelope,
	'showings.list': ShowingListResponseEnvelope,
	'showings.get': ShowingItemResponseEnvelope,
	'showings.create': ShowingCreateResponseEnvelope,
	'showings.update': ShowingItemResponseEnvelope,
	'showings.cancel': ShowingItemResponseEnvelope,
	'showings.listFeedback': ShowingFeedbackListResponseEnvelope.extend({
		data: z.array(ShowingFeedbackV2),
	}),
	'showings.addFeedback': ShowingFeedbackItemResponseEnvelope,
	'messages.sendSms': SmsResponse,
	'messages.sendEmail': EmailSendResponse,
	'messages.sendTaskReminder': MessageResponse,
	'messages.sendSmsToAgent': MessageResponse,
	'messages.sendEmailToAgent': MessageResponse,
	'messages.sendOpportunityAlert': SendOpportunityNotificationResponse,
	'communications.searchByAgent': CommunicationCursorPage.extend({
		data: z.array(CommunicationResponse),
	}),
	'communications.getText': TextResponse,
	'communications.getEmail': EmailResponse,
	'communications.getCall': CallResponse,
	'communications.listTexts': CommunicationTextListResponse.extend({
		texts: z.array(TextResponse),
	}),
	'communications.listEmails': CommunicationEmailListResponse.extend({
		emails: z.array(EmailResponse),
	}),
	'communications.listCalls': CommunicationCallV2ListResponse.extend({
		calls: z.array(CallHistory),
	}),
	'calls.list': CallListResponseV1.extend({ calls: z.array(CallResponse) }),
	'calls.get': CallDetailResponse,
	'calls.getRecordingUrl': CallUrlResponse,
	'manualLogs.list': LogTypeListResponse.extend({
		logType: z.array(LogTypeResponse),
	}),
	'manualLogs.get': LogTypeSingleResponse,
	'manualLogs.create': LogTypeSingleResponse,
	'manualLogs.delete': z.null(),
	'transactions.search': TransactionV2PageResponse.extend({
		pageData: z.array(TransactionV2Item),
	}),
	'transactions.listPipelines': TransactionPipelinesV2Response.extend({
		pipelines: z.array(PipelineV2Item),
	}),
	'transactions.listForLead': z.array(LeadTransaction),
	'transactions.get': LeadTransaction,
	'transactions.create': LeadTransaction,
	'transactions.update': LeadTransaction,
	'transactions.getAddress': LeadTransactionPropertyAddress,
	'transactions.replaceAddress': TransactionCallbackResponse,
	'transactions.listCustomFields': z.array(CustomFieldResponse),
	'transactions.createCustomField': CustomFieldResponse,
	'transactions.listFieldGroups': z.array(TransactionFormResponse),
	'listings.search': ListingSearchResponse,
	'savedSearches.list': SavedSearchListResponse.extend({
		savedSearches: z.array(SavedSearch),
	}),
	'savedSearches.create': SavedSearchResponse,
	'savedSearches.update': SavedSearchResponse,
	'savedSearches.delete': SavedSearchDeleteResponse,
	'savedSearches.pause': SavedSearchStatusChangesResponse,
	'savedSearches.resume': SavedSearchStatusChangesResponse,
	'routing.listRules': z.array(RoutingRule),
	'routing.updateRule': z.string(),
	'routing.getDefaultRule': SupplementRoutingRule,
	'routing.updateDefaultRule': z.string(),
	'routing.listRoles': z.array(AssignRole),
	'routing.listMembers': z.array(AssignMember),
	'massActions.create': MassActionResponse,
	'massActions.get': z.union([map, z.string()]),
	'salesAgents.list': SalesAgentListResponseV2.extend({
		salesAgents: z.array(SalesAgentResponseV2),
	}),
	'salesAgents.getQuota': SalesAgentQuotaListResponseV2,
	'salesAgents.getForLead': LeadSalesAgentResponseV2,
	'salesAgents.listWorkingLeads': WorkingLeadListResponseV2.extend({
		workingLeads: z.array(WorkingLeadV2),
	}),
	'salesAgents.assignLeads': AssignWorkingLeadsResultV2,
	'salesAgents.stopLead': StopWorkingLeadResultV2,
	'ai.prepareInsight': ApiCommonResponse,
	'ai.listLeadAnalyses': ApiCommonResponse,
	'ai.analyzeLeads': ApiCommonResponse,
	'ai.getCallSummary': CallSummaryResponse,
	'ai.generateCallSummary': MessageResponse,
	'ai.generateCallScript': CallScriptResponse,
	'vendors.list': z.array(VendorInfo),
	'webhookSubscriptions.list': z.array(WebhookResponse),
	'webhookSubscriptions.create': WebhookResponse,
	'webhookSubscriptions.rotateSecret': WebhookSecretResponse,
	'webhookSubscriptions.delete': z.null(),
	'websiteAudit.getOverview': SiteOverviewSection,
	'websiteAudit.listPages': PageListSection,
	'websiteAudit.getPage': PageDetailSection,
	'websiteAudit.getSeoSettings': SeoSettingsSection,
	'websiteAudit.getStructure': SiteStructureSection,
	'websiteAudit.getTechnicalFiles': TechnicalFilesSection,
	'websiteAudit.getIntegrations': IntegrationsSection,
	'websitePages.updateSeo': UpdatePageSeoResponse,
	'featureAreas.list': z.looseObject({
		page: number.nullish(),
		size: number.nullish(),
		total: number.nullish(),
		items: z.array(area),
	}),
	'featureAreas.create': z.looseObject({ items: z.array(area) }),
	'featureAreas.get': FeatureAreaDetail,
	'featureAreas.listPages': rows,
	'websiteAnalytics.getTraffic': TrafficOverview,
	'websiteAnalytics.getTrafficTrend': rows,
	'websiteAnalytics.getTrafficByPageType': PageTypeTraffic,
	'websiteAnalytics.getPageViewsByDevice': DeviceBreakdown,
	'websiteAnalytics.getVisitorTypes': VisitorTypeBreakdown,
	'websiteAnalytics.getVisitorsBySource': rows,
	'websiteAnalytics.getActivityBySource': VisitorActivityBySource,
	'websiteAnalytics.getActivityByHour': HourlyActivity,
	'websiteLeads.list': WebsiteLeadListResponse.extend({
		leads: z.array(WebsiteLeadItem),
	}),
	'websiteLeads.listActivities': WebsiteLeadActivityResponse.extend({
		activities: z.array(WebsiteLeadEvent),
	}),
	'websitePages.get': PageContent,
	'websitePages.getModule': ModuleContent,
	'websitePages.create': PageOperationResult,
	'websitePages.edit': PageEditResult,
	'websitePages.rename': PageOperationResult,
	'websitePages.duplicate': PageOperationResult,
	'websitePages.delete': PageOperationResult,
	'websitePages.updateCode': PageOperationResult,
	'websitePages.createLandingPage': PageOperationResult,
	'websiteDraft.listTemplates': PageTemplates.extend({
		pageTemplates: z.array(PageTemplate),
	}),
	'websiteDraft.listGuides': ContentDocCatalog.extend({
		guides: z.array(Guide),
	}),
	'websiteDraft.getGuide': ContentDoc,
	'websiteDraft.get': ContentDraft,
	'websiteDraft.publish': ContentDraft,
	'websiteDraft.discard': ContentDraft,
	'websiteDraft.getTheme': SiteTheme,
	'websiteDraft.updateTheme': SiteEditResult,
	'websiteDraft.listFonts': SiteFonts.extend({ families: z.array(FontFamily) }),
	'websiteDraft.getPart': SitePart,
	'websiteDraft.editPart': SiteEditResult,
	'websiteDraft.editMenu': SiteEditResult,
	'websiteDraft.getCode': SiteCode,
	'websiteDraft.replaceCode': SiteEditResult,
	'blogPosts.list': z.looseObject({
		page: number.nullish(),
		size: number.nullish(),
		total: number.nullish(),
		posts: z.array(
			z.looseObject({
				postId: number.nullish(),
				title: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
	}),
	'blogPosts.get': z.looseObject({
		postId: number.nullish(),
		title: z.string().nullish(),
		status: z.string().nullish(),
		content: z.string().nullish(),
	}),
	'blogPosts.listCategories': z.looseObject({
		categories: z.array(
			z.looseObject({
				categoryId: number.nullish(),
				name: z.string().nullish(),
			}),
		),
	}),
	'blogPosts.saveDraft': z.looseObject({
		postId: number.nullish(),
		slug: z.string().nullish(),
		status: z.string().nullish(),
		url: z.string().nullish(),
		note: z.string().nullish(),
		cmsEditUrl: z.string().nullish(),
	}),
	'blogPosts.unpublish': z.looseObject({
		postId: number.nullish(),
		status: z.string().nullish(),
		cmsEditUrl: z.string().nullish(),
	}),
	'blogPosts.delete': z.looseObject({
		postId: number.nullish(),
		status: z.string().nullish(),
	}),
	'websiteBuild.getStatus': z.union([
		BuildStatus,
		z.array(z.looseObject({ target: z.string().nullish() })),
	]),
	'websiteBuild.listTemplates': z.array(BuildTemplate),
	'websiteBuild.getUpgrade': UpgradeInfo,
	'websiteBuild.preview': BuildPreview,
	'websiteBuild.collectProfile': BuildStarted,
	'websiteBuild.updateProfile': BuildProfile,
	'websiteBuild.start': BuildStarted,
	'leads.createAndWelcome': LeadIdResponse,
	'leads.replaceTags': LeadIdResponse,
	'leads.updateAndMerge': LeadIdResponse,
	'leads.setVisibility': LeadIdResponse,
	'blogPosts.edit': z.looseObject({
		postId: number.nullish(),
		slug: z.string().nullish(),
		status: z.string().nullish(),
		url: z.string().nullish(),
		note: z.string().nullish(),
		cmsEditUrl: z.string().nullish(),
	}),
	'blogPosts.publish': z.looseObject({
		postId: number.nullish(),
		slug: z.string().nullish(),
		status: z.string().nullish(),
		url: z.string().nullish(),
		note: z.string().nullish(),
		cmsEditUrl: z.string().nullish(),
	}),
} as const;
