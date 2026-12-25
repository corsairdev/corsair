import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// JobTread leaves these shapes open: filters, custom field values, dashboard tiles and workflow steps.
const value = z.json();
const map = z.record(z.string(), value);
const id = z.string().min(1).describe('A JobTread id');
const number = z.union([z.number(), z.string()]);
const link = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
});
const assignee = z
	.union([
		z.strictObject({ membershipId: id }),
		z.strictObject({ roleId: id }),
		z.strictObject({
			accountType: z.enum(['customer', 'vendor']).nullish(),
			emailAddress: z.string(),
			name: z.string(),
			phoneNumber: z.string().nullish(),
		}),
	])
	.describe('Who: a team member, a role, or an outside person by email');
const teamAssignee = z
	.union([z.strictObject({ membershipId: id }), z.strictObject({ roleId: id })])
	.describe(
		'Who: a team member or a role. The version of this operation that notifies also takes an outside person by email',
	);
const action = z.strictObject({
	id: z.string().describe('Your own id for the step'),
	typeId: z.string().describe('What the step does, such as createTask'),
	name: z.string().nullish(),
	input: map.nullish().describe('The inputs of that step type'),
	actions: z
		.array(value)
		.describe('Steps inside this one, in the same shape. Use [] for none'),
	customActionFields: z.array(z.string()).max(25).nullish(),
});
const fields = map
	.refine((v) => !Object.hasOwn(v, '$'), {
		message: 'The record is chosen by id, so fields may not start with $',
	})
	.optional()
	.describe(
		'Fields to return in place of the usual ones, such as {"name":{},"job":{"id":{},"name":{}}}. JobTread wants an id on every nested record',
	);
const listing = {
	size: z.number().int().min(1).max(100).optional(),
	page: z.string().optional().describe('nextPage from the last reply'),
	where: value.optional().describe('A filter, such as ["name","=","Smith"]'),
	sortBy: z
		.array(
			z.strictObject({
				field: z.union([z.string(), z.array(z.string())]),
				order: z
					.enum(['asc', 'asc nulls first', 'desc', 'desc nulls last'])
					.optional(),
			}),
		)
		.max(5)
		.optional(),
	fields,
};
const paged = <T extends z.ZodType>(row: T) =>
	z.looseObject({ nodes: z.array(row), nextPage: z.string().nullish() });

