import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import {
	garminRetryWaitMs,
	retryAfterHeaderMs,
	statusDescription,
} from '../client';
import type { GarminContext } from '../index';

/**
 * Accounts that sign in with Garmin (`oauth_2`, `managed`) can't read
 * Garmin's data on demand: Garmin pushes each summary to the Corsair Hub
 * after the user's device syncs, and Hub keeps it for that Garmin user. These
 * operations read that store, sending the account's Garmin access token so
 * Hub can tell whose data to return.
 */

/** The Corsair Hub that receives Garmin's pushes. */
export const GARMIN_DEFAULT_STORE_URL = 'https://auth.corsair.dev';

/** How long one read of the store may take. */
const STORE_TIMEOUT_MS = 30_000;

/** The summary types Garmin pushes, by the list key Garmin sends them under. */
export const GARMIN_SUMMARY_TYPES = [
	'dailies',
	'epochs',
	'sleeps',
	'bodyComps',
	'stressDetails',
	'userMetrics',
	'pulseox',
	'allDayRespiration',
	'healthSnapshot',
	'hrv',
	'bloodPressures',
	'skinTemp',
	'nutrition',
	'hydration',
	'breathingVariations',
	'activities',
	'activityDetails',
	'manuallyUpdatedActivities',
	'moveIQActivities',
	'mct',
] as const;

export type GarminSummaryType = (typeof GARMIN_SUMMARY_TYPES)[number];

/** The auth types whose accounts read the store instead of the Personal API. */
export const GARMIN_SIGN_IN_AUTH_TYPES = ['oauth_2', 'managed'] as const;

/** The data source to credit, on every answer. */
const SOURCE = 'Garmin' as const;

const SYNC_NOTE =
	'Garmin sends data to Corsair after each sync of the watch or phone app, starting from when the user connected Garmin to Corsair; older data cannot be fetched. Ask the user to sync their device in Garmin Connect, then try again.';

