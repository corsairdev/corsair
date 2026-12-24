import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

// Workiz leaves these shapes open: custom field values and caller details.
const value = z.unknown();
const map = z.record(z.string(), z.unknown());
const id = z.union([z.string().min(1), z.number().int()]);
const number = z.union([z.number(), z.string()]);
// Workiz clears these links with an empty string.
const clearedId = z.union([z.string(), z.number().int()]);
const ResponseJobTypeV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	avgDuration: number.nullish(),
	displayOrder: number.nullish(),
	disabled: z.boolean().nullish(),
});
const ResponseJobTypesV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseJobTypeV2Dto).nullish(),
});
const createJobTypeV2DtoInput = z.strictObject({
	name: z.string().describe('The name of the job type.'),
	avgDuration: z
		.number()
		.optional()
		.describe('The average duration in minutes.'),
	displayOrder: z
		.number()
		.describe('The position of the job type in the display list.'),
	disabled: z
		.boolean()
		.optional()
		.describe('Indicates whether the job type is disabled or not.'),
	applyToSubAccounts: z
		.boolean()
		.optional()
		.describe(
			'When true, the job type is also created on all franchise sub-accounts.',
		),
});
const updateJobTypeV2DtoInput = z.strictObject({
	name: z.string().optional().describe('The name of the job type.'),
	avgDuration: z
		.number()
		.optional()
		.describe('The average duration in minutes.'),
	displayOrder: z
		.number()
		.optional()
		.describe('The position of the job type in the display list.'),
	disabled: z
		.boolean()
		.optional()
		.describe('Indicates whether the job type is disabled or not.'),
	applyToSubAccounts: z
		.boolean()
		.optional()
		.describe(
			'When true, the update is also applied to matching job types on all franchise sub-accounts.',
		),
});
const ResponseAdGroupV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	displayOrder: number.nullish(),
	description: z.string().nullish(),
	disabled: z.boolean().nullish(),
});
const ResponseAdGroupsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseAdGroupV2Dto).nullish(),
});
const createAdGroupV2DtoInput = z.strictObject({
	name: z.string().describe('The name of the ad group.'),
	displayOrder: z
		.number()
		.describe('The position of the ad group in the display list.'),
	description: z
		.string()
		.optional()
		.describe('The description of the ad group.'),
	disabled: z
		.boolean()
		.optional()
		.describe('Indicates whether the ad group is disabled or not.'),
});
const updateAdGroupV2DtoInput = z.strictObject({
	name: z.string().optional().describe('The name of the ad group.'),
	displayOrder: z
		.number()
		.optional()
		.describe('The position of the ad group in the display list.'),
	description: z
		.string()
		.optional()
		.describe('The description of the ad group.'),
	disabled: z
		.boolean()
		.optional()
		.describe('Indicates whether the ad group is disabled or not.'),
});
const ResponseGenericTagV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
});
const ResponseTaskV2Dto = z.looseObject({
	id: number.nullish(),
	status: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	start: z.string().nullish(),
	end: z.string().nullish(),
	isAllDay: z.boolean().nullish(),
	tags: z.array(ResponseGenericTagV2Dto).nullish(),
	techIds: z.array(number).nullish(),
	parentType: z.string().nullish(),
	parentId: number.nullish(),
	isDeleted: z.boolean().nullish(),
	updatedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
});
const ResponseTasksV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseTaskV2Dto).nullish(),
});
const createTaskV2DtoInput = z.strictObject({
	title: z.string().describe('The title of the task.'),
	description: z.string().optional().describe('The description of the task.'),
	start: z.string().describe('The time & date when the task starts.'),
	end: z.string().describe('The time & date when the task ends.'),
	isAllDay: z
		.boolean()
		.optional()
		.describe('Whether the task is an all-day task.'),
	tags: z
		.array(z.string())
		.optional()
		.describe('Array of tag IDs to assign to the task (prefix TAG-).'),
	techIds: z
		.array(id)
		.optional()
		.describe('Array of tech IDs assigned to the task (prefix USR-).'),
	parentId: id.describe(
		'The ID of the parent job or lead (prefix JOB- or LD-).',
	),
});
const ResponseCreateTaskV2Dto = z.looseObject({
	id: number.nullish(),
	status: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	start: z.string().nullish(),
	end: z.string().nullish(),
	isAllDay: z.boolean().nullish(),
	tags: z.array(ResponseGenericTagV2Dto).nullish(),
	techIds: z.array(number).nullish(),
	parentType: z.string().nullish(),
	parentId: number.nullish(),
	isDeleted: z.boolean().nullish(),
	updatedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
	progress: number.nullish(),
	total: number.nullish(),
});
const addTaskTagV2DtoInput = z.strictObject({
	tagId: id.describe('The ID of the tag to add (prefix TAG-).'),
});
const ResponseEventV2Dto = z.looseObject({
	id: number.nullish(),
	status: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	start: z.string().nullish(),
	end: z.string().nullish(),
	isAllDay: z.boolean().nullish(),
	techIds: z.array(number).nullish(),
	isDeleted: z.boolean().nullish(),
	updatedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
});
const ResponseEventsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseEventV2Dto).nullish(),
});
const createEventV2DtoInput = z.strictObject({
	status: z
		.enum(['Done', 'Open'])
		.optional()
		.describe('The status of the event.'),
	title: z.string().describe('The title of the event.'),
	description: z.string().optional().describe('The description of the event.'),
	start: z.string().describe('The time & date when the event starts.'),
	end: z.string().describe('The time & date when the event ends.'),
	isAllDay: z
		.boolean()
		.optional()
		.describe('Whether the event is an all-day event.'),
	techIds: z
		.array(id)
		.optional()
		.describe('Array of tech IDs assigned to the event (prefix USR-).'),
});
const ResponseAttachEventV2Dto = z.looseObject({
	id: number.nullish(),
	status: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	start: z.string().nullish(),
	end: z.string().nullish(),
	isAllDay: z.boolean().nullish(),
	techIds: z.array(number).nullish(),
	isDeleted: z.boolean().nullish(),
	updatedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
	attachments: z.array(z.string()).nullish(),
});
const updateEventV2DtoInput = z.strictObject({
	status: z
		.enum(['Done', 'Open'])
		.optional()
		.describe('The status of the event.'),
	title: z.string().optional().describe('The title of the event.'),
	description: z.string().optional().describe('The description of the event.'),
	start: z
		.string()
		.optional()
		.describe('The time & date when the event starts.'),
	end: z.string().optional().describe('The time & date when the event ends.'),
	isAllDay: z
		.boolean()
		.optional()
		.describe('Whether the event is an all-day event.'),
	techIds: z
		.array(id)
		.optional()
		.describe(
			'Array of tech IDs assigned to the event (prefix USR-). Pass an empty array to remove all technicians.',
		),
});
const ResponseTimeOffV2Dto = z.looseObject({
	id: number.nullish(),
	techId: number.nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	status: z.string().nullish(),
	reason: z.string().nullish(),
	details: z.string().nullish(),
	isAllDay: z.boolean().nullish(),
	updatedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
});
const ResponseTimeoffsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseTimeOffV2Dto).nullish(),
});
const createTimeOffV2DtoInput = z.strictObject({
	techId: id.describe('The tech ID to assign the time off to (prefix USR-).'),
	startDate: z.string().describe('The time & date when the time off starts.'),
	endDate: z.string().describe('The time & date when the time off ends.'),
	status: z
		.enum(['approved', 'pending', 'declined'])
		.optional()
		.describe('The status of the time off request.'),
	reason: z
		.enum(['Vacation', 'Sick day', 'Personal', 'Company Added', 'Other'])
		.optional()
		.describe('Reason for the time off.'),
	details: z.string().optional().describe('Details about the time off.'),
	isAllDay: z
		.boolean()
		.optional()
		.describe('Whether the time off is for the entire day.'),
});
const updateTimeOffV2DtoInput = z.strictObject({
	techId: id
		.optional()
		.describe('The tech ID to assign the time off to (prefix USR-).'),
	startDate: z
		.string()
		.optional()
		.describe('The time & date when the time off starts.'),
	endDate: z
		.string()
		.optional()
		.describe('The time & date when the time off ends.'),
	status: z
		.enum(['approved', 'pending', 'declined'])
		.optional()
		.describe('The status of the time off request.'),
	reason: z
		.enum(['Vacation', 'Sick day', 'Personal', 'Company Added', 'Other'])
		.optional()
		.describe('Reason for the time off.'),
	details: z.string().optional().describe('Details about the time off.'),
	isAllDay: z
		.boolean()
		.optional()
		.describe('Whether the time off is for the entire day.'),
});
const ResponseAllClientContactV2Dto = z.looseObject({
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	fullName: z.string().nullish(),
	email: z.string().nullish(),
	primaryPhone: z.string().nullish(),
	secondaryPhone: z.string().nullish(),
	country: z.string().nullish(),
	state: z.string().nullish(),
	city: z.string().nullish(),
	zipcode: z.string().nullish(),
	address: z.string().nullish(),
	role: z.string().nullish(),
	note: z.string().nullish(),
});
const ResponseAllClientV2Dto = z.looseObject({
	id: number.nullish(),
	serialId: number.nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	fullName: z.string().nullish(),
	companyName: z.string().nullish(),
	email: z.string().nullish(),
	primaryExt: z.string().nullish(),
	primaryPhone: z.string().nullish(),
	secondaryExt: z.string().nullish(),
	secondaryPhone: z.string().nullish(),
	country: z.string().nullish(),
	state: z.string().nullish(),
	city: z.string().nullish(),
	zipcode: z.string().nullish(),
	unit: z.string().nullish(),
	address: z.string().nullish(),
	fullAddress: z.string().nullish(),
	clientContacts: z.array(ResponseAllClientContactV2Dto).nullish(),
	created: z.string().nullish(),
});
const ResponseClientsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseAllClientV2Dto).nullish(),
});
const customFieldValueV2DtoInput = z.strictObject({
	id: id.describe('The ID of the custom field (prefix CF-).'),
	value: z
		.union([z.string(), z.number(), z.boolean()])
		.describe('The value of the custom field.'),
});
const createClientV2DtoInput = z.strictObject({
	firstName: z.string().describe('The first name of the client.'),
	lastName: z.string().optional().describe('The last name of the client.'),
	companyName: z
		.string()
		.optional()
		.describe('The company name of the client.'),
	email: z.string().optional().describe('The email address of the client.'),
	primaryExt: z
		.string()
		.optional()
		.describe('The extension number for the primary phone number.'),
	primaryPhone: z
		.string()
		.optional()
		.describe('The primary phone number of the client.'),
	secondaryExt: z
		.string()
		.optional()
		.describe('The extension number for the secondary phone number.'),
	secondaryPhone: z
		.string()
		.optional()
		.describe('The secondary phone number of the client.'),
	addressDetails: z
		.strictObject({
			country: z.string().optional().describe('The country of the address.'),
			state: z.string().optional().describe('The state of the address.'),
			city: z.string().optional().describe('The city of the address.'),
			zipCode: z.string().optional().describe('The ZIP code of the address.'),
			address: z.string().optional().describe('The street address.'),
			unit: z.string().optional().describe('The unit or suite number.'),
		})
		.optional()
		.describe('The service address details of the client.'),
	billingAddressDetails: z
		.strictObject({
			country: z.string().optional().describe('The country of the address.'),
			state: z.string().optional().describe('The state of the address.'),
			city: z.string().optional().describe('The city of the address.'),
			zipCode: z.string().optional().describe('The ZIP code of the address.'),
			address: z.string().optional().describe('The street address.'),
			unit: z.string().optional().describe('The unit or suite number.'),
		})
		.optional()
		.describe('The billing address details of the client.'),
	adGroupId: id.optional().describe('The ID of the ad group (prefix AG-).'),
	lookupAdSourceByClientNumber: z
		.string()
		.optional()
		.describe('A phone number (10 digits).'),
	allowBilling: z
		.boolean()
		.optional()
		.describe('Whether the client allows billing.'),
	parentClientId: id
		.optional()
		.describe('The ID of the parent client (prefix CL-).'),
	taxExempt: z
		.boolean()
		.optional()
		.describe('Whether the client is tax exempt.'),
	taxExemptReason: z
		.enum([
			'1',
			'2',
			'3',
			'4',
			'5',
			'6',
			'7',
			'8',
			'9',
			'10',
			'11',
			'12',
			'13',
			'14',
			'15',
			'99',
		])
		.optional()
		.describe('The tax exemption reason code.'),
	description: z.string().optional().describe('The description of the client.'),
	customFields: z
		.array(customFieldValueV2DtoInput)
		.optional()
		.describe('The custom fields of the client.'),
});
const ResponseOneTagV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	color: z.string().nullish(),
});
const ResponseOneClientContactV2Dto = z.looseObject({
	id: number.nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	fullName: z.string().nullish(),
	email: z.string().nullish(),
	primaryPhone: z.string().nullish(),
	secondaryPhone: z.string().nullish(),
	country: z.string().nullish(),
	state: z.string().nullish(),
	city: z.string().nullish(),
	zipcode: z.string().nullish(),
	address: z.string().nullish(),
	role: z.string().nullish(),
	note: z.string().nullish(),
});
const ResponseOneClientNoteV2Dto = z.looseObject({
	id: number.nullish(),
	note: z.string().nullish(),
	techName: z.string().nullish(),
	createdAt: z.string().nullish(),
});
const ResponseGenericCustomFieldV2Dto = z.looseObject({
	id: number.nullish(),
	fieldName: z.string().nullish(),
	value: value.optional(),
});
const ResponseClientV2Dto = z.looseObject({
	id: number.nullish(),
	serialId: number.nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	fullName: z.string().nullish(),
	companyName: z.string().nullish(),
	description: z.string().nullish(),
	email: z.string().nullish(),
	primaryExt: z.string().nullish(),
	primaryPhone: z.string().nullish(),
	secondaryExt: z.string().nullish(),
	secondaryPhone: z.string().nullish(),
	country: z.string().nullish(),
	state: z.string().nullish(),
	city: z.string().nullish(),
	zipcode: z.string().nullish(),
	unit: z.string().nullish(),
	address: z.string().nullish(),
	serviceAddress: z.string().nullish(),
	serviceAddressId: number.nullish(),
	billingAddress: z.string().nullish(),
	billingAddressId: number.nullish(),
	allowBilling: z.boolean().nullish(),
	taxExempt: z.boolean().nullish(),
	taxExemptReason: z.string().nullish(),
	adGroup: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	tags: z.array(ResponseOneTagV2Dto).nullish(),
	parentClient: z
		.looseObject({
			id: number.nullish(),
			serialId: number.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			fullName: z.string().nullish(),
			companyName: z.string().nullish(),
			description: z.string().nullish(),
			email: z.string().nullish(),
			primaryExt: z.string().nullish(),
			primaryPhone: z.string().nullish(),
			secondaryExt: z.string().nullish(),
			secondaryPhone: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			city: z.string().nullish(),
			zipcode: z.string().nullish(),
			unit: z.string().nullish(),
			address: z.string().nullish(),
			serviceAddress: z.string().nullish(),
			serviceAddressId: number.nullish(),
			billingAddress: z.string().nullish(),
			billingAddressId: number.nullish(),
			allowBilling: z.boolean().nullish(),
			taxExempt: z.boolean().nullish(),
			taxExemptReason: z.string().nullish(),
		})
		.nullish(),
	clientContacts: z.array(ResponseOneClientContactV2Dto).nullish(),
	notes: z.array(ResponseOneClientNoteV2Dto).nullish(),
	customFields: z.array(ResponseGenericCustomFieldV2Dto).nullish(),
	created: z.string().nullish(),
});
const addClientTagV2DtoInput = z.strictObject({
	tagId: id.describe('The ID of the tag to add (prefix TAG-).'),
});
const ResponseClientNoteV2Dto = z.looseObject({
	id: number.nullish(),
	note: z.string().nullish(),
	pin: z.boolean().nullish(),
	techName: z.string().nullish(),
	createdAt: z.string().nullish(),
});
const ResponseClientNotesV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseClientNoteV2Dto).nullish(),
});
const createClientNoteV2DtoInput = z.strictObject({
	note: z.string().describe('The note content.'),
	pin: z
		.boolean()
		.optional()
		.describe('Whether the note is pinned to the top of the list.'),
});
const updateClientNoteV2DtoInput = z.strictObject({
	note: z.string().optional().describe('The note content.'),
	pin: z
		.boolean()
		.optional()
		.describe('Whether the note is pinned to the top of the list.'),
});
const ResponseTagV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	color: z.string().nullish(),
	type: z.string().nullish(),
});
const ResponseTagsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseTagV2Dto).nullish(),
});
const createTagV2DtoInput = z.strictObject({
	name: z.string().describe('The name of the tag.'),
	color: z
		.enum([
			'#0059a0',
			'#be2c2c',
			'#e18a2b',
			'#37d34d',
			'#edce4c',
			'#c04d97',
			'#198218',
			'#3d1c8b',
		])
		.describe('The color of the tag.'),
	type: z
		.enum(['job', 'client', 'call', 'task', 'project'])
		.describe('The type of the tag.'),
});
const updateTagV2DtoInput = z.strictObject({
	name: z.string().optional().describe('The name of the tag.'),
	color: z
		.enum([
			'#0059a0',
			'#be2c2c',
			'#e18a2b',
			'#37d34d',
			'#edce4c',
			'#c04d97',
			'#198218',
			'#3d1c8b',
		])
		.optional()
		.describe('The color of the tag.'),
});
const ResponseCommissionV2Dto = z.looseObject({
	user: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	client: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	job: z
		.looseObject({
			id: number.nullish(),
			serialId: number.nullish(),
			uuid: z.string().nullish(),
			createdDate: z.string().nullish(),
			date: z.string().nullish(),
			endDate: z.string().nullish(),
			total: number.nullish(),
			cost: number.nullish(),
			taxAmount: number.nullish(),
			amountDue: number.nullish(),
		})
		.nullish(),
	amount: number.nullish(),
	source: z.string().nullish(),
	ruleName: z.string().nullish(),
	triggerEvent: z.string().nullish(),
	rateType: z.string().nullish(),
	rateValue: number.nullish(),
	payments: z
		.looseObject({
			cash: number.nullish(),
			credit: number.nullish(),
			check: number.nullish(),
			financing: number.nullish(),
			bankTransfer: number.nullish(),
		})
		.nullish(),
});
const ResponseCommissionsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseCommissionV2Dto).nullish(),
});
const ResponseCommissionTotalV2Dto = z.looseObject({
	user: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	jobCount: number.nullish(),
	totalCommission: number.nullish(),
	jobTotal: number.nullish(),
	payments: z
		.looseObject({
			cash: number.nullish(),
			credit: number.nullish(),
			check: number.nullish(),
			financing: number.nullish(),
			bankTransfer: number.nullish(),
		})
		.nullish(),
});
const ResponseCommissionTotalsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseCommissionTotalV2Dto).nullish(),
});
const ResponseGenericTechV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
});
const ResponseJobLineItemV2Dto = z.looseObject({
	id: number.nullish(),
	serialId: number.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	price: number.nullish(),
	quantity: number.nullish(),
	total: number.nullish(),
	cost: number.nullish(),
	taxable: z.boolean().nullish(),
	discountable: z.boolean().nullish(),
	inventoryManaged: z.boolean().nullish(),
	inventorySync: z.boolean().nullish(),
	inventoryId: number.nullish(),
	optionalConverted: z.boolean().nullish(),
	soldBy: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
});
const ResponsePaymentV2Dto = z.looseObject({
	id: number.nullish(),
	date: z.string().nullish(),
	amount: number.nullish(),
	tipAmount: number.nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	estimateId: number.nullish(),
	confirmationCode: z.string().nullish(),
	collectedById: number.nullish(),
});
const ResponseGenericJobLeadNoteV2Dto = z.looseObject({
	id: number.nullish(),
	techName: z.string().nullish(),
	note: z.string().nullish(),
	timestamp: z.string().nullish(),
});
const ResponseJobV2Dto = z.looseObject({
	id: number.nullish(),
	uuid: z.string().nullish(),
	serialId: number.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	subStatus: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	date: z.string().nullish(),
	endDate: z.string().nullish(),
	isAllDay: z.boolean().nullish(),
	isScheduled: z.boolean().nullish(),
	jobType: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	adGroup: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	description: z.string().nullish(),
	subTotal: number.nullish(),
	discountAmount: number.nullish(),
	serviceFeeAmount: number.nullish(),
	taxableAmount: number.nullish(),
	taxPercent: number.nullish(),
	taxAmount: number.nullish(),
	costing: number.nullish(),
	techExpenses: number.nullish(),
	tipAmount: number.nullish(),
	totalPrice: number.nullish(),
	amountDue: number.nullish(),
	amountDueDate: z.string().nullish(),
	converted: z.boolean().nullish(),
	clientInfo: z
		.looseObject({
			clientId: number.nullish(),
			serialId: number.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			companyName: z.string().nullish(),
			email: z.string().nullish(),
			primaryExt: z.string().nullish(),
			primaryPhone: z.string().nullish(),
			secondaryExt: z.string().nullish(),
			secondaryPhone: z.string().nullish(),
			addressDetails: z
				.looseObject({
					country: z.string().nullish(),
					state: z.string().nullish(),
					city: z.string().nullish(),
					zipCode: z.string().nullish(),
					address: z.string().nullish(),
					unit: z.string().nullish(),
					latitude: number.nullish(),
					longitude: number.nullish(),
					locationKey: z.string().nullish(),
				})
				.nullish(),
			serviceArea: z
				.looseObject({ id: number.nullish(), name: z.string().nullish() })
				.nullish(),
		})
		.nullish(),
	maskedNumber: z
		.looseObject({
			number: z.string().nullish(),
			extension: z.string().nullish(),
			secondaryExtension: z.string().nullish(),
		})
		.nullish(),
	team: z.array(ResponseGenericTechV2Dto).nullish(),
	lineItems: z.array(ResponseJobLineItemV2Dto).nullish(),
	payments: z.array(ResponsePaymentV2Dto).nullish(),
	tags: z.array(ResponseGenericTagV2Dto).nullish(),
	customFields: z.array(ResponseGenericCustomFieldV2Dto).nullish(),
	notes: z.array(ResponseGenericJobLeadNoteV2Dto).nullish(),
	conversionDate: z.string().nullish(),
	statusUpdated: z.string().nullish(),
	utcUpdatedAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
});
const ResponseJobsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseJobV2Dto).nullish(),
	dateRange: z
		.looseObject({
			dateProperty: z.string().nullish(),
			from: z.string().nullish(),
			to: z.string().nullish(),
		})
		.nullish(),
});
const createJobV2DtoInput = z.strictObject({
	date: z
		.string()
		.optional()
		.describe(
			'The scheduled start date and time for the job (Must be before the endDate). Required when isScheduled is true.',
		),
	endDate: z
		.string()
		.optional()
		.describe(
			'The scheduled end date and time for the job (Must be after the start date). Required when isScheduled is true.',
		),
	isAllDay: z
		.boolean()
		.optional()
		.describe('Whether the job is an all-day event.'),
	isScheduled: z
		.boolean()
		.optional()
		.describe(
			'Whether the job is scheduled. When false, the job is created as unscheduled and date/endDate become optional.',
		),
	name: z.string().optional().describe('The name of the job.'),
	description: z.string().optional().describe('The description of the job.'),
	timeZone: z.string().optional().describe('The timezone of the job.'),
	jobTypeId: id.describe('The ID of the job type (prefix JT-).'),
	adGroupId: id.optional().describe('The ID of the ad group (prefix AG-).'),
	clientInfo: z
		.strictObject({
			clientId: id.optional().describe('The ID of the client (prefix CL-).'),
			firstName: z
				.string()
				.optional()
				.describe('The first name of the client.'),
			lastName: z.string().optional().describe('The last name of the client.'),
			email: z.string().optional().describe('The email address of the client.'),
			companyName: z
				.string()
				.optional()
				.describe('The company name of the client.'),
			primaryExt: z
				.string()
				.optional()
				.describe('The extension number for the primary phone number.'),
			primaryPhone: z
				.string()
				.optional()
				.describe('The primary phone number of the client.'),
			secondaryExt: z
				.string()
				.optional()
				.describe('The extension number for the secondary phone number.'),
			secondaryPhone: z
				.string()
				.optional()
				.describe('The secondary phone number of the client.'),
			addressDetails: z
				.strictObject({
					country: z
						.string()
						.optional()
						.describe('The country of the address.'),
					state: z.string().optional().describe('The state of the address.'),
					city: z.string().optional().describe('The city of the address.'),
					zipCode: z
						.string()
						.optional()
						.describe('The ZIP code of the address.'),
					address: z.string().optional().describe('The street address.'),
					unit: z.string().optional().describe('The unit or suite number.'),
				})
				.optional()
				.describe('The address details of the client.'),
		})
		.describe('The client information including address details.'),
	autoApplyServiceArea: z
		.boolean()
		.optional()
		.describe("Whether to set the service area that covers the job's address."),
	lookupAdSourceByClientNumber: z
		.string()
		.optional()
		.describe('A phone number (10 digits).'),
	createdBy: z
		.string()
		.optional()
		.describe('The ID of the user who created the job (prefix USR-).'),
	createdDate: z
		.string()
		.optional()
		.describe('The date and time when the job record was created.'),
	customFields: z
		.array(customFieldValueV2DtoInput)
		.optional()
		.describe('The custom fields of the job.'),
});
const ResponseItemCustomFieldV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	value: z.string().nullish(),
});
const ResponseOneJobLineItemV2Dto = z.looseObject({
	id: number.nullish(),
	serialId: number.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	price: number.nullish(),
	quantity: number.nullish(),
	total: number.nullish(),
	cost: number.nullish(),
	taxable: z.boolean().nullish(),
	discountable: z.boolean().nullish(),
	inventoryManaged: z.boolean().nullish(),
	inventorySync: z.boolean().nullish(),
	inventoryId: number.nullish(),
	optionalConverted: z.boolean().nullish(),
	soldBy: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	customFields: z.array(ResponseItemCustomFieldV2Dto).nullish(),
});
const ResponseGenericAttachmentV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	fileUrl: z.string().nullish(),
});
const ResponseOneJobV2Dto = z.looseObject({
	id: number.nullish(),
	uuid: z.string().nullish(),
	serialId: number.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	subStatus: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	date: z.string().nullish(),
	endDate: z.string().nullish(),
	isAllDay: z.boolean().nullish(),
	isScheduled: z.boolean().nullish(),
	jobType: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	adGroup: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	description: z.string().nullish(),
	subTotal: number.nullish(),
	discountAmount: number.nullish(),
	serviceFeeAmount: number.nullish(),
	taxableAmount: number.nullish(),
	taxPercent: number.nullish(),
	taxAmount: number.nullish(),
	costing: number.nullish(),
	techExpenses: number.nullish(),
	tipAmount: number.nullish(),
	totalPrice: number.nullish(),
	amountDue: number.nullish(),
	amountDueDate: z.string().nullish(),
	converted: z.boolean().nullish(),
	clientInfo: z
		.looseObject({
			clientId: number.nullish(),
			serialId: number.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			companyName: z.string().nullish(),
			email: z.string().nullish(),
			primaryExt: z.string().nullish(),
			primaryPhone: z.string().nullish(),
			secondaryExt: z.string().nullish(),
			secondaryPhone: z.string().nullish(),
			addressDetails: z
				.looseObject({
					country: z.string().nullish(),
					state: z.string().nullish(),
					city: z.string().nullish(),
					zipCode: z.string().nullish(),
					address: z.string().nullish(),
					unit: z.string().nullish(),
					latitude: number.nullish(),
					longitude: number.nullish(),
					locationKey: z.string().nullish(),
				})
				.nullish(),
			serviceArea: z
				.looseObject({ id: number.nullish(), name: z.string().nullish() })
				.nullish(),
		})
		.nullish(),
	maskedNumber: z
		.looseObject({
			number: z.string().nullish(),
			extension: z.string().nullish(),
			secondaryExtension: z.string().nullish(),
		})
		.nullish(),
	team: z.array(ResponseGenericTechV2Dto).nullish(),
	lineItems: z.array(ResponseOneJobLineItemV2Dto).nullish(),
	payments: z.array(ResponsePaymentV2Dto).nullish(),
	tags: z.array(ResponseGenericTagV2Dto).nullish(),
	customFields: z.array(ResponseGenericCustomFieldV2Dto).nullish(),
	notes: z.array(ResponseGenericJobLeadNoteV2Dto).nullish(),
	conversionDate: z.string().nullish(),
	statusUpdated: z.string().nullish(),
	utcUpdatedAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
	attachments: z.array(ResponseGenericAttachmentV2Dto).nullish(),
});
const createGenericPaymentV2DtoInput = z.strictObject({
	type: z
		.enum(['cash', 'credit', 'check'])
		.describe('The type of the payment.'),
	amount: z.number().describe('The payment amount.'),
	confirmationCode: z
		.string()
		.optional()
		.describe('A free-text reference or confirmation note for the payment.'),
	date: z.string().optional().describe('The date and time of the payment.'),
});
const ResponseLinkedPaymentV2Dto = z.looseObject({
	id: number.nullish(),
	date: z.string().nullish(),
	amount: number.nullish(),
	tipAmount: number.nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	estimateId: number.nullish(),
	confirmationCode: z.string().nullish(),
	collectedById: number.nullish(),
	invoiceId: number.nullish(),
	jobId: number.nullish(),
});
const createGenericAttachmentV2DtoInput = z.strictObject({
	fileUrl: z.string().max(2048).describe('The public HTTPS URL of the file.'),
	type: z
		.enum([
			'pdf',
			'jpeg',
			'jpg',
			'jpe',
			'png',
			'gif',
			'webp',
			'doc',
			'docx',
			'xls',
			'xlsx',
			'csv',
		])
		.optional()
		.describe('The file type.'),
	name: z
		.string()
		.max(150)
		.optional()
		.describe('The display name for the attachment.'),
});
const createGenericAttachmentsV2DtoInput = z.strictObject({
	attachments: z
		.array(createGenericAttachmentV2DtoInput)
		.optional()
		.describe(
			'A list of files to download from public URLs and attach, up to 5 per request and 24 MB combined.',
		),
});
const ResponseLeadV2Dto = z.looseObject({
	id: number.nullish(),
	uuid: z.string().nullish(),
	serialId: number.nullish(),
	status: z.string().nullish(),
	date: z.string().nullish(),
	endDate: z.string().nullish(),
	isAllDay: z.boolean().nullish(),
	isScheduled: z.boolean().nullish(),
	jobType: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	adGroup: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	description: z.string().nullish(),
	leadLost: z.boolean().nullish(),
	clientInfo: z
		.looseObject({
			clientId: number.nullish(),
			serialId: number.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			companyName: z.string().nullish(),
			email: z.string().nullish(),
			primaryExt: z.string().nullish(),
			primaryPhone: z.string().nullish(),
			secondaryExt: z.string().nullish(),
			secondaryPhone: z.string().nullish(),
			addressDetails: z
				.looseObject({
					country: z.string().nullish(),
					state: z.string().nullish(),
					city: z.string().nullish(),
					zipCode: z.string().nullish(),
					address: z.string().nullish(),
					unit: z.string().nullish(),
					latitude: number.nullish(),
					longitude: number.nullish(),
					locationKey: z.string().nullish(),
				})
				.nullish(),
			serviceArea: z
				.looseObject({ id: number.nullish(), name: z.string().nullish() })
				.nullish(),
		})
		.nullish(),
	team: z.array(ResponseGenericTechV2Dto).nullish(),
	tags: z.array(ResponseGenericTagV2Dto).nullish(),
	customFields: z.array(ResponseGenericCustomFieldV2Dto).nullish(),
	notes: z.array(ResponseGenericJobLeadNoteV2Dto).nullish(),
	statusUpdated: z.string().nullish(),
	utcUpdatedAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
});
const ResponseLeadsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseLeadV2Dto).nullish(),
});
const createLeadV2DtoInput = z.strictObject({
	date: z
		.string()
		.optional()
		.describe(
			'The scheduled start date and time for the lead (Must be before the endDate). Required when isScheduled is true.',
		),
	endDate: z
		.string()
		.optional()
		.describe(
			'The scheduled end date and time for the lead (Must be after the start date). Required when isScheduled is true.',
		),
	isAllDay: z
		.boolean()
		.optional()
		.describe('Whether the lead is an all-day event.'),
	isScheduled: z
		.boolean()
		.optional()
		.describe(
			'Whether the lead is scheduled. When false, the lead is created as unscheduled and date/endDate become optional.',
		),
	description: z.string().optional().describe('The description of the lead.'),
	timeZone: z.string().optional().describe('The timezone of the lead.'),
	jobTypeId: id.optional().describe('The ID of the job type (prefix JT-).'),
	adGroupId: id.optional().describe('The ID of the ad group (prefix AG-).'),
	clientInfo: z
		.strictObject({
			clientId: id.optional().describe('The ID of the client (prefix CL-).'),
			firstName: z
				.string()
				.optional()
				.describe('The first name of the client.'),
			lastName: z.string().optional().describe('The last name of the client.'),
			email: z.string().optional().describe('The email address of the client.'),
			companyName: z
				.string()
				.optional()
				.describe('The company name of the client.'),
			primaryExt: z
				.string()
				.optional()
				.describe('The extension number for the primary phone number.'),
			primaryPhone: z
				.string()
				.optional()
				.describe(
					'The primary phone number of the client. Required when clientId and email are not provided.',
				),
			secondaryExt: z
				.string()
				.optional()
				.describe('The extension number for the secondary phone number.'),
			secondaryPhone: z
				.string()
				.optional()
				.describe('The secondary phone number of the client.'),
			addressDetails: z
				.strictObject({
					country: z
						.string()
						.optional()
						.describe('The country of the address.'),
					state: z.string().optional().describe('The state of the address.'),
					city: z.string().optional().describe('The city of the address.'),
					zipCode: z
						.string()
						.optional()
						.describe('The ZIP code of the address.'),
					address: z.string().optional().describe('The street address.'),
					unit: z.string().optional().describe('The unit or suite number.'),
				})
				.optional()
				.describe('The address details of the client.'),
		})
		.describe('The client information including address details.'),
	autoApplyServiceArea: z
		.boolean()
		.optional()
		.describe(
			"Whether to set the service area that covers the lead's address.",
		),
	lookupAdSourceByClientNumber: z
		.string()
		.optional()
		.describe('A phone number (10 digits).'),
	createdBy: z
		.string()
		.optional()
		.describe('The ID of the user who created the lead (prefix USR-).'),
	createdDate: z
		.string()
		.optional()
		.describe('The date and time when the lead record was created.'),
	customFields: z
		.array(customFieldValueV2DtoInput)
		.optional()
		.describe('The custom fields of the lead.'),
});
const ResponseOneLeadV2Dto = z.looseObject({
	id: number.nullish(),
	uuid: z.string().nullish(),
	serialId: number.nullish(),
	status: z.string().nullish(),
	date: z.string().nullish(),
	endDate: z.string().nullish(),
	isAllDay: z.boolean().nullish(),
	isScheduled: z.boolean().nullish(),
	jobType: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	adGroup: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	description: z.string().nullish(),
	leadLost: z.boolean().nullish(),
	clientInfo: z
		.looseObject({
			clientId: number.nullish(),
			serialId: number.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			companyName: z.string().nullish(),
			email: z.string().nullish(),
			primaryExt: z.string().nullish(),
			primaryPhone: z.string().nullish(),
			secondaryExt: z.string().nullish(),
			secondaryPhone: z.string().nullish(),
			addressDetails: z
				.looseObject({
					country: z.string().nullish(),
					state: z.string().nullish(),
					city: z.string().nullish(),
					zipCode: z.string().nullish(),
					address: z.string().nullish(),
					unit: z.string().nullish(),
					latitude: number.nullish(),
					longitude: number.nullish(),
					locationKey: z.string().nullish(),
				})
				.nullish(),
			serviceArea: z
				.looseObject({ id: number.nullish(), name: z.string().nullish() })
				.nullish(),
		})
		.nullish(),
	team: z.array(ResponseGenericTechV2Dto).nullish(),
	tags: z.array(ResponseGenericTagV2Dto).nullish(),
	customFields: z.array(ResponseGenericCustomFieldV2Dto).nullish(),
	notes: z.array(ResponseGenericJobLeadNoteV2Dto).nullish(),
	statusUpdated: z.string().nullish(),
	utcUpdatedAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
	attachments: z.array(ResponseGenericAttachmentV2Dto).nullish(),
});
const addJobLeadTagV2DtoInput = z.strictObject({
	tagId: id.describe(
		'The ID of the tag to add (prefix TAG-). Must be a job tag; jobs and leads share the same tags.',
	),
});
const ResponseGenericJobTypeV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
});
const ResponseGenericServiceAreaV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
});
const ResponseUserV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	emailAddress: z.string().nullish(),
	cellPhone: z.string().nullish(),
	address: z.string().nullish(),
	role: z.string().nullish(),
	fieldTech: z.boolean().nullish(),
	active: z.boolean().nullish(),
	notes: z.string().nullish(),
	jobTypes: z.array(ResponseGenericJobTypeV2Dto).nullish(),
	serviceAreas: z.array(ResponseGenericServiceAreaV2Dto).nullish(),
});
const ResponseUsersV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseUserV2Dto).nullish(),
});
const createDeleteUserJobTypeV2DtoInput = z.strictObject({
	jobTypes: z.array(z.string()).describe('Array of job type IDs (prefix JT-).'),
});
const ResponseItemV2Dto = z.looseObject({
	id: number.nullish(),
	serialId: number.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	model: z.string().nullish(),
	category: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	brandId: number.nullish(),
	userManaged: z.boolean().nullish(),
	inventoryManaged: z.boolean().nullish(),
	currentStock: number.nullish(),
	reorderAt: number.nullish(),
	minimumQuantity: number.nullish(),
	cost: number.nullish(),
	price: number.nullish(),
	type: z.string().nullish(),
	taxable: z.boolean().nullish(),
	discountable: z.boolean().nullish(),
	booking: z.boolean().nullish(),
	bookingPrice: number.nullish(),
	bookingJobTypeId: number.nullish(),
	active: z.boolean().nullish(),
	showOnPriceBook: z.boolean().nullish(),
	imageUrl: z.string().nullish(),
	updated: z.string().nullish(),
});
const ResponseItemsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseItemV2Dto).nullish(),
});
const itemCustomFieldValueV2DtoInput = z.strictObject({
	id: id.describe('The ID of the item custom field (prefix ICF-).'),
	value: z.string().describe('The value of the custom field.'),
});
const createItemV2DtoInput = z.strictObject({
	name: z.string().describe('The name of the item.'),
	type: z
		.enum(['service', 'product', 'hours', 'expense', 'equipment', 'warranty'])
		.optional()
		.describe(
			'The type of the item. equipment is only available on plans that include it.',
		),
	price: z.number().describe('The price of the item.'),
	cost: z.number().optional().describe('The cost of the item.'),
	description: z.string().optional().describe('The description of the item.'),
	model: z.string().optional().describe('The model number of the item.'),
	categoryId: id
		.nullable()
		.optional()
		.describe('The ID of the item category (prefix ITC-).'),
	brandId: id
		.nullable()
		.optional()
		.describe('The ID of the item brand (prefix ITB-).'),
	taxable: z.boolean().optional().describe('Whether the item is taxable.'),
	showOnPriceBook: z
		.boolean()
		.optional()
		.describe(
			'Whether the item shows in the price book on the web and mobile apps.',
		),
	inventoryManaged: z
		.boolean()
		.optional()
		.describe('Whether the inventory of the item is managed.'),
	reorderAt: z
		.number()
		.optional()
		.describe(
			'The total stock at which the item should be reordered ("Reorder at" in the web app).',
		),
	minimumQuantity: z
		.number()
		.optional()
		.describe(
			'The minimum quantity the item should have at each inventory before it counts as low stock.',
		),
	booking: z
		.boolean()
		.optional()
		.describe('Whether the item is available in online booking.'),
	bookingPrice: z
		.number()
		.optional()
		.describe('The online booking price of the item.'),
	bookingJobTypeId: id
		.nullable()
		.optional()
		.describe(
			'The job type the item is offered under in online booking (prefix JT-).',
		),
	customFields: z
		.array(itemCustomFieldValueV2DtoInput)
		.optional()
		.describe('Values of item custom fields.'),
});
const ResponseOneItemV2Dto = z.looseObject({
	id: number.nullish(),
	serialId: number.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	model: z.string().nullish(),
	category: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	brandId: number.nullish(),
	userManaged: z.boolean().nullish(),
	inventoryManaged: z.boolean().nullish(),
	currentStock: number.nullish(),
	reorderAt: number.nullish(),
	minimumQuantity: number.nullish(),
	cost: number.nullish(),
	price: number.nullish(),
	type: z.string().nullish(),
	taxable: z.boolean().nullish(),
	discountable: z.boolean().nullish(),
	booking: z.boolean().nullish(),
	bookingPrice: number.nullish(),
	bookingJobTypeId: number.nullish(),
	active: z.boolean().nullish(),
	showOnPriceBook: z.boolean().nullish(),
	imageUrl: z.string().nullish(),
	updated: z.string().nullish(),
	customFields: z.array(ResponseItemCustomFieldV2Dto).nullish(),
});
const ResponseFranchiseV2Dto = z.looseObject({
	id: number.nullish(),
	subAccountId: number.nullish(),
	inviteStatus: z.string().nullish(),
	name: z.string().nullish(),
	customName: z.string().nullish(),
	email: z.string().nullish(),
	description: z.string().nullish(),
	phone: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	accountStatus: z.string().nullish(),
});
const ResponseFranchisesV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseFranchiseV2Dto).nullish(),
});
const ResponseOneFranchiseV2Dto = z.looseObject({
	id: number.nullish(),
	subAccountId: number.nullish(),
	inviteStatus: z.string().nullish(),
	name: z.string().nullish(),
	customName: z.string().nullish(),
	email: z.string().nullish(),
	description: z.string().nullish(),
	phone: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	accountStatus: z.string().nullish(),
	serviceAreas: z.array(ResponseGenericServiceAreaV2Dto).nullish(),
	restrictions: z.array(z.string()).nullish(),
});
const ResponseLeadStatusV2Dto = z.looseObject({ name: z.string().nullish() });
const ResponseLeadStatusesV2Dto = z.looseObject({
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseLeadStatusV2Dto).nullish(),
});
const createLeadStatusV2DtoInput = z.strictObject({
	name: z.string().describe('The name of the lead status.'),
});
const ResponseItemCategoryV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	parentId: number.nullish(),
	active: z.boolean().nullish(),
	updated: z.string().nullish(),
	created: z.string().nullish(),
});
const ResponseItemCategoriesV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseItemCategoryV2Dto).nullish(),
});
const ResponseAllInvoiceV2Dto = z.looseObject({
	id: number.nullish(),
	uuid: z.string().nullish(),
	serialId: number.nullish(),
	name: z.string().nullish(),
	notes: z.string().nullish(),
	jobId: number.nullish(),
	subTotal: number.nullish(),
	taxableAmount: number.nullish(),
	taxPercent: number.nullish(),
	taxAmount: number.nullish(),
	costing: number.nullish(),
	techExpenses: number.nullish(),
	tipAmount: number.nullish(),
	totalPrice: number.nullish(),
	amountDue: number.nullish(),
	amountDueDate: z.string().nullish(),
	updated: z.string().nullish(),
	created: z.string().nullish(),
});
const ResponseInvoicesV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseAllInvoiceV2Dto).nullish(),
});
const createInvoiceV2DtoInput = z.strictObject({
	clientId: id
		.optional()
		.describe('The ID of the client the invoice is created for (prefix CL-).'),
	jobId: id.optional().describe('The ID of the job to invoice (prefix JOB-).'),
	name: z.string().optional().describe('The name of the invoice.'),
});
const ResponseInvoiceLineItemV2Dto = z.looseObject({
	id: number.nullish(),
	productId: number.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	price: number.nullish(),
	quantity: number.nullish(),
	total: number.nullish(),
	cost: number.nullish(),
	taxable: z.boolean().nullish(),
	discountable: z.boolean().nullish(),
	inventoryManaged: z.boolean().nullish(),
	inventorySync: z.boolean().nullish(),
	inventoryId: number.nullish(),
	optionalConverted: z.boolean().nullish(),
	soldBy: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	customFields: z.array(ResponseItemCustomFieldV2Dto).nullish(),
});
const ResponseInvoiceV2Dto = z.looseObject({
	id: number.nullish(),
	uuid: z.string().nullish(),
	serialId: number.nullish(),
	name: z.string().nullish(),
	notes: z.string().nullish(),
	jobId: number.nullish(),
	discountAmount: number.nullish(),
	subTotal: number.nullish(),
	taxableAmount: number.nullish(),
	taxPercent: number.nullish(),
	taxAmount: number.nullish(),
	costing: number.nullish(),
	techExpenses: number.nullish(),
	tipAmount: number.nullish(),
	totalPrice: number.nullish(),
	amountDue: number.nullish(),
	amountDueDate: z.string().nullish(),
	lineItems: z.array(ResponseInvoiceLineItemV2Dto).nullish(),
	payments: z.array(ResponsePaymentV2Dto).nullish(),
	attachments: z.array(ResponseGenericAttachmentV2Dto).nullish(),
	signatureImage: z
		.looseObject({
			id: number.nullish(),
			signedByName: z.string().nullish(),
			imageUrl: z.string().nullish(),
		})
		.nullish(),
	updated: z.string().nullish(),
	created: z.string().nullish(),
});
const ResponseTimesheetV2Dto = z.looseObject({
	id: number.nullish(),
	techId: number.nullish(),
	techName: z.string().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	notes: z.string().nullish(),
	jobId: number.nullish(),
	laborCost: number.nullish(),
	shiftLength: z.string().nullish(),
});
const ResponseTimesheetsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseTimesheetV2Dto).nullish(),
});
const createTimesheetV2DTOInput = z.strictObject({
	techId: id.describe(
		'The ID of the user to clock into this shift (prefix USR-).',
	),
	jobId: id
		.optional()
		.describe('The ID of the job associated with this shift (prefix JOB-).'),
	laborCost: z
		.number()
		.optional()
		.describe('The labor cost per hour of this shift.'),
	startDate: z.string().describe('The start date and time of the shift.'),
	endDate: z.string().describe('The end date and time of the shift.'),
	notes: z.string().optional().describe('The notes of the shift.'),
});
const updateTimesheetV2DtoInput = z.strictObject({
	techId: id
		.optional()
		.describe('The ID of the user clocked into this shift (prefix USR-).'),
	laborCost: z
		.number()
		.optional()
		.describe('The labor cost per hour of this shift.'),
	startDate: z
		.string()
		.optional()
		.describe('The start date and time of the shift.'),
	endDate: z
		.string()
		.optional()
		.describe('The end date and time of the shift.'),
	notes: z.string().optional().describe('The notes of the shift.'),
});
const ResponseItemCustomFieldDefinitionV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	visible: z.boolean().nullish(),
});
const ResponseItemCustomFieldDefinitionsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseItemCustomFieldDefinitionV2Dto).nullish(),
});
const createItemCustomFieldV2DtoInput = z.strictObject({
	name: z.string().describe('The name of the custom field.'),
	type: z
		.enum(['text', 'number', 'quantity'])
		.describe(
			'The type of the custom field: text, number, or quantity (a per-unit number: documents show its total across their line items, value × line item quantity).',
		),
	visible: z
		.boolean()
		.optional()
		.describe(
			'Whether the custom field is shown as a column in the line items of documents.',
		),
});
const updateItemCustomFieldV2DtoInput = z.strictObject({
	name: z.string().optional().describe('The name of the custom field.'),
	visible: z
		.boolean()
		.optional()
		.describe(
			'Whether the custom field is shown as a column in the line items of documents.',
		),
});
const ResponseInventoryV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	primary: z.boolean().nullish(),
});
const ResponseInventoriesV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseInventoryV2Dto).nullish(),
});
const createInventoryV2DtoInput = z.strictObject({
	name: z.string().describe('The name of the inventory.'),
	description: z
		.string()
		.optional()
		.describe('The description of the inventory.'),
});
const ResponseOneInventoryV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	primary: z.boolean().nullish(),
	totalQuantity: number.nullish(),
	totalCost: number.nullish(),
	totalValue: number.nullish(),
});
const updateInventoryV2DtoInput = z.strictObject({
	name: z.string().optional().describe('The name of the inventory.'),
	description: z
		.string()
		.optional()
		.describe('The description of the inventory.'),
});
const ResponseInventoryItemV2Dto = z.looseObject({
	id: number.nullish(),
	serialId: number.nullish(),
	name: z.string().nullish(),
	model: z.string().nullish(),
	quantity: number.nullish(),
	minimumQuantity: number.nullish(),
	price: number.nullish(),
	cost: number.nullish(),
});
const ResponseInventoryItemsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseInventoryItemV2Dto).nullish(),
});
const addInventoryStockV2DtoInput = z.strictObject({
	itemId: id.describe(
		'The ID of the inventory managed item to add stock of (prefix ITM-).',
	),
	quantity: z
		.number()
		.describe('The quantity to add to the stock in the inventory.'),
});
const moveInventoryStockV2DtoInput = z.strictObject({
	toInventoryId: id.describe(
		'The ID of the inventory to move the stock to (prefix INV-).',
	),
	quantity: z.number().describe('The quantity to move.'),
});
const returnInventoryStockV2DtoInput = z.strictObject({
	quantity: z.number().describe('The quantity to return.'),
	reason: z.string().describe('Why the stock is returned.'),
});
const ResponseItemBrandV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
});
const ResponseItemBrandsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseItemBrandV2Dto).nullish(),
});
const createItemBrandV2DtoInput = z.strictObject({
	name: z.string().describe('The name of the item brand.'),
	description: z
		.string()
		.optional()
		.describe('The description of the item brand.'),
});
const updateItemBrandV2DtoInput = z.strictObject({
	name: z.string().optional().describe('The name of the item brand.'),
	description: z
		.string()
		.optional()
		.describe('The description of the item brand.'),
});
const ResponseSearchV2Dto = z.looseObject({
	entityType: z.string().nullish(),
	entityId: number.nullish(),
	uuid: z.string().nullish(),
	serialId: number.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	date: z.string().nullish(),
	totalPrice: number.nullish(),
	amountDue: number.nullish(),
	companyName: z.string().nullish(),
	email: z.string().nullish(),
	primaryPhone: z.string().nullish(),
	fullAddress: z.string().nullish(),
	clientInfo: z
		.looseObject({
			serialId: number.nullish(),
			fullName: z.string().nullish(),
			companyName: z.string().nullish(),
			email: z.string().nullish(),
			primaryPhone: z.string().nullish(),
			fullAddress: z.string().nullish(),
		})
		.nullish(),
});
const ResponseSearchResultsV2Dto = z.looseObject({
	limit: number.nullish(),
	totalResults: number.nullish(),
	data: z.array(ResponseSearchV2Dto).nullish(),
});
const lineItemCustomFieldValueV2DtoInput = z.strictObject({
	id: id.describe('The ID of the item custom field (prefix ICF-).'),
	value: z
		.string()
		.describe('The value of the custom field for this line item.'),
});
const createJobLineItemV2DtoInput = z.strictObject({
	itemId: id.describe(
		'The item to add: either its ID (prefix ITM-) or its serial ID, which is also the serialId of an existing job line item (productId on an estimate or invoice line item).',
	),
	quantity: z.number().optional().describe('The quantity.'),
	price: z.number().optional().describe('The unit price.'),
	cost: z.number().optional().describe('The unit cost.'),
	name: z.string().optional().describe('The name of the line item.'),
	description: z
		.string()
		.optional()
		.describe('The description of the line item.'),
	taxable: z.boolean().optional().describe('Whether the line item is taxable.'),
	soldBy: z
		.string()
		.optional()
		.describe(
			'The ID of the user who sold the line item (prefix USR-), credited for commissions.',
		),
	customFields: z
		.array(lineItemCustomFieldValueV2DtoInput)
		.optional()
		.describe(
			'Array of item custom field values. They are merged over the values of the item.',
		),
	inventoryId: id
		.optional()
		.describe('The inventory to take the stock from (prefix INV-).'),
});
const createJobLineItemsV2DtoInput = z.strictObject({
	items: z
		.array(createJobLineItemV2DtoInput)
		.describe(
			'A list of line items to add, in order, after the existing ones.',
		),
});
const updateJobLineItemV2DtoInput = z.strictObject({
	quantity: z.number().optional().describe('The quantity.'),
	price: z.number().optional().describe('The unit price.'),
	cost: z.number().optional().describe('The unit cost.'),
	name: z.string().optional().describe('The name of the line item.'),
	description: z
		.string()
		.optional()
		.describe('The description of the line item.'),
	taxable: z.boolean().optional().describe('Whether the line item is taxable.'),
	soldBy: z
		.string()
		.optional()
		.describe(
			'The ID of the user who sold the line item (prefix USR-), credited for commissions.',
		),
	customFields: z
		.array(lineItemCustomFieldValueV2DtoInput)
		.optional()
		.describe(
			'Array of item custom field values. They are merged over the current values; fields not sent keep their value.',
		),
	inventoryId: id
		.optional()
		.describe(
			'Moves the line item to another inventory (prefix INV-): its stock goes back to the current inventory and the quantity is taken from the new one.',
		),
});
const ResponseJobSubStatusV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	parentName: z.string().nullish(),
	color: z.string().nullish(),
});
const ResponseJobSubStatusesV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseJobSubStatusV2Dto).nullish(),
});
const createJobSubStatusV2DtoInput = z.strictObject({
	name: z.string().describe('The name of the job sub status.'),
	parentName: z
		.enum(['In progress', 'Canceled', 'Pending', 'done pending approval'])
		.describe('The name of the parent job status.'),
	color: z
		.enum([
			'silver',
			'blue',
			'green',
			'orange',
			'red',
			'anthracite',
			'grey',
			'azure',
			'denim',
			'royalBlue',
			'crimson',
			'cerise',
			'apricot',
			'cream',
			'bronze',
			'yellow',
			'emerald',
			'forest',
			'purple',
			'plum',
			'lavender',
			'violet',
			'slate',
		])
		.describe('The color key for the job sub status.'),
});
const updateJobSubStatusV2DtoInput = z.strictObject({
	name: z.string().optional().describe('The name of the job sub status.'),
	color: z
		.enum([
			'silver',
			'blue',
			'green',
			'orange',
			'red',
			'anthracite',
			'grey',
			'azure',
			'denim',
			'royalBlue',
			'crimson',
			'cerise',
			'apricot',
			'cream',
			'bronze',
			'yellow',
			'emerald',
			'forest',
			'purple',
			'plum',
			'lavender',
			'violet',
			'slate',
		])
		.optional()
		.describe('The color key for the job sub status.'),
});
const ResponseJobLeadTechnitionV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	emailAddress: z.string().nullish(),
	isPrimary: z.boolean().nullish(),
});
const ResponseJobTechnitionsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseJobLeadTechnitionV2Dto).nullish(),
});
const createJobLeadTechnitionV2DtoInput = z.strictObject({
	technitionId: id.describe('The ID of the technician (prefix USR-).'),
	isPrimary: z
		.boolean()
		.optional()
		.describe('Whether the technician is the primary technician.'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'Whether to replace the existing technician, works only if the option "Allow Multiple Technicians" is disabled in the account settings.',
		),
});
const ResponseLeadTechnitionsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseJobLeadTechnitionV2Dto).nullish(),
});
const ResponseJobLeadNotesV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseGenericJobLeadNoteV2Dto).nullish(),
});
const createJobLeadNoteV2DtoInput = z.strictObject({
	note: z
		.string()
		.max(1000)
		.describe('The note content, up to 1000 characters.'),
});
const updateJobLeadNoteV2DtoInput = z.strictObject({
	note: z
		.string()
		.max(1000)
		.describe('The new note content, up to 1000 characters.'),
});
const ResponseCustomFieldV2Dto = z.looseObject({
	id: number.nullish(),
	entityType: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	groupId: number.nullish(),
	jobTypes: z.array(ResponseGenericJobTypeV2Dto).nullish(),
	options: z.array(z.string()).nullish(),
	position: number.nullish(),
	required: z.boolean().nullish(),
	requiredClose: z.boolean().nullish(),
	searchable: z.boolean().nullish(),
});
const ResponseCustomFieldsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseCustomFieldV2Dto).nullish(),
});
const createCustomFieldV2DtoInput = z.strictObject({
	entityType: z
		.enum(['JOB', 'CLIENT'])
		.describe('The entity type of the custom field.'),
	name: z.string().describe('The custom field name.'),
	type: z
		.enum([
			'Text',
			'Number',
			'Date',
			'Drop Down',
			'Checkbox',
			'Large Text',
			'File Upload',
		])
		.describe('The type of the custom field.'),
	groupId: id
		.optional()
		.describe('The ID of the custom fields group (prefix CFG-).'),
	jobTypes: z
		.array(z.string())
		.optional()
		.describe(
			'Array of job type IDs to associate with the custom field (prefix JT-).',
		),
	options: z
		.array(z.string())
		.optional()
		.describe('The options of the custom field (Drop Down type only).'),
	position: z.number().optional().describe('The position of the custom field.'),
	required: z
		.boolean()
		.optional()
		.describe('Indicates whether the custom field is required or not.'),
	requiredClose: z
		.boolean()
		.optional()
		.describe(
			'Indicates whether the custom field is required to close the job.',
		),
	searchable: z
		.boolean()
		.optional()
		.describe('Indicates whether the custom field is searchable or not.'),
});
const updateCustomFieldV2DtoInput = z.strictObject({
	name: z.string().optional().describe('The custom field name.'),
	groupId: id
		.optional()
		.describe('The ID of the custom fields group (prefix CFG-).'),
	jobTypes: z
		.array(z.string())
		.optional()
		.describe(
			'Array of job type IDs to associate with the custom field (prefix JT-).',
		),
	options: z
		.array(z.string())
		.optional()
		.describe('The options of the custom field (Drop Down type only).'),
	position: z.number().optional().describe('The position of the custom field.'),
	required: z
		.boolean()
		.optional()
		.describe('Indicates whether the custom field is required or not.'),
	requiredClose: z
		.boolean()
		.optional()
		.describe(
			'Indicates whether the custom field is required to close the job.',
		),
	searchable: z
		.boolean()
		.optional()
		.describe('Indicates whether the custom field is searchable or not.'),
});
const ResponseCustomFieldsGroupV2Dto = z.looseObject({
	id: number.nullish(),
	entityType: z.string().nullish(),
	name: z.string().nullish(),
});
const ResponseCustomFieldsGroupsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseCustomFieldsGroupV2Dto).nullish(),
});
const createCustomFieldsGroupV2DtoInput = z.strictObject({
	entityType: z
		.enum(['JOB', 'CLIENT'])
		.describe('The entity type of the custom fields group.'),
	name: z.string().describe('The custom fields group name.'),
});
const updateCustomFieldsGroupV2DtoInput = z.strictObject({
	name: z.string().optional().describe('The custom fields group name.'),
});
const ResponseSubTaxV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	rate: number.nullish(),
	itemType: z.string().nullish(),
});
const ResponseTaxV2Dto = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	rate: number.nullish(),
	agency: z.string().nullish(),
	isDefault: z.boolean().nullish(),
	active: z.boolean().nullish(),
	isGroup: z.boolean().nullish(),
	subTaxes: z.array(ResponseSubTaxV2Dto).nullish(),
	disabledOn: z.string().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
});
const ResponseTaxesV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseTaxV2Dto).nullish(),
});
const createSubTaxV2DtoInput = z.strictObject({
	taxId: id.describe(
		'The ID of an active tax that is not a tax group (prefix TAX-).',
	),
	itemType: z
		.enum([
			'product',
			'service',
			'hours',
			'expense',
			'equipment',
			'warranty',
			'asset',
		])
		.nullable()
		.optional()
		.describe('Applies this tax only to items of this type.'),
});
const createTaxV2DtoInput = z.strictObject({
	name: z.string().describe('The name of the tax.'),
	rate: z
		.number()
		.optional()
		.describe('The tax rate, as a percentage between 0 and 100.'),
	agency: z
		.string()
		.nullable()
		.optional()
		.describe('The tax agency information.'),
	isDefault: z
		.boolean()
		.optional()
		.describe(
			'Makes this the default tax of the account, applied to new documents.',
		),
	isGroup: z
		.boolean()
		.optional()
		.describe('Whether the tax is a tax group, made of the taxes in subTaxes.'),
	subTaxes: z
		.array(createSubTaxV2DtoInput)
		.optional()
		.describe('Array of the taxes that make up the tax group, at least 2.'),
});
const ResponseAvailabilitySlotV2Dto = z.looseObject({
	startTime: z.string().nullish(),
	startTimestamp: number.nullish(),
	slotLength: number.nullish(),
	totalSpots: number.nullish(),
	openSpots: number.nullish(),
	userIds: z.array(number).nullish(),
});
const ResponseAvailabilitySlotsV2Dto = z.looseObject({
	totalResults: number.nullish(),
	data: z.array(ResponseAvailabilitySlotV2Dto).nullish(),
});
const BlockingEntitiesV2Dto = z.looseObject({
	type: z.string().nullish(),
	id: number.nullish(),
	name: z.string().nullish(),
});
const ResponseBlockingEntityV2Dto = z.looseObject({
	startTime: z.string().nullish(),
	startTimestamp: number.nullish(),
	blockingEntities: z.array(BlockingEntitiesV2Dto).nullish(),
});
const ResponseBlockingEntitiesV2Dto = z.looseObject({
	totalResults: number.nullish(),
	data: z.array(ResponseBlockingEntityV2Dto).nullish(),
});
const ResponseCallV2Dto = z.looseObject({
	id: number.nullish(),
	direction: z.string().nullish(),
	from: z.string().nullish(),
	to: z.string().nullish(),
	callMaskingNumber: z.string().nullish(),
	duration: number.nullish(),
	status: z.string().nullish(),
	hasRecording: z.boolean().nullish(),
	flowName: z.string().nullish(),
	adGroupId: number.nullish(),
	clientId: number.nullish(),
	clientName: z.string().nullish(),
	jobId: number.nullish(),
	leadId: number.nullish(),
	answeredByUserId: number.nullish(),
	answeredByUserName: z.string().nullish(),
	calledByUserId: number.nullish(),
	calledByUserName: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	insights: z
		.looseObject({
			sentiment: z.string().nullish(),
			intent: z.string().nullish(),
			dispatcherScore: number.nullish(),
			objection: z.string().nullish(),
			pricingDiscussed: z.boolean().nullish(),
			booked: z.boolean().nullish(),
		})
		.nullish(),
	updatedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
});
const ResponseCallsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseCallV2Dto).nullish(),
	dateRange: z
		.looseObject({
			dateProperty: z.string().nullish(),
			from: z.string().nullish(),
			to: z.string().nullish(),
		})
		.nullish(),
});
const ResponseOneCallV2Dto = z.looseObject({
	id: number.nullish(),
	direction: z.string().nullish(),
	from: z.string().nullish(),
	to: z.string().nullish(),
	callMaskingNumber: z.string().nullish(),
	duration: number.nullish(),
	status: z.string().nullish(),
	hasRecording: z.boolean().nullish(),
	flowName: z.string().nullish(),
	adGroupId: number.nullish(),
	clientId: number.nullish(),
	clientName: z.string().nullish(),
	jobId: number.nullish(),
	leadId: number.nullish(),
	answeredByUserId: number.nullish(),
	answeredByUserName: z.string().nullish(),
	calledByUserId: number.nullish(),
	calledByUserName: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	insights: z
		.looseObject({
			sentiment: z.string().nullish(),
			intent: z.string().nullish(),
			dispatcherScore: number.nullish(),
			objection: z.string().nullish(),
			pricingDiscussed: z.boolean().nullish(),
			booked: z.boolean().nullish(),
		})
		.nullish(),
	updatedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
	transcript: z.string().nullish(),
	voicemailTranscription: z.string().nullish(),
	recordingUrl: z.string().nullish(),
	recordingUrlExpiresAt: z.string().nullish(),
});
const ResponseConversationV2Dto = z.looseObject({
	contact: z
		.looseObject({
			id: number.nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			phone: z.string().nullish(),
			email: z.string().nullish(),
		})
		.nullish(),
	lastMessage: z
		.looseObject({
			id: number.nullish(),
			date: z.string().nullish(),
			direction: z.string().nullish(),
			channel: z.string().nullish(),
			body: z.string().nullish(),
		})
		.nullish(),
	isRead: z.boolean().nullish(),
	isArchived: z.boolean().nullish(),
});
const ResponseConversationsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseConversationV2Dto).nullish(),
});
const ResponseMessageV2Dto = z.looseObject({
	id: number.nullish(),
	date: z.string().nullish(),
	direction: z.string().nullish(),
	channel: z.string().nullish(),
	body: z.string().nullish(),
	status: z.string().nullish(),
	error: z
		.looseObject({ code: z.string().nullish(), message: z.string().nullish() })
		.nullish(),
	sentByName: z.string().nullish(),
	contact: z
		.looseObject({
			id: number.nullish(),
			type: z.string().nullish(),
			phone: z.string().nullish(),
			email: z.string().nullish(),
		})
		.nullish(),
});
const ResponseMessagesV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseMessageV2Dto).nullish(),
});
const createMessageV2DtoInput = z.strictObject({
	channel: z
		.enum(['sms', 'email'])
		.optional()
		.describe('How to send the message: sms (the default) or email.'),
	to: z
		.enum(['primaryPhone', 'secondaryPhone', 'cellPhone'])
		.optional()
		.describe(
			'Which phone number to text, for SMS only: primaryPhone (the default) or secondaryPhone for a client, cellPhone for a user.',
		),
	message: z
		.string()
		.describe(
			'The text of the message: up to 1600 characters for SMS and 10000 for email.',
		),
});
const ResponseAllEstimateV2Dto = z.looseObject({
	id: number.nullish(),
	status: z.string().nullish(),
	serialId: number.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	notes: z.string().nullish(),
	imageUrl: z.string().nullish(),
	clientId: number.nullish(),
	jobId: number.nullish(),
	taxPercent: number.nullish(),
	taxableAmount: number.nullish(),
	taxAmount: number.nullish(),
	isDepositPercentage: z.boolean().nullish(),
	deposit: number.nullish(),
	subTotal: number.nullish(),
	total: number.nullish(),
	declineReason: z.string().nullish(),
	sentDate: z.string().nullish(),
	estimateDate: z.string().nullish(),
	lastViewedDate: z.string().nullish(),
	statusUpdatedAt: z.string().nullish(),
	approvedAt: z.string().nullish(),
	updated: z.string().nullish(),
	created: z.string().nullish(),
});
const ResponseEstimatesV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseAllEstimateV2Dto).nullish(),
});
const createEstimateV2DtoInput = z.strictObject({
	clientId: id.describe(
		'The ID of the client the estimate is created for (prefix CL-).',
	),
	jobId: id
		.optional()
		.describe(
			'The ID of the job or lead to attach the estimate to (prefix JOB- or LD-).',
		),
	name: z.string().optional().describe('The name of the estimate.'),
	description: z
		.string()
		.optional()
		.describe('The description of the estimate.'),
	notes: z.string().optional().describe('The notes of the estimate.'),
	createdDate: z
		.string()
		.optional()
		.describe(
			'The date and time when the estimate record was created, in the account timezone.',
		),
});
const ResponseEstimateLineItemV2Dto = z.looseObject({
	id: number.nullish(),
	productId: number.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	price: number.nullish(),
	quantity: number.nullish(),
	total: number.nullish(),
	cost: number.nullish(),
	taxable: z.boolean().nullish(),
	discountable: z.boolean().nullish(),
	optional: z.boolean().nullish(),
	soldBy: z
		.looseObject({ id: number.nullish(), name: z.string().nullish() })
		.nullish(),
	customFields: z.array(ResponseItemCustomFieldV2Dto).nullish(),
});
const ResponseOneEstimateV2Dto = z.looseObject({
	id: number.nullish(),
	status: z.string().nullish(),
	serialId: number.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	notes: z.string().nullish(),
	imageUrl: z.string().nullish(),
	clientId: number.nullish(),
	jobId: number.nullish(),
	discountAmount: number.nullish(),
	taxPercent: number.nullish(),
	taxableAmount: number.nullish(),
	taxAmount: number.nullish(),
	isDepositPercentage: z.boolean().nullish(),
	deposit: number.nullish(),
	subTotal: number.nullish(),
	total: number.nullish(),
	declineReason: z.string().nullish(),
	lineItems: z.array(ResponseEstimateLineItemV2Dto).nullish(),
	payments: z.array(ResponsePaymentV2Dto).nullish(),
	attachments: z.array(ResponseGenericAttachmentV2Dto).nullish(),
	signatureImage: z
		.looseObject({
			id: number.nullish(),
			signedByName: z.string().nullish(),
			imageUrl: z.string().nullish(),
		})
		.nullish(),
	sentDate: z.string().nullish(),
	estimateDate: z.string().nullish(),
	lastViewedDate: z.string().nullish(),
	statusUpdatedAt: z.string().nullish(),
	approvedAt: z.string().nullish(),
	updated: z.string().nullish(),
	created: z.string().nullish(),
});
const createEstimateLineItemV2DtoInput = z.strictObject({
	itemId: id.describe(
		'The item to add: either its ID (prefix ITM-) or its serial ID, which is also the serialId of an existing job line item (productId on an estimate or invoice line item).',
	),
	quantity: z.number().optional().describe('The quantity.'),
	price: z.number().optional().describe('The unit price.'),
	cost: z.number().optional().describe('The unit cost.'),
	name: z.string().optional().describe('The name of the line item.'),
	description: z
		.string()
		.optional()
		.describe('The description of the line item.'),
	taxable: z.boolean().optional().describe('Whether the line item is taxable.'),
	soldBy: z
		.string()
		.optional()
		.describe(
			'The ID of the user who sold the line item (prefix USR-), credited for commissions.',
		),
	customFields: z
		.array(lineItemCustomFieldValueV2DtoInput)
		.optional()
		.describe(
			'Array of item custom field values. They are merged over the values of the item.',
		),
	optional: z
		.boolean()
		.optional()
		.describe('Whether the line item is optional for the client.'),
});
const createEstimateLineItemsV2DtoInput = z.strictObject({
	items: z
		.array(createEstimateLineItemV2DtoInput)
		.describe(
			'A list of line items to add, in order, after the existing ones.',
		),
});
const updateEstimateLineItemV2DtoInput = z.strictObject({
	quantity: z.number().optional().describe('The quantity.'),
	price: z.number().optional().describe('The unit price.'),
	cost: z.number().optional().describe('The unit cost.'),
	name: z.string().optional().describe('The name of the line item.'),
	description: z
		.string()
		.optional()
		.describe('The description of the line item.'),
	taxable: z.boolean().optional().describe('Whether the line item is taxable.'),
	soldBy: z
		.string()
		.optional()
		.describe(
			'The ID of the user who sold the line item (prefix USR-), credited for commissions.',
		),
	customFields: z
		.array(lineItemCustomFieldValueV2DtoInput)
		.optional()
		.describe(
			'Array of item custom field values. They are merged over the current values; fields not sent keep their value.',
		),
	optional: z
		.boolean()
		.optional()
		.describe('Whether the line item is optional for the client.'),
});
const ResponseDetailedPaymentV2Dto = z.looseObject({
	id: number.nullish(),
	date: z.string().nullish(),
	amount: number.nullish(),
	tipAmount: number.nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	estimateId: number.nullish(),
	confirmationCode: z.string().nullish(),
	collectedById: number.nullish(),
	invoiceId: number.nullish(),
	jobId: number.nullish(),
	netAmount: number.nullish(),
	processingFee: number.nullish(),
	creditCardServiceFee: number.nullish(),
	clientId: number.nullish(),
});
const ResponsePaymentsV2Dto = z.looseObject({
	pageSize: number.nullish(),
	page: number.nullish(),
	totalResults: number.nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(ResponseDetailedPaymentV2Dto).nullish(),
});

