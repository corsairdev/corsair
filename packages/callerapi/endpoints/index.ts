import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { CallerapiContext } from '..';
import {
	callerHttpsUrl,
	callerPhone,
	callerRequest,
	projectAccount,
	projectLookup,
	projectSubscriptions,
	successBody,
} from '../client';
import {
	AccountOutput,
	EmptyInput,
	LookupOutput,
	OkOutput,
	PhoneInput,
	SubscriptionsOutput,
	UrlInput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	CallerapiContext,
	z.input<I>,
	z.output<O>
>;

const lookup: Endpoint<typeof PhoneInput, typeof LookupOutput> = async (
	ctx,
	raw,
) => {
	const input = PhoneInput.parse(raw);
	const phone = callerPhone(input.phone);
	const body = await callerRequest<unknown>({
		method: 'GET',
		path: `/api/lookup/${encodeURIComponent(phone)}`,
		query: { hlr: 'false' },
		key: ctx.key,
	});
	return LookupOutput.parse(projectLookup(body));
};

const account: Endpoint<typeof EmptyInput, typeof AccountOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await callerRequest<unknown>({
		method: 'GET',
		path: '/api/me',
		key: ctx.key,
	});
	return AccountOutput.parse(projectAccount(body));
};

const list: Endpoint<typeof EmptyInput, typeof SubscriptionsOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await callerRequest<unknown>({
		method: 'GET',
		path: '/api/webhooks/complaints/subscriptions',
		key: ctx.key,
	});
	return SubscriptionsOutput.parse(projectSubscriptions(body));
};

async function withUrl(
	ctx: CallerapiContext,
	raw: unknown,
	method: 'POST' | 'DELETE',
	path: string,
) {
	const input = UrlInput.parse(raw);
	const body = await callerRequest<unknown>({
		method,
		path,
		key: ctx.key,
		body: { url: callerHttpsUrl(input.url) },
	});
	successBody(body);
	return OkOutput.parse({ ok: true });
}

const subscribe: Endpoint<typeof UrlInput, typeof OkOutput> = (ctx, raw) =>
	withUrl(ctx, raw, 'POST', '/api/webhooks/complaints/subscribe');

const unsubscribe: Endpoint<typeof UrlInput, typeof OkOutput> = (ctx, raw) =>
	withUrl(ctx, raw, 'DELETE', '/api/webhooks/complaints/subscribe');

const dispatch: Endpoint<typeof EmptyInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await callerRequest<unknown>({
		method: 'POST',
		path: '/api/webhooks/complaints/dispatch',
		key: ctx.key,
	});
	successBody(body);
	return OkOutput.parse({ ok: true });
};

const test: Endpoint<typeof UrlInput, typeof OkOutput> = (ctx, raw) =>
	withUrl(ctx, raw, 'POST', '/api/webhooks/complaints/test');

export const callerapiEndpointsNested = {
	phones: { lookup },
	account: { get: account },
	reports: { list, subscribe, unsubscribe, dispatch, test },
} as const;