const DAY = /^(\d{4})-(\d{2})-(\d{2})$/;
/** An ISO time with its offset, to the millisecond (Hub's precision). */
const ISO_TIME =
	/^(\d{4}-\d{2}-\d{2})T([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/;

/** A real calendar day; `setUTCFullYear` keeps years 0000-0099 as written. */
function isCalendarDay(value: string): boolean {
	const day = DAY.exec(value);
	if (!day) return false;
	const [year, month, date] = day.slice(1).map(Number) as [
		number,
		number,
		number,
	];
	const parsed = new Date(0);
	parsed.setUTCFullYear(year, month - 1, date);
	return (
		parsed.getUTCFullYear() === year &&
		parsed.getUTCMonth() === month - 1 &&
		parsed.getUTCDate() === date
	);
}

/**
 * A real calendar day (`YYYY-MM-DD`), or an ISO time with its offset whose
 * date part is a real day too (`Date.parse` would roll Feb 30 into March).
 */
function isDayOrTime(value: string): boolean {
	if (DAY.test(value)) return isCalendarDay(value);
	const time = ISO_TIME.exec(value);
	return (
		time !== null &&
		isCalendarDay(time[1] ?? '') &&
		!Number.isNaN(Date.parse(value))
	);
}

/**
 * The moment a bound stands for, to check the range's order: a bare start day
 * is its first moment and a bare end day its last (Hub reads an end day as
 * the whole day).
 */
function momentOf(value: string, end: boolean): number {
	if (!DAY.test(value)) return Date.parse(value);
	const start = Date.parse(`${value}T00:00:00Z`);
	return end ? start + 24 * 60 * 60 * 1000 - 1 : start;
}

const DateBound = z
	.string()
	.refine(isDayOrTime, { message: 'expected YYYY-MM-DD or an ISO time' });

export const GarminSummariesListInputSchema = z
	.object({
		type: z
			.enum(GARMIN_SUMMARY_TYPES)
			.describe(
				'The summary type to read; see the operation description for which type answers which question.',
			),
		startDate: DateBound.optional().describe(
			'First day (YYYY-MM-DD) or moment (ISO time) to include.',
		),
		endDate: DateBound.optional().describe(
			'Last day (YYYY-MM-DD) or moment (ISO time) to include.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 1 to 200 (50 when omitted).'),
		cursor: z
			.string()
			.min(1)
			.max(1024)
			.optional()
			.describe("The previous page's `nextCursor`, for the next page."),
	})
	.strict()
	.refine(
		(input) =>
			input.startDate === undefined ||
			input.endDate === undefined ||
			momentOf(input.startDate, false) <= momentOf(input.endDate, true),
		{ message: 'startDate must not be after endDate', path: ['endDate'] },
	);

export const GarminSummariesStatusInputSchema = z.object({}).strict();

/** One summary as Garmin sent it; fields differ by type, so they pass through. */
const GarminSummaryRecordSchema = z.looseObject({
	summaryType: z.string().optional(),
});

export const GarminSummariesListOutputSchema = z.object({
	type: z.string(),
	records: z.array(GarminSummaryRecordSchema),
	nextCursor: z.string().nullable(),
	source: z.literal(SOURCE),
	note: z.string().optional(),
});

const GarminSummaryTypeStatusSchema = z.looseObject({
	type: z.string(),
	count: z.number(),
	newest: z.string().nullable().optional(),
	oldest: z.string().nullable().optional(),
});

export const GarminSummariesStatusOutputSchema = z.object({
	userId: z.string(),
	permissions: z.array(z.string()).nullable(),
	lastPushAt: z.string().nullable(),
	types: z.array(GarminSummaryTypeStatusSchema),
	source: z.literal(SOURCE),
	note: z.string().optional(),
});

/** What Hub answers for a page of records. */
const StoreRecordsSchema = z.looseObject({
	type: z.string().optional(),
	records: z.array(GarminSummaryRecordSchema),
	nextCursor: z.string().nullable().optional(),
});

/** What Hub answers for the account's status. */
const StoreStatusSchema = z.looseObject({
	userId: z.string(),
	permissions: z.array(z.string()).nullable().optional(),
	lastPushAt: z.string().nullable().optional(),
	types: z.array(GarminSummaryTypeStatusSchema).optional(),
});

export type GarminSummariesListInput = z.input<
	typeof GarminSummariesListInputSchema
>;
export type GarminSummariesListOutput = z.output<
	typeof GarminSummariesListOutputSchema
>;
export type GarminSummariesStatusInput = z.input<
	typeof GarminSummariesStatusInputSchema
>;
export type GarminSummariesStatusOutput = z.output<
	typeof GarminSummariesStatusOutputSchema
>;

/** The account's auth type: the one core resolved, else the plugin's option. */
export function garminAuthTypeOf(ctx: object): string {
	if ('authType' in ctx && typeof ctx.authType === 'string') {
		return ctx.authType;
	}
	if (
		'options' in ctx &&
		typeof ctx.options === 'object' &&
		ctx.options !== null &&
		'authType' in ctx.options &&
		typeof ctx.options.authType === 'string'
	) {
		return ctx.options.authType;
	}
	return 'api_key';
}

export function isGarminSignInAccount(ctx: object): boolean {
	const authType = garminAuthTypeOf(ctx);
	return authType === 'oauth_2' || authType === 'managed';
}

/** The refusal a Personal API operation gives a Garmin sign-in account. */
export function personalApiOnSignInMessage(id: string): string {
	return `garmin ${id} reads Garmin's Personal API, which needs a Personal API key account. This account signed in with Garmin: use garmin summaries.list for its data (and summaries.status to see what Garmin has sent so far).`;
}

/** The refusal a summaries operation gives a Personal API key account. */
export function summariesOnKeyAccountMessage(id: string): string {
	return `garmin ${id} works only for accounts that signed in with Garmin. This account uses a Personal API key: use the other garmin operations instead, such as sleep.getDaily, dailySummaries.list, hrv.listDaily or activities.search.`;
}

/**
 * The store's base URL. The Garmin access token goes there, so it must be
 * https (plain http only for a Hub on this machine) and carry no credentials,
 * query or fragment of its own.
 */
export function garminStoreBase(storeUrl: string | undefined): string {
	const raw = (storeUrl ?? GARMIN_DEFAULT_STORE_URL).trim();
	let url: URL;
	try {
		url = new URL(raw);
	} catch {
		throw new Error('garmin storeUrl is not a valid URL');
	}
	const local =
		url.hostname === 'localhost' ||
		url.hostname === '127.0.0.1' ||
		url.hostname === '[::1]';
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && local)) {
		throw new Error(
			'garmin storeUrl must use https (plain http only for localhost): the Garmin sign-in token is sent there',
		);
	}
	if (url.username || url.password || url.search || url.hash) {
		throw new Error(
			'garmin storeUrl must be a plain base URL, with no credentials, query or fragment',
		);
	}
	return `${url.origin}${url.pathname.replace(/\/+$/, '')}`;
}

