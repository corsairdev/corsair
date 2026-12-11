import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { PlausibleContext } from '..';
import {
	defined,
	pathId,
	plausibleRequest,
	projectAccepted,
	projectBreakdown,
	projectCapabilities,
	projectGoals,
	projectGuests,
	projectHealth,
	projectProps,
	projectQuery,
	projectRealtime,
	projectSite,
	projectSites,
	projectTeams,
} from '../client';
import {
	AcceptedOutput,
	BreakdownInput,
	BreakdownOutput,
	CapabilitiesOutput,
	EmptyInput,
	EventInput,
	GoalListInput,
	GoalListOutput,
	GuestListInput,
	GuestListOutput,
	HealthOutput,
	PropListOutput,
	QueryInput,
	QueryOutput,
	RealtimeInput,
	RealtimeOutput,
	SiteInput,
	SiteListInput,
	SiteListOutput,
	SiteOutput,
	TeamListInput,
	TeamListOutput,
	TimeseriesInput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	PlausibleContext,
	z.input<I>,
	z.output<O>
>;

const getHealth: Endpoint<typeof EmptyInput, typeof HealthOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	await plausibleRequest({ method: 'GET', path: '/api/health', key: ctx.key });
	return HealthOutput.parse(projectHealth());
};

const breakdown: Endpoint<
	typeof BreakdownInput,
	typeof BreakdownOutput
> = async (ctx, raw) => {
	const parsed = BreakdownInput.parse(raw);
	const body = await plausibleRequest<unknown>({
		method: 'GET',
		path: '/api/v1/stats/breakdown',
		key: ctx.key,
		query: {
			site_id: parsed.site_id,
			period: parsed.period,
			property: parsed.property,
			metrics: parsed.metrics,
			filters: parsed.filters,
			date: parsed.date,
			limit: parsed.limit,
			page: parsed.page,
		},
	});
	return BreakdownOutput.parse(projectBreakdown(body));
};

const realtime: Endpoint<typeof RealtimeInput, typeof RealtimeOutput> = async (
	ctx,
	raw,
) => {
	const parsed = RealtimeInput.parse(raw);
	const body = await plausibleRequest<unknown>({
		method: 'GET',
		path: '/api/v1/stats/realtime/visitors',
		key: ctx.key,
		query: { site_id: parsed.site_id },
	});
	return RealtimeOutput.parse(projectRealtime(body));
};

const timeseries: Endpoint<
	typeof TimeseriesInput,
	typeof BreakdownOutput
> = async (ctx, raw) => {
	const parsed = TimeseriesInput.parse(raw);
	const body = await plausibleRequest<unknown>({
		method: 'GET',
		path: '/api/v1/stats/timeseries',
		key: ctx.key,
		query: {
			site_id: parsed.site_id,
			period: parsed.period,
			metrics: parsed.metrics,
			interval: parsed.interval,
			filters: parsed.filters,
			date: parsed.date,
		},
	});
	return BreakdownOutput.parse(projectBreakdown(body));
};

const queryStats: Endpoint<typeof QueryInput, typeof QueryOutput> = async (
	ctx,
	raw,
) => {
	const parsed = QueryInput.parse(raw);
	const pagination =
		parsed.limit === undefined && parsed.offset === undefined
			? undefined
			: defined({ limit: parsed.limit, offset: parsed.offset });
	const body = await plausibleRequest<unknown>({
		method: 'POST',
		path: '/api/v2/query',
		key: ctx.key,
		body: defined({
			site_id: parsed.site_id,
			metrics: parsed.metrics,
			date_range: parsed.date_range,
			dimensions: parsed.dimensions,
			filters: parsed.filters,
			pagination,
		}),
	});
	return QueryOutput.parse(projectQuery(body));
};

const capabilities: Endpoint<
	typeof EmptyInput,
	typeof CapabilitiesOutput
> = async (ctx, raw) => {
	EmptyInput.parse(raw);
	const body = await plausibleRequest<unknown>({
		method: 'GET',
		path: '/api/plugins/v1/capabilities',
		key: ctx.key,
		auth: 'basic',
	});
	return CapabilitiesOutput.parse(projectCapabilities(body));
};

