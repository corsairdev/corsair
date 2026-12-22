import { z } from 'zod';

// Payloads as documented on
// https://www.socialfetch.dev/docs/monitors/webhooks,
// https://www.socialfetch.dev/docs/monitors/ad-tracker-events and
// https://www.socialfetch.dev/docs/saved-queries#events. Unlisted fields pass
// through. Posts and ads keep the shape of the endpoint they came from, which
// differs per platform, so they are open records.

const envelope = {
	id: z
		.string()
		.min(1)
		.describe(
			'The same on every retry and redelivery: use it to drop repeats.',
		),
	apiVersion: z.string().nullish(),
	type: z.string().min(1).describe("Social Fetch's own event type."),
	createdAt: z.string(),
	sample: z.boolean().nullish().describe('True on a test event.'),
};

const item = z.looseObject({});
const period = z.looseObject({ from: z.string(), to: z.string() });
const savedQuery = z.looseObject({
	id: z.string(),
	name: z.string().nullish(),
});

const monitorEvent = <Data extends z.ZodType>(data: Data) =>
	z.looseObject({
		...envelope,
		monitor: z.looseObject({ id: z.string(), name: z.string().nullish() }),
		source: z
			.looseObject({
				operationId: z
					.string()
					.describe("Social Fetch's id of the endpoint the monitor reads."),
				params: z.looseObject({}).nullish(),
			})
			.nullish(),
		data,
		billing: z.looseObject({ creditsCharged: z.number() }).nullish(),
	});

const plainEvent = <Data extends z.ZodType>(data: Data) =>
	z.looseObject({ ...envelope, data });

const savedQueryEvent = <Shape extends z.ZodRawShape>(shape: Shape) =>
	plainEvent(
		z.looseObject({
			summary: z.string().nullish().describe('The event in one sentence.'),
			url: z.string().nullish().describe('Its page in the Social Fetch app.'),
			savedQuery,
			...shape,
		}),
	);

const ads = plainEvent(
	z.looseObject({
		summary: z.string().nullish(),
		url: z.string().nullish(),
		competitor: z.looseObject({ id: z.string(), name: z.string().nullish() }),
		library: z.string().nullish(),
		count: z.number().describe('Every ad found; `ads` lists up to 10.'),
		truncated: z.boolean().nullish(),
		ads: z.array(item),
	}),
);

export const eventSchemas = {
	'monitors.newItems': monitorEvent(
		z.looseObject({
			items: z.array(item).describe('Up to 100 new posts, newest first.'),
			count: z.number(),
			truncated: z
				.boolean()
				.nullish()
				.describe('True when the check found more than it sent.'),
		}),
	),
	'monitors.statusChanged': monitorEvent(
		z.looseObject({
			from: z.string().nullish(),
			to: z.string().describe('active, paused, exhausted or broken.'),
			reason: z.string().nullish(),
		}),
	),
	'savedQueries.matches': savedQueryEvent({
		run: z.looseObject({ id: z.string() }).nullish(),
		count: z.number(),
		matches: z.array(item).describe('Up to 25 of the new posts, newest first.'),
		truncated: z.boolean().nullish(),
		lookBack: z
			.boolean()
			.nullish()
			.describe('True when the run was loading past posts, not new ones.'),
	}),
	'savedQueries.spike': savedQueryEvent({
		kind: z
			.string()
			.nullish()
			.describe('posts, or negative for a jump in negative posts.'),
		count24h: z.number(),
		baseline: z.number().nullish(),
		window: period.nullish(),
		topMatches: z.array(item).nullish(),
	}),
	'savedQueries.threshold': savedQueryEvent({
		threshold: z.looseObject({ posts: z.number(), window: z.string() }),
		count: z.number(),
		window: period.nullish(),
		topMatches: z.array(item).nullish(),
	}),
	'savedQueries.briefing': savedQueryEvent({
		headline: z.string().nullish(),
		cadence: z.string().nullish(),
		period: period.nullish(),
		count: z.number(),
		previousCount: z.number().nullish(),
		changePercent: z.number().nullish(),
		topPosts: z.array(item).nullish(),
	}),
	'savedQueries.view': savedQueryEvent({
		view: z.looseObject({ id: z.string(), name: z.string().nullish() }),
		run: z.looseObject({ id: z.string() }).nullish(),
		count: z.number(),
		matches: z.array(item),
		truncated: z.boolean().nullish(),
	}),
	'jobs.completed': plainEvent(
		z.looseObject({
			job: z.looseObject({
				id: z.string().describe('Read the results with jobs.get.'),
				status: z.string().nullish(),
			}),
		}),
	),
	'adTracker.adsLaunched': ads,
	'adTracker.adsStopped': ads,
	'adTracker.briefReady': plainEvent(
		z.looseObject({
			summary: z.string().nullish(),
			url: z.string().nullish().describe('The brief itself stays in the app.'),
			brief: z.looseObject({}).nullish(),
		}),
	),
	'adTracker.weeklyDigest': plainEvent(
		z.looseObject({
			summary: z.string().nullish(),
			url: z.string().nullish(),
			periodStart: z.string().nullish(),
			periodEnd: z.string().nullish(),
			totals: z.looseObject({}).nullish(),
			competitors: z.array(item).nullish(),
		}),
	),
	'webhookEndpoints.test': plainEvent(z.looseObject({})),
} as const;