export const workizEndpointInputSchemas = {
	'jobTypes.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		disabled: z.boolean().optional().describe('Filter by disabled state.'),
	}),
	'jobTypes.create': z.strictObject({ body: createJobTypeV2DtoInput }),
	'jobTypes.get': z.strictObject({
		id: id.describe('The job type ID (prefix JT-).'),
	}),
	'jobTypes.update': z.strictObject({
		id: id.describe('The job type ID (prefix JT-).'),
		body: updateJobTypeV2DtoInput,
	}),
	'jobTypes.disable': z.strictObject({
		id: id.describe('The job type ID (prefix JT-).'),
	}),
	'adGroups.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		disabled: z.boolean().optional().describe('Filter by disabled state.'),
	}),
	'adGroups.create': z.strictObject({ body: createAdGroupV2DtoInput }),
	'adGroups.get': z.strictObject({
		id: id.describe('The ad group ID (prefix AG-).'),
	}),
	'adGroups.update': z.strictObject({
		id: id.describe('The ad group ID (prefix AG-).'),
		body: updateAdGroupV2DtoInput,
	}),
	'adGroups.disable': z.strictObject({
		id: id.describe('The ad group ID (prefix AG-).'),
	}),
	'tasks.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum(['start', 'status'])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
	}),
	'tasks.create': z.strictObject({ body: createTaskV2DtoInput }),
	'tasks.get': z.strictObject({ id: id }),
	'tasks.update': z.strictObject({
		id: id,
		body: z.strictObject({
			status: z
				.enum(['Done', 'Open'])
				.optional()
				.describe('The status of the task.'),
			title: z.string().optional().describe('The title of the task.'),
			description: z
				.string()
				.optional()
				.describe('The description of the task.'),
			start: z
				.string()
				.optional()
				.describe('The time & date when the task starts.'),
			end: z
				.string()
				.optional()
				.describe('The time & date when the task ends.'),
			isAllDay: z
				.boolean()
				.optional()
				.describe('Whether the task is an all-day task.'),
			techIds: z
				.array(id)
				.optional()
				.describe(
					'Array of tech IDs assigned to the task (prefix USR-). Pass an empty array to remove all technicians.',
				),
		}),
	}),
	'tasks.delete': z.strictObject({ id: id }),
	'tasks.addTag': z.strictObject({
		taskId: id.describe('The task ID (prefix TSK-).'),
		body: addTaskTagV2DtoInput,
	}),
	'tasks.removeTag': z.strictObject({
		taskId: id.describe('The task ID (prefix TSK-).'),
		tagId: id.describe('The tag ID (prefix TAG-).'),
	}),
	'events.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum(['start', 'status'])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
	}),
	'events.create': z.strictObject({ body: createEventV2DtoInput }),
	'events.get': z.strictObject({
		id: id.describe('The event ID (prefix EVT-).'),
	}),
	'events.update': z.strictObject({
		id: id.describe('The event ID (prefix EVT-).'),
		body: updateEventV2DtoInput,
	}),
	'events.delete': z.strictObject({
		id: id.describe('The event ID (prefix EVT-).'),
	}),
	'timeOff.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum([
				'id',
				'techId',
				'startDate',
				'endDate',
				'status',
				'reason',
				'details',
				'isAllDay',
				'updatedAt',
				'createdAt',
			])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
		techId: z.array(id).optional().describe('Filter by tech ID (prefix USR-).'),
		baseDate: z
			.string()
			.optional()
			.describe('The time off start-date boundary for the filter.'),
		timeline: z
			.enum(['prev', 'next'])
			.optional()
			.describe('Comparison direction for the date filter.'),
	}),
	'timeOff.create': z.strictObject({ body: createTimeOffV2DtoInput }),
	'timeOff.listUpcoming': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum([
				'id',
				'techId',
				'startDate',
				'endDate',
				'status',
				'reason',
				'details',
				'isAllDay',
				'updatedAt',
				'createdAt',
			])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
	}),
	'timeOff.get': z.strictObject({
		id: id.describe('The time off ID (prefix TO-).'),
	}),
	'timeOff.update': z.strictObject({
		id: id.describe('The time off ID (prefix TO-).'),
		body: updateTimeOffV2DtoInput,
	}),
	'timeOff.delete': z.strictObject({
		id: id.describe('The time off ID (prefix TO-).'),
	}),
	'clients.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z
			.number()
			.optional()
			.describe(
				'The page index. page * pageSize must be less than 10000; use filters (e.g. a date range) to reach clients beyond that point.',
			),
		searchQuery: z
			.string()
			.optional()
			.describe(
				'Free-text search string matched against full name, company name, full address, parent full name, custom fields, primary phone, and email address.',
			),
		isDue: z
			.enum(['PastDue', 'Due'])
			.optional()
			.describe('Filter clients by outstanding balance status.'),
		tags: z
			.string()
			.optional()
			.describe('Comma-separated list of tag IDs to filter by.'),
		field: z
			.enum([
				'serialId',
				'firstName',
				'fullName',
				'clientCompany',
				'primaryPhone',
			])
			.optional()
			.describe('Field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('Sort direction.'),
		dateProperty: z
			.enum(['created'])
			.optional()
			.describe('The client date field to apply the date filter to.'),
		dateOperator: z
			.enum(['prev', 'next', 'between'])
			.optional()
			.describe('Comparison operator for the date filter.'),
		date: z.string().optional().describe('Date value(s) for the filter.'),
	}),
	'clients.create': z.strictObject({ body: createClientV2DtoInput }),
	'clients.get': z.strictObject({
		id: id.describe('The client ID (prefix CL-).'),
	}),
	'clients.update': z.strictObject({
		id: id.describe('The client ID (prefix CL-).'),
		body: z.strictObject({
			firstName: z
				.string()
				.optional()
				.describe(
					'The first name of the client. Can only be cleared when the client has a company name.',
				),
			lastName: z.string().optional().describe('The last name of the client.'),
			companyName: z
				.string()
				.optional()
				.describe(
					'The company name of the client. Can only be cleared when the client has a first name.',
				),
			email: z
				.string()
				.optional()
				.describe(
					'The email address of the client. Send an empty string to clear it; the client must keep either an email or a primaryPhone.',
				),
			primaryExt: z
				.string()
				.optional()
				.describe('The extension number for the primary phone number.'),
			primaryPhone: z
				.string()
				.optional()
				.describe(
					'The primary phone number of the client. Send an empty string to clear it; the client must keep either an email or a primaryPhone.',
				),
			secondaryExt: z
				.string()
				.optional()
				.describe('The extension number for the secondary phone number.'),
			secondaryPhone: z
				.string()
				.optional()
				.describe(
					'The secondary phone number of the client. Send an empty string to clear it.',
				),
			description: z
				.string()
				.optional()
				.describe('The description of the client, up to 160 characters.'),
			adGroupId: clearedId
				.optional()
				.describe(
					'The ID of the ad group (prefix AG-). Send an empty string or 0 to clear it.',
				),
			allowBilling: z
				.boolean()
				.optional()
				.describe('Whether the client allows billing.'),
			taxExempt: z
				.boolean()
				.optional()
				.describe(
					'Whether the client is tax exempt. A tax exempt client must have a taxExemptReason; setting it to false clears the reason.',
				),
			taxExemptReason: z
				.enum([
					'1',
					'2',
					'3',
					'4',
					'5',
					'6',
					'7',
					'8',
					'9',
					'10',
					'11',
					'12',
					'13',
					'14',
					'15',
					'99',
				])
				.optional()
				.describe('The tax exemption reason code.'),
			paymentTermsNetDueDays: z
				.number()
				.nullable()
				.optional()
				.describe("The client's payment terms in days (net due days)."),
			parentClientId: id
				.nullable()
				.optional()
				.describe(
					'The ID of the parent client (prefix CL-). Send null to remove the parent client.',
				),
			isParentClientPays: z
				.boolean()
				.optional()
				.describe('Whether the parent client pays for this client.'),
			serviceAddressId: id
				.optional()
				.describe(
					"The ID of one of the client's addresses (prefix ADR-) to use as the service address.",
				),
			billingAddressId: id
				.optional()
				.describe(
					"The ID of one of the client's addresses (prefix ADR-) to use as the billing address.",
				),
			customFields: z
				.array(customFieldValueV2DtoInput)
				.optional()
				.describe(
					'The custom fields to change. Fields that are not sent keep their values; send an empty value to clear one.',
				),
			updateOpenJobs: z
				.boolean()
				.optional()
				.describe(
					"Whether to copy the changed contact details (names, company, email, phones and extensions) to the client's open jobs and leads and to any job with an amount due.",
				),
		}),
	}),
	'clients.delete': z.strictObject({
		id: id.describe('The client ID (prefix CL-).'),
	}),
	'clients.addTag': z.strictObject({
		clientId: id.describe('The client ID (prefix CL-).'),
		body: addClientTagV2DtoInput,
	}),
	'clients.removeTag': z.strictObject({
		clientId: id.describe('The client ID (prefix CL-).'),
		tagId: id.describe('The tag ID (prefix TAG-).'),
	}),
	'clientNotes.list': z.strictObject({
		clientId: id.describe('The client ID (prefix CL-).'),
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
	}),
	'clientNotes.create': z.strictObject({
		clientId: id.describe('The client ID (prefix CL-).'),
		body: createClientNoteV2DtoInput,
	}),
	'clientNotes.get': z.strictObject({
		clientId: id.describe('The client ID (prefix CL-).'),
		noteId: id.describe('The client note ID (prefix CLN-).'),
	}),
	'clientNotes.update': z.strictObject({
		clientId: id.describe('The client ID (prefix CL-).'),
		noteId: id.describe('The client note ID (prefix CLN-).'),
		body: updateClientNoteV2DtoInput,
	}),
	'clientNotes.delete': z.strictObject({
		clientId: id.describe('The client ID (prefix CL-).'),
		noteId: id.describe('The client note ID (prefix CLN-).'),
	}),
	'tags.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		type: z
			.enum(['job', 'client', 'call', 'task', 'project'])
			.optional()
			.describe('Filter tags by type.'),
	}),
	'tags.create': z.strictObject({ body: createTagV2DtoInput }),
	'tags.update': z.strictObject({
		id: id.describe('The tag ID (prefix TAG-).'),
		body: updateTagV2DtoInput,
	}),
	'tags.delete': z.strictObject({
		id: id.describe('The tag ID (prefix TAG-).'),
	}),
	'commissions.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum(['jobEndDate', 'jobDate', 'jobCreatedDate', 'amount'])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
		userId: id
			.optional()
			.describe('Return only the commissions of this user (prefix USR-).'),
		jobId: id
			.optional()
			.describe('Return only the commissions of this job (prefix JOB-).'),
		dateProperty: z
			.enum(['jobCreatedDate', 'jobDate', 'jobEndDate'])
			.optional()
			.describe('The job date field to apply the date filter to.'),
		dateOperator: z
			.enum(['prev', 'next', 'between'])
			.optional()
			.describe('Comparison operator for the date filter.'),
		date: z.string().optional().describe('Date value(s) for the filter.'),
	}),
	'commissions.listTotals': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum(['userName', 'jobCount', 'totalCommission', 'jobTotal'])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
		userId: id
			.optional()
			.describe('Return only the totals of this user (prefix USR-).'),
		dateProperty: z
			.enum(['jobCreatedDate', 'jobDate', 'jobEndDate'])
			.optional()
			.describe('The job date field to apply the date filter to.'),
		dateOperator: z
			.enum(['prev', 'next', 'between'])
			.optional()
			.describe('Comparison operator for the date filter.'),
		date: z.string().optional().describe('Date value(s) for the filter.'),
	}),
	'jobs.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum(['created', 'updated', 'statusUpdated', 'utcUpdated'])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
		isOpen: z
			.boolean()
			.optional()
			.describe('When true, returns only open jobs.'),
		dateProperty: z
			.enum(['date', 'endDate', 'utcUpdated', 'updated', 'created'])
			.optional()
			.describe(
				'The job date field to apply the date filter to. When these date filter params are omitted, results default to the last 30 days by scheduled date (date).',
			),
		dateOperator: z
			.enum(['prev', 'next', 'between'])
			.optional()
			.describe('Comparison operator for the date filter.'),
		date: z.string().optional().describe('Date value(s) for the filter.'),
	}),
	'jobs.create': z.strictObject({ body: createJobV2DtoInput }),
	'jobs.get': z.strictObject({ id: id.describe('The job ID (prefix JOB-).') }),
	'jobs.update': z.strictObject({
		id: id.describe('The job ID (prefix JOB-).'),
		body: z.strictObject({
			status: z
				.enum([
					'Submitted',
					'In progress',
					'Pending',
					'done pending approval',
					'Canceled',
					'Done',
				])
				.optional()
				.describe('The status of the job.'),
			subStatusId: id
				.optional()
				.describe('The ID of the job sub status (prefix JSS-).'),
			date: z
				.string()
				.optional()
				.describe(
					'The scheduled start date and time for the job (Must be before the endDate).',
				),
			endDate: z
				.string()
				.optional()
				.describe(
					'The scheduled end date and time for the job (Must be after the start date).',
				),
			isAllDay: z
				.boolean()
				.optional()
				.describe('Whether the job is an all-day event.'),
			isScheduled: z
				.boolean()
				.optional()
				.describe(
					'Whether the job is scheduled. When false, the job is marked as unscheduled. When omitted, the current schedule state is left unchanged.',
				),
			name: z.string().optional().describe('The name of the job.'),
			description: z
				.string()
				.optional()
				.describe('The description of the job.'),
			techExpenses: z
				.number()
				.nullable()
				.optional()
				.describe(
					'The technician expenses of the job, rounded to 2 decimals. Send 0 to clear it; null or leaving it out keeps the current value.',
				),
			timeZone: z.string().optional().describe('The timezone of the job.'),
			jobTypeId: id.optional().describe('The ID of the job type (prefix JT-).'),
			adGroupId: clearedId
				.optional()
				.describe(
					"The ID of the ad group (prefix AG-). Send an empty string or 0 to clear it, unless the account's field validation settings require it.",
				),
			clientInfo: z
				.strictObject({
					firstName: z
						.string()
						.optional()
						.describe(
							'The first name of the client (required when clientId is not provided).',
						),
					lastName: z
						.string()
						.optional()
						.describe('The last name of the client.'),
					email: z
						.string()
						.optional()
						.describe(
							'The email address of the client (required when clientId is not provided).',
						),
					companyName: z
						.string()
						.optional()
						.describe('The company name of the client.'),
					primaryExt: z
						.string()
						.optional()
						.describe('The extension number for the primary phone number.'),
					primaryPhone: z
						.string()
						.optional()
						.describe('The primary phone number of the client.'),
					secondaryExt: z
						.string()
						.optional()
						.describe('The extension number for the secondary phone number.'),
					secondaryPhone: z
						.string()
						.optional()
						.describe('The secondary phone number of the client.'),
					addressDetails: z
						.strictObject({
							country: z
								.string()
								.optional()
								.describe('The country of the address.'),
							state: z
								.string()
								.optional()
								.describe('The state of the address.'),
							city: z.string().optional().describe('The city of the address.'),
							zipCode: z
								.string()
								.optional()
								.describe('The ZIP code of the address.'),
							address: z.string().optional().describe('The street address.'),
							unit: z.string().optional().describe('The unit or suite number.'),
						})
						.optional()
						.describe('The address details of the client.'),
				})
				.optional()
				.describe('The client information including address details.'),
			createdBy: z
				.string()
				.optional()
				.describe('The ID of the user who created the job (prefix USR-).'),
			customFields: z
				.array(customFieldValueV2DtoInput)
				.optional()
				.describe('The custom fields of the job.'),
		}),
	}),
	'jobs.addPayment': z.strictObject({
		id: id.describe('The job ID (prefix JOB-).'),
		body: createGenericPaymentV2DtoInput,
	}),
	'jobs.attachFromLinks': z.strictObject({
		id: id.describe('The Job ID (prefix JOB-).'),
		body: createGenericAttachmentsV2DtoInput,
	}),
	'leads.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum(['created', 'updated', 'statusUpdated', 'utcUpdated'])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
		isOpen: z
			.boolean()
			.optional()
			.describe('When true, returns only open (not lost) leads.'),
		dateProperty: z
			.enum(['date', 'endDate', 'utcUpdated', 'updated', 'created'])
			.optional()
			.describe(
				'The lead date field to apply the date filter to. When these date filter params are omitted, results default to the last 30 days by scheduled date (date).',
			),
		dateOperator: z
			.enum(['prev', 'next', 'between'])
			.optional()
			.describe('Comparison operator for the date filter.'),
		date: z.string().optional().describe('Date value(s) for the filter.'),
	}),
	'leads.create': z.strictObject({ body: createLeadV2DtoInput }),
	'leads.get': z.strictObject({ id: id.describe('The lead ID (prefix LD-).') }),
	'leads.update': z.strictObject({
		id: id.describe('The lead ID (prefix LD-).'),
		body: z.strictObject({
			status: z
				.string()
				.optional()
				.describe(
					'new, scheduled, in progress, estimated, approved, or a status of your own from leadStatuses.list.',
				),
			date: z
				.string()
				.optional()
				.describe(
					'The scheduled start date and time for the lead (Must be before the endDate).',
				),
			endDate: z
				.string()
				.optional()
				.describe(
					'The scheduled end date and time for the lead (Must be after the start date).',
				),
			isAllDay: z
				.boolean()
				.optional()
				.describe('Whether the lead is an all-day event.'),
			isScheduled: z
				.boolean()
				.optional()
				.describe(
					'Whether the lead is scheduled. When false, the lead is marked as unscheduled. When omitted, the current schedule state is left unchanged.',
				),
			description: z
				.string()
				.optional()
				.describe('The description of the lead.'),
			timeZone: z.string().optional().describe('The timezone of the lead.'),
			jobTypeId: clearedId
				.optional()
				.describe(
					'The ID of the job type (prefix JT-). Pass an empty value to remove the job type from the lead.',
				),
			adGroupId: clearedId
				.optional()
				.describe(
					'The ID of the ad group (prefix AG-). Send an empty string or 0 to clear it.',
				),
			clientInfo: z
				.strictObject({
					firstName: z
						.string()
						.optional()
						.describe(
							'The first name of the client (required when clientId is not provided).',
						),
					lastName: z
						.string()
						.optional()
						.describe('The last name of the client.'),
					email: z
						.string()
						.optional()
						.describe(
							'The email address of the client (required when clientId is not provided).',
						),
					companyName: z
						.string()
						.optional()
						.describe('The company name of the client.'),
					primaryExt: z
						.string()
						.optional()
						.describe('The extension number for the primary phone number.'),
					primaryPhone: z
						.string()
						.optional()
						.describe('The primary phone number of the client.'),
					secondaryExt: z
						.string()
						.optional()
						.describe('The extension number for the secondary phone number.'),
					secondaryPhone: z
						.string()
						.optional()
						.describe('The secondary phone number of the client.'),
					addressDetails: z
						.strictObject({
							country: z
								.string()
								.optional()
								.describe('The country of the address.'),
							state: z
								.string()
								.optional()
								.describe('The state of the address.'),
							city: z.string().optional().describe('The city of the address.'),
							zipCode: z
								.string()
								.optional()
								.describe('The ZIP code of the address.'),
							address: z.string().optional().describe('The street address.'),
							unit: z.string().optional().describe('The unit or suite number.'),
						})
						.optional()
						.describe('The address details of the client.'),
				})
				.optional()
				.describe('The client information including address details.'),
			createdBy: z
				.string()
				.optional()
				.describe('The ID of the user who created the lead (prefix USR-).'),
			customFields: z
				.array(customFieldValueV2DtoInput)
				.optional()
				.describe('The custom fields of the lead.'),
		}),
	}),
	'leads.convertToJob': z.strictObject({
		leadId: id.describe('The lead ID (prefix LD-).'),
	}),
	'leads.reactivate': z.strictObject({
		leadId: id.describe('The lead ID (prefix LD-).'),
	}),
	'leads.markLost': z.strictObject({
		leadId: id.describe('The lead ID (prefix LD-).'),
	}),
	'leads.attachFromLinks': z.strictObject({
		id: id.describe('The Lead ID (prefix LD-).'),
		body: createGenericAttachmentsV2DtoInput,
	}),
	'jobs.addTag': z.strictObject({
		jobId: id.describe('The job ID (prefix JOB-).'),
		body: addJobLeadTagV2DtoInput,
	}),
	'jobs.removeTag': z.strictObject({
		jobId: id.describe('The job ID (prefix JOB-).'),
		tagId: id.describe('The tag ID (prefix TAG-).'),
	}),
	'leads.addTag': z.strictObject({
		leadId: id.describe('The lead ID (prefix LD-).'),
		body: addJobLeadTagV2DtoInput,
	}),
	'leads.removeTag': z.strictObject({
		leadId: id.describe('The lead ID (prefix LD-).'),
		tagId: id.describe('The tag ID (prefix TAG-).'),
	}),
	'users.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
	}),
	'users.get': z.strictObject({
		id: id.describe('The user ID (prefix USR-).'),
	}),
	'users.addJobTypes': z.strictObject({
		id: id.describe('The user ID (prefix USR-).'),
		body: createDeleteUserJobTypeV2DtoInput,
	}),
	'users.removeJobTypes': z.strictObject({
		id: id.describe('The user ID (prefix USR-).'),
		body: createDeleteUserJobTypeV2DtoInput,
	}),
	'items.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z.string().optional().describe('The field to sort by.'),
		order: z.string().optional().describe('The sort direction.'),
		serialId: id.optional().describe('Filter items by serial ID.'),
		categoryId: id
			.optional()
			.describe('Filter items by category ID (prefix ITC-).'),
		type: z
			.enum(['service', 'product', 'hours', 'expense', 'equipment', 'warranty'])
			.optional()
			.describe('Filter items by type.'),
		active: z
			.boolean()
			.optional()
			.describe('Filter items by whether they are active.'),
		inventoryManaged: z
			.boolean()
			.optional()
			.describe('Filter items by whether their inventory is managed.'),
		booking: z
			.boolean()
			.optional()
			.describe(
				'Filter items by whether they are available in online booking.',
			),
		dateProperty: z
			.string()
			.optional()
			.describe('The date property to filter by.'),
		dateOperator: z
			.string()
			.optional()
			.describe('The date comparison to apply.'),
		date: z
			.string()
			.optional()
			.describe(
				'The date to filter by, as YYYY-MM-DD, or YYYY-MM-DD_YYYY-MM-DD for the between operator.',
			),
	}),
	'items.create': z.strictObject({ body: createItemV2DtoInput }),
	'items.get': z.strictObject({
		id: id.describe('The item ID (prefix ITM-).'),
	}),
	'items.update': z.strictObject({
		id: id.describe('The item ID (prefix ITM-).'),
		body: z.strictObject({
			name: z.string().optional().describe('The name of the item.'),
			type: z
				.enum([
					'service',
					'product',
					'hours',
					'expense',
					'equipment',
					'warranty',
				])
				.optional()
				.describe(
					'The type of the item. equipment is only available on plans that include it.',
				),
			price: z.number().optional().describe('The price of the item.'),
			cost: z.number().optional().describe('The cost of the item.'),
			description: z
				.string()
				.optional()
				.describe('The description of the item.'),
			model: z.string().optional().describe('The model number of the item.'),
			categoryId: id
				.nullable()
				.optional()
				.describe('The ID of the item category (prefix ITC-).'),
			brandId: id
				.nullable()
				.optional()
				.describe('The ID of the item brand (prefix ITB-).'),
			taxable: z.boolean().optional().describe('Whether the item is taxable.'),
			showOnPriceBook: z
				.boolean()
				.optional()
				.describe(
					'Whether the item shows in the price book on the web and mobile apps.',
				),
			inventoryManaged: z
				.boolean()
				.optional()
				.describe('Whether the inventory of the item is managed.'),
			reorderAt: z
				.number()
				.optional()
				.describe(
					'The total stock at which the item should be reordered ("Reorder at" in the web app).',
				),
			minimumQuantity: z
				.number()
				.optional()
				.describe(
					'The minimum quantity the item should have at each inventory before it counts as low stock.',
				),
			booking: z
				.boolean()
				.optional()
				.describe('Whether the item is available in online booking.'),
			bookingPrice: z
				.number()
				.optional()
				.describe('The online booking price of the item.'),
			bookingJobTypeId: id
				.nullable()
				.optional()
				.describe(
					'The job type the item is offered under in online booking (prefix JT-).',
				),
			active: z.boolean().optional().describe('Whether the item is active.'),
			userManaged: z
				.boolean()
				.optional()
				.describe(
					'Only for items of a price book catalog: true lets the account edit the item, false gives control back to the catalog and restores its values.',
				),
			customFields: z
				.array(itemCustomFieldValueV2DtoInput)
				.optional()
				.describe('Values of item custom fields.'),
		}),
	}),
	'items.delete': z.strictObject({
		id: id.describe('The item ID (prefix ITM-).'),
	}),
	'franchises.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		inviteStatus: z
			.enum(['pending', 'accepted'])
			.optional()
			.describe('Filter franchise locations by invitation status.'),
	}),
	'franchises.get': z.strictObject({
		id: id.describe('The franchise ID (prefix FR-).'),
	}),
	'leadStatuses.list': z.strictObject({}),
	'leadStatuses.create': z.strictObject({ body: createLeadStatusV2DtoInput }),
	'leadStatuses.delete': z.strictObject({
		name: z.string().describe('The name of the Lead Status to delete.'),
	}),
	'itemCategories.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z.string().optional().describe('The field to sort by.'),
		order: z.string().optional().describe('The sort direction.'),
		parentId: id
			.optional()
			.describe(
				'Filter item categories by their parent category ID (prefix ITC-).',
			),
		active: z
			.boolean()
			.optional()
			.describe('Filter item categories by whether they are active.'),
		dateProperty: z
			.string()
			.optional()
			.describe('The date property to filter by.'),
		dateOperator: z
			.string()
			.optional()
			.describe('The date comparison to apply.'),
		date: z
			.string()
			.optional()
			.describe(
				'The date to filter by, as YYYY-MM-DD, or YYYY-MM-DD_YYYY-MM-DD for the between operator.',
			),
	}),
	'itemCategories.get': z.strictObject({
		id: id.describe('The item category ID (prefix ITC-).'),
	}),
	'invoices.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum(['created'])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
		isDue: z
			.enum(['Due', 'PastDue'])
			.optional()
			.describe('Filter invoices by outstanding balance status.'),
		dateProperty: z
			.enum(['updated', 'created'])
			.optional()
			.describe('The invoice date field to apply the date filter to.'),
		dateOperator: z
			.enum(['prev', 'next', 'between'])
			.optional()
			.describe('Comparison operator for the date filter.'),
		date: z.string().optional().describe('Date value(s) for the filter.'),
	}),
	'invoices.create': z.strictObject({ body: createInvoiceV2DtoInput }),
	'invoices.get': z.strictObject({
		id: id.describe('The invoice ID (prefix IV-).'),
	}),
	'invoices.addPayment': z.strictObject({
		id: id.describe('The invoice ID (prefix IV-).'),
		body: createGenericPaymentV2DtoInput,
	}),
	'invoices.attachFromLinks': z.strictObject({
		id: id.describe('The Invoice ID (prefix IV-).'),
		body: createGenericAttachmentsV2DtoInput,
	}),
	'timeSheets.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum(['startDate'])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
		techId: id.optional().describe('Filter by tech ID (prefix USR-).'),
		jobId: id.optional().describe('Filter by job ID (prefix JOB-).'),
		dateQuery: z
			.string()
			.optional()
			.describe(
				'Filter by start date range in the format YYYY-MM-DD_YYYY-MM-DD.',
			),
		withJob: z
			.boolean()
			.optional()
			.describe('When true, only returns shifts associated with a job.'),
	}),
	'timeSheets.create': z.strictObject({ body: createTimesheetV2DTOInput }),
	'timeSheets.get': z.strictObject({
		id: id.describe('The time sheet ID (prefix TS-).'),
	}),
	'timeSheets.update': z.strictObject({
		id: id.describe('The time sheet ID (prefix TS-).'),
		body: updateTimesheetV2DtoInput,
	}),
	'timeSheets.delete': z.strictObject({
		id: id.describe('The time sheet ID (prefix TS-).'),
	}),
	'itemCustomFields.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
	}),
	'itemCustomFields.create': z.strictObject({
		body: createItemCustomFieldV2DtoInput,
	}),
	'itemCustomFields.get': z.strictObject({
		id: id.describe('The item custom field ID (prefix ICF-).'),
	}),
	'itemCustomFields.update': z.strictObject({
		id: id.describe('The item custom field ID (prefix ICF-).'),
		body: updateItemCustomFieldV2DtoInput,
	}),
	'itemCustomFields.delete': z.strictObject({
		id: id.describe('The item custom field ID (prefix ICF-).'),
	}),
	'inventories.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum(['name'])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
	}),
	'inventories.create': z.strictObject({ body: createInventoryV2DtoInput }),
	'inventories.get': z.strictObject({
		id: id.describe('The inventory ID (prefix INV-).'),
	}),
	'inventories.update': z.strictObject({
		id: id.describe('The inventory ID (prefix INV-).'),
		body: updateInventoryV2DtoInput,
	}),
	'inventories.delete': z.strictObject({
		id: id.describe('The inventory ID (prefix INV-).'),
	}),
	'inventories.listStock': z.strictObject({
		inventoryId: id.describe('The inventory ID (prefix INV-).'),
		itemId: id
			.optional()
			.describe(
				'Filter the stock by item ID (prefix ITM-), to get the quantity of one item in the inventory.',
			),
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum(['name', 'quantity'])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
	}),
	'inventories.addStock': z.strictObject({
		inventoryId: id.describe('The inventory ID (prefix INV-).'),
		body: addInventoryStockV2DtoInput,
	}),
	'inventories.moveStock': z.strictObject({
		inventoryId: id.describe('The inventory ID (prefix INV-).'),
		itemId: id.describe('The ID of the inventory managed item (prefix ITM-).'),
		body: moveInventoryStockV2DtoInput,
	}),
	'inventories.removeStock': z.strictObject({
		inventoryId: id.describe('The inventory ID (prefix INV-).'),
		itemId: id.describe('The ID of the inventory managed item (prefix ITM-).'),
		body: returnInventoryStockV2DtoInput,
	}),
	'itemBrands.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum(['name'])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
	}),
	'itemBrands.create': z.strictObject({ body: createItemBrandV2DtoInput }),
	'itemBrands.get': z.strictObject({
		id: id.describe('The item brand ID (prefix ITB-).'),
	}),
	'itemBrands.update': z.strictObject({
		id: id.describe('The item brand ID (prefix ITB-).'),
		body: updateItemBrandV2DtoInput,
	}),
	'itemBrands.delete': z.strictObject({
		id: id.describe('The item brand ID (prefix ITB-).'),
	}),
	'search.all': z.strictObject({
		term: z
			.string()
			.describe(
				'Search term matched against name, phone, email, address, serial numbers, and custom fields across entity types.',
			),
		type: z
			.enum(['job', 'lead', 'client', 'invoice'])
			.optional()
			.describe('Restrict results to a single entity type.'),
		limit: z
			.number()
			.optional()
			.describe('Maximum number of results to return per entity type.'),
	}),
	'jobs.addItems': z.strictObject({
		jobId: id.describe('The job ID (prefix JOB-).'),
		body: createJobLineItemsV2DtoInput,
	}),
	'jobs.updateItem': z.strictObject({
		jobId: id.describe('The job ID (prefix JOB-).'),
		lineItemId: id.describe('The line item ID (prefix JLI-).'),
		body: updateJobLineItemV2DtoInput,
	}),
	'jobs.removeItem': z.strictObject({
		jobId: id.describe('The job ID (prefix JOB-).'),
		lineItemId: id.describe('The line item ID (prefix JLI-).'),
	}),
	'invoices.addItems': z.strictObject({
		invoiceId: id.describe('The invoice ID (prefix IV-).'),
		body: createJobLineItemsV2DtoInput,
	}),
	'invoices.updateItem': z.strictObject({
		invoiceId: id.describe('The invoice ID (prefix IV-).'),
		lineItemId: id.describe('The line item ID (prefix ILI-).'),
		body: updateJobLineItemV2DtoInput,
	}),
	'invoices.removeItem': z.strictObject({
		invoiceId: id.describe('The invoice ID (prefix IV-).'),
		lineItemId: id.describe('The line item ID (prefix ILI-).'),
	}),
	'jobSubStatuses.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
	}),
	'jobSubStatuses.create': z.strictObject({
		body: createJobSubStatusV2DtoInput,
	}),
	'jobSubStatuses.get': z.strictObject({
		id: id.describe('The job sub status ID (prefix JSS-).'),
	}),
	'jobSubStatuses.update': z.strictObject({
		id: id.describe('The job sub status ID (prefix JSS-).'),
		body: updateJobSubStatusV2DtoInput,
	}),
	'jobSubStatuses.delete': z.strictObject({
		id: id.describe('The job sub status ID (prefix JSS-).'),
	}),
	'jobs.listTeam': z.strictObject({
		jobId: id.describe('The Job ID'),
		pageSize: z.number().optional().describe('The page size'),
		page: z.number().optional().describe('The page number'),
	}),
	'jobs.assignTechnician': z.strictObject({
		jobId: id.describe('The Job ID'),
		body: createJobLeadTechnitionV2DtoInput,
	}),
	'jobs.setPrimaryTechnician': z.strictObject({
		jobId: id.describe('The Job ID'),
		userId: id.describe('The User ID'),
	}),
	'jobs.removeTechnician': z.strictObject({
		jobId: id.describe('The Job ID'),
		userId: id.describe('The User ID'),
	}),
	'leads.listTeam': z.strictObject({
		leadId: id.describe('The Lead ID'),
		pageSize: z.number().optional().describe('The page size'),
		page: z.number().optional().describe('The page number'),
	}),
	'leads.assignTechnician': z.strictObject({
		leadId: id.describe('The Lead ID'),
		body: createJobLeadTechnitionV2DtoInput,
	}),
	'leads.setPrimaryTechnician': z.strictObject({
		leadId: id.describe('The Lead ID'),
		userId: id.describe('The User ID'),
	}),
	'leads.removeTechnician': z.strictObject({
		leadId: id.describe('The Lead ID'),
		userId: id.describe('The User ID'),
	}),
	'jobNotes.list': z.strictObject({
		jobId: id.describe('The Job ID (prefix JOB-).'),
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
	}),
	'jobNotes.create': z.strictObject({
		jobId: id.describe('The Job ID (prefix JOB-).'),
		body: createJobLeadNoteV2DtoInput,
	}),
	'jobNotes.get': z.strictObject({
		jobId: id.describe('The Job ID (prefix JOB-).'),
		noteId: id.describe('The Note ID (prefix JNT-).'),
	}),
	'jobNotes.update': z.strictObject({
		jobId: id.describe('The Job ID (prefix JOB-).'),
		noteId: id.describe('The Note ID (prefix JNT-).'),
		body: updateJobLeadNoteV2DtoInput,
	}),
	'jobNotes.delete': z.strictObject({
		jobId: id.describe('The Job ID (prefix JOB-).'),
		noteId: id.describe('The Note ID (prefix JNT-).'),
	}),
	'leadNotes.list': z.strictObject({
		leadId: id.describe('The Lead ID (prefix LD-).'),
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
	}),
	'leadNotes.create': z.strictObject({
		leadId: id.describe('The Lead ID (prefix LD-).'),
		body: createJobLeadNoteV2DtoInput,
	}),
	'leadNotes.get': z.strictObject({
		leadId: id.describe('The Lead ID (prefix LD-).'),
		noteId: id.describe('The Note ID (prefix JNT-).'),
	}),
	'leadNotes.update': z.strictObject({
		leadId: id.describe('The Lead ID (prefix LD-).'),
		noteId: id.describe('The Note ID (prefix JNT-).'),
		body: updateJobLeadNoteV2DtoInput,
	}),
	'leadNotes.delete': z.strictObject({
		leadId: id.describe('The Lead ID (prefix LD-).'),
		noteId: id.describe('The Note ID (prefix JNT-).'),
	}),
	'customFields.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		entityType: z
			.enum(['JOB', 'CLIENT'])
			.optional()
			.describe('Filter results by the entity the custom field belongs to.'),
	}),
	'customFields.create': z.strictObject({ body: createCustomFieldV2DtoInput }),
	'customFields.get': z.strictObject({
		id: id.describe('The custom field ID (prefix CF-).'),
	}),
	'customFields.update': z.strictObject({
		id: id.describe('The custom field ID (prefix CF-).'),
		body: updateCustomFieldV2DtoInput,
	}),
	'customFields.delete': z.strictObject({
		id: id.describe('The custom field ID (prefix CF-).'),
	}),
	'customFieldGroups.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		entityType: z
			.enum(['JOB', 'CLIENT'])
			.optional()
			.describe(
				'Filter results by the entity the custom fields group belongs to.',
			),
	}),
	'customFieldGroups.create': z.strictObject({
		body: createCustomFieldsGroupV2DtoInput,
	}),
	'customFieldGroups.get': z.strictObject({
		id: id.describe('The custom fields group ID (prefix CFG-).'),
	}),
	'customFieldGroups.update': z.strictObject({
		id: id.describe('The custom fields group ID (prefix CFG-).'),
		body: updateCustomFieldsGroupV2DtoInput,
	}),
	'customFieldGroups.delete': z.strictObject({
		id: id.describe('The custom fields group ID (prefix CFG-).'),
	}),
	'taxes.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		active: z
			.boolean()
			.optional()
			.describe('Filter taxes by whether they are active.'),
		isGroup: z
			.boolean()
			.optional()
			.describe('Filter taxes by whether they are tax groups.'),
	}),
	'taxes.create': z.strictObject({ body: createTaxV2DtoInput }),
	'taxes.get': z.strictObject({ id: id.describe('The tax ID (prefix TAX-).') }),
	'taxes.disable': z.strictObject({
		id: id.describe('The tax ID (prefix TAX-).'),
	}),
	'availability.listSlots': z.strictObject({
		startDate: z
			.string()
			.optional()
			.describe(
				'The first date of the range to return availability for, in YYYY-MM-DD format.',
			),
		endDate: z
			.string()
			.optional()
			.describe(
				'The last date of the range to return availability for, in YYYY-MM-DD format.',
			),
		slotLength: z.number().optional().describe('The slot length in minutes.'),
		jobTypes: z
			.string()
			.optional()
			.describe('Comma-separated list of job type IDs (prefix JT-).'),
		availableBased: z
			.number()
			.optional()
			.describe(
				'Overrides the account capacity mode for this request only: 0 = no capacity limit, 1 = based on available technicians, 2 = maximum jobs per slot.',
			),
		totalSpots: z
			.number()
			.optional()
			.describe('Overrides the total capacity per slot for this request only.'),
		scheduleOffset: z
			.number()
			.optional()
			.describe(
				'Overrides the minimum notice window in hours for this request only. Defaults to the account configured schedule offset when omitted.',
			),
		showHolidays: z
			.number()
			.optional()
			.describe(
				'Overrides whether public holidays block slots for this request only: 0 = ignore holidays, 1 = apply the holiday calendar.',
			),
		ignoreUserAvailability: z
			.boolean()
			.optional()
			.describe(
				'When true, ignores per-technician working hours for this request and computes availability from business hours and account-level capacity only.',
			),
	}),
	'availability.listConflicts': z.strictObject({
		date: z
			.string()
			.describe(
				'The date to retrieve blocking entities for, in YYYY-MM-DD format.',
			),
		slotLength: z.number().optional().describe('The slot length in minutes.'),
		jobTypes: z
			.string()
			.optional()
			.describe('Comma-separated list of job type IDs (prefix JT-).'),
		availableBased: z
			.number()
			.optional()
			.describe(
				'Overrides the account capacity mode for this request only: 0 = no capacity limit, 1 = based on available technicians, 2 = maximum jobs per slot.',
			),
		totalSpots: z
			.number()
			.optional()
			.describe('Overrides the total capacity per slot for this request only.'),
		scheduleOffset: z
			.number()
			.optional()
			.describe(
				'Overrides the minimum notice window in hours for this request only. Defaults to the account configured schedule offset when omitted.',
			),
		showHolidays: z
			.number()
			.optional()
			.describe(
				'Overrides whether public holidays block slots for this request only: 0 = ignore holidays, 1 = apply the holiday calendar.',
			),
		ignoreUserAvailability: z
			.boolean()
			.optional()
			.describe(
				'When true, ignores per-technician working hours for this request and computes availability from business hours and account-level capacity only.',
			),
	}),
	'calls.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum(['createdAt', 'duration'])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
		direction: z
			.array(z.enum(['inbound', 'outgoing']))
			.optional()
			.describe('Filter by call direction.'),
		status: z
			.enum(['answered', 'missed', 'voicemail', 'active', 'geniusAnswering'])
			.optional()
			.describe(
				'Filter by call outcome, with the same meaning as the Calls page status filter.',
			),
		userId: z
			.array(id)
			.optional()
			.describe(
				'Filter by the user who answered or placed the ID (prefix USR-).',
			),
		clientId: z
			.array(id)
			.optional()
			.describe('Filter by client ID (prefix CL-).'),
		jobId: z
			.array(id)
			.optional()
			.describe('Filter by linked job ID (prefix JOB-).'),
		leadId: z
			.array(id)
			.optional()
			.describe('Filter by linked lead ID (prefix LD-).'),
		adGroupId: z
			.array(id)
			.optional()
			.describe('Filter by ad group ID (prefix AG-).'),
		tags: z
			.array(z.string())
			.optional()
			.describe('Filter by tag ID (prefix TAG-).'),
		sentiment: z
			.array(z.enum(['great', 'positive', 'neutral', 'negative']))
			.optional()
			.describe('Filter by the AI sentiment of the call.'),
		intent: z
			.array(
				z.enum([
					'booking',
					'callbackRequest',
					'existingBooking',
					'spam',
					'other',
				]),
			)
			.optional()
			.describe('Filter by the AI detected intent of the caller.'),
		durationOperator: z
			.enum(['under', 'over'])
			.optional()
			.describe('Comparison for the duration filter.'),
		duration: z
			.number()
			.optional()
			.describe(
				'The call duration boundary in seconds, used with durationOperator.',
			),
		dateProperty: z
			.enum(['created'])
			.optional()
			.describe('The call date field to apply the date filter to.'),
		dateOperator: z
			.enum(['prev', 'next', 'between'])
			.optional()
			.describe('Comparison operator for the date filter.'),
		date: z
			.string()
			.optional()
			.describe('Date value(s) for the filter, in the account timezone.'),
	}),
	'calls.get': z.strictObject({
		id: id.describe('The call ID (prefix CAL-).'),
	}),
	'conversations.list': z.strictObject({
		filter: z
			.enum(['all', 'unread', 'archived'])
			.optional()
			.describe(
				'Which conversations to return. all excludes archived conversations, unread includes them.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Return only conversations whose contact name, phone number, or email contains this text, up to 100 characters.',
			),
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
	}),
	'messages.list': z.strictObject({
		contactId: id.describe(
			'The ID of the person the conversation is with: a client (prefix CL-) or a user (prefix USR-).',
		),
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
	}),
	'messages.send': z.strictObject({
		contactId: id.describe(
			'The ID of the person the conversation is with: a client (prefix CL-) or a user (prefix USR-).',
		),
		body: createMessageV2DtoInput,
	}),
	'messages.get': z.strictObject({
		contactId: id.describe(
			'The ID of the person the conversation is with: a client (prefix CL-) or a user (prefix USR-).',
		),
		messageId: id.describe('The message ID (prefix MSG-).'),
	}),
	'estimates.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum(['created'])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
		dateProperty: z
			.enum(['updated', 'created'])
			.optional()
			.describe('The estimate date field to apply the date filter to.'),
		dateOperator: z
			.enum(['prev', 'next', 'between'])
			.optional()
			.describe('Comparison operator for the date filter.'),
		date: z.string().optional().describe('Date value(s) for the filter.'),
	}),
	'estimates.create': z.strictObject({ body: createEstimateV2DtoInput }),
	'estimates.get': z.strictObject({
		id: id.describe('The estimate ID (prefix ES-).'),
	}),
	'estimates.update': z.strictObject({
		id: id.describe('The ID of the Estimate (prefix ES-).'),
		body: z.strictObject({
			name: z
				.string()
				.optional()
				.describe('The name of the estimate. An empty string clears it.'),
			description: z
				.string()
				.optional()
				.describe(
					'The description of the estimate. An empty string clears it.',
				),
			notes: z
				.string()
				.optional()
				.describe('The notes of the estimate. An empty string clears them.'),
			estimateDate: z
				.string()
				.optional()
				.describe('The date of the estimate, in the account timezone.'),
		}),
	}),
	'estimates.delete': z.strictObject({
		id: id.describe('The ID of the Estimate (prefix ES-).'),
	}),
	'estimates.addPayment': z.strictObject({
		id: id.describe('The estimate ID (prefix ES-).'),
		body: createGenericPaymentV2DtoInput,
	}),
	'estimates.attachFromLinks': z.strictObject({
		id: id.describe('The Estimate ID (prefix ES-).'),
		body: createGenericAttachmentsV2DtoInput,
	}),
	'estimates.addItems': z.strictObject({
		estimateId: id.describe('The estimate ID (prefix ES-).'),
		body: createEstimateLineItemsV2DtoInput,
	}),
	'estimates.updateItem': z.strictObject({
		estimateId: id.describe('The estimate ID (prefix ES-).'),
		lineItemId: id.describe('The line item ID (prefix ELI-).'),
		body: updateEstimateLineItemV2DtoInput,
	}),
	'estimates.removeItem': z.strictObject({
		estimateId: id.describe('The estimate ID (prefix ES-).'),
		lineItemId: id.describe('The line item ID (prefix ELI-).'),
	}),
	'payments.list': z.strictObject({
		pageSize: z
			.number()
			.optional()
			.describe('Number of records to return per page.'),
		page: z.number().optional().describe('The page index.'),
		field: z
			.enum(['date'])
			.optional()
			.describe('The field to sort results by.'),
		order: z.enum(['ASC', 'DESC']).optional().describe('The sort direction.'),
		clientId: id
			.optional()
			.describe(
				'Return only the payments collected from this client (prefix CL-).',
			),
		status: z
			.array(z.enum(['pending', 'failed', 'succeeded']))
			.optional()
			.describe('Return only the payments in these statuses.'),
		type: z
			.array(
				z.enum([
					'charge',
					'cash',
					'credit',
					'check',
					'refund',
					'refund_offline',
					'bank_transfer',
					'bank_transfer_offline',
					'cash_app',
					'consumer_financing',
					'venmo',
					'zelle',
					'debit_offline',
					'installments',
					'interac',
					'check_deposit',
				]),
			)
			.optional()
			.describe('Return only the payments of these types.'),
		dateProperty: z
			.enum(['date'])
			.optional()
			.describe('The payment date field to apply the date filter to.'),
		dateOperator: z
			.enum(['prev', 'next', 'between'])
			.optional()
			.describe('Comparison operator for the date filter.'),
		date: z.string().optional().describe('Date value(s) for the filter.'),
	}),
	'payments.get': z.strictObject({
		id: id.describe('The payment ID (prefix PAY-).'),
	}),
	'estimates.setStatus': z.strictObject({
		id: id.describe('The ID of the Estimate (prefix ES-).'),
		body: z.strictObject({
			status: z
				.string()
				.describe(
					'The status of the estimate, as the estimate endpoints return it.',
				),
		}),
	}),
	'items.updateAndClearStock': z.strictObject({
		id: id.describe('The item ID (prefix ITM-).'),
		body: z.strictObject({
			type: z
				.enum([
					'service',
					'product',
					'hours',
					'expense',
					'equipment',
					'warranty',
				])
				.optional()
				.describe(
					'The type of the item. equipment is only available on plans that include it.',
				),
			inventoryManaged: z
				.boolean()
				.optional()
				.describe('Whether the inventory of the item is managed.'),
			active: z.boolean().optional().describe('Whether the item is active.'),
			clearStock: z
				.boolean()
				.describe(
					'Confirms that the stock of the item is removed from every inventory.',
				),
		}),
	}),
	'jobs.attachFile': z.strictObject({ id: id, file: FileInputSchema }),
	'leads.attachFile': z.strictObject({ id: id, file: FileInputSchema }),
	'invoices.attachFile': z.strictObject({ id: id, file: FileInputSchema }),
	'estimates.attachFile': z.strictObject({ id: id, file: FileInputSchema }),
} as const;
export const workizEndpointOutputSchemas = {
	'jobTypes.list': ResponseJobTypesV2Dto.extend({
		data: z.array(ResponseJobTypeV2Dto),
	}),
	'jobTypes.create': ResponseJobTypeV2Dto,
	'jobTypes.get': ResponseJobTypeV2Dto,
	'jobTypes.update': ResponseJobTypeV2Dto,
	'jobTypes.disable': z.null(),
	'adGroups.list': ResponseAdGroupsV2Dto.extend({
		data: z.array(ResponseAdGroupV2Dto),
	}),
	'adGroups.create': ResponseAdGroupV2Dto,
	'adGroups.get': ResponseAdGroupV2Dto,
	'adGroups.update': ResponseAdGroupV2Dto,
	'adGroups.disable': z.null(),
	'tasks.list': ResponseTasksV2Dto.extend({ data: z.array(ResponseTaskV2Dto) }),
	'tasks.create': ResponseCreateTaskV2Dto,
	'tasks.get': ResponseTaskV2Dto,
	'tasks.update': ResponseTaskV2Dto,
	'tasks.delete': z.null(),
	'tasks.addTag': ResponseTaskV2Dto,
	'tasks.removeTag': z.null(),
	'events.list': ResponseEventsV2Dto.extend({
		data: z.array(ResponseEventV2Dto),
	}),
	'events.create': ResponseEventV2Dto,
	'events.get': ResponseAttachEventV2Dto,
	'events.update': ResponseEventV2Dto,
	'events.delete': z.null(),
	'timeOff.list': ResponseTimeoffsV2Dto.extend({
		data: z.array(ResponseTimeOffV2Dto),
	}),
	'timeOff.create': ResponseTimeOffV2Dto,
	'timeOff.listUpcoming': ResponseTimeoffsV2Dto.extend({
		data: z.array(ResponseTimeOffV2Dto),
	}),
	'timeOff.get': ResponseTimeOffV2Dto,
	'timeOff.update': ResponseTimeOffV2Dto,
	'timeOff.delete': z.null(),
	'clients.list': ResponseClientsV2Dto.extend({
		data: z.array(ResponseAllClientV2Dto),
	}),
	'clients.create': ResponseClientV2Dto,
	'clients.get': ResponseClientV2Dto,
	'clients.update': ResponseClientV2Dto,
	'clients.delete': z.null(),
	'clients.addTag': ResponseClientV2Dto,
	'clients.removeTag': z.null(),
	'clientNotes.list': ResponseClientNotesV2Dto.extend({
		data: z.array(ResponseClientNoteV2Dto),
	}),
	'clientNotes.create': ResponseClientNoteV2Dto,
	'clientNotes.get': ResponseClientNoteV2Dto,
	'clientNotes.update': ResponseClientNoteV2Dto,
	'clientNotes.delete': z.null(),
	'tags.list': ResponseTagsV2Dto.extend({ data: z.array(ResponseTagV2Dto) }),
	'tags.create': ResponseTagV2Dto,
	'tags.update': ResponseTagV2Dto,
	'tags.delete': z.null(),
	'commissions.list': ResponseCommissionsV2Dto.extend({
		data: z.array(ResponseCommissionV2Dto),
	}),
	'commissions.listTotals': ResponseCommissionTotalsV2Dto.extend({
		data: z.array(ResponseCommissionTotalV2Dto),
	}),
	'jobs.list': ResponseJobsV2Dto.extend({ data: z.array(ResponseJobV2Dto) }),
	'jobs.create': ResponseOneJobV2Dto,
	'jobs.get': ResponseOneJobV2Dto,
	'jobs.update': ResponseOneJobV2Dto,
	'jobs.addPayment': ResponseLinkedPaymentV2Dto,
	'jobs.attachFromLinks': z.array(ResponseGenericAttachmentV2Dto),
	'leads.list': ResponseLeadsV2Dto.extend({ data: z.array(ResponseLeadV2Dto) }),
	'leads.create': ResponseOneLeadV2Dto,
	'leads.get': ResponseOneLeadV2Dto,
	'leads.update': ResponseOneLeadV2Dto,
	'leads.convertToJob': ResponseJobV2Dto,
	'leads.reactivate': ResponseLeadV2Dto,
	'leads.markLost': ResponseLeadV2Dto,
	'leads.attachFromLinks': z.array(ResponseGenericAttachmentV2Dto),
	'jobs.addTag': ResponseOneJobV2Dto,
	'jobs.removeTag': z.null(),
	'leads.addTag': ResponseOneLeadV2Dto,
	'leads.removeTag': z.null(),
	'users.list': ResponseUsersV2Dto.extend({ data: z.array(ResponseUserV2Dto) }),
	'users.get': ResponseUserV2Dto,
	'users.addJobTypes': ResponseUserV2Dto,
	'users.removeJobTypes': z.null(),
	'items.list': ResponseItemsV2Dto.extend({ data: z.array(ResponseItemV2Dto) }),
	'items.create': ResponseOneItemV2Dto,
	'items.get': ResponseOneItemV2Dto,
	'items.update': ResponseOneItemV2Dto,
	'items.delete': z.null(),
	'franchises.list': ResponseFranchisesV2Dto.extend({
		data: z.array(ResponseFranchiseV2Dto),
	}),
	'franchises.get': ResponseOneFranchiseV2Dto,
	'leadStatuses.list': ResponseLeadStatusesV2Dto.extend({
		data: z.array(ResponseLeadStatusV2Dto),
	}),
	'leadStatuses.create': ResponseLeadStatusV2Dto,
	'leadStatuses.delete': z.null(),
	'itemCategories.list': ResponseItemCategoriesV2Dto.extend({
		data: z.array(ResponseItemCategoryV2Dto),
	}),
	'itemCategories.get': ResponseItemCategoryV2Dto,
	'invoices.list': ResponseInvoicesV2Dto.extend({
		data: z.array(ResponseAllInvoiceV2Dto),
	}),
	'invoices.create': ResponseInvoiceV2Dto,
	'invoices.get': ResponseInvoiceV2Dto,
	'invoices.addPayment': ResponseLinkedPaymentV2Dto,
	'invoices.attachFromLinks': z.array(ResponseGenericAttachmentV2Dto),
	'timeSheets.list': ResponseTimesheetsV2Dto.extend({
		data: z.array(ResponseTimesheetV2Dto),
	}),
	'timeSheets.create': ResponseTimesheetV2Dto,
	'timeSheets.get': ResponseTimesheetV2Dto,
	'timeSheets.update': ResponseTimesheetV2Dto,
	'timeSheets.delete': z.null(),
	'itemCustomFields.list': ResponseItemCustomFieldDefinitionsV2Dto.extend({
		data: z.array(ResponseItemCustomFieldDefinitionV2Dto),
	}),
	'itemCustomFields.create': ResponseItemCustomFieldDefinitionV2Dto,
	'itemCustomFields.get': ResponseItemCustomFieldDefinitionV2Dto,
	'itemCustomFields.update': ResponseItemCustomFieldDefinitionV2Dto,
	'itemCustomFields.delete': z.null(),
	'inventories.list': ResponseInventoriesV2Dto.extend({
		data: z.array(ResponseInventoryV2Dto),
	}),
	'inventories.create': ResponseOneInventoryV2Dto,
	'inventories.get': ResponseOneInventoryV2Dto,
	'inventories.update': ResponseOneInventoryV2Dto,
	'inventories.delete': z.null(),
	'inventories.listStock': ResponseInventoryItemsV2Dto.extend({
		data: z.array(ResponseInventoryItemV2Dto),
	}),
	'inventories.addStock': ResponseInventoryItemV2Dto,
	'inventories.moveStock': ResponseInventoryItemV2Dto,
	'inventories.removeStock': ResponseInventoryItemV2Dto,
	'itemBrands.list': ResponseItemBrandsV2Dto.extend({
		data: z.array(ResponseItemBrandV2Dto),
	}),
	'itemBrands.create': ResponseItemBrandV2Dto,
	'itemBrands.get': ResponseItemBrandV2Dto,
	'itemBrands.update': ResponseItemBrandV2Dto,
	'itemBrands.delete': z.null(),
	'search.all': ResponseSearchResultsV2Dto,
	'jobs.addItems': z.array(ResponseOneJobLineItemV2Dto),
	'jobs.updateItem': ResponseOneJobLineItemV2Dto,
	'jobs.removeItem': z.null(),
	'invoices.addItems': z.array(ResponseInvoiceLineItemV2Dto),
	'invoices.updateItem': ResponseInvoiceLineItemV2Dto,
	'invoices.removeItem': z.null(),
	'jobSubStatuses.list': ResponseJobSubStatusesV2Dto.extend({
		data: z.array(ResponseJobSubStatusV2Dto),
	}),
	'jobSubStatuses.create': ResponseJobSubStatusV2Dto,
	'jobSubStatuses.get': ResponseJobSubStatusV2Dto,
	'jobSubStatuses.update': ResponseJobSubStatusV2Dto,
	'jobSubStatuses.delete': z.null(),
	'jobs.listTeam': ResponseJobTechnitionsV2Dto.extend({
		data: z.array(ResponseJobLeadTechnitionV2Dto),
	}),
	'jobs.assignTechnician': ResponseJobLeadTechnitionV2Dto,
	'jobs.setPrimaryTechnician': ResponseJobLeadTechnitionV2Dto,
	'jobs.removeTechnician': z.null(),
	'leads.listTeam': ResponseLeadTechnitionsV2Dto.extend({
		data: z.array(ResponseJobLeadTechnitionV2Dto),
	}),
	'leads.assignTechnician': ResponseJobLeadTechnitionV2Dto,
	'leads.setPrimaryTechnician': ResponseJobLeadTechnitionV2Dto,
	'leads.removeTechnician': z.null(),
	'jobNotes.list': ResponseJobLeadNotesV2Dto.extend({
		data: z.array(ResponseGenericJobLeadNoteV2Dto),
	}),
	'jobNotes.create': ResponseGenericJobLeadNoteV2Dto,
	'jobNotes.get': ResponseGenericJobLeadNoteV2Dto,
	'jobNotes.update': ResponseGenericJobLeadNoteV2Dto,
	'jobNotes.delete': z.null(),
	'leadNotes.list': ResponseJobLeadNotesV2Dto.extend({
		data: z.array(ResponseGenericJobLeadNoteV2Dto),
	}),
	'leadNotes.create': ResponseGenericJobLeadNoteV2Dto,
	'leadNotes.get': ResponseGenericJobLeadNoteV2Dto,
	'leadNotes.update': ResponseGenericJobLeadNoteV2Dto,
	'leadNotes.delete': z.null(),
	'customFields.list': ResponseCustomFieldsV2Dto.extend({
		data: z.array(ResponseCustomFieldV2Dto),
	}),
	'customFields.create': ResponseCustomFieldV2Dto,
	'customFields.get': ResponseCustomFieldV2Dto,
	'customFields.update': ResponseCustomFieldV2Dto,
	'customFields.delete': z.null(),
	'customFieldGroups.list': ResponseCustomFieldsGroupsV2Dto.extend({
		data: z.array(ResponseCustomFieldsGroupV2Dto),
	}),
	'customFieldGroups.create': ResponseCustomFieldsGroupV2Dto,
	'customFieldGroups.get': ResponseCustomFieldsGroupV2Dto,
	'customFieldGroups.update': ResponseCustomFieldsGroupV2Dto,
	'customFieldGroups.delete': z.null(),
	'taxes.list': ResponseTaxesV2Dto.extend({ data: z.array(ResponseTaxV2Dto) }),
	'taxes.create': ResponseTaxV2Dto,
	'taxes.get': ResponseTaxV2Dto,
	'taxes.disable': z.null(),
	'availability.listSlots': ResponseAvailabilitySlotsV2Dto.extend({
		data: z.array(ResponseAvailabilitySlotV2Dto),
	}),
	'availability.listConflicts': ResponseBlockingEntitiesV2Dto.extend({
		data: z.array(ResponseBlockingEntityV2Dto),
	}),
	'calls.list': ResponseCallsV2Dto.extend({ data: z.array(ResponseCallV2Dto) }),
	'calls.get': ResponseOneCallV2Dto,
	'conversations.list': ResponseConversationsV2Dto.extend({
		data: z.array(ResponseConversationV2Dto),
	}),
	'messages.list': ResponseMessagesV2Dto.extend({
		data: z.array(ResponseMessageV2Dto),
	}),
	'messages.send': ResponseMessageV2Dto,
	'messages.get': ResponseMessageV2Dto,
	'estimates.list': ResponseEstimatesV2Dto.extend({
		data: z.array(ResponseAllEstimateV2Dto),
	}),
	'estimates.create': ResponseOneEstimateV2Dto,
	'estimates.get': ResponseOneEstimateV2Dto,
	'estimates.update': ResponseOneEstimateV2Dto,
	'estimates.delete': z.null(),
	'estimates.addPayment': ResponseLinkedPaymentV2Dto,
	'estimates.attachFromLinks': z.array(ResponseGenericAttachmentV2Dto),
	'estimates.addItems': z.array(ResponseEstimateLineItemV2Dto),
	'estimates.updateItem': ResponseEstimateLineItemV2Dto,
	'estimates.removeItem': z.null(),
	'payments.list': ResponsePaymentsV2Dto.extend({
		data: z.array(ResponseDetailedPaymentV2Dto),
	}),
	'payments.get': ResponseDetailedPaymentV2Dto,
	'estimates.setStatus': ResponseOneEstimateV2Dto,
	'items.updateAndClearStock': ResponseOneItemV2Dto,
	'jobs.attachFile': z.array(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			fileUrl: z.string().nullish(),
		}),
	),
	'leads.attachFile': z.array(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			fileUrl: z.string().nullish(),
		}),
	),
	'invoices.attachFile': z.array(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			fileUrl: z.string().nullish(),
		}),
	),
	'estimates.attachFile': z.array(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			fileUrl: z.string().nullish(),
		}),
	),
} as const;