const getSite: Endpoint<typeof SiteInput, typeof SiteOutput> = async (
	ctx,
	raw,
) => {
	const parsed = SiteInput.parse(raw);
	const body = await plausibleRequest<unknown>({
		method: 'GET',
		path: `/api/v1/sites/${pathId(parsed.site_id, 'site_id')}`,
		key: ctx.key,
	});
	return SiteOutput.parse(projectSite(body));
};

const listSites: Endpoint<typeof SiteListInput, typeof SiteListOutput> = async (
	ctx,
	raw,
) => {
	const parsed = SiteListInput.parse(raw);
	const body = await plausibleRequest<unknown>({
		method: 'GET',
		path: '/api/v1/sites',
		key: ctx.key,
		query: {
			limit: parsed.limit,
			after: parsed.after,
			before: parsed.before,
			team_id: parsed.team_id,
		},
	});
	return SiteListOutput.parse(projectSites(body));
};

const listProps: Endpoint<typeof SiteInput, typeof PropListOutput> = async (
	ctx,
	raw,
) => {
	const parsed = SiteInput.parse(raw);
	const body = await plausibleRequest<unknown>({
		method: 'GET',
		path: '/api/v1/sites/custom-props',
		key: ctx.key,
		query: { site_id: parsed.site_id },
	});
	return PropListOutput.parse(projectProps(body));
};

const listGoals: Endpoint<typeof GoalListInput, typeof GoalListOutput> = async (
	ctx,
	raw,
) => {
	const parsed = GoalListInput.parse(raw);
	const body = await plausibleRequest<unknown>({
		method: 'GET',
		path: '/api/v1/sites/goals',
		key: ctx.key,
		query: {
			site_id: parsed.site_id,
			limit: parsed.limit,
			after: parsed.after,
			before: parsed.before,
		},
	});
	return GoalListOutput.parse(projectGoals(body));
};

const listGuests: Endpoint<
	typeof GuestListInput,
	typeof GuestListOutput
> = async (ctx, raw) => {
	const parsed = GuestListInput.parse(raw);
	const body = await plausibleRequest<unknown>({
		method: 'GET',
		path: '/api/v1/sites/guests',
		key: ctx.key,
		query: {
			site_id: parsed.site_id,
			limit: parsed.limit,
			after: parsed.after,
			before: parsed.before,
		},
	});
	return GuestListOutput.parse(projectGuests(body));
};

const listTeams: Endpoint<typeof TeamListInput, typeof TeamListOutput> = async (
	ctx,
	raw,
) => {
	const parsed = TeamListInput.parse(raw);
	const body = await plausibleRequest<unknown>({
		method: 'GET',
		path: '/api/v1/sites/teams',
		key: ctx.key,
		query: {
			limit: parsed.limit,
			after: parsed.after,
			before: parsed.before,
		},
	});
	return TeamListOutput.parse(projectTeams(body));
};

const recordEvent: Endpoint<typeof EventInput, typeof AcceptedOutput> = async (
	ctx,
	raw,
) => {
	const parsed = EventInput.parse(raw);
	const headers: Record<string, string> = { 'User-Agent': parsed.user_agent };
	if (parsed.forwarded_for) headers['X-Forwarded-For'] = parsed.forwarded_for;
	const dropped = await plausibleRequest<unknown>({
		method: 'POST',
		path: '/api/event',
		responseHeader: 'x-plausible-dropped',
		key: ctx.key,
		auth: 'none',
		headers,
		body: defined({
			domain: parsed.domain,
			name: parsed.name,
			url: parsed.url,
			referrer: parsed.referrer,
			props: parsed.props,
			revenue: parsed.revenue,
			interactive: parsed.interactive,
		}),
	});
	return AcceptedOutput.parse(projectAccepted(dropped));
};

export const plausibleEndpointsNested = {
	health: { get: getHealth },
	stats: {
		breakdown,
		realtime,
		timeseries,
		query: queryStats,
	},
	plugins: { capabilities },
	sites: { get: getSite, list: listSites },
	props: { list: listProps },
	goals: { list: listGoals },
	guests: { list: listGuests },
	teams: { list: listTeams },
	events: { record: recordEvent },
} as const;
