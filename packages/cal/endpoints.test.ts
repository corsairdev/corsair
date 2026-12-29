import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	calEndpointMeta,
	calEndpointSchemas,
	calEndpointsNested,
} from './endpoints/catalog';
import type { OpenApiSchema } from './endpoints/manifest';
import {
	calOperation,
	calOperationIds,
	definition,
} from './endpoints/manifest';
import type { CalOperationId } from './endpoints/operation-types';
import type { CalOperationEndpoint } from './endpoints/operations';
import type { CalContext } from './index';
import { cal } from './index';

const ctx = { key: 'fixture-token', db: {} } as CalContext;
const fixtureFile = {
	base64: 'AQID',
	filename: 'test.png',
	contentType: 'image/png',
};

function sample(schema: OpenApiSchema, response = false, index = 0): unknown {
	if (schema.$ref) return sample(definition(schema.$ref), response, index);
	if (schema.enum) return schema.enum[index % schema.enum.length];
	if (schema.const !== undefined) return schema.const;
	const first = (schema.oneOf ?? schema.anyOf)?.[0];
	if (first) return sample(first, response, index);
	if (schema.allOf) {
		const parts = schema.allOf.map((branch) => sample(branch, response, index));
		return parts.length === 1 ? parts[0] : Object.assign({}, ...parts);
	}
	if (schema.format === 'binary') return fixtureFile;
	if (schema.type === 'array') {
		const length = Math.min(
			schema.maxItems ?? 2,
			Math.max(schema.minItems ?? 0, 2),
		);
		return Array.from({ length }, (_, i) =>
			sample(schema.items ?? {}, response, i),
		);
	}
	if (schema.type === 'number' || schema.type === 'integer') {
		return Math.min(schema.maximum ?? 100, (schema.minimum ?? 1) + index);
	}
	if (schema.type === 'boolean') return true;
	if (schema.type === 'string') {
		if (schema.format === 'date-time') return '2026-09-01T10:00:00Z';
		if (schema.format === 'date') return '2026-09-01';
		if (schema.format === 'uuid')
			return `0192f3a1-7c2b-7d4e-9a10-${String(index + 1).padStart(12, '0')}`;
		if (schema.format === 'email') return 'guest@example.test';
		for (const text of [
			`a/b ?${index}`,
			`fixture${index}`,
			`12,calendar${index}`,
			'UTC',
			'2026-09-01',
			'#123456',
			'+15555550123',
			'https://example.test',
			'abc',
			'123456',
			'12:30',
			'en',
		]) {
			if (
				text.length < (schema.minLength ?? 0) ||
				text.length > (schema.maxLength ?? Number.POSITIVE_INFINITY)
			)
				continue;
			if (!schema.pattern || new RegExp(schema.pattern, 'u').test(text))
				return text;
		}
		return 'x'.repeat(schema.minLength ?? 1);
	}
	if (schema.type === 'null') return null;
	if (schema.type === 'object' || schema.properties) {
		const props = schema.properties ?? {};
		const required = [...(schema.required ?? [])];
		for (const key of Object.keys(props)) {
			if (required.length >= (schema.minProperties ?? 0)) break;
			if (!required.includes(key)) required.push(key);
		}
		return Object.fromEntries(
			Object.entries(props)
				.filter(([key]) => required.includes(key))
				.map(([key, value]) => [key, sample(value, response, index)]),
		);
	}
	return {};
}

function operationEndpoint(id: string) {
	const [group, action] = id.split('.');
	if (!group || !action) throw new Error('Invalid test operation');
	const groups = calEndpointsNested as unknown as Record<
		string,
		Record<string, CalOperationEndpoint<CalOperationId>>
	>;
	const endpoint = groups[group]?.[action];
	if (!endpoint) throw new Error('Missing test endpoint');
	return endpoint;
}

function fakeFetch(body?: unknown, status = body === undefined ? 204 : 200) {
	return jest.spyOn(global, 'fetch').mockImplementation(
		async () =>
			new Response(body === undefined ? null : JSON.stringify(body), {
				status,
				headers:
					body === undefined ? {} : { 'Content-Type': 'application/json' },
			}),
	);
}

afterEach(() => jest.restoreAllMocks());

