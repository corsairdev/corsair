import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { MicrosoftDataverseContext } from './index';
import { microsoftdataverse } from './index';
import {
	matchMicrosoftDataverseTenant,
	matchMicrosoftDataverseWebhook,
	microsoftdataverseWebhooksNested,
	verifyDataverseWebhookKey,
} from './webhooks';

// The RemoteExecutionContext Microsoft's "Use webhooks" page shows for an asynchronous
// PostOperation step on Update of contact (filtering columns firstname, lastname),
// trimmed of ParentContext and SharedVariables. OrganizationId is the page's own placeholder.
const UPDATE_CONTACT = {
	BusinessUnitId: 'e2b9dd85-e89e-e711-8122-000d3aa2331c',
	CorrelationId: 'aaaa0000-bb11-2222-33cc-444444dddddd',
	Depth: 1,
	InitiatingUserId: '11bb11bb-cc22-dd33-ee44-55ff55ff55ff',
	InputParameters: [
		{
			key: 'Target',
			value: {
				__type: 'Entity:http://schemas.microsoft.com/xrm/2011/Contracts',
				Attributes: [
					{ key: 'firstname', value: 'James' },
					{ key: 'contactid', value: '6d81597f-0f9f-e711-8122-000d3aa2331c' },
					{ key: 'fullname', value: 'James Glynn (sample)' },
					{ key: 'modifiedon', value: '/Date(1506384247000)/' },
					{
						key: 'modifiedby',
						value: {
							__type:
								'EntityReference:http://schemas.microsoft.com/xrm/2011/Contracts',
							Id: '11bb11bb-cc22-dd33-ee44-55ff55ff55ff',
							KeyAttributes: [],
							LogicalName: 'systemuser',
							Name: null,
							RowVersion: null,
						},
					},
				],
				EntityState: null,
				FormattedValues: [],
				Id: '6d81597f-0f9f-e711-8122-000d3aa2331c',
				KeyAttributes: [],
				LogicalName: 'contact',
				RelatedEntities: [],
				RowVersion: null,
			},
		},
	],
	IsExecutingOffline: false,
	IsInTransaction: false,
	IsOfflinePlayback: false,
	IsolationMode: 1,
	MessageName: 'Update',
	Mode: 1,
	OperationCreatedOn: '/Date(1506409448000-0700)/',
	OperationId: '4af10637-4ea2-e711-8122-000d3aa2331c',
	OrganizationId: '00aa00aa-bb11-cc22-dd33-44ee44ee44ee',
	OrganizationName: 'OrgName',
	OutputParameters: [],
	OwningExtension: {
		Id: '75417616-4ea2-e711-8122-000d3aa2331c',
		KeyAttributes: [],
		LogicalName: 'sdkmessageprocessingstep',
		Name: null,
		RowVersion: null,
	},
	PostEntityImages: [
		{
			key: 'AsynchronousStepPrimaryName',
			value: {
				Attributes: [
					{ key: 'fullname', value: 'James Glynn (sample)' },
					{ key: 'contactid', value: '6d81597f-0f9f-e711-8122-000d3aa2331c' },
				],
				EntityState: null,
				FormattedValues: [],
				Id: '6d81597f-0f9f-e711-8122-000d3aa2331c',
				KeyAttributes: [],
				LogicalName: 'contact',
				RelatedEntities: [],
				RowVersion: null,
			},
		},
	],
	PreEntityImages: [],
	PrimaryEntityId: '6d81597f-0f9f-e711-8122-000d3aa2331c',
	PrimaryEntityName: 'contact',
	RequestId: null,
	SecondaryEntityName: 'none',
	SharedVariables: [],
	Stage: 40,
	UserId: '11bb11bb-cc22-dd33-ee44-55ff55ff55ff',
};

// The headers the page lists for every delivery.
const HEADERS = {
	'content-type': 'application/json',
	'x-ms-dynamics-organization': 'orgname.crm.dynamics.com',
	'x-ms-dynamics-entity-name': 'contact',
	'x-ms-dynamics-request-name': 'Update',
	'x-ms-correlation-request-id': 'aaaa0000-bb11-2222-33cc-444444dddddd',
};

const KEY = '00000000-0000-0000-0000-000000000001';

function withMessage(
	name: string,
	organizationId = UPDATE_CONTACT.OrganizationId,
) {
	return {
		...UPDATE_CONTACT,
		MessageName: name,
		OrganizationId: organizationId,
	};
}

function ctx(key: string): MicrosoftDataverseContext {
	return { key } as unknown as MicrosoftDataverseContext;
}

