import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z
	.union([z.string().min(1), z.number()])
	.refine((value) => Number(value) !== 0, 'There is no id 0');
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);

/** A real day, or a day and time without a zone: Atera reads it in the zone of the account. */
const local = z
	.union([z.iso.date(), z.iso.datetime({ local: true, precision: 0 })])
	.refine((value) => !value.endsWith('Z'), 'Leave out the time zone');

const createRetainerFlatFeeContractInput = z.strictObject({
	RateID: id.describe('Id of a product, from products.list'),
	Quantity: z.number().nullable().optional(),
	BillingPeriod: z.enum([
		'EndOfContractDuration',
		'Weekly',
		'BiWeekly',
		'Monthly',
		'Quarterly',
		'TwiceAYear',
		'Yearly',
		'OnDemand',
	]),
});
const createHourlyContractInput = z.strictObject({
	HourlyRateID: id.describe('Id of a product, from products.list'),
	AdditionalRateIDs: z
		.array(id)
		.nullable()
		.optional()
		.describe('Ids of products, from products.list'),
	BillingPeriod: z.enum([
		'EndOfContractDuration',
		'Weekly',
		'BiWeekly',
		'Monthly',
		'Quarterly',
		'TwiceAYear',
		'Yearly',
		'OnDemand',
	]),
});
const createBlockHoursContractInput = z.strictObject({
	BillingPeriod: z.enum([
		'EndOfContractDuration',
		'Weekly',
		'BiWeekly',
		'Monthly',
		'Quarterly',
		'TwiceAYear',
		'Yearly',
		'OnDemand',
	]),
	HoursIncluded: z.number().nullable().optional(),
	CommitRollover: z.boolean(),
	HourlyRateID: id.describe('Id of a product, from products.list'),
	OverageRateID: id
		.nullable()
		.optional()
		.describe('Id of a product, from products.list'),
});
const createBlockMoneyContractInput = z.strictObject({
	ContractAmountRateID: id.describe('Id of a product, from products.list'),
	BillingPeriod: z.enum([
		'EndOfContractDuration',
		'Weekly',
		'BiWeekly',
		'Monthly',
		'Quarterly',
		'TwiceAYear',
		'Yearly',
		'OnDemand',
	]),
	CommitRollover: z.boolean(),
	HourlyRateID: id.describe('Id of a product, from products.list'),
	OverageRateID: id
		.nullable()
		.optional()
		.describe('Id of a product, from products.list'),
});
const createRemoteMonitoringContractInput = z.strictObject({
	CountBy: z.enum([
		'PCAgents',
		'ServerAgents',
		'OtherDevices',
		'AgentsOnly',
		'All',
		'PCsTotalGB',
		'ServersTotalGB',
		'TotalGB',
		'MacAgents',
	]),
	BillingPeriod: z.enum([
		'EndOfContractDuration',
		'Weekly',
		'BiWeekly',
		'Monthly',
		'Quarterly',
		'TwiceAYear',
		'Yearly',
		'OnDemand',
	]),
	PerDeviceRateID: id.describe('Id of a product, from products.list'),
});
const createOnlineBackupContractInput = z.strictObject({
	CountBy: z.enum([
		'PCAgents',
		'ServerAgents',
		'OtherDevices',
		'AgentsOnly',
		'All',
		'PCsTotalGB',
		'ServersTotalGB',
		'TotalGB',
		'MacAgents',
	]),
	BillingPeriod: z.enum([
		'EndOfContractDuration',
		'Weekly',
		'BiWeekly',
		'Monthly',
		'Quarterly',
		'TwiceAYear',
		'Yearly',
		'OnDemand',
	]),
	PerGBRateID: id.describe('Id of a product, from products.list'),
});
const createProjectOneTimeFeeContractInput = z.strictObject({
	TotalAmountRateId: id.describe('Id of a product, from products.list'),
});
const createProjectHourlyRateContractInput = z.strictObject({
	TotalAmountRateId: id.describe('Id of a product, from products.list'),
	AdditionalRateIDs: z
		.array(id)
		.nullable()
		.optional()
		.describe('Ids of products, from products.list'),
});
const updateRetainerFlatFeeContractInput = z.strictObject({
	Quantity: z.number().nullable().optional(),
	BillingPeriod: z
		.enum([
			'EndOfContractDuration',
			'Weekly',
			'BiWeekly',
			'Monthly',
			'Quarterly',
			'TwiceAYear',
			'Yearly',
			'OnDemand',
		])
		.optional(),
});
const updateHourlyContractInput = z.strictObject({
	BillingPeriod: z
		.enum([
			'EndOfContractDuration',
			'Weekly',
			'BiWeekly',
			'Monthly',
			'Quarterly',
			'TwiceAYear',
			'Yearly',
			'OnDemand',
		])
		.optional(),
});
const updateBlockHoursContractInput = z.strictObject({
	BillingPeriod: z
		.enum([
			'EndOfContractDuration',
			'Weekly',
			'BiWeekly',
			'Monthly',
			'Quarterly',
			'TwiceAYear',
			'Yearly',
			'OnDemand',
		])
		.optional(),
	HoursIncluded: z.number().nullable().optional(),
	CommitRollover: z.boolean().nullable().optional(),
});
const updateBlockMoneyContractInput = z.strictObject({
	BillingPeriod: z
		.enum([
			'EndOfContractDuration',
			'Weekly',
			'BiWeekly',
			'Monthly',
			'Quarterly',
			'TwiceAYear',
			'Yearly',
			'OnDemand',
		])
		.optional(),
	CommitRollover: z.boolean().nullable().optional(),
});
const updateRemoteMonitoringContractInput = z.strictObject({
	CountBy: z
		.enum([
			'PCAgents',
			'ServerAgents',
			'OtherDevices',
			'AgentsOnly',
			'All',
			'PCsTotalGB',
			'ServersTotalGB',
			'TotalGB',
			'MacAgents',
		])
		.optional(),
	BillingPeriod: z
		.enum([
			'EndOfContractDuration',
			'Weekly',
			'BiWeekly',
			'Monthly',
			'Quarterly',
			'TwiceAYear',
			'Yearly',
			'OnDemand',
		])
		.optional(),
});
const updateOnlineBackupContractInput = z.strictObject({
	CountBy: z
		.enum([
			'PCAgents',
			'ServerAgents',
			'OtherDevices',
			'AgentsOnly',
			'All',
			'PCsTotalGB',
			'ServersTotalGB',
			'TotalGB',
			'MacAgents',
		])
		.optional(),
	BillingPeriod: z
		.enum([
			'EndOfContractDuration',
			'Weekly',
			'BiWeekly',
			'Monthly',
			'Quarterly',
			'TwiceAYear',
			'Yearly',
			'OnDemand',
		])
		.optional(),
});
const portInput = z.strictObject({
	PortNum: z.number().int(),
	Monitored: z
		.boolean()
		.describe('true starts to watch it at once, false only adds it'),
});
const accountInfoResponseReply = z.looseObject({
	AccountID: text.nullish(),
	Country: text.nullish(),
	CompanyName: text.nullish(),
	CreatedOn: text.nullish(),
	State: text.nullish(),
	TimeZoneName: text.nullish(),
	City: text.nullish(),
	Address: text.nullish(),
	PostalCode: text.nullish(),
	Phone: text.nullish(),
	IsITDepartment: flag.nullish(),
	Plan: text.nullish(),
});
const hardwareDiskReply = z.looseObject({
	Drive: text.nullish(),
	Free: count.nullish(),
	Used: count.nullish(),
	Total: count.nullish(),
});
const batteryReply = z.looseObject({
	Id: text.nullish(),
	Name: text.nullish(),
	BatteryHealth: count.nullish(),
	DesignedCapacity: count.nullish(),
	FullChargeCapacity: count.nullish(),
	CycleCount: count.nullish(),
});
const agentReply = z.looseObject({
	MachineID: text.nullish(),
	AgentID: text.nullish(),
	DeviceGuid: text.nullish(),
	FolderID: text.nullish(),
	FolderName: text.nullish(),
	CustomerID: text.nullish(),
	CustomerName: text.nullish(),
	AgentName: text.nullish(),
	SystemName: text.nullish(),
	MachineName: text.nullish(),
	DomainName: text.nullish(),
	CurrentLoggedUsers: text.nullish(),
	ComputerDescription: text.nullish(),
	Monitored: flag.nullish(),
	AgentVersion: text.nullish(),
	Favorite: flag.nullish(),
	ThresholdID: text.nullish(),
	MonitoredAgentID: text.nullish(),
	Created: text.nullish(),
	Modified: text.nullish(),
	Online: flag.nullish(),
	LastSeen: text.nullish(),
	ReportedFromIP: text.nullish(),
	AppViewUrl: text.nullish(),
	Motherboard: text.nullish(),
	Processor: text.nullish(),
	Memory: count.nullish(),
	Display: text.nullish(),
	Sound: text.nullish(),
	ProcessorCoresCount: count.nullish(),
	SystemDrive: text.nullish(),
	ProcessorClock: text.nullish(),
	Vendor: text.nullish(),
	VendorSerialNumber: text.nullish(),
	VendorBrandModel: text.nullish(),
	ProductName: text.nullish(),
	BiosManufacturer: text.nullish(),
	BiosVersion: text.nullish(),
	BiosReleaseDate: text.nullish(),
	MacAddresses: z.array(text).nullish(),
	IpAddresses: z.array(text).nullish(),
	HardwareDisks: z.array(hardwareDiskReply).nullish(),
	BatteryInfo: batteryReply.nullish(),
	OS: text.nullish(),
	OSType: text.nullish(),
	WindowsSerialNumber: text.nullish(),
	Office: text.nullish(),
	OfficeSP: text.nullish(),
	OfficeOEM: flag.nullish(),
	OfficeSerialNumber: text.nullish(),
	OSNum: count.nullish(),
	LastRebootTime: text.nullish(),
	OSVersion: text.nullish(),
	OSBuild: text.nullish(),
	OfficeFullVersion: text.nullish(),
	LastLoginUser: text.nullish(),
	DeviceType: text.nullish(),
});
const agentInstalledUpdateReply = z.looseObject({
	name: text.nullish(),
	class: text.nullish(),
	kbId: text.nullish(),
	installDate: text.nullish(),
});
const agentAvailableUpdateReply = z.looseObject({
	name: text.nullish(),
	class: text.nullish(),
	kbId: text.nullish(),
	status: text.nullish(),
});
const installedSoftwareReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	version: text.nullish(),
	decimalVersion: count.nullish(),
	publisher: text.nullish(),
	installDate: text.nullish(),
	sizeInBytes: count.nullish(),
	uninstallable: flag.nullish(),
	availableVersion: text.nullish(),
	status: text.nullish(),
	thirdPartyName: text.nullish(),
	failureOutput: text.nullish(),
	source: text.nullish(),
});
const alertReply = z.looseObject({
	AlertID: text.nullish(),
	Code: count.nullish(),
	Source: text.nullish(),
	Title: text.nullish(),
	Severity: text.nullish(),
	Created: text.nullish(),
	SnoozedEndDate: text.nullish(),
	DeviceGuid: text.nullish(),
	AgentId: text.nullish(),
	AdditionalInfo: text.nullish(),
	Archived: flag.nullish(),
	AlertCategoryID: text.nullish(),
	ArchivedDate: text.nullish(),
	TicketID: text.nullish(),
	AlertMessage: text.nullish(),
	DeviceName: text.nullish(),
	CustomerID: text.nullish(),
	CustomerName: text.nullish(),
	FolderID: text.nullish(),
	PollingCyclesCount: count.nullish(),
	DeviceType: text.nullish(),
});
const invoiceLineItemReply = z.looseObject({
	Product: text.nullish(),
	Description: text.nullish(),
	Quantity: count.nullish(),
	Rate: count.nullish(),
	TaxPercentage: count.nullish(),
	DiscountPercentage: count.nullish(),
	Total: count.nullish(),
	Subtotal: count.nullish(),
	Tax: count.nullish(),
	LineIdx: count.nullish(),
});
const invoiceContactDetailsReply = z.looseObject({
	CompanyName: text.nullish(),
	ContactFirstName: text.nullish(),
	ContactLastName: text.nullish(),
	ContactFullName: text.nullish(),
	Address: text.nullish(),
	State: text.nullish(),
	Country: text.nullish(),
	ZipCode: count.nullish(),
	City: text.nullish(),
	Phone: text.nullish(),
	Email: text.nullish(),
});
const invoiceReply = z.looseObject({
	IsAdhoc: flag.nullish(),
	InvoiceId: text.nullish(),
	InvoiceNumber: count.nullish(),
	InvoiceNumberAsString: text.nullish(),
	Total: count.nullish(),
	Subtotal: count.nullish(),
	Tax: count.nullish(),
	TaxPercentage: count.nullish(),
	InvoiceDate: text.nullish(),
	ContractName: text.nullish(),
	PeriodStartDate: text.nullish(),
	PeriodEndDate: text.nullish(),
	Currency: text.nullish(),
	LineItems: z.array(invoiceLineItemReply).nullish(),
	From: invoiceContactDetailsReply.nullish(),
	To: invoiceContactDetailsReply.nullish(),
});
const contactReply = z.looseObject({
	EndUserID: text.nullish(),
	CustomerID: text.nullish(),
	CustomerName: text.nullish(),
	Firstname: text.nullish(),
	Lastname: text.nullish(),
	JobTitle: text.nullish(),
	Email: text.nullish(),
	Phone: text.nullish(),
	MobilePhone: text.nullish(),
	IsContactPerson: flag.nullish(),
	InIgnoreMode: flag.nullish(),
	CreatedOn: text.nullish(),
	LastModified: text.nullish(),
	Archived: flag.nullish(),
	DepartmentID: text.nullish(),
	DepartmentName: text.nullish(),
	DefaultAgentId: text.nullish(),
});
const rateReply = z.looseObject({
	RateID: text.nullish(),
	Amount: count.nullish(),
	Description: text.nullish(),
	SKU: text.nullish(),
	Category: text.nullish(),
});
const retainerFlatFeeContractReply = z.looseObject({
	BillingPeriod: text.nullish(),
	Quantity: count.nullish(),
	Rate: rateReply.nullish(),
});
const hourlyContractReply = z.looseObject({
	PrimaryRate: rateReply.nullish(),
	AdditionalRates: z.array(rateReply).nullish(),
	BillingPeriod: text.nullish(),
});
const blockHoursContractReply = z.looseObject({
	HoursIncluded: count.nullish(),
	PricePerHour: rateReply.nullish(),
	OverageRate: rateReply.nullish(),
	CommitRollover: flag.nullish(),
	BillingPeriod: text.nullish(),
});
const blockMoneyContractReply = z.looseObject({
	Amount: count.nullish(),
	ContractAmount: rateReply.nullish(),
	PrimaryRate: rateReply.nullish(),
	AdditionalRates: z.array(rateReply).nullish(),
	CommitRollover: flag.nullish(),
	BillingPeriod: text.nullish(),
});
const remoteMonitoringContractReply = z.looseObject({
	RatePerDevice: rateReply.nullish(),
	CountBy: text.nullish(),
	BillingPeriod: text.nullish(),
});
const onlineBackupContractReply = z.looseObject({
	RatePerGB: rateReply.nullish(),
	CountBy: text.nullish(),
	BillingPeriod: text.nullish(),
});
const projectOneTimeFeeContractReply = z.looseObject({
	TotalAmount: rateReply.nullish(),
});
const projectHourlyRateContractReply = z.looseObject({
	PrimaryRate: rateReply.nullish(),
	AdditionalRates: z.array(rateReply).nullish(),
});
const contractReply = z.looseObject({
	CustomerID: text.nullish(),
	CustomerName: text.nullish(),
	ContractID: text.nullish(),
	ContractName: text.nullish(),
	ContractType: text.nullish(),
	Active: flag.nullish(),
	Default: flag.nullish(),
	Taxable: flag.nullish(),
	StartDate: text.nullish(),
	EndDate: text.nullish(),
	RetainerFlatFeeContract: retainerFlatFeeContractReply.nullish(),
	HourlyContract: hourlyContractReply.nullish(),
	BlockHoursContract: blockHoursContractReply.nullish(),
	BlockMoneyContract: blockMoneyContractReply.nullish(),
	RemoteMonitoringContract: remoteMonitoringContractReply.nullish(),
	OnlineBackupContract: onlineBackupContractReply.nullish(),
	ProjectOneTimeFeeContract: projectOneTimeFeeContractReply.nullish(),
	ProjectHourlyRateContract: projectHourlyRateContractReply.nullish(),
});
const customerReply = z.looseObject({
	CustomerID: text.nullish(),
	CustomerName: text.nullish(),
	CreatedOn: text.nullish(),
	LastModified: text.nullish(),
	BusinessNumber: text.nullish(),
	Domain: text.nullish(),
	Address: text.nullish(),
	City: text.nullish(),
	State: text.nullish(),
	Country: text.nullish(),
	Phone: text.nullish(),
	Fax: text.nullish(),
	Notes: text.nullish(),
	Logo: text.nullish(),
	Links: text.nullish(),
	Longitude: count.nullish(),
	Latitude: count.nullish(),
	ZipCodeStr: text.nullish(),
});
const customValueReply = z.looseObject({
	ItemId: text.nullish(),
	Id: text.nullish(),
	FieldName: text.nullish(),
	ValueAsString: text.nullish(),
	ValueAsDecimal: count.nullish(),
	ValueAsDateTime: text.nullish(),
	ValueAsBool: flag.nullish(),
	OptionId: text.nullish(),
});
const optionFieldValuesReply = z.looseObject({
	Value: text.nullish(),
	Text: text.nullish(),
	ParentName: text.nullish(),
});
const customFieldReply = z.looseObject({
	Name: text.nullish(),
	DataType: text.nullish(),
	Target: text.nullish(),
	PossibleValues: z.array(optionFieldValuesReply).nullish(),
	ParentAttributeName: text.nullish(),
});
const departmentReply = z.looseObject({
	Id: text.nullish(),
	Name: text.nullish(),
	Description: text.nullish(),
});
const genericDeviceReply = z.looseObject({
	Name: text.nullish(),
	DeviceID: text.nullish(),
	DeviceGuid: text.nullish(),
	FolderID: text.nullish(),
	CustomerID: text.nullish(),
	CustomerName: text.nullish(),
	Monitored: flag.nullish(),
	MonitoringAgentID: text.nullish(),
});
const createdDeviceResultReply = z.looseObject({
	DeviceId: text.nullish(),
	DeviceGuid: text.nullish(),
});
const portReply = z.looseObject({
	PortNumber: count.nullish(),
	Monitored: flag.nullish(),
	Available: flag.nullish(),
});
const tcpDeviceReply = z.looseObject({
	Name: text.nullish(),
	DeviceID: text.nullish(),
	DeviceGuid: text.nullish(),
	Hostname: text.nullish(),
	CustomerID: text.nullish(),
	CustomerName: text.nullish(),
	FolderID: text.nullish(),
	MonitoringAgentID: text.nullish(),
	Monitored: flag.nullish(),
	Ports: z.array(portReply).nullish(),
});
const httpDeviceReply = z.looseObject({
	Name: text.nullish(),
	DeviceID: text.nullish(),
	DeviceGuid: text.nullish(),
	CustomerID: text.nullish(),
	CustomerName: text.nullish(),
	FolderID: text.nullish(),
	MonitoringAgentID: text.nullish(),
	URL: text.nullish(),
	Pattern: text.nullish(),
	URLUp: flag.nullish(),
	ContainsPattern: flag.nullish(),
	Monitored: flag.nullish(),
});
const snmpDeviceReply = z.looseObject({
	Name: text.nullish(),
	DeviceID: text.nullish(),
	DeviceGuid: text.nullish(),
	CustomerID: text.nullish(),
	CustomerName: text.nullish(),
	FolderID: text.nullish(),
	Hostname: text.nullish(),
	Online: flag.nullish(),
	Port: text.nullish(),
	Type: text.nullish(),
	Version: text.nullish(),
	SecurityLevel: text.nullish(),
	Authentication: text.nullish(),
	Privacy: text.nullish(),
	Monitored: flag.nullish(),
	MonitoringAgentID: text.nullish(),
	Model: text.nullish(),
});
const knowledgeBaseReply = z.looseObject({
	KBID: text.nullish(),
	KBTimestamp: text.nullish(),
	KBContext: text.nullish(),
	KBProduct: text.nullish(),
	KBRating_Yes: count.nullish(),
	KBRating_No: count.nullish(),
	KBRating_Views: count.nullish(),
	KBLastModified: text.nullish(),
	KBIsPrivate: flag.nullish(),
	KBStatus: count.nullish(),
	KBPriority: count.nullish(),
	KBKeywords: text.nullish(),
	KBAddress: text.nullish(),
	SectionId: text.nullish(),
	SectionName: text.nullish(),
	CategoryId: text.nullish(),
	CategoryName: text.nullish(),
});
const robinSiteReply = z.looseObject({
	siteId: text.nullish(),
	siteName: text.nullish(),
});
const robinActivationReply = z.looseObject({
	scope: text.nullish(),
	sites: z.array(robinSiteReply).nullish(),
});
const robinStatusReply = z.looseObject({
	licensed: flag.nullish(),
	enabled: flag.nullish(),
	activation: robinActivationReply.nullish(),
});
const robinSatisfactionSurveyQuestionReply = z.looseObject({
	id: text.nullish(),
	question: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	required: flag.nullish(),
	options: z.array(text).nullish(),
});
const robinConversationExperienceReply = z.looseObject({
	language: text.nullish(),
	suggestedPrompts: z.array(text).nullish(),
	satisfactionSurveyQuestions: z
		.array(robinSatisfactionSurveyQuestionReply)
		.nullish(),
});
const robinBlockedActionReply = z.looseObject({
	actionId: text.nullish(),
	name: text.nullish(),
});
const robinActionGovernanceReply = z.looseObject({
	systemContextActionsBlocked: flag.nullish(),
	blockedActions: z.array(robinBlockedActionReply).nullish(),
});
const robinExternalKnowledgeSourceReply = z.looseObject({
	name: text.nullish(),
	enabled: flag.nullish(),
});
const robinActivePlaybookReply = z.looseObject({
	playbookId: text.nullish(),
	title: text.nullish(),
	lastModified: text.nullish(),
	contentHash: text.nullish(),
});
const robinActiveDefinitionReply = z.looseObject({
	definitionId: text.nullish(),
	title: text.nullish(),
	type: text.nullish(),
	lastModified: text.nullish(),
	contentHash: text.nullish(),
});
const robinKnowledgeReply = z.looseObject({
	sourceMode: text.nullish(),
	externalSources: z.array(robinExternalKnowledgeSourceReply).nullish(),
	activePlaybooks: z.array(robinActivePlaybookReply).nullish(),
	activeDefinitions: z.array(robinActiveDefinitionReply).nullish(),
});
const robinTicketingSystemReply = z.looseObject({
	provider: text.nullish(),
	instanceUrl: text.nullish(),
	connectedOn: text.nullish(),
});
const robinConnectedAppReply = z.looseObject({
	name: text.nullish(),
	category: text.nullish(),
});
const robinMcpConnectionReply = z.looseObject({
	name: text.nullish(),
	host: text.nullish(),
	authenticationType: text.nullish(),
});
const robinAdditionalFeatureReply = z.looseObject({
	key: text.nullish(),
	name: text.nullish(),
	enabled: flag.nullish(),
});
const robinConfigurationReply = z.looseObject({
	schemaVersion: text.nullish(),
	generatedAt: text.nullish(),
	configurationHash: text.nullish(),
	isComplete: flag.nullish(),
	unavailableSections: z.array(text).nullish(),
	robin: robinStatusReply.nullish(),
	enabledChannels: z.array(text).nullish(),
	conversationExperience: robinConversationExperienceReply.nullish(),
	actionGovernance: robinActionGovernanceReply.nullish(),
	knowledge: robinKnowledgeReply.nullish(),
	ticketingSystem: robinTicketingSystemReply.nullish(),
	connectedApps: z.array(robinConnectedAppReply).nullish(),
	mcpConnections: z.array(robinMcpConnectionReply).nullish(),
	additionalFeatures: z.array(robinAdditionalFeatureReply).nullish(),
});
const ticketReply = z.looseObject({
	TicketID: text.nullish(),
	TicketTitle: text.nullish(),
	TicketNumber: text.nullish(),
	TicketPriority: text.nullish(),
	TicketImpact: text.nullish(),
	TicketStatus: text.nullish(),
	TicketSource: text.nullish(),
	TicketType: text.nullish(),
	EndUserID: text.nullish(),
	EndUserEmail: text.nullish(),
	EndUserFirstName: text.nullish(),
	EndUserLastName: text.nullish(),
	EndUserPhone: text.nullish(),
	TicketResolvedDate: text.nullish(),
	TicketCreatedDate: text.nullish(),
	TechnicianFirstCommentDate: text.nullish(),
	FirstResponseDueDate: text.nullish(),
	ClosedTicketDueDate: text.nullish(),
	FirstResponseFinalDueDate: text.nullish(),
	ClosedTicketFinalDueDate: text.nullish(),
	SlaPassed: flag.nullish(),
	FirstComment: text.nullish(),
	LastEndUserComment: text.nullish(),
	LastEndUserCommentTimestamp: text.nullish(),
	LastTechnicianComment: text.nullish(),
	LastTechnicianCommentTimestamp: text.nullish(),
	OnSiteDurationSeconds: count.nullish(),
	OnSiteDurationMinutes: count.nullish(),
	OffSiteDurationSeconds: count.nullish(),
	OffSiteDurationMinutes: count.nullish(),
	OnSLADurationSeconds: count.nullish(),
	OnSLADurationMinutes: count.nullish(),
	OffSLADurationSeconds: count.nullish(),
	OffSLADurationMinutes: count.nullish(),
	TotalDurationSeconds: count.nullish(),
	TotalDurationMinutes: count.nullish(),
	CustomerID: text.nullish(),
	CustomerName: text.nullish(),
	CustomerBusinessNumber: text.nullish(),
	TechnicianContactID: text.nullish(),
	TechnicianFullName: text.nullish(),
	TechnicianEmail: text.nullish(),
	ContractID: text.nullish(),
	RelationType: text.nullish(),
	RelatedTicketId: text.nullish(),
});
const ticketCommentReply = z.looseObject({
	Date: text.nullish(),
	Comment: text.nullish(),
	CommentHtml: text.nullish(),
	EndUserID: text.nullish(),
	TechnicianContactID: text.nullish(),
	CommentID: text.nullish(),
	Email: text.nullish(),
	FirstName: text.nullish(),
	LastName: text.nullish(),
	IsInternal: flag.nullish(),
});
const ticketTagReply = z.looseObject({
	TagID: text.nullish(),
	TicketID: text.nullish(),
	TagName: text.nullish(),
});
const ticketDurationsReply = z.looseObject({
	OffSLADurationHours: count.nullish(),
	OffSiteDurationHours: count.nullish(),
	OnSLADurationHours: count.nullish(),
	OnSiteDurationHours: count.nullish(),
	TotalDurationHours: count.nullish(),
	ticketId: text.nullish(),
});
const ticketWorkHoursSummaryReply = z.looseObject({
	TicketID: text.nullish(),
	Billable: ticketDurationsReply.nullish(),
	NonBillable: ticketDurationsReply.nullish(),
});
const ticketWorkHoursSiteDurationSummaryReply = z.looseObject({
	TicketID: text.nullish(),
	TotalDurationSeconds: count.nullish(),
	OnSiteDurationSeconds: count.nullish(),
	OffSiteDurationSeconds: count.nullish(),
});
const ticketWorkHoursReply = z.looseObject({
	TicketID: text.nullish(),
	WorkHoursID: text.nullish(),
	StartWorkHour: text.nullish(),
	EndWorkHour: text.nullish(),
	TechnicianContactID: text.nullish(),
	Billiable: flag.nullish(),
	OnCustomerSite: flag.nullish(),
	Description: text.nullish(),
	TechnicianFullName: text.nullish(),
	TechnicianEmail: text.nullish(),
	RateID: text.nullish(),
	RateAmount: count.nullish(),
});
const ticketStatusReply = z.looseObject({
	StatusID: text.nullish(),
	StatusName: text.nullish(),
	BehaviorID: text.nullish(),
	BehaviorName: text.nullish(),
	Position: count.nullish(),
	ShowInPortal: flag.nullish(),
});
const ticketStatusBehaviorReply = z.looseObject({
	BehaviorID: text.nullish(),
	BehaviorName: text.nullish(),
});
const workhourRecordReply = z.looseObject({
	WorkHoursID: text.nullish(),
	TicketID: text.nullish(),
	CustomerID: text.nullish(),
	EndUserID: text.nullish(),
	StartWorkHour: text.nullish(),
	EndWorkHour: text.nullish(),
	TechnicianContactID: text.nullish(),
	Billiable: flag.nullish(),
	OnCustomerSite: flag.nullish(),
	Description: text.nullish(),
	TechnicianFullName: text.nullish(),
	TechnicianEmail: text.nullish(),
	RateID: text.nullish(),
	RateAmount: count.nullish(),
});