describe('Cal API v2 wire contract', () => {
	it.each(calOperationIds)('%s', async (id) => {
		const op = calOperation(id);
		const required = new Set(op.input.required);
		const input: Record<string, unknown> = {};
		const expectedQuery: [string, string][] = [];
		const expectedBody: Record<string, unknown> = {};
		let expectedPath = op.path;
		let rawBody: unknown;
		const firstBranch = op.bodyAlternatives[0];
		const firstBody = firstBranch
			? (sample(firstBranch) as Record<string, unknown>)
			: {};
		for (const [field, location, wire, join] of op.fields) {
			const property = op.input.properties?.[field];
			if (!property || ['take', 'skip', 'allRemainingBookings'].includes(field))
				continue;
			if (
				!required.has(field) &&
				(location === 'body' || location === 'raw') &&
				!Object.hasOwn(firstBody, wire)
			)
				continue;
			const value =
				location === 'body' && Object.hasOwn(firstBody, wire)
					? firstBody[wire]
					: sample(property);
			input[field] = value;
			if (location === 'path')
				expectedPath = expectedPath.replace(
					`{${wire}}`,
					encodeURIComponent(String(value)),
				);
			if (location === 'query') {
				const values = Array.isArray(value)
					? join
						? [value.join(join)]
						: value
					: [value];
				for (const part of values) expectedQuery.push([wire, String(part)]);
			}
			if (location === 'body') expectedBody[wire] = value;
			if (location === 'raw') rawBody = value;
		}
		const result = op.output ? sample(op.output, true) : undefined;
		const fetcher = fakeFetch(result);
		expect(await operationEndpoint(id)(ctx, input)).toEqual(result);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [rawUrl, init] = fetcher.mock.calls[0] ?? [];
		const url = new URL(String(rawUrl));
		const headers = new Headers(init?.headers);
		expect(url.origin).toBe('https://api.cal.com');
		expect(url.pathname).toBe(expectedPath);
		expect([...url.searchParams]).toEqual(expectedQuery);
		expect(init?.method).toBe(op.method);
		expect(headers.get('Authorization')).toBe('Bearer fixture-token');
		expect(headers.get('cal-api-version')).toBe(op.version);
		expect(headers.has('x-cal-secret-key')).toBe(false);
		expect(headers.has('x-cal-client-id')).toBe(false);
		if (
			op.fields.some(
				([, location, name]) =>
					location === 'header' && name === 'Idempotency-Key',
			)
		)
			expect(headers.get('Idempotency-Key')).toBe(input.idempotencyKey);
		if (op.request === 'json') {
			expect(headers.get('Content-Type')).toBe('application/json');
			expect(JSON.parse(String(init?.body))).toEqual(rawBody ?? expectedBody);
		} else if (op.request === 'multipart') {
			expect(init?.body).toBeInstanceOf(FormData);
			expect(headers.has('Content-Type')).toBe(false);
			const file = (init?.body as FormData).get('file') as File;
			expect(file.name).toBe(fixtureFile.filename);
			expect(file.type).toBe(fixtureFile.contentType);
			expect([...new Uint8Array(await file.arrayBuffer())]).toEqual([1, 2, 3]);
		} else {
			expect(init?.body).toBeUndefined();
		}
	});

	it('publishes metadata and lazy schemas for exactly the full catalog', () => {
		expect(calOperationIds).toHaveLength(419);
		expect(Object.keys(calEndpointMeta)).toEqual(calOperationIds);
		expect(Object.keys(calEndpointSchemas)).toEqual(calOperationIds);
		const api = cal();
		expect(api.id).toBe('cal');
		expect(api.options?.authType).toBe('api_key');
		expect(Object.keys(api.authConfig ?? {})).toEqual([
			'api_key',
			'oauth_2',
			'managed',
		]);
	});

	it('keeps comma-joined statuses and repeats complete busy-times calendar values', async () => {
		const fetcher = fakeFetch({ status: 'success' });
		await calEndpointsNested.teamBookings.list(ctx, {
			teamId: 5,
			status: ['upcoming', 'past'],
		});
		await calEndpointsNested.calendars.listBusyTimes(ctx, {
			calendar: ['12,primary', '13,shared'],
			dateFrom: '2026-09-01',
			dateTo: '2026-09-02',
		});
		expect(
			new URL(String(fetcher.mock.calls[0]?.[0])).searchParams.getAll('status'),
		).toEqual(['upcoming,past']);
		expect(
			new URL(String(fetcher.mock.calls[1]?.[0])).searchParams.getAll(
				'calendar',
			),
		).toEqual(['12,primary', '13,shared']);
	});

	it('exposes the core ApiError status to authentication and retry handling', async () => {
		fakeFetch({ message: 'denied' }, 401);
		const promise = calEndpointsNested.me.get(ctx, {});
		await expect(promise).rejects.toBeInstanceOf(ApiError);
		await expect(promise).rejects.toMatchObject({ status: 401 });
	});
});