/** The store URL of a read, with its query in a fixed order. */
export function garminStoreUrl(
	base: string,
	path: string,
	query: Record<string, string | number | undefined> = {},
): string {
	const params = new URLSearchParams();
	for (const [key, value] of Object.entries(query)) {
		if (value !== undefined) params.set(key, String(value));
	}
	const search = params.toString();
	return `${base}${path}${search ? `?${search}` : ''}`;
}

/** The core-provided token refresh for a 401, when the account has one. */
// `unknown` because core's refresh hook is untyped on the context: the caller
// checks that the result is a non-empty string before using it.
function refresherOf(ctx: object): (() => Promise<unknown>) | undefined {
	if (!('_refreshAuth' in ctx)) return undefined;
	const refresh = ctx._refreshAuth;
	if (typeof refresh !== 'function') return undefined;
	return async () => refresh.call(ctx);
}

/** The store's reason for a refusal: `{"error": "..."}`, cut short, never echoed request data. */
function storeReason(body: unknown, token: string): string | undefined {
	const raw =
		typeof body === 'object' &&
		body !== null &&
		'error' in body &&
		typeof body.error === 'string'
			? body.error
			: typeof body === 'string' && body && !body.trimStart().startsWith('<')
				? body
				: undefined;
	if (!raw) return undefined;
	const text = token.length >= 4 ? raw.split(token).join('[REDACTED]') : raw;
	return text.trim().slice(0, 300) || undefined;
}

/** A token refresh, held to the same limit as one store read. */
async function withinStoreLimit<T>(
	work: Promise<T>,
	id: string,
	host: string,
): Promise<T> {
	const signal = AbortSignal.timeout(STORE_TIMEOUT_MS);
	let onAbort: (() => void) | undefined;
	const late = new Promise<never>((_, reject) => {
		onAbort = () =>
			reject(
				new Error(`garmin ${id}: Corsair Hub (${host}) did not answer in time`),
			);
		signal.addEventListener('abort', onAbort, { once: true });
	});
	try {
		return await Promise.race([work, late]);
	} finally {
		if (onAbort) signal.removeEventListener('abort', onAbort);
	}
}

/** The message for a store answer that isn't a 2xx. */
function storeFailureMessage(
	id: string,
	status: number,
	reason: string | undefined,
): string {
	const why = reason ? `: ${reason}` : '';
	if (status === 400) return `garmin ${id} was refused by Corsair Hub${why}`;
	if (status === 403)
		return `garmin ${id}: Corsair Hub refused to share this Garmin data${why}`;
	if (status === 404)
		return `garmin ${id}: this Corsair Hub has no Garmin data store (it answered 404)${why}. Sign-in accounts need a Hub that receives Garmin's data.`;
	if (status === 429)
		return `garmin ${id}: Corsair Hub is rate limiting Garmin reads; try again shortly${why}`;
	if (status === 503)
		return `garmin ${id}: Corsair Hub's Garmin data store is not available right now; try again shortly${why}`;
	if (status === 502)
		return `garmin ${id}: Corsair Hub could not reach Garmin to confirm this sign-in; try again in a minute${why}`;
	return `garmin ${id}: Corsair Hub answered ${status} ${statusDescription(status)}${why}`;
}

