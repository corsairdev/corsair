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
	'users.access': z.strictObject({ ACCESS: z.array(value).optional() }),
	'users.admin': z.strictObject({}),
	'activityBinding.bind': z.strictObject({
		activityId: identifier,
		parent: map,
		idempotencyKey: retryKey,
	}),
	'activityBinding.list': z.strictObject({
		filter: z.array(value),
		pagination: page.optional(),
	}),
	'activityBinding.move': z.strictObject({
		activityId: identifier,
		from: map,
		to: map,
		idempotencyKey: retryKey,
	}),
	'activityBinding.unbind': z.strictObject({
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
	'activityEmail.get': z.strictObject({
		id: identifier,
		select: z.array(value).optional(),
	}),
	'activityEmail.getThread': z.strictObject({ id: identifier }),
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
	'activityCall.get': z.strictObject({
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
	'activityCall.list': z.strictObject({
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
	'itemActivities.complete': z.strictObject({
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
		idempotencyKey: retryKey,
	}),
	'activityCounter.list': z.strictObject({
		entity: z
			.enum(['company', 'contact', 'deal', 'lead', 'quote', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		filter: z.array(value).optional(),
	}),
	'itemActivities.delete': z.strictObject({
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
		idempotencyKey: retryKey,
	}),
	'activityEmail.list': z.strictObject({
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
	'activityEmail.send': z.strictObject({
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
	'itemActivities.get': z.strictObject({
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
	'activityOpenLine.get': z.strictObject({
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
	'activityOpenLine.list': z.strictObject({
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
	'activitySms.create': z.strictObject({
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
	'activitySmsField.get': z.strictObject({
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
		name: z.string(),
		select: z.array(value).optional(),
	}),
	'activitySmsField.list': z.strictObject({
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
	'activitySms.get': z.strictObject({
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
	'activitySms.list': z.strictObject({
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
	'activitySms.getSendConfig': z.strictObject({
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
	'activitySms.send': z.strictObject({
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
	'todos.create': z.strictObject({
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
	'todos.update': z.strictObject({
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
	}),
	'itemActivities.reopen': z.strictObject({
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
		idempotencyKey: retryKey,
	}),
	'address.list': z.strictObject({
		select: z.array(value).optional(),
		filter: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'address.create': z.strictObject({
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
	'address.delete': z.strictObject({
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
	'address.get': z.strictObject({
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
	'address.update': z.strictObject({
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
	'leadAddress.set': z.strictObject({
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
	'exceptionsField.get': z.strictObject({
		name: z.string(),
		select: z.array(value).optional(),
	}),
	'exceptionsField.list': z.strictObject({ select: z.array(value).optional() }),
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
	'quoteStage.create': z.strictObject({
		fields: map,
		idempotencyKey: retryKey,
	}),
	'quoteStage.delete': z.strictObject({
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'quoteStage.get': z.strictObject({
		id: identifier,
		select: z.array(value).optional(),
	}),
	'quoteStage.list': z.strictObject({
		select: z.array(value).optional(),
		pagination: page.optional(),
	}),
	'quoteStage.replace': z.strictObject({
		stages: z.array(value),
		idempotencyKey: retryKey,
	}),
	'quoteStage.update': z.strictObject({
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'emailTemplateField.get': z.strictObject({
		name: z.string(),
		select: z.array(value).optional(),
	}),
	'emailTemplateField.list': z.strictObject({
		select: z.array(value).optional(),
	}),
	'emailTemplate.get': z.strictObject({ id: identifier }),
	'emailTemplate.list': z.strictObject({
		filter: z.array(value),
		select: z.array(value).optional(),
		pagination: page.optional(),
	}),
	'fieldCustom.create': z.strictObject({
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
	'fieldCustom.delete': z.strictObject({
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
	'fieldCustomEnum.create': z.strictObject({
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
	'fieldCustomEnum.delete': z.strictObject({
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
	'fieldCustomEnum.get': z.strictObject({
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
	'fieldCustomEnum.list': z.strictObject({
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
	'fieldCustomEnum.update': z.strictObject({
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
	'fieldCustom.get': z.strictObject({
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
	'fieldCustom.list': z.strictObject({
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
	'fieldCustom.update': z.strictObject({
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
	'fields.get': z.strictObject({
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
		name: z.string(),
		select: z.array(value).optional(),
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
	'fieldRequired.clear': z.strictObject({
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
	'fieldRequired.get': z.strictObject({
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
	'fieldRequired.set': z.strictObject({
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
	'contact.setPrimaryCompany': z.strictObject({
		id: identifier,
		companyId: identifier,
		idempotencyKey: retryKey,
	}),
	'deal.convert': z.strictObject({
		id: identifier,
		entityTypeIds: z.array(value),
		fields: map.optional(),
		userFieldsSync: z.string().optional(),
		idempotencyKey: retryKey,
	}),
	'items.addFieldValue': z.strictObject({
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
	'items.create': z.strictObject({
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
	}),
	'items.createBasic': z
		.strictObject({
			entity: z.enum(['deal', 'company', 'lead', 'contact']),
			fields: z
				.strictObject({
					title: z.string().optional(),
					name: z.string().optional(),
					lastName: z.string().optional(),
					comments: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
			idempotencyKey: retryKey,
		})
		.refine(
			(v) =>
				v.entity === 'contact'
					? Boolean(v.fields.name || v.fields.lastName)
					: Boolean(v.fields.title),
			{ path: ['fields'] },
		),
	'items.aggregate': z.strictObject({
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
	'items.copy': z.strictObject({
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
	}),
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
	'duplicate.merge': z.strictObject({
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
	'permissionsField.get': z.strictObject({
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
		name: z.string(),
		select: z.array(value).optional(),
	}),
	'permissionsField.list': z.strictObject({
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
	'items.update': z.strictObject({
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
	}),
	'items.editDetails': z.strictObject({
		entity: z.enum(['deal', 'company', 'lead', 'contact']),
		id: identifier,
		fields: z
			.strictObject({
				title: z.string().optional(),
				name: z.string().optional(),
				lastName: z.string().optional(),
				comments: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
		idempotencyKey: retryKey,
	}),
	'lead.convert': z.strictObject({
		id: identifier,
		entityTypeIds: z.array(value).optional(),
		categoryId: identifier.optional(),
		contactId: identifier.optional(),
		companyId: identifier.optional(),
		fields: map.optional(),
		userFieldsSync: z.string().optional(),
		idempotencyKey: retryKey,
	}),
	'myCompanyBasic.get': z.strictObject({
		id: identifier,
		select: z.array(value).optional(),
	}),
	'myCompanyBasic.list': z.strictObject({
		select: z.array(value).optional(),
		filter: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'myCompany.getDefault': z.strictObject({}),
	'myCompany.setDefault': z.strictObject({
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'quote.convert': z.strictObject({
		id: identifier,
		entityTypeId: identifier,
		idempotencyKey: retryKey,
	}),
	'lead.disable': z.strictObject({ idempotencyKey: retryKey }),
	'lead.enable': z.strictObject({ idempotencyKey: retryKey }),
	'lead.isEnabled': z.strictObject({}),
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
	'recurring.create': z.strictObject({
		entity: z
			.enum(['deal', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		fields: map,
		idempotencyKey: retryKey,
	}),
	'recurring.delete': z.strictObject({
		entity: z
			.enum(['deal', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'recurring.expose': z.strictObject({
		entity: z
			.enum(['deal', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		idempotencyKey: retryKey,
	}),
	'recurring.get': z.strictObject({
		entity: z
			.enum(['deal', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		select: z.array(value).optional(),
	}),
	'recurring.list': z.strictObject({
		entity: z
			.enum(['deal', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		select: z.array(value).optional(),
		filter: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'recurring.update': z.strictObject({
		entity: z
			.enum(['deal', 'smartinvoice'])
			.or(z.string().regex(/^smartprocess[1-9]\d*$/)),
		id: identifier,
		fields: map,
		idempotencyKey: retryKey,
	}),
	'recycleBinField.get': z.strictObject({
		name: z.string(),
		select: z.array(value).optional(),
	}),
	'recycleBinField.list': z.strictObject({ select: z.array(value).optional() }),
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
	'repeatSaleSegmentField.get': z.strictObject({
		name: z.string(),
		select: z.array(value).optional(),
	}),
	'repeatSaleSegmentField.list': z.strictObject({
		select: z.array(value).optional(),
	}),
	'repeatSaleSegment.list': z.strictObject({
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
	'requisite.create': z.strictObject({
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
	'requisiteAddress.create': z.strictObject({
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
	'requisiteAddress.delete': z.strictObject({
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
	'requisiteAddress.get': z.strictObject({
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
	'requisiteAddress.list': z.strictObject({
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
	'requisiteAddress.update': z.strictObject({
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
	'requisite.delete': z.strictObject({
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
	'requisite.get': z.strictObject({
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
	'requisite.list': z.strictObject({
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
	'requisitePreset.get': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		id: identifier,
	}),
	'requisitePreset.list': z.strictObject({
		entity: z.enum([
			'company',
			'contact',
			'contractorcompany',
			'contractorcontact',
			'documentcontact',
		]),
		order: map.optional(),
	}),
	'requisite.update': z.strictObject({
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
	'settingsField.get': z.strictObject({
		name: z.string(),
		select: z.array(value).optional(),
	}),
	'settingsField.list': z.strictObject({ select: z.array(value).optional() }),
	'settings.get': z.strictObject({ id: identifier }),
	'settings.list': z.strictObject({}),
	'settings.set': z.strictObject({
		id: identifier,
		value: z.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])]),
		idempotencyKey: retryKey,
	}),
	'smartProcess.create': z.strictObject({
		fields: map,
		idempotencyKey: retryKey,
	}),
	'smartProcess.delete': z.strictObject({
		entityTypeId: identifier,
		idempotencyKey: retryKey,
	}),
	'smartProcessField.get': z.strictObject({
		name: z.string(),
		select: z.array(value).optional(),
	}),
	'smartProcessField.list': z.strictObject({
		select: z.array(value).optional(),
	}),
	'smartProcess.get': z.strictObject({ entityTypeId: identifier }),
	'smartProcess.list': z.strictObject({
		select: z.array(value).optional(),
		filter: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
	}),
	'smartProcess.update': z.strictObject({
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
	'taskPlanner.list': z.strictObject({}),
	'tasksTaskResult.addFromComment': z.strictObject({
		commentId: identifier,
		params: map.optional(),
	}),
	'tasksTaskResult.addfromchatmessage': z.strictObject({ fields: map }),
	'tasksTaskResult.deleteFromComment': z.strictObject({
		commentId: identifier,
	}),
	'tasksTaskResult.delete': z.strictObject({ id: identifier }),
	'tasksTaskResult.list': z.strictObject({
		order: map.optional(),
		filter: z.array(value),
		select: z.array(value).optional(),
		pagination: page.optional(),
	}),
	'tasksTaskResult.update': z.strictObject({ id: identifier, fields: map }),
	'taskStages.create': z.strictObject({
		fields: map,
		isAdmin: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
	}),
	'taskStages.canmovetask': z.strictObject({
		entityId: identifier,
		entityType: z.string(),
	}),
	'taskStages.delete': z.strictObject({
		id: identifier,
		isAdmin: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
	}),
	'taskStages.get': z.strictObject({
		entityId: identifier,
		numeric: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
		isAdmin: z
			.union([z.boolean(), z.literal(['Y', 'N', 1, 0, '1', '0'])])
			.optional(),
	}),
	'taskStages.movetask': z.strictObject({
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
	'taskDependence.create': z.strictObject({
		taskIdFrom: identifier,
		taskIdTo: identifier,
		linkType: identifier,
	}),
	'taskDependence.delete': z.strictObject({
		taskIdFrom: identifier,
		taskIdTo: identifier,
	}),
	'tasksTaskAccess.get': z.strictObject({ id: identifier }),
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
	'tasksTaskChatMessageField.get': z.strictObject({
		name: z.string(),
		select: z.array(value).optional(),
	}),
	'tasksTaskChatMessageField.list': z.strictObject({
		select: z.array(value).optional(),
	}),
	'taskMessages.send': z.strictObject({
		fields: z
			.looseObject({ taskId: identifier, text: z.string() })
			.catchall(value),
	}),
	'tasksTaskCounters.get': z.strictObject({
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
	'tasksTaskGanttLink.list': z.strictObject({
		filter: z.array(value),
		select: z.array(value).optional(),
		pagination: page.optional(),
	}),
	'tasks.get': z.strictObject({
		id: identifier,
		select: z.array(z.string()).min(1).optional(),
	}),
	'tasksTaskHistory.list': z.strictObject({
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
	'tasksTaskFavorite.create': z.strictObject({ taskId: identifier }),
	'tasksTaskFavorite.remove': z.strictObject({ taskId: identifier }),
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
	'users.fields': z.strictObject({}),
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
	'diskAttachedObject.get': z.strictObject({ id: identifier }),
	'files.copyTo': z.strictObject({
		id: identifier,
		targetFolderId: identifier,
	}),
	'files.delete': z.strictObject({ id: identifier }),
	'files.getVersions': z.strictObject({
		id: identifier,
		filter: map.optional(),
		start: identifier.optional(),
	}),
	'files.get': z.strictObject({ id: identifier }),
	'files.markDeleted': z.strictObject({ id: identifier }),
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
	'folders.addSubFolder': z.strictObject({
		id: identifier,
		data: map,
		rights: z.array(value).optional(),
	}),
	'folders.copyTo': z.strictObject({
		id: identifier,
		targetFolderId: identifier,
	}),
	'folders.deleteTree': z.strictObject({ id: identifier }),
	'folders.getChildren': z.strictObject({
		id: identifier,
		filter: map.optional(),
		order: map.optional(),
		start: identifier.optional(),
	}),
	'folders.get': z.strictObject({ id: identifier }),
	'folders.markDeleted': z.strictObject({ id: identifier }),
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
	'diskRights.getTasks': z.strictObject({}),
	'storage.addFolder': z.strictObject({
		id: identifier,
		data: map,
		rights: z.array(value).optional(),
	}),
	'storage.getChildren': z.strictObject({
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
	'storage.getTypes': z.strictObject({}),
	'storage.get': z.strictObject({ id: identifier }),
	'diskVersion.get': z.strictObject({ id: identifier }),
	'callFollowupField.get': z.strictObject({
		name: z.string(),
		select: z.array(value).optional(),
	}),
	'callFollowupField.list': z.strictObject({
		select: z.array(value).optional(),
	}),
	'callFollowup.list': z.strictObject({
		filter: map,
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
		mentionFormat: z.string().optional(),
	}),
	'syncconnectorFollowupField.get': z.strictObject({
		name: z.string(),
		select: z.array(value).optional(),
	}),
	'syncconnectorFollowupField.list': z.strictObject({
		select: z.array(value).optional(),
	}),
	'syncconnectorFollowup.list': z.strictObject({
		filter: map,
		select: z.array(value).optional(),
		order: map.optional(),
		pagination: page.optional(),
		mentionFormat: z.string().optional(),
	}),
	'telephonyCall.attachTranscription': z.strictObject({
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
	'calls.searchCrmEntities': z.strictObject({ PHONE_NUMBER: z.string() }),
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
	'lines.get': z.strictObject({}),
	'lines.update': z.strictObject({
		NUMBER: z.string(),
		NAME: z.string().optional(),
		CRM_AUTO_CREATE: z.string().optional(),
	}),
	'voximplantLine.get': z.strictObject({}),
	'voximplantLineOutgoing.get': z.strictObject({}),
	'voximplantLineOutgoing.set': z.strictObject({ LINE_ID: identifier }),
	'voximplantUser.activatePhone': z.strictObject({ USER_ID: identifier }),
	'voximplantUser.deactivatePhone': z.strictObject({ USER_ID: identifier }),
	'voximplantCallback.start': z.strictObject({
		FROM_LINE: z.string(),
		TO_NUMBER: z.string(),
		TEXT_TO_PRONOUNCE: z.string(),
		VOICE: z.string().optional(),
	}),
	'voximplantInfoCall.startWithSound': z.strictObject({
		FROM_LINE: z.string(),
		TO_NUMBER: z.string(),
		URL: z.string(),
	}),
	'voximplantInfoCall.startWithText': z.strictObject({
		FROM_LINE: z.string(),
		TO_NUMBER: z.string(),
		TEXT_TO_PRONOUNCE: z.string(),
		VOICE: z.string().optional(),
	}),
	'voximplantStatistic.get': z.strictObject({
		FILTER: map.optional(),
		SORT: z.string().optional(),
		ORDER: z.string().optional(),
		start: identifier.optional(),
	}),
	'voximplantTtsVoices.get': z.strictObject({}),
	'calendarAccessibility.get': z.strictObject({
		users: z.array(value),
		from: z.string(),
		to: z.string(),
	}),
	'events.create': z.strictObject({
		type: z.string(),
		ownerId: identifier,
		from: z.string(),
		to: z.string(),
		from_ts: identifier.optional(),
		to_ts: identifier.optional(),
		section: identifier,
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
	}),
	'events.delete': z.strictObject({ id: identifier }),
	'events.get': z.strictObject({ id: identifier }),
	'calendarEventGet.nearest': z.strictObject({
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
	'calendarMeetingStatus.get': z.strictObject({ eventId: identifier }),
	'calendarMeetingStatus.set': z.strictObject({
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
	'calendars.get': z.strictObject({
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
	'calendarUserSettings.get': z.strictObject({}),
	'calendarUserSettings.set': z.strictObject({ settings: map }),
	'calendarResource.create': z.strictObject({ name: z.string() }),
	'calendarResourceBooking.list': z.strictObject({ filter: map }),
	'calendarResource.delete': z.strictObject({ resourceId: identifier }),
	'calendarResource.update': z.strictObject({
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
	'imChatUser.create': z.strictObject({
		CHAT_ID: identifier,
		DIALOG_ID: identifier.optional(),
		USERS: z.array(value),
		HIDE_HISTORY: z.string().optional(),
	}),
	'imChatUser.delete': z.strictObject({
		CHAT_ID: identifier,
		DIALOG_ID: identifier.optional(),
		USER_ID: identifier,
	}),
	'imChatUser.list': z.strictObject({
		CHAT_ID: identifier,
		DIALOG_ID: identifier.optional(),
	}),
	'imDialogUsers.list': z.strictObject({
		DIALOG_ID: identifier,
		SKIP_EXTERNAL: z.string().optional(),
		SKIP_EXTERNAL_EXCEPT_TYPES: z.string().optional(),
		LIMIT: identifier.optional(),
		LAST_ID: identifier.optional(),
		OFFSET: identifier.optional(),
	}),
	'imDepartmentColleagues.list': z.strictObject({
		USER_DATA: z.string().optional(),
		OFFSET: identifier.optional(),
		LIMIT: identifier.optional(),
	}),
	'imDepartmentEmployees.get': z.strictObject({
		ID: z.array(value),
		USER_DATA: z.string().optional(),
	}),
	'imDepartment.get': z.strictObject({
		ID: z.array(value),
		USER_DATA: z.string().optional(),
	}),
	'imDepartmentManagers.get': z.strictObject({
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
	'imCounters.get': z.strictObject({
		ONLY_COUNTER: z.string().optional(),
		JSON: z.string().optional(),
	}),
	'dialogs.get': z.strictObject({ DIALOG_ID: identifier }),
	'recentChats.get': z.strictObject({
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
	'dialogs.writing': z.strictObject({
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
	'messages.command': z.strictObject({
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
	'imNotify.answer': z.strictObject({
		NOTIFY_ID: identifier,
		ANSWER_TEXT: z.string(),
	}),
	'imNotify.confirm': z.strictObject({
		NOTIFY_ID: identifier,
		NOTIFY_VALUE: z.string(),
	}),
	'imNotify.delete': z.strictObject({
		ID: identifier.optional(),
		TAG: z.string().optional(),
		SUB_TAG: z.string().optional(),
		CLIENT_ID: identifier.optional(),
	}),
	'imNotify.get': z.strictObject({
		LAST_ID: identifier.optional(),
		LAST_TYPE: identifier.optional(),
		LIMIT: identifier.optional(),
		CONVERT_TEXT: z.string().optional(),
	}),
	'imNotifyHistory.search': z.strictObject({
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
	'imNotifyPersonal.create': z.strictObject({
		USER_ID: identifier,
		MESSAGE: z.string(),
		MESSAGE_OUT: z.string().optional(),
		TAG: z.string().optional(),
		SUB_TAG: z.string().optional(),
		ATTACH: z.array(value).optional(),
	}),
	'imNotifyRead.list': z.strictObject({
		IDS: z.array(value),
		ACTION: z.string().optional(),
	}),
	'imNotify.read': z.strictObject({
		ID: identifier.optional(),
		ACTION: z.string().optional(),
		ONLY_CURRENT: z.string().optional(),
	}),
	'imNotifySystem.create': z.strictObject({
		USER_ID: identifier,
		MESSAGE: z.string(),
		MESSAGE_OUT: z.string().optional(),
		TAG: z.string().optional(),
		SUB_TAG: z.string().optional(),
		ATTACH: z.array(value).optional(),
	}),
	'imSearchChat.list': z.strictObject({
		FIND: z.string().optional(),
		FIND_LINES: z.string().optional(),
		OFFSET: identifier.optional(),
		LIMIT: identifier.optional(),
	}),
	'imSearchDepartment.list': z.strictObject({
		FIND: z.string(),
		USER_DATA: z.string().optional(),
		OFFSET: identifier.optional(),
		LIMIT: identifier.optional(),
	}),
	'imSearchUser.list': z.strictObject({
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
	'imDialogRead.all': z.strictObject({}),
	'recentChats.hide': z.strictObject({ DIALOG_ID: identifier }),
	'recentChats.pin': z.strictObject({
		DIALOG_ID: identifier,
		PIN: z.string().optional(),
	}),
	'recentChats.unread': z.strictObject({
		DIALOG_ID: identifier,
		ACTION: z.string().optional(),
	}),
	'imUser.get': z.strictObject({
		ID: identifier.optional(),
		AVATAR_HR: z.string().optional(),
	}),
	'imUserList.get': z.strictObject({
		ID: z.array(value),
		AVATAR_HR: z.string().optional(),
		RESULT_TYPE: z.string().optional(),
	}),
	'imUserStatusIdle.start': z.strictObject({ AGO: identifier.optional() }),
	'imUserStatus.set': z.strictObject({ STATUS: z.string() }),
} as const;
export const bitrix24EndpointOutputSchemas = {
	'users.profile': z.looseObject({
		result: user,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'users.access': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'users.admin': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityBinding.bind': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityBinding.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityBinding.move': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityBinding.unbind': z.looseObject({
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
	'activityEmail.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityEmail.getThread': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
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
	'activityCall.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityCall.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'itemActivities.complete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityCounter.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'itemActivities.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityEmail.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityEmail.send': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'itemActivities.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'itemActivities.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityOpenLine.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activityOpenLine.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activitySms.create': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activitySmsField.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activitySmsField.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activitySms.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activitySms.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activitySms.getSendConfig': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'activitySms.send': z.looseObject({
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
	'itemActivities.reopen': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'address.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'address.create': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'address.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'address.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'address.update': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'leadAddress.set': z.looseObject({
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
	'exceptionsField.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'exceptionsField.list': z.looseObject({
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
	'quoteStage.create': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'quoteStage.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'quoteStage.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'quoteStage.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'quoteStage.replace': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'quoteStage.update': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'emailTemplateField.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'emailTemplateField.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'emailTemplate.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'emailTemplate.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fieldCustom.create': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fieldCustom.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fieldCustomEnum.create': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fieldCustomEnum.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fieldCustomEnum.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fieldCustomEnum.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fieldCustomEnum.update': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fieldCustom.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fieldCustom.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fieldCustom.update': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fields.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fields.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fieldRequired.clear': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fieldRequired.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'fieldRequired.set': z.looseObject({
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
	'contact.setPrimaryCompany': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'deal.convert': z.looseObject({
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
	'items.createBasic': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'items.aggregate': z.looseObject({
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
	'duplicate.merge': z.looseObject({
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
	'permissionsField.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'permissionsField.list': z.looseObject({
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
	'items.editDetails': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'lead.convert': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'myCompanyBasic.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'myCompanyBasic.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'myCompany.getDefault': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'myCompany.setDefault': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'quote.convert': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'lead.disable': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'lead.enable': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'lead.isEnabled': z.looseObject({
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
	'recurring.create': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recurring.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recurring.expose': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recurring.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recurring.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recurring.update': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recycleBinField.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recycleBinField.list': z.looseObject({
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
	'repeatSaleSegmentField.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'repeatSaleSegmentField.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'repeatSaleSegment.list': z.looseObject({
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
	'requisite.create': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteAddress.create': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteAddress.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteAddress.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteAddress.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisiteAddress.update': z.looseObject({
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
	'requisite.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisite.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisite.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisitePreset.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisitePreset.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'requisite.update': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'settingsField.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'settingsField.list': z.looseObject({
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
	'smartProcess.create': z.looseObject({
		result: z.looseObject({ id: identifier }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smartProcess.delete': z.looseObject({
		result: z.looseObject({ result: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smartProcessField.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smartProcessField.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smartProcess.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smartProcess.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'smartProcess.update': z.looseObject({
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
	'taskPlanner.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasksTaskResult.addFromComment': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasksTaskResult.addfromchatmessage': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasksTaskResult.deleteFromComment': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasksTaskResult.delete': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasksTaskResult.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasksTaskResult.update': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskStages.create': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskStages.canmovetask': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskStages.delete': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskStages.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskStages.movetask': z.looseObject({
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
	'taskDependence.create': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskDependence.delete': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasksTaskAccess.get': z.looseObject({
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
	'tasksTaskChatMessageField.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasksTaskChatMessageField.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'taskMessages.send': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasksTaskCounters.get': z.looseObject({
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
	'tasksTaskGanttLink.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasks.get': z.looseObject({
		result: z.looseObject({ item: item }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasksTaskHistory.list': z.looseObject({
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
	'tasksTaskFavorite.create': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'tasksTaskFavorite.remove': z.looseObject({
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
	'users.fields': z.looseObject({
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
	'diskAttachedObject.get': z.looseObject({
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
	'files.getVersions': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'files.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'files.markDeleted': z.looseObject({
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
	'folders.addSubFolder': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.copyTo': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.deleteTree': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.getChildren': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'folders.markDeleted': z.looseObject({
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
	'diskRights.getTasks': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'storage.addFolder': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'storage.getChildren': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'storage.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'storage.getTypes': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'storage.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'diskVersion.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'callFollowupField.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'callFollowupField.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'callFollowup.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'syncconnectorFollowupField.get': z.looseObject({
		result: z.looseObject({ item: value }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'syncconnectorFollowupField.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'syncconnectorFollowup.list': z.looseObject({
		result: z.looseObject({ items: z.array(value) }),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'telephonyCall.attachTranscription': z.looseObject({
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
	'calls.searchCrmEntities': z.looseObject({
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
	'lines.get': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'lines.update': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'voximplantLine.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'voximplantLineOutgoing.get': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'voximplantLineOutgoing.set': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'voximplantUser.activatePhone': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'voximplantUser.deactivatePhone': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'voximplantCallback.start': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'voximplantInfoCall.startWithSound': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'voximplantInfoCall.startWithText': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'voximplantStatistic.get': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'voximplantTtsVoices.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarAccessibility.get': z.looseObject({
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
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarEventGet.nearest': z.looseObject({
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
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarMeetingStatus.get': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarMeetingStatus.set': z.looseObject({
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
	'calendars.get': z.looseObject({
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
	'calendarUserSettings.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarUserSettings.set': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarResource.create': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarResourceBooking.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarResource.delete': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'calendarResource.update': z.looseObject({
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
	'imChatUser.create': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imChatUser.delete': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imChatUser.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imDialogUsers.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imDepartmentColleagues.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imDepartmentEmployees.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imDepartment.get': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imDepartmentManagers.get': z.looseObject({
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
	'imCounters.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'dialogs.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'recentChats.get': z.looseObject({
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
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'dialogs.unread': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'dialogs.writing': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'messages.send': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'messages.command': z.looseObject({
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
	'imNotify.answer': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imNotify.confirm': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imNotify.delete': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imNotify.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imNotifyHistory.search': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imNotifyPersonal.create': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imNotifyRead.list': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imNotify.read': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imNotifySystem.create': z.looseObject({
		result: identifier,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imSearchChat.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imSearchDepartment.list': z.looseObject({
		result: z.array(value),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imSearchUser.list': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'chats.mute': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imDialogRead.all': z.looseObject({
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
	'imUser.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imUserList.get': z.looseObject({
		result: map,
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imUserStatusIdle.start': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
	'imUserStatus.set': z.looseObject({
		result: z.boolean(),
		next: identifier.nullish(),
		total: identifier.nullish(),
	}),
} as const;
