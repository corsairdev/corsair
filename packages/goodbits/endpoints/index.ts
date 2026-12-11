import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { GoodbitsContext } from '..';
import {
	articleUrl,
	goodbitsRequest,
	projectLink,
	projectNewsletter,
	projectOk,
	projectSubscriber,
	subscriberEmail,
	subscriberStatus,
} from '../client';
import {
	EmailInput,
	EmptyInput,
	LinkInput,
	LinkOutput,
	NewsletterOutput,
	SubscriberInput,
	SubscriberOutput,
	SubscriberStatusInput,
	SuccessOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	GoodbitsContext,
	z.input<I>,
	z.output<O>
>;

function call<T>(
	ctx: GoodbitsContext,
	args: Omit<Parameters<typeof goodbitsRequest<T>>[0], 'key'>,
): Promise<T> {
	return goodbitsRequest<T>({ ...args, key: ctx.key });
}

const getNewsletter: Endpoint<
	typeof EmptyInput,
	typeof NewsletterOutput
> = async (ctx, raw) => {
	EmptyInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/v1/newsletter',
	});
	return NewsletterOutput.parse(projectNewsletter(body));
};

const createSubscriber: Endpoint<
	typeof SubscriberInput,
	typeof SubscriberOutput
> = async (ctx, raw) => {
	const parsed = SubscriberInput.parse(raw);
	subscriberEmail(parsed.email);
	const body = await call<unknown>(ctx, {
		method: 'POST',
		path: '/api/v1/subscribers',
		body: {
			subscriber: {
				email: parsed.email,
				...(parsed.first_name ? { first_name: parsed.first_name } : {}),
				...(parsed.last_name ? { last_name: parsed.last_name } : {}),
			},
		},
	});
	return SubscriberOutput.parse(projectSubscriber(body));
};

const updateSubscriber: Endpoint<
	typeof SubscriberStatusInput,
	typeof SubscriberOutput
> = async (ctx, raw) => {
	const parsed = SubscriberStatusInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'PUT',
		path: `/api/v1/subscribers/${subscriberEmail(parsed.email)}`,
		body: { subscriber: { status: subscriberStatus(parsed.status) } },
	});
	const projected = projectSubscriber(body);
	return SubscriberOutput.parse({
		email: projected.email ?? parsed.email,
		status: projected.status ?? parsed.status,
	});
};

const deleteSubscriber: Endpoint<
	typeof EmailInput,
	typeof SuccessOutput
> = async (ctx, raw) => {
	const parsed = EmailInput.parse(raw);
	await call(ctx, {
		method: 'DELETE',
		path: `/api/v1/subscribers/${subscriberEmail(parsed.email)}`,
	});
	return SuccessOutput.parse(projectOk());
};

const createLink: Endpoint<typeof LinkInput, typeof LinkOutput> = async (
	ctx,
	raw,
) => {
	const parsed = LinkInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'POST',
		path: '/api/v1/links',
		body: {
			link: {
				url: articleUrl(parsed.url),
				...(parsed.title ? { title: parsed.title } : {}),
				...(parsed.description ? { description: parsed.description } : {}),
			},
		},
	});
	return LinkOutput.parse(projectLink(body));
};

export const goodbitsEndpointsNested = {
	newsletter: { get: getNewsletter },
	subscribers: {
		create: createSubscriber,
		update: updateSubscriber,
		delete: deleteSubscriber,
	},
	links: { create: createLink },
} as const;