/**
 * One read of the store. A 401 refreshes the sign-in once and tries again; a
 * second 401 means the sign-in is gone and the user must connect Garmin again.
 * A 429 or 502/503/504 is retried as the Personal API calls are.
 */
async function readStore(
	ctx: GarminContext,
	id: string,
	path: string,
	query: Record<string, string | number | undefined>,
): Promise<unknown> {
	const base = garminStoreBase(ctx.options.storeUrl);
	const url = garminStoreUrl(base, path, query);
	const host = new URL(base).host;
	const authType = garminAuthTypeOf(ctx);
	let token = ctx.key;
	if (!token) throw new AuthMissingError('garmin', authType);
	const refresh = refresherOf(ctx);
	let refreshes = 0;
	let waited = 0;
	// Counts only the 429/5xx retries, so a 401 refresh doesn't use one up.
	let transientAttempt = 0;
	for (;;) {
		let response: Response;
		try {
			response = await fetch(url, {
				method: 'GET',
				headers: {
					Accept: 'application/json',
					Authorization: `Bearer ${token}`,
				},
				signal: AbortSignal.timeout(STORE_TIMEOUT_MS),
			});
		} catch (error) {
			const name =
				error instanceof Error || error instanceof DOMException
					? error.name
					: '';
			if (name === 'TimeoutError' || name === 'AbortError') {
				throw new Error(
					`garmin ${id}: Corsair Hub (${host}) did not answer in time`,
				);
			}
			let detail = error instanceof Error ? error.message : String(error);
			if (token.length >= 4) detail = detail.split(token).join('[REDACTED]');
			throw new Error(
				`garmin ${id} could not reach Corsair Hub (${host}): ${detail.slice(0, 200)}`,
			);
		}
		let text = '';
		try {
			text = await response.text();
		} catch {
			// A 2xx with no readable body has nothing to return. A failure keeps
			// its status, so a 401 still refreshes and a 503 still backs off.
			if (response.ok) {
				throw new Error(
					`garmin ${id}: Corsair Hub answered ${response.status}, but the answer broke off; call it again`,
				);
			}
		}
		// `unknown` because the body is untrusted JSON until a schema parses it.
		let body: unknown;
		if (text.trim()) {
			try {
				body = JSON.parse(text);
			} catch {
				body = text;
			}
		}
		if (response.ok) return body;

		if (response.status === 401) {
			if (refreshes === 0 && refresh) {
				refreshes += 1;
				let fresh = await withinStoreLimit(refresh(), id, host);
				// A refresh that joined another call's lookup can hand back the
				// token Hub just refused; that lookup has settled, so ask once more.
				if (fresh === token)
					fresh = await withinStoreLimit(refresh(), id, host);
				if (typeof fresh === 'string' && fresh && fresh !== token) {
					token = fresh;
					continue;
				}
			}
			throw new AuthMissingError(
				'garmin',
				authType,
				`garmin ${id}: Garmin no longer accepts this sign-in (it expired or the user removed Corsair's access in Garmin Connect). Connect Garmin again to keep reading its data.`,
				{
					connectUrl: null,
					tenantId: ctx.tenantId ?? null,
					reason: 'revoked',
				},
			);
		}

		// Only a 400 carries Hub's own reason (a bad type or date the caller
		// sent); other refusals use fixed text so nothing from a store answer,
		// such as a Garmin user's data, can reach the error.
		const reason =
			response.status === 400 ? storeReason(body, token) : undefined;
		const retryAfter = retryAfterHeaderMs(response.headers.get('retry-after'));
		const error = new ApiError(
			{ method: 'GET', url: path, query },
			{
				url: `${base}${path}`,
				ok: false,
				status: response.status,
				statusText: statusDescription(response.status),
				body: reason === undefined ? undefined : { error: reason },
			},
			storeFailureMessage(id, response.status, reason),
			retryAfter === undefined ? undefined : { retryAfter },
		);
		transientAttempt += 1;
		const wait = garminRetryWaitMs(
			error,
			transientAttempt,
			{ retrySafe: true },
			waited,
		);
		if (wait !== undefined) {
			waited += wait;
			await new Promise((done) => setTimeout(done, wait));
			continue;
		}
		throw error;
	}
}

