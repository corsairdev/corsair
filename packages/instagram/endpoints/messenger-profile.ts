import { logEventFromContext } from 'corsair/core';
import { makeAuthenticatedInstagramRequest } from '../client';
import type { InstagramEndpoints } from '../index';
import { messagingAccess } from './messaging-access';
import type { InstagramEndpointOutputs } from './types';

export const getProfile: InstagramEndpoints['GetMessengerProfile'] = async (
	ctx,
	input,
) => {
	const access = messagingAccess(ctx, input);
	const result = await makeAuthenticatedInstagramRequest<
		InstagramEndpointOutputs['GetMessengerProfile']
	>(
		`/${access.node}/messenger_profile`,
		ctx,
		{
			method: 'GET',
			query: {
				platform: 'instagram',
				fields: input.fields?.join(','),
			},
		},
		access.getToken,
	);

	await logEventFromContext(
		ctx,
		'instagram.messenger.getProfile',
		{ ...input },
		'completed',
	);

	return result;
};

export const updateProfile: InstagramEndpoints['UpdateMessengerProfile'] =
	async (ctx, input) => {
		const access = messagingAccess(ctx, input);
		const result = await makeAuthenticatedInstagramRequest<
			InstagramEndpointOutputs['UpdateMessengerProfile']
		>(
			`/${access.node}/messenger_profile`,
			ctx,
			{
				method: 'POST',
				query: {
					platform: 'instagram',
				},
				body: {
					persistent_menu: input.persistent_menu,
					ice_breakers: input.ice_breakers,
				},
			},
			access.getToken,
		);

		await logEventFromContext(
			ctx,
			'instagram.messenger.updateProfile',
			{ ...input },
			'completed',
		);

		return result;
	};

export const deleteProfile: InstagramEndpoints['DeleteMessengerProfile'] =
	async (ctx, input) => {
		const access = messagingAccess(ctx, input);
		const result = await makeAuthenticatedInstagramRequest<
			InstagramEndpointOutputs['DeleteMessengerProfile']
		>(
			`/${access.node}/messenger_profile`,
			ctx,
			{
				method: 'DELETE',
				query: {
					platform: 'instagram',
				},
				body: {
					fields: input.fields,
				},
			},
			access.getToken,
		);

		await logEventFromContext(
			ctx,
			'instagram.messenger.deleteProfile',
			{ ...input },
			'completed',
		);

		return result;
	};
