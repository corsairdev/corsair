import { z } from 'zod';

/**
 * Local copies of SendFox records. Contacts are not stored: they are
 * people's email addresses. Unknown fields (campaign HTML and the like) are
 * dropped.
 */

const Text = z.string().nullish();
const Num = z.number().nullish();

export const ListEntity = z.object({
	id: z.string(),
	name: Text,
	created_at: Text,
	updated_at: Text,
});

export const CampaignEntity = z.object({
	id: z.string(),
	title: Text,
	subject: Text,
	scheduled_at: Text,
	sent_at: Text,
	created_at: Text,
	updated_at: Text,
});

export const FormEntity = z.object({
	id: z.string(),
	title: Text,
	created_at: Text,
	updated_at: Text,
});

export const AutomationEntity = z.object({
	id: z.string(),
	title: Text,
	active: z.union([z.boolean(), z.number()]).nullish(),
	created_at: Text,
	updated_at: Text,
});

export const ContactTagEntity = z.object({
	id: z.string(),
	name: Text,
	color: Text,
	contacts_count: Num,
});

export const FieldEntity = z.object({
	id: z.string(),
	label: Text,
	name: Text,
	type: Text,
});

/** The entity schema of each local table, for the generic save step. */
export const SendfoxEntities = {
	lists: ListEntity,
	campaigns: CampaignEntity,
	forms: FormEntity,
	automations: AutomationEntity,
	contactTags: ContactTagEntity,
	fields: FieldEntity,
} as const;

export type SendfoxTable = keyof typeof SendfoxEntities;