function refuseKeyAccounts(ctx: GarminContext, id: string): void {
	if (!isGarminSignInAccount(ctx)) {
		throw new Error(summariesOnKeyAccountMessage(id));
	}
}

/**
 * Issue paths and zod's messages, which name what was expected rather than
 * the value sent. An unknown key is only counted: its name could be anything
 * the caller typed, an email address included.
 */
function invalidInput(
	id: string,
	error: z.ZodError,
	fields: readonly string[],
): Error {
	const issues = error.issues
		.slice(0, 5)
		.map((issue) => {
			const where = issue.path.map(String).join('.') || 'input';
			if (issue.code === 'unrecognized_keys') {
				const count = issue.keys.length;
				return `${where}: ${count} unknown field${count === 1 ? '' : 's'}; this operation takes ${fields.join(', ') || 'no fields'}`;
			}
			return `${where}: ${issue.message}`;
		})
		.join('; ');
	return new Error(`Invalid input for garmin ${id}: ${issues}`);
}

const LIST_FIELDS = ['type', 'startDate', 'endDate', 'limit', 'cursor'];

export const summariesList: CorsairEndpoint<
	GarminContext,
	GarminSummariesListInput,
	GarminSummariesListOutput
> = async (ctx, input) => {
	const id = 'summaries.list';
	refuseKeyAccounts(ctx, id);
	const parsed = GarminSummariesListInputSchema.safeParse(input ?? {});
	if (!parsed.success) throw invalidInput(id, parsed.error, LIST_FIELDS);
	const { type, startDate, endDate, limit, cursor } = parsed.data;
	const body = await readStore(ctx, id, '/v1/garmin/records', {
		type,
		from: startDate,
		to: endDate,
		limit: limit ?? 50,
		cursor,
	});
	const page = StoreRecordsSchema.safeParse(body);
	if (!page.success) {
		throw new Error(
			`garmin ${id}: Corsair Hub answered in a shape this plugin does not know (expected records and nextCursor)`,
		);
	}
	const nextCursor = page.data.nextCursor ?? null;
	const result: GarminSummariesListOutput = {
		type: page.data.type ?? type,
		records: page.data.records,
		nextCursor,
		source: SOURCE,
	};
	if (page.data.records.length === 0 && nextCursor === null) {
		result.note = `${cursor ? 'No more' : 'No'} Garmin ${type} records${startDate || endDate ? ' in this range' : ''}. ${SYNC_NOTE}`;
	}
	await logEventFromContext(
		ctx,
		'garmin.operation',
		{ operationId: id },
		'completed',
	);
	return result;
};

/** What each Garmin permission lets Garmin send, for the status note. */
const PERMISSION_DATA: Record<string, string> = {
	HEALTH_EXPORT: 'health data (sleep, daily summaries, heart rate, stress)',
	ACTIVITY_EXPORT: 'activities and workouts',
	MCT_EXPORT: 'menstrual cycle tracking',
};

export const summariesStatus: CorsairEndpoint<
	GarminContext,
	GarminSummariesStatusInput,
	GarminSummariesStatusOutput
