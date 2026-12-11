import { z } from 'zod';

const publication = z.object({ publication_id: z.string().min(1) });

export const EmptyInput = z.object({});
export const PublicationOutput = z.object({
	publications: z.array(
		z.object({
			id: z.string().optional(),
			name: z.string().optional(),
			key: z.string().optional(),
		}),
	),
});
export const IssueListInput = publication.extend({
	page: z.number().int().min(1).optional(),
	per_page: z.number().int().min(1).max(250).optional(),
	state: z.enum(['published', 'draft']).optional(),
});
export const IssueListOutput = z.object({
	page: z.number().optional(),
	total_pages: z.number().optional(),
	total_results: z.number().optional(),
	issues: z.array(
		z.object({
			number: z.string().optional(),
			title: z.string().optional(),
			url: z.string().optional(),
			published_at: z.string().optional(),
		}),
	),
});
export const CreatedOutput = z.object({
	id: z.string().optional(),
	number: z.string().optional(),
	title: z.string().optional(),
	url: z.string().optional(),
});
export const CategoryOutput = z.object({
	categories: z.array(
		z.object({
			code: z.string().optional(),
			name: z.string().optional(),
			sponsored: z.boolean().optional(),
		}),
	),
});
export const SubscriberListInput = publication.extend({
	page: z.number().int().min(1).optional(),
	per_page: z.number().int().min(1).max(500).optional(),
});
export const SubscriberListOutput = z.object({
	subscribers: z.array(
		z.object({
			id: z.string().optional(),
			email: z.string().optional(),
		}),
	),
});
export const LinkInput = publication.extend({
	url: z.string().min(1),
	title: z.string().min(1).optional(),
	description: z.string().min(1).optional(),
	category: z.string().min(1).optional(),
});

export const EndpointInputSchemas = {
	'publications.list': EmptyInput,
	'issues.list': IssueListInput,
	'issues.create': publication,
	'categories.list': publication,
	'subscribers.list': SubscriberListInput,
	'links.create': LinkInput,
};

export const EndpointOutputSchemas = {
	'publications.list': PublicationOutput,
	'issues.list': IssueListOutput,
	'issues.create': CreatedOutput,
	'categories.list': CategoryOutput,
	'subscribers.list': SubscriberListOutput,
	'links.create': CreatedOutput,
};
