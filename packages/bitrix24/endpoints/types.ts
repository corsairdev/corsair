import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// Custom CRM fields, filters and attachments depend on portal configuration.
const value = z.json();
const map = z.record(z.string(), value);
const identifier = z.union([z.string().min(1), z.number()]);
const page = z.strictObject({
	limit: z.number().int().positive().optional(),
	page: z.number().int().positive().optional(),
	offset: z.number().int().nonnegative().optional(),
});
const item = z.looseObject({
	id: identifier.nullish(),
	title: z.string().nullish(),
	name: z.string().nullish(),
	lastName: z.string().nullish(),
	assignedById: identifier.nullish(),
	stageId: identifier.nullish(),
	opportunity: identifier.nullish(),
	currencyId: z.string().nullish(),
});
const user = z.looseObject({
	ID: identifier,
	NAME: z.string().nullish(),
	LAST_NAME: z.string().nullish(),
});
// The calendar of a to-do is open JSON, so the one key that invites people is looked up by hand.
const invites = (calendar: z.infer<typeof value> | undefined) =>
	calendar !== null &&
	typeof calendar === 'object' &&
	'attendeesId' in calendar;
const crmFields = z
	.looseObject({
		title: z.string().nullish(),
		name: z.string().nullish(),
		lastName: z.string().nullish(),
		comments: z.string().nullish(),
		assignedById: identifier.nullish(),
		stageId: identifier.nullish(),
		opportunity: identifier.nullish(),
		currencyId: z.string().nullish(),
	})
	.catchall(value);
const retryKey = z
	.string()
	.regex(/^[!-~]{1,255}$/)
	.optional();

