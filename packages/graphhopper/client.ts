import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const TRANSPORT_RETRY_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
	isRateLimitError: (status) => status === 429,
};

const POINT = /^(-?\d{1,2}(?:\.\d+)?),(-?\d{1,3}(?:\.\d+)?)$/;

export type LonLat = [number, number];

export function graphhopperPoints(values: string[], min: number): LonLat[] {
	if (values.length < min || values.length > 5) {
		throw new Error('points are invalid');
	}
	return values.map((value) => {
		const match = POINT.exec(value.trim());
		if (!match) throw new Error('points are invalid');
		const lat = Number(match[1]);
		const lon = Number(match[2]);
		if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
			throw new Error('points are invalid');
		}
		return [lon, lat];
	});
}

export function graphhopperProfile(value: string | undefined): string {
	const profile = (value ?? 'car').trim();
	if (!/^[a-z0-9_]{1,32}$/.test(profile)) throw new Error('profile is invalid');
	return profile;
}

export function graphhopperJobId(value: string): string {
	const id = value.trim();
	if (!/^[A-Za-z0-9_-]{6,80}$/.test(id)) throw new Error('job_id is invalid');
	return id;
}

export function graphhopperQuery(value: string): string {
	const query = value.trim();
	if (!query || query.length > 120 || /[\u0000\r\n]/.test(query)) {
		throw new Error('query is invalid');
	}
	return query;
}

export function graphhopperGpx(value: string): string {
	const gpx = value.trim();
	if (
		gpx.length < 20 ||
		gpx.length > 8000 ||
		!gpx.includes('<gpx') ||
		/<!DOCTYPE|<!ENTITY/i.test(gpx)
	) {
		throw new Error('gpx is invalid');
	}
	return gpx;
}

export async function graphhopperRequest<T>(args: {
	method: 'GET' | 'POST' | 'DELETE';
	path: string;
	key: string;
	query?: Record<string, unknown>;
	body?: Record<string, unknown> | string;
	mediaType?: string;
}): Promise<T> {
	if (!args.key.trim() || /[\r\n]/.test(args.key)) {
		throw new AuthMissingError('graphhopper', 'api_key');
	}
	const config: OpenAPIConfig = {
		BASE: 'https://graphhopper.com/api/1',
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json' },
	};
	const options: ApiRequestOptions = args.body
		? {
				method: args.method,
				url: args.path,
				query: { ...args.query, key: args.key },
				body: args.body,
				mediaType: args.mediaType ?? 'application/json',
			}
		: {
				method: args.method,
				url: args.path,
				query: { ...args.query, key: args.key },
			};
	try {
		return await request<T>(config, options, {
			rateLimitConfig: TRANSPORT_RETRY_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withoutSecrets(error, args.key);
		throw error;
	}
}

function withoutSecrets(error: ApiError, key: string): ApiError {
	const url = (error.request.url.split('?')[0] ?? '').split(key).join('');
	return new ApiError(
		{ method: error.request.method, url },
		{
			url: '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		`GraphHopper HTTP ${error.status}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

const NO_DEK_ERROR_PATTERN = /no dek found/i;

export async function tryGetStoredKey(
	getter: (() => Promise<string | null | undefined>) | undefined,
): Promise<string | undefined> {
	if (!getter) return undefined;
	try {
		const value = await getter();
		return value?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

function record(value: unknown): Record<string, unknown> | undefined {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

export function projectRoute(body: unknown): {
	distance?: number;
	time?: number;
} {
	const path = Array.isArray(record(body)?.paths)
		? record((record(body)?.paths as unknown[])[0])
		: undefined;
	return {
		...(typeof path?.distance === 'number' ? { distance: path.distance } : {}),
		...(typeof path?.time === 'number' ? { time: path.time } : {}),
	};
}

export function projectHits(body: unknown): {
	name?: string;
	lat?: number;
	lon?: number;
}[] {
	const hits = record(body)?.hits;
	if (!Array.isArray(hits)) return [];
	return hits.slice(0, 5).flatMap((item) => {
		const row = record(item);
		const point = record(row?.point);
		if (!row) return [];
		return [
			{
				...(typeof row.name === 'string' ? { name: row.name } : {}),
				...(typeof point?.lat === 'number' ? { lat: point.lat } : {}),
				...(typeof point?.lng === 'number' ? { lon: point.lng } : {}),
			},
		];
	});
}

export function projectMatrix(body: unknown): { times?: number[][] } {
	const times = record(body)?.times;
	if (!Array.isArray(times)) return {};
	const rows = times.flatMap((row) =>
		Array.isArray(row) && row.every((cell) => typeof cell === 'number')
			? [row as number[]]
			: [],
	);
	return rows.length === times.length ? { times: rows } : {};
}

export function projectPolygons(body: unknown): { polygon_count: number } {
	const polygons = record(body)?.polygons;
	return { polygon_count: Array.isArray(polygons) ? polygons.length : 0 };
}

export function projectJob(body: unknown): {
	job_id?: string;
	status?: string;
} {
	const row = record(body);
	const id = row?.job_id ?? row?.jobId;
	return {
		...(typeof id === 'string' ? { job_id: id } : {}),
		...(typeof row?.status === 'string' ? { status: row.status } : {}),
	};
}

export function projectProfiles(body: unknown): { name: string }[] {
	const rows = Array.isArray(body)
		? body
		: Array.isArray(record(body)?.profiles)
			? (record(body)?.profiles as unknown[])
			: [];
	return rows.flatMap((item) => {
		if (typeof item === 'string') return [{ name: item }];
		const row = record(item);
		const name = row?.name ?? row?.profile;
		return typeof name === 'string' ? [{ name }] : [];
	});
}

export function addresses(points: LonLat[]) {
	return points.map(([lon, lat], index) => ({
		id: `stop-${index + 1}`,
		address: {
			location_id: `stop-${index + 1}`,
			lon,
			lat,
		},
	}));
}
