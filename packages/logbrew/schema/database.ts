import { z } from 'zod';

/** A project, kept so later reads can resolve a project ID to its name. */
export const LogBrewProject = z.object({
	id: z.string(),
	name: z.string(),
	language: z.string().nullable().optional(),
	setup_status: z.string().nullable().optional(),
	last_release: z.string().nullable().optional(),
	last_environment: z.string().nullable().optional(),
	last_seen_at: z.coerce.date().nullable().optional(),
	created_at: z.coerce.date().nullable().optional(),
});

/** A grouped issue: the triage fields, without attributes or stack traces. */
export const LogBrewIssue = z.object({
	id: z.string(),
	project_id: z.string(),
	title: z.string(),
	severity: z.string(),
	status: z.string(),
	priority: z.string(),
	occurrence_count: z.number(),
	environment: z.string().nullable().optional(),
	release: z.string().nullable().optional(),
	service_name: z.string().nullable().optional(),
	first_seen_at: z.coerce.date().nullable().optional(),
	last_seen_at: z.coerce.date().nullable().optional(),
});

export type LogBrewProject = z.infer<typeof LogBrewProject>;
export type LogBrewIssue = z.infer<typeof LogBrewIssue>;
