import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { GraphhopperContext } from '..';
import {
	addresses,
	graphhopperGpx,
	graphhopperJobId,
	graphhopperPoints,
	graphhopperProfile,
	graphhopperQuery,
	graphhopperRequest,
	projectHits,
	projectJob,
	projectMatrix,
	projectPolygons,
	projectProfiles,
	projectRoute,
} from '../client';
import {
	EmptyInput,
	GeocodeInput,
	HitsOutput,
	IsochroneInput,
	IsochroneOutput,
	JobInput,
	JobOutput,
	MatchInput,
	MatrixOutput,
	PointsInput,
	ProfilesOutput,
	RouteOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	GraphhopperContext,
	z.input<I>,
	z.output<O>
>;

function latLon(points: string[]): string[] {
	graphhopperPoints(points, 1);
	return points.map((point) => point.trim());
}

const routeGet: Endpoint<typeof PointsInput, typeof RouteOutput> = async (
	ctx,
	raw,
) => {
	const input = PointsInput.parse(raw);
	const points = latLon(input.points);
	if (points.length < 2) throw new Error('points are invalid');
	const body = await graphhopperRequest<unknown>({
		method: 'GET',
		path: '/route',
		key: ctx.key,
		query: { point: points, profile: graphhopperProfile(input.profile) },
	});
	return RouteOutput.parse(projectRoute(body));
};

const routePost: Endpoint<typeof PointsInput, typeof RouteOutput> = async (
	ctx,
	raw,
) => {
	const input = PointsInput.parse(raw);
	const points = graphhopperPoints(input.points, 2);
	const body = await graphhopperRequest<unknown>({
		method: 'POST',
		path: '/route',
		key: ctx.key,
		body: { points, profile: graphhopperProfile(input.profile) },
	});
	return RouteOutput.parse(projectRoute(body));
};

const matrixGet: Endpoint<typeof PointsInput, typeof MatrixOutput> = async (
	ctx,
	raw,
) => {
	const input = PointsInput.parse(raw);
	const body = await graphhopperRequest<unknown>({
		method: 'GET',
		path: '/matrix',
		key: ctx.key,
		query: {
			point: latLon(input.points),
			profile: graphhopperProfile(input.profile),
			out_array: 'times',
		},
	});
	return MatrixOutput.parse(projectMatrix(body));
};

function matrixBody(
	points: ReturnType<typeof graphhopperPoints>,
	profile: string,
) {
	return {
		from_points: points,
		to_points: points,
		profile,
		out_arrays: ['times'],
	};
}

const matrixPost: Endpoint<typeof PointsInput, typeof MatrixOutput> = async (
	ctx,
	raw,
) => {
	const input = PointsInput.parse(raw);
	const body = await graphhopperRequest<unknown>({
		method: 'POST',
		path: '/matrix',
		key: ctx.key,
		body: matrixBody(
			graphhopperPoints(input.points, 2),
			graphhopperProfile(input.profile),
		),
	});
	return MatrixOutput.parse(projectMatrix(body));
};

const matrixSubmit: Endpoint<typeof PointsInput, typeof JobOutput> = async (
	ctx,
	raw,
) => {
	const input = PointsInput.parse(raw);
	const body = await graphhopperRequest<unknown>({
		method: 'POST',
		path: '/matrix/calculate',
		key: ctx.key,
		body: matrixBody(
			graphhopperPoints(input.points, 2),
			graphhopperProfile(input.profile),
		),
	});
	return JobOutput.parse(projectJob(body));
};

const matrixSolution: Endpoint<typeof JobInput, typeof JobOutput> = async (
	ctx,
	raw,
) => {
	const input = JobInput.parse(raw);
	const body = await graphhopperRequest<unknown>({
		method: 'GET',
		path: `/matrix/solution/${graphhopperJobId(input.job_id)}`,
		key: ctx.key,
	});
	return JobOutput.parse(projectJob(body));
};

const geocode: Endpoint<typeof GeocodeInput, typeof HitsOutput> = async (
	ctx,
	raw,
) => {
	const input = GeocodeInput.parse(raw);
	if (
		input.limit !== undefined &&
		(!Number.isInteger(input.limit) || input.limit < 1 || input.limit > 5)
	) {
		throw new Error('limit is invalid');
	}
	const body = await graphhopperRequest<unknown>({
		method: 'GET',
		path: '/geocode',
		key: ctx.key,
		query: {
			q: graphhopperQuery(input.query),
			limit: input.limit ?? 5,
		},
	});
	return HitsOutput.parse({ hits: projectHits(body) });
};

const isochrone: Endpoint<
	typeof IsochroneInput,
	typeof IsochroneOutput
> = async (ctx, raw) => {
	const input = IsochroneInput.parse(raw);
	if (
		!Number.isInteger(input.time_limit) ||
		input.time_limit < 60 ||
		input.time_limit > 7200
	) {
		throw new Error('time_limit is invalid');
	}
	const [point] = latLon([input.point]);
	const body = await graphhopperRequest<unknown>({
		method: 'GET',
		path: '/isochrone',
		key: ctx.key,
		query: {
			point,
			time_limit: input.time_limit,
			profile: graphhopperProfile(input.profile),
		},
	});
	return IsochroneOutput.parse(projectPolygons(body));
};

const match: Endpoint<typeof MatchInput, typeof RouteOutput> = async (
	ctx,
	raw,
) => {
	const input = MatchInput.parse(raw);
	const body = await graphhopperRequest<unknown>({
		method: 'POST',
		path: '/match',
		key: ctx.key,
		query: { profile: graphhopperProfile(input.profile) },
		body: graphhopperGpx(input.gpx),
		mediaType: 'application/gpx+xml',
	});
	return RouteOutput.parse(projectRoute(body));
};

const profiles: Endpoint<typeof EmptyInput, typeof ProfilesOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await graphhopperRequest<unknown>({
		method: 'GET',
		path: '/profiles',
		key: ctx.key,
	});
	return ProfilesOutput.parse({ profiles: projectProfiles(body) });
};

