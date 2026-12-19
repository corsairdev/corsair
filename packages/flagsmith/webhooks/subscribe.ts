import type { WebhookSubscribeRequest } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { send } from '../client';

const id = z.union([z.number().int().positive(), z.string().regex(/^\d+$/)]);
const organisation = z.object({
	count: z.coerce.number().int(),
	results: z.array(z.object({ id })),
});
const record = z.object({ id, url: z.string() });
const listing = z.object({
	results: z.array(record),
	next: z.string().nullish(),
});
type Context = { key: string };

async function org(ctx: Context) {
	const data = organisation.safeParse(
		await send(ctx.key, 'organisations.list', { page: 1 }),
	);
	const found =
		data.success && data.data.count === 1 && data.data.results.length === 1
			? data.data.results[0]
			: undefined;
	if (!found)
		throw new Error(
			'Audit subscription requires a token for exactly one organisation',
		);
	return found.id;
}
function unpack(code: string) {
	const parts = /^(\d+):(\d+)$/.exec(code);
	if (!parts) throw new Error('Invalid Flagsmith webhook reference');
	return { organisation_pk: parts[1]!, id: parts[2]! };
}
async function findByTarget(
	ctx: Context,
	organisation_pk: string | number,
	target: string,
) {
	for (let page = 1; page <= 100; page++) {
		const data = listing.safeParse(
			await send(ctx.key, 'auditHooks.list', { organisation_pk, page }),
		);
		if (!data.success) throw new Error('Invalid audit webhook listing');
		const match = data.data.results.find((x) => x.url === target);
		if (match) return match.id;
		if (!data.data.next) return undefined;
	}
	throw new Error('Incomplete audit webhook listing');
}
export async function subscribe(
	ctx: Context,
	request: WebhookSubscribeRequest,
) {
	const { target, secret, current } = request;
	const url = new URL(target);
	if (
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.hash ||
		target.length > 200 ||
		!secret.trim() ||
		secret.length > 255
	)
		throw new Error('Invalid Flagsmith webhook configuration');
	const organisation_pk = await org(ctx);
	const prior = current ? unpack(current.vendorId) : undefined;
	if (prior && prior.organisation_pk !== String(organisation_pk))
		throw new Error('Flagsmith organisation changed');
	// A renewal can rotate both the callback URL and signing secret. Patch
	// the known receiver even when another hook already uses the new URL.
	const existing = prior?.id;
	// A matching URL can belong to a manually managed audit subscription.
	if (
		existing === undefined &&
		(await findByTarget(ctx, organisation_pk, target)) !== undefined
	)
		throw new Error(
			'An existing Flagsmith receiver uses this URL. Verify ownership before registering.',
		);
	const body = { url: target, enabled: true, secret };
	const made = record.safeParse(
		existing === undefined
			? await send(ctx.key, 'subscription.create', { organisation_pk, body })
			: await send(ctx.key, 'subscription.update', {
					organisation_pk,
					id: existing,
					body,
				}),
	);
	if (
		!made.success ||
		made.data.url !== target ||
		(existing !== undefined && String(made.data.id) !== String(existing))
	)
		throw new Error('Check the Flagsmith audit webhook before retrying.');
	return { vendorId: String(organisation_pk) + ':' + made.data.id };
}
export async function unsubscribe(
	ctx: Context,
	{ vendorId }: { vendorId: string },
) {
	const args = unpack(vendorId);
	if (args.organisation_pk !== String(await org(ctx)))
		throw new Error('Flagsmith organisation changed');
	try {
		if ((await send(ctx.key, 'auditHooks.remove', args)) !== null)
			throw new Error('Check the audit webhook before retrying.');
	} catch (e) {
		if (!(e instanceof ApiError && e.status === 404)) throw e;
	}
}
