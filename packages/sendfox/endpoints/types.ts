import { z } from 'zod';

export const RecordSchema = z.object({
	id: z.string().min(1),
});

export const RecordsResultSchema = z.object({
	records: z.array(RecordSchema),
});
export type RecordsResult = z.infer<typeof RecordsResultSchema>;

export const ContactsCreateInput = z.object({
	body: z.record(z.string(), z.unknown()).optional(),
});

export const ListsCreateInput = z.object({
	body: z.record(z.string(), z.unknown()).optional(),
});

export const ListsRemoveContactInput = z.object({
	list_id: z.string().min(1),
	contact_id: z.string().min(1),
});

export const AutomationsListInput = z.object({});

export const CampaignsGetInput = z.object({
	campaign_id: z.string().min(1),
});

export const CampaignsListInput = z.object({});

export const FieldsGetInput = z.object({});

export const ContactsGetByEmailInput = z.object({
	email: z.string().min(1),
});

export const ContactsGetInput = z.object({
	contact_id: z.string().min(1),
});

export const ContactsListInput = z.object({});

export const ListsContactsInput = z.object({
	list_id: z.string().min(1),
});

export const AccountMeInput = z.object({});

export const FormsListInput = z.object({});

export const ListsGetInput = z.object({
	list_id: z.string().min(1),
});

export const ListsListInput = z.object({});

export const FieldsListInput = z.object({});

export const ContactsUnsubscribedInput = z.object({});

export const ContactsUnsubscribeInput = z.object({
	body: z.record(z.string(), z.unknown()).optional(),
});

export const EndpointInputSchemas = {
	'contacts.create': ContactsCreateInput,
	'lists.create': ListsCreateInput,
	'lists.removeContact': ListsRemoveContactInput,
	'automations.list': AutomationsListInput,
	'campaigns.get': CampaignsGetInput,
	'campaigns.list': CampaignsListInput,
	'fields.get': FieldsGetInput,
	'contacts.getByEmail': ContactsGetByEmailInput,
	'contacts.get': ContactsGetInput,
	'contacts.list': ContactsListInput,
	'lists.contacts': ListsContactsInput,
	'account.me': AccountMeInput,
	'forms.list': FormsListInput,
	'lists.get': ListsGetInput,
	'lists.list': ListsListInput,
	'fields.list': FieldsListInput,
	'contacts.unsubscribed': ContactsUnsubscribedInput,
	'contacts.unsubscribe': ContactsUnsubscribeInput,
} as const;

export const EndpointOutputSchemas = {
	'contacts.create': RecordsResultSchema,
	'lists.create': RecordsResultSchema,
	'lists.removeContact': RecordsResultSchema,
	'automations.list': RecordsResultSchema,
	'campaigns.get': RecordsResultSchema,
	'campaigns.list': RecordsResultSchema,
	'fields.get': RecordsResultSchema,
	'contacts.getByEmail': RecordsResultSchema,
	'contacts.get': RecordsResultSchema,
	'contacts.list': RecordsResultSchema,
	'lists.contacts': RecordsResultSchema,
	'account.me': RecordsResultSchema,
	'forms.list': RecordsResultSchema,
	'lists.get': RecordsResultSchema,
	'lists.list': RecordsResultSchema,
	'fields.list': RecordsResultSchema,
	'contacts.unsubscribed': RecordsResultSchema,
	'contacts.unsubscribe': RecordsResultSchema,
} as const;