export const ateraEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'agents.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
	}),
	'agents.listForCustomer': z.strictObject({
		customerId: segment.describe('Required - Customer ID'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
	}),
	'agents.get': z.strictObject({
		agentId: segment.describe('Required - System agent ID'),
	}),
	'agents.delete': z.strictObject({
		agentId: segment.describe('Required - System agent ID'),
	}),
	'agents.listForMachine': z.strictObject({
		machineName: segment.describe('Required - System machine name'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
	}),
	'agents.setRelations': z.strictObject({
		agentId: segment.describe('Required - System agent ID'),
		CustomerId: id.describe('Customer id, from customers.list'),
		FolderId: id
			.nullable()
			.optional()
			.describe('Folder id, the FolderID of an agent or device in it'),
	}),
	'agents.listInstalledPatches': z.strictObject({
		deviceGuid: segment.describe('Required - Device guid'),
	}),
	'agents.listAvailablePatches': z.strictObject({
		deviceGuid: segment.describe('Required - Device guid'),
	}),
	'agents.listInstalledSoftware': z.strictObject({
		deviceGuid: segment.describe('Required - Device guid'),
	}),
	'alerts.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
		alertStatus: z.enum(['Open', 'Resolved', 'Snoozed']).optional(),
	}),
	'alerts.create': z.strictObject({
		DeviceGuid: z.uuid().describe('DeviceGuid of an agent or device'),
		Title: z.string(),
		CustomerID: id
			.nullable()
			.optional()
			.describe('Customer id, from customers.list'),
		Code: z.number().int().nullable().optional(),
		Severity: z.enum(['Information', 'Warning', 'Critical']).optional(),
		ThresholdValue1: z.string().nullable().optional(),
		ThresholdValue2: z.string().nullable().optional(),
		ThresholdValue3: z.string().nullable().optional(),
		ThresholdValue4: z.string().nullable().optional(),
		ThresholdValue5: z.string().nullable().optional(),
		SnoozedEndDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional(),
		AdditionalInfo: z.string().nullable().optional(),
		AlertCategoryID: z
			.enum([
				'Hardware',
				'Disk',
				'Availability',
				'Performance',
				'Exchange',
				'General',
			])
			.optional(),
		TicketID: id.nullable().optional(),
		MessageTemplate: z.string().nullable().optional(),
		FolderID: id
			.nullable()
			.optional()
			.describe('Folder id, the FolderID of an agent or device in it'),
	}),
	'alerts.get': z.strictObject({
		alertId: segment.describe('Required - System alert ID'),
	}),
	'alerts.resolve': z.strictObject({
		alertId: segment.describe('Required - System alert ID'),
	}),
	'alerts.delete': z.strictObject({
		alertId: segment.describe('Required - System alert ID'),
	}),
	'invoices.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
		invoiceDateFrom: z.iso.date().optional().describe('First invoice date'),
		invoiceDateTo: z.iso.date().optional().describe('Last invoice date'),
	}),
	'invoices.get': z.strictObject({
		invoiceNumber: segment.describe('Required - System invoice number'),
	}),
	'contacts.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
		Email: z.string().optional(),
		Phone: z.string().optional(),
		FromLastModifiedDate: local
			.optional()
			.describe(
				'Only what changed since this day or time, in the time zone of the account. Such as 2027-01-15 or 2027-01-15T08:30:00',
			),
		SortBy: z
			.enum(['Creation', 'LastModified'])
			.optional()
			.describe('Sort order. Default is by Creation (EndUserId).'),
	}),
	'contacts.create': z
		.strictObject({
			Email: z.string(),
			CustomerID: id
				.nullable()
				.optional()
				.describe('Customer id, from customers.list'),
			CustomerName: z
				.string()
				.nullable()
				.optional()
				.describe('Name of the customer, instead of the id'),
			Firstname: z.string().nullable().optional(),
			Lastname: z.string().nullable().optional(),
			JobTitle: z.string().nullable().optional(),
			Phone: z.string().nullable().optional(),
			MobilePhone: z.string().nullable().optional(),
			DepartmentID: id
				.nullable()
				.optional()
				.describe('Department id, from departments.list'),
			DepartmentName: z.string().nullable().optional(),
			DefaultAgentId: id
				.nullable()
				.optional()
				.describe(
					'Id of the agent this contact usually works on, from agents.list',
				),
		})
		.refine(
			(value) => value.CustomerID || value.CustomerName,
			'Give CustomerID or CustomerName',
		),
	'contacts.get': z.strictObject({
		contactId: segment.describe('Required - System Contact ID'),
	}),
	'contacts.update': z
		.strictObject({
			contactId: segment.describe('Required - System Contact ID'),
			Firstname: z.string().nullable().optional(),
			Lastname: z.string().nullable().optional(),
			JobTitle: z.string().nullable().optional(),
			Phone: z.string().nullable().optional(),
			MobilePhone: z.string().nullable().optional(),
			DepartmentID: id
				.nullable()
				.optional()
				.describe('Department id, from departments.list'),
			DepartmentName: z.string().nullable().optional(),
			DefaultAgentId: id
				.nullable()
				.optional()
				.describe(
					'Id of the agent this contact usually works on, from agents.list',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['contactId'].includes(name),
				),
			'Give at least one value to change',
		),
	'contacts.setAccess': z
		.strictObject({
			contactId: segment.describe('Required - System Contact ID'),
			IsContactPerson: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'true makes them a contact person, who sees all tickets of the customer in the customer portal',
				),
			InIgnoreMode: z
				.boolean()
				.nullable()
				.optional()
				.describe('true ignores messages of this contact'),
			Archived: z
				.boolean()
				.nullable()
				.optional()
				.describe('true archives it, false brings it back'),
			CustomerID: id
				.nullable()
				.optional()
				.describe('Customer id, from customers.list'),
			CustomerName: z
				.string()
				.nullable()
				.optional()
				.describe('Name of the customer, instead of the id'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['contactId'].includes(name),
				),
			'Give at least one value to change',
		),
	'contacts.delete': z.strictObject({
		contactId: segment.describe('Required - System Contact ID'),
	}),
	'contracts.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
	}),
	'contracts.create': z
		.strictObject({
			ContractName: z.string(),
			SLAId: id
				.optional()
				.describe(
					'SLA id, as in the contracts of the account. Atera does not say what it uses when it is left out',
				),
			CustomerID: id.describe('Customer id, from customers.list'),
			Default: z.boolean(),
			StartDate: z.iso
				.datetime({ offset: true, local: true })
				.nullable()
				.optional(),
			EndDate: z.iso
				.datetime({ offset: true, local: true })
				.nullable()
				.optional(),
			Active: z.boolean(),
			Taxable: z.boolean(),
			TaxId: id.nullable().optional(),
			ContractType: z.enum([
				'RetainerFlatFee',
				'BlockHours',
				'Hourly',
				'RemoteMonitoring',
				'BlockMoney',
				'ProjectOneTimeFee',
				'ProjectHourlyRate',
				'OnlineBackup',
			]),
			Notes: z.string().nullable().optional(),
			RetainerFlatFeeContract: createRetainerFlatFeeContractInput.optional(),
			HourlyContract: createHourlyContractInput.optional(),
			BlockHoursContract: createBlockHoursContractInput.optional(),
			BlockMoneyContract: createBlockMoneyContractInput.optional(),
			RemoteMonitoringContract: createRemoteMonitoringContractInput.optional(),
			OnlineBackupContract: createOnlineBackupContractInput.optional(),
			ProjectOneTimeFeeContract:
				createProjectOneTimeFeeContractInput.optional(),
			ProjectHourlyRateContract:
				createProjectHourlyRateContractInput.optional(),
		})
		.refine(
			(value) => value[`${value.ContractType}Contract`] !== undefined,
			'Give the block that belongs to ContractType, such as HourlyContract for Hourly',
		),
	'contracts.get': z.strictObject({ contractId: segment }),
	'contracts.update': z
		.strictObject({
			contractId: segment.describe('Required. System contract ID'),
			ContractName: z.string().nullable().optional(),
			Default: z.boolean().nullable().optional(),
			StartDate: z.iso
				.datetime({ offset: true, local: true })
				.nullable()
				.optional(),
			EndDate: z.iso
				.datetime({ offset: true, local: true })
				.nullable()
				.optional(),
			Active: z.boolean().nullable().optional(),
			Taxable: z.boolean().nullable().optional(),
			TaxId: id.nullable().optional(),
			Notes: z.string().nullable().optional(),
			RetainerFlatFeeContract: updateRetainerFlatFeeContractInput.optional(),
			HourlyContract: updateHourlyContractInput.optional(),
			BlockHoursContract: updateBlockHoursContractInput.optional(),
			BlockMoneyContract: updateBlockMoneyContractInput.optional(),
			RemoteMonitoringContract: updateRemoteMonitoringContractInput.optional(),
			OnlineBackupContract: updateOnlineBackupContractInput.optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) =>
						item !== undefined && !['contractId'].includes(name),
				),
			'Give at least one value to change',
		),
	'contracts.listForCustomer': z.strictObject({
		customerId: segment.describe('Required - System customer ID'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
	}),
	'customers.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
		FromLastModifiedDate: local
			.optional()
			.describe(
				'Only what changed since this day or time, in the time zone of the account. Such as 2027-01-15 or 2027-01-15T08:30:00',
			),
		SortBy: z
			.enum(['Creation', 'LastModified'])
			.optional()
			.describe('Sort order. Default is by Creation (CustomerId).'),
	}),
	'customers.create': z.strictObject({
		CustomerName: z.string().describe('Name of the customer'),
		BusinessNumber: z.string().nullable().optional(),
		Domain: z.string().nullable().optional(),
		Address: z.string().nullable().optional(),
		City: z.string().nullable().optional(),
		State: z.string().nullable().optional(),
		Country: z.string().nullable().optional(),
		Phone: z.string().nullable().optional(),
		Fax: z.string().nullable().optional(),
		Notes: z.string().nullable().optional(),
		Links: z.string().nullable().optional(),
		Longitude: z.number().nullable().optional(),
		Latitude: z.number().nullable().optional(),
		ZipCodeStr: z.string().nullable().optional(),
	}),
	'customers.get': z.strictObject({ customerId: segment.describe('Required') }),
	'customers.update': z
		.strictObject({
			customerId: segment.describe('Required'),
			CustomerName: z
				.string()
				.nullable()
				.optional()
				.describe('Name of the customer'),
			BusinessNumber: z.string().nullable().optional(),
			Domain: z.string().nullable().optional(),
			Address: z.string().nullable().optional(),
			City: z.string().nullable().optional(),
			State: z.string().nullable().optional(),
			Country: z.string().nullable().optional(),
			Phone: z.string().nullable().optional(),
			Fax: z.string().nullable().optional(),
			Notes: z.string().nullable().optional(),
			Links: z.string().nullable().optional(),
			Longitude: z.number().nullable().optional(),
			Latitude: z.number().nullable().optional(),
			ZipCodeStr: z.string().nullable().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) =>
						item !== undefined && !['customerId'].includes(name),
				),
			'Give at least one value to change',
		),
	'customers.delete': z.strictObject({
		customerId: segment.describe('Required'),
	}),
	'customers.createFolder': z.strictObject({
		Name: z.string(),
		CustomerId: id.describe('Customer id, from customers.list'),
		ThresholdId: id.nullable().optional(),
	}),
	'customers.addAttachment': z.strictObject({
		CustomerId: id.describe('Customer id'),
		file: FileInputSchema.describe(
			'The file, up to 20 MB. Its name needs the extension',
		),
	}),
	'customValues.get': z.strictObject({
		customValueId: segment.describe('Required - Custom Value ID'),
	}),
	'customValues.getForTicket': z.strictObject({
		ticketId: segment.describe('Required - System Ticket ID'),
		fieldName: segment.describe('Required - System custom field name'),
	}),
	'customValues.setForTicket': z.strictObject({
		ticketId: segment.describe('Required - System Ticket id'),
		fieldName: segment.describe('Required - System custom field name'),
		Value: z
			.string()
			.nullable()
			.describe('New value. For a list, the text of the option.'),
	}),
	'customValues.listForTicket': z.strictObject({
		ticketId: segment.describe('Required - System Ticket ID'),
	}),
	'customValues.getForCustomer': z.strictObject({
		customerId: segment.describe('Required - System Customer ID'),
		fieldName: segment.describe('Required - System custom field name'),
	}),
	'customValues.setForCustomer': z.strictObject({
		customerId: segment.describe('Required - System Customer id'),
		fieldName: segment.describe('Required - System custom field name'),
		Value: z
			.string()
			.nullable()
			.describe('New value. For a list, the text of the option.'),
	}),
	'customValues.listForCustomer': z.strictObject({
		customerId: segment.describe('Required - System Customer ID'),
	}),
	'customValues.getForContact': z.strictObject({
		contactId: segment.describe('Required - System Contact ID'),
		fieldName: segment.describe('Required - System custom field name'),
	}),
	'customValues.setForContact': z.strictObject({
		contactId: segment.describe('Required - System Contact id'),
		fieldName: segment.describe('Required - System custom field name'),
		Value: z
			.string()
			.nullable()
			.describe('New value. For a list, the text of the option.'),
	}),
	'customValues.listForContact': z.strictObject({
		contactId: segment.describe('Required - System Contact ID'),
	}),
	'customValues.getForContract': z.strictObject({
		contractId: segment.describe('Required - System contract ID'),
		fieldName: segment.describe('Required - System custom field name'),
	}),
	'customValues.setForContract': z.strictObject({
		contractId: segment.describe('Required - System contract id'),
		fieldName: segment.describe('Required - System custom field name'),
		Value: z
			.string()
			.nullable()
			.describe('New value. For a list, the text of the option.'),
	}),
	'customValues.listForContract': z.strictObject({
		contractId: segment.describe('Required - System contract ID'),
	}),
	'customValues.getForSla': z.strictObject({
		slaId: segment.describe('Required - System SLA ID'),
		fieldName: segment.describe('Required - System Custom field name'),
	}),
	'customValues.setForSla': z.strictObject({
		slaId: segment.describe('Required - System SLA id'),
		fieldName: segment.describe('Required - System Custom field name'),
		Value: z
			.string()
			.nullable()
			.describe('New value. For a list, the text of the option.'),
	}),
	'customValues.listForSla': z.strictObject({
		slaId: segment.describe('Required - System SLA ID'),
	}),
	'customValues.getForAgent': z.strictObject({
		agentId: segment.describe('Required - System Agent ID'),
		fieldName: segment.describe('Required - System Custom field name'),
	}),
	'customValues.setForAgent': z.strictObject({
		agentId: segment.describe('Required - System Agent id'),
		fieldName: segment.describe('Required - System Custom field name'),
		Value: z
			.string()
			.nullable()
			.describe('New value. For a list, the text of the option.'),
	}),
	'customValues.listForAgent': z.strictObject({
		agentId: segment.describe('Required - System Agent ID'),
	}),
	'customValues.getForSnmpDevice': z.strictObject({
		snmpDeviceId: segment.describe('Required - System SNMP ID'),
		fieldName: segment.describe('Required - System Custom field name'),
	}),
	'customValues.setForSnmpDevice': z.strictObject({
		snmpDeviceId: segment.describe('Required - System SNMP id'),
		fieldName: segment.describe('Required - System Custom field name'),
		Value: z
			.string()
			.nullable()
			.describe('New value. For a list, the text of the option.'),
	}),
	'customValues.listForSnmpDevice': z.strictObject({
		snmpDeviceId: segment.describe('Required - System SNMP ID'),
	}),
	'customValues.getForTcpDevice': z.strictObject({
		tcpDeviceId: segment.describe('Required - System TCP ID'),
		fieldName: segment.describe('Required - System Custom field name'),
	}),
	'customValues.setForTcpDevice': z.strictObject({
		tcpDeviceId: segment.describe('Required - System TCP id'),
		fieldName: segment.describe('Required - System Custom field name'),
		Value: z
			.string()
			.nullable()
			.describe('New value. For a list, the text of the option.'),
	}),
	'customValues.listForTcpDevice': z.strictObject({
		tcpDeviceId: segment.describe('Required - System TCP ID'),
	}),
	'customValues.getForHttpDevice': z.strictObject({
		httpDeviceId: segment.describe('Required - System HTTP ID'),
		fieldName: segment.describe('Required - System Custom field name'),
	}),
	'customValues.setForHttpDevice': z.strictObject({
		httpDeviceId: segment.describe('Required - System HTTP id'),
		fieldName: segment.describe('Required - System Custom field name'),
		Value: z
			.string()
			.nullable()
			.describe('New value. For a list, the text of the option.'),
	}),
	'customValues.listForHttpDevice': z.strictObject({
		httpDeviceId: segment.describe('Required - System HTTP ID'),
	}),
	'customValues.getForGenericDevice': z.strictObject({
		genericDeviceId: segment.describe('Required - System Generic ID'),
		fieldName: segment.describe('Required - System Custom field name'),
	}),
	'customValues.setForGenericDevice': z.strictObject({
		genericDeviceId: segment.describe('Required - System Generic id'),
		fieldName: segment.describe('Required - System Custom field name'),
		Value: z
			.string()
			.nullable()
			.describe('New value. For a list, the text of the option.'),
	}),
	'customValues.listForGenericDevice': z.strictObject({
		genericDeviceId: segment.describe('Required - System Generic ID'),
	}),
	'customValues.listFields': z.strictObject({}),
	'departments.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
	}),
	'departments.create': z.strictObject({
		Name: z.string(),
		Description: z.string().nullable().optional(),
	}),
	'departments.get': z.strictObject({
		departmentId: segment.describe('Required'),
	}),
	'departments.update': z
		.strictObject({
			departmentId: segment.describe('Required'),
			Name: z.string().nullable().optional(),
			Description: z.string().nullable().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) =>
						item !== undefined && !['departmentId'].includes(name),
				),
			'Give at least one value to change',
		),
	'departments.delete': z.strictObject({
		departmentId: segment.describe('Required'),
	}),
	'devices.listGeneric': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
		customerId: id.optional().describe('Customer ID'),
		monitoringAgentId: id.optional().describe('Monitoring Agent ID'),
	}),
	'devices.getGeneric': z.strictObject({
		deviceId: segment.describe('Required - System Device ID'),
	}),
	'devices.deleteGeneric': z.strictObject({
		deviceId: segment.describe('Required - System Device ID'),
	}),
	'devices.createGeneric': z.strictObject({
		Name: z.string(),
		CustomerID: id.describe('Customer id, from customers.list'),
		FolderID: id
			.nullable()
			.optional()
			.describe('Folder id, the FolderID of an agent or device in it'),
		MonitoringAgentID: id.describe(
			'Id of the agent that watches it, from agents.list',
		),
		Monitored: z
			.boolean()
			.describe('true starts to watch it at once, false only adds it'),
		Hostname: z.string(),
	}),
	'devices.listTcp': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
		customerId: id.optional().describe('Customer ID'),
		monitoringAgentId: id.optional().describe('Monitoring Agent ID'),
	}),
	'devices.getTcp': z.strictObject({
		deviceId: segment.describe('Required - System Device ID'),
	}),
	'devices.deleteTcp': z.strictObject({
		deviceId: segment.describe('Required - System Device ID'),
	}),
	'devices.createTcp': z.strictObject({
		Name: z.string(),
		CustomerID: id.describe('Customer id, from customers.list'),
		FolderID: id
			.nullable()
			.optional()
			.describe('Folder id, the FolderID of an agent or device in it'),
		MonitoringAgentID: id.describe(
			'Id of the agent that watches it, from agents.list',
		),
		Monitored: z
			.boolean()
			.describe('true starts to watch it at once, false only adds it'),
		Hostname: z.string(),
		Ports: z.array(portInput).min(1),
	}),
	'devices.listHttp': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
		customerId: id.optional().describe('Customer ID'),
		monitoringAgentId: id.optional().describe('Monitoring Agent ID'),
	}),
	'devices.getHttp': z.strictObject({
		deviceId: segment.describe('Required - System Device ID'),
	}),
	'devices.deleteHttp': z.strictObject({
		deviceId: segment.describe('Required - System Device ID'),
	}),
	'devices.createHttp': z.strictObject({
		Name: z.string(),
		CustomerID: id.describe('Customer id, from customers.list'),
		FolderID: id
			.nullable()
			.optional()
			.describe('Folder id, the FolderID of an agent or device in it'),
		MonitoringAgentID: id.describe(
			'Id of the agent that watches it, from agents.list',
		),
		Monitored: z
			.boolean()
			.describe('true starts to watch it at once, false only adds it'),
		URL: z.string(),
		Pattern: z.string().nullable().optional(),
	}),
	'devices.listSnmp': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
		customerId: id.optional().describe('Customer ID'),
		monitoringAgentId: id.optional().describe('Monitoring Agent ID'),
	}),
	'devices.getSnmp': z.strictObject({
		deviceId: segment.describe('Required - System Device ID'),
	}),
	'devices.deleteSnmp': z.strictObject({
		deviceId: segment.describe('Required - System Device ID'),
	}),
	'devices.getSnmpByGuid': z.strictObject({
		deviceGuid: segment.describe('Required - System Device GUID'),
	}),
	'devices.createSnmp': z.strictObject({
		Name: z.string(),
		CustomerID: id.describe('Customer id, from customers.list'),
		FolderID: id
			.nullable()
			.optional()
			.describe('Folder id, the FolderID of an agent or device in it'),
		MonitoringAgentID: id.describe(
			'Id of the agent that watches it, from agents.list',
		),
		Monitored: z
			.boolean()
			.describe('true starts to watch it at once, false only adds it'),
		Hostname: z.string(),
		Port: z.number().int().describe('Port to ask, usually 161'),
		SNMPType: z.string().nullable().optional(),
		Community: z
			.string()
			.nullable()
			.optional()
			.describe('Community name that opens the device'),
		SNMPVersion: z.enum(['V1', 'V2']).optional(),
	}),
	'devices.createSnmpV3': z.strictObject({
		Name: z.string(),
		CustomerID: id.describe('Customer id, from customers.list'),
		FolderID: id
			.nullable()
			.optional()
			.describe('Folder id, the FolderID of an agent or device in it'),
		MonitoringAgentID: id.describe(
			'Id of the agent that watches it, from agents.list',
		),
		Monitored: z
			.boolean()
			.describe('true starts to watch it at once, false only adds it'),
		Hostname: z.string(),
		Port: z.number().int().describe('Port to ask, usually 161'),
		SNMPType: z.string().nullable().optional(),
		Username: z.string().nullable().optional(),
		AuthenticationAlg: z.enum(['Undefined', 'SHA1', 'MD5']).optional(),
		PrivacyAlg: z.enum(['Undefined', 'AES', 'DES']).optional(),
		AuthenticationPassword: z.string().nullable().optional(),
		PrivacyPassword: z.string().nullable().optional(),
		_SecurityLevel: z
			.enum(['Undefined', 'Authentication', 'AuthenticationAndPrivacy'])
			.optional(),
	}),
	'knowledgeBase.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
	}),
	'products.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
	}),
	'products.create': z.strictObject({
		Description: z.string(),
		Amount: z.number().describe('Price'),
		SKU: z.string().nullable().optional(),
		Category: z.string().nullable().optional(),
	}),
	'products.get': z.strictObject({
		productId: segment.describe('Required - System product ID'),
	}),
	'products.update': z
		.strictObject({
			productId: segment.describe('Required - System Product ID'),
			Description: z.string().nullable().optional(),
			Amount: z.number().nullable().optional().describe('Price'),
			SKU: z.string().nullable().optional(),
			Archived: z
				.boolean()
				.nullable()
				.optional()
				.describe('true archives it, false brings it back'),
			Category: z.string().nullable().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['productId'].includes(name),
				),
			'Give at least one value to change',
		),
	'products.delete': z.strictObject({
		productId: segment.describe('Required - System Product ID'),
	}),
	'expenses.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
	}),
	'expenses.create': z.strictObject({
		Description: z.string(),
		Amount: z.number().describe('Price'),
		SKU: z.string().nullable().optional(),
		Category: z.string().nullable().optional(),
	}),
	'expenses.get': z.strictObject({
		expenseId: segment.describe('Required - System expense ID'),
	}),
	'expenses.update': z
		.strictObject({
			expenseId: segment.describe('Required - System Expense ID'),
			Description: z.string().nullable().optional(),
			Amount: z.number().nullable().optional().describe('Price'),
			SKU: z.string().nullable().optional(),
			Archived: z
				.boolean()
				.nullable()
				.optional()
				.describe('true archives it, false brings it back'),
			Category: z.string().nullable().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['expenseId'].includes(name),
				),
			'Give at least one value to change',
		),
	'expenses.delete': z.strictObject({
		expenseId: segment.describe('Required - System Expense ID'),
	}),
	'robin.getConfiguration': z.strictObject({}),
	'tickets.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
		customerId: id.optional().describe('Filter by customer ID'),
		ticketStatus: z.string().optional().describe('Filter by ticket status'),
		includeRelations: z
			.boolean()
			.optional()
			.describe(
				'Include RelationType and RelatedTicketId fields (default is false)',
			),
	}),
	'tickets.create': z
		.strictObject({
			TicketTitle: z.string(),
			Description: z.string(),
			TicketPriority: z.enum(['Low', 'Medium', 'High', 'Critical']).optional(),
			TicketImpact: z
				.enum([
					'NoImpact',
					'SiteDown',
					'ServerIssue',
					'Minor',
					'Major',
					'Crisis',
				])
				.optional(),
			TicketStatus: z
				.string()
				.nullable()
				.optional()
				.describe('Name of a status, from tickets.listStatuses'),
			TicketType: z
				.enum(['Incident', 'Problem', 'Request', 'Change'])
				.optional(),
			EndUserID: id
				.nullable()
				.optional()
				.describe('Contact id, from contacts.list'),
			EndUserFirstName: z.string().nullable().optional(),
			EndUserLastName: z.string().nullable().optional(),
			EndUserEmail: z
				.string()
				.nullable()
				.optional()
				.describe('Email of a new contact, with first and last name'),
			EndUserPhone: z.string().nullable().optional(),
			TechnicianContactID: id
				.nullable()
				.optional()
				.describe(
					'Id of a technician, as in the tickets they work on. Or give TechnicianEmail',
				),
			TechnicianEmail: z
				.string()
				.nullable()
				.optional()
				.describe('Email of a technician, instead of the id'),
		})
		.refine(
			(value) => value.EndUserID || value.EndUserEmail,
			'Give EndUserID, or EndUserEmail with the name of a new contact',
		)
		.refine(
			(value) => !/^\s*(deleted|merged)\s*$/i.test(value.TicketStatus ?? ''),
			'A ticket cannot be deleted or merged through its status. To delete it, use tickets.delete',
		),
	'tickets.listWithoutComments': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
		customerId: id.optional().describe('Filter by customer ID'),
		ticketStatus: z.string().optional().describe('Filter by ticket status'),
		includeRelations: z
			.boolean()
			.optional()
			.describe(
				'Include RelationType and RelatedTicketId fields (default is false)',
			),
	}),
	'tickets.listResolved': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
		includeComments: z
			.boolean()
			.optional()
			.describe(
				'Include FirstComment, LastEndUserComment, LastTechnicianComment (default is true)',
			),
		includeRelations: z
			.boolean()
			.optional()
			.describe(
				'Include RelationType and RelatedTicketId fields (default is false)',
			),
	}),
	'tickets.listModified': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
		date: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				"Ticket's last modified date in UTC (default is today. Recommended format ISO 8601)",
			),
		includeComments: z
			.boolean()
			.optional()
			.describe("Include the ticket's last comments (default is false)"),
		includeRelations: z
			.boolean()
			.optional()
			.describe(
				'Include RelationType and RelatedTicketId fields (default is false)',
			),
	}),
	'tickets.get': z.strictObject({
		ticketId: segment.describe('Required - System Ticket ID'),
		includeRelations: z
			.boolean()
			.optional()
			.describe(
				'Include RelationType and RelatedTicketId fields (default is false)',
			),
	}),
	'tickets.update': z
		.strictObject({
			ticketId: segment.describe('Required - System Ticket ID'),
			TicketTitle: z.string().nullable().optional(),
			TicketType: z
				.enum(['Incident', 'Problem', 'Request', 'Change'])
				.optional(),
			TicketPriority: z.enum(['Low', 'Medium', 'High', 'Critical']).optional(),
			TicketImpact: z
				.enum([
					'NoImpact',
					'SiteDown',
					'ServerIssue',
					'Minor',
					'Major',
					'Crisis',
				])
				.optional(),
			TechnicianContactID: id
				.optional()
				.describe(
					'Id of a technician, as in the tickets they work on. Or give TechnicianEmail',
				),
			TechnicianEmail: z
				.string()
				.nullable()
				.optional()
				.describe('Email of a technician, instead of the id'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['ticketId'].includes(name),
				),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.TechnicianContactID === undefined ||
				Number(value.TechnicianContactID) > 0,
			'Autopilot can only be chosen in tickets.create',
		),
	'tickets.setStatus': z
		.strictObject({
			ticketId: segment.describe('Required - System Ticket ID'),
			TicketStatus: z
				.string()
				.trim()
				.min(1)
				.describe('Name of a status, from tickets.listStatuses'),
		})
		.refine(
			(value) => !/^\s*(deleted|merged)\s*$/i.test(value.TicketStatus ?? ''),
			'A ticket cannot be deleted or merged through its status. To delete it, use tickets.delete',
		),
	'tickets.delete': z.strictObject({
		ticketId: segment.describe('Required - System Ticket ID'),
	}),
	'tickets.listComments': z.strictObject({
		ticketId: segment.describe('Required - System Ticket ID'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
	}),
	'tickets.reply': z
		.strictObject({
			ticketId: segment,
			CommentText: z.string().describe('Text of the comment'),
			CommentTimestampUTC: z.iso
				.datetime({ offset: true, local: true })
				.optional()
				.describe('When it was written, in UTC. Now when it is left out'),
			TechnicianId: id
				.optional()
				.describe('Id of the technician who writes it'),
			TechnicianEmail: z
				.string()
				.optional()
				.describe('Email of the technician, instead of the id'),
		})
		.refine(
			(value) => value.TechnicianId || value.TechnicianEmail,
			'Give TechnicianId or TechnicianEmail',
		),
	'tickets.addInternalNote': z
		.strictObject({
			ticketId: segment,
			CommentText: z.string().describe('Text of the comment'),
			CommentTimestampUTC: z.iso
				.datetime({ offset: true, local: true })
				.optional()
				.describe('When it was written, in UTC. Now when it is left out'),
			TechnicianId: id
				.optional()
				.describe('Id of the technician who writes it'),
			TechnicianEmail: z
				.string()
				.optional()
				.describe('Email of the technician, instead of the id'),
		})
		.refine(
			(value) => value.TechnicianId || value.TechnicianEmail,
			'Give TechnicianId or TechnicianEmail',
		),
	'tickets.addContactComment': z.strictObject({
		ticketId: segment,
		CommentText: z.string().describe('Text of the comment'),
		CommentTimestampUTC: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe('When it was written, in UTC. Now when it is left out'),
		EnduserId: id.describe('Id of the contact who wrote it'),
	}),
	'tickets.listTags': z.strictObject({
		ticketId: segment.describe('Required - System Ticket ID'),
	}),
	'tickets.listAttachments': z.strictObject({
		ticketId: segment.describe('Required - System Ticket ID'),
	}),
	'tickets.getBillableDuration': z.strictObject({
		ticketId: segment.describe('Required - System Ticket ID'),
	}),
	'tickets.listBillableDurations': z.strictObject({
		ticketIds: z.array(id).min(1).max(1000).describe('Ticket ids'),
	}),
	'tickets.getNonBillableDuration': z.strictObject({
		ticketId: segment.describe('Required - System Ticket ID'),
	}),
	'tickets.getWorkHours': z.strictObject({
		ticketId: segment.describe('Required - System Ticket ID'),
	}),
	'tickets.addWorkHours': z
		.strictObject({
			ticketId: segment,
			StartWorkHour: z.iso.datetime({ offset: true, local: true }),
			EndWorkHour: z.iso.datetime({ offset: true, local: true }),
			TechnicianContactID: id
				.nullable()
				.optional()
				.describe(
					'Id of a technician, as in the tickets they work on. Or give TechnicianEmail',
				),
			TechnicianEmail: z
				.string()
				.nullable()
				.optional()
				.describe('Email of a technician, instead of the id'),
			Billiable: z
				.boolean()
				.describe(
					'true counts the time towards what the customer is billed. Atera spells it this way',
				),
			OnCustomerSite: z.boolean().describe('true for work at the customer'),
			Description: z.string().nullable().optional(),
			RateID: id
				.nullable()
				.optional()
				.describe(
					'Id of the rate the time is billed at. Atera does not document which rates it takes here. In its app, a ticket needs a contract with rates before time is billable, so give the RateID of a rate in that contract, from contracts.get, and check RateAmount with tickets.listWorkHours. Time without a rate counts as not billable in its reports',
				),
		})
		.refine(
			(value) => value.TechnicianContactID || value.TechnicianEmail,
			'Give TechnicianContactID or TechnicianEmail',
		)
		.refine(
			(value) =>
				Date.parse(value.StartWorkHour) < Date.parse(value.EndWorkHour),
			'EndWorkHour has to come after StartWorkHour',
		),
	'tickets.summarizeSiteDurations': z.strictObject({
		ticketIds: z.array(id).min(1).max(1000).describe('Ticket ids'),
	}),
	'tickets.listWorkHours': z.strictObject({
		ticketId: segment.describe('Required - System Ticket ID'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
	}),
	'tickets.addRelation': z.strictObject({
		ticketId: segment.describe('Required - System Ticket ID'),
		RelatedTicketId: id.describe('Id of the other ticket'),
		RelationType: z.enum(['Parent', 'Child']),
	}),
	'tickets.removeRelation': z.strictObject({
		ticketId: segment.describe('Required - System Ticket ID'),
		relationType: z
			.enum(['Parent', 'Child'])
			.describe('Required - Relation type to remove (Parent or Child)'),
	}),
	'tickets.listStatuses': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Items per page, up to 500. Atera gives 20 when it is left out',
			),
	}),
	'tickets.listStatusBehaviors': z.strictObject({}),
	'workHours.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. totalPages in the reply says how many there are',
			),
		itemsInPage: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Items per page, up to 50. Atera gives 20 when it is left out'),
		startWorkhour: local
			.optional()
			.describe(
				'Only work that started on or after this day or time, in the time zone of the account. Such as 2027-01-15 or 2027-01-15T08:30:00',
			),
		endWorkhour: local
			.optional()
			.describe(
				'Only work that ended on or before this day or time, in the time zone of the account. Such as 2027-01-15 or 2027-01-15T08:30:00',
			),
		includeRates: z
			.boolean()
			.optional()
			.describe(
				'Include rate information (RateID and RateAmount) in the response (default is false)',
			),
	}),
};

