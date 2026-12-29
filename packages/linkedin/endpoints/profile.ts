import { logEventFromContext } from 'corsair/core';
import { makeAuthenticatedLinkedInRequest } from '../client';
import type { LinkedInEndpoints } from '../index';
import { encodeRestliValue, projectionParam } from '../restli';
import type { LinkedInEndpointOutputs } from './types';

export const getMyInfo: LinkedInEndpoints['GetMyInfo'] = async (ctx, input) => {
	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['GetMyInfo']
	>('/v2/userinfo', ctx, {
		method: 'GET',
		query: { projection: projectionParam(input.projection) },
	});

	const entityId = result.sub ?? result.id;
	if (entityId && ctx.db.users) {
		try {
			await ctx.db.users.upsertByEntityId(entityId, {
				id: entityId,
				sub: result.sub,
				name: result.name,
				given_name: result.given_name,
				family_name: result.family_name,
				picture: result.picture,
				email: result.email,
				locale: result.locale,
				vanityName: result.vanityName,
				headline: result.headline,
			});
		} catch {
			// best-effort local cache; ignore persistence failures
		}
	}

	await logEventFromContext(
		ctx,
		'linkedin.profile.getMyInfo',
		{ ...input },
		'completed',
	);
	return result;
};

const PERSON_URN_PREFIX = 'urn:li:person:';

export const getPerson: LinkedInEndpoints['GetPerson'] = async (ctx, input) => {
	// The Profile API addresses a member as /v2/people/(id:{id}) under
	// Rest.li 2.0; a bare /v2/people/{id} path is not the documented form.
	const personId = input.person_id.startsWith(PERSON_URN_PREFIX)
		? input.person_id.slice(PERSON_URN_PREFIX.length)
		: input.person_id;
	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['GetPerson']
	>(`/v2/people/(id:${encodeRestliValue(personId)})`, ctx, {
		method: 'GET',
		query: { projection: projectionParam(input.projection) },
	});

	await logEventFromContext(
		ctx,
		'linkedin.profile.getPerson',
		{ ...input },
		'completed',
	);
	return result;
};
