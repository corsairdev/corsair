import type { ItemShareAccountPolicy, ItemShareParams } from '@1password/sdk';
import { logEventFromContext } from 'corsair/core';
import type { OnePasswordEndpoints } from '..';
import { getServiceAccountClient, requireServiceAccount } from '../sdk-client';
import type { OnePasswordEndpointOutputs } from './types';

// Item sharing (1Password's share links) is in the SDK only. Event logs leave
// out the link and the recipients' addresses.

function toPolicy(
	policy: ItemShareAccountPolicy,
): OnePasswordEndpointOutputs['sharesGetAccountPolicy'] {
	return {
		maxExpiry: policy.maxExpiry,
		defaultExpiry: policy.defaultExpiry,
		...(policy.maxViews !== undefined ? { maxViews: policy.maxViews } : {}),
		allowedTypes: policy.allowedTypes,
		allowedRecipientTypes: policy.allowedRecipientTypes,
		files: { ...policy.files },
	};
}

export const getAccountPolicy: OnePasswordEndpoints['sharesGetAccountPolicy'] =
	async (ctx, input) => {
		requireServiceAccount(ctx.options.connectUrl, 'shares.getAccountPolicy');
		const client = await getServiceAccountClient(ctx.key);
		const policy = await client.items.shares.getAccountPolicy(
			input.vaultId,
			input.itemId,
		);

		await logEventFromContext(
			ctx,
			'onepassword.shares.getAccountPolicy',
			input,
			'completed',
		);
		return toPolicy(policy);
	};

export const validateRecipients: OnePasswordEndpoints['sharesValidateRecipients'] =
	async (ctx, input) => {
		requireServiceAccount(ctx.options.connectUrl, 'shares.validateRecipients');
		const client = await getServiceAccountClient(ctx.key);
		const policy = await client.items.shares.getAccountPolicy(
			input.vaultId,
			input.itemId,
		);
		const recipients = await client.items.shares.validateRecipients(
			policy,
			input.recipients,
		);

		await logEventFromContext(
			ctx,
			'onepassword.shares.validateRecipients',
			{
				vaultId: input.vaultId,
				itemId: input.itemId,
				recipientCount: input.recipients.length,
			},
			'completed',
		);
		return recipients;
	};

export const create: OnePasswordEndpoints['sharesCreate'] = async (
	ctx,
	input,
) => {
	requireServiceAccount(ctx.options.connectUrl, 'shares.create');
	const client = await getServiceAccountClient(ctx.key);
	const item = await client.items.get(input.vaultId, input.itemId);
	const policy = await client.items.shares.getAccountPolicy(
		input.vaultId,
		input.itemId,
	);
	// The SDK takes recipients only in the form its own check returns.
	const recipients = input.recipients?.length
		? await client.items.shares.validateRecipients(policy, input.recipients)
		: [];
	const expireAfter = (input.expireAfter ??
		policy.defaultExpiry) as ItemShareParams['expireAfter'];
	const oneTimeOnly = input.oneTimeOnly ?? false;
	const url = await client.items.shares.create(item, policy, {
		...(recipients.length ? { recipients } : {}),
		expireAfter,
		oneTimeOnly,
	});

	await logEventFromContext(
		ctx,
		'onepassword.shares.create',
		{
			vaultId: input.vaultId,
			itemId: input.itemId,
			recipientCount: recipients.length,
			expireAfter,
			oneTimeOnly,
		},
		'completed',
	);
	return {
		url,
		expireAfter: String(expireAfter),
		oneTimeOnly,
		recipients,
	};
};