export const bitrix24EndpointInputSchemas = {
	'users.profile': z.strictObject({}),
	'users.checkAccess': z.strictObject({ ACCESS: z.array(value).optional() }),
	'users.isAdmin': z.strictObject({}),
	'activityBindings.bind': z.strictObject({
		activityId: identifier,
		parent: map,
		idempotencyKey: retryKey,
	}),
	'activityBindings.list': z.strictObject({
		filter: z.array(value),
		pagination: page.optional(),
	}),
	'activityBindings.move': z.strictObject({
		activityId: identifier,
		from: map,
		to: map,
		idempotencyKey: retryKey,
	}),
	'activityBindings.unbind': z.strictObject({
		activityId: identifier,
		parent: map,
		idempotencyKey: retryKey,
	}),
	'activities.complete': z.strictObject({
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'activities.delete': z.strictObject({
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'emails.get': z.strictObject({
		id: identifier,
		select: z.array(value).optional(),
	}),
	'emails.getThread': z.strictObject({ id: identifier }),
	'emails.reply': z.strictObject({
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'activities.get': z.strictObject({
		id: identifier,
		select: z.array(value).optional(),
	}),
	'activities.list': z.strictObject({
		filter: map.optional(),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'activities.reopen': z.strictObject({
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'activityCalls.get': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		select: z.array(value).optional(),
	}),
	'activityCalls.list': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		filter: z.array(value),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'activityCounters.list': z.strictObject({
		entity: z
			.enum(['company', 'contact', 'deal', 'lead', 'quote', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		filter: z.array(value).optional(),
	}),
	'emails.list': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		filter: z.array(value),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'emails.send': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		fields: z
			.looseObject({
				ownerId: identifier,
				subject: z.string(),
				to: z.array(value),
				body: z.string(),
				from: z.string().nullish(),
			})
			.catchall(value),
		idempotencyKey: retryKey,
	}),
	'itemActivities.list': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		filter: z.array(value),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'openChannelChats.get': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		select: z.array(value).optional(),
	}),
	'openChannelChats.list': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		filter: z.array(value),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'smsMessages.create': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		fields: map,
		idempotencyKey: retryKey,
	}),
	'smsFields.list': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		select: z.array(value).optional(),
	}),
	'smsMessages.get': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		select: z.array(value).optional(),
	}),
	'smsMessages.list': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		filter: z.array(value),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'smsMessages.getSendConfig': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		ownerId: identifier,
	}),
	'smsMessages.send': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		fields: z
			.looseObject({
				ownerId: identifier,
				body: z.string(),
				to: z.string(),
				senderId: identifier,
				from: z.string(),
			})
			.catchall(value),
		idempotencyKey: retryKey,
	}),
	'todos.create': z
		.strictObject({
			entity: z
				.enum([
					'company',
					'contact',
					'contractorcompany',
					'contractorcontact',
					'deal',
					'documentcontact',
					'lead',
					'smartinvoice',
				])
				.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
			fields: z
				.looseObject({
					ownerId: identifier,
					deadlineTime: z.string(),
					subject: z.string().nullish(),
					description: z.string().nullish(),
					isImportant: z.boolean().nullish(),
					pingOffsets: z.array(value).nullish(),
				})
				.catchall(value),
			idempotencyKey: retryKey,
		})
		.refine((v) => !invites(v.fields.calendar), {
			message: 'Use events.createWithAttendees to invite people',
			path: ['fields', 'calendar', 'attendeesId'],
		}),
	'todos.get': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		select: z.array(value).optional(),
	}),
	'todos.list': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		filter: z.array(value),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'todos.update': z
		.strictObject({
			entity: z
				.enum([
					'company',
					'contact',
					'contractorcompany',
					'contractorcontact',
					'deal',
					'documentcontact',
					'lead',
					'smartinvoice',
				])
				.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
			id: identifier,
			fields: map,
			select: z.array(value).optional(),
			idempotencyKey: retryKey,
		})
		.refine((v) => !invites(v.fields.calendar), {
			message: 'Use events.createWithAttendees to invite people',
			path: ['fields', 'calendar', 'attendeesId'],
		}),
	'addresses.list': z.strictObject({
		select: z.array(value).optional(),
		filter: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'addresses.create': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		fields: map,
		idempotencyKey: retryKey,
	}),
	'addresses.delete': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
			'lead',
		]),
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'addresses.get': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
			'lead',
		]),
		id: identifier,
	}),
	'addresses.update': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'leadAddresses.set': z.strictObject({
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'exceptions.create': z.strictObject({
		fields: map,
		idempotencyKey: retryKey,
	}),
	'exceptions.delete': z.strictObject({
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'exceptions.excludeEntity': z.strictObject({
		entityTypeId: identifier,
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'exceptionFields.list': z.strictObject({ select: z.array(value).optional() }),
	'exceptions.list': z.strictObject({
		select: z.array(value).optional(),
		filter: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'pipelines.create': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		fields: map,
		idempotencyKey: retryKey,
	}),
	'pipelines.delete': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'pipelines.get': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
	}),
	'pipelines.list': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		pagination: page.optional(),
	}),
	'stages.create': z.strictObject({
		entity: z.enum(['deal']).or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		fields: map,
		idempotencyKey: retryKey,
	}),
	'stages.delete': z.strictObject({
		entity: z.enum(['deal']).or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'stages.get': z.strictObject({
		entity: z.enum(['deal']).or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
	}),
	'stages.list': z.strictObject({
		entity: z.enum(['deal']).or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		filter: z.array(value),
		pagination: page.optional(),
	}),
	'stages.replace': z.strictObject({
		entity: z.enum(['deal']).or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		categoryId: identifier,
		stages: z.array(value),
		idempotencyKey: retryKey,
	}),
	'stages.update': z.strictObject({
		entity: z.enum(['deal']).or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'pipelines.update': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'estimateStages.create': z.strictObject({
		fields: map,
		idempotencyKey: retryKey,
	}),
	'estimateStages.delete': z.strictObject({
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'estimateStages.get': z.strictObject({
		id: identifier,
		select: z.array(value).optional(),
	}),
	'estimateStages.list': z.strictObject({
		select: z.array(value).optional(),
		pagination: page.optional(),
	}),
	'estimateStages.replace': z.strictObject({
		stages: z.array(value),
		idempotencyKey: retryKey,
	}),
	'estimateStages.update': z.strictObject({
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'emailTemplateFields.list': z.strictObject({
		select: z.array(value).optional(),
	}),
	'emailTemplates.get': z.strictObject({ id: identifier }),
	'emailTemplates.list': z.strictObject({
		filter: z.array(value),
		select: z.array(value).optional(),
		pagination: page.optional(),
	}),
	'customFields.create': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		fields: map,
		idempotencyKey: retryKey,
	}),
	'customFields.delete': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'customFieldOptions.create': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		fields: map,
		idempotencyKey: retryKey,
	}),
	'customFieldOptions.delete': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'customFieldOptions.get': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		select: z.array(value).optional(),
	}),
	'customFieldOptions.list': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		filter: z.array(value),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'customFieldOptions.update': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'customFields.get': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		select: z.array(value).optional(),
	}),
	'customFields.list': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		select: z.array(value).optional(),
		filter: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'customFields.update': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'fields.list': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		select: z.array(value).optional(),
	}),
	'requiredFields.clear': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		fieldId: identifier,
		categoryId: identifier.optional(),
		idempotencyKey: retryKey,
	}),
	'requiredFields.get': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		fieldId: identifier,
		categoryId: identifier.optional(),
	}),
	'requiredFields.set': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		fieldId: identifier,
		categoryId: identifier.optional(),
		requiredStageIds: z.array(value).optional(),
		idempotencyKey: retryKey,
	}),
	'history.list': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		filter: z.array(value),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'stageHistory.list': z.strictObject({
		entity: z
			.enum(['deal', 'lead', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		filter: z.array(value),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'contacts.setPrimaryCompany': z.strictObject({
		id: identifier,
		companyId: identifier,
		idempotencyKey: retryKey,
	}),
	'deals.convert': z.strictObject({
		id: identifier,
		entityTypeIds: z.array(value),
		fields: map.optional(),
		userFieldsSync: z.string().optional(),
		idempotencyKey: retryKey,
	}),
	'items.addFieldValue': z
		.strictObject({
			entity: z
				.enum([
					'company',
					'contact',
					'contractorcompany',
					'contractorcontact',
					'deal',
					'documentcontact',
					'lead',
					'mycompany',
					'quote',
					'smartinvoice',
				])
				.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
			id: identifier,
			fieldName: z.string(),
			value: value,
			idempotencyKey: retryKey,
		})
		.refine((v) => v.fieldName !== 'observersId', {
			message: 'Use items.share to add observers',
			path: ['fieldName'],
		}),
	'items.create': z
		.strictObject({
			entity: z
				.enum([
					'company',
					'contact',
					'contractorcompany',
					'contractorcontact',
					'deal',
					'documentcontact',
					'lead',
					'mycompany',
					'quote',
					'smartinvoice',
				])
				.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
			fields: crmFields,
			idempotencyKey: retryKey,
		})
		.refine(
			(v) =>
				!['opened', 'observersId'].some((k) =>
					Object.hasOwn(v.fields ?? {}, k),
				),
			{
				message:
					'opened and observersId change who can see the record. Use items.share',
				path: ['fields'],
			},
		),
	'items.count': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		select: map,
		filter: z.array(value).optional(),
	}),
	'items.copy': z
		.strictObject({
			entity: z
				.enum([
					'company',
					'contact',
					'contractorcompany',
					'contractorcontact',
					'deal',
					'documentcontact',
					'lead',
					'mycompany',
					'quote',
					'smartinvoice',
				])
				.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
			id: identifier,
			fields: crmFields.optional(),
			idempotencyKey: retryKey,
		})
		.refine(
			(v) =>
				!['opened', 'observersId'].some((k) =>
					Object.hasOwn(v.fields ?? {}, k),
				),
			{
				message:
					'opened and observersId change who can see the record. Use items.share',
				path: ['fields'],
			},
		),
	'items.deleteFieldValue': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		fieldName: z.string(),
		value: value,
		idempotencyKey: retryKey,
	}),
	'items.delete': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'duplicates.merge': z.strictObject({
		entity: z
			.enum(['company', 'contact', 'deal', 'lead', 'quote', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		primaryId: identifier,
		sourceIds: z.array(value),
		fieldSources: map.optional(),
		conflictPolicy: z.string().optional(),
		idempotencyKey: retryKey,
	}),
	'items.get': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		select: z.array(z.string()).min(1).optional(),
	}),
	'items.list': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		select: z.array(z.string()).min(1).optional(),
		filter: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'permissionFields.list': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		select: z.array(value).optional(),
	}),
	'permissions.get': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		select: z.array(value).optional(),
	}),
	'items.setPrimaryContact': z.strictObject({
		entity: z
			.enum(['deal', 'lead', 'quote', 'smartdocument', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		contactId: identifier,
		idempotencyKey: retryKey,
	}),
	'items.update': z
		.strictObject({
			entity: z
				.enum([
					'company',
					'contact',
					'contractorcompany',
					'contractorcontact',
					'deal',
					'documentcontact',
					'lead',
					'mycompany',
					'quote',
					'smartinvoice',
				])
				.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
			id: identifier,
			fields: crmFields,
			idempotencyKey: retryKey,
		})
		.refine(
			(v) =>
				!['opened', 'observersId'].some((k) =>
					Object.hasOwn(v.fields ?? {}, k),
				),
			{
				message:
					'opened and observersId change who can see the record. Use items.share',
				path: ['fields'],
			},
		),
	'leads.convert': z.strictObject({
		id: identifier,
		entityTypeIds: z.array(value).optional(),
		categoryId: identifier.optional(),
		contactId: identifier.optional(),
		companyId: identifier.optional(),
		fields: map.optional(),
		userFieldsSync: z.string().optional(),
		idempotencyKey: retryKey,
	}),
	'myCompanies.getBasics': z.strictObject({
		id: identifier,
		select: z.array(value).optional(),
	}),
	'myCompanies.listBasics': z.strictObject({
		select: z.array(value).optional(),
		filter: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'myCompanies.getDefault': z.strictObject({}),
	'myCompanies.setDefault': z.strictObject({
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'estimates.convert': z.strictObject({
		id: identifier,
		entityTypeId: identifier,
		idempotencyKey: retryKey,
	}),
	'leads.disable': z.strictObject({ idempotencyKey: retryKey }),
	'leads.enable': z.strictObject({ idempotencyKey: retryKey }),
	'leads.isEnabled': z.strictObject({}),
	'products.create': z.strictObject({
		entity: z
			.enum(['deal', 'lead', 'quote', 'smartdocument', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		fields: map,
		idempotencyKey: retryKey,
	}),
	'products.delete': z.strictObject({
		entity: z
			.enum(['deal', 'lead', 'quote', 'smartdocument', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'products.getAvailableForPayment': z.strictObject({
		entity: z
			.enum(['deal', 'lead', 'quote', 'smartdocument', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		ownerId: identifier,
		select: z.array(value).optional(),
	}),
	'products.get': z.strictObject({
		entity: z
			.enum(['deal', 'lead', 'quote', 'smartdocument', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		select: z.array(value).optional(),
	}),
	'products.list': z.strictObject({
		entity: z
			.enum(['deal', 'lead', 'quote', 'smartdocument', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		filter: z.array(value),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'products.replace': z.strictObject({
		entity: z
			.enum(['deal', 'lead', 'quote', 'smartdocument', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		ownerId: identifier,
		items: z.array(value),
		select: z.array(value).optional(),
		idempotencyKey: retryKey,
	}),
	'products.update': z.strictObject({
		entity: z
			.enum(['deal', 'lead', 'quote', 'smartdocument', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		fields: map,
		select: z.array(value).optional(),
		idempotencyKey: retryKey,
	}),
	'recurringItems.create': z.strictObject({
		entity: z
			.enum(['deal', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		fields: map,
		idempotencyKey: retryKey,
	}),
	'recurringItems.delete': z.strictObject({
		entity: z
			.enum(['deal', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'recurringItems.expose': z.strictObject({
		entity: z
			.enum(['deal', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'recurringItems.get': z.strictObject({
		entity: z
			.enum(['deal', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		select: z.array(value).optional(),
	}),
	'recurringItems.list': z.strictObject({
		entity: z
			.enum(['deal', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		select: z.array(value).optional(),
		filter: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'recurringItems.update': z.strictObject({
		entity: z
			.enum(['deal', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'recycleBinFields.list': z.strictObject({
		select: z.array(value).optional(),
	}),
	'recycleBin.list': z.strictObject({
		filter: z.array(value).optional(),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'recycleBin.restore': z.strictObject({
		recordId: identifier,
		idempotencyKey: retryKey,
	}),
	'repeatSaleSegmentFields.list': z.strictObject({
		select: z.array(value).optional(),
	}),
	'repeatSaleSegments.list': z.strictObject({
		select: z.array(value).optional(),
		pagination: page.optional(),
	}),
	'bankDetails.list': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		filter: z.array(value),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'clientDetails.get': z.strictObject({
		entity: z
			.enum(['deal', 'quote', 'smartdocument', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		select: z.array(value).optional(),
	}),
	'clientDetails.set': z.strictObject({
		entity: z
			.enum(['deal', 'quote', 'smartdocument', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'myCompanyDetails.get': z.strictObject({
		entity: z.enum(['deal', 'smartinvoice']),
		id: identifier,
		select: z.array(value).optional(),
	}),
	'myCompanyDetails.set': z.strictObject({
		entity: z.enum(['deal', 'smartinvoice']),
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'requisites.create': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		fields: map,
		idempotencyKey: retryKey,
	}),
	'requisiteAddresses.create': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		fields: map,
		idempotencyKey: retryKey,
	}),
	'requisiteAddresses.delete': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		requisiteId: identifier,
		typeId: identifier,
		idempotencyKey: retryKey,
	}),
	'requisiteAddresses.get': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		requisiteId: identifier,
		typeId: identifier,
		select: z.array(value).optional(),
	}),
	'requisiteAddresses.list': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		filter: z.array(value),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'requisiteAddresses.update': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		requisiteId: identifier,
		typeId: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'requisiteBankDetails.create': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		fields: map,
		idempotencyKey: retryKey,
	}),
	'requisiteBankDetails.delete': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'requisiteBankDetails.get': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		id: identifier,
		select: z.array(value).optional(),
	}),
	'requisiteBankDetails.list': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		filter: z.array(value),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'requisiteBankDetails.update': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'requisites.delete': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'requisites.get': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		id: identifier,
		select: z.array(value).optional(),
	}),
	'requisites.list': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		filter: z.array(value),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'requisiteTemplates.get': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		id: identifier,
	}),
	'requisiteTemplates.list': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		order: map.optional(),
	}),
	'requisites.update': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'settingFields.list': z.strictObject({ select: z.array(value).optional() }),
	'settings.get': z.strictObject({ id: identifier }),
	'settings.list': z.strictObject({}),
	'settings.set': z.strictObject({
		id: identifier,
		value: value,
		idempotencyKey: retryKey,
	}),
	'smartProcesses.create': z
		.strictObject({ fields: map, idempotencyKey: retryKey })
		.refine((v) => !v.fields.isSetOpenPermissions, {
			message:
				'isSetOpenPermissions opens new pipelines to everyone. Use smartProcesses.update',
			path: ['fields', 'isSetOpenPermissions'],
		}),
	'smartProcesses.delete': z.strictObject({
		entityTypeId: identifier,
		idempotencyKey: retryKey,
	}),
	'smartProcessFields.list': z.strictObject({
		select: z.array(value).optional(),
	}),
	'smartProcesses.get': z.strictObject({ entityTypeId: identifier }),
	'smartProcesses.list': z.strictObject({
		select: z.array(value).optional(),
		filter: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'smartProcesses.update': z.strictObject({
		entityTypeId: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'timelineComments.create': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		fields: map,
		idempotencyKey: retryKey,
	}),
	'timelineComments.get': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		select: z.array(value).optional(),
	}),
	'timelineComments.list': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartdocument',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		filter: z.array(value),
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'checklistItems.create': z.strictObject({ TASKID: identifier, FIELDS: map }),
	'checklistItems.complete': z.strictObject({
		TASKID: identifier,
		ITEMID: identifier,
	}),
	'checklistItems.deleteAll': z.strictObject({ TASKID: identifier }),
	'checklistItems.delete': z.strictObject({
		TASKID: identifier,
		ITEMID: identifier,
	}),
	'checklistItems.list': z.strictObject({
		TASKID: identifier,
		ORDER: map.optional(),
	}),
	'checklistItems.get': z.strictObject({
		TASKID: identifier,
		ITEMID: identifier,
	}),
	'checklistItems.isActionAllowed': z.strictObject({
		TASKID: identifier,
		ITEMID: identifier,
		ACTIONID: identifier,
	}),
	'checklistItems.moveAfter': z.strictObject({
		TASKID: identifier,
		ITEMID: identifier,
		AFTERITEMID: identifier,
	}),
	'checklistItems.renew': z.strictObject({
		TASKID: identifier,
		ITEMID: identifier,
	}),
	'checklistItems.update': z.strictObject({
		TASKID: identifier,
		ITEMID: identifier,
		FIELDS: map,
	}),
	'timeEntries.create': z.strictObject({ TASKID: identifier, ARFIELDS: map }),
	'timeEntries.delete': z.strictObject({
		TASKID: identifier,
		ITEMID: identifier,
	}),
	'timeEntries.list': z.strictObject({ taskId: identifier.optional() }),
	'timeEntries.get': z.strictObject({ TASKID: identifier, ITEMID: identifier }),
	'timeEntries.isActionAllowed': z.strictObject({
		TASKID: identifier,
		ITEMID: identifier,
		ACTIONID: identifier,
	}),
	'timeEntries.update': z.strictObject({
		TASKID: identifier,
		ITEMID: identifier,
		ARFIELDS: map,
	}),
	'taskFlows.activate': z.strictObject({ flowId: identifier }),
	'taskFlows.create': z.strictObject({ flowData: map }),
	'taskFlows.delete': z.strictObject({ flowData: map }),
	'taskFlows.get': z.strictObject({ flowId: identifier }),
	'taskFlows.nameExists': z.strictObject({ flowData: map }),
	'taskFlows.pin': z.strictObject({ flowId: identifier }),
	'taskFlows.update': z.strictObject({ flowData: map }),
	'taskFlowMembers.list': z.strictObject({
		flowData: map,
		withNavigation: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
		start: identifier.optional(),
	}),
	'dailyPlan.list': z.strictObject({}),
	'taskResults.addFromComment': z.strictObject({
		commentId: identifier,
		params: map.optional(),
	}),
	'taskResults.create': z.strictObject({
		fields: map,
		idempotencyKey: retryKey,
	}),
	'taskResults.addFromChatMessage': z.strictObject({
		fields: map,
		idempotencyKey: retryKey,
	}),
	'taskResults.deleteFromComment': z.strictObject({ commentId: identifier }),
	'taskResults.delete': z.strictObject({
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'taskResults.list': z.strictObject({
		order: map.optional(),
		filter: z.array(value),
		select: z.array(value).optional(),
		pagination: page.optional(),
	}),
	'taskResults.update': z.strictObject({
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'taskStages.create': z.strictObject({
		fields: map,
		isAdmin: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
	}),
	'taskStages.canMoveTask': z.strictObject({
		entityId: identifier,
		entityType: z.string(),
	}),
	'taskStages.delete': z.strictObject({
		id: identifier,
		isAdmin: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
	}),
	'taskStages.list': z.strictObject({
		entityId: identifier,
		numeric: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
		isAdmin: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
	}),
	'taskStages.moveTask': z.strictObject({
		id: identifier,
		stageId: identifier,
		before: identifier.optional(),
		after: identifier.optional(),
	}),
	'taskStages.update': z.strictObject({
		id: identifier,
		fields: map,
		isAdmin: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
	}),
	'tasks.complete': z.strictObject({
		taskId: identifier,
		params: map.optional(),
	}),
	'tasks.defer': z.strictObject({ taskId: identifier }),
	'tasks.pause': z.strictObject({ taskId: identifier }),
	'tasks.renew': z.strictObject({ taskId: identifier }),
	'tasks.start': z.strictObject({ taskId: identifier }),
	'taskDependencies.create': z.strictObject({
		taskIdFrom: identifier,
		taskIdTo: identifier,
		linkType: identifier,
	}),
	'taskDependencies.delete': z.strictObject({
		taskIdFrom: identifier,
		taskIdTo: identifier,
	}),
	'tasks.getPermissions': z.strictObject({ id: identifier }),
	'tasks.create': z.strictObject({
		fields: z
			.looseObject({
				title: z.string(),
				deadline: z.string().nullish(),
				creatorId: identifier,
				responsibleId: identifier,
				crmItemIds: z.array(value).nullish(),
			})
			.catchall(value),
		idempotencyKey: retryKey,
	}),
	'tasks.approve': z.strictObject({ taskId: identifier }),
	'taskMessageFields.list': z.strictObject({
		select: z.array(value).optional(),
	}),
	'taskMessages.send': z.strictObject({
		fields: z
			.looseObject({ taskId: identifier, text: z.string() })
			.catchall(value),
		idempotencyKey: retryKey,
	}),
	'tasks.getCounts': z.strictObject({
		userId: identifier.optional(),
		groupId: identifier.optional(),
		type: z.string().optional(),
	}),
	'tasks.delegate': z.strictObject({ taskId: identifier, userId: identifier }),
	'tasks.delete': z.strictObject({ id: identifier, idempotencyKey: retryKey }),
	'tasks.disapprove': z.strictObject({ taskId: identifier }),
	'taskFields.get': z.strictObject({
		name: z.string(),
		select: z.array(value).optional(),
	}),
	'taskFields.list': z.strictObject({ select: z.array(value).optional() }),
	'tasks.attachFiles': z.strictObject({
		taskId: identifier,
		fileIds: z.array(value),
		idempotencyKey: retryKey,
	}),
	'taskGanttLinks.list': z.strictObject({
		filter: z.array(value),
		select: z.array(value).optional(),
		pagination: page.optional(),
	}),
	'tasks.getPermissionsForUsers': z.strictObject({
		taskId: identifier,
		users: z.array(value).optional(),
	}),
	'tasks.get': z.strictObject({
		id: identifier,
		select: z.array(z.string()).min(1).optional(),
	}),
	'taskHistory.list': z.strictObject({
		taskId: identifier,
		filter: map.optional(),
		order: map.optional(),
	}),
	'tasks.list': z.strictObject({
		select: z.array(z.string()).min(1).optional(),
		filter: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'tasks.update': z.strictObject({
		id: identifier,
		fields: z
			.looseObject({
				title: z.string().nullish(),
				deadline: z.string().nullish(),
				responsibleId: identifier.nullish(),
				crmItemIds: z.array(value).nullish(),
			})
			.catchall(value),
		idempotencyKey: retryKey,
	}),
	'taskTemplateChecklists.complete': z.strictObject({
		templateId: identifier,
		idempotencyKey: retryKey,
	}),
	'taskTemplateChecklists.get': z.strictObject({
		templateId: identifier,
		select: z.array(value).optional(),
	}),
	'taskTemplateChecklistItems.create': z.strictObject({
		templateId: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'taskTemplateChecklistFiles.attach': z.strictObject({
		templateId: identifier,
		itemId: identifier,
		fileIds: z.array(value),
		idempotencyKey: retryKey,
	}),
	'taskTemplateChecklistFiles.detach': z.strictObject({
		templateId: identifier,
		itemId: identifier,
		attachmentIds: z.array(value),
		idempotencyKey: retryKey,
	}),
	'taskTemplateChecklistItems.collapse': z.strictObject({
		templateId: identifier,
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'taskTemplateChecklistItems.complete': z.strictObject({
		templateId: identifier,
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'taskTemplateChecklistItems.delete': z.strictObject({
		templateId: identifier,
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'taskTemplateChecklistItems.expand': z.strictObject({
		templateId: identifier,
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'taskTemplateChecklistItems.move': z.strictObject({
		templateId: identifier,
		id: identifier,
		parentId: identifier,
		sortIndex: identifier,
		idempotencyKey: retryKey,
	}),
	'taskTemplateChecklistItems.renew': z.strictObject({
		templateId: identifier,
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'taskTemplateChecklistItems.update': z.strictObject({
		templateId: identifier,
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'taskTemplateChecklists.renew': z.strictObject({
		templateId: identifier,
		idempotencyKey: retryKey,
	}),
	'taskTemplateChecklists.save': z.strictObject({
		templateId: identifier,
		items: z.array(value),
		idempotencyKey: retryKey,
	}),
	'childTemplates.create': z.strictObject({
		templateId: identifier,
		templateIds: z.array(value),
		noOverride: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
		idempotencyKey: retryKey,
	}),
	'childTemplates.delete': z.strictObject({
		templateIds: z.array(value),
		idempotencyKey: retryKey,
	}),
	'childTemplates.getIds': z.strictObject({
		templateIds: z.array(value),
		idempotencyKey: retryKey,
	}),
	'childTemplates.listByIds': z.strictObject({ templateIds: z.array(value) }),
	'childTemplates.list': z.strictObject({
		templateId: identifier,
		select: z.array(value).optional(),
		pagination: page.optional(),
	}),
	'templateRelatedTasks.create': z.strictObject({
		templateId: identifier,
		taskIds: z.array(value),
		idempotencyKey: retryKey,
	}),
	'templateRelatedTasks.delete': z.strictObject({
		templateId: identifier,
		taskIds: z.array(value),
		idempotencyKey: retryKey,
	}),
	'templateRelatedTasks.listByIds': z.strictObject({
		templateId: identifier,
		taskIds: z.array(value),
	}),
	'templateRelatedTasks.list': z.strictObject({
		templateId: identifier,
		select: z.array(value).optional(),
		pagination: page.optional(),
	}),
	'taskTemplates.getPermissions': z.strictObject({ id: identifier }),
	'taskTemplates.create': z.strictObject({
		fields: map,
		idempotencyKey: retryKey,
	}),
	'taskTemplates.copy': z.strictObject({
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'taskTemplates.listCrmItems': z.strictObject({
		templateId: identifier,
		select: z.array(value).optional(),
	}),
	'taskTemplates.delete': z.strictObject({
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'taskTemplateFiles.attach': z.strictObject({
		templateId: identifier,
		fileIds: z.array(value),
		idempotencyKey: retryKey,
	}),
	'taskTemplateFiles.detach': z.strictObject({
		templateId: identifier,
		fileIds: z.array(value),
		idempotencyKey: retryKey,
	}),
	'taskTemplateFiles.list': z.strictObject({
		templateId: identifier,
		ids: z.array(value).optional(),
	}),
	'taskTemplates.get': z.strictObject({
		id: identifier,
		select: z.array(value).optional(),
	}),
	'taskTemplateHistory.count': z.strictObject({
		filter: z.array(value),
		idempotencyKey: retryKey,
	}),
	'taskTemplateHistory.list': z.strictObject({
		filter: z.array(value),
		select: z.array(value).optional(),
		pagination: page.optional(),
	}),
	'taskTemplates.list': z.strictObject({
		select: z.array(value).optional(),
		filter: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'taskTemplates.setRecurrence': z.strictObject({
		templateId: identifier,
		replicate: z.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])]),
		idempotencyKey: retryKey,
	}),
	'taskTemplates.saveFormDefaults': z.strictObject({
		needsControl: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
		matchesWorkTime: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
		defaultRequireResult: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
		allowsTimeTracking: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
		idempotencyKey: retryKey,
	}),
	'taskTemplateTasks.create': z.strictObject({
		templateId: identifier,
		fields: map,
		withSubTasks: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
		view: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
		idempotencyKey: retryKey,
	}),
	'taskTemplateTasks.get': z.strictObject({
		templateId: identifier,
		select: z.array(value).optional(),
	}),
	'taskTemplates.update': z.strictObject({
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'favoriteTasks.create': z.strictObject({ taskId: identifier }),
	'favoriteTasks.remove': z.strictObject({ taskId: identifier }),
	'tasks.mute': z.strictObject({ id: identifier }),
	'tasks.pin': z.strictObject({ id: identifier }),
	'tasks.startWatch': z.strictObject({ taskId: identifier }),
	'tasks.stopWatch': z.strictObject({ taskId: identifier }),
	'tasks.unmute': z.strictObject({ id: identifier }),
	'tasks.unpin': z.strictObject({ id: identifier }),
	'users.invite': z.strictObject({
		EMAIL: z.string(),
		NAME: z.string().optional(),
		LAST_NAME: z.string().optional(),
		SECOND_NAME: z.string().optional(),
		PERSONAL_GENDER: z.string().optional(),
		PERSONAL_PROFESSION: z.string().optional(),
		PERSONAL_WWW: z.string().optional(),
		PERSONAL_BIRTHDAY: z.string().optional(),
		PERSONAL_PHOTO: z.array(value).optional(),
		PERSONAL_ICQ: z.string().optional(),
		PERSONAL_PHONE: z.string().optional(),
		PERSONAL_FAX: z.string().optional(),
		PERSONAL_MOBILE: z.string().optional(),
		PERSONAL_PAGER: z.string().optional(),
		PERSONAL_STREET: z.string().optional(),
		PERSONAL_CITY: z.string().optional(),
		PERSONAL_STATE: z.string().optional(),
		PERSONAL_ZIP: z.string().optional(),
		PERSONAL_COUNTRY: z.string().optional(),
		PERSONAL_MAILBOX: z.string().optional(),
		PERSONAL_NOTES: z.string().optional(),
		WORK_PHONE: z.string().optional(),
		WORK_COMPANY: z.string().optional(),
		WORK_POSITION: z.string().optional(),
		WORK_DEPARTMENT: z.string().optional(),
		WORK_WWW: z.string().optional(),
		WORK_FAX: z.string().optional(),
		WORK_PAGER: z.string().optional(),
		WORK_STREET: z.string().optional(),
		WORK_MAILBOX: z.string().optional(),
		WORK_CITY: z.string().optional(),
		WORK_STATE: z.string().optional(),
		WORK_ZIP: z.string().optional(),
		WORK_COUNTRY: z.string().optional(),
		WORK_PROFILE: z.string().optional(),
		WORK_LOGO: z.array(value).optional(),
		WORK_NOTES: z.string().optional(),
		UF_SKYPE_LINK: z.string().optional(),
		UF_ZOOM: z.string().optional(),
		UF_DEPARTMENT: z.array(value).optional(),
		UF_INTERESTS: z.string().optional(),
		UF_SKILLS: z.string().optional(),
		UF_WEB_SITES: z.string().optional(),
		UF_XING: z.string().optional(),
		UF_LINKEDIN: z.string().optional(),
		UF_FACEBOOK: z.string().optional(),
		UF_TWITTER: z.string().optional(),
		UF_SKYPE: z.string().optional(),
		UF_DISTRICT: z.string().optional(),
		UF_PHONE_INNER: z.string().optional(),
		EXTRANET: z.string().optional(),
		SONET_GROUP_ID: z.array(value).optional(),
		MESSAGE_TEXT: z.string().optional(),
	}),
	'users.current': z.strictObject({}),
	'users.listFields': z.strictObject({}),
	'users.list': z.strictObject({
		filter: map.optional(),
		select: z.array(value).optional(),
		sort: z.string().optional(),
		order: z.string().optional(),
		ADMIN_MODE: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
		IMAGE_RESIZE: z.string().optional(),
		start: identifier.optional(),
	}),
	'users.search': z.strictObject({
		FILTER: map.optional(),
		sort: z.string().optional(),
		order: z.string().optional(),
		ADMIN_MODE: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
		select: z.array(value).optional(),
		start: identifier.optional(),
	}),
	'users.update': z.strictObject({
		ID: identifier,
		ACTIVE: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
		EMAIL: z.string().optional(),
		NAME: z.string().optional(),
		LAST_NAME: z.string().optional(),
		SECOND_NAME: z.string().optional(),
		PERSONAL_GENDER: z.string().optional(),
		PERSONAL_PROFESSION: z.string().optional(),
		PERSONAL_WWW: z.string().optional(),
		PERSONAL_BIRTHDAY: z.string().optional(),
		PERSONAL_PHOTO: z.array(value).optional(),
		PERSONAL_ICQ: z.string().optional(),
		PERSONAL_PHONE: z.string().optional(),
		PERSONAL_FAX: z.string().optional(),
		PERSONAL_MOBILE: z.string().optional(),
		PERSONAL_PAGER: z.string().optional(),
		PERSONAL_STREET: z.string().optional(),
		PERSONAL_CITY: z.string().optional(),
		PERSONAL_STATE: z.string().optional(),
		PERSONAL_ZIP: z.string().optional(),
		PERSONAL_COUNTRY: z.string().optional(),
		PERSONAL_MAILBOX: z.string().optional(),
		PERSONAL_NOTES: z.string().optional(),
		WORK_PHONE: z.string().optional(),
		WORK_COMPANY: z.string().optional(),
		WORK_POSITION: z.string().optional(),
		WORK_DEPARTMENT: z.string().optional(),
		WORK_WWW: z.string().optional(),
		WORK_FAX: z.string().optional(),
		WORK_PAGER: z.string().optional(),
		WORK_STREET: z.string().optional(),
		WORK_MAILBOX: z.string().optional(),
		WORK_CITY: z.string().optional(),
		WORK_STATE: z.string().optional(),
		WORK_ZIP: z.string().optional(),
		WORK_COUNTRY: z.string().optional(),
		WORK_PROFILE: z.string().optional(),
		WORK_LOGO: z.array(value).optional(),
		WORK_NOTES: z.string().optional(),
		UF_SKYPE_LINK: z.string().optional(),
		UF_ZOOM: z.string().optional(),
		UF_DEPARTMENT: z.array(value).optional(),
		UF_INTERESTS: z.string().optional(),
		UF_SKILLS: z.string().optional(),
		UF_WEB_SITES: z.string().optional(),
		UF_XING: z.string().optional(),
		UF_LINKEDIN: z.string().optional(),
		UF_FACEBOOK: z.string().optional(),
		UF_TWITTER: z.string().optional(),
		UF_SKYPE: z.string().optional(),
		UF_DISTRICT: z.string().optional(),
		UF_PHONE_INNER: z.string().optional(),
	}),
	'attachedFiles.get': z.strictObject({ id: identifier }),
	'files.copyTo': z.strictObject({
		id: identifier,
		targetFolderId: identifier,
	}),
	'files.delete': z.strictObject({ id: identifier }),
	'files.listVersions': z.strictObject({
		id: identifier,
		filter: map.optional(),
		start: identifier.optional(),
	}),
	'files.get': z.strictObject({ id: identifier }),
	'files.trash': z.strictObject({ id: identifier }),
	'files.moveTo': z.strictObject({
		id: identifier,
		targetFolderId: identifier,
	}),
	'files.rename': z.strictObject({ id: identifier, newName: z.string() }),
	'files.restoreFromVersion': z.strictObject({
		id: identifier,
		versionId: identifier,
	}),
	'files.restore': z.strictObject({ id: identifier }),
	'files.search': z.strictObject({
		QUERY: z.string(),
		TYPE: z.string().optional(),
		FILTER: map.optional(),
		start: identifier.optional(),
	}),
	'folders.create': z.strictObject({ id: identifier, data: map }),
	'folders.copyTo': z.strictObject({
		id: identifier,
		targetFolderId: identifier,
	}),
	'folders.delete': z.strictObject({ id: identifier }),
	'folders.listChildren': z.strictObject({
		id: identifier,
		filter: map.optional(),
		order: map.optional(),
		start: identifier.optional(),
	}),
	'folders.get': z.strictObject({ id: identifier }),
	'folders.trash': z.strictObject({ id: identifier }),
	'folders.moveTo': z.strictObject({
		id: identifier,
		targetFolderId: identifier,
	}),
	'folders.rename': z.strictObject({ id: identifier, newName: z.string() }),
	'folders.restore': z.strictObject({ id: identifier }),
	'folders.shareToUser': z.strictObject({
		id: identifier,
		userId: identifier,
		taskName: z.string(),
	}),
	'folders.listAccessLevels': z.strictObject({}),
	'folders.createInStorage': z.strictObject({ id: identifier, data: map }),
	'storage.listChildren': z.strictObject({
		id: identifier,
		filter: map.optional(),
		order: map.optional(),
		start: identifier.optional(),
	}),
	'storage.list': z.strictObject({
		filter: map.optional(),
		order: map.optional(),
		start: identifier.optional(),
	}),
	'storage.listTypes': z.strictObject({}),
	'storage.get': z.strictObject({ id: identifier }),
	'fileVersions.get': z.strictObject({ id: identifier }),
	'callFollowupFields.list': z.strictObject({
		select: z.array(value).optional(),
	}),
	'callFollowups.list': z.strictObject({
		filter: map,
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
		mentionFormat: z.string().optional(),
	}),
	'syncCallFollowupFields.list': z.strictObject({
		select: z.array(value).optional(),
	}),
	'syncCallFollowups.list': z.strictObject({
		filter: map,
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
		mentionFormat: z.string().optional(),
	}),
	'calls.attachTranscription': z.strictObject({
		CALL_ID: identifier,
		MESSAGES: z.array(value),
		COST: value.optional(),
		COST_CURRENCY: z.string().optional(),
	}),
	'calls.finish': z.strictObject({
		CALL_ID: identifier,
		USER_ID: identifier.optional(),
		USER_PHONE_INNER: identifier.optional(),
		DURATION: identifier.optional(),
		COST: value.optional(),
		COST_CURRENCY: z.string().optional(),
		STATUS_CODE: z.string().optional(),
		FAILED_REASON: z.string().optional(),
		RECORD_URL: z.string().optional(),
		VOTE: identifier.optional(),
		ADD_TO_CHAT: identifier.optional(),
	}),
	'calls.hide': z.strictObject({
		CALL_ID: identifier,
		USER_ID: value.optional(),
	}),
	'calls.register': z.strictObject({
		USER_ID: identifier.optional(),
		USER_PHONE_INNER: identifier.optional(),
		PHONE_NUMBER: z.string(),
		TYPE: identifier,
		CALL_START_DATE: z.string().optional(),
		CRM_CREATE: identifier.optional(),
		CRM_SOURCE: z.string().optional(),
		CRM_ENTITY_TYPE: z.string().optional(),
		CRM_ENTITY_ID: identifier.optional(),
		SHOW: identifier.optional(),
		ADD_TO_CHAT: identifier.optional(),
		CALL_LIST_ID: identifier.optional(),
		LINE_NUMBER: z.string().optional(),
		EXTERNAL_CALL_ID: identifier.optional(),
	}),
	'calls.findCustomer': z.strictObject({ PHONE_NUMBER: z.string() }),
	'calls.show': z.strictObject({
		CALL_ID: identifier,
		USER_ID: value.optional(),
	}),
	'lines.create': z.strictObject({
		NUMBER: z.string(),
		NAME: z.string().optional(),
		CRM_AUTO_CREATE: z.string().optional(),
	}),
	'lines.delete': z.strictObject({ NUMBER: z.string() }),
	'lines.list': z.strictObject({}),
	'lines.update': z.strictObject({
		NUMBER: z.string(),
		NAME: z.string().optional(),
		CRM_AUTO_CREATE: z.string().optional(),
	}),
	'lines.listOutgoing': z.strictObject({}),
	'lines.getDefaultOutgoing': z.strictObject({}),
	'lines.setDefaultOutgoing': z.strictObject({ LINE_ID: identifier }),
	'phoneUsers.activate': z.strictObject({ USER_ID: identifier }),
	'phoneUsers.deactivate': z.strictObject({ USER_ID: identifier }),
	'callbacks.start': z.strictObject({
		FROM_LINE: z.string(),
		TO_NUMBER: z.string(),
		TEXT_TO_PRONOUNCE: z.string(),
		VOICE: z.string().optional(),
	}),
	'automatedCalls.startWithSound': z.strictObject({
		FROM_LINE: z.string(),
		TO_NUMBER: z.string(),
		URL: z.string(),
	}),
	'automatedCalls.startWithText': z.strictObject({
		FROM_LINE: z.string(),
		TO_NUMBER: z.string(),
		TEXT_TO_PRONOUNCE: z.string(),
		VOICE: z.string().optional(),
	}),
	'callHistory.list': z.strictObject({
		FILTER: map.optional(),
		SORT: z.string().optional(),
		ORDER: z.string().optional(),
		start: identifier.optional(),
	}),
	'automatedCalls.listVoices': z.strictObject({}),
	'availability.get': z.strictObject({
		users: z.array(value),
		from: z.string(),
		to: z.string(),
	}),
	'events.create': z
		.strictObject({
			type: z.string(),
			ownerId: identifier,
			from: z.string().optional(),
			to: z.string().optional(),
			from_ts: identifier.optional(),
			to_ts: identifier.optional(),
			section: identifier.optional(),
			auto_detect_section: z.string().optional(),
			name: z.string(),
			skip_time: z.string().optional(),
			timezone_from: z.string().optional(),
			timezone_to: z.string().optional(),
			description: z.string().optional(),
			color: z.string().optional(),
			text_color: z.string().optional(),
			accessibility: z.string().optional(),
			importance: z.string().optional(),
			private_event: z.string().optional(),
			rrule: map.optional(),
			location: z.string().optional(),
			doCheckOccupancy: z.string().optional(),
			remind: z.array(value).optional(),
			crm_fields: z.array(value).optional(),
		})
		.refine((v) => v.from !== undefined || v.from_ts !== undefined, {
			message: 'Give from or from_ts',
			path: ['from'],
		})
		.refine((v) => v.to !== undefined || v.to_ts !== undefined, {
			message: 'Give to or to_ts',
			path: ['to'],
		})
		.refine((v) => v.section !== undefined || v.auto_detect_section !== 'N', {
			message: 'Give a section, or leave auto_detect_section out',
			path: ['section'],
		}),
	'events.delete': z.strictObject({ id: identifier }),
	'events.get': z.strictObject({ id: identifier }),
	'events.listUpcoming': z.strictObject({
		type: z.string().optional(),
		ownerId: identifier.optional(),
		days: identifier.optional(),
		forCurrentUser: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
		maxEventsCount: identifier.optional(),
		detailUrl: z.string().optional(),
	}),
	'events.list': z.strictObject({
		type: z.string(),
		ownerId: identifier,
		from: z.string().optional(),
		to: z.string().optional(),
		section: z.array(value).optional(),
		modified_since: z.string().optional(),
	}),
	'events.update': z.strictObject({
		id: identifier,
		type: z.string(),
		ownerId: identifier,
		from: z.string().optional(),
		to: z.string().optional(),
		from_ts: identifier.optional(),
		to_ts: identifier.optional(),
		section: identifier.optional(),
		name: z.string().optional(),
		skip_time: z.string().optional(),
		timezone_from: z.string().optional(),
		timezone_to: z.string().optional(),
		description: z.string().optional(),
		color: z.string().optional(),
		text_color: z.string().optional(),
		accessibility: z.string().optional(),
		importance: z.string().optional(),
		private_event: z.string().optional(),
		recurrence_mode: z.string().optional(),
		current_date_from: z.string().optional(),
		rrule: map.optional(),
		is_meeting: z.string().optional(),
		location: z.string().optional(),
		doCheckOccupancy: z.string().optional(),
		remind: z.array(value).optional(),
		attendees: z.array(value).optional(),
		host: identifier.optional(),
		meeting: map.optional(),
		crm_fields: z.array(value).optional(),
	}),
	'meetingStatus.get': z.strictObject({ eventId: identifier }),
	'meetingStatus.set': z.strictObject({
		eventId: identifier,
		status: z.string(),
	}),
	'calendars.create': z.strictObject({
		type: z.string(),
		ownerId: identifier.optional(),
		name: z.string(),
		description: z.string().optional(),
		color: z.string().optional(),
		text_color: z.string().optional(),
		export: map.optional(),
		access: map.optional(),
	}),
	'calendars.delete': z.strictObject({
		type: z.string(),
		ownerId: identifier.optional(),
		id: identifier,
	}),
	'calendars.list': z.strictObject({
		type: z.string(),
		ownerId: identifier.optional(),
	}),
	'calendars.update': z.strictObject({
		type: z.string(),
		ownerId: identifier.optional(),
		id: identifier,
		name: z.string().optional(),
		description: z.string().optional(),
		color: z.string().optional(),
		text_color: z.string().optional(),
		access: map.optional(),
	}),
	'calendarSettings.get': z.strictObject({}),
	'calendarSettings.getForUser': z.strictObject({}),
	'calendarSettings.setForUser': z.strictObject({ settings: map }),
	'calendarResources.create': z.strictObject({ name: z.string() }),
	'resourceBookings.list': z.strictObject({ filter: map }),
	'calendarResources.delete': z.strictObject({ resourceId: identifier }),
	'calendarResources.list': z.strictObject({}),
	'calendarResources.update': z.strictObject({
		resourceId: identifier,
		name: z.string(),
	}),
	'chats.setOwner': z.strictObject({
		CHAT_ID: identifier,
		DIALOG_ID: identifier.optional(),
		USER_ID: identifier,
	}),
	'chats.updateColor': z.strictObject({
		CHAT_ID: identifier,
		DIALOG_ID: identifier.optional(),
		COLOR: z.string(),
	}),
	'chats.updateTitle': z.strictObject({
		CHAT_ID: identifier,
		DIALOG_ID: identifier.optional(),
		TITLE: z.string(),
	}),
	'chats.leave': z.strictObject({
		CHAT_ID: identifier,
		DIALOG_ID: identifier.optional(),
	}),
	'chatUsers.create': z.strictObject({
		CHAT_ID: identifier,
		DIALOG_ID: identifier.optional(),
		USERS: z.array(value),
		HIDE_HISTORY: z.string().optional(),
	}),
	'chatUsers.delete': z.strictObject({
		CHAT_ID: identifier,
		DIALOG_ID: identifier.optional(),
		USER_ID: identifier,
	}),
	'chatUsers.list': z.strictObject({
		CHAT_ID: identifier,
		DIALOG_ID: identifier.optional(),
	}),
	'dialogUsers.list': z.strictObject({
		DIALOG_ID: identifier,
		SKIP_EXTERNAL: z.string().optional(),
		SKIP_EXTERNAL_EXCEPT_TYPES: z.string().optional(),
		LIMIT: identifier.optional(),
		LAST_ID: identifier.optional(),
		OFFSET: identifier.optional(),
	}),
	'chatDepartments.listColleagues': z.strictObject({
		USER_DATA: z.string().optional(),
		OFFSET: identifier.optional(),
		LIMIT: identifier.optional(),
	}),
	'chatDepartments.listEmployees': z.strictObject({
		ID: z.array(value),
		USER_DATA: z.string().optional(),
	}),
	'chatDepartments.get': z.strictObject({
		ID: z.array(value),
		USER_DATA: z.string().optional(),
	}),
	'chatDepartments.listManagers': z.strictObject({
		ID: z.array(value),
		USER_DATA: z.string().optional(),
	}),
	'chats.create': z.strictObject({
		USERS: z.array(value).optional(),
		TYPE: z.string().optional(),
		TITLE: z.string().optional(),
		DESCRIPTION: z.string().optional(),
		COLOR: z.string().optional(),
		MESSAGE: z.string().optional(),
		AVATAR: z.string().optional(),
		ENTITY_TYPE: z.string().optional(),
		ENTITY_ID: identifier.optional(),
		COPILOT_MAIN_ROLE: z.string().optional(),
	}),
	'chats.get': z.strictObject({
		ENTITY_TYPE: z.string(),
		ENTITY_ID: identifier,
		DIALOG_ID: identifier.optional(),
	}),
	'chats.getUnreadCounts': z.strictObject({
		ONLY_COUNTER: z.string().optional(),
		JSON: z.string().optional(),
	}),
	'dialogs.get': z.strictObject({ DIALOG_ID: identifier }),
	'recentChats.listRecent': z.strictObject({
		SKIP_OPENLINES: z.string().optional(),
		SKIP_CHAT: z.string().optional(),
		SKIP_DIALOG: z.string().optional(),
		LAST_UPDATE: z.string().optional(),
		ONLY_OPENLINES: z.string().optional(),
		LAST_SYNC_DATE: z.string().optional(),
	}),
	'recentChats.list': z.strictObject({
		SKIP_OPENLINES: z.string().optional(),
		SKIP_DIALOG: z.string().optional(),
		SKIP_CHAT: z.string().optional(),
		LAST_MESSAGE_DATE: z.string().optional(),
		UNREAD_ONLY: z.string().optional(),
		MENTION_ONLY: z.string().optional(),
		PARSE_TEXT: z.string().optional(),
		GET_ORIGINAL_TEXT: z.string().optional(),
		SKIP_UNDISTRIBUTED_OPENLINES: z.string().optional(),
		ONLY_OPENLINES: z.string().optional(),
		ONLY_COPILOT: z.string().optional(),
		ONLY_CHANNEL: z.string().optional(),
		CAN_MANAGE_MESSAGES: z.string().optional(),
		OFFSET: identifier.optional(),
		LIMIT: identifier.optional(),
		start: identifier.optional(),
	}),
	'dialogMessages.list': z.strictObject({
		DIALOG_ID: identifier.optional(),
		CHAT_ID: identifier.optional(),
		LAST_ID: identifier.optional(),
		FIRST_ID: identifier.optional(),
		LIMIT: identifier.optional(),
		CONVERT_TEXT: z.string().optional(),
	}),
	'dialogMessages.search': z.strictObject({
		CHAT_ID: identifier,
		SEARCH_MESSAGE: z.string().optional(),
		DATE_FROM: z.string().optional(),
		DATE_TO: z.string().optional(),
		DATE: z.string().optional(),
		ORDER: map.optional(),
		LIMIT: identifier.optional(),
		LAST_ID: identifier.optional(),
	}),
	'dialogs.read': z.strictObject({
		DIALOG_ID: identifier,
		MESSAGE_ID: identifier.optional(),
	}),
	'dialogs.unread': z.strictObject({
		DIALOG_ID: identifier,
		MESSAGE_ID: identifier,
	}),
	'dialogs.showTyping': z.strictObject({
		DIALOG_ID: identifier.optional(),
		CHAT_ID: identifier.optional(),
	}),
	'messages.send': z.strictObject({
		DIALOG_ID: identifier,
		MESSAGE: z.string(),
		ATTACH: map.optional(),
		KEYBOARD: map.optional(),
		MENU: map.optional(),
		SYSTEM: z.string().optional(),
		URL_PREVIEW: z.string().optional(),
		REPLY_ID: identifier.optional(),
	}),
	'messages.runBotCommand': z.strictObject({
		MESSAGE_ID: identifier,
		BOT_ID: identifier,
		COMMAND: z.string(),
		COMMAND_PARAMS: z.string().optional(),
	}),
	'messages.delete': z.strictObject({ MESSAGE_ID: identifier }),
	'messages.like': z.strictObject({
		MESSAGE_ID: identifier,
		ACTION: z.string().optional(),
	}),
	'messages.share': z.strictObject({
		MESSAGE_ID: identifier,
		DIALOG_ID: identifier,
		TYPE: z.string(),
	}),
	'messages.update': z.strictObject({
		MESSAGE_ID: identifier,
		MESSAGE: z.string().optional(),
		ATTACH: map.optional(),
		KEYBOARD: map.optional(),
		MENU: map.optional(),
		URL_PREVIEW: z.string().optional(),
		IS_EDITED: z.string().optional(),
	}),
	'notifications.answer': z.strictObject({
		NOTIFY_ID: identifier,
		ANSWER_TEXT: z.string(),
	}),
	'notifications.confirm': z.strictObject({
		NOTIFY_ID: identifier,
		NOTIFY_VALUE: z.string(),
	}),
	'notifications.delete': z.strictObject({
		ID: identifier.optional(),
		TAG: z.string().optional(),
		SUB_TAG: z.string().optional(),
		CLIENT_ID: identifier.optional(),
	}),
	'notifications.list': z.strictObject({
		LAST_ID: identifier.optional(),
		LAST_TYPE: identifier.optional(),
		LIMIT: identifier.optional(),
		CONVERT_TEXT: z.string().optional(),
	}),
	'notifications.search': z.strictObject({
		SEARCH_TEXT: z.string().optional(),
		SEARCH_TYPE: z.string().optional(),
		SEARCH_TYPES: z.array(value).optional(),
		SEARCH_DATE: z.string().optional(),
		SEARCH_DATE_FROM: z.string().optional(),
		SEARCH_DATE_TO: z.string().optional(),
		SEARCH_AUTHORS: z.array(value).optional(),
		GROUP_TAG: z.string().optional(),
		LAST_ID: identifier.optional(),
		LIMIT: identifier.optional(),
		CONVERT_TEXT: z.string().optional(),
	}),
	'notifications.sendPersonal': z.strictObject({
		USER_ID: identifier,
		MESSAGE: z.string(),
		MESSAGE_OUT: z.string().optional(),
		TAG: z.string().optional(),
		SUB_TAG: z.string().optional(),
		ATTACH: z.array(value).optional(),
	}),
	'notifications.markAllRead': z.strictObject({}),
	'notifications.markListRead': z.strictObject({
		IDS: z.array(value),
		ACTION: z.string().optional(),
	}),
	'notifications.setRead': z.strictObject({
		ID: identifier.optional(),
		ACTION: z.string().optional(),
		ONLY_CURRENT: z.string().optional(),
	}),
	'notifications.listTypes': z.strictObject({}),
	'notifications.sendSystem': z.strictObject({
		USER_ID: identifier,
		MESSAGE: z.string(),
		MESSAGE_OUT: z.string().optional(),
		TAG: z.string().optional(),
		SUB_TAG: z.string().optional(),
		ATTACH: z.array(value).optional(),
	}),
	'chats.search': z.strictObject({
		FIND: z.string().optional(),
		FIND_LINES: z.string().optional(),
		OFFSET: identifier.optional(),
		LIMIT: identifier.optional(),
	}),
	'chatDepartments.search': z.strictObject({
		FIND: z.string(),
		USER_DATA: z.string().optional(),
		OFFSET: identifier.optional(),
		LIMIT: identifier.optional(),
	}),
	'chats.listSearchHistory': z.strictObject({
		SKIP_OPENLINES: z.string().optional(),
		SKIP_CHAT: z.string().optional(),
		SKIP_DIALOG: z.string().optional(),
	}),
	'chatProfiles.search': z.strictObject({
		FIND: z.string(),
		BUSINESS: z.string().optional(),
		OFFSET: identifier.optional(),
		LIMIT: identifier.optional(),
	}),
	'chats.mute': z.strictObject({
		CHAT_ID: identifier.optional(),
		DIALOG_ID: identifier.optional(),
		MUTE: z.string().optional(),
	}),
	'dialogs.readAll': z.strictObject({}),
	'recentChats.hide': z.strictObject({ DIALOG_ID: identifier }),
	'recentChats.pin': z.strictObject({
		DIALOG_ID: identifier,
		PIN: z.string().optional(),
	}),
	'recentChats.unread': z.strictObject({
		DIALOG_ID: identifier,
		ACTION: z.string().optional(),
	}),
	'chatProfiles.get': z.strictObject({
		ID: identifier.optional(),
		AVATAR_HR: z.string().optional(),
	}),
	'chatProfiles.list': z.strictObject({
		ID: z.array(value),
		AVATAR_HR: z.string().optional(),
		RESULT_TYPE: z.string().optional(),
	}),
	'presence.get': z.strictObject({}),
	'presence.endAway': z.strictObject({}),
	'presence.startAway': z.strictObject({ AGO: identifier.optional() }),
	'presence.set': z.strictObject({ STATUS: z.string() }),
	'files.upload': z.strictObject({
		id: identifier,
		file: FileInputSchema,
		generateUniqueName: z.boolean().optional(),
	}),
	'files.uploadToStorage': z.strictObject({
		id: identifier,
		file: FileInputSchema,
		generateUniqueName: z.boolean().optional(),
	}),
	'files.uploadVersion': z.strictObject({
		id: identifier,
		file: FileInputSchema,
	}),
	'files.download': z.strictObject({ id: identifier }),
	'callFollowups.get': z.strictObject({
		callId: identifier,
		outcomeId: identifier.optional(),
		lastOutcomeId: identifier.optional(),
		select: z.array(z.string()).optional(),
		mentionFormat: z.enum(['bb', 'html', 'none']).optional(),
	}),
	'syncCallFollowups.get': z.strictObject({
		callId: identifier,
		select: z.array(z.string()).optional(),
		mentionFormat: z.enum(['bb', 'html', 'none']).optional(),
	}),
	'events.createWithAttendees': z
		.strictObject({
			type: z.string(),
			ownerId: identifier,
			from: z.string().optional(),
			to: z.string().optional(),
			from_ts: identifier.optional(),
			to_ts: identifier.optional(),
			section: identifier.optional(),
			auto_detect_section: z.string().optional(),
			name: z.string(),
			skip_time: z.string().optional(),
			timezone_from: z.string().optional(),
			timezone_to: z.string().optional(),
			description: z.string().optional(),
			color: z.string().optional(),
			text_color: z.string().optional(),
			accessibility: z.string().optional(),
			importance: z.string().optional(),
			private_event: z.string().optional(),
			rrule: map.optional(),
			is_meeting: z.string().optional(),
			location: z.string().optional(),
			doCheckOccupancy: z.string().optional(),
			remind: z.array(value).optional(),
			attendees: z.array(value).optional(),
			host: identifier.optional(),
			meeting: map.optional(),
			crm_fields: z.array(value).optional(),
		})
		.refine((v) => v.from !== undefined || v.from_ts !== undefined, {
			message: 'Give from or from_ts',
			path: ['from'],
		})
		.refine((v) => v.to !== undefined || v.to_ts !== undefined, {
			message: 'Give to or to_ts',
			path: ['to'],
		})
		.refine((v) => v.section !== undefined || v.auto_detect_section !== 'N', {
			message: 'Give a section, or leave auto_detect_section out',
			path: ['section'],
		}),
	'items.share': z.strictObject({
		entity: z
			.enum([
				'company',
				'contact',
				'contractorcompany',
				'contractorcontact',
				'deal',
				'documentcontact',
				'lead',
				'mycompany',
				'quote',
				'smartinvoice',
			])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		fields: z
			.strictObject({
				opened: z
					.boolean()
					.optional()
					.describe('true makes the record available to all users'),
				observersId: z
					.array(identifier)
					.optional()
					.describe('Every observer. Ones you leave out are removed'),
			})
			.refine((v) => Object.keys(v).length > 0, {
				message: 'Give opened or observersId',
			}),
		idempotencyKey: retryKey,
	}),
} as const;
export const bitrix24EndpointOutputSchemas = {
	'users.profile': z.looseObject({
		result: user,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'users.checkAccess': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'users.isAdmin': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityBindings.bind': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityBindings.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityBindings.move': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityBindings.unbind': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activities.complete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activities.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'emails.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'emails.getThread': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'emails.reply': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activities.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activities.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activities.reopen': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityCalls.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityCalls.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityCounters.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'emails.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'emails.send': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'itemActivities.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'openChannelChats.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'openChannelChats.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smsMessages.create': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smsFields.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smsMessages.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smsMessages.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smsMessages.getSendConfig': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smsMessages.send': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'todos.create': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'todos.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'todos.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'todos.update': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'addresses.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'addresses.create': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'addresses.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'addresses.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'addresses.update': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'leadAddresses.set': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'exceptions.create': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'exceptions.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'exceptions.excludeEntity': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'exceptionFields.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'exceptions.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'pipelines.create': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'pipelines.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'pipelines.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'pipelines.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'stages.create': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'stages.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'stages.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'stages.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'stages.replace': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'stages.update': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'pipelines.update': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'estimateStages.create': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'estimateStages.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'estimateStages.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'estimateStages.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'estimateStages.replace': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'estimateStages.update': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'emailTemplateFields.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'emailTemplates.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'emailTemplates.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'customFields.create': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'customFields.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'customFieldOptions.create': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'customFieldOptions.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'customFieldOptions.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'customFieldOptions.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'customFieldOptions.update': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'customFields.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'customFields.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'customFields.update': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fields.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requiredFields.clear': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requiredFields.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requiredFields.set': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'history.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'stageHistory.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'contacts.setPrimaryCompany': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'deals.convert': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'items.addFieldValue': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'items.create': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'items.count': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'items.copy': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'items.deleteFieldValue': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'items.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'duplicates.merge': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'items.get': z.looseObject({
		result: z.looseObject({ item: item }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'items.list': z.looseObject({
		result: z.looseObject({ items: z.array(item) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'permissionFields.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'permissions.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'items.setPrimaryContact': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'items.update': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'leads.convert': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'myCompanies.getBasics': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'myCompanies.listBasics': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'myCompanies.getDefault': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'myCompanies.setDefault': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'estimates.convert': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'leads.disable': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'leads.enable': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'leads.isEnabled': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'products.create': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'products.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'products.getAvailableForPayment': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'products.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'products.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'products.replace': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'products.update': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recurringItems.create': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recurringItems.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recurringItems.expose': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recurringItems.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recurringItems.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recurringItems.update': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recycleBinFields.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recycleBin.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recycleBin.restore': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'repeatSaleSegmentFields.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'repeatSaleSegments.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'bankDetails.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'clientDetails.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'clientDetails.set': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'myCompanyDetails.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'myCompanyDetails.set': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisites.create': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteAddresses.create': z.looseObject({
		result: z.looseObject({ id: map }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteAddresses.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteAddresses.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteAddresses.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteAddresses.update': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteBankDetails.create': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteBankDetails.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteBankDetails.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteBankDetails.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteBankDetails.update': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisites.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisites.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisites.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteTemplates.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteTemplates.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisites.update': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'settingFields.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'settings.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'settings.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'settings.set': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smartProcesses.create': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smartProcesses.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smartProcessFields.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smartProcesses.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smartProcesses.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smartProcesses.update': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'timelineComments.create': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'timelineComments.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'timelineComments.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'checklistItems.create': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'checklistItems.complete': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'checklistItems.deleteAll': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'checklistItems.delete': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'checklistItems.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'checklistItems.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'checklistItems.isActionAllowed': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'checklistItems.moveAfter': z.looseObject({
		result: z.null(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'checklistItems.renew': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'checklistItems.update': z.looseObject({
		result: z.null(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'timeEntries.create': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'timeEntries.delete': z.looseObject({
		result: z.null(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'timeEntries.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'timeEntries.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'timeEntries.isActionAllowed': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'timeEntries.update': z.looseObject({
		result: z.null(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskFlows.activate': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskFlows.create': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskFlows.delete': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskFlows.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskFlows.nameExists': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskFlows.pin': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskFlows.update': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskFlowMembers.list': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'dailyPlan.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskResults.addFromComment': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskResults.create': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskResults.addFromChatMessage': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskResults.deleteFromComment': z.looseObject({
		result: z.null(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskResults.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskResults.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskResults.update': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskStages.create': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskStages.canMoveTask': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskStages.delete': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskStages.list': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskStages.moveTask': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskStages.update': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.complete': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.defer': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.pause': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.renew': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.start': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskDependencies.create': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskDependencies.delete': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.getPermissions': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.create': z.looseObject({
		result: z.looseObject({ item: item }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.approve': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskMessageFields.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskMessages.send': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.getCounts': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.delegate': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.disapprove': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskFields.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskFields.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.attachFiles': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskGanttLinks.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.getPermissionsForUsers': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.get': z.looseObject({
		result: z.looseObject({ item: item }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskHistory.list': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.list': z.looseObject({
		result: z.looseObject({ items: z.array(item) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.update': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateChecklists.complete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateChecklists.get': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateChecklistItems.create': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateChecklistFiles.attach': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateChecklistFiles.detach': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateChecklistItems.collapse': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateChecklistItems.complete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateChecklistItems.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateChecklistItems.expand': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateChecklistItems.move': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateChecklistItems.renew': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateChecklistItems.update': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateChecklists.renew': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateChecklists.save': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'childTemplates.create': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'childTemplates.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'childTemplates.getIds': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'childTemplates.listByIds': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'childTemplates.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'templateRelatedTasks.create': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'templateRelatedTasks.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'templateRelatedTasks.listByIds': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'templateRelatedTasks.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplates.getPermissions': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplates.create': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplates.copy': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplates.listCrmItems': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplates.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateFiles.attach': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateFiles.detach': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateFiles.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplates.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateHistory.count': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateHistory.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplates.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplates.setRecurrence': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplates.saveFormDefaults': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateTasks.create': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplateTasks.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskTemplates.update': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'favoriteTasks.create': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'favoriteTasks.remove': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.mute': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.pin': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.startWatch': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.stopWatch': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.unmute': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.unpin': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'users.invite': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'users.current': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'users.listFields': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'users.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'users.search': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'users.update': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'attachedFiles.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'files.copyTo': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'files.delete': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'files.listVersions': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'files.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'files.trash': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'files.moveTo': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'files.rename': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'files.restoreFromVersion': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'files.restore': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'files.search': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.create': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.copyTo': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.delete': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.listChildren': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.trash': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.moveTo': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.rename': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.restore': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.shareToUser': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.listAccessLevels': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.createInStorage': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'storage.listChildren': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'storage.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'storage.listTypes': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'storage.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fileVersions.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'callFollowupFields.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'callFollowups.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'syncCallFollowupFields.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'syncCallFollowups.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calls.attachTranscription': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calls.finish': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calls.hide': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calls.register': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calls.findCustomer': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calls.show': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'lines.create': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'lines.delete': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'lines.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'lines.update': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'lines.listOutgoing': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'lines.getDefaultOutgoing': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'lines.setDefaultOutgoing': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'phoneUsers.activate': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'phoneUsers.deactivate': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'callbacks.start': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'automatedCalls.startWithSound': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'automatedCalls.startWithText': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'callHistory.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'automatedCalls.listVoices': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'availability.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'events.create': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'events.delete': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'events.get': z.looseObject({
		result: map.nullable(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'events.listUpcoming': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'events.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'events.update': z.looseObject({
		result: z.union([identifier, map]),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'meetingStatus.get': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'meetingStatus.set': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendars.create': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendars.delete': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendars.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendars.update': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarSettings.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarSettings.getForUser': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarSettings.setForUser': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarResources.create': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'resourceBookings.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarResources.delete': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarResources.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarResources.update': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chats.setOwner': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chats.updateColor': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chats.updateTitle': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chats.leave': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chatUsers.create': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chatUsers.delete': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chatUsers.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'dialogUsers.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chatDepartments.listColleagues': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chatDepartments.listEmployees': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chatDepartments.get': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chatDepartments.listManagers': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chats.create': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chats.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chats.getUnreadCounts': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'dialogs.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recentChats.listRecent': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recentChats.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'dialogMessages.list': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'dialogMessages.search': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'dialogs.read': z.looseObject({
		result: z.union([map, z.literal(false)]),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'dialogs.unread': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'dialogs.showTyping': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'messages.send': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'messages.runBotCommand': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'messages.delete': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'messages.like': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'messages.share': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'messages.update': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'notifications.answer': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'notifications.confirm': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'notifications.delete': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'notifications.list': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'notifications.search': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'notifications.sendPersonal': z.looseObject({
		result: z.union([identifier, z.literal(false)]),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'notifications.markAllRead': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'notifications.markListRead': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'notifications.setRead': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'notifications.listTypes': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'notifications.sendSystem': z.looseObject({
		result: z.union([identifier, z.literal(false)]),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chats.search': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chatDepartments.search': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chats.listSearchHistory': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chatProfiles.search': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chats.mute': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'dialogs.readAll': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recentChats.hide': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recentChats.pin': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recentChats.unread': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chatProfiles.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chatProfiles.list': z.looseObject({
		result: z.union([map, z.array(value)]),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'presence.get': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'presence.endAway': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'presence.startAway': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'presence.set': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'files.upload': z.looseObject({
		result: z.looseObject({ ID: identifier, NAME: z.string().nullish() }),
	}),
	'files.uploadToStorage': z.looseObject({
		result: z.looseObject({ ID: identifier, NAME: z.string().nullish() }),
	}),
	'files.uploadVersion': z.looseObject({
		result: z.looseObject({ ID: identifier, NAME: z.string().nullish() }),
	}),
	'files.download': FileOutputSchema,
	'callFollowups.get': z.looseObject({
		result: z.looseObject({ item: z.looseObject({ callId: identifier }) }),
	}),
	'syncCallFollowups.get': z.looseObject({
		result: z.looseObject({ item: z.looseObject({ callId: identifier }) }),
	}),
	'events.createWithAttendees': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'items.share': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
} as const;
