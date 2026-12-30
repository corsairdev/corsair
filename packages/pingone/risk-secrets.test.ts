import { pingoneEndpointMeta } from './endpoints/catalog';
import type { PingOneContext } from './index';
import { clearPingOneTokens, createPingOneOperation } from './index';

// Risk levels and answers without credentials (REVIEW-X8 part 8a items 1-6). The
// gateway answers are the PingOne API reference's RADIUS and LDAP gateway
// samples; on 2026-12-09 the live trial returned a RADIUS gateway's
// `defaultSharedSecret` and `radiusClients[].sharedSecret` in clear from
// gateways.create, gateways.get and gateways.list.

const ENV = 'abfba8f6-49eb-49f5-a5d9-80ad5c98f9f6';
const GATEWAY_ID = 'e5feee84-b1d7-4d6b-bcfb-24299be36dba';

const ctx = () =>
	({
		key: '7b0c9e2a-41d3-4f6e-8a5b-2c9d0e1f3a4b:fixture-client-secret',
		options: { environmentId: ENV },
		$getAccountId: async () => 'test-account',
	}) as PingOneContext;

function answer(body: unknown) {
	return jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		if (String(input).endsWith('/as/token')) {
			return Response.json({
				access_token: 'fixture-access-token',
				token_type: 'Bearer',
				expires_in: 3600,
			});
		}
		return Response.json(body);
	});
}

const radiusGateway = {
	id: GATEWAY_ID,
	environment: { id: ENV },
	name: 'New RADIUS Gateway',
	description: 'Gateway using updated settings',
	type: 'RADIUS',
	enabled: true,
	radiusClients: [
		{
			ip: '127.0.0.1',
			sharedSecret: 'radius-client-secret',
			blastRadiusMitigation: { requireMsgAuth: true },
		},
	],
	defaultSharedSecret: 'radius-default-secret',
	davinci: { policy: { id: '567a3443878d406e3fb22f5307059e0b' } },
};

const ldapGateway = {
	id: '0b2c3d4e-5f60-4718-8a9b-0c1d2e3f4a5b',
	environment: { id: ENV },
	name: 'LDAP Gateway',
	type: 'LDAP',
	enabled: true,
	bindDN: 'cn=Directory Manager',
	bindPassword: 'ldap-bind-password',
	vendor: 'PingDirectory',
	connectionSecurity: 'None',
	servers: ['ds1.bxretail.org:636'],
};

beforeEach(() => clearPingOneTokens());
afterEach(() => jest.restoreAllMocks());

describe('risk levels', () => {
	const destructive = {
		// X78: a write that sets a credential is never below the read that returns it.
		'sets a credential': [
			'identityProviders.create',
			'identityProviders.update',
			'gateways.create',
			'gateways.update',
			'emailDeliverySettings.update',
			'phoneDeliverySettings.create',
			'phoneDeliverySettings.update',
			'whatsAppDeliverySettings.update',
			'applications.pushCredentials.create',
			'applications.pushCredentials.update',
			'recaptchaV2Config.update',
			'davinciApplications.update',
			'resources.create',
			'variables.create',
			'variables.update',
			'propagation.stores.create',
			'propagation.stores.update',
			'connectorInstances.create',
			'connectorInstances.update',
			'customDomains.importCertificate',
			'certificates.create',
			'keys.create',
			'keys.update',
			'keys.importCsrResponse',
			'keyRotationPolicies.update',
			'credentialSigningKeys.create',
			'credentialSigningKeys.update',
		],
		// X38: grants, permissions, consents, linked accounts, group filters.
		'changes access': [
			'applications.grants.create',
			'applications.grants.update',
			'applicationRoles.permissions.create',
			'applicationResources.permissions.create',
			'applicationResources.permissions.update',
			'users.linkedAccounts.create',
			'users.oauthConsents.record',
			'users.agreementConsents.accept',
			'groups.update',
			'users.patchOperations',
		],
		// X79: these policies and their assignments can lock everyone out.
		'can lock users out': [
			'signOnPolicies.create',
			'signOnPolicies.update',
			'signOnPolicies.actions.create',
			'signOnPolicies.actions.update',
			'applications.signOnPolicyAssignments.create',
			'applications.signOnPolicyAssignments.update',
			'applications.flowPolicyAssignments.create',
			'applications.flowPolicyAssignments.update',
			'davinciApplications.flowPolicies.create',
			'davinciApplications.flowPolicies.update',
			'flows.setEnabled',
			'flows.versions.revert',
			'flows.versions.setAlias',
			'passwordPolicies.create',
			'passwordPolicies.update',
			'mfaSettings.update',
			'deviceAuthenticationPolicies.create',
			'deviceAuthenticationPolicies.update',
			'fido2Policies.create',
			'fido2Policies.update',
			'populations.updateDefaultIdentityProvider',
			'inboundTrafficPolicies.create',
			'inboundTrafficPolicies.update',
		],
		// Rule 14: unlock and unblock sit at the level of lock and block.
		'unlock = lock': [
			'users.unlockAccount',
			'users.unlockPassword',
			'users.devices.unblock',
			'users.devices.unlock',
			'users.devices.activate',
		],
		// Rule 16: environment settings and provisioning runs.
		'environment and provisioning': [
			'environments.update',
			'environments.updateBillOfMaterials',
			'propagation.revisions.create',
		],
	} as const;

	for (const [why, ids] of Object.entries(destructive)) {
		it(`rates writes that ${why === 'unlock = lock' ? 'unlock or unblock' : why} destructive`, () => {
			for (const id of ids) {
				expect([id, pingoneEndpointMeta[id].riskLevel]).toEqual([
					id,
					'destructive',
				]);
			}
		});
	}

	it('keeps a delete that only unassigns destructive but not irreversible', () => {
		for (const id of [
			'applications.roleAssignments.delete',
			'groups.roleAssignments.delete',
			'users.roleAssignments.delete',
			'users.groups.remove',
			'applications.signOnPolicyAssignments.delete',
		] as const) {
			expect([id, pingoneEndpointMeta[id].riskLevel]).toEqual([
				id,
				'destructive',
			]);
			expect([id, 'irreversible' in pingoneEndpointMeta[id]]).toEqual([
				id,
				false,
			]);
		}
		expect(pingoneEndpointMeta['users.delete']).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
	});
});

