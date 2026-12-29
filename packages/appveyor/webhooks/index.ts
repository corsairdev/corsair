import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { AppVeyorContext } from '../index';

const accountHeader = 'x-corsair-appveyor-account';
const events = z.enum(['build_success', 'build_failure']);
const payload = z.object({
	eventName: events,
	eventData: z.object({
		projectId: z.number().int().positive(),
		projectName: z.string().optional(),
		buildId: z.number().int().positive(),
		buildNumber: z.number().int().optional(),
		buildVersion: z.string().optional(),
		status: z.string(),
		passed: z.boolean().optional(),
		failed: z.boolean().optional(),
		started: z.string().nullable().optional(),
		finished: z.string().nullable().optional(),
		duration: z.string().nullable().optional(),
		repositoryProvider: z.string().optional(),
		repositoryScm: z.string().optional(),
		repositoryName: z.string().optional(),
		branch: z.string().optional(),
		commitId: z.string().optional(),
		commitDate: z.string().optional(),
		isPullRequest: z.boolean().optional(),
		pullRequestId: z.number().int().nullable().optional(),
	}),
});

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

export function matchAppVeyorWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(header(request.headers, accountHeader)) &&
		payload.safeParse(decode(request.body)).success
	);
}

export function matchAppVeyorTenant(request: RawWebhookRequest) {
	const account = header(request.headers, accountHeader);
	return account ? { linkType: 'webhook_account', externalId: account } : null;
}

function authenticated(
	headers: RawWebhookRequest['headers'],
	key: string,
): boolean {
	if (!key) return false;
	const expected = Buffer.from(`Bearer ${key}`);
	const actual = Buffer.from(header(headers, 'authorization') ?? '');
	return expected.length === actual.length && timingSafeEqual(expected, actual);
}

function receive(
	event: z.infer<typeof events>,
): CorsairWebhook<AppVeyorContext, unknown, z.infer<typeof payload>> {
	return {
		match: (request) => {
			const eventBody = payload.safeParse(decode(request.body));
			return eventBody.success && eventBody.data.eventName === event;
		},
		handler: async (ctx, request) => {
			if (!authenticated(request.headers, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid AppVeyor webhook credential',
				};
			const account = await ctx.keys.get_webhook_account();
			if (!account || header(request.headers, accountHeader) !== account)
				return {
					success: false,
					statusCode: 401,
					error: 'AppVeyor webhook is not linked to this account',
				};
			const eventBody = payload.safeParse(
				decode(request.rawBody ?? request.payload),
			);
			if (!eventBody.success || eventBody.data.eventName !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid AppVeyor build notification',
				};
			return { success: true, statusCode: 200, data: eventBody.data };
		},
	};
}

export const appveyorWebhooks = {
	builds: {
		succeeded: receive('build_success'),
		failed: receive('build_failure'),
	},
};
export const appveyorWebhookSchemas = {
	'builds.succeeded': {
		payload,
		description: 'AppVeyor completed a successful build.',
	},
	'builds.failed': {
		payload,
		description: 'AppVeyor completed an unsuccessful build.',
	},
};
