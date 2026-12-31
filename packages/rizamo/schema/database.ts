import { z } from 'zod';

// What the plugin keeps of what it reads. Links to files (`media[].url`,
// `avatarUrl`) are left out: they are signed and stop working after a few
// hours. So are the names of the people who made a post.

export const RizamoProfile = z.object({
	id: z.string(),
	name: z.string(),
	timeZone: z.string(),
});
export type RizamoProfile = z.infer<typeof RizamoProfile>;

export const RizamoAccount = z.object({
	id: z.string(),
	profileId: z.string(),
	network: z.string(),
	handle: z.string(),
	name: z.string(),
	status: z.string(),
	followers: z.number().nullable().optional(),
	reconnectBy: z.string().nullable().optional(),
});
export type RizamoAccount = z.infer<typeof RizamoAccount>;

export const RizamoPostTarget = z.object({
	accountId: z.string(),
	network: z.string(),
	format: z.string(),
	status: z.string(),
	url: z.string().nullable().optional(),
	error: z.string().nullable().optional(),
});
export type RizamoPostTarget = z.infer<typeof RizamoPostTarget>;

export const RizamoPost = z.object({
	id: z.string(),
	profileId: z.string(),
	status: z.string(),
	text: z.string(),
	targets: z.array(RizamoPostTarget),
	scheduledAt: z.string().nullable().optional(),
	queued: z.boolean().optional(),
	publishedAt: z.string().nullable().optional(),
	createdAt: z.string(),
	updatedAt: z.string(),
	views: z.number().nullable().optional(),
	engagements: z.number().nullable().optional(),
});
export type RizamoPost = z.infer<typeof RizamoPost>;