describe('answers without credentials', () => {
	it("removes a RADIUS gateway's shared secrets from gateways.get", async () => {
		answer(radiusGateway);
		const result = (await createPingOneOperation('gateways.get')(ctx(), {
			environmentID: ENV,
			gatewayID: GATEWAY_ID,
		})) as Record<string, unknown>;
		expect(result).not.toHaveProperty('defaultSharedSecret');
		expect(result.radiusClients).toEqual([
			{ ip: '127.0.0.1', blastRadiusMitigation: { requireMsgAuth: true } },
		]);
		expect(result).toMatchObject({ id: GATEWAY_ID, type: 'RADIUS' });
		expect(JSON.stringify(result)).not.toContain('secret');
	});

	it('removes the LDAP bind password and RADIUS secrets from every gateway gateways.list returns', async () => {
		answer({
			_links: {},
			_embedded: { gateways: [radiusGateway, ldapGateway] },
			count: 2,
			size: 2,
		});
		const result = await createPingOneOperation('gateways.list')(ctx(), {
			environmentID: ENV,
		});
		const text = JSON.stringify(result);
		expect(text).not.toContain('radius-client-secret');
		expect(text).not.toContain('radius-default-secret');
		expect(text).not.toContain('ldap-bind-password');
		expect(text).toContain('cn=Directory Manager');
	});

	it("removes the SMTP password from the environment's email delivery settings", async () => {
		answer({
			protocol: 'SMTPS',
			host: 'smtp.example.com',
			port: 465,
			username: 'mailer',
			password: 'smtp-password',
			from: { name: 'Example', address: 'noreply@example.com' },
		});
		const result = await createPingOneOperation('emailDeliverySettings.get')(
			ctx(),
			{ environmentID: ENV },
		);
		expect(result).not.toHaveProperty('password');
		expect(result).toMatchObject({
			host: 'smtp.example.com',
			username: 'mailer',
		});
	});

	it("removes a custom SMS provider's password and header value from each phone delivery setting", async () => {
		answer({
			_links: {},
			_embedded: {
				phoneDeliverySettings: [
					{
						id: '6c7b5b8b-1d2e-4f3a-9b8c-7d6e5f4a3b2c',
						environment: { id: ENV },
						provider: 'CUSTOM_PROVIDER',
						name: 'Example SMS',
						authentication: {
							method: 'BASIC',
							username: 'sms-user',
							password: 'sms-password',
						},
					},
					{
						id: '7d8c6c9c-2e3f-4a4b-8c9d-8e7f6a5b4c3d',
						environment: { id: ENV },
						provider: 'CUSTOM_PROVIDER',
						name: 'Example SMS header',
						authentication: {
							method: 'CUSTOM_HEADER',
							headerName: 'X-Api-Key',
							headerValue: 'sms-header-value',
						},
					},
				],
			},
		});
		const text = JSON.stringify(
			await createPingOneOperation('phoneDeliverySettings.list')(ctx(), {
				environmentID: ENV,
			}),
		);
		expect(text).not.toContain('sms-password');
		expect(text).not.toContain('sms-header-value');
		expect(text).toContain('sms-user');
		expect(text).toContain('X-Api-Key');
	});
});
