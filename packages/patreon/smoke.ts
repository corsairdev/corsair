import { randomBytes, randomUUID } from 'node:crypto';
import { createCorsair, getWebhookSubscription } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { z } from 'zod';
import { call } from './client';
import { receiverUrl } from './endpoints';
import { id } from './endpoints/resources';
import { patreon } from './index';

async function openAccount(key: string, oauth: boolean) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(
			db,
			'patreon',
			oauth ? 'patreon-smoke' : 'default',
		);
		const config = { database: db, kek: randomBytes(32).toString('base64') };
		if (oauth) {
			const app = createCorsair({
				...config,
				multiTenancy: true,
				plugins: [patreon({ authType: 'oauth_2' })],
			});
			await app.keys.patreon.issue_new_dek();
			// Select local token storage. The grant is already fresh, and this test
			// has no refresh token, so it cannot rotate an application's credentials.
			await app.keys.patreon.set_client_id(randomUUID());
			await app.keys.patreon.set_client_secret(randomBytes(32).toString('hex'));
			const account = app.withTenant('patreon-smoke').patreon;
			await account.keys.issue_new_dek();
			await account.keys.set_access_token(key);
			return { account, cleanup };
		}
		const app = createCorsair({ ...config, plugins: [patreon()] });
		const account = app.patreon;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return { account, cleanup };
	} catch (error) {
		cleanup();
		throw error;
	}
}

// Read only. Request IDs and types so even a large campaign sends little data.
export async function smoke(key: string, oauth = false) {
	const {
		account: { api },
		cleanup,
	} = await openAccount(key, oauth);
	try {
		const identity = await api.identity.get({ fields: {} });
		const campaigns = await api.campaigns.list({ fields: {} });
		const campaignId = campaigns.data[0]?.id;
		if (campaignId) {
			await api.campaigns.get({ campaignId, fields: {} });
			const members = await api.members.list({
				campaignId,
				fields: {},
				count: 1,
			});
			const posts = await api.posts.list({ campaignId, fields: {}, count: 1 });
			const memberId = members.data[0]?.id;
			const postId = posts.data[0]?.id;
			if (memberId) await api.members.get({ memberId, fields: {} });
			if (postId) await api.posts.get({ postId, fields: {} });
			await api.webhooks.list({});
		}
		return identity.data.type;
	} finally {
		cleanup();
	}
}

const list = z.object({
	data: z.array(
		z.object({
			id,
			type: z.literal('webhook'),
			attributes: z.object({ uri: z.string() }),
		}),
	),
	meta: z
		.object({
			pagination: z
				.object({ cursors: z.object({ next: z.string().nullish() }).nullish() })
				.nullish(),
		})
		.nullish(),
});

async function matchingIds(key: string, target: string) {
	const found = new Set<string>();
	const query = new URLSearchParams({ 'fields[webhook]': 'uri' });
	const cursors = new Set<string>();
	while (true) {
		const result = list.safeParse(await call(key, 'webhooks', { query }));
		if (!result.success) throw new Error('Could not check the test receiver');
		for (const hook of result.data.data)
			if (hook.attributes.uri === target) found.add(hook.id);
		const next = result.data.meta?.pagination?.cursors?.next;
		if (!next) return found;
		if (cursors.has(next) || cursors.size >= 100)
			throw new Error('Incomplete test receiver list');
		cursors.add(next);
		query.set('page[cursor]', next);
	}
}

// Explicit opt-in only. Never create subscriptions on a public campaign or
// remove an existing hook. The random address also identifies a creation whose
// response was lost, so cleanup works even if subscribe itself failed.
export async function lifecycle(key: string, oauth: boolean, base: string) {
	const parsed = receiverUrl.safeParse(base);
	if (!parsed.success || /[?#]/.test(parsed.data))
		throw new Error('Use an HTTPS receiver without a query or fragment');
	const receiver = new URL(parsed.data);
	receiver.pathname =
		receiver.pathname.replace(/\/$/, '') + '/corsair-test-' + randomUUID();
	const target = receiver.href;
	const { account, cleanup } = await openAccount(key, oauth);
	try {
		const campaigns = await account.api.campaigns.list({
			fields: { campaign: ['published_at'] },
		});
		if (
			campaigns.data.length !== 1 ||
			campaigns.data[0]?.attributes?.published_at !== null ||
			campaigns.meta?.pagination?.cursors?.next ||
			Number(campaigns.meta?.pagination?.total) > 1
		)
			throw new Error('A single unpublished test campaign is required');
		const handle = getWebhookSubscription(account);
		if (!handle?.subscribe || !handle.unsubscribe)
			throw new Error('Missing Patreon subscription support');
		if ((await matchingIds(key, target)).size !== 0)
			throw new Error('Test receiver is already in use');
		const request = { target, secret: '', resource: '' };
		let createdId: string | undefined;
		try {
			const created = await handle.subscribe(request);
			createdId = created.vendorId;
			if (
				!created.secret ||
				!(await matchingIds(key, target)).has(created.vendorId)
			)
				throw new Error('Patreon did not confirm the test webhook');
			const renewed = await handle.subscribe({
				...request,
				secret: created.secret,
				current: { vendorId: created.vendorId },
			});
			if (
				renewed.vendorId !== created.vendorId ||
				(renewed.secret ?? created.secret) !== created.secret ||
				(await matchingIds(key, target)).size !== 1
			)
				throw new Error('Patreon changed the test subscription during renewal');
		} finally {
			// A list outage must not prevent cleanup of a confirmed creation.
			// Scan by unique URL only when the creation response was lost.
			const ids = createdId ? [createdId] : await matchingIds(key, target);
			for (const vendorId of ids)
				await handle.unsubscribe({ vendorId, resource: '' });
			if ((await matchingIds(key, target)).size)
				throw new Error('Patreon test subscription remains registered');
		}
	} finally {
		cleanup();
	}
}
