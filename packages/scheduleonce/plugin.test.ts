import type { CorsairErrorHandler, RawWebhookRequest } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { ScheduleonceKeyBuilderContext } from './index';
import {
	scheduleonce,
	scheduleonceAuthConfig,
	scheduleonceEndpointSchemas,
} from './index';

// The 38 caller-facing operations, as 'group.op' paths. This list is the
// source of truth for the PR operation table.
const OPERATIONS = [
	'test.validateKey',
	'bookings.list',
	'bookings.get',
	'bookings.cancel',
	'bookings.noShow',
	'bookings.requestReschedule',
	'bookings.reassign',
	'bookingCalendars.list',
	'bookingCalendars.get',
	'bookingCalendars.timeSlots',
	'bookingCalendars.book',
	'bookingCalendars.oneTimeLink',
	'bookingPages.list',
	'bookingPages.get',
	'eventTypes.list',
	'eventTypes.get',
	'masterPages.list',
	'masterPages.get',
	'masterPages.oneTimeLink',
	'users.list',
	'users.create',
	'users.get',
	'users.update',
	'users.delete',
	'users.getAvailability',
	'users.updateAvailability',
	'teams.list',
	'teams.get',
	'contacts.list',
	'contacts.create',
	'contacts.get',
	'contacts.update',
	'contacts.delete',
	'webhooks.create',
	'webhooks.list',
	'webhooks.get',
	'webhooks.delete',
	'smsNotifications.list',
] as const;

// The 13 webhook paths of the nested webhooks map.
const WEBHOOKS = [
	'bookings.booking',
	'bookings.scheduled',
	'bookings.rescheduled',
	'bookings.canceledThenRescheduled',
	'bookings.canceledRescheduleRequested',
	'bookings.canceled',
	'bookings.completed',
	'bookings.noShow',
	'bookings.reassigned',
	'conversations.conversation',
	'conversations.started',
	'conversations.closed',
	'conversations.abandoned',
] as const;

type ErrorHandler = {
	match: (error: Error) => boolean;
	handler: (error: Error) => Promise<{ maxRetries: number }>;
};
type KeyBuilder = (
	ctx: ScheduleonceKeyBuilderContext,
	source: string,
) => Promise<string>;

/** Reads an entry that must exist, so a missing one fails as an assertion. */
function required<T>(source: Record<string, T>, key: string): T {
	const value = source[key];
	if (value === undefined) {
		throw new Error(`Expected "${key}" to be registered`);
	}
	return value;
}

type EndpointTreeShape = Record<string, unknown>; // unknown: the tree is only walked for its group.op keys, never called

function flatten(endpoints: EndpointTreeShape): string[] {
	const paths: string[] = [];
	for (const [group, members] of Object.entries(endpoints)) {
		for (const name of Object.keys(members as EndpointTreeShape)) {
			paths.push(`${group}.${name}`);
		}
	}
	return paths.sort();
}

