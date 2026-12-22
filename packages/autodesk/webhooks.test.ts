import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { autodesk } from './index';

const names = { north: 'north-projects', south: 'south-projects' };
const secrets = {
	north: 'example-north-secret',
	south: 'example-south-secret',
};
const examples = {
	folderAdded: {
		version: '1.0',
		resourceUrn: 'urn:adsk.wipprod:fs.folder:co.HGJKYimOQomuJU1E1tSmfg',
		hook: {
			system: 'data',
			event: 'dm.folder.added',
			hookId: '1fcd3e30-9f3f-11e7-951f-0fd5337ed5ce',
		},
		payload: {
			modifiedTime: '2017-09-06T02:51:12+0000',
			hidden: false,
			parentFolderUrn: 'urn:adsk.wipprod:fs.folder:co.y_o08KU1R6SKX90sFL3GRw',
		},
	},
	versionModified: {
		version: '1.0',
		resourceUrn: 'urn:adsk.wipprod:fs.file:vf.0zvdp3CoTzWDdZC_wL0kJA?version=1',
		hook: {
			system: 'data',
			event: 'dm.version.modified',
			hookId: '1fcd3e30-9f3f-11e7-951f-0fd5337ed5ce',
		},
		payload: {
			modifiedTime: '2017-09-06T03:04:48+0000',
			version: '1',
			sizeInBytes: 36,
		},
	},
};

function delivery(event: keyof typeof examples, tenant: keyof typeof names) {
	const example = examples[event];
	return JSON.stringify(
		{
			...example,
			hook: {
				...example.hook,
				hookAttribute: {
					corsairAccount: names[tenant],
					secret: 'private-attribute',
				},
				callbackUrl: 'https://example.com/callback',
			},
			payload: {
				...example.payload,
				user_info: { id: 'private-user' },
				contentURL: 'https://example.com/token/private-url',
			},
		},
		null,
		2,
	);
}

function headers(raw: string, secret: string) {
	return {
		'content-type': 'application/json',
		'X-Adsk-Signature': `sha1hash=${createHmac('sha1', secret).update(raw).digest('hex')}`,
	};
}

async function testAccounts(authType: 'managed' | 'api_key' | 'oauth_2') {
	const db = createTestDatabase();
	await createIntegrationAndAccount(db.db, 'autodesk', 'north');
	const date = new Date();
	await db.db
		.insertInto('corsair_accounts')
		.values({
			id: 'autodesk-account-south',
			created_at: date,
			updated_at: date,
			tenant_id: 'south',
			integration_id: 'autodesk-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			autodesk({
				authType,
				webhookHooks: {
					data: { folderAdded: { after }, versionModified: { after } },
				},
			}),
		],
		database: db.db,
		kek: '0123456789abcdef0123456789abcdef',
		multiTenancy: true,
	});
	for (const tenant of ['north', 'south'] as const) {
		const keys = corsair.withTenant(tenant).autodesk.keys;
		await keys.issue_new_dek();
		await keys.set_webhook_account(names[tenant]);
		await keys.set_webhook_secret(secrets[tenant]);
	}
	return { corsair, db, after };
}

it.each(['api_key', 'oauth_2', 'managed'] as const)(
	'%s verifies both signed data events with the matching account secret',
	async (authType) => {
		const { corsair, db, after } = await testAccounts(authType);
		try {
			const folder = delivery('folderAdded', 'north');
			await expect(
				corsair.withTenant('north').autodesk.webhooks.data.folderAdded.handler({
					payload: JSON.parse(folder),
					rawBody: folder,
					headers: {},
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
			const version = delivery('versionModified', 'south');
			await expect(
				processWebhook(corsair, headers(folder, secrets.north), folder),
			).resolves.toMatchObject({
				plugin: 'autodesk',
				action: 'data.folderAdded',
				response: { success: true },
			});
			await expect(
				processWebhook(corsair, headers(version, secrets.south), version),
			).resolves.toMatchObject({
				plugin: 'autodesk',
				action: 'data.versionModified',
				response: { success: true },
			});
			await expect(
				processWebhook(corsair, headers(folder, secrets.south), folder),
			).resolves.toMatchObject({
				response: { statusCode: 401, success: false },
			});
			await expect(
				processWebhook(corsair, headers(folder, secrets.north), `${folder}\n`),
			).resolves.toMatchObject({
				response: { statusCode: 401, success: false },
			});
			expect(after.mock.calls.map(([ctx]) => ctx.tenantId)).toEqual([
				'north',
				'south',
			]);
			expect(
				after.mock.calls.map(([, response]) => response.data.payload),
			).toEqual([
				examples.folderAdded.payload,
				examples.versionModified.payload,
			]);
			expect(
				JSON.stringify(after.mock.calls.map(([, response]) => response)),
			).not.toMatch(/private-attribute|private-user|private-url/);
		} finally {
			db.cleanup();
		}
	},
);
