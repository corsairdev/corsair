import { z } from 'zod';

const site = z.object({ site_id: z.string().min(1) });
const page = z.object({
	limit: z.number().int().positive().optional(),
	after: z.string().min(1).optional(),
	before: z.string().min(1).optional(),
});

export const EmptyInput = z.object({});
export const HealthOutput = z.object({ ok: z.literal(true) });
export const AcceptedOutput = z.object({
	accepted: z
		.boolean()
		.describe('false when Plausible dropped the event (x-plausible-dropped)'),
});

export const RealtimeInput = site;
export const RealtimeOutput = z.object({ visitors: z.number() });

export const BreakdownInput = site.extend({
	period: z.string().min(1),
	property: z.string().min(1),
	metrics: z.string().min(1).optional(),
	filters: z.string().min(1).optional(),
	date: z.string().min(1).optional(),
	limit: z.number().int().positive().optional(),
	page: z.number().int().positive().optional(),
});

export const TimeseriesInput = site.extend({
	period: z.string().min(1),
	metrics: z.string().min(1).optional(),
	interval: z.string().min(1).optional(),
	filters: z.string().min(1).optional(),
	date: z.string().min(1).optional(),
});

const statRow = z.record(z.string(), z.union([z.string(), z.number()]));
export const BreakdownOutput = z.object({ results: z.array(statRow) });

export const QueryInput = z.object({
	site_id: z.string().min(1),
	metrics: z.array(z.string().min(1)).min(1),
	date_range: z.union([
		z.string().min(1),
		z.tuple([z.string().min(1), z.string().min(1)]),
	]),
	dimensions: z.array(z.string().min(1)).optional(),
	filters: z.array(z.unknown()).optional(),
	limit: z.number().int().positive().optional(),
	offset: z.number().int().nonnegative().optional(),
});

export const QueryOutput = z.object({
	results: z.array(
		z.object({
			metrics: z
				.array(
					z.union([
						z.number(),
						z.null(),
						z.object({
							value: z.number().optional(),
							currency: z.string().optional(),
							short: z.string().optional(),
							long: z.string().optional(),
						}),
					]),
				)
				.optional()
				.describe(
					'One value per requested metric, in order; revenue metrics are objects or null',
				),
			dimensions: z.array(z.string()).optional(),
		}),
	),
});

export const SiteListInput = page.extend({
	team_id: z.string().min(1).optional(),
});

const siteRow = z.object({
	domain: z.string().optional(),
	timezone: z.string().optional(),
});

export const SiteListOutput = z.object({
	sites: z.array(siteRow),
	after: z.string().optional(),
});

export const SiteInput = site;
export const SiteOutput = siteRow.extend({
	properties: z.array(z.string()),
});

export const TeamListInput = page;
export const TeamListOutput = z.object({
	teams: z.array(
		z.object({
			id: z.string().optional(),
			name: z.string().optional(),
			api_available: z.boolean().optional(),
		}),
	),
	after: z.string().optional(),
});

export const GoalListOutput = z.object({
	goals: z.array(
		z.object({
			id: z.string().optional(),
			goal_type: z.string().optional(),
			display_name: z.string().optional(),
			event_name: z.string().optional(),
			page_path: z.string().optional(),
		}),
	),
	after: z.string().optional(),
});

export const PropListOutput = z.object({ properties: z.array(z.string()) });

export const GuestListInput = site.merge(page);
export const GoalListInput = site.merge(page);
export const GuestListOutput = z.object({
	guests: z.array(
		z.object({
			email: z.string().optional(),
			role: z.string().optional(),
			status: z.string().optional(),
		}),
	),
	after: z.string().optional(),
});

export const CapabilitiesOutput = z.object({
	authorized: z.boolean(),
	data_domain: z.string().optional(),
	features: z.record(z.string(), z.boolean()),
});

export const EventInput = z.object({
	domain: z.string().min(1),
	name: z.string().min(1),
	url: z.string().min(1),
	user_agent: z.string().min(1),
	forwarded_for: z.string().min(1).optional(),
	referrer: z.string().min(1).optional(),
	props: z.record(z.string(), z.string()).optional(),
	revenue: z
		.object({
			currency: z.string().min(1),
			amount: z.union([z.string().min(1), z.number()]),
		})
		.optional(),
	interactive: z.boolean().optional(),
});

export const EndpointInputSchemas = {
	'health.get': EmptyInput,
	'stats.breakdown': BreakdownInput,
	'stats.realtime': RealtimeInput,
	'stats.timeseries': TimeseriesInput,
	'stats.query': QueryInput,
	'plugins.capabilities': EmptyInput,
	'sites.get': SiteInput,
	'sites.list': SiteListInput,
	'props.list': SiteInput,
	'goals.list': GoalListInput,
	'guests.list': GuestListInput,
	'teams.list': TeamListInput,
	'events.record': EventInput,
};

export const EndpointOutputSchemas = {
	'health.get': HealthOutput,
	'stats.breakdown': BreakdownOutput,
	'stats.realtime': RealtimeOutput,
	'stats.timeseries': BreakdownOutput,
	'stats.query': QueryOutput,
	'plugins.capabilities': CapabilitiesOutput,
	'sites.get': SiteOutput,
	'sites.list': SiteListOutput,
	'props.list': PropListOutput,
	'goals.list': GoalListOutput,
	'guests.list': GuestListOutput,
	'teams.list': TeamListOutput,
	'events.record': AcceptedOutput,
};