describe('errors', () => {
	const fails = async (promise: Promise<unknown>) =>
		promise.then(
			() => {
				throw new Error('expected a failure');
			},
			(error: unknown) => error as ApiError,
		);

	it("keeps Cal's reason and leaves out what the call sent", async () => {
		fakeFetch(
			{
				status: 'error',
				path: '/v2/bookings/private7Uid',
				error: {
					code: 'BadRequestException',
					message:
						'Attendee guest@example.test cannot book private7Uid: start must be in the future',
				},
			},
			400,
		);
		const error = await fails(
			calEndpointsNested.bookings.get(ctx, { uid: 'private7Uid' }),
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error.message).toBe(
			'Cal 400: Attendee [REDACTED] cannot book [REDACTED]: start must be in the future',
		);
		const dump = JSON.stringify({ ...error, message: error.message });
		expect(dump).not.toContain('private7Uid');
		expect(dump).not.toContain('guest@example.test');
		expect(dump).not.toContain('fixture-token');
	});

	it('falls back to the status when the body has no reason', async () => {
		fakeFetch('<html>gateway</html>', 418);
		const error = await fails(calEndpointsNested.me.get(ctx, {}));
		expect(error.message).toMatch(/^Cal 418: /);
		expect(error.message).not.toContain('html');
	});

	it('names the fields a request got wrong', async () => {
		const error = await fails(
			calEndpointsNested.bookings.get(ctx, {
				uid: 5,
				wrong: true,
			} as never),
		);
		expect(error.message).toContain('Invalid Cal request for bookings.get');
		expect(error.message).toContain('bookings.get takes');
	});

	it('explains the variant a union value came closest to', async () => {
		const error = await fails(
			calEndpointsNested.bookings.updateLocation(ctx, {
				bookingUid: 'abc',
				location: { type: 'link' } as never,
			}),
		);
		expect(error.message).toContain('location.link: ');
	});

	it.each(['', '.', '..'])('refuses the path value %j', async (uid) => {
		const fetchMock = fakeFetch({ status: 'success' });
		await expect(
			calEndpointsNested.bookings.get(ctx, { uid }),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('accepts a value Cal added to an enum', async () => {
		fakeFetch({ status: 'success', data: [{ uid: 'a', status: 'brand-new' }] });
		await expect(
			calEndpointsNested.bookings.list(ctx, {}),
		).resolves.toMatchObject({ data: [{ status: 'brand-new' }] });
	});

	it('returns a response that drifted from the spec with a warning', async () => {
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		const drifted = { status: 'success', data: 7 };
		for (const call of [
			() => calEndpointsNested.bookings.list(ctx, {}),
			() => calEndpointsNested.webhooks.delete(ctx, { webhookId: 'w' }),
		]) {
			fakeFetch(drifted);
			await expect(call()).resolves.toEqual(drifted);
			expect(warn).toHaveBeenLastCalledWith(
				expect.stringMatching(/^Unexpected Cal response for .*: data: /),
			);
		}
		fakeFetch('a page instead of data');
		await expect(calEndpointsNested.bookings.list(ctx, {})).rejects.toThrow(
			'Unexpected Cal response for bookings.list',
		);
	});
});

describe('legacy booking operations', () => {
	const booking = {
		uid: 'a/b ?',
		id: 7,
		status: 'accepted',
		start: '2026-09-01T10:00:00Z',
	};
	const attendee = {
		name: 'Test attendee',
		email: 'person@example.test',
		timeZone: 'UTC',
	};
	const { bookings } = calEndpointsNested;

	it('lists bookings with cursor by default and offset when take or skip is used', async () => {
		const fetcher = fakeFetch({ status: 'success', data: [booking] });
		const previous = await bookings.list(ctx, {
			take: 3,
			skip: 0,
			eventTypeId: 2,
			teamId: 8,
			status: 'upcoming',
		});
		const upcoming = await bookings.list(ctx, {
			cursor: 'page',
			limit: 3,
			sortUpdatedAt: 'asc',
			bookingUid: booking.uid,
			afterCreatedAt: booking.start,
		});
		expect(previous.data).toEqual([booking]);
		expect(upcoming.data).toEqual([booking]);
		expect(
			new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('cal-api-version'),
		).toBe('2024-08-13');
		expect(
			new Headers(fetcher.mock.calls[1]?.[1]?.headers).get('cal-api-version'),
		).toBe('2026-05-01');
		expect(
			new URL(String(fetcher.mock.calls[0]?.[0])).searchParams.get('skip'),
		).toBe('0');
		expect(
			new URL(String(fetcher.mock.calls[0]?.[0])).searchParams.get(
				'eventTypeId',
			),
		).toBe('2');
		expect(
			new URL(String(fetcher.mock.calls[1]?.[0])).searchParams.get('cursor'),
		).toBe('page');
		await expect(bookings.list(ctx, { skip: 0, limit: 10 })).rejects.toThrow(
			'Invalid Cal request',
		);
		expect(fetcher).toHaveBeenCalledTimes(2);
	});

	it('gets a booking using the old uid input and encoded path', async () => {
		const fetcher = fakeFetch({ status: 'success', data: booking });
		const result = await bookings.get(ctx, { uid: booking.uid });
		expect(result).toEqual({ status: 'success', data: booking });
		expect(String(fetcher.mock.calls[0]?.[0])).toBe(
			'https://api.cal.com/v2/bookings/a%2Fb%20%3F',
		);
	});

	it('creates a booking with the original flat fields and with the newer fields', async () => {
		const fetcher = fakeFetch({ status: 'success', data: booking });
		const legacy = {
			start: booking.start,
			eventTypeId: 2,
			attendee,
			meetingUrl: 'https://example.test',
			metadata: { source: 'fixture' },
			lengthInMinutes: 15,
			bookingFieldsResponses: { reason: 'fixture' },
		};
		await bookings.create(ctx, legacy);
		const extended = {
			start: booking.start,
			attendee: { ...attendee, phoneNumber: '+15555550123' },
			eventTypeSlug: 'planning',
			username: 'organizer',
			guests: ['guest@example.test'],
		};
		await bookings.create(ctx, extended);
		expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual(
			legacy,
		);
		expect(JSON.parse(String(fetcher.mock.calls[1]?.[1]?.body))).toEqual(
			extended,
		);
		expect(
			new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('cal-api-version'),
		).toBe('2026-02-25');
	});

	it.each([
		[
			'cancel',
			{ cancellationReason: 'changed', allRemainingBookings: true },
			{ cancellationReason: 'changed', cancelSubsequentBookings: true },
		],
		[
			'reschedule',
			{ start: booking.start, rescheduledBy: attendee.email },
			{ start: booking.start, rescheduledBy: attendee.email },
		],
		['confirm', {}, undefined],
		['decline', { reason: 'busy' }, { reason: 'busy' }],
	] as const)('keeps the old %s input', async (action, fields, expected) => {
		const fetcher = fakeFetch({ status: 'success', data: booking });
		await operationEndpoint(`bookings.${action}`)(ctx, {
			uid: booking.uid,
			...fields,
		});
		const [url, init] = fetcher.mock.calls[0] ?? [];
		expect(String(url)).toBe(
			`https://api.cal.com/v2/bookings/a%2Fb%20%3F/${action}`,
		);
		expect(new Headers(init?.headers).get('cal-api-version')).toBe(
			'2026-02-25',
		);
		expect(
			init?.body === undefined ? undefined : JSON.parse(String(init.body)),
		).toEqual(expected);
		expect(calEndpointMeta[`bookings.${action}`].riskLevel).toBe('destructive');
	});

	it('confirms fallback version headers for attendee, guest, location and routing trace routes', () => {
		for (const id of [
			'bookingAttendees.add',
			'bookingAttendees.list',
			'bookingAttendees.get',
			'bookings.addGuests',
			'bookings.updateLocation',
			'bookings.getRoutingTrace',
		]) {
			expect(calOperation(id).version).toBe('2024-08-13');
		}
		expect(calOperation('me.get').version).toBeNull();
		expect(calOperation('orgBookings.list').version).toBe('2026-05-01');
	});
});

it('calls the new catalog through the bound Corsair client', async () => {
	const fetcher = fakeFetch({ status: 'success', data: { id: 123 } });
	const corsair = createCorsair({ plugins: [cal({ key: 'bound-test-key' })] });
	await expect(corsair.cal.api.me.get({})).resolves.toMatchObject({
		data: { id: 123 },
	});
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer bound-test-key');
});

it('sends recurring and instant booking fields through the same create operation', async () => {
	const fetcher = fakeFetch({ status: 'success', data: [] });
	const attendee = {
		name: 'Test attendee',
		email: 'person@example.test',
		timeZone: 'UTC',
	};
	const instant = {
		attendee,
		eventTypeId: 8,
		instant: true as const,
		instantMeetingExpiresInSeconds: 90,
	};
	const recurring = {
		attendee,
		eventTypeId: 9,
		start: '2026-09-01T10:00:00Z',
		recurrenceCount: 3,
	};
	await calEndpointsNested.bookings.create(ctx, instant);
	await calEndpointsNested.bookings.create(ctx, recurring);
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual(instant);
	expect(JSON.parse(String(fetcher.mock.calls[1]?.[1]?.body))).toEqual(
		recurring,
	);
});