export type SocialfetchEventName = keyof typeof eventSchemas;
export type SocialfetchEvents = {
	[Name in SocialfetchEventName]: z.infer<(typeof eventSchemas)[Name]>;
};

const FIXED: Record<string, SocialfetchEventName> = {
	'monitor.status_changed': 'monitors.statusChanged',
	'saved_query.matches': 'savedQueries.matches',
	'saved_query.spike': 'savedQueries.spike',
	'saved_query.threshold': 'savedQueries.threshold',
	'saved_query.briefing': 'savedQueries.briefing',
	'saved_query.view': 'savedQueries.view',
	'job.completed': 'jobs.completed',
	'ad_tracker.ads.launched': 'adTracker.adsLaunched',
	'ad_tracker.ads.stopped': 'adTracker.adsStopped',
	'ad_tracker.brief.ready': 'adTracker.briefReady',
	'ad_tracker.digest.weekly': 'adTracker.weeklyDigest',
	'webhook_endpoint.test': 'webhookEndpoints.test',
};

/** A monitor's event is named after what it watches: `twitter.search.list.new_items`. */
export function eventNameOf(type: string): SocialfetchEventName | undefined {
	if (Object.hasOwn(FIXED, type)) return FIXED[type];
	return /^[a-z0-9_.-]+\.new_items$/i.test(type)
		? 'monitors.newItems'
		: undefined;
}

export const eventDescriptions: Record<SocialfetchEventName, string> = {
	'monitors.newItems':
		'A monitor found new posts: up to 100 in data.items, in the shape of the endpoint it watches.',
	'monitors.statusChanged':
		'A monitor was paused, resumed, broke or ran out of credits; data.reason says why.',
	'savedQueries.matches': 'A saved query stored new posts.',
	'savedQueries.spike':
		"A saved query's last 24 hours were far louder than usual, or far more negative.",
	'savedQueries.threshold':
		"A saved query reached its volume alert's number of posts in an hour or a day.",
	'savedQueries.briefing': "A saved query's daily or weekly summary.",
	'savedQueries.view':
		'New posts matched a saved view whose alert is on (set in the Social Fetch app).',
	'jobs.completed': 'A batch job ended; read its results with jobs.get.',
	'adTracker.adsLaunched':
		'The Ad Tracker found new ads of a competitor in one ad library.',
	'adTracker.adsStopped':
		'The Ad Tracker found that ads of a competitor stopped running.',
	'adTracker.briefReady': "A competitor's monthly brief is ready in the app.",
	'adTracker.weeklyDigest': "The Ad Tracker's Monday summary of the week.",
	'webhookEndpoints.test':
		'A test event sent with webhookEndpoints.sendTest or from the app.',
};