export const ateraEndpointOutputSchemas = {
	'account.get': accountInfoResponseReply,
	'agents.list': z.looseObject({
		items: z.array(agentReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'agents.listForCustomer': z.looseObject({
		items: z.array(agentReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'agents.get': agentReply,
	'agents.delete': z.null(),
	'agents.listForMachine': z.looseObject({
		items: z.array(agentReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'agents.setRelations': z.null(),
	'agents.listInstalledPatches': z.looseObject({
		deviceGuid: text.nullish(),
		timestamp: text.nullish(),
		installedUpdates: z.array(agentInstalledUpdateReply).nullable(),
	}),
	'agents.listAvailablePatches': z.looseObject({
		deviceGuid: text.nullish(),
		timestamp: text.nullish(),
		availableUpdates: z.array(agentAvailableUpdateReply).nullable(),
	}),
	'agents.listInstalledSoftware': z.looseObject({
		deviceGuid: text.nullish(),
		lastUpdate: text.nullish(),
		count: count.nullish(),
		installedSoftware: z.array(installedSoftwareReply).nullable(),
	}),
	'alerts.list': z.looseObject({
		items: z.array(alertReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'alerts.create': z.looseObject({ ActionID: text.nullable() }),
	'alerts.get': alertReply.nullable(),
	'alerts.resolve': z.null(),
	'alerts.delete': z.null(),
	'invoices.list': z.looseObject({
		items: z.array(invoiceReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'invoices.get': invoiceReply,
	'contacts.list': z.looseObject({
		items: z.array(contactReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'contacts.create': z.looseObject({ ActionID: text.nullable() }),
	'contacts.get': contactReply,
	'contacts.update': z.looseObject({ ActionID: text.nullable() }),
	'contacts.setAccess': z.looseObject({ ActionID: text.nullable() }),
	'contacts.delete': z.null(),
	'contracts.list': z.looseObject({
		items: z.array(contractReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'contracts.create': z.looseObject({ ActionID: text.nullable() }),
	'contracts.get': contractReply,
	'contracts.update': z.null(),
	'contracts.listForCustomer': z.looseObject({
		items: z.array(contractReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'customers.list': z.looseObject({
		items: z.array(customerReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'customers.create': z.looseObject({ ActionID: text.nullable() }),
	'customers.get': customerReply,
	'customers.update': z.looseObject({ ActionID: text.nullable() }),
	'customers.delete': z.null(),
	'customers.createFolder': z.looseObject({ ActionID: text.nullable() }),
	'customers.addAttachment': z.looseObject({ ActionID: text.nullable() }),
	'customValues.get': z.array(customValueReply),
	'customValues.getForTicket': z.array(customValueReply),
	'customValues.setForTicket': z.looseObject({ ActionID: text.nullable() }),
	'customValues.listForTicket': z.array(customValueReply),
	'customValues.getForCustomer': z.array(customValueReply),
	'customValues.setForCustomer': z.looseObject({ ActionID: text.nullable() }),
	'customValues.listForCustomer': z.array(customValueReply),
	'customValues.getForContact': z.array(customValueReply),
	'customValues.setForContact': z.looseObject({ ActionID: text.nullable() }),
	'customValues.listForContact': z.array(customValueReply),
	'customValues.getForContract': z.array(customValueReply),
	'customValues.setForContract': z.looseObject({ ActionID: text.nullable() }),
	'customValues.listForContract': z.array(customValueReply),
	'customValues.getForSla': z.array(customValueReply),
	'customValues.setForSla': z.looseObject({ ActionID: text.nullable() }),
	'customValues.listForSla': z.array(customValueReply),
	'customValues.getForAgent': z.array(customValueReply),
	'customValues.setForAgent': z.looseObject({ ActionID: text.nullable() }),
	'customValues.listForAgent': z.array(customValueReply),
	'customValues.getForSnmpDevice': z.array(customValueReply),
	'customValues.setForSnmpDevice': z.looseObject({ ActionID: text.nullable() }),
	'customValues.listForSnmpDevice': z.array(customValueReply),
	'customValues.getForTcpDevice': z.array(customValueReply),
	'customValues.setForTcpDevice': z.looseObject({ ActionID: text.nullable() }),
	'customValues.listForTcpDevice': z.array(customValueReply),
	'customValues.getForHttpDevice': z.array(customValueReply),
	'customValues.setForHttpDevice': z.looseObject({ ActionID: text.nullable() }),
	'customValues.listForHttpDevice': z.array(customValueReply),
	'customValues.getForGenericDevice': z.array(customValueReply),
	'customValues.setForGenericDevice': z.looseObject({
		ActionID: text.nullable(),
	}),
	'customValues.listForGenericDevice': z.array(customValueReply),
	'customValues.listFields': z.array(customFieldReply),
	'departments.list': z.looseObject({
		items: z.array(departmentReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'departments.create': z.looseObject({ ActionID: text.nullable() }),
	'departments.get': departmentReply,
	'departments.update': z.looseObject({ ActionID: text.nullable() }),
	'departments.delete': z.null(),
	'devices.listGeneric': z.looseObject({
		items: z.array(genericDeviceReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'devices.getGeneric': genericDeviceReply,
	'devices.deleteGeneric': z.null(),
	'devices.createGeneric': createdDeviceResultReply,
	'devices.listTcp': z.looseObject({
		items: z.array(tcpDeviceReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'devices.getTcp': tcpDeviceReply,
	'devices.deleteTcp': z.null(),
	'devices.createTcp': createdDeviceResultReply,
	'devices.listHttp': z.looseObject({
		items: z.array(httpDeviceReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'devices.getHttp': httpDeviceReply,
	'devices.deleteHttp': z.null(),
	'devices.createHttp': createdDeviceResultReply,
	'devices.listSnmp': z.looseObject({
		items: z.array(snmpDeviceReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'devices.getSnmp': snmpDeviceReply,
	'devices.deleteSnmp': z.null(),
	'devices.getSnmpByGuid': snmpDeviceReply,
	'devices.createSnmp': createdDeviceResultReply,
	'devices.createSnmpV3': createdDeviceResultReply,
	'knowledgeBase.list': z.looseObject({
		items: z.array(knowledgeBaseReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'products.list': z.looseObject({
		items: z.array(rateReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'products.create': z.looseObject({ ActionID: text.nullable() }),
	'products.get': rateReply,
	'products.update': z.looseObject({ ActionID: text.nullable() }),
	'products.delete': z.null(),
	'expenses.list': z.looseObject({
		items: z.array(rateReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'expenses.create': z.looseObject({ ActionID: text.nullable() }),
	'expenses.get': rateReply,
	'expenses.update': z.looseObject({ ActionID: text.nullable() }),
	'expenses.delete': z.null(),
	'robin.getConfiguration': robinConfigurationReply,
	'tickets.list': z.looseObject({
		items: z.array(ticketReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'tickets.create': z.looseObject({ ActionID: text.nullable() }),
	'tickets.listWithoutComments': z.looseObject({
		items: z.array(ticketReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'tickets.listResolved': z.looseObject({
		items: z.array(ticketReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'tickets.listModified': z.looseObject({
		items: z.array(ticketReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'tickets.get': ticketReply,
	'tickets.update': z.looseObject({ ActionID: text.nullable() }),
	'tickets.setStatus': z.looseObject({ ActionID: text.nullable() }),
	'tickets.delete': z.null(),
	'tickets.listComments': z.looseObject({
		items: z.array(ticketCommentReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'tickets.reply': z.looseObject({ ActionID: text.nullable() }).nullable(),
	'tickets.addInternalNote': z
		.looseObject({ ActionID: text.nullable() })
		.nullable(),
	'tickets.addContactComment': z
		.looseObject({ ActionID: text.nullable() })
		.nullable(),
	'tickets.listTags': z.array(ticketTagReply),
	'tickets.listAttachments': z.array(text),
	'tickets.getBillableDuration': ticketDurationsReply,
	'tickets.listBillableDurations': z.array(ticketDurationsReply),
	'tickets.getNonBillableDuration': ticketDurationsReply,
	'tickets.getWorkHours': ticketWorkHoursSummaryReply,
	'tickets.addWorkHours': z.looseObject({ ActionID: text.nullable() }),
	'tickets.summarizeSiteDurations': z.looseObject({
		TicketsWorkHoursSiteDurationSummaries: z
			.array(ticketWorkHoursSiteDurationSummaryReply)
			.nullable(),
	}),
	'tickets.listWorkHours': z.looseObject({
		items: z.array(ticketWorkHoursReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'tickets.addRelation': z.looseObject({ ActionID: text.nullable() }),
	'tickets.removeRelation': z.null(),
	'tickets.listStatuses': z.looseObject({
		items: z.array(ticketStatusReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
	'tickets.listStatusBehaviors': z.array(ticketStatusBehaviorReply),
	'workHours.list': z.looseObject({
		items: z.array(workhourRecordReply).nullable(),
		page: count.nullish(),
		itemsInPage: count.nullish(),
		totalItemCount: count.nullish(),
		totalPages: count.nullish(),
		prevLink: text.nullish(),
		nextLink: text.nullish(),
	}),
};
