import { z } from 'zod';

export const PointsInput = z.object({
	points: z.array(z.string()),
	profile: z.string().optional(),
});
export const GeocodeInput = z.object({
	query: z.string(),
	limit: z.number().optional(),
});
export const IsochroneInput = z.object({
	point: z.string(),
	time_limit: z.number(),
	profile: z.string().optional(),
});
export const JobInput = z.object({ job_id: z.string() });
export const MatchInput = z.object({
	gpx: z.string(),
	profile: z.string().optional(),
});
export const EmptyInput = z.object({});

const Route = z.object({
	distance: z.number().optional(),
	time: z.number().optional(),
});
const Hit = z.object({
	name: z.string().optional(),
	lat: z.number().optional(),
	lon: z.number().optional(),
});
const Job = z.object({
	job_id: z.string().optional(),
	status: z.string().optional(),
});

export const RouteOutput = Route;
export const HitsOutput = z.object({ hits: z.array(Hit) });
export const MatrixOutput = z.object({
	times: z.array(z.array(z.number())).optional(),
});
export const IsochroneOutput = z.object({ polygon_count: z.number() });
export const JobOutput = Job;
export const ProfilesOutput = z.object({
	profiles: z.array(z.object({ name: z.string() })),
});

export const EndpointInputSchemas = {
	'routes.get': PointsInput,
	'routes.post': PointsInput,
	'matrix.get': PointsInput,
	'matrix.calculate': PointsInput,
	'matrix.submit': PointsInput,
	'matrix.solution': JobInput,
	'geocode.search': GeocodeInput,
	'isochrones.get': IsochroneInput,
	'match.gpx': MatchInput,
	'profiles.list': EmptyInput,
	'cluster.capacity': PointsInput,
	'cluster.solution': JobInput,
	'vrp.post': PointsInput,
};

export const EndpointOutputSchemas = {
	'routes.get': RouteOutput,
	'routes.post': RouteOutput,
	'matrix.get': MatrixOutput,
	'matrix.calculate': MatrixOutput,
	'matrix.submit': JobOutput,
	'matrix.solution': JobOutput,
	'geocode.search': HitsOutput,
	'isochrones.get': IsochroneOutput,
	'match.gpx': RouteOutput,
	'profiles.list': ProfilesOutput,
	'cluster.capacity': JobOutput,
	'cluster.solution': JobOutput,
	'vrp.post': JobOutput,
};