export const jobtreadEndpointInputSchemas = {
	'account.current': z.strictObject({}),
	'accounts.get': z.strictObject({ id, fields }),
	'comments.get': z.strictObject({ id, fields }),
	'contacts.get': z.strictObject({ id, fields }),
	'costCodes.get': z.strictObject({ id, fields }),
	'costGroups.get': z.strictObject({ id, fields }),
	'costItems.get': z.strictObject({ id, fields }),
	'costTypes.get': z.strictObject({ id, fields }),
	'customFields.get': z.strictObject({ id, fields }),
	'dailyLogs.get': z.strictObject({ id, fields }),
	'dashboards.get': z.strictObject({ id, fields }),
	'dataViews.get': z.strictObject({ id, fields }),
	'documents.get': z.strictObject({ id, fields }),
	'documentPayments.get': z.strictObject({ id, fields }),
	'documentRecipients.get': z.strictObject({ id, fields }),
	'documentTemplates.get': z.strictObject({ id, fields }),
	'events.get': z.strictObject({ id, fields }),
	'files.get': z.strictObject({ id, fields }),
	'fileTags.get': z.strictObject({ id, fields }),
	'forms.get': z.strictObject({ id, fields }),
	'formSubmissions.get': z.strictObject({ id, fields }),
	'jobs.get': z.strictObject({ id, fields }),
	'locations.get': z.strictObject({ id, fields }),
	'members.get': z.strictObject({ id, fields }),
	'organizations.get': z.strictObject({ id, fields }),
	'payments.get': z.strictObject({ id, fields }),
	'plans.get': z.strictObject({ id, fields }),
	'roles.get': z.strictObject({ id, fields }),
	'tasks.get': z.strictObject({ id, fields }),
	'taskAssignments.get': z.strictObject({ id, fields }),
	'taskTemplates.get': z.strictObject({ id, fields }),
	'taskTypes.get': z.strictObject({ id, fields }),
	'timeEntries.get': z.strictObject({ id, fields }),
	'units.get': z.strictObject({ id, fields }),
	'users.get': z.strictObject({ id, fields }),
	'webForms.get': z.strictObject({ id, fields }),
	'webhooks.get': z.strictObject({ id, fields }),
	'workflows.get': z.strictObject({ id, fields }),
	'workflowRuns.get': z.strictObject({ id, fields }),
	'accounts.list': z.strictObject({ organizationId: id, ...listing }),
	'comments.list': z
		.strictObject({
			organizationId: id.optional(),
			jobId: id.optional(),
			accountId: id.optional(),
			documentId: id.optional(),
			taskId: id.optional(),
			...listing,
		})
		.refine(
			(v) =>
				[v.organizationId, v.jobId, v.accountId, v.documentId, v.taskId].filter(
					Boolean,
				).length === 1,
			{ message: 'Give exactly one parent id', path: ['organizationId'] },
		),
	'contacts.list': z
		.strictObject({
			organizationId: id.optional(),
			accountId: id.optional(),
			...listing,
		})
		.refine(
			(v) => [v.organizationId, v.accountId].filter(Boolean).length === 1,
			{ message: 'Give exactly one parent id', path: ['organizationId'] },
		),
	'costCodes.listMappings': z.strictObject({ organizationId: id, ...listing }),
	'costCodes.list': z.strictObject({ organizationId: id, ...listing }),
	'costGroups.list': z
		.strictObject({
			organizationId: id.optional(),
			jobId: id.optional(),
			documentId: id.optional(),
			...listing,
		})
		.refine(
			(v) =>
				[v.organizationId, v.jobId, v.documentId].filter(Boolean).length === 1,
			{ message: 'Give exactly one parent id', path: ['organizationId'] },
		),
	'costItems.list': z
		.strictObject({
			organizationId: id.optional(),
			jobId: id.optional(),
			documentId: id.optional(),
			...listing,
		})
		.refine(
			(v) =>
				[v.organizationId, v.jobId, v.documentId].filter(Boolean).length === 1,
			{ message: 'Give exactly one parent id', path: ['organizationId'] },
		),
	'costTypes.listMappings': z.strictObject({ organizationId: id, ...listing }),
	'costTypes.list': z.strictObject({ organizationId: id, ...listing }),
	'customFields.listMappings': z.strictObject({
		organizationId: id,
		...listing,
	}),
	'customFields.list': z.strictObject({ organizationId: id, ...listing }),
	'dailyLogs.list': z
		.strictObject({
			organizationId: id.optional(),
			jobId: id.optional(),
			userId: id.optional(),
			...listing,
		})
		.refine(
			(v) => [v.organizationId, v.jobId, v.userId].filter(Boolean).length === 1,
			{ message: 'Give exactly one parent id', path: ['organizationId'] },
		),
	'dashboards.list': z.strictObject({ organizationId: id, ...listing }),
	'dataViews.list': z.strictObject({ organizationId: id, ...listing }),
	'documentPayments.list': z
		.strictObject({
			organizationId: id.optional(),
			documentId: id.optional(),
			...listing,
		})
		.refine(
			(v) => [v.organizationId, v.documentId].filter(Boolean).length === 1,
			{ message: 'Give exactly one parent id', path: ['organizationId'] },
		),
	'documentTemplates.list': z.strictObject({ organizationId: id, ...listing }),
	'documents.list': z
		.strictObject({
			organizationId: id.optional(),
			jobId: id.optional(),
			accountId: id.optional(),
			taskId: id.optional(),
			...listing,
		})
		.refine(
			(v) =>
				[v.organizationId, v.jobId, v.accountId, v.taskId].filter(Boolean)
					.length === 1,
			{ message: 'Give exactly one parent id', path: ['organizationId'] },
		),
	'events.list': z
		.strictObject({
			organizationId: id.optional(),
			jobId: id.optional(),
			documentId: id.optional(),
			...listing,
		})
		.refine(
			(v) =>
				[v.organizationId, v.jobId, v.documentId].filter(Boolean).length === 1,
			{ message: 'Give exactly one parent id', path: ['organizationId'] },
		),
	'fileTags.list': z.strictObject({ organizationId: id, ...listing }),
	'formSubmissions.list': z
		.strictObject({
			organizationId: id.optional(),
			formId: id.optional(),
			...listing,
		})
		.refine((v) => [v.organizationId, v.formId].filter(Boolean).length === 1, {
			message: 'Give exactly one parent id',
			path: ['organizationId'],
		}),
	'forms.list': z.strictObject({ organizationId: id, ...listing }),
	'jobs.list': z
		.strictObject({
			organizationId: id.optional(),
			accountId: id.optional(),
			locationId: id.optional(),
			...listing,
		})
		.refine(
			(v) =>
				[v.organizationId, v.accountId, v.locationId].filter(Boolean).length ===
				1,
			{ message: 'Give exactly one parent id', path: ['organizationId'] },
		),
	'locations.list': z
		.strictObject({
			organizationId: id.optional(),
			accountId: id.optional(),
			contactId: id.optional(),
			...listing,
		})
		.refine(
			(v) =>
				[v.organizationId, v.accountId, v.contactId].filter(Boolean).length ===
				1,
			{ message: 'Give exactly one parent id', path: ['organizationId'] },
		),
	'members.list': z
		.strictObject({
			organizationId: id.optional(),
			userId: id.optional(),
			...listing,
		})
		.refine((v) => [v.organizationId, v.userId].filter(Boolean).length === 1, {
			message: 'Give exactly one parent id',
			path: ['organizationId'],
		}),
	'payments.list': z.strictObject({ organizationId: id, ...listing }),
	'roles.list': z.strictObject({ organizationId: id, ...listing }),
	'taskTemplates.list': z.strictObject({ organizationId: id, ...listing }),
	'taskTypes.listMappings': z.strictObject({ organizationId: id, ...listing }),
	'taskTypes.list': z.strictObject({ organizationId: id, ...listing }),
	'tasks.list': z
		.strictObject({
			organizationId: id.optional(),
			jobId: id.optional(),
			accountId: id.optional(),
			...listing,
		})
		.refine(
			(v) =>
				[v.organizationId, v.jobId, v.accountId].filter(Boolean).length === 1,
			{ message: 'Give exactly one parent id', path: ['organizationId'] },
		),
	'timeEntries.list': z
		.strictObject({
			organizationId: id.optional(),
			jobId: id.optional(),
			userId: id.optional(),
			...listing,
		})
		.refine(
			(v) => [v.organizationId, v.jobId, v.userId].filter(Boolean).length === 1,
			{ message: 'Give exactly one parent id', path: ['organizationId'] },
		),
	'units.listMappings': z.strictObject({ organizationId: id, ...listing }),
	'units.list': z.strictObject({ organizationId: id, ...listing }),
	'webForms.list': z.strictObject({ organizationId: id, ...listing }),
	'webhooks.list': z.strictObject({ organizationId: id, ...listing }),
	'workflowRuns.list': z.strictObject({ organizationId: id, ...listing }),
	'workflows.list': z.strictObject({ organizationId: id, ...listing }),
	'access.list': z
		.strictObject({
			jobId: id.optional(),
			accountId: id.optional(),
			documentId: id.optional(),
			locationId: id.optional(),
			...listing,
		})
		.refine(
			(v) =>
				[v.jobId, v.accountId, v.documentId, v.locationId].filter(Boolean)
					.length === 1,
			{ message: 'Give exactly one parent id', path: ['jobId'] },
		),
	'customFields.listValues': z
		.strictObject({
			jobId: id.optional(),
			accountId: id.optional(),
			locationId: id.optional(),
			contactId: id.optional(),
			...listing,
		})
		.refine(
			(v) =>
				[v.jobId, v.accountId, v.locationId, v.contactId].filter(Boolean)
					.length === 1,
			{ message: 'Give exactly one parent id', path: ['jobId'] },
		),
	'plans.list': z.strictObject({ jobId: id, ...listing }),
	'selections.list': z.strictObject({ jobId: id, ...listing }),
	'documentRecipients.list': z.strictObject({ documentId: id, ...listing }),
	'planTasks.list': z
		.strictObject({ taskId: id.optional(), planId: id.optional(), ...listing })
		.refine((v) => [v.taskId, v.planId].filter(Boolean).length === 1, {
			message: 'Give exactly one parent id',
			path: ['taskId'],
		}),
	'taskAssignments.list': z.strictObject({ taskId: id, ...listing }),
	'userCertifications.list': z.strictObject({ userId: id, ...listing }),
	'formFields.list': z.strictObject({ formId: id, ...listing }),
	'formReviewerAssignments.list': z.strictObject({ formId: id, ...listing }),
	'formSubmitterAssignments.list': z.strictObject({ formId: id, ...listing }),
	'accounts.create': z.strictObject({
		archive: z.boolean().optional(),
		customFieldValues: map.nullable().optional(),
		isTaxable: z.boolean().optional(),
		name: z.string(),
		organizationId: id,
		qbdIntegrationSalesTaxCodeId: id.nullable().optional(),
		qbdIntegrationSalesTaxItemId: id.nullable().optional(),
		suffixIfNecessary: z
			.boolean()
			.optional()
			.describe('Append a number to the name if needed to keep it unique'),
		type: z.enum(['customer', 'vendor']),
		fields,
	}),
	'accounts.update': z.strictObject({
		accountStatementDescriptors: z.array(z.string().max(64)).max(10).optional(),
		archive: z.boolean().optional(),
		customFieldValues: map.optional(),
		id: id,
		isTaxable: z.boolean().optional(),
		name: z.string().optional(),
		primaryContactId: id.nullable().optional(),
		primaryLocationId: id.nullable().optional(),
		qbdIntegrationSalesTaxCodeId: id.nullable().optional(),
		qbdIntegrationSalesTaxItemId: id.nullable().optional(),
		qboId: z.string().nullable().optional(),
		fields,
	}),
	'accounts.delete': z.strictObject({ id: id }),
	'accounts.createAndNotify': z.strictObject({
		archive: z.boolean().optional(),
		customFieldValues: map.nullable().optional(),
		isTaxable: z.boolean().optional(),
		name: z.string(),
		organizationId: id,
		qbdIntegrationSalesTaxCodeId: id.nullable().optional(),
		qbdIntegrationSalesTaxItemId: id.nullable().optional(),
		suffixIfNecessary: z
			.boolean()
			.optional()
			.describe('Append a number to the name if needed to keep it unique'),
		type: z.enum(['customer', 'vendor']),
		fields,
	}),
	'contacts.create': z.strictObject({
		accountId: id.describe('The account in which to create the new record'),
		customFieldValues: map.nullable().optional(),
		name: z.string(),
		title: z.string().nullable().optional(),
		fields,
	}),
	'contacts.update': z.strictObject({
		customFieldValues: map.optional(),
		id: id,
		name: z.string().optional(),
		title: z.string().nullable().optional(),
		fields,
	}),
	'contacts.delete': z.strictObject({ id: id }),
	'locations.create': z.strictObject({
		accountId: id.describe('The account in which to create the new record'),
		address: z.string().nullable().optional(),
		contactId: id.nullable().optional(),
		customFieldValues: map.nullable().optional(),
		customTaxRate: z.number().min(0).max(1).nullable().optional(),
		name: z.string().nullable().optional(),
		parseAddress: z.boolean().optional(),
		qboTaxCodeId: z.string().nullable().optional(),
		fields,
	}),
	'locations.update': z.strictObject({
		address: z.string().nullable().optional(),
		contactId: id.nullable().optional(),
		customFieldValues: map.optional(),
		customTaxRate: z.number().min(0).max(1).nullable().optional(),
		id: id,
		name: z.string().nullable().optional(),
		qboTaxCodeId: z.string().nullable().optional(),
		fields,
	}),
	'locations.delete': z.strictObject({ id: id }),
	'jobs.create': z.strictObject({
		areas: z.array(z.string()).max(100).optional(),
		closedOn: z.string().nullable().optional(),
		companycamId: z.string().nullable().optional(),
		copyCostsFromJobId: id
			.nullable()
			.optional()
			.describe(
				'Copy the budget cost groups and cost items from another job into this job.',
			),
		copyTasksFromJobId: id
			.nullable()
			.optional()
			.describe('Copy the tasks from another job into this job.'),
		coverPhoto: z
			.union([
				z.strictObject({ jobId: id }),
				z.strictObject({ uploadRequestId: id }),
				z.strictObject({ fileId: id }),
			])
			.nullable()
			.optional(),
		customFieldValues: map.nullable().optional(),
		description: z.string().max(32768).nullable().optional(),
		lineItems: z
			.array(
				z.union([
					z.strictObject({
						_type: z.literal('costGroup'),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						id: id,
						isSelected: z.boolean().optional(),
						lineItems: z.array(value).max(1500).optional(),
						maxSelectionsAllowed: z.number().int().min(1).nullable().optional(),
						minSelectionsRequired: z
							.number()
							.int()
							.min(0)
							.nullable()
							.optional(),
						name: z.string().max(250).optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						showChildCosts: z.boolean().optional(),
						showChildDeltas: z.boolean().optional(),
						showChildren: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						unitId: id.nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costItem'),
						allowanceType: z
							.enum(['cost', 'costAndFee', 'price'])
							.nullable()
							.optional(),
						costCodeId: id.optional(),
						costTypeId: id.optional(),
						customFieldValues: map.optional(),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						globalId: z.string().max(100).nullable().optional(),
						hasFinalActualCost: z.boolean().optional(),
						id: id,
						isEditable: z.boolean().optional(),
						isSelected: z.boolean().optional(),
						isSpecification: z.boolean().optional(),
						isTaxable: z.boolean().optional(),
						jobArea: z.string().nullable().optional(),
						jobCostItemId: id.optional(),
						name: z.string().max(250).optional(),
						organizationCostItemId: id.nullable().optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						requireSpecificationApproval: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						showQuantity: z.boolean().optional(),
						sourceCostItemId: id.nullable().optional(),
						unitCost: z.number().nullable().optional(),
						unitCostFormula: z.string().nullable().optional(),
						unitId: id.nullable().optional(),
						unitPrice: z.number().nullable().optional(),
						unitPriceFormula: z.string().nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costGroup'),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						isSelected: z.boolean().optional(),
						isSimpleSelection: z.boolean().optional(),
						lineItems: z.array(value).max(1500),
						maxSelectionsAllowed: z.number().int().min(1).nullable().optional(),
						minSelectionsRequired: z
							.number()
							.int()
							.min(0)
							.nullable()
							.optional(),
						name: z.string().max(250),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						showChildCosts: z.boolean().optional(),
						showChildDeltas: z.boolean().optional(),
						showChildren: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						unitId: id.nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costItem'),
						allowanceType: z
							.enum(['cost', 'costAndFee', 'price'])
							.nullable()
							.optional(),
						costCodeId: id.nullable().optional(),
						costTypeId: id.nullable().optional(),
						customFieldValues: map.nullable().optional(),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						globalId: z.string().max(100).nullable().optional(),
						hasFinalActualCost: z.boolean().optional(),
						isEditable: z.boolean().optional(),
						isSelected: z.boolean().optional(),
						isSpecification: z.boolean().optional(),
						isTaxable: z.boolean().optional(),
						jobArea: z.string().nullable().optional(),
						jobCostItemId: id.nullable().optional(),
						name: z.string().max(250),
						organizationCostItemId: id.nullable().optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						requireSpecificationApproval: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						showQuantity: z.boolean().optional(),
						sourceCostItemId: id.nullable().optional(),
						unitCost: z.number().nullable().optional(),
						unitCostFormula: z.string().nullable().optional(),
						unitId: id.nullable().optional(),
						unitPrice: z.number().nullable().optional(),
						unitPriceFormula: z.string().nullable().optional(),
					}),
				]),
			)
			.max(1500)
			.optional(),
		locationId: id.describe('Location for the new job'),
		name: z.string().max(30).nullable().optional(),
		number: z.string().nullable().optional(),
		parameters: value.nullable().optional(),
		priceType: z.enum(['fixed', 'costPlus']).nullable().optional(),
		qbdId: z.string().nullable().optional(),
		qboClassId: z.string().nullable().optional(),
		qboId: z.string().nullable().optional(),
		defaultRetainagePercentage: z.number().nullable().optional(),
		specificationsDescription: z.string().max(10000).nullable().optional(),
		specificationsFooter: z.string().max(10000).nullable().optional(),
		useSimpleSelections: z.boolean().nullable().optional(),
		fields,
	}),
	'jobs.update': z.strictObject({
		areas: z.array(z.string()).max(100).optional(),
		closedOn: z.string().nullable().optional(),
		companycamId: z.string().nullable().optional(),
		coverPhoto: z
			.union([
				z.strictObject({ uploadRequestId: id }),
				z.strictObject({ fileId: id }),
			])
			.nullable()
			.optional(),
		customFieldValues: map.optional(),
		description: z.string().max(32768).nullable().optional(),
		endTaskId: id.nullable().optional(),
		folders: z.array(z.string()).max(1000).optional(),
		hoverJobId: z.string().nullable().optional(),
		id: id,
		name: z.string().max(30).nullable().optional(),
		number: z.string().optional(),
		parameters: value.nullable().optional(),
		priceType: z.enum(['fixed', 'costPlus']).nullable().optional(),
		qbdId: z.string().nullable().optional(),
		qboClassId: z.string().nullable().optional(),
		qboId: z.string().nullable().optional(),
		defaultRetainagePercentage: z.number().optional(),
		retainageCostItemId: id.nullable().optional(),
		specificationsDescription: z.string().max(10000).nullable().optional(),
		specificationsFooter: z.string().max(10000).nullable().optional(),
		startTaskId: id.nullable().optional(),
		useSimpleSelections: z.boolean().optional(),
		fields,
	}),
	'jobs.delete': z.strictObject({ id: id }),
	'jobs.replaceBudget': z.strictObject({
		id: id,
		lineItems: z
			.array(
				z.union([
					z.strictObject({
						_type: z.literal('costGroup'),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						id: id,
						isSelected: z.boolean().optional(),
						lineItems: z.array(value).max(1500),
						maxSelectionsAllowed: z.number().int().min(1).nullable().optional(),
						minSelectionsRequired: z
							.number()
							.int()
							.min(0)
							.nullable()
							.optional(),
						name: z.string().max(250).optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						showChildCosts: z.boolean().optional(),
						showChildDeltas: z.boolean().optional(),
						showChildren: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						unitId: id.nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costItem'),
						allowanceType: z
							.enum(['cost', 'costAndFee', 'price'])
							.nullable()
							.optional(),
						costCodeId: id.optional(),
						costTypeId: id.optional(),
						customFieldValues: map.optional(),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						globalId: z.string().max(100).nullable().optional(),
						hasFinalActualCost: z.boolean().optional(),
						id: id,
						isEditable: z.boolean().optional(),
						isSelected: z.boolean().optional(),
						isSpecification: z.boolean().optional(),
						isTaxable: z.boolean().optional(),
						jobArea: z.string().nullable().optional(),
						jobCostItemId: id.optional(),
						name: z.string().max(250).optional(),
						organizationCostItemId: id.nullable().optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						requireSpecificationApproval: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						showQuantity: z.boolean().optional(),
						sourceCostItemId: id.nullable().optional(),
						unitCost: z.number().nullable().optional(),
						unitCostFormula: z.string().nullable().optional(),
						unitId: id.nullable().optional(),
						unitPrice: z.number().nullable().optional(),
						unitPriceFormula: z.string().nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costGroup'),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						isSelected: z.boolean().optional(),
						isSimpleSelection: z.boolean().optional(),
						lineItems: z.array(value).max(1500).optional(),
						maxSelectionsAllowed: z.number().int().min(1).nullable().optional(),
						minSelectionsRequired: z
							.number()
							.int()
							.min(0)
							.nullable()
							.optional(),
						name: z.string().max(250),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						showChildCosts: z.boolean().optional(),
						showChildDeltas: z.boolean().optional(),
						showChildren: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						unitId: id.nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costItem'),
						allowanceType: z
							.enum(['cost', 'costAndFee', 'price'])
							.nullable()
							.optional(),
						costCodeId: id.nullable().optional(),
						costTypeId: id.nullable().optional(),
						customFieldValues: map.nullable().optional(),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						globalId: z.string().max(100).nullable().optional(),
						hasFinalActualCost: z.boolean().optional(),
						isEditable: z.boolean().optional(),
						isSelected: z.boolean().optional(),
						isSpecification: z.boolean().optional(),
						isTaxable: z.boolean().optional(),
						jobArea: z.string().nullable().optional(),
						jobCostItemId: id.nullable().optional(),
						name: z.string().max(250),
						organizationCostItemId: id.nullable().optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						requireSpecificationApproval: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						showQuantity: z.boolean().optional(),
						sourceCostItemId: id.nullable().optional(),
						unitCost: z.number().nullable().optional(),
						unitCostFormula: z.string().nullable().optional(),
						unitId: id.nullable().optional(),
						unitPrice: z.number().nullable().optional(),
						unitPriceFormula: z.string().nullable().optional(),
					}),
				]),
			)
			.max(1500),
		fields,
	}),
	'jobs.setSchedulePublished': z.strictObject({
		id: id,
		scheduleIsPublished: z.boolean(),
		fields,
	}),
	'jobs.renameArea': z.strictObject({
		jobId: id,
		nextJobArea: z.string(),
		previousJobArea: z.string(),
	}),
	'jobs.deleteArea': z.strictObject({
		jobArea: z.string(),
		jobId: id,
		replacementJobArea: z.string().nullable().optional(),
	}),
	'jobs.renameFolder': z.strictObject({
		jobId: id,
		newName: z.string(),
		oldName: z.string(),
	}),
	'jobs.updateContactVisibility': z.strictObject({
		aceId: id,
		isVisibleToCustomerRoles: z.boolean(),
		isVisibleToVendorRoles: z.boolean(),
	}),
	'tasks.create': z.strictObject({
		assignedMembershipIds: z.array(id).max(20).optional(),
		assignees: z.array(teamAssignee).max(20).optional(),
		dependentTasks: z
			.array(
				z.strictObject({
					id: id,
					offsetIsLocked: z.boolean(),
					offsetAnchor: z.enum(['start', 'end']),
				}),
			)
			.max(25)
			.optional(),
		dependsOnTasks: z
			.array(
				z.strictObject({
					id: id,
					offsetIsLocked: z.boolean(),
					offsetAnchor: z.enum(['start', 'end']),
				}),
			)
			.max(25)
			.optional(),
		description: z.string().max(4096).nullable().optional(),
		endDate: z.string().nullable().optional(),
		endTime: z.string().nullable().optional(),
		files: z
			.array(
				z.strictObject({
					annotatedUploadRequestId: id.nullable().optional(),
					copyFromFileId: id.nullable().optional(),
					copyFromFile: z
						.strictObject({
							_type: z.enum(['commentFile', 'file', 'lineItemFile']),
							id: id,
						})
						.nullable()
						.optional(),
					description: z.string().nullable().optional(),
					fileTagIds: z.array(id).max(10).optional(),
					folder: z.string().nullable().optional(),
					name: z.string(),
					uploadRequestId: id.nullable().optional(),
				}),
			)
			.max(100)
			.optional(),
		isGroup: z.boolean().optional(),
		isToDo: z
			.boolean()
			.optional()
			.describe(
				'Choose to create a to-do item. If false, the item is added to the schedule',
			),
		name: z.string(),
		parentTaskId: id.nullable().optional(),
		positionAfterTaskId: id.nullable().optional(),
		progress: z.number().min(0).max(1).nullable().optional(),
		startDate: z.string().nullable().optional(),
		startTime: z.string().nullable().optional(),
		subtasks: z
			.array(z.strictObject({ name: z.string(), isComplete: z.boolean() }))
			.max(50)
			.optional(),
		baselineEndDate: z.string().nullable().optional(),
		baselineEndTime: z.string().nullable().optional(),
		targetId: id
			.nullable()
			.optional()
			.describe(
				'The record this action should affect or where the action should occur',
			),
		baselineStartDate: z.string().nullable().optional(),
		baselineStartTime: z.string().nullable().optional(),
		recurrenceRule: z.string().nullable().optional(),
		targetType: z
			.enum(['job', 'account', 'organization', 'taskTemplate'])
			.nullable()
			.optional(),
		taskTypeId: id.nullable().optional().describe('The task type to assign'),
		fields,
	}),
	'tasks.update': z.strictObject({
		assignedMembershipIds: z.array(id).max(20).optional(),
		assignees: z.array(teamAssignee).max(20).optional(),
		dependentTasks: z
			.array(
				z.strictObject({
					id: id,
					offsetIsLocked: z.boolean(),
					offsetAnchor: z.enum(['start', 'end']),
				}),
			)
			.max(25)
			.optional(),
		dependsOnTasks: z
			.array(
				z.strictObject({
					id: id,
					offsetIsLocked: z.boolean(),
					offsetAnchor: z.enum(['start', 'end']),
				}),
			)
			.max(25)
			.optional(),
		description: z.string().max(4096).nullable().optional(),
		endDate: z.string().nullable().optional(),
		endTime: z.string().nullable().optional(),
		id: id,
		name: z.string().optional(),
		parentTaskId: id.nullable().optional(),
		positionAfterTaskId: id.nullable().optional(),
		progress: z.number().min(0).max(1).nullable().optional(),
		startDate: z.string().nullable().optional(),
		startTime: z.string().nullable().optional(),
		baselineEndDate: z.string().nullable().optional(),
		baselineEndTime: z.string().nullable().optional(),
		baselineStartDate: z.string().nullable().optional(),
		baselineStartTime: z.string().nullable().optional(),
		recurrenceRule: z.string().nullable().optional(),
		taskTypeId: id.nullable().optional(),
		updateDependentTasks: z
			.union([
				z.boolean(),
				z.strictObject({ onlyIds: z.array(id) }),
				z.strictObject({ skipIds: z.array(id) }),
			])
			.optional(),
		updateRecurringTasks: z.boolean().optional(),
		fields,
	}),
	'tasks.delete': z.strictObject({
		deleteRecurringTasks: z.boolean().optional(),
		id: id,
	}),
	'tasks.createAndNotify': z.strictObject({
		assignedMembershipIds: z.array(id).max(20).optional(),
		assignees: z.array(assignee).max(20).optional(),
		dependentTasks: z
			.array(
				z.strictObject({
					id: id,
					offsetIsLocked: z.boolean(),
					offsetAnchor: z.enum(['start', 'end']),
				}),
			)
			.max(25)
			.optional(),
		dependsOnTasks: z
			.array(
				z.strictObject({
					id: id,
					offsetIsLocked: z.boolean(),
					offsetAnchor: z.enum(['start', 'end']),
				}),
			)
			.max(25)
			.optional(),
		description: z.string().max(4096).nullable().optional(),
		endDate: z.string().nullable().optional(),
		endTime: z.string().nullable().optional(),
		files: z
			.array(
				z.strictObject({
					annotatedUploadRequestId: id.nullable().optional(),
					copyFromFileId: id.nullable().optional(),
					copyFromFile: z
						.strictObject({
							_type: z.enum(['commentFile', 'file', 'lineItemFile']),
							id: id,
						})
						.nullable()
						.optional(),
					description: z.string().nullable().optional(),
					fileTagIds: z.array(id).max(10).optional(),
					folder: z.string().nullable().optional(),
					name: z.string(),
					uploadRequestId: id.nullable().optional(),
				}),
			)
			.max(100)
			.optional(),
		isGroup: z.boolean().optional(),
		isToDo: z
			.boolean()
			.optional()
			.describe(
				'Choose to create a to-do item. If false, the item is added to the schedule',
			),
		name: z.string(),
		parentTaskId: id.nullable().optional(),
		positionAfterTaskId: id.nullable().optional(),
		progress: z.number().min(0).max(1).nullable().optional(),
		startDate: z.string().nullable().optional(),
		startTime: z.string().nullable().optional(),
		subtasks: z
			.array(z.strictObject({ name: z.string(), isComplete: z.boolean() }))
			.max(50)
			.optional(),
		baselineEndDate: z.string().nullable().optional(),
		baselineEndTime: z.string().nullable().optional(),
		targetId: id
			.nullable()
			.optional()
			.describe(
				'The record this action should affect or where the action should occur',
			),
		baselineStartDate: z.string().nullable().optional(),
		baselineStartTime: z.string().nullable().optional(),
		recurrenceRule: z.string().nullable().optional(),
		targetType: z
			.enum(['job', 'account', 'organization', 'taskTemplate'])
			.nullable()
			.optional(),
		taskTypeId: id.nullable().optional().describe('The task type to assign'),
		fields,
	}),
	'tasks.updateAndNotify': z.strictObject({
		assignedMembershipIds: z.array(id).max(20).optional(),
		assignees: z.array(assignee).max(20).optional(),
		dependentTasks: z
			.array(
				z.strictObject({
					id: id,
					offsetIsLocked: z.boolean(),
					offsetAnchor: z.enum(['start', 'end']),
				}),
			)
			.max(25)
			.optional(),
		dependsOnTasks: z
			.array(
				z.strictObject({
					id: id,
					offsetIsLocked: z.boolean(),
					offsetAnchor: z.enum(['start', 'end']),
				}),
			)
			.max(25)
			.optional(),
		description: z.string().max(4096).nullable().optional(),
		endDate: z.string().nullable().optional(),
		endTime: z.string().nullable().optional(),
		id: id,
		name: z.string().optional(),
		parentTaskId: id.nullable().optional(),
		positionAfterTaskId: id.nullable().optional(),
		progress: z.number().min(0).max(1).nullable().optional(),
		startDate: z.string().nullable().optional(),
		startTime: z.string().nullable().optional(),
		baselineEndDate: z.string().nullable().optional(),
		baselineEndTime: z.string().nullable().optional(),
		baselineStartDate: z.string().nullable().optional(),
		baselineStartTime: z.string().nullable().optional(),
		recurrenceRule: z.string().nullable().optional(),
		taskTypeId: id.nullable().optional(),
		updateDependentTasks: z
			.union([
				z.boolean(),
				z.strictObject({ onlyIds: z.array(id) }),
				z.strictObject({ skipIds: z.array(id) }),
			])
			.optional(),
		updateRecurringTasks: z.boolean().optional(),
		fields,
	}),
	'tasks.replaceSubtasks': z.strictObject({
		id: id,
		subtasks: z
			.array(z.strictObject({ name: z.string(), isComplete: z.boolean() }))
			.max(50),
		fields,
	}),
	'tasks.createFromBudget': z.strictObject({ jobId: id }),
	'tasks.notifyAssignees': z.strictObject({
		jobId: id,
		membershipIds: z.array(id),
	}),
	'taskAssignments.update': z.strictObject({
		id: id,
		isAccepted: z.boolean().optional(),
		fields,
	}),
	'taskTemplates.create': z.strictObject({
		name: z.string().max(128),
		organizationId: id,
		copyTasksFromJobId: id
			.nullable()
			.optional()
			.describe('Copy the tasks from a job into this task template.'),
		copyFrom: z
			.union([
				z.strictObject({ _type: z.literal('taskTemplate'), id: id }),
				z.strictObject({ _type: z.literal('job'), id: id }),
			])
			.nullable()
			.optional(),
		isToDo: z.boolean().optional(),
		fields,
	}),
	'taskTemplates.update': z.strictObject({
		endTaskId: id.nullable().optional(),
		id: id,
		name: z.string().max(128).optional(),
		startTaskId: id.nullable().optional(),
		fields,
	}),
	'taskTemplates.delete': z.strictObject({ id: id }),
	'taskTemplates.copyToTarget': z.strictObject({
		targetId: id.describe(
			'The record this action should affect or where the action should occur',
		),
		targetType: z.enum(['organization', 'job', 'account', 'taskTemplate']),
		startDate: z.string().nullable().optional(),
		startTime: z.string().nullable().optional(),
		taskTemplateId: id,
	}),
	'taskTemplates.copyToTargetAndNotify': z.strictObject({
		grantAccess: z
			.boolean()
			.optional()
			.describe(
				'Give task assignees access when added. Only applicable to jobs and accounts.',
			),
		targetId: id.describe(
			'The record this action should affect or where the action should occur',
		),
		targetType: z.enum(['organization', 'job', 'account', 'taskTemplate']),
		startDate: z.string().nullable().optional(),
		startTime: z.string().nullable().optional(),
		taskTemplateId: id,
	}),
	'taskTypes.create': z.strictObject({
		name: z.string().max(25),
		color: z.string(),
		organizationId: id,
		fields,
	}),
	'taskTypes.update': z.strictObject({
		id: id,
		name: z.string().max(25).optional(),
		color: z.string().optional(),
		fields,
	}),
	'taskTypes.delete': z.strictObject({ id: id }),
	'costCodes.create': z.strictObject({
		name: z.string().max(128),
		number: z.string().max(16).nullable().optional(),
		organizationId: id,
		parentCostCodeId: id.nullable().optional(),
		qbdIntegrationItemId: z.string().nullable().optional(),
		fields,
	}),
	'costCodes.update': z.strictObject({
		id: id,
		isActive: z.boolean().optional(),
		name: z.string().max(128).optional(),
		number: z.string().max(16).nullable().optional(),
		parentCostCodeId: id.nullable().optional(),
		qbdIntegrationItemId: z.string().nullable().optional(),
		qboId: z.string().nullable().optional(),
		fields,
	}),
	'costCodes.delete': z.strictObject({
		id: id,
		mergeWithCostCodeId: id.nullable().optional(),
	}),
	'costTypes.create': z.strictObject({
		isTaxable: z.boolean(),
		isTimeTrackable: z.boolean(),
		margin: z.number().nullable().optional(),
		name: z.string().max(64),
		organizationId: id,
		fields,
	}),
	'costTypes.update': z.strictObject({
		id: id,
		isActive: z.boolean().optional(),
		isTaxable: z.boolean().optional(),
		isTimeTrackable: z.boolean().optional(),
		margin: z.number().nullable().optional(),
		name: z.string().max(64).optional(),
		fields,
	}),
	'costTypes.delete': z.strictObject({
		id: id,
		mergeWithCostTypeId: id.nullable().optional(),
	}),
	'units.create': z.strictObject({
		name: z.string().max(32),
		organizationId: id,
		fields,
	}),
	'units.update': z.strictObject({
		id: id,
		isActive: z.boolean().optional(),
		name: z.string().max(32).optional(),
		fields,
	}),
	'units.delete': z.strictObject({
		id: id,
		mergeWithUnitId: id.nullable().optional(),
	}),
	'customFields.create': z.strictObject({
		defaultValue: value.nullable().optional(),
		maxValuesAllowed: z.number().int().min(1).nullable().optional(),
		minValuesRequired: z.number().int().min(0),
		name: z.string().max(128),
		options: z.array(z.string()).min(1).max(100).nullable().optional(),
		organizationId: id,
		positionAfterCustomFieldId: id.nullable().optional(),
		showOnSpecifications: z.boolean().optional(),
		targetType: z.enum([
			'costItem',
			'customer',
			'customerContact',
			'dailyLog',
			'job',
			'location',
			'vendor',
			'vendorContact',
		]),
		type: z.enum([
			'address',
			'boolean',
			'date',
			'datetime',
			'emailAddress',
			'number',
			'option',
			'phoneNumber',
			'text',
			'time',
			'url',
		]),
		fields,
	}),
	'customFields.update': z.strictObject({
		defaultValue: value.nullable().optional(),
		id: id,
		maxValuesAllowed: z.number().int().min(1).nullable().optional(),
		minValuesRequired: z.number().int().min(0).optional(),
		name: z.string().max(128).optional(),
		options: z
			.array(
				z.union([
					z.string(),
					z.strictObject({ from: z.string(), to: z.string() }),
				]),
			)
			.min(1)
			.max(100)
			.optional(),
		positionAfterCustomFieldId: id.nullable().optional(),
		showOnSpecifications: z.boolean().optional(),
		fields,
	}),
	'customFields.delete': z.strictObject({ id: id }),
	'costCodes.addMapping': z.strictObject({ name: z.string(), costCodeId: id }),
	'costCodes.removeMapping': z.strictObject({
		name: z.string(),
		costCodeId: id,
	}),
	'costTypes.addMapping': z.strictObject({ name: z.string(), costTypeId: id }),
	'costTypes.removeMapping': z.strictObject({
		name: z.string(),
		costTypeId: id,
	}),
	'taskTypes.addMapping': z.strictObject({ name: z.string(), taskTypeId: id }),
	'taskTypes.removeMapping': z.strictObject({
		name: z.string(),
		taskTypeId: id,
	}),
	'units.addMapping': z.strictObject({ name: z.string(), unitId: id }),
	'units.removeMapping': z.strictObject({ name: z.string(), unitId: id }),
	'customFields.addMapping': z.strictObject({
		name: z.string(),
		customFieldId: id,
		targetType: z.enum([
			'costItem',
			'customer',
			'customerContact',
			'dailyLog',
			'job',
			'location',
			'vendor',
			'vendorContact',
		]),
	}),
	'customFields.removeMapping': z.strictObject({
		name: z.string(),
		customFieldId: id,
		targetType: z.enum([
			'costItem',
			'customer',
			'customerContact',
			'dailyLog',
			'job',
			'location',
			'vendor',
			'vendorContact',
		]),
	}),
	'costItems.create': z.strictObject({
		allowanceType: z
			.enum(['cost', 'costAndFee', 'price'])
			.nullable()
			.optional(),
		costCodeId: id.nullable().optional(),
		costTypeId: id.nullable().optional(),
		customFieldValues: map.nullable().optional(),
		description: z.string().max(4096).nullable().optional(),
		files: z
			.array(
				z.union([
					z.strictObject({ name: z.string(), uploadRequestId: id }),
					z.strictObject({
						_type: z.enum(['commentFile', 'file', 'lineItemFile']).optional(),
						annotatedUploadRequestId: id.nullable().optional(),
						id: id,
						name: z.string().optional(),
					}),
				]),
			)
			.max(10)
			.optional(),
		globalId: z.string().max(100).nullable().optional(),
		hasFinalActualCost: z.boolean().optional(),
		isEditable: z.boolean().optional(),
		isSelected: z.boolean().optional(),
		isSpecification: z.boolean().optional(),
		isTaxable: z.boolean().optional(),
		jobArea: z.string().nullable().optional(),
		jobCostItemId: id.nullable().optional(),
		name: z.string().max(250),
		organizationCostItemId: id.nullable().optional(),
		quantity: z.number().nullable().optional(),
		quantityFormula: z.string().nullable().optional(),
		requireSpecificationApproval: z.boolean().optional(),
		showDescription: z.boolean().optional(),
		showQuantity: z.boolean().optional(),
		sourceCostItemId: id.nullable().optional(),
		unitCost: z.number().nullable().optional(),
		unitCostFormula: z.string().nullable().optional(),
		unitId: id.nullable().optional(),
		unitPrice: z.number().nullable().optional(),
		unitPriceFormula: z.string().nullable().optional(),
		costGroupId: id.nullable().optional(),
		documentId: id.nullable().optional(),
		jobId: id.nullable().optional(),
		organizationId: id.nullable().optional(),
		positionAfter: z
			.strictObject({ type: z.enum(['costGroup', 'costItem']), id: id })
			.nullable()
			.optional(),
		fields,
	}),
	'costItems.update': z.strictObject({
		allowanceType: z
			.enum(['cost', 'costAndFee', 'price'])
			.nullable()
			.optional(),
		costCodeId: id.optional(),
		costTypeId: id.optional(),
		customFieldValues: map.optional(),
		description: z.string().max(4096).nullable().optional(),
		files: z
			.array(
				z.union([
					z.strictObject({ name: z.string(), uploadRequestId: id }),
					z.strictObject({
						_type: z.enum(['commentFile', 'file', 'lineItemFile']).optional(),
						annotatedUploadRequestId: id.nullable().optional(),
						id: id,
						name: z.string().optional(),
					}),
				]),
			)
			.max(10)
			.optional(),
		globalId: z.string().max(100).nullable().optional(),
		hasFinalActualCost: z.boolean().optional(),
		id: id,
		isEditable: z.boolean().optional(),
		isSelected: z.boolean().optional(),
		isSpecification: z.boolean().optional(),
		isTaxable: z.boolean().optional(),
		jobArea: z.string().nullable().optional(),
		jobCostItemId: id.optional(),
		name: z.string().max(250).optional(),
		organizationCostItemId: id.nullable().optional(),
		quantity: z.number().nullable().optional(),
		quantityFormula: z.string().nullable().optional(),
		requireSpecificationApproval: z.boolean().optional(),
		showDescription: z.boolean().optional(),
		showQuantity: z.boolean().optional(),
		sourceCostItemId: id.nullable().optional(),
		unitCost: z.number().nullable().optional(),
		unitCostFormula: z.string().nullable().optional(),
		unitId: id.nullable().optional(),
		unitPrice: z.number().nullable().optional(),
		unitPriceFormula: z.string().nullable().optional(),
		costGroupId: id.nullable().optional(),
		positionAfter: z
			.strictObject({ type: z.enum(['costGroup', 'costItem']), id: id })
			.nullable()
			.optional(),
		fields,
	}),
	'costItems.delete': z.strictObject({ id: id }),
	'costGroups.create': z.strictObject({
		description: z.string().max(4096).nullable().optional(),
		files: z
			.array(
				z.union([
					z.strictObject({ name: z.string(), uploadRequestId: id }),
					z.strictObject({
						_type: z.enum(['commentFile', 'file', 'lineItemFile']).optional(),
						annotatedUploadRequestId: id.nullable().optional(),
						id: id,
						name: z.string().optional(),
					}),
				]),
			)
			.max(10)
			.optional(),
		isSelected: z.boolean().optional(),
		isSimpleSelection: z.boolean().optional(),
		lineItems: z
			.array(
				z.union([
					z.strictObject({
						_type: z.literal('costGroup'),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						id: id,
						isSelected: z.boolean().optional(),
						lineItems: z.array(value).max(1500).optional(),
						maxSelectionsAllowed: z.number().int().min(1).nullable().optional(),
						minSelectionsRequired: z
							.number()
							.int()
							.min(0)
							.nullable()
							.optional(),
						name: z.string().max(250).optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						showChildCosts: z.boolean().optional(),
						showChildDeltas: z.boolean().optional(),
						showChildren: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						unitId: id.nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costItem'),
						allowanceType: z
							.enum(['cost', 'costAndFee', 'price'])
							.nullable()
							.optional(),
						costCodeId: id.optional(),
						costTypeId: id.optional(),
						customFieldValues: map.optional(),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						globalId: z.string().max(100).nullable().optional(),
						hasFinalActualCost: z.boolean().optional(),
						id: id,
						isEditable: z.boolean().optional(),
						isSelected: z.boolean().optional(),
						isSpecification: z.boolean().optional(),
						isTaxable: z.boolean().optional(),
						jobArea: z.string().nullable().optional(),
						jobCostItemId: id.optional(),
						name: z.string().max(250).optional(),
						organizationCostItemId: id.nullable().optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						requireSpecificationApproval: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						showQuantity: z.boolean().optional(),
						sourceCostItemId: id.nullable().optional(),
						unitCost: z.number().nullable().optional(),
						unitCostFormula: z.string().nullable().optional(),
						unitId: id.nullable().optional(),
						unitPrice: z.number().nullable().optional(),
						unitPriceFormula: z.string().nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costGroup'),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						isSelected: z.boolean().optional(),
						isSimpleSelection: z.boolean().optional(),
						lineItems: z.array(value).max(1500),
						maxSelectionsAllowed: z.number().int().min(1).nullable().optional(),
						minSelectionsRequired: z
							.number()
							.int()
							.min(0)
							.nullable()
							.optional(),
						name: z.string().max(250),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						showChildCosts: z.boolean().optional(),
						showChildDeltas: z.boolean().optional(),
						showChildren: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						unitId: id.nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costItem'),
						allowanceType: z
							.enum(['cost', 'costAndFee', 'price'])
							.nullable()
							.optional(),
						costCodeId: id.nullable().optional(),
						costTypeId: id.nullable().optional(),
						customFieldValues: map.nullable().optional(),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						globalId: z.string().max(100).nullable().optional(),
						hasFinalActualCost: z.boolean().optional(),
						isEditable: z.boolean().optional(),
						isSelected: z.boolean().optional(),
						isSpecification: z.boolean().optional(),
						isTaxable: z.boolean().optional(),
						jobArea: z.string().nullable().optional(),
						jobCostItemId: id.nullable().optional(),
						name: z.string().max(250),
						organizationCostItemId: id.nullable().optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						requireSpecificationApproval: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						showQuantity: z.boolean().optional(),
						sourceCostItemId: id.nullable().optional(),
						unitCost: z.number().nullable().optional(),
						unitCostFormula: z.string().nullable().optional(),
						unitId: id.nullable().optional(),
						unitPrice: z.number().nullable().optional(),
						unitPriceFormula: z.string().nullable().optional(),
					}),
				]),
			)
			.max(1500)
			.optional(),
		maxSelectionsAllowed: z.number().int().min(1).nullable().optional(),
		minSelectionsRequired: z.number().int().min(0).nullable().optional(),
		name: z.string().max(250),
		quantity: z.number().nullable().optional(),
		quantityFormula: z.string().nullable().optional(),
		showChildCosts: z.boolean().optional(),
		showChildDeltas: z.boolean().optional(),
		showChildren: z.boolean().optional(),
		showDescription: z.boolean().optional(),
		unitId: id.nullable().optional(),
		documentId: id.nullable().optional(),
		jobId: id.nullable().optional(),
		organizationId: id.nullable().optional(),
		parentCostGroupId: id.nullable().optional(),
		positionAfter: z
			.strictObject({ type: z.enum(['costGroup', 'costItem']), id: id })
			.nullable()
			.optional(),
		fields,
	}),
	'costGroups.update': z.strictObject({
		description: z.string().max(4096).nullable().optional(),
		files: z
			.array(
				z.union([
					z.strictObject({ name: z.string(), uploadRequestId: id }),
					z.strictObject({
						_type: z.enum(['commentFile', 'file', 'lineItemFile']).optional(),
						annotatedUploadRequestId: id.nullable().optional(),
						id: id,
						name: z.string().optional(),
					}),
				]),
			)
			.max(10)
			.optional(),
		id: id,
		isSelected: z.boolean().optional(),
		maxSelectionsAllowed: z.number().int().min(1).nullable().optional(),
		minSelectionsRequired: z.number().int().min(0).nullable().optional(),
		name: z.string().max(250).optional(),
		quantity: z.number().nullable().optional(),
		quantityFormula: z.string().nullable().optional(),
		showChildCosts: z.boolean().optional(),
		showChildDeltas: z.boolean().optional(),
		showChildren: z.boolean().optional(),
		showDescription: z.boolean().optional(),
		unitId: id.nullable().optional(),
		parentCostGroupId: id.nullable().optional(),
		positionAfter: z
			.strictObject({ type: z.enum(['costGroup', 'costItem']), id: id })
			.nullable()
			.optional(),
		fields,
	}),
	'costGroups.delete': z.strictObject({ id: id }),
	'costGroups.replaceItems': z.strictObject({
		id: id,
		lineItems: z
			.array(
				z.union([
					z.strictObject({
						_type: z.literal('costGroup'),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						id: id,
						isSelected: z.boolean().optional(),
						lineItems: z.array(value).max(1500),
						maxSelectionsAllowed: z.number().int().min(1).nullable().optional(),
						minSelectionsRequired: z
							.number()
							.int()
							.min(0)
							.nullable()
							.optional(),
						name: z.string().max(250).optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						showChildCosts: z.boolean().optional(),
						showChildDeltas: z.boolean().optional(),
						showChildren: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						unitId: id.nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costItem'),
						allowanceType: z
							.enum(['cost', 'costAndFee', 'price'])
							.nullable()
							.optional(),
						costCodeId: id.optional(),
						costTypeId: id.optional(),
						customFieldValues: map.optional(),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						globalId: z.string().max(100).nullable().optional(),
						hasFinalActualCost: z.boolean().optional(),
						id: id,
						isEditable: z.boolean().optional(),
						isSelected: z.boolean().optional(),
						isSpecification: z.boolean().optional(),
						isTaxable: z.boolean().optional(),
						jobArea: z.string().nullable().optional(),
						jobCostItemId: id.optional(),
						name: z.string().max(250).optional(),
						organizationCostItemId: id.nullable().optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						requireSpecificationApproval: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						showQuantity: z.boolean().optional(),
						sourceCostItemId: id.nullable().optional(),
						unitCost: z.number().nullable().optional(),
						unitCostFormula: z.string().nullable().optional(),
						unitId: id.nullable().optional(),
						unitPrice: z.number().nullable().optional(),
						unitPriceFormula: z.string().nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costGroup'),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						isSelected: z.boolean().optional(),
						isSimpleSelection: z.boolean().optional(),
						lineItems: z.array(value).max(1500).optional(),
						maxSelectionsAllowed: z.number().int().min(1).nullable().optional(),
						minSelectionsRequired: z
							.number()
							.int()
							.min(0)
							.nullable()
							.optional(),
						name: z.string().max(250),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						showChildCosts: z.boolean().optional(),
						showChildDeltas: z.boolean().optional(),
						showChildren: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						unitId: id.nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costItem'),
						allowanceType: z
							.enum(['cost', 'costAndFee', 'price'])
							.nullable()
							.optional(),
						costCodeId: id.nullable().optional(),
						costTypeId: id.nullable().optional(),
						customFieldValues: map.nullable().optional(),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						globalId: z.string().max(100).nullable().optional(),
						hasFinalActualCost: z.boolean().optional(),
						isEditable: z.boolean().optional(),
						isSelected: z.boolean().optional(),
						isSpecification: z.boolean().optional(),
						isTaxable: z.boolean().optional(),
						jobArea: z.string().nullable().optional(),
						jobCostItemId: id.nullable().optional(),
						name: z.string().max(250),
						organizationCostItemId: id.nullable().optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						requireSpecificationApproval: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						showQuantity: z.boolean().optional(),
						sourceCostItemId: id.nullable().optional(),
						unitCost: z.number().nullable().optional(),
						unitCostFormula: z.string().nullable().optional(),
						unitId: id.nullable().optional(),
						unitPrice: z.number().nullable().optional(),
						unitPriceFormula: z.string().nullable().optional(),
					}),
				]),
			)
			.max(1500),
		fields,
	}),
	'documents.create': z.strictObject({
		accountId: id.nullable().optional(),
		allowanceCostItemId: id.nullable().optional(),
		allowPartialPayments: z.boolean().optional(),
		coverPageTitle: z.string().max(128).nullable().optional(),
		coverPagePhoto: z
			.union([
				id,
				z.strictObject({ _type: z.literal('file'), id: id }),
				z.strictObject({ _type: z.literal('uploadRequest'), id: id }),
			])
			.nullable()
			.optional(),
		coverPageSubtitle: z.string().max(128).nullable().optional(),
		coverPageTemplate: z.string().nullable().optional(),
		lineItems: z
			.array(
				z.union([
					z.strictObject({
						_type: z.literal('costGroup'),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						id: id,
						isSelected: z.boolean().optional(),
						lineItems: z.array(value).max(1500).optional(),
						maxSelectionsAllowed: z.number().int().min(1).nullable().optional(),
						minSelectionsRequired: z
							.number()
							.int()
							.min(0)
							.nullable()
							.optional(),
						name: z.string().max(250).optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						showChildCosts: z.boolean().optional(),
						showChildDeltas: z.boolean().optional(),
						showChildren: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						unitId: id.nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costItem'),
						allowanceType: z
							.enum(['cost', 'costAndFee', 'price'])
							.nullable()
							.optional(),
						costCodeId: id.optional(),
						costTypeId: id.optional(),
						customFieldValues: map.optional(),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						globalId: z.string().max(100).nullable().optional(),
						hasFinalActualCost: z.boolean().optional(),
						id: id,
						isEditable: z.boolean().optional(),
						isSelected: z.boolean().optional(),
						isSpecification: z.boolean().optional(),
						isTaxable: z.boolean().optional(),
						jobArea: z.string().nullable().optional(),
						jobCostItemId: id.optional(),
						name: z.string().max(250).optional(),
						organizationCostItemId: id.nullable().optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						requireSpecificationApproval: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						showQuantity: z.boolean().optional(),
						sourceCostItemId: id.nullable().optional(),
						unitCost: z.number().nullable().optional(),
						unitCostFormula: z.string().nullable().optional(),
						unitId: id.nullable().optional(),
						unitPrice: z.number().nullable().optional(),
						unitPriceFormula: z.string().nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costGroup'),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						isSelected: z.boolean().optional(),
						isSimpleSelection: z.boolean().optional(),
						lineItems: z.array(value).max(1500),
						maxSelectionsAllowed: z.number().int().min(1).nullable().optional(),
						minSelectionsRequired: z
							.number()
							.int()
							.min(0)
							.nullable()
							.optional(),
						name: z.string().max(250),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						showChildCosts: z.boolean().optional(),
						showChildDeltas: z.boolean().optional(),
						showChildren: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						unitId: id.nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costItem'),
						allowanceType: z
							.enum(['cost', 'costAndFee', 'price'])
							.nullable()
							.optional(),
						costCodeId: id.nullable().optional(),
						costTypeId: id.nullable().optional(),
						customFieldValues: map.nullable().optional(),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						globalId: z.string().max(100).nullable().optional(),
						hasFinalActualCost: z.boolean().optional(),
						isEditable: z.boolean().optional(),
						isSelected: z.boolean().optional(),
						isSpecification: z.boolean().optional(),
						isTaxable: z.boolean().optional(),
						jobArea: z.string().nullable().optional(),
						jobCostItemId: id.nullable().optional(),
						name: z.string().max(250),
						organizationCostItemId: id.nullable().optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						requireSpecificationApproval: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						showQuantity: z.boolean().optional(),
						sourceCostItemId: id.nullable().optional(),
						unitCost: z.number().nullable().optional(),
						unitCostFormula: z.string().nullable().optional(),
						unitId: id.nullable().optional(),
						unitPrice: z.number().nullable().optional(),
						unitPriceFormula: z.string().nullable().optional(),
					}),
				]),
			)
			.max(1500)
			.optional(),
		description: z.string().max(32768).nullable().optional(),
		descriptionPdf: z
			.union([
				id,
				z.strictObject({ _type: z.literal('file'), id: id }),
				z.strictObject({ _type: z.literal('uploadRequest'), id: id }),
			])
			.nullable()
			.optional(),
		dueDate: z.string().nullable().optional(),
		dueDays: z.number().int().min(0).nullable().optional(),
		emailMessage: z.string().max(10000).nullable().optional(),
		externalId: z.string().max(32).nullable().optional(),
		files: z
			.array(
				z.strictObject({
					annotatedUploadRequestId: id.nullable().optional(),
					copyFromFileId: id.nullable().optional(),
					copyFromFile: z
						.strictObject({
							_type: z.enum(['commentFile', 'file', 'lineItemFile']),
							id: id,
						})
						.nullable()
						.optional(),
					description: z.string().nullable().optional(),
					fileTagIds: z.array(id).max(10).optional(),
					folder: z.string().nullable().optional(),
					name: z.string(),
					uploadRequestId: id.nullable().optional(),
				}),
			)
			.max(100)
			.optional(),
		footer: z.string().max(65536).nullable().optional(),
		footerPdf: z
			.union([
				id,
				z.strictObject({ _type: z.literal('file'), id: id }),
				z.strictObject({ _type: z.literal('uploadRequest'), id: id }),
			])
			.nullable()
			.optional(),
		fromAddress: z.string().nullable().optional(),
		fromEmailAddress: z.string().nullable().optional(),
		fromName: z.string(),
		fromOrganizationName: z.string().nullable().optional(),
		fromPhoneNumber: z.string().nullable().optional(),
		groupsStartCollapsed: z.boolean().optional(),
		includeInBudget: z.boolean().optional(),
		isPaymentApplication: z.boolean().optional(),
		isSimpleSelection: z.boolean().optional(),
		issueDate: z.string().nullable().optional(),
		jobArea: z.string().nullable().optional(),
		jobId: id,
		jobLocationAddress: z.string().nullable().optional(),
		jobLocationName: z.string().nullable().optional(),
		name: z.string().max(128),
		nonRecoverableTaxName: z.string().nullable().optional(),
		nonRecoverableTax: z.number().nullable().optional(),
		paymentMethods: z
			.array(z.enum(['ach', 'card']))
			.nullable()
			.optional(),
		profitBreakdown: z
			.array(z.strictObject({ name: z.string(), percentage: z.number().gt(0) }))
			.min(1)
			.max(10)
			.nullable()
			.optional(),
		qboAccountId: z.string().nullable().optional(),
		qboClassId: z.string().nullable().optional(),
		qboDocumentType: z
			.enum([
				'bill',
				'creditCardCredit',
				'creditMemo',
				'invoice',
				'purchase',
				'refundReceipt',
				'vendorCredit',
			])
			.nullable()
			.optional(),
		qboIsBillable: z.boolean().nullable().optional(),
		qboTaxCodeId: z.string().nullable().optional(),
		qboIsIgnored: z.boolean().nullable().optional(),
		references: z
			.array(
				z.strictObject({ _type: z.enum(['document', 'timeEntry']), id: id }),
			)
			.max(1000)
			.optional(),
		requireSignature: z.boolean().optional(),
		scheduledDocuments: z
			.array(
				z.strictObject({
					amount: z.number().gt(0).nullable().optional(),
					createFromDocumentTemplateId: id.nullable().optional(),
					name: z.string().max(128),
					percentage: z.number().max(1).gt(0).nullable().optional(),
					taskId: id.nullable().optional(),
				}),
			)
			.max(20)
			.optional(),
		showChildCosts: z.boolean().optional(),
		showCostItemFiles: z.boolean().optional(),
		showFinancing: z.boolean().optional(),
		showLinesAtDepth: z.number().int().min(-1).nullable().optional(),
		showScheduledDocuments: z.boolean().optional(),
		showProfit: z.boolean().optional(),
		showProgress: z.boolean().optional(),
		showQboInvoiceLink: z.boolean().nullable().optional(),
		showQuantity: z.boolean().optional(),
		showTrussInvoiceLink: z.boolean().nullable().optional(),
		signatureDisclaimer: z.string().nullable().optional(),
		subject: z.string().max(128).nullable().optional(),
		taskId: id.nullable().optional(),
		tax: z.number().nullable().optional(),
		taxName: z.string().nullable().optional(),
		taxRate: z.number().min(0).max(1),
		toAddress: z.string().nullable().optional(),
		toEmailAddress: z.string().nullable().optional(),
		toName: z.string(),
		toOrganizationName: z.string().nullable().optional(),
		toPhoneNumber: z.string().nullable().optional(),
		type: z.enum([
			'bidRequest',
			'customerInvoice',
			'customerOrder',
			'vendorBill',
			'vendorOrder',
		]),
		fields,
	}),
	'documents.update': z.strictObject({
		accountId: id.optional(),
		allowanceCostItemId: id.nullable().optional(),
		allowPartialPayments: z.boolean().optional(),
		closeMessage: z.string().nullable().optional(),
		coverPageTitle: z.string().max(128).nullable().optional(),
		coverPagePhoto: z
			.union([
				id,
				z.strictObject({ _type: z.literal('file'), id: id }),
				z.strictObject({ _type: z.literal('uploadRequest'), id: id }),
			])
			.nullable()
			.optional(),
		coverPageSubtitle: z.string().max(128).nullable().optional(),
		coverPageTemplate: z.string().nullable().optional(),
		lineItems: z
			.array(
				z.union([
					z.strictObject({
						_type: z.literal('costGroup'),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						id: id,
						isSelected: z.boolean().optional(),
						lineItems: z.array(value).max(1500),
						maxSelectionsAllowed: z.number().int().min(1).nullable().optional(),
						minSelectionsRequired: z
							.number()
							.int()
							.min(0)
							.nullable()
							.optional(),
						name: z.string().max(250).optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						showChildCosts: z.boolean().optional(),
						showChildDeltas: z.boolean().optional(),
						showChildren: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						unitId: id.nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costItem'),
						allowanceType: z
							.enum(['cost', 'costAndFee', 'price'])
							.nullable()
							.optional(),
						costCodeId: id.optional(),
						costTypeId: id.optional(),
						customFieldValues: map.optional(),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						globalId: z.string().max(100).nullable().optional(),
						hasFinalActualCost: z.boolean().optional(),
						id: id,
						isEditable: z.boolean().optional(),
						isSelected: z.boolean().optional(),
						isSpecification: z.boolean().optional(),
						isTaxable: z.boolean().optional(),
						jobArea: z.string().nullable().optional(),
						jobCostItemId: id.optional(),
						name: z.string().max(250).optional(),
						organizationCostItemId: id.nullable().optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						requireSpecificationApproval: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						showQuantity: z.boolean().optional(),
						sourceCostItemId: id.nullable().optional(),
						unitCost: z.number().nullable().optional(),
						unitCostFormula: z.string().nullable().optional(),
						unitId: id.nullable().optional(),
						unitPrice: z.number().nullable().optional(),
						unitPriceFormula: z.string().nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costGroup'),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						isSelected: z.boolean().optional(),
						isSimpleSelection: z.boolean().optional(),
						lineItems: z.array(value).max(1500).optional(),
						maxSelectionsAllowed: z.number().int().min(1).nullable().optional(),
						minSelectionsRequired: z
							.number()
							.int()
							.min(0)
							.nullable()
							.optional(),
						name: z.string().max(250),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						showChildCosts: z.boolean().optional(),
						showChildDeltas: z.boolean().optional(),
						showChildren: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						unitId: id.nullable().optional(),
					}),
					z.strictObject({
						_type: z.literal('costItem'),
						allowanceType: z
							.enum(['cost', 'costAndFee', 'price'])
							.nullable()
							.optional(),
						costCodeId: id.nullable().optional(),
						costTypeId: id.nullable().optional(),
						customFieldValues: map.nullable().optional(),
						description: z.string().max(4096).nullable().optional(),
						files: z.array(value).max(10).optional(),
						globalId: z.string().max(100).nullable().optional(),
						hasFinalActualCost: z.boolean().optional(),
						isEditable: z.boolean().optional(),
						isSelected: z.boolean().optional(),
						isSpecification: z.boolean().optional(),
						isTaxable: z.boolean().optional(),
						jobArea: z.string().nullable().optional(),
						jobCostItemId: id.nullable().optional(),
						name: z.string().max(250),
						organizationCostItemId: id.nullable().optional(),
						quantity: z.number().nullable().optional(),
						quantityFormula: z.string().nullable().optional(),
						requireSpecificationApproval: z.boolean().optional(),
						showDescription: z.boolean().optional(),
						showQuantity: z.boolean().optional(),
						sourceCostItemId: id.nullable().optional(),
						unitCost: z.number().nullable().optional(),
						unitCostFormula: z.string().nullable().optional(),
						unitId: id.nullable().optional(),
						unitPrice: z.number().nullable().optional(),
						unitPriceFormula: z.string().nullable().optional(),
					}),
				]),
			)
			.max(1500)
			.optional(),
		description: z.string().max(32768).nullable().optional(),
		descriptionPdf: z
			.union([
				id,
				z.strictObject({ _type: z.literal('file'), id: id }),
				z.strictObject({ _type: z.literal('uploadRequest'), id: id }),
			])
			.nullable()
			.optional(),
		dueDate: z.string().nullable().optional(),
		dueDays: z.number().int().min(0).nullable().optional(),
		emailMessage: z.string().max(10000).nullable().optional(),
		externalId: z.string().max(32).nullable().optional(),
		footer: z.string().max(65536).nullable().optional(),
		footerPdf: z
			.union([
				id,
				z.strictObject({ _type: z.literal('file'), id: id }),
				z.strictObject({ _type: z.literal('uploadRequest'), id: id }),
			])
			.nullable()
			.optional(),
		fromAddress: z.string().nullable().optional(),
		fromEmailAddress: z.string().nullable().optional(),
		fromName: z.string().optional(),
		fromOrganizationName: z.string().nullable().optional(),
		fromPhoneNumber: z.string().nullable().optional(),
		groupsStartCollapsed: z.boolean().optional(),
		id: id,
		includeInBudget: z.boolean().optional(),
		issueDate: z.string().nullable().optional(),
		jobArea: z.string().nullable().optional(),
		jobLocationAddress: z.string().nullable().optional(),
		jobLocationName: z.string().nullable().optional(),
		name: z.string().max(128).optional(),
		nonRecoverableTax: z.number().optional(),
		nonRecoverableTaxName: z.string().nullable().optional(),
		notify: z.boolean().optional(),
		paymentMethods: z.array(z.enum(['ach', 'card'])).optional(),
		profitBreakdown: z
			.array(z.strictObject({ name: z.string(), percentage: z.number().gt(0) }))
			.min(1)
			.max(10)
			.nullable()
			.optional(),
		qboAccountId: z.string().nullable().optional(),
		qboClassId: z.string().nullable().optional(),
		qboDocumentType: z
			.enum([
				'bill',
				'creditCardCredit',
				'creditMemo',
				'invoice',
				'purchase',
				'refundReceipt',
				'vendorCredit',
			])
			.nullable()
			.optional(),
		qboIsBillable: z.boolean().optional(),
		qboIsIgnored: z.boolean().optional(),
		qboTaxCodeId: z.string().nullable().optional(),
		requireSignature: z.boolean().optional(),
		scheduledDocuments: z
			.array(
				z.strictObject({
					amount: z.number().gt(0).nullable().optional(),
					createFromDocumentTemplateId: id.nullable().optional(),
					id: id.optional(),
					name: z.string().max(128),
					percentage: z.number().max(1).gt(0).nullable().optional(),
					sendOnCreation: z.boolean().optional(),
					taskId: id.nullable().optional(),
				}),
			)
			.max(20)
			.optional(),
		showChildCosts: z.boolean().optional(),
		showCostItemFiles: z.boolean().optional(),
		showFinancing: z.boolean().optional(),
		showLinesAtDepth: z.number().int().min(-1).nullable().optional(),
		showScheduledDocuments: z.boolean().optional(),
		showProfit: z.boolean().optional(),
		showProgress: z.boolean().optional(),
		showQboInvoiceLink: z.boolean().optional(),
		showQuantity: z.boolean().optional(),
		showTrussInvoiceLink: z.boolean().optional(),
		signatureDisclaimer: z.string().nullable().optional(),
		signaturePath: z.array(value).nullable().optional(),
		status: z.enum(['draft', 'pending', 'approved', 'denied']).optional(),
		subject: z.string().max(128).nullable().optional(),
		taskId: id.nullable().optional(),
		tax: z.number().nullable().optional(),
		taxName: z.string().nullable().optional(),
		taxRate: z.number().min(0).max(1).optional(),
		toAddress: z.string().nullable().optional(),
		toEmailAddress: z.string().nullable().optional(),
		toName: z.string().optional(),
		toOrganizationName: z.string().nullable().optional(),
		toPhoneNumber: z.string().nullable().optional(),
		fields,
	}),
	'documents.delete': z.strictObject({ id: id }),
	'documents.send': z.strictObject({
		documentRecipientId: id,
		emailMessage: z.string().max(10000).nullable().optional(),
	}),
	'documents.addReference': z.strictObject({
		documentId: id,
		reference: z.strictObject({
			_type: z.enum(['document', 'timeEntry']),
			id: id,
		}),
	}),
	'documents.removeReference': z.strictObject({
		documentId: id,
		reference: z.strictObject({
			_type: z.enum(['document', 'timeEntry']),
			id: id,
		}),
	}),
	'documentRecipients.create': z.strictObject({
		assignee: assignee,
		documentId: id,
		requireSignature: z.boolean().optional(),
		fields,
	}),
	'documentRecipients.update': z.strictObject({
		id: id,
		requireSignature: z.boolean().optional(),
		signatoryName: z.string().nullable().optional(),
		signaturePath: z.array(value).nullable().optional(),
		footerSignaturePaths: z.array(z.array(value)).nullable().optional(),
		fields,
	}),
	'documentRecipients.delete': z.strictObject({
		deleteAce: z.boolean().optional(),
		id: id,
	}),
	'documentTemplates.create': z.strictObject({
		allowPartialPayments: z.boolean().optional(),
		coverPageTitle: z.string().max(128).nullable().optional(),
		coverPagePhoto: z
			.union([
				id,
				z.strictObject({ _type: z.literal('file'), id: id }),
				z.strictObject({ _type: z.literal('uploadRequest'), id: id }),
			])
			.nullable()
			.optional(),
		coverPageSubtitle: z.string().max(128).nullable().optional(),
		coverPageTemplate: z.string().nullable().optional(),
		description: z.string().max(32768).nullable().optional(),
		descriptionPdf: z
			.union([
				id,
				z.strictObject({ _type: z.literal('file'), id: id }),
				z.strictObject({ _type: z.literal('uploadRequest'), id: id }),
			])
			.nullable()
			.optional(),
		dueDays: z.number().int().min(0),
		emailMessage: z.string().max(10000).nullable().optional(),
		fileIds: z.array(id).max(10).optional(),
		footer: z.string().max(65536).nullable().optional(),
		footerPdf: z
			.union([
				id,
				z.strictObject({ _type: z.literal('file'), id: id }),
				z.strictObject({ _type: z.literal('uploadRequest'), id: id }),
			])
			.nullable()
			.optional(),
		fromAddress: z.string().nullable().optional(),
		fromEmailAddress: z.string().nullable().optional(),
		fromName: z.string().nullable().optional(),
		fromOrganizationName: z.string().nullable().optional(),
		fromPhoneNumber: z.string().nullable().optional(),
		groupsStartCollapsed: z.boolean().optional(),
		includeInBudget: z.boolean().optional(),
		name: z.string().max(128),
		nonRecoverableTaxName: z.string().nullable().optional(),
		organizationId: id,
		profitBreakdown: z
			.array(z.strictObject({ name: z.string(), percentage: z.number().gt(0) }))
			.min(1)
			.max(10)
			.nullable()
			.optional(),
		requireSignature: z.boolean(),
		scheduledDocuments: z
			.array(
				z.strictObject({
					amount: z.number().gt(0).nullable().optional(),
					createFromDocumentTemplateId: id.nullable().optional(),
					name: z.string().max(128),
					percentage: z.number().max(1).gt(0).nullable().optional(),
				}),
			)
			.max(20)
			.optional(),
		showChildCosts: z.boolean().optional(),
		showCostItemFiles: z.boolean().optional(),
		showFinancing: z.boolean().optional(),
		showLinesAtDepth: z.number().int().min(-1).nullable().optional(),
		showScheduledDocuments: z.boolean().optional(),
		showProfit: z.boolean(),
		showProgress: z.boolean().optional(),
		showQuantity: z.boolean().optional(),
		signatureDisclaimer: z.string().nullable().optional(),
		taxName: z.string().nullable().optional(),
		templateName: z.string().max(128),
		type: z.enum([
			'bidRequest',
			'customerInvoice',
			'customerOrder',
			'vendorBill',
			'vendorOrder',
		]),
		fields,
	}),
	'documentTemplates.update': z.strictObject({
		id: id,
		allowPartialPayments: z.boolean().optional(),
		coverPageTitle: z.string().max(128).nullable().optional(),
		coverPagePhoto: z
			.union([
				id,
				z.strictObject({ _type: z.literal('file'), id: id }),
				z.strictObject({ _type: z.literal('uploadRequest'), id: id }),
			])
			.nullable()
			.optional(),
		coverPageSubtitle: z.string().max(128).nullable().optional(),
		coverPageTemplate: z.string().nullable().optional(),
		description: z.string().max(32768).nullable().optional(),
		descriptionPdf: z
			.union([
				id,
				z.strictObject({ _type: z.literal('file'), id: id }),
				z.strictObject({ _type: z.literal('uploadRequest'), id: id }),
			])
			.nullable()
			.optional(),
		dueDays: z.number().int().min(0).optional(),
		emailMessage: z.string().max(10000).nullable().optional(),
		fileIds: z.array(id).max(10).optional(),
		footer: z.string().max(65536).nullable().optional(),
		footerPdf: z
			.union([
				id,
				z.strictObject({ _type: z.literal('file'), id: id }),
				z.strictObject({ _type: z.literal('uploadRequest'), id: id }),
			])
			.nullable()
			.optional(),
		fromAddress: z.string().nullable().optional(),
		fromEmailAddress: z.string().nullable().optional(),
		fromName: z.string().nullable().optional(),
		fromOrganizationName: z.string().nullable().optional(),
		fromPhoneNumber: z.string().nullable().optional(),
		groupsStartCollapsed: z.boolean().optional(),
		includeInBudget: z.boolean().optional(),
		name: z.string().max(128).optional(),
		nonRecoverableTaxName: z.string().nullable().optional(),
		profitBreakdown: z
			.array(z.strictObject({ name: z.string(), percentage: z.number().gt(0) }))
			.min(1)
			.max(10)
			.nullable()
			.optional(),
		requireSignature: z.boolean().optional(),
		scheduledDocuments: z
			.array(
				z.strictObject({
					amount: z.number().gt(0).nullable().optional(),
					createFromDocumentTemplateId: id.nullable().optional(),
					id: id.optional(),
					name: z.string().max(128),
					percentage: z.number().max(1).gt(0).nullable().optional(),
				}),
			)
			.max(20)
			.optional(),
		showChildCosts: z.boolean().optional(),
		showCostItemFiles: z.boolean().optional(),
		showFinancing: z.boolean().optional(),
		showLinesAtDepth: z.number().int().min(-1).nullable().optional(),
		showScheduledDocuments: z.boolean().optional(),
		showProfit: z.boolean().optional(),
		showProgress: z.boolean().optional(),
		showQuantity: z.boolean().optional(),
		signatureDisclaimer: z.string().nullable().optional(),
		taxName: z.string().nullable().optional(),
		templateName: z.string().max(128).optional(),
		fields,
	}),
	'documentTemplates.delete': z.strictObject({ id: id }),
	'payments.create': z.strictObject({
		accountId: z.string().nullable().optional(),
		amount: z.number().gt(0),
		attemptAutoMatch: z.boolean().optional(),
		description: z.string().nullable().optional(),
		externalId: z.string().max(128).nullable().optional(),
		organizationId: id,
		paidAt: z.string(),
		source: z.string().max(100).nullable().optional(),
		type: z.enum(['credit', 'debit']),
		fields,
	}),
	'payments.update': z.strictObject({
		accountId: id.nullable().optional(),
		amount: z.number().gt(0).optional(),
		description: z.string().nullable().optional(),
		externalId: z.string().nullable().optional(),
		id: id,
		paidAt: z.string().optional(),
		source: z.string().max(100).nullable().optional(),
		fields,
	}),
	'payments.delete': z.strictObject({ id: id }),
	'documentPayments.create': z.strictObject({
		amount: z.number().gt(0),
		documentId: id,
		paymentId: id,
		fields,
	}),
	'documentPayments.update': z.strictObject({
		amount: z.number().gt(0),
		id: id,
		fields,
	}),
	'documentPayments.delete': z.strictObject({ id: id }),
	'payments.closeNegativePayable': z.strictObject({
		id: id,
		createCreditPayment: z.boolean().optional(),
		description: z.string().nullable().optional(),
		paidAt: z.string().nullable().optional(),
		type: z.enum(['credit', 'refund']),
	}),
	'timeEntries.create': z.strictObject({
		costItemId: id.nullable().optional(),
		endCoordinates: z
			.strictObject({
				latitude: z.number().min(-90).max(90),
				longitude: z.number().min(-180).max(180),
			})
			.nullable()
			.optional(),
		endedAt: z.string().nullable().optional(),
		isApproved: z.boolean().optional(),
		jobId: id.nullable().optional(),
		notes: z.string().nullable().optional(),
		organizationId: id.nullable().optional(),
		startCoordinates: z
			.strictObject({
				latitude: z.number().min(-90).max(90),
				longitude: z.number().min(-180).max(180),
			})
			.nullable()
			.optional(),
		startedAt: z.string().nullable().optional(),
		type: z.string(),
		userId: id.nullable().optional(),
		fields,
	}),
	'timeEntries.update': z.strictObject({
		applyOvertime: z.boolean().nullable().optional(),
		costItemId: id.nullable().optional(),
		endCoordinates: z
			.strictObject({
				latitude: z.number().min(-90).max(90),
				longitude: z.number().min(-180).max(180),
			})
			.nullable()
			.optional(),
		endedAt: z.string().optional(),
		endNow: z
			.union([
				z.boolean(),
				z.strictObject({ breakDuration: z.number().int().max(1440).gt(0) }),
			])
			.optional(),
		id: id,
		isApproved: z.boolean().optional(),
		jobId: id.optional(),
		notes: z.string().nullable().optional(),
		startCoordinates: z
			.strictObject({
				latitude: z.number().min(-90).max(90),
				longitude: z.number().min(-180).max(180),
			})
			.nullable()
			.optional(),
		startedAt: z.string().optional(),
		type: z.string().optional(),
		fields,
	}),
	'timeEntries.delete': z.strictObject({ id: id }),
	'dailyLogs.create': z.strictObject({
		assignees: z.array(teamAssignee).max(100).optional(),
		customFieldValues: map.nullable().optional(),
		date: z.string(),
		files: z
			.array(
				z.strictObject({
					annotatedUploadRequestId: id.nullable().optional(),
					copyFromFileId: id.nullable().optional(),
					copyFromFile: z
						.strictObject({
							_type: z.enum(['commentFile', 'file', 'lineItemFile']),
							id: id,
						})
						.nullable()
						.optional(),
					description: z.string().nullable().optional(),
					fileTagIds: z.array(id).max(10).optional(),
					folder: z.string().nullable().optional(),
					name: z.string(),
					uploadRequestId: id.nullable().optional(),
				}),
			)
			.max(100)
			.optional(),
		jobId: id,
		notes: z.string().max(10000).nullable().optional(),
		fields,
	}),
	'dailyLogs.update': z.strictObject({
		customFieldValues: map.optional(),
		date: z.string().optional(),
		id: id,
		jobId: id.optional(),
		notes: z.string().max(10000).nullable().optional(),
		fields,
	}),
	'dailyLogs.delete': z.strictObject({ id: id }),
	'dailyLogs.createAndNotify': z.strictObject({
		assignees: z.array(assignee).max(100).optional(),
		customFieldValues: map.nullable().optional(),
		date: z.string(),
		files: z
			.array(
				z.strictObject({
					annotatedUploadRequestId: id.nullable().optional(),
					copyFromFileId: id.nullable().optional(),
					copyFromFile: z
						.strictObject({
							_type: z.enum(['commentFile', 'file', 'lineItemFile']),
							id: id,
						})
						.nullable()
						.optional(),
					description: z.string().nullable().optional(),
					fileTagIds: z.array(id).max(10).optional(),
					folder: z.string().nullable().optional(),
					name: z.string(),
					uploadRequestId: id.nullable().optional(),
				}),
			)
			.max(100)
			.optional(),
		jobId: id,
		notes: z.string().max(10000).nullable().optional(),
		fields,
	}),
	'comments.create': z.strictObject({
		assignees: z.array(assignee).max(100).optional(),
		files: z
			.array(
				z.union([
					z.strictObject({ name: z.string(), uploadRequestId: id }),
					z.strictObject({
						_type: z.enum(['commentFile', 'file']),
						annotatedUploadRequestId: id.nullable().optional(),
						id: id,
						name: z.string().optional(),
					}),
				]),
			)
			.max(10)
			.optional(),
		isPinned: z.boolean().optional().describe('Pin this comment to the top'),
		isReply: z
			.boolean()
			.optional()
			.describe(
				'Set to true to post message as reaction/like. Use an emoji as the message for best effect.',
			),
		isVisibleToAll: z.boolean().nullable().optional(),
		isVisibleToCustomerRoles: z.boolean().nullable().optional(),
		isVisibleToInternalRoles: z.boolean().nullable().optional(),
		isVisibleToVendorRoles: z.boolean().nullable().optional(),
		message: z.string().max(4096),
		name: z.string().max(128).nullable().optional().describe('Message subject'),
		parentCommentId: id.nullable().optional(),
		targetId: id
			.nullable()
			.optional()
			.describe(
				'The record this action should affect or where the action should occur',
			),
		targetType: z
			.enum([
				'file',
				'dailyLog',
				'timeEntry',
				'task',
				'document',
				'job',
				'account',
				'organization',
				'comment',
			])
			.nullable()
			.optional(),
		fields,
	}),
	'comments.createInternal': z.strictObject({
		files: z
			.array(
				z.union([
					z.strictObject({ name: z.string(), uploadRequestId: id }),
					z.strictObject({
						_type: z.enum(['commentFile', 'file']),
						annotatedUploadRequestId: id.nullable().optional(),
						id: id,
						name: z.string().optional(),
					}),
				]),
			)
			.max(10)
			.optional(),
		isPinned: z.boolean().optional().describe('Pin this comment to the top'),
		isReply: z
			.boolean()
			.optional()
			.describe(
				'Set to true to post message as reaction/like. Use an emoji as the message for best effect.',
			),
		message: z.string().max(4096),
		name: z.string().max(128).nullable().optional().describe('Message subject'),
		parentCommentId: id.nullable().optional(),
		targetId: id
			.nullable()
			.optional()
			.describe(
				'The record this action should affect or where the action should occur',
			),
		targetType: z
			.enum([
				'file',
				'dailyLog',
				'timeEntry',
				'task',
				'document',
				'job',
				'account',
				'organization',
				'comment',
			])
			.nullable()
			.optional(),
		fields,
	}),
	'comments.update': z.strictObject({
		id: id,
		files: z
			.array(
				z.union([
					z.strictObject({ name: z.string(), uploadRequestId: id }),
					z.strictObject({
						_type: z.enum(['commentFile', 'file']),
						annotatedUploadRequestId: id.nullable().optional(),
						id: id,
						name: z.string().optional(),
					}),
				]),
			)
			.max(10)
			.optional(),
		isPinned: z.boolean().optional(),
		isVisibleToAll: z.boolean().optional(),
		isVisibleToCustomerRoles: z.boolean().optional(),
		isVisibleToInternalRoles: z.boolean().optional(),
		isVisibleToVendorRoles: z.boolean().optional(),
		message: z.string().max(4096).optional(),
		name: z.string().max(128).nullable().optional(),
		fields,
	}),
	'comments.delete': z.strictObject({
		id: id,
		preserveChildren: z.boolean().optional(),
	}),
	'comments.markUnread': z.strictObject({ id: id }),
	'files.create': z.strictObject({
		annotatedUploadRequestId: id.nullable().optional(),
		copyFromFileId: id.nullable().optional(),
		description: z.string().nullable().optional(),
		fileTagIds: z.array(id).max(10).optional(),
		folder: z.string().nullable().optional(),
		name: z.string(),
		targetId: id,
		targetType: z.enum([
			'dailyLog',
			'document',
			'task',
			'job',
			'location',
			'contact',
			'account',
			'organization',
		]),
		uploadRequestId: id.nullable().optional(),
		fields,
	}),
	'files.update': z.strictObject({
		annotatedUploadRequestId: id.nullable().optional(),
		id: id,
		fileTagIds: z.array(id).max(10).optional(),
		folder: z.string().nullable().optional(),
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		fields,
	}),
	'files.delete': z.strictObject({ id: id }),
	'fileTags.create': z.strictObject({
		name: z.string().max(25),
		description: z.string().max(256).nullable().optional(),
		color: z.string(),
		organizationId: id,
		fields,
	}),
	'fileTags.update': z.strictObject({
		id: id,
		name: z.string().max(25).optional(),
		description: z.string().max(256).nullable().optional(),
		color: z.string().optional(),
		fields,
	}),
	'fileTags.delete': z.strictObject({ id: id }),
	'plans.create': z.strictObject({
		fileId: id.nullable().optional(),
		jobId: id,
		name: z.string(),
		page: z.number().int().min(1).nullable().optional(),
		scale: z.number().gt(0).nullable().optional(),
		annotations: z
			.array(
				z.union([
					z.strictObject({
						type: z.literal('path'),
						page: z.number().int().min(1).optional(),
						id: z.string(),
						isNegative: z.boolean().optional(),
						strokeWidth: z.number(),
						strokeColor: z.string(),
						fillColor: z.string().optional(),
						fillOpacity: z.number().optional(),
						isClosed: z.literal(true).optional(),
						points: value,
					}),
					z.strictObject({
						type: z.literal('text'),
						page: z.number().int().min(1).optional(),
						id: z.string(),
						text: z.string(),
						fontSize: z.number(),
						fontColor: z.string(),
						fillColor: z.string().optional(),
						fillOpacity: z.number().optional(),
						fontWeight: z.string(),
						fontStyle: z.string(),
						x: z.number(),
						y: z.number(),
						rotation: z.number(),
						elbow: z.strictObject({ annotationId: z.string() }).optional(),
						targets: z.array(map).optional(),
					}),
					z.strictObject({
						type: z.literal('point'),
						page: z.number().int().min(1).optional(),
						id: z.string(),
						x: z.number(),
						y: z.number(),
						strokeColor: z.string().optional(),
						fillColor: z.string().optional(),
						strokeWidth: z.number().optional(),
					}),
					z.strictObject({
						type: z.literal('image'),
						page: z.number().int().min(1).optional(),
						id: z.string(),
						url: z.string(),
						x: z.number(),
						y: z.number(),
						width: z.number().min(0),
						height: z.number().min(0),
						rotation: z.number(),
						opacity: z.number().min(0).max(1).optional(),
					}),
					z.strictObject({
						type: z.literal('meta'),
						page: z.number().int().min(1).optional(),
						width: z.number().gt(0),
						height: z.number().gt(0),
						rotation: value.optional(),
					}),
				]),
			)
			.max(1000)
			.nullable()
			.optional(),
		fields,
	}),
	'plans.update': z.strictObject({
		fileId: id.optional(),
		id: id,
		name: z.string().optional(),
		page: z.number().int().min(1).optional(),
		positionAfterPlanId: id.nullable().optional(),
		scale: z.number().gt(0).nullable().optional(),
		annotations: z
			.array(
				z.union([
					z.strictObject({
						type: z.literal('path'),
						page: z.number().int().min(1).optional(),
						id: z.string(),
						isNegative: z.boolean().optional(),
						strokeWidth: z.number(),
						strokeColor: z.string(),
						fillColor: z.string().optional(),
						fillOpacity: z.number().optional(),
						isClosed: z.literal(true).optional(),
						points: value,
					}),
					z.strictObject({
						type: z.literal('text'),
						page: z.number().int().min(1).optional(),
						id: z.string(),
						text: z.string(),
						fontSize: z.number(),
						fontColor: z.string(),
						fillColor: z.string().optional(),
						fillOpacity: z.number().optional(),
						fontWeight: z.string(),
						fontStyle: z.string(),
						x: z.number(),
						y: z.number(),
						rotation: z.number(),
						elbow: z.strictObject({ annotationId: z.string() }).optional(),
						targets: z.array(map).optional(),
					}),
					z.strictObject({
						type: z.literal('point'),
						page: z.number().int().min(1).optional(),
						id: z.string(),
						x: z.number(),
						y: z.number(),
						strokeColor: z.string().optional(),
						fillColor: z.string().optional(),
						strokeWidth: z.number().optional(),
					}),
					z.strictObject({
						type: z.literal('image'),
						page: z.number().int().min(1).optional(),
						id: z.string(),
						url: z.string(),
						x: z.number(),
						y: z.number(),
						width: z.number().min(0),
						height: z.number().min(0),
						rotation: z.number(),
						opacity: z.number().min(0).max(1).optional(),
					}),
					z.strictObject({
						type: z.literal('meta'),
						page: z.number().int().min(1).optional(),
						width: z.number().gt(0),
						height: z.number().gt(0),
						rotation: value.optional(),
					}),
				]),
			)
			.max(1000)
			.optional(),
		fields,
	}),
	'plans.delete': z.strictObject({ id: id }),
	'planTasks.create': z.strictObject({
		planId: id,
		taskId: id,
		x: z.number(),
		y: z.number(),
		fields,
	}),
	'planTasks.update': z.strictObject({
		id: id,
		x: z.number().optional(),
		y: z.number().optional(),
	}),
	'planTasks.delete': z.strictObject({ id: id }),
	'forms.create': z.strictObject({
		description: z.string().nullable().optional(),
		fields: z
			.array(
				z.strictObject({
					description: z.string().nullable().optional(),
					isRequired: z.boolean(),
					isReviewerField: z.boolean(),
					name: z.string().max(100),
					options: map.nullable().optional(),
					type: z.enum([
						'address',
						'boolean',
						'emailAddress',
						'file',
						'url',
						'number',
						'currency',
						'percentage',
						'phoneNumber',
						'string',
						'longString',
						'time',
						'option',
						'date',
						'datetime',
						'signature',
					]),
				}),
			)
			.min(1)
			.max(50),
		name: z.string().max(128),
		organizationId: id,
		reviewerRoleIds: z.array(id).max(20),
		submitterRoleIds: z.array(id).max(20),
		targetType: z.enum(['organization', 'customer', 'vendor', 'job']),
		returnFields: fields,
	}),
	'forms.update': z.strictObject({
		description: z.string().nullable().optional(),
		fields: z
			.array(
				z.strictObject({
					description: z.string().nullable().optional(),
					id: id.optional(),
					isActive: z.boolean(),
					isRequired: z.boolean(),
					isReviewerField: z.boolean(),
					name: z.string().max(100),
					options: map.nullable().optional(),
					type: z.enum([
						'address',
						'boolean',
						'emailAddress',
						'file',
						'url',
						'number',
						'currency',
						'percentage',
						'phoneNumber',
						'string',
						'longString',
						'time',
						'option',
						'date',
						'datetime',
						'signature',
					]),
				}),
			)
			.min(1)
			.max(50)
			.optional(),
		id: id,
		isActive: z.boolean().optional(),
		name: z.string().max(128).optional(),
		targetType: z
			.enum(['organization', 'customer', 'vendor', 'job'])
			.optional(),
		returnFields: fields,
	}),
	'forms.delete': z.strictObject({ id: id }),
	'forms.setRoles': z.strictObject({
		id: id,
		reviewerRoleIds: z.array(id).max(20),
		submitterRoleIds: z.array(id).max(20),
		fields,
	}),
	'formSubmissions.create': z.strictObject({
		formId: id,
		isSubmitted: z.boolean(),
		targetId: id,
		values: map,
		fields,
	}),
	'formSubmissions.request': z.strictObject({
		assignee: assignee,
		formId: id,
		targetId: id,
		values: map.nullable().optional(),
		fields,
	}),
	'formSubmissions.update': z.strictObject({
		id: id,
		isSubmitted: z.boolean().optional(),
		values: map.optional(),
		fields,
	}),
	'formSubmissions.delete': z.strictObject({ id: id }),
	'selections.create': z.strictObject({
		assignee: assignee,
		isDocumentRecipient: z.boolean(),
		jobId: id,
		requireSignature: z.boolean(),
	}),
	'selections.update': z.strictObject({
		id: id,
		isDocumentRecipient: z.boolean().optional(),
		requireSignature: z.boolean().optional(),
	}),
	'selections.delete': z.strictObject({ id: id }),
	'access.create': z.strictObject({
		assignee: assignee,
		notify: z.boolean().optional(),
		targetId: id,
		targetType: z.enum([
			'comment',
			'dailyLog',
			'file',
			'fileTag',
			'document',
			'job',
			'location',
			'account',
		]),
		fields,
	}),
	'access.delete': z.strictObject({ id: id }),
	'access.sendNotification': z.strictObject({ id: id }),
	'roles.create': z.strictObject({
		defaultAccountTaskDataViewId: id.nullable().optional(),
		defaultAccountToDoDataViewId: id.nullable().optional(),
		defaultCostItemDataViewId: id.nullable().optional(),
		defaultCustomerDataViewId: id.nullable().optional(),
		defaultDocumentDataViewId: id.nullable().optional(),
		defaultEventDataViewId: id.nullable().optional(),
		defaultIsVisibleToCustomerRoles: z.boolean().optional(),
		defaultIsVisibleToVendorRoles: z.boolean().optional(),
		defaultJobBudgetDataViewId: id.nullable().optional(),
		defaultJobDataViewId: id.nullable().optional(),
		defaultJobTaskDataViewId: id.nullable().optional(),
		defaultJobToDoDataViewId: id.nullable().optional(),
		defaultLocationDataViewId: id.nullable().optional(),
		defaultOrganizationTaskDataViewId: id.nullable().optional(),
		defaultOrganizationToDoDataViewId: id.nullable().optional(),
		defaultPaymentDataViewId: id.nullable().optional(),
		defaultVendorDataViewId: id.nullable().optional(),
		name: z.string().max(64),
		organizationId: id,
		permissions: z.array(
			z.enum([
				'all',
				'createDailyLogs',
				'createEagleviewReport',
				'createGafReports',
				'createHeritageOrders',
				'createHomeDepotOrders',
				'createHoverJobs',
				'createPoolcorpOrders',
				'createQxoOrders',
				'createSrsOrders',
				'createTimeEntries',
				'createVendorBills',
				'draftBidRequests',
				'draftCustomerInvoices',
				'draftCustomerOrders',
				'draftTimeEntries',
				'draftVendorBills',
				'draftVendorOrders',
				'exportDocuments',
				'exportJobs',
				'readAccountTaskGroups',
				'readAccountTasks',
				'readAccountToDoGroups',
				'readAccountToDos',
				'readBidRequests',
				'readCatalog',
				'readCatalogCosts',
				'readCatalogPrices',
				'readComments',
				'readCustomerInvoices',
				'readCustomerOrders',
				'readCustomers',
				'readDailyLogCustomFields',
				'readDailyLogs',
				'readFiles',
				'readJobBudgets',
				'readJobFinancialSummaries',
				'readJobPlans',
				'readJobs',
				'readJobSpecifications',
				'readJobTaskGroups',
				'readJobTasks',
				'readJobToDoGroups',
				'readJobToDos',
				'readLocations',
				'readOrganizationTaskGroups',
				'readOrganizationTasks',
				'readOrganizationToDoGroups',
				'readOrganizationToDos',
				'readTimeEntries',
				'readVendorBills',
				'readVendorOrders',
				'readVendors',
				'updateAccountTaskProgresses',
				'updateAccountTasks',
				'updateAccountToDoProgresses',
				'updateAccountToDos',
				'updateBidRequests',
				'updateCatalog',
				'updateCustomerInvoices',
				'updateCustomerOrders',
				'updateCustomers',
				'updateJobs',
				'updateJobTaskProgresses',
				'updateJobTasks',
				'updateJobToDoProgresses',
				'updateJobToDos',
				'updateLocations',
				'updateOrganizationTaskProgresses',
				'updateOrganizationTasks',
				'updateOrganizationToDoProgresses',
				'updateOrganizationToDos',
				'updateTimeEntries',
				'updateVendorBills',
				'updateVendorOrders',
				'updateVendors',
			]),
		),
		type: z.enum(['customer', 'internal', 'vendor']),
		visibleFolders: z.array(z.string()).max(1000).optional(),
		fields,
	}),
	'roles.update': z.strictObject({
		defaultAccountTaskDataViewId: id.nullable().optional(),
		defaultAccountToDoDataViewId: id.nullable().optional(),
		defaultCostItemDataViewId: id.nullable().optional(),
		defaultCustomerDataViewId: id.nullable().optional(),
		defaultDocumentDataViewId: id.nullable().optional(),
		defaultEventDataViewId: id.nullable().optional(),
		defaultIsVisibleToCustomerRoles: z.boolean().optional(),
		defaultIsVisibleToVendorRoles: z.boolean().optional(),
		defaultJobBudgetDataViewId: id.nullable().optional(),
		defaultJobDataViewId: id.nullable().optional(),
		defaultJobTaskDataViewId: id.nullable().optional(),
		defaultJobToDoDataViewId: id.nullable().optional(),
		defaultLocationDataViewId: id.nullable().optional(),
		defaultOrganizationDashboardId: id.nullable().optional(),
		defaultOrganizationTaskDataViewId: id.nullable().optional(),
		defaultOrganizationToDoDataViewId: id.nullable().optional(),
		defaultPaymentDataViewId: id.nullable().optional(),
		defaultVendorDataViewId: id.nullable().optional(),
		name: z.string().max(64).optional(),
		id: id,
		permissions: z
			.array(
				z.enum([
					'all',
					'createDailyLogs',
					'createEagleviewReport',
					'createGafReports',
					'createHeritageOrders',
					'createHomeDepotOrders',
					'createHoverJobs',
					'createPoolcorpOrders',
					'createQxoOrders',
					'createSrsOrders',
					'createTimeEntries',
					'createVendorBills',
					'draftBidRequests',
					'draftCustomerInvoices',
					'draftCustomerOrders',
					'draftTimeEntries',
					'draftVendorBills',
					'draftVendorOrders',
					'exportDocuments',
					'exportJobs',
					'readAccountTaskGroups',
					'readAccountTasks',
					'readAccountToDoGroups',
					'readAccountToDos',
					'readBidRequests',
					'readCatalog',
					'readCatalogCosts',
					'readCatalogPrices',
					'readComments',
					'readCustomerInvoices',
					'readCustomerOrders',
					'readCustomers',
					'readDailyLogCustomFields',
					'readDailyLogs',
					'readFiles',
					'readJobBudgets',
					'readJobFinancialSummaries',
					'readJobPlans',
					'readJobs',
					'readJobSpecifications',
					'readJobTaskGroups',
					'readJobTasks',
					'readJobToDoGroups',
					'readJobToDos',
					'readLocations',
					'readOrganizationTaskGroups',
					'readOrganizationTasks',
					'readOrganizationToDoGroups',
					'readOrganizationToDos',
					'readTimeEntries',
					'readVendorBills',
					'readVendorOrders',
					'readVendors',
					'updateAccountTaskProgresses',
					'updateAccountTasks',
					'updateAccountToDoProgresses',
					'updateAccountToDos',
					'updateBidRequests',
					'updateCatalog',
					'updateCustomerInvoices',
					'updateCustomerOrders',
					'updateCustomers',
					'updateJobs',
					'updateJobTaskProgresses',
					'updateJobTasks',
					'updateJobToDoProgresses',
					'updateJobToDos',
					'updateLocations',
					'updateOrganizationTaskProgresses',
					'updateOrganizationTasks',
					'updateOrganizationToDoProgresses',
					'updateOrganizationToDos',
					'updateTimeEntries',
					'updateVendorBills',
					'updateVendorOrders',
					'updateVendors',
				]),
			)
			.optional(),
		visibleFolders: z.array(z.string()).max(1000).optional(),
		fields,
	}),
	'roles.delete': z.strictObject({ id: id }),
	'members.update': z.strictObject({
		defaultAccountTaskDataViewId: id.nullable().optional(),
		defaultAccountToDoDataViewId: id.nullable().optional(),
		defaultCostItemDataViewId: id.nullable().optional(),
		defaultCustomerDataViewId: id.nullable().optional(),
		defaultDocumentDataViewId: id.nullable().optional(),
		defaultEventDataViewId: id.nullable().optional(),
		defaultJobBudgetDataViewId: id.nullable().optional(),
		defaultJobDashboardId: id.nullable().optional(),
		defaultJobDataViewId: id.nullable().optional(),
		defaultJobTaskDataViewId: id.nullable().optional(),
		defaultJobToDoDataViewId: id.nullable().optional(),
		defaultLocationDataViewId: id.nullable().optional(),
		defaultOrganizationDashboardId: id.nullable().optional(),
		defaultOrganizationTaskDataViewId: id.nullable().optional(),
		defaultOrganizationToDoDataViewId: id.nullable().optional(),
		defaultPaymentDataViewId: id.nullable().optional(),
		defaultVendorDataViewId: id.nullable().optional(),
		gustoEmployeeId: z.string().nullable().optional(),
		id: id,
		isInternal: z.boolean().optional(),
		qbdIntegrationEmployeeId: z.string().nullable().optional(),
		qboEmployeeId: z.string().nullable().optional(),
		roleId: id.nullable().optional(),
		syncTimeEntriesSince: z.string().nullable().optional(),
		timeEntryTypes: z
			.array(z.strictObject({ name: z.string(), hourlyRate: z.number() }))
			.max(20)
			.optional(),
		useRoleNotificationSubscriptions: z.boolean().optional(),
		fields,
	}),
	'dashboards.create': z.strictObject({
		name: z.string().max(128),
		organizationId: id,
		tiles: z
			.array(
				z.strictObject({
					height: z.number().int().min(1).max(20),
					options: value,
					width: z.number().int().min(1).max(20),
					x: z.number().int(),
					y: z.number().int(),
				}),
			)
			.min(1)
			.max(12),
		type: z.enum(['organization']),
		visibleToRoleIds: z.array(id).max(20),
		fields,
	}),
	'dashboards.update': z.strictObject({
		id: id,
		name: z.string().max(128).optional(),
		tiles: z
			.array(
				z.strictObject({
					id: id.optional(),
					height: z.number().int().min(1).max(20),
					options: value,
					width: z.number().int().min(1).max(20),
					x: z.number().int(),
					y: z.number().int(),
				}),
			)
			.min(1)
			.max(12)
			.optional(),
		visibleToRoleIds: z.array(id).max(20).optional(),
		fields,
	}),
	'dashboards.delete': z.strictObject({ id: id }),
	'dataViews.create': z.strictObject({
		name: z.string().max(128),
		organizationId: id.nullable().optional(),
		type: z.enum([
			'costItem',
			'costGroup',
			'customer',
			'dailyLog',
			'document',
			'event',
			'formSubmission',
			'job',
			'jobBudget',
			'location',
			'membership',
			'organization',
			'payment',
			'task',
			'timeEntry',
			'user',
			'vendor',
			'visitor',
		]),
		options: map.optional(),
		positionAfterDataViewId: id.nullable().optional(),
		fields: z.array(map).min(1).max(100),
		userId: z.literal(null).nullable().optional(),
		returnFields: fields,
	}),
	'dataViews.update': z.strictObject({
		id: id,
		name: z.string().max(128).optional(),
		options: map.optional(),
		positionAfterDataViewId: id.nullable().optional(),
		fields: z.array(map).min(1).max(100).optional(),
		userId: z.literal(null).nullable().optional(),
		returnFields: fields,
	}),
	'dataViews.delete': z.strictObject({ id: id }),
	'webForms.createForCustomers': z.strictObject({
		assignedMembershipIds: z.array(id).max(10).optional(),
		fields: z
			.array(
				z.strictObject({
					description: z.string().nullable().optional(),
					id: z.string(),
					minValuesRequired: z.number().int().min(0).optional(),
					name: z.string(),
				}),
			)
			.min(1)
			.max(100)
			.describe(
				'At least one. Ask queries.read for webFormFields to see which ids there are',
			),
		name: z.string(),
		options: z.strictObject({ createJob: z.boolean() }).nullable().optional(),
		organizationId: id,
		successMessage: z.string().nullable().optional(),
		successUrl: z.string().nullable().optional(),
		type: z.literal('createCustomer'),
		returnFields: fields,
	}),
	'webForms.createForVendors': z.strictObject({
		assignedMembershipIds: z.array(id).max(10).optional(),
		fields: z
			.array(
				z.strictObject({
					description: z.string().nullable().optional(),
					id: z.string(),
					minValuesRequired: z.number().int().min(0).optional(),
					name: z.string(),
				}),
			)
			.min(1)
			.max(100)
			.describe(
				'At least one. Ask queries.read for webFormFields to see which ids there are',
			),
		name: z.string(),
		options: map.nullable().optional(),
		organizationId: id,
		successMessage: z.string().nullable().optional(),
		successUrl: z.string().nullable().optional(),
		type: z.literal('createVendor'),
		returnFields: fields,
	}),
	'webForms.update': z.strictObject({
		assignedMembershipIds: z.array(id).max(10).optional(),
		fields: z
			.array(
				z.strictObject({
					description: z.string().nullable().optional(),
					id: z.string(),
					minValuesRequired: z.number().int().min(0).optional(),
					name: z.string(),
				}),
			)
			.min(1)
			.max(100)
			.optional(),
		id: id,
		name: z.string().optional(),
		options: value.nullable().optional(),
		successMessage: z.string().nullable().optional(),
		successUrl: z.string().nullable().optional(),
		returnFields: fields,
	}),
	'webForms.delete': z.strictObject({ id: id }),
	'webhooks.create': z.strictObject({
		eventTypes: z
			.array(
				z.enum([
					'accountCreated',
					'accountDeleted',
					'accountUpdated',
					'commentCreated',
					'commentDeleted',
					'commentUpdated',
					'contactCreated',
					'contactDeleted',
					'contactUpdated',
					'dailyLogCreated',
					'dailyLogDeleted',
					'dailyLogUpdated',
					'documentCreated',
					'documentDeleted',
					'documentPaymentCreated',
					'documentPaymentDeleted',
					'documentPaymentUpdated',
					'documentRecipientCreated',
					'documentRecipientDeleted',
					'documentRecipientUpdated',
					'documentSent',
					'documentUpdated',
					'fileCreated',
					'fileUpdated',
					'fileDeleted',
					'formSubmissionCreated',
					'formSubmissionDeleted',
					'formSubmissionUpdated',
					'jobCreated',
					'jobDeleted',
					'jobUpdated',
					'locationCreated',
					'locationDeleted',
					'locationUpdated',
					'paymentCreated',
					'paymentDeleted',
					'paymentUpdated',
					'taskCreated',
					'taskDeleted',
					'taskUpdated',
					'timeEntryCreated',
					'timeEntryDeleted',
					'timeEntryUpdated',
				]),
			)
			.max(43)
			.optional(),
		organizationId: id,
		url: z.string(),
		fields,
	}),
	'webhooks.delete': z.strictObject({ id: id }),
	'workflows.create': z.strictObject({
		organizationId: id,
		actions: z.array(action),
		customTriggerFields: z.array(z.string()).nullable().optional(),
		description: z.string().nullable().optional(),
		isActive: z.boolean().optional(),
		name: z.string(),
		triggerInput: value.nullable().optional(),
		triggerTypeId: z.string(),
		fields,
	}),
	'workflows.update': z.strictObject({
		id: id,
		actions: z.array(action).optional(),
		customTriggerFields: z.array(z.string()).nullable().optional(),
		description: z.string().nullable().optional(),
		isActive: z.boolean().optional(),
		name: z.string().optional(),
		triggerInput: value.nullable().optional(),
		triggerTypeId: z.string().optional(),
		fields,
	}),
	'workflows.delete': z.strictObject({ id: id }),
	'workflowRuns.create': z.strictObject({
		startAt: z.string().nullable().optional(),
		workflowId: id,
		values: map.nullable().optional(),
		fields,
	}),
	'workflowRuns.rerun': z.strictObject({ id: id }),
	'workflowRuns.cancel': z.strictObject({ id: id }),
	'pdfs.create': z.union([
		z.strictObject({
			download: z.boolean().optional(),
			id: z.literal('budget'),
			options: z.strictObject({
				dataViewId: id,
				expandedKeys: z.array(z.string()).max(1000).nullable().optional(),
				jobId: id,
				searchQuery: z.string().nullable().optional(),
			}),
		}),
		z.strictObject({
			download: z.boolean().optional(),
			id: z.literal('dailyLogs'),
			options: z.strictObject({
				endDate: z.string().nullable().optional(),
				jobId: id.nullable().optional(),
				organizationId: id,
				startDate: z.string().nullable().optional(),
				userId: id.nullable().optional(),
				view: z.enum(['calendar']).nullable().optional(),
			}),
		}),
		z.strictObject({
			download: z.boolean().optional(),
			id: z.literal('document'),
			options: z.strictObject({ id: id }),
		}),
		z.strictObject({
			download: z.boolean().optional(),
			id: z.literal('formSubmission'),
			options: z.strictObject({ id: id }),
		}),
		z.strictObject({
			download: z.boolean().optional(),
			id: z.literal('selections'),
			options: z.strictObject({ jobId: id }),
		}),
		z.strictObject({
			download: z.boolean().optional(),
			id: z.literal('specifications'),
			options: z.strictObject({
				asQrCodes: z.boolean().nullable().optional(),
				dataViewOptionsB64: z.string(),
				jobId: id,
				searchQuery: z.string().nullable().optional(),
			}),
		}),
		z.strictObject({
			download: z.boolean().optional(),
			id: z.literal('tasks'),
			options: z.strictObject({
				dataViewId: id,
				organizationId: id,
				calendarDate: z.string().nullable().optional(),
				jobId: id.nullable().optional(),
				accountId: id.nullable().optional(),
				collapsedTaskIds: z.array(id).nullable().optional(),
				openJobIds: z.array(id).optional(),
				scale: z.string().nullable().optional(),
				searchQuery: z.string().nullable().optional(),
				showCriticalPath: z.boolean().optional(),
				showDetails: z.boolean().nullable().optional(),
				showNonWorkingDays: z.boolean().optional(),
				showBaselineDatesAndTimes: z.boolean().optional(),
				sortId: z.string().nullable().optional(),
				sortOrder: z
					.enum(['asc', 'asc nulls first', 'desc', 'desc nulls last'])
					.nullable()
					.optional(),
			}),
		}),
	]),
	'files.upload': z.strictObject({
		organizationId: id,
		targetId: id,
		targetType: z.enum([
			'dailyLog',
			'document',
			'task',
			'job',
			'location',
			'contact',
			'account',
			'organization',
		]),
		file: FileInputSchema,
		name: z.string().optional(),
		folder: z.string().optional(),
		description: z.string().optional(),
		fileTagIds: z.array(id).max(10).optional(),
	}),
	'files.download': z.strictObject({ id }),
	'queries.read': z.strictObject({ query: map }),
	'help.search': z.strictObject({ search: z.string().min(1) }),
	'help.get': z.strictObject({ id: z.string().min(1) }),
} as const;
export const jobtreadEndpointOutputSchemas = {
	'account.current': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		expiresAt: z.string().nullish(),
		user: z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			memberships: z.looseObject({
				nodes: z.array(
					z.looseObject({ id: z.string(), organization: link.nullish() }),
				),
			}),
		}),
	}),
	'accounts.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			createdAt: z.string().nullish(),
			archivedAt: z.string().nullish(),
			isTaxable: z.boolean().nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'comments.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			message: z.string().nullish(),
			createdAt: z.string().nullish(),
			isPinned: z.boolean().nullish(),
			targetType: z.string().nullish(),
			isVisibleToCustomerRoles: z.boolean().nullish(),
			isVisibleToVendorRoles: z.boolean().nullish(),
			job: link.nullish(),
			account: link.nullish(),
			task: link.nullish(),
			document: link.nullish(),
			organization: link.nullish(),
			dailyLog: link.nullish(),
		})
		.nullable(),
	'contacts.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			createdAt: z.string().nullish(),
			account: link.nullish(),
		})
		.nullable(),
	'costCodes.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			fullName: z.string().nullish(),
			number: z.string().nullish(),
			createdAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'costGroups.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			quantity: number.nullish(),
			position: z.string().nullish(),
			job: link.nullish(),
			document: link.nullish(),
			unit: link.nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'costItems.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			isTaxable: z.boolean().nullish(),
			price: number.nullish(),
			priceWithTax: number.nullish(),
			quantity: number.nullish(),
			unitPrice: number.nullish(),
			jobArea: z.string().nullish(),
			position: z.string().nullish(),
			job: link.nullish(),
			document: link.nullish(),
			costCode: link.nullish(),
			costType: link.nullish(),
			unit: link.nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'costTypes.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
			isTaxable: z.boolean().nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'customFields.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			createdAt: z.string().nullish(),
			targetType: z.string().nullish(),
			position: z.string().nullish(),
			options: z.array(z.string()).nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'dailyLogs.get': z
		.looseObject({
			id: z.string(),
			notes: z.string().nullish(),
			createdAt: z.string().nullish(),
			date: z.string().nullish(),
			job: link.nullish(),
			user: link.nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'dashboards.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			createdAt: z.string().nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'dataViews.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			createdAt: z.string().nullish(),
			position: z.string().nullish(),
			user: link.nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'documents.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			fullName: z.string().nullish(),
			subject: z.string().nullish(),
			number: number.nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			closedAt: z.string().nullish(),
			issueDate: z.string().nullish(),
			dueDate: z.string().nullish(),
			balance: number.nullish(),
			amountPaid: number.nullish(),
			price: number.nullish(),
			priceWithTax: number.nullish(),
			jobArea: z.string().nullish(),
			requireSignature: z.boolean().nullish(),
			signedAt: z.string().nullish(),
			externalId: z.string().nullish(),
			job: link.nullish(),
			account: link.nullish(),
			task: link.nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'documentPayments.get': z
		.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			amount: number.nullish(),
			document: link.nullish(),
		})
		.nullable(),
	'documentRecipients.get': z
		.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			requireSignature: z.boolean().nullish(),
			signedAt: z.string().nullish(),
			document: link.nullish(),
			user: link.nullish(),
		})
		.nullable(),
	'documentTemplates.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			requireSignature: z.boolean().nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'events.get': z
		.looseObject({
			id: z.string(),
			type: z.string().nullish(),
			createdAt: z.string().nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'files.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			folder: z.string().nullish(),
			size: number.nullish(),
			job: link.nullish(),
			account: link.nullish(),
			task: link.nullish(),
			document: link.nullish(),
			location: link.nullish(),
			contact: link.nullish(),
			organization: link.nullish(),
			dailyLog: link.nullish(),
		})
		.nullable(),
	'fileTags.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			color: z.string().nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'forms.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
			targetType: z.string().nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'formSubmissions.get': z
		.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			isSubmitted: z.boolean().nullish(),
			job: link.nullish(),
			account: link.nullish(),
			user: link.nullish(),
			organization: link.nullish(),
			form: link.nullish(),
		})
		.nullable(),
	'jobs.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			number: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			closedOn: z.string().nullish(),
			scheduleIsPublished: z.boolean().nullish(),
			priceType: z.string().nullish(),
			location: link.nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'locations.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			address: z.string().nullish(),
			formattedAddress: z.string().nullish(),
			city: z.string().nullish(),
			state: z.string().nullish(),
			postalCode: z.string().nullish(),
			createdAt: z.string().nullish(),
			account: link.nullish(),
			contact: link.nullish(),
		})
		.nullable(),
	'members.get': z
		.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			account: link.nullish(),
			user: link.nullish(),
			role: link.nullish(),
			contact: link.nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'organizations.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			address: z.string().nullish(),
			formattedAddress: z.string().nullish(),
			city: z.string().nullish(),
			state: z.string().nullish(),
			postalCode: z.string().nullish(),
			createdAt: z.string().nullish(),
		})
		.nullable(),
	'payments.get': z
		.looseObject({
			id: z.string(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			paidAt: z.string().nullish(),
			amount: number.nullish(),
			externalId: z.string().nullish(),
			account: link.nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'plans.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			page: number.nullish(),
			position: z.string().nullish(),
			job: link.nullish(),
		})
		.nullable(),
	'roles.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			createdAt: z.string().nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'tasks.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
			progress: number.nullish(),
			isToDo: z.boolean().nullish(),
			isGroup: z.boolean().nullish(),
			targetType: z.string().nullish(),
			position: z.string().nullish(),
			job: link.nullish(),
			account: link.nullish(),
			location: link.nullish(),
			organization: link.nullish(),
			taskType: link.nullish(),
		})
		.nullable(),
	'taskAssignments.get': z
		.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			task: link.nullish(),
			membership: link.nullish(),
		})
		.nullable(),
	'taskTemplates.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			isToDo: z.boolean().nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'taskTypes.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			color: z.string().nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'timeEntries.get': z
		.looseObject({
			id: z.string(),
			type: z.string().nullish(),
			notes: z.string().nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.string().nullish(),
			endedAt: z.string().nullish(),
			isApproved: z.boolean().nullish(),
			minutes: number.nullish(),
			job: link.nullish(),
			user: link.nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'units.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'users.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			emailAddress: z.string().nullish(),
			phoneNumber: z.string().nullish(),
			createdAt: z.string().nullish(),
		})
		.nullable(),
	'webForms.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			createdAt: z.string().nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'webhooks.get': z
		.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			eventTypes: z.array(z.string()).nullish(),
			error: z.string().nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'workflows.get': z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			emailAddress: z.string().nullish(),
			createdAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
			organization: link.nullish(),
		})
		.nullable(),
	'workflowRuns.get': z
		.looseObject({
			id: z.string(),
			status: z.string().nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.string().nullish(),
			organization: link.nullish(),
			workflow: link.nullish(),
		})
		.nullable(),
	'accounts.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			createdAt: z.string().nullish(),
			archivedAt: z.string().nullish(),
			isTaxable: z.boolean().nullish(),
			organization: link.nullish(),
		}),
	),
	'comments.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			message: z.string().nullish(),
			createdAt: z.string().nullish(),
			isPinned: z.boolean().nullish(),
			targetType: z.string().nullish(),
			isVisibleToCustomerRoles: z.boolean().nullish(),
			isVisibleToVendorRoles: z.boolean().nullish(),
			job: link.nullish(),
			account: link.nullish(),
			task: link.nullish(),
			document: link.nullish(),
			organization: link.nullish(),
			dailyLog: link.nullish(),
		}),
	),
	'contacts.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			createdAt: z.string().nullish(),
			account: link.nullish(),
		}),
	),
	'costCodes.listMappings': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			costCode: link.nullish(),
			organization: link.nullish(),
		}),
	),
	'costCodes.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			fullName: z.string().nullish(),
			number: z.string().nullish(),
			createdAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
			organization: link.nullish(),
		}),
	),
	'costGroups.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			quantity: number.nullish(),
			position: z.string().nullish(),
			job: link.nullish(),
			document: link.nullish(),
			unit: link.nullish(),
			organization: link.nullish(),
		}),
	),
	'costItems.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			isTaxable: z.boolean().nullish(),
			price: number.nullish(),
			priceWithTax: number.nullish(),
			quantity: number.nullish(),
			unitPrice: number.nullish(),
			jobArea: z.string().nullish(),
			position: z.string().nullish(),
			job: link.nullish(),
			document: link.nullish(),
			costCode: link.nullish(),
			costType: link.nullish(),
			unit: link.nullish(),
			organization: link.nullish(),
		}),
	),
	'costTypes.listMappings': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			costType: link.nullish(),
			organization: link.nullish(),
		}),
	),
	'costTypes.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
			isTaxable: z.boolean().nullish(),
			organization: link.nullish(),
		}),
	),
	'customFields.listMappings': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			targetType: z.string().nullish(),
			customField: link.nullish(),
			organization: link.nullish(),
		}),
	),
	'customFields.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			createdAt: z.string().nullish(),
			targetType: z.string().nullish(),
			position: z.string().nullish(),
			options: z.array(z.string()).nullish(),
			organization: link.nullish(),
		}),
	),
	'dailyLogs.list': paged(
		z.looseObject({
			id: z.string(),
			notes: z.string().nullish(),
			createdAt: z.string().nullish(),
			date: z.string().nullish(),
			job: link.nullish(),
			user: link.nullish(),
			organization: link.nullish(),
		}),
	),
	'dashboards.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			createdAt: z.string().nullish(),
			organization: link.nullish(),
		}),
	),
	'dataViews.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			createdAt: z.string().nullish(),
			position: z.string().nullish(),
			user: link.nullish(),
			organization: link.nullish(),
		}),
	),
	'documentPayments.list': paged(
		z.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			amount: number.nullish(),
			document: link.nullish(),
		}),
	),
	'documentTemplates.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			requireSignature: z.boolean().nullish(),
			organization: link.nullish(),
		}),
	),
	'documents.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			fullName: z.string().nullish(),
			subject: z.string().nullish(),
			number: number.nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			closedAt: z.string().nullish(),
			issueDate: z.string().nullish(),
			dueDate: z.string().nullish(),
			balance: number.nullish(),
			amountPaid: number.nullish(),
			price: number.nullish(),
			priceWithTax: number.nullish(),
			jobArea: z.string().nullish(),
			requireSignature: z.boolean().nullish(),
			signedAt: z.string().nullish(),
			externalId: z.string().nullish(),
			job: link.nullish(),
			account: link.nullish(),
			task: link.nullish(),
			organization: link.nullish(),
		}),
	),
	'events.list': paged(
		z.looseObject({
			id: z.string(),
			type: z.string().nullish(),
			createdAt: z.string().nullish(),
			organization: link.nullish(),
		}),
	),
	'fileTags.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			color: z.string().nullish(),
			organization: link.nullish(),
		}),
	),
	'formSubmissions.list': paged(
		z.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			isSubmitted: z.boolean().nullish(),
			job: link.nullish(),
			account: link.nullish(),
			user: link.nullish(),
			organization: link.nullish(),
			form: link.nullish(),
		}),
	),
	'forms.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
			targetType: z.string().nullish(),
			organization: link.nullish(),
		}),
	),
	'jobs.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			number: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			closedOn: z.string().nullish(),
			scheduleIsPublished: z.boolean().nullish(),
			priceType: z.string().nullish(),
			location: link.nullish(),
			organization: link.nullish(),
		}),
	),
	'locations.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			address: z.string().nullish(),
			formattedAddress: z.string().nullish(),
			city: z.string().nullish(),
			state: z.string().nullish(),
			postalCode: z.string().nullish(),
			createdAt: z.string().nullish(),
			account: link.nullish(),
			contact: link.nullish(),
		}),
	),
	'members.list': paged(
		z.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			account: link.nullish(),
			user: link.nullish(),
			role: link.nullish(),
			contact: link.nullish(),
			organization: link.nullish(),
		}),
	),
	'payments.list': paged(
		z.looseObject({
			id: z.string(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			paidAt: z.string().nullish(),
			amount: number.nullish(),
			externalId: z.string().nullish(),
			account: link.nullish(),
			organization: link.nullish(),
		}),
	),
	'roles.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			createdAt: z.string().nullish(),
			organization: link.nullish(),
		}),
	),
	'taskTemplates.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			isToDo: z.boolean().nullish(),
			organization: link.nullish(),
		}),
	),
	'taskTypes.listMappings': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			organization: link.nullish(),
			taskType: link.nullish(),
		}),
	),
	'taskTypes.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			color: z.string().nullish(),
			organization: link.nullish(),
		}),
	),
	'tasks.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
			progress: number.nullish(),
			isToDo: z.boolean().nullish(),
			isGroup: z.boolean().nullish(),
			targetType: z.string().nullish(),
			position: z.string().nullish(),
			job: link.nullish(),
			account: link.nullish(),
			location: link.nullish(),
			organization: link.nullish(),
			taskType: link.nullish(),
		}),
	),
	'timeEntries.list': paged(
		z.looseObject({
			id: z.string(),
			type: z.string().nullish(),
			notes: z.string().nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.string().nullish(),
			endedAt: z.string().nullish(),
			isApproved: z.boolean().nullish(),
			minutes: number.nullish(),
			job: link.nullish(),
			user: link.nullish(),
			organization: link.nullish(),
		}),
	),
	'units.listMappings': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			unit: link.nullish(),
			organization: link.nullish(),
		}),
	),
	'units.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
			organization: link.nullish(),
		}),
	),
	'webForms.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			createdAt: z.string().nullish(),
			organization: link.nullish(),
		}),
	),
	'webhooks.list': paged(
		z.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			eventTypes: z.array(z.string()).nullish(),
			error: z.string().nullish(),
			organization: link.nullish(),
		}),
	),
	'workflowRuns.list': paged(
		z.looseObject({
			id: z.string(),
			status: z.string().nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.string().nullish(),
			organization: link.nullish(),
			workflow: link.nullish(),
		}),
	),
	'workflows.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			emailAddress: z.string().nullish(),
			createdAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
			organization: link.nullish(),
		}),
	),
	'access.list': paged(
		z.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			job: link.nullish(),
			account: link.nullish(),
			document: link.nullish(),
			role: link.nullish(),
			location: link.nullish(),
			dailyLog: link.nullish(),
			membership: link.nullish(),
			fileTag: link.nullish(),
		}),
	),
	'customFields.listValues': paged(
		z.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			job: link.nullish(),
			account: link.nullish(),
			location: link.nullish(),
			contact: link.nullish(),
			customField: link.nullish(),
			booleanValue: z.boolean().nullish(),
			dateValue: z.string().nullish(),
			datetimeValue: z.string().nullish(),
			numberValue: number.nullish(),
			timeValue: z.string().nullish(),
			value: value.nullish(),
		}),
	),
	'plans.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			page: number.nullish(),
			position: z.string().nullish(),
			job: link.nullish(),
		}),
	),
	'selections.list': paged(
		z.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			requireSignature: z.boolean().nullish(),
			job: link.nullish(),
			membership: link.nullish(),
		}),
	),
	'documentRecipients.list': paged(
		z.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			requireSignature: z.boolean().nullish(),
			signedAt: z.string().nullish(),
			document: link.nullish(),
			user: link.nullish(),
		}),
	),
	'planTasks.list': paged(
		z.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			x: number.nullish(),
			y: number.nullish(),
			task: link.nullish(),
			plan: link.nullish(),
		}),
	),
	'taskAssignments.list': paged(
		z.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			task: link.nullish(),
			membership: link.nullish(),
		}),
	),
	'userCertifications.list': paged(
		z.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			user: link.nullish(),
		}),
	),
	'formFields.list': paged(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			isActive: z.boolean().nullish(),
			position: z.string().nullish(),
			form: link.nullish(),
		}),
	),
	'formReviewerAssignments.list': paged(
		z.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			role: link.nullish(),
			form: link.nullish(),
		}),
	),
	'formSubmitterAssignments.list': paged(
		z.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			role: link.nullish(),
			form: link.nullish(),
		}),
	),
	'accounts.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		archivedAt: z.string().nullish(),
		isTaxable: z.boolean().nullish(),
		organization: link.nullish(),
	}),
	'accounts.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		archivedAt: z.string().nullish(),
		isTaxable: z.boolean().nullish(),
		organization: link.nullish(),
	}),
	'accounts.delete': z.looseObject({ done: z.literal(true) }),
	'accounts.createAndNotify': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		archivedAt: z.string().nullish(),
		isTaxable: z.boolean().nullish(),
		organization: link.nullish(),
	}),
	'contacts.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		title: z.string().nullish(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
		createdAt: z.string().nullish(),
		account: link.nullish(),
	}),
	'contacts.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		title: z.string().nullish(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
		createdAt: z.string().nullish(),
		account: link.nullish(),
	}),
	'contacts.delete': z.looseObject({ done: z.literal(true) }),
	'locations.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		address: z.string().nullish(),
		formattedAddress: z.string().nullish(),
		city: z.string().nullish(),
		state: z.string().nullish(),
		postalCode: z.string().nullish(),
		createdAt: z.string().nullish(),
		account: link.nullish(),
		contact: link.nullish(),
	}),
	'locations.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		address: z.string().nullish(),
		formattedAddress: z.string().nullish(),
		city: z.string().nullish(),
		state: z.string().nullish(),
		postalCode: z.string().nullish(),
		createdAt: z.string().nullish(),
		account: link.nullish(),
		contact: link.nullish(),
	}),
	'locations.delete': z.looseObject({ done: z.literal(true) }),
	'jobs.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		number: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		closedOn: z.string().nullish(),
		scheduleIsPublished: z.boolean().nullish(),
		priceType: z.string().nullish(),
		location: link.nullish(),
		organization: link.nullish(),
	}),
	'jobs.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		number: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		closedOn: z.string().nullish(),
		scheduleIsPublished: z.boolean().nullish(),
		priceType: z.string().nullish(),
		location: link.nullish(),
		organization: link.nullish(),
	}),
	'jobs.delete': z.looseObject({ done: z.literal(true) }),
	'jobs.replaceBudget': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		number: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		closedOn: z.string().nullish(),
		scheduleIsPublished: z.boolean().nullish(),
		priceType: z.string().nullish(),
		location: link.nullish(),
		organization: link.nullish(),
	}),
	'jobs.setSchedulePublished': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		number: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		closedOn: z.string().nullish(),
		scheduleIsPublished: z.boolean().nullish(),
		priceType: z.string().nullish(),
		location: link.nullish(),
		organization: link.nullish(),
	}),
	'jobs.renameArea': z.looseObject({ done: z.literal(true) }),
	'jobs.deleteArea': z.looseObject({ done: z.literal(true) }),
	'jobs.renameFolder': z.looseObject({ done: z.literal(true) }),
	'jobs.updateContactVisibility': z.looseObject({ done: z.literal(true) }),
	'tasks.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		startTime: z.string().nullish(),
		endTime: z.string().nullish(),
		progress: number.nullish(),
		isToDo: z.boolean().nullish(),
		isGroup: z.boolean().nullish(),
		targetType: z.string().nullish(),
		position: z.string().nullish(),
		job: link.nullish(),
		account: link.nullish(),
		location: link.nullish(),
		organization: link.nullish(),
		taskType: link.nullish(),
	}),
	'tasks.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		startTime: z.string().nullish(),
		endTime: z.string().nullish(),
		progress: number.nullish(),
		isToDo: z.boolean().nullish(),
		isGroup: z.boolean().nullish(),
		targetType: z.string().nullish(),
		position: z.string().nullish(),
		job: link.nullish(),
		account: link.nullish(),
		location: link.nullish(),
		organization: link.nullish(),
		taskType: link.nullish(),
	}),
	'tasks.delete': z.looseObject({ done: z.literal(true) }),
	'tasks.createAndNotify': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		startTime: z.string().nullish(),
		endTime: z.string().nullish(),
		progress: number.nullish(),
		isToDo: z.boolean().nullish(),
		isGroup: z.boolean().nullish(),
		targetType: z.string().nullish(),
		position: z.string().nullish(),
		job: link.nullish(),
		account: link.nullish(),
		location: link.nullish(),
		organization: link.nullish(),
		taskType: link.nullish(),
	}),
	'tasks.updateAndNotify': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		startTime: z.string().nullish(),
		endTime: z.string().nullish(),
		progress: number.nullish(),
		isToDo: z.boolean().nullish(),
		isGroup: z.boolean().nullish(),
		targetType: z.string().nullish(),
		position: z.string().nullish(),
		job: link.nullish(),
		account: link.nullish(),
		location: link.nullish(),
		organization: link.nullish(),
		taskType: link.nullish(),
	}),
	'tasks.replaceSubtasks': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		startTime: z.string().nullish(),
		endTime: z.string().nullish(),
		progress: number.nullish(),
		isToDo: z.boolean().nullish(),
		isGroup: z.boolean().nullish(),
		targetType: z.string().nullish(),
		position: z.string().nullish(),
		job: link.nullish(),
		account: link.nullish(),
		location: link.nullish(),
		organization: link.nullish(),
		taskType: link.nullish(),
	}),
	'tasks.createFromBudget': z.looseObject({ done: z.literal(true) }),
	'tasks.notifyAssignees': z.looseObject({ done: z.literal(true) }),
	'taskAssignments.update': z.looseObject({
		id: z.string(),
		createdAt: z.string().nullish(),
		task: link.nullish(),
		membership: link.nullish(),
	}),
	'taskTemplates.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		createdAt: z.string().nullish(),
		isToDo: z.boolean().nullish(),
		organization: link.nullish(),
	}),
	'taskTemplates.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		createdAt: z.string().nullish(),
		isToDo: z.boolean().nullish(),
		organization: link.nullish(),
	}),
	'taskTemplates.delete': z.looseObject({ done: z.literal(true) }),
	'taskTemplates.copyToTarget': z.looseObject({ done: z.literal(true) }),
	'taskTemplates.copyToTargetAndNotify': z.looseObject({
		done: z.literal(true),
	}),
	'taskTypes.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		createdAt: z.string().nullish(),
		color: z.string().nullish(),
		organization: link.nullish(),
	}),
	'taskTypes.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		createdAt: z.string().nullish(),
		color: z.string().nullish(),
		organization: link.nullish(),
	}),
	'taskTypes.delete': z.looseObject({ done: z.literal(true) }),
	'costCodes.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		fullName: z.string().nullish(),
		number: z.string().nullish(),
		createdAt: z.string().nullish(),
		isActive: z.boolean().nullish(),
		organization: link.nullish(),
	}),
	'costCodes.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		fullName: z.string().nullish(),
		number: z.string().nullish(),
		createdAt: z.string().nullish(),
		isActive: z.boolean().nullish(),
		organization: link.nullish(),
	}),
	'costCodes.delete': z.looseObject({ done: z.literal(true) }),
	'costTypes.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		createdAt: z.string().nullish(),
		isActive: z.boolean().nullish(),
		isTaxable: z.boolean().nullish(),
		organization: link.nullish(),
	}),
	'costTypes.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		createdAt: z.string().nullish(),
		isActive: z.boolean().nullish(),
		isTaxable: z.boolean().nullish(),
		organization: link.nullish(),
	}),
	'costTypes.delete': z.looseObject({ done: z.literal(true) }),
	'units.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		createdAt: z.string().nullish(),
		isActive: z.boolean().nullish(),
		organization: link.nullish(),
	}),
	'units.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		createdAt: z.string().nullish(),
		isActive: z.boolean().nullish(),
		organization: link.nullish(),
	}),
	'units.delete': z.looseObject({ done: z.literal(true) }),
	'customFields.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		targetType: z.string().nullish(),
		position: z.string().nullish(),
		options: z.array(z.string()).nullish(),
		organization: link.nullish(),
	}),
	'customFields.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		targetType: z.string().nullish(),
		position: z.string().nullish(),
		options: z.array(z.string()).nullish(),
		organization: link.nullish(),
	}),
	'customFields.delete': z.looseObject({ done: z.literal(true) }),
	'costCodes.addMapping': z.looseObject({ done: z.literal(true) }),
	'costCodes.removeMapping': z.looseObject({ done: z.literal(true) }),
	'costTypes.addMapping': z.looseObject({ done: z.literal(true) }),
	'costTypes.removeMapping': z.looseObject({ done: z.literal(true) }),
	'taskTypes.addMapping': z.looseObject({ done: z.literal(true) }),
	'taskTypes.removeMapping': z.looseObject({ done: z.literal(true) }),
	'units.addMapping': z.looseObject({ done: z.literal(true) }),
	'units.removeMapping': z.looseObject({ done: z.literal(true) }),
	'customFields.addMapping': z.looseObject({ done: z.literal(true) }),
	'customFields.removeMapping': z.looseObject({ done: z.literal(true) }),
	'costItems.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		isTaxable: z.boolean().nullish(),
		price: number.nullish(),
		priceWithTax: number.nullish(),
		quantity: number.nullish(),
		unitPrice: number.nullish(),
		jobArea: z.string().nullish(),
		position: z.string().nullish(),
		job: link.nullish(),
		document: link.nullish(),
		costCode: link.nullish(),
		costType: link.nullish(),
		unit: link.nullish(),
		organization: link.nullish(),
	}),
	'costItems.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		isTaxable: z.boolean().nullish(),
		price: number.nullish(),
		priceWithTax: number.nullish(),
		quantity: number.nullish(),
		unitPrice: number.nullish(),
		jobArea: z.string().nullish(),
		position: z.string().nullish(),
		job: link.nullish(),
		document: link.nullish(),
		costCode: link.nullish(),
		costType: link.nullish(),
		unit: link.nullish(),
		organization: link.nullish(),
	}),
	'costItems.delete': z.looseObject({ done: z.literal(true) }),
	'costGroups.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		quantity: number.nullish(),
		position: z.string().nullish(),
		job: link.nullish(),
		document: link.nullish(),
		unit: link.nullish(),
		organization: link.nullish(),
	}),
	'costGroups.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		quantity: number.nullish(),
		position: z.string().nullish(),
		job: link.nullish(),
		document: link.nullish(),
		unit: link.nullish(),
		organization: link.nullish(),
	}),
	'costGroups.delete': z.looseObject({ done: z.literal(true) }),
	'costGroups.replaceItems': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		quantity: number.nullish(),
		position: z.string().nullish(),
		job: link.nullish(),
		document: link.nullish(),
		unit: link.nullish(),
		organization: link.nullish(),
	}),
	'documents.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		fullName: z.string().nullish(),
		subject: z.string().nullish(),
		number: number.nullish(),
		type: z.string().nullish(),
		status: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		closedAt: z.string().nullish(),
		issueDate: z.string().nullish(),
		dueDate: z.string().nullish(),
		balance: number.nullish(),
		amountPaid: number.nullish(),
		price: number.nullish(),
		priceWithTax: number.nullish(),
		jobArea: z.string().nullish(),
		requireSignature: z.boolean().nullish(),
		signedAt: z.string().nullish(),
		externalId: z.string().nullish(),
		job: link.nullish(),
		account: link.nullish(),
		task: link.nullish(),
		organization: link.nullish(),
	}),
	'documents.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		fullName: z.string().nullish(),
		subject: z.string().nullish(),
		number: number.nullish(),
		type: z.string().nullish(),
		status: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		closedAt: z.string().nullish(),
		issueDate: z.string().nullish(),
		dueDate: z.string().nullish(),
		balance: number.nullish(),
		amountPaid: number.nullish(),
		price: number.nullish(),
		priceWithTax: number.nullish(),
		jobArea: z.string().nullish(),
		requireSignature: z.boolean().nullish(),
		signedAt: z.string().nullish(),
		externalId: z.string().nullish(),
		job: link.nullish(),
		account: link.nullish(),
		task: link.nullish(),
		organization: link.nullish(),
	}),
	'documents.delete': z.looseObject({ done: z.literal(true) }),
	'documents.send': z.looseObject({ done: z.literal(true) }),
	'documents.addReference': z.looseObject({ done: z.literal(true) }),
	'documents.removeReference': z.looseObject({ done: z.literal(true) }),
	'documentRecipients.create': z.looseObject({
		id: z.string(),
		createdAt: z.string().nullish(),
		requireSignature: z.boolean().nullish(),
		signedAt: z.string().nullish(),
		document: link.nullish(),
		user: link.nullish(),
	}),
	'documentRecipients.update': z.looseObject({
		id: z.string(),
		createdAt: z.string().nullish(),
		requireSignature: z.boolean().nullish(),
		signedAt: z.string().nullish(),
		document: link.nullish(),
		user: link.nullish(),
	}),
	'documentRecipients.delete': z.looseObject({ done: z.literal(true) }),
	'documentTemplates.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		requireSignature: z.boolean().nullish(),
		organization: link.nullish(),
	}),
	'documentTemplates.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		requireSignature: z.boolean().nullish(),
		organization: link.nullish(),
	}),
	'documentTemplates.delete': z.looseObject({ done: z.literal(true) }),
	'payments.create': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		paidAt: z.string().nullish(),
		amount: number.nullish(),
		externalId: z.string().nullish(),
		account: link.nullish(),
		organization: link.nullish(),
	}),
	'payments.update': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		paidAt: z.string().nullish(),
		amount: number.nullish(),
		externalId: z.string().nullish(),
		account: link.nullish(),
		organization: link.nullish(),
	}),
	'payments.delete': z.looseObject({ done: z.literal(true) }),
	'documentPayments.create': z.looseObject({
		id: z.string(),
		createdAt: z.string().nullish(),
		amount: number.nullish(),
		document: link.nullish(),
	}),
	'documentPayments.update': z.looseObject({
		id: z.string(),
		createdAt: z.string().nullish(),
		amount: number.nullish(),
		document: link.nullish(),
	}),
	'documentPayments.delete': z.looseObject({ done: z.literal(true) }),
	'payments.closeNegativePayable': z.looseObject({ done: z.literal(true) }),
	'timeEntries.create': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		notes: z.string().nullish(),
		createdAt: z.string().nullish(),
		startedAt: z.string().nullish(),
		endedAt: z.string().nullish(),
		isApproved: z.boolean().nullish(),
		minutes: number.nullish(),
		job: link.nullish(),
		user: link.nullish(),
		organization: link.nullish(),
	}),
	'timeEntries.update': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		notes: z.string().nullish(),
		createdAt: z.string().nullish(),
		startedAt: z.string().nullish(),
		endedAt: z.string().nullish(),
		isApproved: z.boolean().nullish(),
		minutes: number.nullish(),
		job: link.nullish(),
		user: link.nullish(),
		organization: link.nullish(),
	}),
	'timeEntries.delete': z.looseObject({ done: z.literal(true) }),
	'dailyLogs.create': z.looseObject({
		id: z.string(),
		notes: z.string().nullish(),
		createdAt: z.string().nullish(),
		date: z.string().nullish(),
		job: link.nullish(),
		user: link.nullish(),
		organization: link.nullish(),
	}),
	'dailyLogs.update': z.looseObject({
		id: z.string(),
		notes: z.string().nullish(),
		createdAt: z.string().nullish(),
		date: z.string().nullish(),
		job: link.nullish(),
		user: link.nullish(),
		organization: link.nullish(),
	}),
	'dailyLogs.delete': z.looseObject({ done: z.literal(true) }),
	'dailyLogs.createAndNotify': z.looseObject({
		id: z.string(),
		notes: z.string().nullish(),
		createdAt: z.string().nullish(),
		date: z.string().nullish(),
		job: link.nullish(),
		user: link.nullish(),
		organization: link.nullish(),
	}),
	'comments.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		message: z.string().nullish(),
		createdAt: z.string().nullish(),
		isPinned: z.boolean().nullish(),
		targetType: z.string().nullish(),
		isVisibleToCustomerRoles: z.boolean().nullish(),
		isVisibleToVendorRoles: z.boolean().nullish(),
		job: link.nullish(),
		account: link.nullish(),
		task: link.nullish(),
		document: link.nullish(),
		organization: link.nullish(),
		dailyLog: link.nullish(),
	}),
	'comments.createInternal': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		message: z.string().nullish(),
		createdAt: z.string().nullish(),
		isPinned: z.boolean().nullish(),
		targetType: z.string().nullish(),
		isVisibleToCustomerRoles: z.boolean().nullish(),
		isVisibleToVendorRoles: z.boolean().nullish(),
		job: link.nullish(),
		account: link.nullish(),
		task: link.nullish(),
		document: link.nullish(),
		organization: link.nullish(),
		dailyLog: link.nullish(),
	}),
	'comments.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		message: z.string().nullish(),
		createdAt: z.string().nullish(),
		isPinned: z.boolean().nullish(),
		targetType: z.string().nullish(),
		isVisibleToCustomerRoles: z.boolean().nullish(),
		isVisibleToVendorRoles: z.boolean().nullish(),
		job: link.nullish(),
		account: link.nullish(),
		task: link.nullish(),
		document: link.nullish(),
		organization: link.nullish(),
		dailyLog: link.nullish(),
	}),
	'comments.delete': z.looseObject({ done: z.literal(true) }),
	'comments.markUnread': z.looseObject({ done: z.literal(true) }),
	'files.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		folder: z.string().nullish(),
		size: number.nullish(),
		job: link.nullish(),
		account: link.nullish(),
		task: link.nullish(),
		document: link.nullish(),
		location: link.nullish(),
		contact: link.nullish(),
		organization: link.nullish(),
		dailyLog: link.nullish(),
	}),
	'files.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		folder: z.string().nullish(),
		size: number.nullish(),
		job: link.nullish(),
		account: link.nullish(),
		task: link.nullish(),
		document: link.nullish(),
		location: link.nullish(),
		contact: link.nullish(),
		organization: link.nullish(),
		dailyLog: link.nullish(),
	}),
	'files.delete': z.looseObject({ done: z.literal(true) }),
	'fileTags.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		color: z.string().nullish(),
		organization: link.nullish(),
	}),
	'fileTags.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		color: z.string().nullish(),
		organization: link.nullish(),
	}),
	'fileTags.delete': z.looseObject({ done: z.literal(true) }),
	'plans.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		createdAt: z.string().nullish(),
		page: number.nullish(),
		position: z.string().nullish(),
		job: link.nullish(),
	}),
	'plans.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		createdAt: z.string().nullish(),
		page: number.nullish(),
		position: z.string().nullish(),
		job: link.nullish(),
	}),
	'plans.delete': z.looseObject({ done: z.literal(true) }),
	'planTasks.create': z.looseObject({
		id: z.string(),
		createdAt: z.string().nullish(),
		x: number.nullish(),
		y: number.nullish(),
		task: link.nullish(),
		plan: link.nullish(),
	}),
	'planTasks.update': z.looseObject({ done: z.literal(true) }),
	'planTasks.delete': z.looseObject({ done: z.literal(true) }),
	'forms.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		isActive: z.boolean().nullish(),
		targetType: z.string().nullish(),
		organization: link.nullish(),
	}),
	'forms.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		isActive: z.boolean().nullish(),
		targetType: z.string().nullish(),
		organization: link.nullish(),
	}),
	'forms.delete': z.looseObject({ done: z.literal(true) }),
	'forms.setRoles': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		isActive: z.boolean().nullish(),
		targetType: z.string().nullish(),
		organization: link.nullish(),
	}),
	'formSubmissions.create': z.looseObject({
		id: z.string(),
		createdAt: z.string().nullish(),
		isSubmitted: z.boolean().nullish(),
		job: link.nullish(),
		account: link.nullish(),
		user: link.nullish(),
		organization: link.nullish(),
		form: link.nullish(),
	}),
	'formSubmissions.request': z.looseObject({
		id: z.string(),
		createdAt: z.string().nullish(),
		isSubmitted: z.boolean().nullish(),
		job: link.nullish(),
		account: link.nullish(),
		user: link.nullish(),
		organization: link.nullish(),
		form: link.nullish(),
	}),
	'formSubmissions.update': z.looseObject({
		id: z.string(),
		createdAt: z.string().nullish(),
		isSubmitted: z.boolean().nullish(),
		job: link.nullish(),
		account: link.nullish(),
		user: link.nullish(),
		organization: link.nullish(),
		form: link.nullish(),
	}),
	'formSubmissions.delete': z.looseObject({ done: z.literal(true) }),
	'selections.create': z.looseObject({ done: z.literal(true) }),
	'selections.update': z.looseObject({ done: z.literal(true) }),
	'selections.delete': z.looseObject({ done: z.literal(true) }),
	'access.create': z.looseObject({
		id: z.string(),
		createdAt: z.string().nullish(),
		job: link.nullish(),
		account: link.nullish(),
		document: link.nullish(),
		role: link.nullish(),
		location: link.nullish(),
		dailyLog: link.nullish(),
		membership: link.nullish(),
		fileTag: link.nullish(),
	}),
	'access.delete': z.looseObject({ done: z.literal(true) }),
	'access.sendNotification': z.looseObject({ done: z.literal(true) }),
	'roles.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		organization: link.nullish(),
	}),
	'roles.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		organization: link.nullish(),
	}),
	'roles.delete': z.looseObject({ done: z.literal(true) }),
	'members.update': z.looseObject({
		id: z.string(),
		createdAt: z.string().nullish(),
		account: link.nullish(),
		user: link.nullish(),
		role: link.nullish(),
		contact: link.nullish(),
		organization: link.nullish(),
	}),
	'dashboards.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		organization: link.nullish(),
	}),
	'dashboards.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		organization: link.nullish(),
	}),
	'dashboards.delete': z.looseObject({ done: z.literal(true) }),
	'dataViews.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		position: z.string().nullish(),
		user: link.nullish(),
		organization: link.nullish(),
	}),
	'dataViews.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		position: z.string().nullish(),
		user: link.nullish(),
		organization: link.nullish(),
	}),
	'dataViews.delete': z.looseObject({ done: z.literal(true) }),
	'webForms.createForCustomers': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		organization: link.nullish(),
	}),
	'webForms.createForVendors': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		organization: link.nullish(),
	}),
	'webForms.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		organization: link.nullish(),
	}),
	'webForms.delete': z.looseObject({ done: z.literal(true) }),
	'webhooks.create': z.looseObject({
		id: z.string(),
		createdAt: z.string().nullish(),
		eventTypes: z.array(z.string()).nullish(),
		error: z.string().nullish(),
		organization: link.nullish(),
	}),
	'webhooks.delete': z.looseObject({ done: z.literal(true) }),
	'workflows.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		emailAddress: z.string().nullish(),
		createdAt: z.string().nullish(),
		isActive: z.boolean().nullish(),
		organization: link.nullish(),
	}),
	'workflows.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		emailAddress: z.string().nullish(),
		createdAt: z.string().nullish(),
		isActive: z.boolean().nullish(),
		organization: link.nullish(),
	}),
	'workflows.delete': z.looseObject({ done: z.literal(true) }),
	'workflowRuns.create': z.looseObject({
		id: z.string(),
		status: z.string().nullish(),
		createdAt: z.string().nullish(),
		startedAt: z.string().nullish(),
		organization: link.nullish(),
		workflow: link.nullish(),
	}),
	'workflowRuns.rerun': z.looseObject({ done: z.literal(true) }),
	'workflowRuns.cancel': z.looseObject({ done: z.literal(true) }),
	'pdfs.create': z
		.looseObject({
			id: z.string(),
			type: z.string().nullish(),
			createdAt: z.string().nullish(),
			size: number.nullish(),
			method: z.string().nullish(),
			organization: link.nullish(),
			downloadUrl: z.string().nullish(),
		})
		.nullable(),
	'files.upload': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		folder: z.string().nullish(),
		size: number.nullish(),
		job: link.nullish(),
		account: link.nullish(),
		task: link.nullish(),
		document: link.nullish(),
		location: link.nullish(),
		contact: link.nullish(),
		organization: link.nullish(),
		dailyLog: link.nullish(),
	}),
	'files.download': FileOutputSchema,
	'queries.read': map,
	'help.search': z.array(
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
	'help.get': z.string().nullable(),
} as const;