describe('Dataverse webhook deliveries', () => {
	it('accepts a delivery whose ?code= is the stored WebhookKey and returns the whole execution context', async () => {
		const result =
			await microsoftdataverseWebhooksNested.records.updated.handler(ctx(KEY), {
				payload: UPDATE_CONTACT,
				headers: HEADERS,
				query: { code: KEY },
			});
		expect(result.success).toBe(true);
		expect(result.data).toMatchObject({
			MessageName: 'Update',
			PrimaryEntityName: 'contact',
			PrimaryEntityId: '6d81597f-0f9f-e711-8122-000d3aa2331c',
			OrganizationName: 'OrgName',
		});
		expect(result.data?.InputParameters?.[0]?.key).toBe('Target');
	});

	it('refuses a delivery with a wrong, empty or missing code', async () => {
		for (const query of [{ code: 'not-the-key' }, { code: '' }, {}]) {
			await expect(
				microsoftdataverseWebhooksNested.records.updated.handler(ctx(KEY), {
					payload: UPDATE_CONTACT,
					headers: HEADERS,
					query,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
		}
		await expect(
			microsoftdataverseWebhooksNested.records.updated.handler(ctx(''), {
				payload: UPDATE_CONTACT,
				headers: HEADERS,
				query: { code: KEY },
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		expect(verifyDataverseWebhookKey({ query: { code: [KEY] } }, KEY)).toBe(
			true,
		);
	});

	it('compares the stored key whole, never split on spaces or commas (Y90)', () => {
		const stored = 'alpha beta,gamma';
		expect(verifyDataverseWebhookKey({ query: { code: stored } }, stored)).toBe(
			true,
		);
		for (const part of ['alpha', 'beta', 'gamma', 'alpha beta']) {
			expect([
				part,
				verifyDataverseWebhookKey({ query: { code: part } }, stored),
			]).toEqual([part, false]);
		}
	});

	it('skips its own check for a delivery Hub verified, and matches without any header (Hub retry)', async () => {
		const request = { headers: {}, body: UPDATE_CONTACT };
		expect(matchMicrosoftDataverseWebhook(request)).toBe(true);
		expect(
			microsoftdataverseWebhooksNested.records.updated.match(request),
		).toBe(true);
		await expect(
			microsoftdataverseWebhooksNested.records.updated.handler(ctx(''), {
				payload: UPDATE_CONTACT,
				headers: {},
				hubVerified: true,
			}),
		).resolves.toMatchObject({ success: true });
	});

	it('picks one event per message name', () => {
		const events = microsoftdataverseWebhooksNested;
		const pick = (body: object) =>
			[
				['records.created', events.records.created],
				['records.updated', events.records.updated],
				['records.deleted', events.records.deleted],
				['messages.executed', events.messages.executed],
			]
				.filter(([, hook]) =>
					(hook as { match: (r: object) => boolean }).match({
						headers: {},
						body,
					}),
				)
				.map(([name]) => name);
		expect(pick(withMessage('Create'))).toEqual(['records.created']);
		expect(pick(withMessage('Update'))).toEqual(['records.updated']);
		expect(pick(withMessage('Delete'))).toEqual(['records.deleted']);
		expect(pick(withMessage('Assign'))).toEqual(['messages.executed']);
		expect(pick({ MessageName: 'Update' })).toEqual([]);
	});

	it('parses a delivery over 256 KB, which comes without parameters or images', async () => {
		const {
			InputParameters: _input,
			PreEntityImages: _pre,
			PostEntityImages: _post,
			...trimmed
		} = UPDATE_CONTACT;
		await expect(
			microsoftdataverseWebhooksNested.records.updated.handler(ctx(KEY), {
				payload: trimmed,
				headers: { ...HEADERS, 'x-ms-dynamics-msg-size-exceeded': 'true' },
				query: { code: KEY },
			}),
		).resolves.toMatchObject({ success: true });
	});

	it("routes by the body's OrganizationId, lowercased", () => {
		expect(
			matchMicrosoftDataverseTenant({
				headers: {},
				body: withMessage('Create', '00AA00AA-BB11-CC22-DD33-44EE44EE44EE'),
			}),
		).toEqual({
			linkType: 'organization_id',
			externalId: '00aa00aa-bb11-cc22-dd33-44ee44ee44ee',
		});
		expect(
			matchMicrosoftDataverseTenant({ headers: {}, body: { hello: 'world' } }),
		).toBeNull();
	});
});

// Two environments share one webhook endpoint (as on Hub). Each account stores its own
// WebhookKey (webhook_signature) and organization_id; processWebhook runs the plugin's
// real keyBuilder for the account the OrganizationId picks.
const KEK = '0123456789abcdef0123456789abcdef';
const TENANTS = {
	harbor: {
		key: 'harbor-webhook-key-5e1d9a7c3b28',
		organization: '5c5c8e1a-2f7b-4f43-9d1c-1a2b3c4d5e6f',
	},
	northside: {
		key: 'northside-webhook-key-2c6f0b84d7e1',
		organization: '9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d',
	},
} as const;

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'microsoftdataverse', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'microsoftdataverse-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'microsoftdataverse-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [microsoftdataverse()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.microsoftdataverse.keys.issue_new_dek();
		await scoped.microsoftdataverse.keys.set_webhook_signature(tenant.key);
		await scoped.microsoftdataverse.keys.set_organization_id(
			tenant.organization,
		);
	}
	return { corsair, testDb };
}

describe('two environments on one endpoint', () => {
	it("routes each delivery by OrganizationId and checks it with that account's key", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			for (const tenant of Object.values(TENANTS)) {
				await expect(
					processWebhook(
						corsair,
						HEADERS,
						JSON.stringify(withMessage('Create', tenant.organization)),
						{ code: tenant.key },
					),
				).resolves.toMatchObject({
					plugin: 'microsoftdataverse',
					action: 'records.created',
					response: { success: true },
				});
			}
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses one environment's delivery checked with the other account's key", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			await expect(
				processWebhook(
					corsair,
					HEADERS,
					JSON.stringify(withMessage('Create', TENANTS.harbor.organization)),
					{ code: TENANTS.northside.key },
				),
			).resolves.toMatchObject({
				plugin: 'microsoftdataverse',
				response: { success: false, statusCode: 401 },
			});
			await expect(
				processWebhook(
					corsair,
					HEADERS,
					JSON.stringify(withMessage('Delete', TENANTS.northside.organization)),
					{ code: TENANTS.harbor.key },
				),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		} finally {
			testDb.cleanup();
		}
	});
});