> = async (ctx, input) => {
	const id = 'summaries.status';
	refuseKeyAccounts(ctx, id);
	const parsed = GarminSummariesStatusInputSchema.safeParse(input ?? {});
	if (!parsed.success) throw invalidInput(id, parsed.error, []);
	const body = await readStore(ctx, id, '/v1/garmin/status', {});
	const status = StoreStatusSchema.safeParse(body);
	if (!status.success) {
		throw new Error(
			`garmin ${id}: Corsair Hub answered in a shape this plugin does not know (expected userId, permissions, lastPushAt and types)`,
		);
	}
	const permissions = status.data.permissions ?? null;
	const lastPushAt = status.data.lastPushAt ?? null;
	const types = status.data.types ?? [];
	const notes: string[] = [];
	if (lastPushAt === null || types.every((entry) => entry.count === 0)) {
		notes.push(
			`Garmin has not sent any data for this account yet. ${SYNC_NOTE}`,
		);
	}
	if (permissions) {
		const withheld = Object.entries(PERMISSION_DATA)
			.filter(([permission]) => !permissions.includes(permission))
			.map(([, data]) => data);
		if (withheld.length > 0) {
			notes.push(
				`The user has not shared ${withheld.join(', ')} with Corsair; they can change that in Garmin Connect's connected apps settings or by connecting Garmin again.`,
			);
		}
	}
	const result: GarminSummariesStatusOutput = {
		userId: status.data.userId,
		permissions,
		lastPushAt,
		types,
		source: SOURCE,
		...(notes.length > 0 ? { note: notes.join(' ') } : {}),
	};
	await logEventFromContext(
		ctx,
		'garmin.operation',
		{ operationId: id },
		'completed',
	);
	return result;
};

export const garminSummariesEndpoints = {
	list: summariesList,
	status: summariesStatus,
} as const;

export const garminSummariesSchemas = {
	'summaries.list': {
		input: GarminSummariesListInputSchema,
		output: GarminSummariesListOutputSchema,
	},
	'summaries.status': {
		input: GarminSummariesStatusInputSchema,
		output: GarminSummariesStatusOutputSchema,
	},
} as const;

export const garminSummariesMeta = {
	'summaries.list': {
		riskLevel: 'read',
		description:
			"Reads Garmin data for an account that signed in with Garmin, newest first. Garmin sends each summary to Corsair after the user's watch or phone app syncs, so the data covers only the time since the user connected Garmin to Corsair; older history can't be fetched, and a new day's data appears only after the next sync. Pick `type` by the question: `sleeps` for sleep duration, stages and sleep score; `dailies` for steps, calories, resting heart rate, intensity minutes, stress averages and Body Battery; `epochs` for 15-minute activity slices through the day; `stressDetails` for stress and Body Battery through the day; `hrv` for overnight heart rate variability; `pulseox` for blood oxygen (SpO2); `allDayRespiration` for breathing rate; `bodyComps` for weight, BMI and body fat; `userMetrics` for VO2 max and fitness age; `healthSnapshot` for Health Snapshot sessions; `bloodPressures`, `skinTemp`, `nutrition`, `hydration` and `breathingVariations` for those readings; `activities` for workouts such as runs, rides, swims and strength sessions (distance, duration, heart rate, pace); `activityDetails` for each workout's per-sample data (heart rate, GPS, pace over time); `manuallyUpdatedActivities` for workouts the user entered or edited by hand; `moveIQActivities` for activities the device detected on its own; `mct` for menstrual cycle tracking (cycle day, phase, predicted cycle and period length). `startDate` and `endDate` take YYYY-MM-DD or an ISO time. Up to `limit` records a page (50 by default, 200 at most; a page of large records can hold fewer); while `nextCursor` isn't null, pass it back as `cursor`, with the same `type` and dates, for the next page. Each record is Garmin's summary with its `summaryType`. An empty answer carries a `note` on when data arrives. Credit Garmin as the source when you use this data. Personal API key accounts use the other Garmin operations instead.",
	},
	'summaries.status': {
		riskLevel: 'read',
		description:
			"Shows what Garmin has sent Corsair for an account that signed in with Garmin: the Garmin user id, the data the user agreed to share (`permissions`), when Garmin last sent data (`lastPushAt`) and, per summary type, how many records there are and the oldest and newest. Use it to explain missing data: Garmin's data starts when the user connects and arrives after each device sync, and a `note` says so when nothing has arrived or some data isn't shared. Credit Garmin as the source. Personal API key accounts use the other Garmin operations instead.",
	},
} as const;