const cluster: Endpoint<typeof PointsInput, typeof JobOutput> = async (
	ctx,
	raw,
) => {
	const input = PointsInput.parse(raw);
	const points = graphhopperPoints(input.points, 2);
	const body = await graphhopperRequest<unknown>({
		method: 'POST',
		path: '/cluster/calculate',
		key: ctx.key,
		body: {
			configuration: {
				...(input.profile
					? { routing: { profile: graphhopperProfile(input.profile) } }
					: {}),
				clustering: { max_quantity: points.length, min_quantity: 1 },
			},
			customers: addresses(points),
		},
	});
	return JobOutput.parse(projectJob(body));
};

const clusterSolution: Endpoint<typeof JobInput, typeof JobOutput> = async (
	ctx,
	raw,
) => {
	const input = JobInput.parse(raw);
	const body = await graphhopperRequest<unknown>({
		method: 'GET',
		path: `/cluster/solution/${graphhopperJobId(input.job_id)}`,
		key: ctx.key,
	});
	return JobOutput.parse(projectJob(body));
};

const vrp: Endpoint<typeof PointsInput, typeof JobOutput> = async (
	ctx,
	raw,
) => {
	const input = PointsInput.parse(raw);
	const points = graphhopperPoints(input.points, 2);
	const [start, ...rest] = addresses(points);
	if (!start) throw new Error('points are invalid');
	const body = await graphhopperRequest<unknown>({
		method: 'POST',
		path: '/vrp',
		key: ctx.key,
		body: {
			vehicles: [
				{
					vehicle_id: 'vehicle-1',
					...(input.profile ? { type_id: 'vehicle-type-1' } : {}),
					start_address: start.address,
				},
			],
			...(input.profile
				? {
						vehicle_types: [
							{
								type_id: 'vehicle-type-1',
								profile: graphhopperProfile(input.profile),
							},
						],
					}
				: {}),
			services: (rest.length ? rest : [start]).map((stop) => ({
				id: stop.id,
				address: stop.address,
			})),
		},
	});
	return JobOutput.parse(projectJob(body));
};

export const graphhopperEndpointsNested = {
	routes: { get: routeGet, post: routePost },
	matrix: {
		get: matrixGet,
		calculate: matrixPost,
		submit: matrixSubmit,
		solution: matrixSolution,
	},
	geocode: { search: geocode },
	isochrones: { get: isochrone },
	match: { gpx: match },
	profiles: { list: profiles },
	cluster: { capacity: cluster, solution: clusterSolution },
	vrp: { post: vrp },
} as const;
