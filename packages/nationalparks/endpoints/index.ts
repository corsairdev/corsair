import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { NationalParksContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		NationalParksContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid NationalParks ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(`Invalid NationalParks ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const text = z.string().trim().min(1);
const optional = z.string().nullish();
const count = z.union([z.string().regex(/^\d+$/), z.int().nonnegative()]);
const codes = z
	.string()
	.regex(/^[A-Za-z0-9]{4,10}(,[A-Za-z0-9]{4,10})*$/)
	.optional();
const states = z
	.string()
	.regex(/^[A-Za-z]{2}(,[A-Za-z]{2})*$/)
	.optional();
const paging = {
	limit: z.int().positive().optional(),
	start: z.int().nonnegative().optional(),
	q: text.optional(),
};
const filter = { ...paging, parkCode: codes, stateCode: states };
const sort = text.optional();
const query = z.strictObject(filter);
const sorted = z.strictObject({ ...filter, sort });
const byId = z.strictObject({ ...filter, sort, id: text.optional() });
function page<T extends z.ZodType>(record: T) {
	return z.object({
		total: count,
		start: count,
		limit: count,
		data: z.array(record),
	});
}
const hoursByDay = z.object({
	monday: optional,
	tuesday: optional,
	wednesday: optional,
	thursday: optional,
	friday: optional,
	saturday: optional,
	sunday: optional,
});
const operatingHours = z
	.array(
		z.object({
			name: optional,
			description: optional,
			standardHours: hoursByDay.nullish(),
			exceptions: z
				.array(
					z.object({
						name: optional,
						startDate: optional,
						endDate: optional,
						exceptionHours: hoursByDay.nullish(),
					}),
				)
				.nullish(),
		}),
	)
	.nullish();
const fee = z.object({
	title: optional,
	cost: optional,
	description: optional,
	category: optional,
});
const fees = z.array(fee).nullish();
const parkRef = z.object({
	parkCode: optional,
	fullName: optional,
	name: optional,
	states: optional,
	designation: optional,
	url: optional,
});
const relatedParks = z.array(parkRef).nullish();
const tag = z.object({ id: text, name: text });
const basic = {
	id: text,
	url: optional,
	parkCode: optional,
	description: optional,
	lastIndexedDate: optional,
};
const parks = page(
	parkRef.extend({
		...basic,
		parkCode: text,
		fullName: text,
		operatingHours,
		entranceFees: fees,
		entrancePasses: fees,
		activities: z.array(tag).nullish(),
		topics: z.array(tag).nullish(),
		directionsInfo: optional,
		directionsUrl: optional,
		weatherInfo: optional,
	}),
);
const alerts = page(z.object({ ...basic, title: text, category: optional }));
const prices = page(
	z.object({
		parkCode: text,
		cashless: optional,
		entranceFeeDescription: optional,
		entrancePassDescription: optional,
		fees,
		passes: fees,
		isFeeFreePark: z.boolean().nullish(),
		timedEntryDescription: optional,
		paidParkingDescription: optional,
	}),
);
const centers = page(
	z.object({
		...basic,
		name: text,
		operatingHours,
		directionsInfo: optional,
		directionsUrl: optional,
		amenities: z.array(z.string()).nullish(),
	}),
);
const campgrounds = page(
	z.object({
		...basic,
		name: text,
		fees,
		operatingHours,
		directionsOverview: optional,
		reservationInfo: optional,
		reservationUrl: optional,
		numberOfSitesReservable: optional,
		numberOfSitesFirstComeFirstServe: optional,
		regulationsOverview: optional,
	}),
);
const things = page(
	z.object({
		id: text,
		title: text,
		url: optional,
		shortDescription: optional,
		relatedParks,
		duration: optional,
		accessibilityInformation: optional,
		season: z.array(z.string()).nullish(),
		location: optional,
		feeDescription: optional,
		reservationDescription: optional,
	}),
);
const places = page(
	z.object({
		id: text,
		title: text,
		url: optional,
		listingDescription: optional,
		relatedParks,
		location: optional,
		locationDescription: optional,
		isOpenToPublic: optional,
	}),
);
const tours = page(
	z.object({
		id: text,
		title: text,
		description: optional,
		park: parkRef.nullish(),
		durationMin: optional,
		durationMax: optional,
		durationUnit: optional,
		stops: z
			.array(
				z.object({
					assetName: optional,
					assetId: optional,
					ordinal: z.union([z.string(), z.number()]).nullish(),
					directionsToNextStop: optional,
				}),
			)
			.nullish(),
	}),
);
const news = page(
	z.object({
		id: text,
		title: text,
		url: optional,
		relatedParks,
		parkCode: optional,
		abstract: optional,
		releaseDate: optional,
		credit: optional,
	}),
);
const parking = page(
	z.object({
		id: text,
		name: text,
		description: optional,
		relatedParks,
		timeZone: optional,
		operatingHours,
		fees,
		liveStatus: z
			.object({
				description: optional,
				estimatedWaitTimeInMinutes: z.int().nullish(),
				expirationDate: optional,
				isActive: z.boolean().nullish(),
				occupancy: optional,
			})
			.nullish(),
	}),
);

const operations = {
	'parks.list': operation(
		'parks.list',
		'GET',
		'/api/v1/parks',
		sorted,
		parks,
		'Find parks by name, state or park code and read their operating hours.',
	),
	'parks.alerts': operation(
		'parks.alerts',
		'GET',
		'/api/v1/alerts',
		query,
		alerts,
		'Read current NPS alerts and closure notices.',
	),
	'parks.fees': operation(
		'parks.fees',
		'GET',
		'/api/v1/feespasses',
		z.strictObject({ ...paging, parkCode: codes, statecode: states, sort }),
		prices,
		'Check fee schedules, pass options and timed entry information.',
	),
	'parks.news': operation(
		'parks.news',
		'GET',
		'/api/v1/newsreleases',
		sorted,
		news,
		'Read park announcements and publication dates.',
	),
	'facilities.visitorCenters': operation(
		'facilities.visitorCenters',
		'GET',
		'/api/v1/visitorcenters',
		sorted,
		centers,
		'Find visitor center hours, amenities and directions.',
	),
	'facilities.campgrounds': operation(
		'facilities.campgrounds',
		'GET',
		'/api/v1/campgrounds',
		sorted,
		campgrounds,
		'Find campgrounds and check reservation policies and fees.',
	),
	'facilities.parking': operation(
		'facilities.parking',
		'GET',
		'/api/v1/parkinglots',
		query,
		parking,
		'Check parking lot facilities and occupancy updates where available.',
	),
	'explore.places': operation(
		'explore.places',
		'GET',
		'/api/v1/places',
		query,
		places,
		'Find landmarks and other places associated with a park.',
	),
	'explore.thingsToDo': operation(
		'explore.thingsToDo',
		'GET',
		'/api/v1/thingstodo',
		byId,
		things,
		'Browse activities and check season, accessibility and reservation information.',
	),
	'explore.tours': operation(
		'explore.tours',
		'GET',
		'/api/v1/tours',
		byId,
		tours,
		'Browse tours and read their ordered stops.',
	),
};
export const nationalparksEndpoints = {
	parks: {
		list: operations['parks.list'].endpoint,
		alerts: operations['parks.alerts'].endpoint,
		fees: operations['parks.fees'].endpoint,
		news: operations['parks.news'].endpoint,
	},
	facilities: {
		visitorCenters: operations['facilities.visitorCenters'].endpoint,
		campgrounds: operations['facilities.campgrounds'].endpoint,
		parking: operations['facilities.parking'].endpoint,
	},
	explore: {
		places: operations['explore.places'].endpoint,
		thingsToDo: operations['explore.thingsToDo'].endpoint,
		tours: operations['explore.tours'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const nationalparksEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const nationalparksEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const nationalparksEndpointInputSchemas = project('input');
export const nationalparksEndpointOutputSchemas = project('output');
