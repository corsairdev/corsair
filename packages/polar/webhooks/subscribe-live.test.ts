// Live Polar webhook endpoint: subscribe makes one, a second subscribe renews it in place,
// unsubscribe removes it. Needs POLAR_ACCESS_TOKEN (an organization access token with
// webhooks:write) and POLAR_ENVIRONMENT (`sandbox`, the default, or `production`); skips with a
// warning without the token. The endpoint points at an address nothing serves and is removed at the end.
import { randomUUID } from 'node:crypto';
import { makePolarRawRequest } from '../client';
import { polarWebhookContract } from './index';

const key = process.env.POLAR_ACCESS_TOKEN;
const environment = process.env.POLAR_ENVIRONMENT || 'sandbox';
const live = Boolean(key);

if (!live) {
	process.stderr.write(
		'Skipping live Polar webhook subscribe test. Set POLAR_ACCESS_TOKEN (and POLAR_ENVIRONMENT for production).\n',
	);
}

// `never`: a test context fills only the fields subscribe and the endpoint read use.
const ctx = () =>
	({
		key: key as string,
		authType: 'api_key',
		options: { environment },
	}) as never;

// Raw, as subscribe reads it: the answer agents get leaves out a webhook's address.
const endpoint = (id: string) =>
	makePolarRawRequest(ctx(), {
		method: 'GET',
		path: '/webhooks/endpoints/{id}',
		pathParameters: { id },
	}) as Promise<{ url?: string; format?: string; enabled?: boolean }>;

// The package's setup stops every request a test didn't mock; this one is meant to go out.
beforeEach(() => jest.restoreAllMocks());

(live ? it : it.skip)(
	'makes, renews and removes a raw webhook endpoint at the target',
	async () => {
		const target = `https://example.com/wh/polar/${randomUUID()}`;
		const request = { target, secret: 'unused', resource: '' };
		const made = await polarWebhookContract.subscribe!(ctx(), request);
		try {
			expect(made).toEqual({
				vendorId: expect.any(String),
				secret: expect.any(String),
			});
			expect(await endpoint(made.vendorId)).toMatchObject({
				url: target,
				format: 'raw',
				enabled: true,
			});

			const renewed = await polarWebhookContract.subscribe!(ctx(), {
				...request,
				current: { vendorId: made.vendorId },
			});
			expect(renewed).toEqual(made);

			// Someone resets the secret in Polar's settings: the next renewal brings it.
			const reset = (await makePolarRawRequest(ctx(), {
				method: 'PATCH',
				path: '/webhooks/endpoints/{id}/secret',
				pathParameters: { id: made.vendorId },
			})) as { secret: string };
			expect(reset.secret).not.toBe(made.secret);
			const after = await polarWebhookContract.subscribe!(ctx(), {
				...request,
				current: { vendorId: made.vendorId },
			});
			const current = { vendorId: made.vendorId, secret: reset.secret };
			expect(after).toEqual(current);

			// Someone switches it off: the next renewal repairs it, and its answer has the secret.
			await makePolarRawRequest(ctx(), {
				method: 'PATCH',
				path: '/webhooks/endpoints/{id}',
				pathParameters: { id: made.vendorId },
				body: { enabled: false },
			});
			const repaired = await polarWebhookContract.subscribe!(ctx(), {
				...request,
				current: { vendorId: made.vendorId },
			});
			expect(repaired).toEqual(current);
			expect(await endpoint(made.vendorId)).toMatchObject({ enabled: true });
		} finally {
			await polarWebhookContract.unsubscribe!(ctx(), {
				vendorId: made.vendorId,
				resource: '',
			});
		}
		await expect(endpoint(made.vendorId)).rejects.toMatchObject({
			status: 404,
		});
		// Removing it again is still a success.
		await polarWebhookContract.unsubscribe!(ctx(), {
			vendorId: made.vendorId,
			resource: '',
		});
	},
	60_000,
);
