import { z } from 'zod';

/**
 * Local copies of Sender records. Subscribers are not stored: they are
 * people's email addresses and phone numbers. Records keep the fields
 * below; everything else (campaign HTML, reply-to addresses) is dropped.
 */

const Text = z.string().nullish();
const Num = z.number().nullish();

export const GroupEntity = z.object({
	id: z.string(),
	title: Text,
	recipient_count: Num,
	active_subscribers: Num,
	created: Text,
	modified: Text,
});

export const CampaignEntity = z.object({
	id: z.string(),
	title: Text,
	subject: Text,
	status: Text,
	schedule_time: Text,
	sent_time: Text,
	created: Text,
	modified: Text,
});

export const FieldEntity = z.object({
	id: z.string(),
	title: Text,
	type: Text,
	field_name: Text,
});

export const SegmentEntity = z.object({
	id: z.string(),
	name: Text,
	subscribers: Num,
	created: Text,
	modified: Text,
});

export const WorkflowEntity = z.object({
	id: z.string(),
	title: Text,
	status: Text,
	created: Text,
	modified: Text,
});

export const TransactionalCampaignEntity = z.object({
	id: z.string(),
	title: Text,
	subject: Text,
	created: Text,
	modified: Text,
});

export const WebhookEntity = z.object({
	id: z.string(),
	url: Text,
	topic: Text,
	status: Text,
});

/** The entity schema of each local table, for the generic save step. */
export const SenderEntities = {
	groups: GroupEntity,
	campaigns: CampaignEntity,
	fields: FieldEntity,
	segments: SegmentEntity,
	workflows: WorkflowEntity,
	transactionalCampaigns: TransactionalCampaignEntity,
	webhooks: WebhookEntity,
} as const;

export type SenderTable = keyof typeof SenderEntities;
