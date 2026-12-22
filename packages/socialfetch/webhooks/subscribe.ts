import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { makeSocialfetchRequest } from '../client';

// https://www.socialfetch.dev/docs/api/v1/webhook-endpoints/post. An endpoint's
// address can't be changed later, and its secret is shown only when it is made
// or rotated.
const ENDPOINTS = '/v1/webhook-endpoints';
const LABEL = 'Corsair';

const endpoint = z.object({
	id: z.string().min(1),
	url: z.string().nullish(),
	status: z.string().nullish(),
});
const oneEndpoint = z.object({ data: endpoint });
const allEndpoints = z.object({
	data: z.object({ endpoints: z.array(endpoint) }),
});
const created = z.object({
	data: z.object({ id: z.string().min(1), secret: z.string().min(1) }),
});
const removed = z.object({ data: z.object({ deleted: z.literal(true) }) });
const rotated = z.object({ data: z.object({ secret: z.string().min(1) }) });

type Context = { key: string };

const pathOf = (id: string) => `${ENDPOINTS}/${encodeURIComponent(id)}`;

// `unknown`: the answer as it came, which the schema passed next to it checks.
/** The message leaves the answer out: it can hold the secret. */
function read<T>(schema: z.ZodType<T>, answer: unknown, what: string): T {
	const parsed = schema.safeParse(answer);
	if (!parsed.success) throw new Error(`Social Fetch did not return ${what}`);
	return parsed.data;
}

// `unknown`: a catch can hold anything, and only an ApiError is read.
const isMissing = (error: unknown) =>
	error instanceof ApiError && error.status === 404;

async function enable(ctx: Context, found: z.infer<typeof endpoint>) {
	if (found.status === 'active') return;
	const answer = await makeSocialfetchRequest(ctx.key, {
		method: 'PATCH',
		url: pathOf(found.id),
		body: { status: 'active' },
	});
	const { status } = read(oneEndpoint, answer, 'the updated endpoint').data;
	if (status !== 'active')
		throw new Error('Social Fetch did not switch the webhook endpoint on');
}

export async function subscribe(
	ctx: Context,
	request: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	const { current, target } = request;
	if (current) {
		try {
			const answer = await makeSocialfetchRequest(ctx.key, {
				method: 'GET',
				url: pathOf(current.vendorId),
			});
			const { data } = read(oneEndpoint, answer, 'the webhook endpoint');
			if (data.url === target) {
				await enable(ctx, data);
				// Hub keeps the secret it already holds.
				return { vendorId: data.id };
			}
		} catch (error) {
			if (!isMissing(error)) throw error;
		}
	}
	// Left by a try whose answer never arrived: the address is this
	// connection's alone, so a new secret breaks nobody.
	const { data } = read(
		allEndpoints,
		await makeSocialfetchRequest(ctx.key, { method: 'GET', url: ENDPOINTS }),
		'its webhook endpoints',
	);
	const left = data.endpoints.find((found) => found.url === target);
	if (left) {
		const answer = await makeSocialfetchRequest(ctx.key, {
			method: 'POST',
			url: `${pathOf(left.id)}/rotate-secret`,
		});
		const { secret } = read(rotated, answer, 'the new signing secret').data;
		await enable(ctx, left);
		return { vendorId: left.id, secret };
	}
	const made = read(
		created,
		await makeSocialfetchRequest(ctx.key, {
			method: 'POST',
			url: ENDPOINTS,
			body: { kind: 'http', url: target, description: LABEL },
		}),
		'the new webhook endpoint',
	).data;
	return { vendorId: made.id, secret: made.secret };
}

export async function unsubscribe(
	ctx: Context,
	{ vendorId }: { vendorId: string },
): Promise<void> {
	try {
		const answer = await makeSocialfetchRequest(ctx.key, {
			method: 'DELETE',
			url: pathOf(vendorId),
		});
		read(removed, answer, 'that the webhook endpoint was removed');
	} catch (error) {
		if (!isMissing(error)) throw error;
	}
}
