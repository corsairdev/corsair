import { endpoints } from './endpoints/index.js';

it('keeps public SDK keys and identifies invalid parameters without echoing messages', async () => {
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const ctx = { key: 'mock' } as never;
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ items: [{ key: 'public_sdk' }] }))
		.mockResolvedValueOnce(
			Response.json(
				{
					object: 'error',
					type: 'invalid_request',
					param: 'app_id',
					message: 'private',
				},
				{ status: 400 },
			),
		);
	await expect(
		endpoints.apps.listPublicKeys(ctx, { project_id: 'p', app_id: 'a' }),
	).resolves.toMatchObject({ items: [{ key: 'public_sdk' }] });
	await expect(endpoints.projects.list(ctx, {})).rejects.toThrow(
		/invalid_request app_id$/,
	);
});

import { routes } from './endpoints/routes.js';

it('keeps consequential actions and their approval text visible', () => {
	expect(routes['charts.updateAnnotation'].description).toContain(
		'quires charts_metrics:charts:read_write.',
	);

	expect(routes['customers.unblock'].description).toContain(
		'stomer_information:customers:read_write.',
	);

	expect(routes['customers.block'].description).toContain(
		'stomer_information:customers:read_write.',
	);

	expect(routes['customers.revokeEntitlement'].description).toContain(
		'stomer_information:customers:read_write.',
	);

	expect(routes['iam.getAttributePermissions'].description).toContain(
		'ed API key. OAuth tokens cannot be used.',
	);

	expect(routes['iam.updateAttributePermissions'].description).toContain(
		'ed API key. OAuth tokens cannot be used.',
	);

	expect(routes['iam.listAuthenticationMethods'].description).toContain(
		'ed API key. OAuth tokens cannot be used.',
	);

	expect(routes['iam.createAuthenticationMethod'].description).toContain(
		'ed API key. OAuth tokens cannot be used.',
	);

	expect(routes['iam.deleteAuthenticationMethod'].description).toContain(
		'ed API key. OAuth tokens cannot be used.',
	);

	expect(routes['iam.getAuthenticationMethod'].description).toContain(
		'ed API key. OAuth tokens cannot be used.',
	);

	expect(routes['iam.updateAuthenticationMethod'].description).toContain(
		'ed API key. OAuth tokens cannot be used.',
	);

	expect(routes['iam.getSettings'].description).toContain(
		'ed API key. OAuth tokens cannot be used.',
	);

	expect(routes['iam.updateSettings'].description).toContain(
		'ed API key. OAuth tokens cannot be used.',
	);

	expect(routes['projects.listSecretApiKeys'].description).toContain(
		'ed API key. OAuth tokens cannot be used.',
	);

	expect(routes['projects.createSecretApiKey'].description).toContain(
		'ed API key. OAuth tokens cannot be used.',
	);

	expect(routes['projects.revokeSecretApiKey'].description).toContain(
		'ed API key. OAuth tokens cannot be used.',
	);

	expect(routes['projects.getSecretApiKey'].description).toContain(
		'ed API key. OAuth tokens cannot be used.',
	);

	expect(routes['purchases.refund'].description).toContain(
		'stomer_information:purchases:read_write.',
	);

	expect(routes['purchases.reissueRedemptionLink'].description).toContain(
		'stomer_information:purchases:read_write.',
	);

	expect(routes['subscriptions.refundStoreTransaction'].description).toContain(
		'er_information:subscriptions:read_write.',
	);

	expect(routes['subscriptions.cancel'].description).toContain(
		'er_information:subscriptions:read_write.',
	);

	expect(routes['subscriptions.refund'].description).toContain(
		'er_information:subscriptions:read_write.',
	);

	expect(routes['subscriptions.reissueRedemptionLink'].description).toContain(
		'stomer_information:purchases:read_write.',
	);

	expect(routes['entitlements.unarchive'].riskLevel).toBe('write');

	expect(routes['offerings.unarchive'].riskLevel).toBe('write');

	expect(routes['products.unarchive'].riskLevel).toBe('write');

	expect(routes['currencies.create'].riskLevel).toBe('write');

	expect(routes['currencies.unarchive'].riskLevel).toBe('write');
});

it('describes the actual key, store, delivery and revocation outcomes', () => {
	expect(routes['apps.listPublicKeys'].description).toContain(
		'public SDK key values',
	);
	expect(routes['customers.revokeEntitlement'].description).toContain(
		'promotional grants',
	);
	expect(routes['purchases.refund'].description).toContain('Web Billing');
	expect(routes['subscriptions.cancel'].description).toContain(
		'Web Billing or Play Store',
	);
	expect(routes['subscriptions.refund'].description).toContain('Web Billing');
	expect(routes['subscriptions.refundStoreTransaction'].description).toContain(
		'Play Store or Galaxy',
	);
	expect(routes['subscriptions.refundStoreTransaction'].description).toContain(
		'Play Pass subscriptions are always revoked',
	);
	for (const id of [
		'purchases.reissueRedemptionLink',
		'subscriptions.reissueRedemptionLink',
	] as const)
		expect(routes[id].description).toContain('email_sent');
});
