import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { filtrat } from './index';

const timestamp = 1_800_000_000;
const signal = {
	id: 'sig_6f1c01',
	type: 'signal.created',
	created_at: '2026-11-02T09:14:03Z',
	workspace_id: 'west-workspace',
	data: {
		signal: {
			id: '6f1c01',
			kind: 'comment',
			text: 'We are moving off our data vendor next quarter.',
		},
		monitor: { id: '42', name: 'Dana Ross', type: 'profile', icp_id: '79' },
	},
};

function signature(raw: string, secret: string, time = timestamp) {
	return createHmac('sha256', secret).update(`${time}.${raw}`).digest('hex');
}
function signed(raw: string, secret: string, time = timestamp) {
	return {
		'Filtrat-Signature': `t=${time},v1=${'0'.repeat(64)},v1=${signature(raw, secret, time)}`,
	};
}

beforeEach(() => jest.spyOn(Date, 'now').mockReturnValue(timestamp * 1000));
afterEach(() => jest.restoreAllMocks());

it('rejects a before hook from an untyped caller', () => {
	const before = jest.fn();
	expect(() =>
		Reflect.apply(filtrat, undefined, [
			{ webhookHooks: { events: { signalCreated: { before } } } },
		]),
	).toThrow('Filtrat webhook hooks support only after callbacks');
	expect(before).not.toHaveBeenCalled();
});

it('routes two workspaces to separate stored keys and rejects a cross-tenant signature', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'filtrat', 'west');
		const date = new Date();
		await database.db
			.insertInto('corsair_accounts')
			.values({
				id: 'filtrat-account-east',
				created_at: date,
				updated_at: date,
				tenant_id: 'east',
				integration_id: 'filtrat-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const corsair = createCorsair({
			database: database.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
			plugins: [
				filtrat({ webhookHooks: { events: { signalCreated: { after } } } }),
			],
		});
		for (const tenant of ['west', 'east']) {
			const keys = corsair.withTenant(tenant).filtrat.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_workspace_id(`${tenant}-workspace`);
			await keys.set_webhook_signing_secret(`mock-${tenant}-signature`);
			const body = JSON.stringify(
				{ ...signal, workspace_id: `${tenant}-workspace` },
				null,
				2,
			);
			await expect(
				processWebhook(corsair, signed(body, `mock-${tenant}-signature`), body),
			).resolves.toMatchObject({
				plugin: 'filtrat',
				action: 'events.signalCreated',
				response: { success: true },
			});
		}
		const body = JSON.stringify(signal);
		await expect(
			processWebhook(corsair, signed(body, 'mock-east-signature'), body),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		expect(after.mock.calls.map(([ctx]) => ctx.tenantId)).toEqual([
			'west',
			'east',
		]);
		expect(after.mock.calls[0]?.[1]?.data).toEqual(signal);
	} finally {
		database.cleanup();
	}
});

it('rejects stale signatures and tampered raw bodies', async () => {
	const secret = 'mock-west-signature';
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'filtrat');
		const corsair = createCorsair({
			plugins: [filtrat()],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		const keys = corsair.filtrat.keys;
		await keys.issue_new_dek();
		await keys.set_webhook_workspace_id(signal.workspace_id);
		await keys.set_webhook_signing_secret(secret);
		const raw = JSON.stringify(signal);
		await expect(
			processWebhook(corsair, signed(raw, secret), raw),
		).resolves.toMatchObject({
			response: { success: true },
		});
		for (const headers of [
			signed(raw, secret, timestamp - 301),
			signed(`${raw} `, secret),
			{},
		]) {
			await expect(
				processWebhook(corsair, headers, raw),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		}
	} finally {
		cleanup();
	}
});

it.each([
	['signal.created', 'signalCreated', signal.data],
	['credits.topped_up', 'creditsToppedUp', { credits: 75_000 }],
	['credits.auto_topup_failed', 'creditsAutoTopupFailed', {}],
	['webhook.test', 'webhookTest', {}],
] as const)(
	'matches %s on a verified replay after signature headers are stripped',
	async (type, action, data) => {
		const corsair = createCorsair({ plugins: [filtrat()] });
		await expect(
			processWebhook(corsair, {}, { ...signal, type, data }, undefined, {
				plugin: 'filtrat',
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			action: `events.${action}`,
			response: { success: true },
		});
	},
);
