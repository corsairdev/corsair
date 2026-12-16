import { z } from 'zod';

export const EmptyInput = z.object({});
export const AccountInput = z.object({
	account_id: z.string().min(1).max(100),
});
export const VisitsInput = z.object({
	account_id: z.string().min(1).max(100),
	start_date: z.string().min(10).max(10),
	end_date: z.string().min(10).max(10),
	page: z.number().int().min(1).max(1000).optional(),
	page_size: z.number().int().min(1).max(100).optional(),
});
export const EnrichInput = z.object({
	account_id: z.string().min(1).max(100),
	ip: z.string().min(3).max(45),
});
export const AccountsOutput = z.object({
	accounts: z.array(
		z.object({
			id: z.string().optional(),
			name: z.string().optional(),
		}),
	),
});
export const VisitsOutput = z.object({
	visits: z.array(
		z.object({
			id: z.string().optional(),
			started_at: z.string().optional(),
		}),
	),
});
export const FeedsOutput = z.object({
	feeds: z.array(
		z.object({
			id: z.string().optional(),
			name: z.string().optional(),
		}),
	),
});
export const CompanyOutput = z.object({
	company: z.string().optional(),
	domain: z.string().optional(),
});
export const TrackerOutput = z.object({
	script: z.string().optional(),
	status: z.string().optional(),
});

export const EndpointInputSchemas = {
	'accounts.list': EmptyInput,
	'accounts.get': AccountInput,
	'visits.search': VisitsInput,
	'companies.enrich': EnrichInput,
	'feeds.list': AccountInput,
	'tracker.get': AccountInput,
};

export const EndpointOutputSchemas = {
	'accounts.list': AccountsOutput,
	'accounts.get': AccountsOutput,
	'visits.search': VisitsOutput,
	'companies.enrich': CompanyOutput,
	'feeds.list': FeedsOutput,
	'tracker.get': TrackerOutput,
};
