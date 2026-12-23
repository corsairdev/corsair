import { z } from 'zod';

// Stored: ids, pipeline state, and the titles and names of leads, client
// folders, prospecting lists and teams (usually company or team names), so
// rows can be found by name. Not stored: lead descriptions, contact emails,
// phone numbers, people's names and comments.

export const LeadEntity = z.object({
	id: z.string().min(1),
	title: z.string().optional(),
	status: z.string().optional(),
	step: z.string().optional(),
	stepId: z.string().optional(),
	amount: z.number().optional(),
	currency: z.string().optional(),
	userId: z.string().optional(),
	clientFolderId: z.string().optional(),
	updatedAt: z.string().optional(),
});
export type LeadEntity = z.infer<typeof LeadEntity>;

export const ClientFolderEntity = z.object({
	id: z.string().min(1),
	name: z.string().optional(),
	isActive: z.boolean().optional(),
	updatedAt: z.string().optional(),
});
export type ClientFolderEntity = z.infer<typeof ClientFolderEntity>;

export const ProspectingListEntity = z.object({
	id: z.string().min(1),
	title: z.string().optional(),
	userId: z.string().optional(),
	updatedAt: z.string().optional(),
});
export type ProspectingListEntity = z.infer<typeof ProspectingListEntity>;

export const TeamEntity = z.object({
	id: z.string().min(1),
	name: z.string().optional(),
	memberCount: z.number().optional(),
});
export type TeamEntity = z.infer<typeof TeamEntity>;

export const UserEntity = z.object({
	id: z.string().min(1),
	isAdmin: z.boolean().optional(),
	activated: z.boolean().optional(),
});
export type UserEntity = z.infer<typeof UserEntity>;