describe('scheduleonce plugin', () => {
	const plugin = scheduleonce();
	const keyBuilderOf = (candidate: {
		keyBuilder?: unknown; // unknown: read off the built plugin, never called with real args here
	}): KeyBuilder => candidate.keyBuilder as KeyBuilder;

	function metaOf(operation: (typeof OPERATIONS)[number]) {
		const entry = plugin.endpointMeta?.[operation];
		if (!entry) throw new Error(`Expected "${operation}" to have meta`);
		return entry;
	}

	it('registers every advertised operation', () => {
		expect(plugin.id).toBe('scheduleonce');
		expect(flatten(plugin.endpoints as EndpointTreeShape)).toEqual(
			[...OPERATIONS].sort(),
		);
	});

	it('offers api_key auth only', () => {
		expect(Object.keys(scheduleonceAuthConfig)).toEqual(['api_key']);
		expect(plugin.options?.authType).toBe('api_key');
	});

	it('declares input and output schemas for each operation', () => {
		expect(Object.keys(scheduleonceEndpointSchemas).sort()).toEqual(
			[...OPERATIONS].sort(),
		);

		for (const operation of OPERATIONS) {
			const entry = scheduleonceEndpointSchemas[operation];
			expect(entry.input).toBeDefined();
			expect(entry.output).toBeDefined();
		}
	});

	it('describes each operation without generator placeholder text', () => {
		for (const operation of OPERATIONS) {
			const entry = metaOf(operation);
			expect(entry.description?.length).toBeGreaterThan(20);
			expect(entry.description).not.toMatch(/example/i);
		}
	});

	it('classifies the risky operations', () => {
		for (const operation of [
			'bookings.cancel',
			'bookings.noShow',
			'users.delete',
			'contacts.delete',
			'webhooks.delete',
		] as const) {
			const entry = metaOf(operation);
			expect([operation, entry.riskLevel]).toEqual([operation, 'destructive']);
			expect(entry.irreversible).toBe(true);
		}

		// These email or text a guest, host or invited user (users.create also
		// takes a paid seat), so they ask for approval too.
		for (const operation of [
			'bookings.requestReschedule',
			'bookings.reassign',
			'bookingCalendars.book',
			'users.create',
		] as const) {
			expect([operation, metaOf(operation).riskLevel]).toEqual([
				operation,
				'destructive',
			]);
		}
		expect(metaOf('contacts.update').riskLevel).toBe('write');
		expect(metaOf('smsNotifications.list').riskLevel).toBe('read');
		expect(metaOf('webhooks.create').riskLevel).toBe('write');
		expect(metaOf('test.validateKey').riskLevel).toBe('read');
	});

	it('registers every webhook with payload and response schemas', () => {
		const webhookSchemas = plugin.webhookSchemas ?? {};
		expect(Object.keys(webhookSchemas).sort()).toEqual([...WEBHOOKS].sort());

		for (const path of WEBHOOKS) {
			const entry = required(webhookSchemas, path);
			expect(entry.payload).toBeDefined();
			expect(entry.response).toBeDefined();
		}
	});

	it('matches deliveries that carry the Oncehub-Signature header', () => {
		const matcher = plugin.pluginWebhookMatcher;
		if (!matcher) throw new Error('Expected a pluginWebhookMatcher');
		const request = (headers: Record<string, string>) =>
			({ headers }) as unknown as RawWebhookRequest; // unknown: the matcher reads only the headers
		expect(matcher(request({ 'Oncehub-Signature': 't=1,s=abc' }))).toBe(true);
		expect(matcher(request({ 'x-scheduleonce-signature': 'abc' }))).toBe(false);
	});

	describe('keyBuilder', () => {
		const keyContext = (keys: { apiKey?: string; webhookSignature?: string }) =>
			({
				authType: 'api_key',
				keys: {
					get_api_key: async () => keys.apiKey ?? null,
					get_webhook_signature: async () => keys.webhookSignature ?? null,
				},
			}) as unknown as ScheduleonceKeyBuilderContext; // unknown: the fixture stubs only the key getters keyBuilder reads

		it('returns the explicitly configured key', async () => {
			const configured = scheduleonce({ key: 'inline-key' });
			await expect(
				keyBuilderOf(configured)(keyContext({}), 'endpoint'),
			).resolves.toBe('inline-key');
		});

		it('falls back to the stored key', async () => {
			await expect(
				keyBuilderOf(plugin)(keyContext({ apiKey: 'stored-key' }), 'endpoint'),
			).resolves.toBe('stored-key');
		});

		it('returns the configured webhook secret for the webhook source', async () => {
			const configured = scheduleonce({ webhookSecret: 'whsec-inline' });
			await expect(
				keyBuilderOf(configured)(keyContext({}), 'webhook'),
			).resolves.toBe('whsec-inline');
		});

		it('falls back to the stored webhook signature', async () => {
			await expect(
				keyBuilderOf(plugin)(
					keyContext({ webhookSignature: 'stored-whsec' }),
					'webhook',
				),
			).resolves.toBe('stored-whsec');
		});

		it('throws AuthMissingError when no endpoint key is available', async () => {
			await expect(
				keyBuilderOf(plugin)(keyContext({}), 'endpoint'),
			).rejects.toBeInstanceOf(AuthMissingError);
		});

		it('throws AuthMissingError when no webhook secret is available', async () => {
			await expect(
				keyBuilderOf(plugin)(keyContext({}), 'webhook'),
			).rejects.toBeInstanceOf(AuthMissingError);
		});
	});

	describe('error handlers', () => {
		it('runs caller handlers first and lets the caller replace DEFAULT', () => {
			const mine = {
				match: () => false,
				handler: async () => ({ maxRetries: 0 }),
			};
			const callerDefault = {
				match: () => true,
				handler: async () => ({ maxRetries: 0 }),
			};
			const merged = scheduleonce({
				errorHandlers: {
					MINE: mine,
					DEFAULT: callerDefault,
				} as unknown as CorsairErrorHandler, // unknown: MINE is not one of the builtin AllErrors keys
			}).errorHandlers as unknown as Record<string, ErrorHandler>; // unknown: the test reads arbitrary caller keys off the merged map

			const names = Object.keys(merged);
			// Core takes the first matching handler, so a caller key placed after
			// the same builtin name would never run.
			expect(names[0]).toBe('MINE');
			expect(names[names.length - 1]).toBe('DEFAULT');
			expect(merged.DEFAULT).toBe(callerDefault);
			expect(merged.MINE).toBe(mine);
			// Builtins the caller did not name survive.
			expect(merged.RATE_LIMIT_ERROR).toBeDefined();
			expect(merged.AUTH_ERROR).toBeDefined();
		});
	});
});
